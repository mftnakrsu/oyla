import type { NicknameAck, ParticipantState } from '@oyla/shared';
import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { I18nProvider } from '../i18n/I18nProvider';
import { createSocket, type OylaSocket } from '../live/socket';
import { JoinPage } from './JoinPage';

vi.mock('../live/socket', () => ({ createSocket: vi.fn() }));

const quiz: ParticipantState = {
  activeQuestion: {
    id: 'q1',
    type: 'quiz',
    title: 'Capital of Australia?',
    config: {
      options: [
        { id: 'a', label: 'Sydney' },
        { id: 'b', label: 'Canberra' },
      ],
      seconds: 20,
    },
    index: 0,
    total: 2,
    closesIn: 20_000,
  },
  remaining: 1,
  results: null,
  askNickname: false,
  nickname: 'Quick Eagle',
};

type Rename = (nickname: string) => NicknameAck | Promise<NicknameAck>;
const accept: Rename = (nickname) => ({ ok: true, nickname });

/** The page on a phone that joined with this state; `rename` answers `participant:nickname`. */
function renderJoined(state: ParticipantState, rename: Rename = accept) {
  const listeners: Record<string, () => void> = {};
  const socket = {
    connected: true,
    on: (event: string, listener: () => void) => {
      listeners[event] = listener;
    },
    emit: (_event: string, _payload: unknown, ack: (result: unknown) => void) =>
      ack({ ok: true, presentationId: 'p1', title: 'Pub quiz', theme: 'emerald', state }),
    timeout: () => ({
      emit: async (
        _event: string,
        { nickname }: { nickname: string },
        ack: (error: null, result: NicknameAck) => void,
      ) => ack(null, await rename(nickname)),
    }),
    disconnect: () => {},
  };
  vi.mocked(createSocket).mockReturnValue(socket as unknown as OylaSocket);
  render(
    <I18nProvider initial="en">
      <MemoryRouter initialEntries={['/join/123456']}>
        <Routes>
          <Route path="/join/:code" element={<JoinPage />} />
        </Routes>
      </MemoryRouter>
    </I18nProvider>,
  );
  act(() => listeners.connect?.());
}

const nameButton = (name: string) =>
  screen.getByRole('button', { name: `Playing as ${name}, Change name` });

afterEach(() => vi.useRealTimers());

describe('changing the leaderboard name', () => {
  test('the name opens the form with the current one, and shows the new one once saved', async () => {
    const rename = vi.fn(accept);
    renderJoined(quiz, rename);
    expect(nameButton('Quick Eagle')).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(nameButton('Quick Eagle'));
    expect(nameButton('Quick Eagle')).toHaveAttribute('aria-expanded', 'true');
    const field = screen.getByLabelText('Your name');
    expect(field).toHaveValue('Quick Eagle');
    expect(field).toHaveFocus();
    // The question stays on screen and can still be answered.
    expect(screen.getByRole('button', { name: 'Canberra' })).toBeEnabled();

    // The old name is selected, so typing replaces it.
    await userEvent.keyboard('Calm Owl{Enter}');
    expect(rename).toHaveBeenCalledExactlyOnceWith('Calm Owl');
    expect(screen.queryByLabelText('Your name')).not.toBeInTheDocument();
    expect(nameButton('Calm Owl')).toHaveFocus();
  });

  test('cancelling and Escape keep the old name', async () => {
    const rename = vi.fn(accept);
    renderJoined(quiz, rename);
    for (const cancel of [
      () => userEvent.click(screen.getByRole('button', { name: 'Cancel' })),
      () => userEvent.keyboard('{Escape}'),
    ]) {
      await userEvent.click(nameButton('Quick Eagle'));
      expect(screen.getByLabelText('Your name')).toHaveValue('Quick Eagle');
      await userEvent.keyboard('Calm Owl');
      await cancel();
      expect(screen.queryByLabelText('Your name')).not.toBeInTheDocument();
      expect(nameButton('Quick Eagle')).toHaveFocus();
    }
    expect(rename).not.toHaveBeenCalled();
  });

  test('an unchanged name is not sent, so one the presenter hid stays hidden', async () => {
    const rename = vi.fn(accept);
    renderJoined(quiz, rename);
    await userEvent.click(nameButton('Quick Eagle'));
    await userEvent.keyboard('Quick Eagle ');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.queryByLabelText('Your name')).not.toBeInTheDocument();
    expect(rename).not.toHaveBeenCalled();
  });

  test('a refused name stays in the form with the reason', async () => {
    renderJoined(quiz, () => ({ ok: false, error: { code: 'RATE_LIMITED' } }));
    await userEvent.click(nameButton('Quick Eagle'));
    await userEvent.keyboard('Calm Owl{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('Too many requests');
    expect(screen.getByLabelText('Your name')).toHaveValue('Calm Owl');
    expect(nameButton('Quick Eagle')).toBeInTheDocument();
  });

  test('the countdown keeps running', async () => {
    vi.useFakeTimers();
    renderJoined(quiz);
    const secondsLeft = () => screen.getByRole('progressbar').getAttribute('aria-valuenow');
    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(secondsLeft()).toBe('15');

    fireEvent.click(nameButton('Quick Eagle'));
    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(secondsLeft()).toBe('10');
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Calm Owl' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await act(() => vi.advanceTimersByTimeAsync(5000));
    expect(nameButton('Calm Owl')).toBeInTheDocument();
    expect(secondsLeft()).toBe('5');
  });

  test('a half-written answer survives, and saving does not pull people out of it', async () => {
    const activeQuestion = {
      id: 'q2',
      type: 'open-ended' as const,
      title: 'What did you learn?',
      config: { maxEntries: 1 },
      index: 1,
      total: 2,
    };
    let reply: (ack: NicknameAck) => void = () => {};
    renderJoined({ ...quiz, activeQuestion }, () => new Promise((resolve) => (reply = resolve)));
    const answer = screen.getByLabelText('Your answer');
    await userEvent.type(answer, 'Canberra');
    await userEvent.click(nameButton('Quick Eagle'));
    await userEvent.keyboard('Calm Owl{Enter}');
    // Back to the answer while the new name is still on its way.
    await userEvent.type(answer, ' is');
    await act(async () => reply({ ok: true, nickname: 'Calm Owl' }));
    expect(nameButton('Calm Owl')).toHaveAttribute('aria-expanded', 'false');
    expect(answer).toHaveValue('Canberra is');
    expect(answer).toHaveFocus();
  });

  test('the first name has to be picked: there is nothing to cancel', () => {
    renderJoined({ ...quiz, askNickname: true, nickname: null });
    expect(screen.getByRole('button', { name: 'Join the quiz' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Playing as/ })).not.toBeInTheDocument();
  });
});
