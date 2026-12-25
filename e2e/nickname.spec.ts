import { devices, expect, test } from '@playwright/test';

test('a quiz participant changes the leaderboard name from the phone', async ({
  page,
  browser,
}) => {
  await page.goto('/new');
  await page.getByLabel('Name').fill('Pub quiz');
  await page.getByRole('button', { name: 'Create presentation' }).click();
  await page.getByRole('button', { name: /Quiz/ }).click();
  await page.getByLabel('Question', { exact: true }).fill('Capital of Australia?');
  await page.getByRole('textbox', { name: 'Option 1' }).fill('Canberra');
  await page.getByRole('textbox', { name: 'Option 2' }).fill('Sydney');
  await page.getByLabel('Time to answer').selectOption('60');
  await expect(page.getByText('Saved', { exact: true })).toBeVisible();
  const code =
    (await page.getByText(/Join code \d{3} \d{3}/).textContent())?.replace(/\D/g, '') ?? '';
  await page.getByRole('button', { name: 'Present', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Capital of Australia?' })).toBeVisible();

  const phoneContext = await browser.newContext({ ...devices['Pixel 7'] });
  const phone = await phoneContext.newPage();
  await phone.goto(`/join/${code}`);
  await phone.getByLabel('Your name').fill('Quick Eagel');
  await phone.getByRole('button', { name: 'Join the quiz' }).click();
  const name = phone.getByRole('button', { name: /^Playing as/ });
  await expect(name).toHaveText('Playing as Quick Eagel');

  // Cancel leaves the typo, Save fixes it; the question stays open below the form.
  await name.click();
  await phone.getByLabel('Your name').fill('Someone Else');
  await phone.getByRole('button', { name: 'Cancel' }).click();
  await expect(name).toHaveText('Playing as Quick Eagel');
  await name.click();
  await expect(phone.getByLabel('Your name')).toHaveValue('Quick Eagel');
  await phone.getByLabel('Your name').fill('Quick Eagle');
  await expect(phone.getByRole('progressbar', { name: 'Time left' })).toBeVisible();
  await phone.getByRole('button', { name: 'Save' }).click();
  await expect(name).toHaveText('Playing as Quick Eagle');
  await phone.getByRole('button', { name: 'Canberra' }).click();
  await expect(phone.getByRole('heading', { name: 'Answer locked in' })).toBeVisible();

  await page.keyboard.press('l');
  const board = page.getByRole('dialog', { name: 'Leaderboard' });
  await expect(board.getByText('Quick Eagle')).toBeVisible();

  // The presenter hides the name; a new one shows.
  await board.getByRole('button', { name: 'Moderate names' }).click();
  await board.getByRole('button', { name: 'Hide “Quick Eagle”' }).click();
  await expect(board.getByText('Anonymous')).toBeVisible();
  await name.click();
  await phone.getByLabel('Your name').fill('Calm Owl');
  await phone.getByRole('button', { name: 'Save' }).click();
  await expect(board.getByText('Calm Owl')).toBeVisible();

  await phoneContext.close();
});
