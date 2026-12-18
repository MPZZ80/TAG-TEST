---
source: Marco's instructions, written up by Claude (Opus 5.5)
date: 2026-12-18 23:24
method: Standing instructions recorded as Marco gives them; details drafted by Claude
confidence: medium
tags: [internal, rules]
---

# Instructions for Agents

Rules for any AI agent working in this repository. Read this file in full before changing anything.

The project is the discovery phase of a digital product design project about intercity commuting door to door, run by Marco. Start from `00_Intro/Brief/brief.md` and `01_Research/01_Questions/02_initial_questions.md`.

Repository layout:

| Location | What it holds |
| --- | --- |
| Repository root | Only the files that tools or conventions expect there: `AGENTS.md`, `CLAUDE.md`, `README.md`, `CHANGELOG.md`, `.mcp.json` (the MCP servers of the project, such as Figma), `.nojekyll` (GitHub Pages serves the files as they are, so the project book can read the Markdown files), and `Index.md`, the list of the files in `01_Research/`, `02_Analysis/`, `03_Ideation/`, `04_Specifications/` and `07_Test/` with their tags (see "Index" below) |
| `00_Intro/` | The project brief and the metadata schema |
| `00_Intro/Brief/` | The project brief |
| `00_Intro/Metadata/` | The metadata schema: the block every file starts with and its allowed values |
| `01_Research/` | The research, in numbered folders in the order they were created |
| `01_Research/01_Questions/` | The initial research questions and the prompt that generated them |
| `01_Research/02_Plan/` | The research plan, the desk research instructions, the progress record and the open issues |
| `01_Research/03_Desk_Research/Doc_Notes/` | One synthesis note per source, in a folder per source category: notes written from the sources, not the sources themselves |
| `01_Research/03_Desk_Research/docs/` | Documents downloaded from the sources, in one folder per category. Excluded from Git |
| `01_Research/03_Desk_Research/docs_md/` | Markdown conversions of the documents and text captures of web pages, in one folder per category. Excluded from Git |
| `01_Research/04_Interviews/` | The interview script, recordings, automatic transcripts and one notes file per interview |
| `01_Research/05_Survey/` | The commuter survey in six languages, where to post it, the script that builds the forms, the answers and the results |
| `02_Analysis/` | Touchpoints, features and user stories built on the research, one file per item in `01_Touchpoints/`, `02_Features/` and `03_User_Stories/`, each folder with its index (`00_…_index.md`); the research web page, a dated snapshot; the prompts that generated them |
| `03_Ideation/` | How-Might-We questions, the concepts generated for them, their families, their marks and the chosen concept |
| `03_Ideation/01_How_Might_We/` | The How-Might-We questions, clusters and superclusters, one file each, with their index |
| `03_Ideation/02_Ideas/` | Marco's and the AI's concepts and their families, one file each, with their indexes, the marks and the chosen concept |
| `03_Ideation/00_Ideation_Prompts/` | The course prompts for the ideation steps: How-Might-We, ideation, clustering, prioritisation, concept |
| `03_Ideation/_old/` | The first round of ideation, archived when the process was restarted |
| `04_Specifications/` | The instructions for writing the specifications from the user stories, and the specifications themselves: the overview, the foundation (architecture, information architecture, start page, initial set-up) and one file per behaviour, with the open questions in `01_Open_Questions/` |
| `05_Prototype/` | The frontend-only prototype: its instructions in `instructions/Prototype_Instructions.md`, the mock datasets in `data/`, the screens in `hairline_prototype/` (the Hairline look with Hanken Grotesk; the NYCTA screens, the test build and the Schibsted copy archived in `archive/` on 2026-12-18), their scripts in `js/`, the web components in `components/`, the style and the assets; `archive/` keeps the pages and components taken out, for later |
| `07_Test/` | The user tests of the prototype: one folder per test, with the moderator's script (and its translations), the notes of each session and the logs of agents run as testers |
| `08_Pitch/` | The pitch of the app: the HTML deck (`index.html`) and the chain from the features shown back to the research evidence |
| `09_Project_Book/` | The project book: the whole project on one HTML page, as a wiki, one section per folder from the brief to the user test, linking to the files |

Put a new document in the folder it belongs to, not in the root. Create a new folder only when a document fits none of these.

### Index

