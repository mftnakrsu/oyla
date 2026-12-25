---
title: Question types
description: Multiple choice, word cloud, open question, scale, Q&A and quiz, with their settings, limits and results.
---

Oyla has seven question types. Every question has a title of up to 200 characters; the settings
below depend on the type. You pick the type when you add a question and can't change it later, so
delete the question and add a new one if you need a different type.

| Type | Answers per person | Results on the screen |
|---|---|---|
| [Multiple choice](#multiple-choice) | 1 | Bars with percentages and vote counts |
| [Word cloud](#word-cloud) | 1 to 5 (default 3) | Words that grow with the number of people who gave them |
| [Open question](#open-question) | 1 to 5 (default 1) | Answers as notes, newest first |
| [Scale](#scale) | 1 | Average and a column chart of the ratings |
| [Q&A](#qa) | 1 to 5 questions (default 3), plus upvotes | Questions, most upvoted first |
| [Quiz](#quiz) | 1, within the time limit | A countdown, then bars with the right answer, and a leaderboard |
| [Multi-scale](#multi-scale) | 1 (a rating for every statement) | The average per statement as horizontal bars |

## Multiple choice

Everyone picks one option.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/multiple-choice-en.png"
  src="/media/clips/multiple-choice-en.mp4"
  aria-label="Multiple choice in action: votes come in and the bars on the presenter screen grow"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-mc-en-light.png"
    alt="Multiple-choice results: four horizontal bars labelled Offline mode 38%, Dark mode 25%, CSV export 13% and Team spaces 25%, 24 votes"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-mc-en-light.png"
    alt="The phone form: four options to pick from and a Send vote button"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Settings:** 2 to 10 **Options**, each up to 80 characters. Use **Add option** and the × next to
an option to change the list. An option left empty shows as "Option 1", "Option 2" and so on.

**Results:** one bar per option with its share in percent and the number of votes, plus the total.
All bars use one colour, and every bar carries its label, so the chart reads well for colour-blind
viewers and on washed-out projectors.

Each option keeps a stable internal id. Renaming an option or adding new ones keeps the votes
already given; votes for a removed option stop counting.

## Word cloud

Participants send short answers. The more people give the same answer, the bigger it gets.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/word-cloud-en.png"
  src="/media/clips/word-cloud-en.mp4"
  aria-label="Word cloud in action: answers come in, popular words grow and some words are turned vertical"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-cloud-en-light.png"
    alt="A word cloud: the most common answers in the largest type near the centre, with smaller words around them, some of them turned vertical"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-cloud-en-light.png"
    alt="The phone form: a text field with the word momentum and a Send button"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Settings:** **Answers per person**, from 1 to 5 (default 3).

**Answers:** 1 to 25 characters. Leading and trailing spaces are removed and runs of spaces become
one.

**Results:** the 100 most common answers. Answers are grouped without regard to upper and lower
case, so "Pizza" and "pizza" count as one word; the screen shows the spelling that arrived first.

Each word is sized by how many people wrote it, so popular answers stand out clearly from the
rest. Some words are turned to read vertically, rotated 90° one way or the other, while the most
frequent word stays horizontal near the centre. A word's direction is worked out from the word
itself, so every word keeps its orientation as new answers arrive.

## Open question

Participants write free text, and the answers appear as notes on the screen.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/open-ended-en.png"
  src="/media/clips/open-ended-en.mp4"
  aria-label="Open question in action: answers appear one by one as notes on the presenter screen"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-open-en-light.png"
    alt="Open answers shown as paper notes in three columns, such as 'Demo every Friday, it keeps us honest' and 'Short standups'"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-open-en-light.png"
    alt="The phone form: a text area with an answer, a characters-left counter and a Send button"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Settings:** **Answers per person**, from 1 to 5 (default 1).

**Answers:** up to 280 characters. Line breaks are kept.

**Results:** the latest 200 answers, newest first, and the total number of answers. There is no
moderation yet: every answer appears on the screen as soon as it arrives. Keep that in mind with a
large or unknown audience.

## Scale

People rate a statement from low to high.

<video
  class="clip"
  autoplay
  controls
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/clips/scale-en.png"
  src="/media/clips/scale-en.mp4"
  aria-label="Scale in action: ratings come in and the average and the columns update"></video>

<div class="screens">
  <img
    class="shot"
    src="/screenshots/present-scale-en-light.png"
    alt="Scale results: an average of 3.8 next to five columns for the ratings 1 to 5, labelled Not ready and Fully ready"
    width="2160"
    height="1350"
    loading="lazy"
  />
  <img
    class="shot phone"
    src="/screenshots/phone-scale-en-light.png"
    alt="The phone form: number buttons from 1 to 5 with 4 selected, the labels Not ready and Fully ready, and a Send rating button"
    width="1170"
    height="1992"
    loading="lazy"
  />
</div>

**Settings:**

- **From**: 0 or 1 (default 1).
- **To**: 2 to 10 (default 5).
- **Label for the lowest value** and **Label for the highest value**: optional, up to 40
  characters each, for example "Not at all" and "Completely".

**Results:** the average with one decimal, the number of answers, and a column per value showing
how many people picked it. If you change the range after people answered, ratings outside the new
range stop counting.

## Q&A

Participants ask questions and upvote the ones they want answered. The presenter sees the most
upvoted questions first.

**Settings:** **Questions per person**, from 1 to 5 (default 3). Upvotes don't count toward it.

**Asking:** up to 200 characters per question. The same question asked twice, ignoring upper and
lower case, is shown once.

**Upvoting:** every phone shows the questions asked so far, most upvoted first, whether or not it
has asked anything itself. Each person can upvote a question once and can't upvote their own.
Phones show the questions even when **Show results on phones** is off, since upvoting is how people
take part; when you hide the results, the list disappears from the phones too.

**Results:** the questions with their upvotes, most upvoted first; ties keep the order they were
asked in. Up to 200 questions are shown. Moderation works as for open questions: hiding a question
takes its upvotes with it, and asking it again doesn't bring it back.

**Answered:** while moderating, select ✓ next to a question you have talked about. It moves to an
**Answered** list below the open questions, on the screen and on phones, and takes no more upvotes.
Select ✓ again to take the mark off. Answered questions stay in the CSV export, and resetting the
question clears the marks.

## Quiz

A timed question with one correct answer. Right and quick answers earn points, and a leaderboard
adds them up over every quiz question of the presentation.

**Settings:** 2 to 10 **Options** like multiple choice; select ✓ next to the right one. **Time to
answer**: 10, 20, 30 or 60 seconds (default 20).

**Names:** when a presentation has a quiz question, phones first ask for a name for the
leaderboard, with a suggestion such as "Quick Eagle" ready to keep. Names are up to 24
characters. Tapping **Playing as …** at the top of the phone changes the name at any time, also
while a question is open; the points stay.

**Answering:** the countdown starts when you open the question on the presenter screen, and
coming back to it or resetting it starts it again. One tap answers; each person answers once.
The server keeps the time: answers that arrive after it (plus one second for slow networks) are
refused, and phones never receive the correct answer before the time is up.

**Points:** a wrong answer or none gets 0. By default a right one gets between 1,000 (straight
away) and 500 (at the last second), measured from when the server opened the question to when the
answer arrived. Two settings change this per question:

- **Points for a right answer:** none (a practice question), 500, 1,000 (default) or 2,000, for
  example to make a harder question count double.
- **Faster answers earn more:** on by default. Turn it off and every right answer gets the full
  points, however long it took, which suits a classroom.

**Results:** while the time runs, the screen shows the countdown and how many people answered.
When it is up, the bars appear with the right option marked **Correct**, and each phone shows
whether it was right, its points, its total and its place. Select the trophy button or press
<kbd>L</kbd> for the leaderboard: the top 10 with their points; people with the same points share
a place. **Moderate names** puts a ✕ next to each name; a hidden name shows as "Anonymous" until
that person changes it.

## Multi-scale

People rate several statements on the same scale in one form, for example "Rate each part of
today's workshop" with **Pace**, **Examples** and **Slides**.

**Settings:** 2 to 8 **Statements**, each up to 80 characters, and the scale like a
[scale](#scale) question: **From** 0 or 1, **To** 2 to 10 (default 1 to 5), and optional labels for
the lowest and highest value.

**Answering:** a row of numbers per statement. The answer is sent once every statement has a
rating; each person answers once.

**Results:** the average per statement as a horizontal bar along the scale, in the order of the
statements, and how many people answered. A statement you remove after people answered disappears
from the results; one you add shows no average until someone rates it. The CSV export writes an
answer as `Pace: 4; Examples: 5`.

## Limits for every type

| Limit | Value |
|---|---|
| Presentation name | 120 characters |
| Question title | 200 characters |
| Questions per presentation | 50 |
| Answers per question, all participants together | 2,000 |

## Missing a type?

Multi-statement scales are on the
[roadmap](/roadmap/). If you want to build one, start with
[Adding a question type](/development/adding-a-question-type/).
