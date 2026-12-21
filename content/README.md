# Content guide

Study material lives here as Markdown, one folder per subject:

```
content/class-10/science/
  units.json                 unit number, slug, title, teaching hours
  syllabus.md
  specification-grid.md
  units/07-motion-and-force/
    notes.md                 → /class-10/science/chapters/motion-and-force/notes
    questions.md             → /class-10/science/chapters/motion-and-force/questions
```

Import (or re-import) into the CMS:

```bash
pnpm payload run src/scripts/importContent.ts
```

The import creates or updates the chapters and resources, downloads the images into the Media library, and publishes everything. After that, editors can keep working in the admin panel. A re-import overwrites changes made there, so pick one place to edit each piece of content.

## Reader

A Grade 10 student in Nepal preparing for the SEE, reading English as a second language, often on a phone. The notes replace a good teacher's board work: they explain, they do not decorate.

## Sources and scope

1. Stay inside the official scope of the unit: CDC Secondary Level Curriculum Grade 9–10 (2078) and the CDC textbook *Science and Technology, Grade 10* (first edition 2080 BS). Do not add topics from other boards.
2. Write everything in your own words. Never copy sentences, exercises or tables from the CDC textbook, a guide book or a website. Facts, definitions, laws, formulas and scientific names are not copyrightable; wording is.
3. Every fact must be traceable. Standard science needs no citation. Statistics, health thresholds, dates, records and Nepal-specific claims (numbers of protected species, glacier data, national figures) must name their source in the sentence ("According to the Department of National Parks and Wildlife Conservation, ...") or be left out. If you are not sure a fact is right, leave it out.
4. Use SI units and the constants the textbook uses: G = 6.67 × 10⁻¹¹ N m²/kg², g = 9.8 m/s², mass of the Earth = 5.972 × 10²⁴ kg, radius of the Earth = 6.37 × 10⁶ m. If a question gives values, use those.

## How to write

The register is a well-edited school textbook: precise, plain, calm. It must not read as machine-generated.

**Structure every section conclusion first.** Open with the definition, law or main idea in one or two sentences. Then explain why or how, then give an example. Never open with background ("Since ancient times, humans have...") or a rhetorical question.

**Sentences.** One idea per sentence. Most sentences under 20 words. Active voice ("The heart pumps blood", not "Blood is pumped by the heart") unless the actor does not matter. Whole sentences with articles and verbs; no telegraphic fragments.

**Words.** Prefer the plain word: use, help, many, show, because. Define each technical term the first time it appears, in bold, and then use exactly that term every time (no synonym cycling: if you said "gamete", do not switch to "sex cell" and "reproductive cell" for variety).

**Paragraphs.** Two to four sentences. Explanations go in prose. Use a list only for things that really are a list (steps of a method, parts of an organ, a set of examples).

**Banned.** These mark text as AI-written; remove every one:

- Em dashes (—), en dashes used as dashes (–), and double hyphens. Use a period or a comma. (A hyphen in a range like 2–4 or 0–4 °C is fine.)
- The words: crucial, vital, pivotal, delve, dive into, landscape, tapestry, realm, intricate, interplay, underscore, showcase, foster, enhance, leverage, utilize, robust, seamless, testament, journey, unlock, harness, navigate (as a metaphor), "plays a crucial/vital/key role", "in today's world", "it is important to note", "it is worth noting", "in conclusion", "overall", "furthermore", "moreover", "additionally".
- "Serves as", "stands as", "acts as a" when "is" works.
- "Not only X but also Y" constructions written for effect.
- Groups of three adjectives or examples forced for rhythm.
- -ing tails that add no fact: "..., highlighting its importance", "..., ensuring that...".
- Exclamation marks, emojis, "Let's", "Fun fact", "Did you know?", chatty asides, motivational lines.
- Generic closing sentences ("Thus, heredity is a fascinating topic").
- Title Case headings. Use sentence case: "Laws of refraction", not "Laws Of Refraction".
- Bold for emphasis. Bold marks a term at its definition and each main formula line, nothing else.

Read your text aloud in your head. If a sentence would sound strange from a teacher standing at a board in Kathmandu, rewrite it.

## Images

Use real images where a picture teaches something a sentence cannot: an organism, a specimen, an apparatus set-up, a phenomenon, a labelled diagram. Two to six per unit. No decorative or stock images.

- **Source: Wikimedia Commons only**, with one of these licences: public domain, CC0, CC BY, CC BY-SA. Not NC, not ND, not any other website.
- Use the direct file URL on `upload.wikimedia.org` (the original, or a thumbnail no wider than 1280 px).
- Check each image before you use it:
  - `curl -sI -A "GyanSetuContent/1.0" <url>` must return 200 and an `image/*` content type.
  - Read the author and licence from the Commons API: `https://commons.wikimedia.org/w/api.php?action=query&titles=File:<name>&prop=imageinfo&iiprop=url|extmetadata&format=json` (fields `Artist`, `LicenseShortName`).
- Check the image shows what the caption says. If labels in the image are in another language or contradict the notes, pick another.
- Put each image on its own line in this exact form:

```
![Alt text: what the image shows, for a reader who cannot see it](https://upload.wikimedia.org/... "Caption sentence that tells the student what to notice. Credit: Author name, CC BY-SA 4.0, Wikimedia Commons")
```

The importer copies the image into the Media library and shows the caption with its credit under the picture. Keep the `**Diagram to draw:**` lines as well: they tell the student what to practise drawing for the exam.

## Markdown that works with the importer

- Headings: `##` and `###` only. No `#`, because the page already shows the title.
- Lists: `-` bullets and `1.` numbered lists, one level only.
- Tables: simple pipe tables, for comparisons and data.
- `> ` quote blocks for exam tips, at most two or three per unit.
- Formulas in Unicode, not LaTeX: `F = G m₁m₂ / d²`, `6.67 × 10⁻¹¹`, `H₂O`, `CO₂`, `°C`, `Ω`, `→` in chemical equations. Put each main formula on its own line in bold.
- Images as above. No HTML, LaTeX, footnotes or nested lists.

## notes.md structure

```
## Learning outcomes
(4–8 bullets, each starting with a verb: "explain", "calculate", "compare")

## <one section per textbook subtopic, in textbook order>
### <sub-sections as needed>

## Worked examples            (units with numericals)
(Given, To find, Solution, Answer; every step shown, units carried through)

## Activities and experiments
(each: aim, materials, method, observation, conclusion; short)

## Key terms
(**term**: a one-line definition that adds detail, not a restatement)

## Summary
(6–12 bullets, each a complete fact, not a topic name)
```

Length: roughly 200 words per teaching hour of the unit, never under 1,000 words. Say each thing once.

## questions.md structure

Original questions in the SEE pattern (Group A: 10 MCQs × 1 mark; Group B: 9 very short × 1; Group C: 14 short × 2; Group D: 7 long × 4; total 75), each with a model answer of the length that earns full marks.

```
## Multiple choice questions (1 mark)       6–10, four options each, answer given
## Very short answer questions (1 mark)     6–10, one-sentence answers
## Short answer questions (2 marks)         8–12, including "give reason", "differentiate" (answer as a table) and short numericals
## Long answer questions (4 marks)          4–6, including numericals with full solutions and diagram questions
```

Format:

```
**1. Which of these is a derived unit?**

- (a) kilogram
- (b) metre
- (c) newton
- (d) second

Answer: (c) newton

**2. What is a dependent variable?**

A dependent variable is the quantity measured in an experiment. Its value changes when the independent variable changes.
```