`Index.md` in the repository root has one line for every Markdown file in the `01_Research/`, `02_Analysis/`, `03_Ideation/`, `04_Specifications/` and `07_Test/` folders and their subfolders. Files outside them are not listed, and neither are the `README.md` files, the interview transcripts and the lists of sources (`*_candidates.md`, `*_to_obtain.md`). It exists so that an agent can connect and find things quickly without searching the whole repository.

- **Format of a line, exactly:** `- filename — [tags · status · grade · confidence]`. The tags include the activity (`desk`, `interview`, `survey` or `internal`).
- **One line per file.** No summaries, no commentary, no interpretation.
- **Groups and order:** files are grouped by folder; inside a group the lines follow the `date` of the metadata block, oldest first.
- **Status is shown as it is.** A file still marked `draft` keeps that status in its line; do not hide it.
- **Nothing is invented.** A missing field is written `unknown`. A file with no metadata block is listed with every value `unknown`, and Marco is told.
- **Report** to Marco any file that could not be read and any file whose declared activity does not match its file name, for example a file named "interview" whose tags say `desk`.
- **Start from `Index.md` when looking for something.** Search it for a tag (section 8 of `00_Intro/Metadata/metadata_schema.md`), then open only the files it points to. Go to the folder READMEs for what each file says.
- **Keep it current.** When you create, rename, move or delete a file, or change its tags, status, grade, confidence or date, update its line in the same change.

### Folder guides

Every folder has a `README.md` that says what is in it, which file to read for what, and what not to read in full. They exist to save reading.

- **Read the README of a folder before opening its files**, and open only the files it points you to.
- For the sources, go `01_Research/README.md` → `01_Research/03_Desk_Research/Doc_Notes/README.md` → the `README.md` of one category, which is the index of its sources → the single source files you need. Do not open the source files one by one, and do not read the text copies in `01_Research/03_Desk_Research/docs_md/` from start to finish: search them.
- **Keep the READMEs current.** When you add, remove, rename or regrade a file, or change its content substantially, update the README of its folder in the same change, including the counts and the state it reports. This covers every kind of file, not only Markdown, for example `04_research.html` (instruction 35).
- A README describes and points; it does not hold findings or rules. Rules stay in this file, in `00_Intro/Metadata/metadata_schema.md` and in `01_Research/02_Plan/02_desk_research_instructions.md`.
- The `README.md` in the repository root is Marco's own front page; do not change it unless he asks.
- README files have no metadata block.

### Network

The files are connected by Markdown links, by the `related` field of the metadata block and its "Connections" section, by the lines of `Index.md` and by the rows of the folder READMEs. Keep the whole network working.

- **In the same change.** When you create, move, rename or delete a file or a folder, update every link, `related` entry, "Connections" sentence, `Index.md` line and README row that names it, in the same change and in every file of the repository, not only in its folder.
- **Check before committing.** After the change, check that every relative link opens an existing file and that every name in a `related` field exists in the repository and only once. Fix what you broke. Report to Marco the links that were already broken and the ones that point to files not written yet, such as the planned outputs.
- **History stays as it was.** Do not rewrite `CHANGELOG.md`, the old log lines of `01_Research/02_Plan/03_progress.md`, the transcripts, or the prompts of Marco and of the course: they keep the paths of their time.

Contents:

1. General instructions
2. Change log
3. Desk research
4. File metadata

## 1. General instructions

This section is the running list of the standing instructions Marco gives during the project.

### How to keep this list

- Whenever Marco gives an instruction that is generic or general, meaning it applies beyond the task at hand, add it to the log below in the same turn, before or while carrying it out.
- Record the date, the instruction in plain words, and the reason if he gave one. Do not invent a reason.
- An instruction that needs more than a few lines gets its own section in this file, and the log entry points to it.
- If a new instruction replaces an older one, mark the older entry as replaced; do not delete it.
- If you cannot tell whether an instruction is general or only for the current task, ask Marco once and carry on with the task.
- Adding to this list is a modification of this file, so record it in `CHANGELOG.md` as described in section 2.
- Tell Marco what you recorded, so he can correct it.

### Log

| # | Date | Instruction | Reason given |
| --- | --- | --- | --- |
| 1 | 2026-10-05 | Replaced by 7. Never overwrite a document that is being modified: save a new `_v<N>` version with a note explaining why the change was requested. | Not stated |
| 2 | 2026-10-05 | Keep the rules on tracking changes in a Markdown file that every agent uses. | So that every agent follows them |
| 3 | 2026-10-05 | Replaced by 11. Keep the desk research instructions in the agent files. | The agent is the one doing the desk research |
| 4 | 2026-10-05 | Record in this file every generic or general instruction Marco gives while the project goes on. | Not stated |
| 5 | 2026-10-05 | Always use English in every file. Details under "Language" below. | Not stated |
| 6 | 2026-10-05 | Every file starts with a metadata block: source, date, channel, method, confidence, tags. Details in section 4. | Not stated |
| 7 | 2026-10-05 | Updated by 10 (one log for the whole project, not one per file). Do not create a versioned copy for each change. Update the original file under its base name and record each modification in `<name>_log.md`. Details in section 2. | The folders were filling up with files, and working on the base name is simpler for the agent |
| 8 | 2026-10-05 | Updated by 9 (the log is for file history only). Log files have no metadata block. The log can show a new agent what not to do. | The logs are useful to a new instance of the agent to understand what not to do |
| 9 | 2026-10-05 | Do not use the log for the project's analysis and generation activities. It is only there to track the history of the files. Details in section 2. | The log is needed only to track file history |
| 10 | 2026-10-05 | Keep a single log file for the whole project, `CHANGELOG.md`, not one log per document. Details in section 2. | One log per file increases entropy |
| 11 | 2026-10-05 | Keep the desk research instructions in a single file of their own, `01_Research/02_Plan/02_desk_research_instructions.md`, not inside this file. Details in section 3. | Marco wants a file that contains only the desk research plan |
| 12 | 2026-10-05 | Keep the metadata block definition in its own file, `00_Intro/Metadata/metadata_schema.md`, and take metadata values only from its fixed lists. Details in section 4. | To systematise the metadata so that categories and tags do not multiply |
| 13 | 2026-10-05 | Grade every source, record confidence as an honest value, verify every citation by opening it, and trace every claim to its source. Details in `00_Intro/Metadata/metadata_schema.md` and `01_Research/02_Plan/02_desk_research_instructions.md`. | Not stated; taken from a slide Marco shared ("Sources, confidence") |
| 14 | 2026-10-05 | Do not set arbitrary steps or numbers for the research. For each source category, draft a concise candidate list for Marco to vet; what follows is decided with him once it is known which sources there are and how many. Details in `01_Research/02_Plan/01_plan.md` and `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco did not like the arbitrary pilot step and wants to vet the sources before deciding |
| 15 | 2026-10-06 | While doing the desk research, keep everything tracked in `01_Research/02_Plan/03_progress.md`, updated as the work goes, so that the work can resume without starting over if tokens run out. Details in section 13 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco may run out of tokens and wants to restart without redoing everything |
| 16 | 2026-10-06 | Convert every downloaded PDF to Markdown with `pymupdf4llm` (OCR with `tesseract` where needed) into `01_Research/03_Desk_Research/docs_md/`, with the same name as the PDF. Details in section 11 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco wants the PDFs as Markdown files and asked to install and use these tools |
| 17 | 2026-10-06 | Extend the research scope from Europe to the Western countries and the more advanced countries of the rest of the world that resemble the West, mainly to find technology solutions and pain points. Details in section 3 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco is not sure that what was found in Europe is valuable, especially for technology solutions and pain points |
| 18 | 2026-10-06 | Include sources in languages other than English, searched in their own language, and note which tools to install to read them (in `01_Research/02_Plan/03_progress.md`). Details in section 3 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco wants the research to cover the wider scope in the languages of those countries |
| 19 | 2026-10-06 | Every source gets Markdown files: PDFs are converted, and web pages are captured as text, into `01_Research/03_Desk_Research/docs_md/`. Details in section 11 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco wants the Markdown files of the sources first, and the interpretation later |
| 20 | 2026-10-07 | Keep `01_Research/03_Desk_Research/docs/` and `01_Research/03_Desk_Research/docs_md/` split by category, with the same folder names as `01_Research/03_Desk_Research/Doc_Notes/`. Details in section 11 of `01_Research/02_Plan/02_desk_research_instructions.md`. | Marco wants the sources divided by category |
| 21 | 2026-10-07 | For the papers, do not ask anything more: keep all, download and convert. Then continue through the remaining categories with the extended scope until the desk research is finished, updating the progress file, and leave the interpretation for later. | Marco wants the collection finished before the interpretation |
| 22 | 2026-10-07 | Keep a `README.md` in every folder that guides agents to the right file, so that they do not read every Markdown file each time; read the README of a folder first and keep it current. Details under "Folder guides" below. | To guide agents without making them read all the Markdown files every time |
| 23 | 2026-10-07 | Widen the scope of the brief: do not think only of the Italian commuter, make a general analysis of commuting in multimodal environments, and decide the rest later ("e poi vediamo"). Applied on 2026-10-08: "Scope" section in `00_Intro/Brief/brief.md` and section 3 of `01_Research/02_Plan/02_desk_research_instructions.md`. | In Italy 86% use the car (Marco's figure, as he stated it) |
| 24 | 2026-10-12 | Keep the tags to the smallest possible set, in the order phase, origin, type, topics: a phase tag (`research` now, `design` and `development` later), an origin tag in place of the `channel` field (`desk`, `interview`, `internal`), nine type tags and the eight topic tags. Details in section 8 of `00_Intro/Metadata/metadata_schema.md`. | To assign the tags of the metadata layer correctly, with the fewest tags possible for the knowledge base |
| 25 | 2026-10-12 | Keep `Index.md` in the repository root with one row per file showing the file name and its tags; use it first to find and connect files, and update it whenever a file or its tags change. Details under "Index" above. | To help the agent connect and find things faster, without searching the whole repository |
| 27 | 2026-10-12 | Tag the single pain points with a small, granular set of terms (twelve pain-point tags, section 8 of `00_Intro/Metadata/metadata_schema.md`), and keep the findings of each interview inside its notes file without the finding numbers of the earlier analysis, which will come back under another naming system. | The analysis will come back in another form with another categorisation of the findings |
| 28 | 2026-10-12 | Do not list `README.md` files in `Index.md`. | Not stated |
| 29 | 2026-10-12 | Texts written for respondents, such as the survey, are made in the languages of the places where they are posted, one file per language; the reference version stays in English. | The survey has to reach Italians and people in other countries |
| 30 | 2026-10-12 | Do not list the interview transcripts or the lists of sources (`*_candidates.md`, `*_to_obtain.md`) in `Index.md`. | Not stated; taken from Marco's own edit of the index |
| 31 | 2026-10-16 | Keep the notes on the sources in `01_Research/03_Desk_Research/Doc_Notes/`, next to the documents they are written from (`docs/`, `docs_md/`), with a name that says they are synthesis notes and not the original sources. | The folder held synthesis notes, and its old name `Sources` suggested the original sources |
| 32 | 2026-10-19 | Use the origin tag `survey` for files whose content comes from the answers to a questionnaire. Details in section 8 of `00_Intro/Metadata/metadata_schema.md`. | The survey results did not come from an interview, and no origin tag fitted them |
| 33 | 2026-10-19 | Updated by 34 (commit without being asked). Whenever Marco asks for a commit, push it to GitHub right after. | Not stated |
| 34 | 2026-10-22 | Replaced by 49. After every update to the repository, commit and push to GitHub automatically, without waiting to be asked. One commit per completed request, with a message in English that describes the change. | Not stated |
| 35 | 2026-10-26 | Update the `README.md` of the folder every time a file in it is added or substantially modified, whatever kind of file it is. Details under "Folder guides" above. | `04_research.html` had been added to `02_Analysis/` without a row in its README |
| 36 | 2026-11-01 | Name the files of `03_Ideation/` with a progressive number at the start, in the order of the process: `00_How_might_we_index.md`, then `02_…`. The archive in `_old/` keeps its names. | Not stated |
| 37 | 2026-11-02 | Number the folders of `01_Research/` in the order they were created (`01_Questions/` to `05_Survey/`; Analysis, numbered `06_` at first, was then moved to the root as `02_Analysis/`), and number the files inside that have no progressive number yet, in the order they were created. Files that already carry a number or an ID keep it (source IDs such as `GR-001`, the course prompts `prompt-01-…`). The interview files stay without numbers. The plan and the instructions for running it go in `01_Research/02_Plan/`. | To put order in the research folder |
| 38 | 2026-11-02 | Keep the whole network of the files working: when a file or folder is created, moved, renamed or deleted, update every link, `related` entry, "Connections" sentence, `Index.md` line and README row that names it, then check that all links and `related` entries still resolve. Details under "Network" above. | Not stated; asked after the research folders were renumbered and moved |
| 39 | 2026-11-09 | Withdrawn on 2026-11-16 when the prototype was deleted, then restored the same day with its instructions. Build the prototype frontend only (no backend, API or server-side code), in plain HTML, CSS and JavaScript without external tools or libraries unless necessary, in `05_Prototype/` with folders for HTML, CSS, JS, assets, instructions and data; every content comes from commented mock datasets in `data/`, replaceable by real client data; a placeholder stylesheet until Marco provides his. Details in `05_Prototype/instructions/Prototype_Instructions.md`. | To represent the interface, flows and interactions, not to build a working app |
| 40 | 2026-11-16 | Do not follow the chosen concept (`03_Ideation/02_Ideas/05_Chosen_concept.md`) for now: do not use it as an input for specifications or other work, and give every user story the same priority. Written into `04_Specifications/Spec_instructions.md`, section 1. | Marco does not want to follow the chosen concept right now |
| 41 | 2026-11-16 | When a specification needs another element to work (information, a setting, an object, a choice of the user), that element must be specified too, in the same or another specification: how it is included, entered, configured or obtained. Written into the rule "Logic, not screens" of `04_Specifications/Spec_instructions.md`. | Not stated; Marco's example: to monitor a route, the user must be able to set which route to monitor |
| 42 | 2026-11-16 | Specifications declare what they depend on and provide, and the dependencies are checked; a behaviour also covers the state before its elements are set up; conflicting stories go to Open questions; a story is judged against the purpose in the foundation; concepts are references only; existing specifications are edited in place with stable numbers; a final completeness check closes the work. Accessibility and data retention are left for later (accessibility of the prototype updated by 54). Details in `04_Specifications/Spec_instructions.md`. | Marco accepted the agent's review; accessibility and data retention are details for the future, since this is a prototype |
| 43 | 2026-11-16 | Keep the open questions of the specifications in a separate folder, `04_Specifications/01_Open_Questions/`, one file per question, each tracing the chain that links it to the research; keep the questions the research does not support, and flag them. Details in section 5 of `04_Specifications/Spec_instructions.md`. | To check the open questions later |
| 44 | 2026-11-16 | For the first draft of the prototype: build a screen for every specification; take the set-up data from the mock datasets so that every screen is consistent (what is typed is not kept); use provisional values where a specification leaves a question open, marked with its OQ; one persona, a scenario selector, simulated messages, one mock clock, an index of the screens. Details in section 9 of `05_Prototype/instructions/Prototype_Instructions.md`. | Not stated; Marco's answers to the blocking questions before the first draft |
| 45 | 2026-11-18 | Specifications take the architecture into account: a frontend-only prototype to test UX, UI and flows (no backend, no API), an interface made of web components, all data from mock datasets in the `data/` folder. The foundation designs the start page and the initial set-up of the profile and the usual trips. Replaces the technology-agnostic rule. Details in sections 3, 4 and 6 of `04_Specifications/Spec_instructions.md`. | Not stated |
| 46 | 2026-11-18 | Specifications take into account an information architecture: the foundation defines the pages (or uses the project's own), and every specification says on which pages the functions it describes are placed. Details in section 3 and the templates of `04_Specifications/Spec_instructions.md`. | Not stated |
| 47 | 2026-11-18 | Replaced by 49. In this phase, do not commit or push automatically: leave the changes in the working tree, and commit and push only when Marco asks. Suspends 34 until Marco says otherwise. | Not stated |
| 48 | 2026-11-18 | Keep the web components of the prototype in a folder of their own, `05_Prototype/components/`, one file per component, named after its tag. Details in section 3 of `05_Prototype/instructions/Prototype_Instructions.md`. | Not stated |
| 49 | 2026-11-19 | Replaced by 69. After every change, commit, with a message in English that describes it, but do not push: Marco pushes himself at the end of the session. Replaces 34 and 47. | Marco pushes when he shuts down the computer or goes to bed |
| 50 | 2026-11-21 | When Marco says to carry out ("eseguire") a specification, build it in the prototype following the foundation, `04_Specifications/SPEC-01_foundation.md`. If building it conflicts with changes Marco asked for by hand on the prototype, ask him before going on. | Not stated |
| 51 | 2026-11-23 | Messages are written by the user and never prescribed only for sharing updates (SPEC-06). Wherever else a specification or the prototype would prefill or prescribe a message for the user (for example a complaint or claim), ask Marco each time before deciding. | Not stated |
| 52 | 2026-11-23 | Every page of the prototype is made of web components: nothing is built by hand in a page or its script; an element with no component gets a new one. The style of the prototype is `06_Design/Style.md`. Details in sections 3 and 4 of `05_Prototype/instructions/Prototype_Instructions.md`. | Not stated |
| 53 | 2026-11-23 | Every instruction Marco gives while refining the prototype is carried into the specifications in the same change: edit the specifications it touches (rules, pages, components, datasets, acceptance criteria, SPEC-00), so that at the end the specifications match the pages and features of the prototype exactly. | So that at the end the specifications match the prototype exactly |
| 54 | 2026-11-29 | The prototype is accessible at least at WCAG 2.2 level AA on the screen it is designed for, the mobile view (390 × 844 CSS px, default): font sizes, size of touch targets in pixels, contrast, reflow, focus. A dedicated accessibility agent, `.claude/agents/accessibility.md`, holds the numbers, checks and fixes the prototype, and writes the irregularities and the actions to resolve them in `05_Prototype/Accessibility_report.md`, leaving the doubts to Marco; run it after changes to the style or the components. | Marco found the elements too small for the mobile size |
| 55 | 2026-11-30 | The icons of the prototype are Pictogrammers Material Design Icons, in `05_Prototype/assets/icons/mdi/`. The other sets compared (AIGA/DOT, Maki, Temaki, Material Symbols, Font Awesome, Phosphor) stay outside the repository. | Marco chose it among seven free sets close to the Isotype style; the others only took up space |
| 56 | 2026-12-01 | Write commit messages with the Conventional Commits types: `<type>(<optional scope>): <description>` in English, with type `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` or `revert`; for example `feat(prototype): edit trip page` or `docs(specs): SPEC-17 rule 6`. Applies to the commits of 49. | Not stated |
| 57 | 2026-12-01 | Fields and the other elements of the interface follow the rules of a usual design kit that meets WCAG: the parts of one component sit closer than two components (a label 2px from its field, 16px from one field to the next), every field of a form is the same, a checkbox sits on the left of its text, buttons side by side keep 16px between them with "Back" on the left (Back updated by 64). Details in "Spacing and grid" of `06_Design/Style.md`. | Not stated |
| 58 | 2026-12-02 | The error of a field (left empty, or filled wrong) is shown right under that field, in small red type; an email field checks the form mail@domain and its error explains it. Details in "Spacing and grid" of `06_Design/Style.md`. | Not stated |
| 59 | 2026-12-02 | Updated by 60 (an empty field is flagged only on going on). In a flow of steps, going back finds what was entered still there; a field entered and left without being filled shows its error as soon as it is left. Details in `06_Design/Style.md` ("Spacing and grid") and `04_Specifications/SPEC-01_foundation.md` (Account and first opening). | Not stated |
| 60 | 2026-12-02 | On leaving a field, flag only a value typed wrong; an empty field is flagged when the commuter tries to go on. A button to go on may look off until the form is complete, but stays reachable (`aria-disabled`, not `disabled`) and, pressed, shows the errors. Updates 59. Details in `06_Design/Style.md`. | Marco followed the accessibility agent's recommendations (Doubts 28 and 29) |
| 61 | 2026-12-02 | Updated by 67 (cleared only on entering the scenario Registration). What is entered at registration is kept in the browser (localStorage) and shown by the other pages of the prototype when nothing is set up, in place of the mock data; choosing the scenario Registration clears it. An exception to "nothing is stored" of SPEC-01. Details in `04_Specifications/SPEC-01_foundation.md` (Architecture, Account and first opening). | Not stated |
| 62 | 2026-12-09 | Make changes in Figma only when Marco asks for them. A change to the prototype or the specifications is not carried into the Figma file unless he says so. | Not stated |
| 63 | 2026-12-12 | Every dialog of the prototype darkens and blurs the page under it, so that it stands out, has 16px corners and, in the mobile view, stays inside the phone frame; a form that adds an item to a list, such as a favourite address, opens in a dialog with room between "Close" and the fields. Details in "Dialogs" of `06_Design/Style.md`. | Not stated |
| 64 | 2026-12-12 | Updated by 66 (Back with its words, above the title). Back is the arrow alone, at the top, on the left of the title of the page or step, everywhere there is a way back (registration, set-up, page heads); title and arrow on the left for now. In a flow of steps the bottom buttons are pinned in a bar at the bottom, one under the other, as wide as the column: the secondary choice (Skip) above, the button that goes on (Proceed) last. Updates 57 on Back. Details in "Back and the bottom bar" of `06_Design/Style.md`. | Feedback Marco received, which he agrees with |
| 65 | 2026-12-12 | Never change the components of the prototype (the web components in `05_Prototype/components/` and their shared style, such as the fields) unless Marco says so explicitly in a request. A fix for one screen or dialog stays scoped to it. | A change made for the favourite address dialog altered the fields shared with the other steps |
| 66 | 2026-12-13 | Back is "← Back to <where>", the arrow and the words, on a row of its own above the title of the page or step, everywhere there is a way back. Updates 64 on Back (no longer the arrow alone beside the title). A dialog scrolls only when it must: with the drawn keyboard up, or when the screen is too short. Details in "Back and the bottom bar" and "Dialogs" of `06_Design/Style.md`. | Marco's answers to the accessibility Doubts 30 and 32 |
| 67 | 2026-12-14 | A trip is made only by searching a destination and saving the way ("Save to your trips"): no set-up and no other way to create one. The set-up page and its prompts ("Missing … Set it up") are removed; what it asked is entered at registration or on Save a trip. Details in `04_Specifications/SPEC-01_foundation.md` (Initial set-up, Start page). | "Ormai basta il flusso": search a route and save it |
| 67 | 2026-12-13 | While the prototype is tested, remember what the commuter chooses from one screen to the next: the steps of the registration as they are filled, the favourite addresses and the trips saved (also the history and the bookings), kept in the browser; start again from nothing only on entering the scenario Registration, not at each page. Updates 61. Details in `04_Specifications/SPEC-01_foundation.md` (Account and first opening, Data). | Not stated |
| 68 | 2026-12-13 | Show the focus ring only when the keyboard is used: not after a tap or a click, on fields too. Details in "Spacing and grid" of `06_Design/Style.md`. | Not stated |
| 69 | 2026-12-14 | After every change, commit and push to GitHub, so that the prototype on GitHub Pages is always up to date. Replaces 49. Commit messages as in 56. | So that the prototype on GitHub Pages updates without Marco pushing from his PC |
| 70 | 2026-12-14 | List the Markdown files of `07_Test/` in `Index.md` too, as those of the research, analysis, ideation and specifications folders. Details under "Index" above. | Not stated; Marco asked to update the Index for the test files |
| 71 | 2026-12-14 | Name the files of `07_Test/` with a progressive number at the start, in the order they were created (`01_script.md`, `02_script_it.md`, …), in each folder; the `README.md` files keep their names. | Not stated; Marco asked to rename the test files in the order of their creation |
| 72 | 2026-12-18 | When the prototype changes, record again the loops of the pitch deck (`08_Pitch/media/`) from the current prototype, and set again the times of the steps beside them, with `08_Pitch/recorder/`. Details in `08_Pitch/README.md`. | So that the pitch always shows the prototype as it is |
| 73 | 2026-12-18 | Fields of the prototype (Hairline look) have corners rounder than the buttons and squarer than 20px (12px), and their label starts where the corner ends, not over the curve: addresses, card, PIN, destination. On a phone, Enter in a field that has nothing to choose (the PIN, the search of a destination) hides the keyboard. Details in `06_Design/Style.md` ("Spacing and grid") and `04_Specifications/SPEC-01_foundation.md` (`<phone-keyboard>`). | The labels sat on nothing over the round corner; the keyboard stayed up after Enter |
| 74 | 2026-12-18 | Every button of the prototype has the same corners, those of the buttons (4px in the Hairline look), wherever it is, over the map and in drawers too; cards that hold fields, such as the favourite addresses, take the corners of the fields (12px). Details in `06_Design/Style.md` ("Spacing and grid"). | "Sono tutti bottoni [...] tutti i bottoni devono avere la stessa roundness" |
| 76 | 2026-12-18 | When the commuter types in a field on a phone, the screen frames that field, 40px from the edge of the screen, and an address with its suggestions shows them under it, above the keyboard. Details in `04_Specifications/SPEC-01_foundation.md` (`<phone-keyboard>`). | The suggestions of an address were under the keyboard and had to be scrolled |
| 75 | 2026-12-18 | After every change to the pitch (`08_Pitch/`), end the reply with its GitHub Pages link, https://mpzz80.github.io/TAG-TEST/08_Pitch/index.html, once the change is online. | Not stated |
| 77 | 2026-12-18 | The page with the notifications and the list of the screens for review is for Marco only: it stays on his computer (`05_Prototype/hairline_prototype/review.html`, in `.gitignore`), never published or linked. The configurator, the grey bar at the top, and the bar of the registration flow show only on his computer too (`file://` or `localhost`). Whoever opens the prototype, from the project book too, starts from the registration. Details in section 9 of `05_Prototype/instructions/Prototype_Instructions.md`. | Not stated |

### Language

- Every file in the project is written in English, whatever language Marco uses in the conversation.
- This covers content, headings, metadata, change logs and file names.
- The only exceptions are a verbatim quote from a source or an interviewee, which stays in its original language with an English translation, and the texts written for respondents, such as the survey translations in `01_Research/05_Survey/`.

## 2. Change log

Marco wants a trace of what changed in each file and why, without filling the folders with copies or extra files. Each document keeps its base name and is edited in place, and every change is recorded in one log for the whole project: `CHANGELOG.md` in the repository root.

### Rules

1. **Edit the original file in place.** Always work on the file with the base name, for example `01_Research/02_Plan/01_plan.md`. Do not create `_v<N>` copies or other duplicates.
2. **Record the change in `CHANGELOG.md`.** There is one log for the whole project. Do not create a log per file or per folder.
3. **One entry per request**, even when the request changed several files. List all of them in the entry.
4. **Never rewrite or delete past entries.** The log only grows.
5. **Update the `date` field** in the metadata block of each document you changed (see section 4).

### What the log is for

- The log tracks the history of the files, and nothing else.
- **Do not use it for the project's analysis or generation work.** It is not a source, not evidence and not context for research, synthesis, questions, scripts or any other project content. Do not quote it or draw findings from it.
- You may consult it to answer a question about a file's history, or to check whether a way of handling files was already tried and dropped. The standing rules themselves are in section 1, which is where to look first.

### When to log

- **Log** every modification to a file that already exists: the brief, the questions, the plan, the interview script, research outputs, this file, and any other Markdown document in the project.
- **Log** the creation of a new file with one "File created" entry.
- **Do not log** the edits you make while still writing a file in the same task that created it.
- Changes to `CHANGELOG.md` itself are not logged.

### Entry format

Entries go newest first, under the introduction of the log:

```markdown
## 2026-10-05 20:42

- **Files:** `01_Research/02_Plan/01_plan.md`, `AGENTS.md`
- **Change:** <what was modified, in one to three lines>
- **Why:** <Marco's reason, in his terms>
- **Do not:** <only when the change reverses an earlier approach: what was abandoned and must not be reintroduced>
```

- **Date and hour:** take them from the system clock (run `date`). Do not estimate them.
- **Files:** paths from the repository root.
- **Change:** specific enough that Marco can find the modification in the file.
- **Why:** this is the important line. Record the reason Marco gave for asking, not a second description of the edit. If he gave no reason, quote his request and write "reason not stated". Do not invent a motive. For a change the agent made on its own initiative, say so and give the agent's reason.
- **Do not:** add this line whenever Marco reverses or rejects something. Leave it out otherwise.

### After a change

Tell Marco which files you changed and what you wrote in the log, so he can correct the entry if it is wrong.

## 3. Desk research

The desk research instructions are in their own file: `01_Research/02_Plan/02_desk_research_instructions.md`. That file is the only copy; do not repeat its content here.

- Read it in full at the start of every desk research session, before searching for anything.
- `CLAUDE.md` imports it, so Claude Code loads it automatically. Other agents must open it themselves.
- The activities, their outputs and the run order are in `01_Research/02_Plan/01_plan.md`.

## 4. File metadata

Every file in the project starts with a metadata block: `source`, `date`, `method`, `status`, `grade`, `confidence`, `tags`. It is the first thing in the file, before the title, and it is not optional.

The block, the rules and the allowed values are defined in one place: `00_Intro/Metadata/metadata_schema.md`. That file is the only copy; do not repeat its content here.

- Take every value from the lists in that file. Do not invent new categories or tags.
- If no listed value fits, propose a new one to Marco and add it to the schema before using it.
- `CLAUDE.md` imports the schema, so Claude Code loads it automatically. Other agents must open it themselves.
