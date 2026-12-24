# Development and Contribution Guide

<p align="center">
  <a href="./CONTRIBUTING.md">English</a> | <a href="./CONTRIBUTING.zh.md">中文</a> | <a href="./CONTRIBUTING.ja.md">日本語</a>
</p>

[← Back to the project overview](./README.md)

This guide covers local development, account and API configuration, and the workflows and formatting rules for contributing to The Kai Project.

## 🛠️ Local Development

### Requirements

- Node.js `>=22.12.0`
- Yarn `>=1.22.0`

### Run locally

Install dependencies and start the development server:

```bash
yarn install
yarn dev
```

Then open `http://localhost:3000`.

To build and preview the production bundle locally:

```bash
yarn build
yarn serve
```

### Helper scripts

Useful repository scripts:

```bash
yarn test
yarn generate:universities
yarn generate:site-stats
yarn generate:contributors
yarn tags:generate
yarn content:validate
yarn tags:audit
yarn documents:validate
yarn review:format
yarn api:validate
```

- `yarn test`: run the automated tests under the repository-root `tests/` directory locally.
- `yarn generate:universities`: regenerate `src/data/universities.js` after changing the `docs/` directory structure or `_category_.json` labels.
- `yarn generate:site-stats`: regenerate `src/data/siteStats.json` and `src/data/documentTitles.json` from the same local content scan used by API generation; development and production builds run it automatically.
- `yarn generate:contributors`: refresh `src/data/githubContributors.json` from GitHub while retaining the existing cache if the network request fails.
- `yarn tags:generate`: regenerate `docs/tags.yml` from the subject files under `src/data/tagTaxonomy/`.
- `yarn content:validate`: validate document identities, generated tag metadata, normalized Description sections, and structured data under `src/data/`, including links, university metadata, site statistics, document titles, and the tag taxonomy.
- `yarn tags:audit`: summarize site-wide school, subject, subsubject, topic, pending, and deprecated tag usage.
- `yarn documents:validate`: validate automatically derived document UUIDs and the current overrides / historical aliases stored only for renamed paths.
- `yarn review:format`: review answer-document formatting under `docs/` before opening a PR.
- `yarn api:validate`: validate the structured data used by the public JSON API.

Automated test files under the repository-root `tests/` directory are tracked in Git. Contributors must run `yarn test` locally and fix any failures before committing changes or opening a PR; The deployment workflow runs the same test suite for pull requests and pushes to `main`. Audit reports under `audits/` remain local-only, ignored by Git, and are not tracked.

Contributor-editable content data lives under `src/data/`: `links.json`, `universityMetadata.json`, and the `tagTaxonomy/` directory. Tag definitions are split by primary subject under `tagTaxonomy/subjects/`; global policy and school tags live alongside them. Ordinary new documents derive UUIDv5 directly from `docId` and require no identity-manifest update. Only a move or rename requires `yarn documents:move -- <old-doc-id> <new-doc-id>`. Development and production builds refresh `siteStats.json` and `documentTitles.json` automatically; the other generated files can be maintained with the scripts above.

Each subject, subsubject, topic, and school uses one canonical English ID and required `labelZh`, `labelJa`, and `labelEn` fields in the same taxonomy record. Keep IDs in frontmatter, URLs, and saved filters; translate display text only. Optional `searchAliases` maps `zh`, `ja`, or `en` to arrays of search synonyms (for example, `{"en": ["FFT"], "zh": ["快傅里叶变换"]}`); it does not define tag IDs. Use `getTagLabel`, `getTagDescription`, `matchesTagSearch`, and `compareTagLabels` from `src/utils/tags.js` in UI code. Do not add component-specific translation tables or edit generated `docs/tags.yml`. Run `yarn tags:generate`, `yarn content:validate`, and `yarn test` after taxonomy edits.

## Account and database configuration

Public content remains readable without Supabase credentials. Account-only features such as progress, notes, annotations, private problem sets, and the leaderboard require the following configuration; those records are written directly to the database and anonymous study data is not supported.

```bash
export SUPABASE_URL="https://your-project.supabase.co"
export SUPABASE_ANON_KEY="your-anon-key"
export HCAPTCHA_SITE_KEY="your-hcaptcha-site-key"
export PROBLEM_SETS_ENABLED="true"
```

- `SUPABASE_URL` and `SUPABASE_ANON_KEY` enable authentication and account data.
- `HCAPTCHA_SITE_KEY` is optional but recommended for abuse protection on the login/register page.
- `PROBLEM_SETS_ENABLED` is a release flag. It must be exactly `true` to expose private problem-set UI; leave it unset until the latest schema is deployed and verified.

To enable account features end-to-end:

1. Create a Supabase project. For a blank project, apply `src/services/schema.sql` once as the baseline; do not reapply it to an existing database.
2. Existing databases must apply pending files in `supabase/migrations/` before publishing the frontend. Problem-set sharing requires `202611070001_problem_set_sharing.sql`; the fresh-install baseline also includes these objects.
3. Configure authentication rate limits, password policy and hCaptcha or another bot protection provider in Supabase Authentication.
4. Add the site callback URLs in Supabase Authentication → URL Configuration, including `https://your-domain/auth/callback` and `https://your-domain/reset-password`.
5. To enable website submissions, deploy `supabase/functions/content-submissions` and configure `CONTENT_BOT_TOKEN`, `CLA_ATTESTATION_SECRET`, and `CONTENT_SUBMISSION_CALLBACK_SECRET`. Forks should also set `GITHUB_REPOSITORY` to their own `owner/repo` so review Issues are created in their repository; contribution authors are resolved from confirmed public profiles rather than request data.
6. Verify nickname and private problem-set RPCs with test accounts, then rebuild with `PROBLEM_SETS_ENABLED=true`.

## Developer JSON API

Registered users can request JSON API access from the Personal Center. After a project maintainer approves the request, the user can create an API key and read exam and answer data. API keys are shown only once when created; the database stores only SHA-256 hashes.

### For registered users

1. Log in on the website and open Personal Center → Developer API, or go directly to `/me?tab=developer-api`.
2. Submit an API access request. Intended use is optional; if the use involves an organization, bulk reuse, or commercial integration, please describe it in the request.
3. Wait for project maintainer review. Once approved, the page will allow API key creation.
4. Create an API key and save the `kai_live_...` value immediately.
5. Call the content API with `Authorization: Bearer kai_live_...`. The content API does not accept anonymous requests or login JWTs.

Available endpoints:

- `GET /v1/catalog`: returns universities, departments, programs, years, and document counts.
- `GET /v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content`: queries exam documents; `include=content` returns markdown content.
- `GET /v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache`: filters by the derived learning taxonomy.
- `GET /v1/exams/{doc_id}`: returns one document by ID.

Exam rows include an immutable `documentUuid`, the original frontmatter `tags`, and derived taxonomy fields: `schoolTags`, `learningTags`, `subjectIds`, `subsubjectIds`, and `topicIds`. Ordinary new documents derive their UUID from the fixed namespace and `docId` without registration. When a path changes, run `yarn documents:move -- <old-doc-id> <new-doc-id>`; it stores only the rename exception and old-path alias in `documentIdentityOverrides.json`, so saved progress, notes, votes, and problem-set items keep the same identity. Topic IDs are namespaced as `Subject.Subsubject.Topic`; `learningTags` identifies whether each learning tag is a `subsubject`, concrete `topic`, or pending tag, and topic entries include `short_id`.

Examples:

```bash
curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/catalog"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache"
```

Successful responses include `apiVersion`, `sourceUrl`, `license`, and `contentNotice`; error responses return an `error` object with a code and message. Core public content remains openly accessible; API access, bulk reuse, redistribution, commercial integration, and other uses beyond ordinary browsing and personal study are subject to the project's separately published content/API terms, and users are responsible for obtaining any necessary permissions from the relevant rights holders.

### For project maintainers

The project exposes exam data through Supabase Edge Functions while reusing the existing login system as the developer identity layer.

1. Apply [src/services/schema.sql](src/services/schema.sql) once to a blank database. It directly creates the complete baseline as of 2026-09-16, including solution, correction, admission-data and experience submissions. Never reapply it to an existing database.
2. Deploy the functions in [supabase/functions](supabase/functions). Production GitHub Actions uses `SUPABASE_ACCESS_TOKEN` and `SUPABASE_PROJECT_REF` for function deployment; `SUPABASE_DB_PASSWORD` is additionally required only when a new database migration exists:

```bash
npx supabase functions deploy developer-api-keys --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy kai-api --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy content-submissions --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-session --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-context --project-ref "$SUPABASE_PROJECT_REF"
```

`kai-api` and `agent-context` share the static body loader in `supabase/functions/_shared/published-content.ts`. The Supabase CLI and GitHub Actions bundle it automatically, so there is no file to copy and no function to update manually in the Dashboard.

Published body schema v2 stores `fullMarkdown` once and represents sections as UTF-16 `[start, end]` ranges. The shared loader accepts v2 and reconstructs the `sections` strings returned by the API; retired v1 bodies are rejected. GitHub Actions deploys the backend before publishing Pages. For a manual release, deploy `kai-api` and `agent-context` first, then publish the site. Rollbacks must retain v2 body artifacts.

`yarn math:styles` regenerates the shared KaTeX layout classes from the current Markdown; the development and production build commands run it automatically. SSR and client rendering use the same generated dictionary, while styles not in that dictionary remain inline. Local and school-sharded builds emit one content-addressed stylesheet and one shared early chunk-recovery script. The recovery script uses a stable file path with a version query so cached pages can still load it after an update. Keep it blocking and before application bundles.

3. Markdown bodies are not mirrored into PostgreSQL; the build publishes them by stable UUID under `/api-content/v1/documents/`. Every push to `main` exports catalog SQL from the same website build, then automatically syncs document identities, paths, titles, tags, and content hashes using the existing `SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF`, and `SUPABASE_DB_PASSWORD`. GitHub Actions does not need `SUPABASE_SERVICE_ROLE_KEY`. Sync and completeness checks run in one transaction; failure blocks Pages deployment. Automatic sync retains historical aliases and old catalog rows without changing user sets, notes, or progress.

For a manual local sync that also prunes unpublished catalog rows, temporarily supply the service-role key in a trusted terminal:

```bash
printf 'Supabase service-role key: '
IFS= read -r -s SUPABASE_SERVICE_ROLE_KEY
printf '\n'
export SUPABASE_SERVICE_ROLE_KEY
SUPABASE_URL="https://your-project.supabase.co" yarn catalog:sync
unset SUPABASE_SERVICE_ROLE_KEY
```

This manual command upserts UUIDs, paths, titles, links, tags, taxonomy, and content hashes, then prunes stale `document_catalog` rows. It never uploads Markdown or modifies notes, progress, problem sets, or any other user table. The JSON API and Agent fetch bodies from the static JSON published with the website.

This input method keeps the key out of shell history; never commit it or store it in GitHub Actions for this workflow.

Use `yarn documents:move -- <old-doc-id> <new-doc-id>` to preserve UUIDs when moving documents; the next `main` deployment syncs current paths and aliases automatically. Study records resolve documents through stable UUIDs; no historical canonicalization script is required. For SQL Editor recovery, `yarn catalog:export` writes the same transaction to `.local-work/outputs/problem-set-repair/document-catalog-sync.sql` without requiring credentials.

4. Keep `verify_jwt = false` for all five functions as configured in [supabase/config.toml](supabase/config.toml); each function performs its own API-key, login-token, callback-secret, or JWK verification. Configure `API_LOG_SALT` for `kai-api`. Website submissions additionally require the GitHub, CLA-attestation, and callback secrets used by `content-submissions`; the Agent bridge requires its service URL and JWK secrets before it is enabled.
5. Review requests in the `api_access_requests` table from the Supabase Dashboard: set `status` to `approved` to allow key creation, or use `rejected` / `revoked` to deny or pause access.

The current default gives approved users a baseline access configuration of `60 requests/minute` and up to `3` active keys; maintainers can adjust the access configuration stored on each request. `api_access_requests` and `api_keys` reserve fields such as `plan` and `commercial_allowed` for partner access, institutional scenarios, and tiered quota management.

## 👏 Contribution

The project encourages community contributions through multiple channels:

- GitHub Pull Requests: For contributors familiar with Git
- Website Submissions: For signed-in users submitting a new solution or correcting an existing one
- Email Submissions: For users who prefer to send content via email
- Community Discussion: Discuss exam solutions and preparation experience via Discord or the QQ group, or report incorrect answers through GitHub Issues

Contributions merged into the public exam archive and public solution library become part of The Kai Project's core public content and are intended to remain openly accessible. Sustainable operation around learning tools, data APIs, tutoring support, or partner integrations does not change the open-access nature of these accepted core public contributions.

Signed-in users can open Personal Center → Submissions, or `/me?tab=contribute`, to submit a new solution or start a correction from the relevant problem page. The form records CLA acceptance in a signed payload and creates a public GitHub Issue. After a maintainer reviews the content and adds the `submission:ready-for-pr` label, the [submission-to-PR workflow](.github/workflows/submission-issue-to-pr.yml) verifies that payload and creates a draft pull request.

New-solution conversion creates the required directories and any missing `_category_.json` files for the university, department, nested programs, and year, and commits them alongside the solution. Existing category metadata is preserved. Year labels use the submitted year (for example, `2027年度`); other labels use shared catalog names when available and directory names otherwise. The workflow also regenerates `src/data/universities.js`. Review new category labels and the submitted year in the draft PR.

When no filename is specified, generated filenames include a submission-ID suffix so Japanese subject names cannot collapse to the same ASCII date. After signature verification, the converter normalizes safely repairable `$$` delimiter lines and surrounding blank lines in the generated new-solution file, preserving the original Issue and signature. Math formatting that needs human judgment, such as double dollars inside headings or tables, remains subject to validation.

All participants are expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

### 📝 Formatting guidelines

All answer-document contributions under `docs/` should follow a consistent structure.

#### Exam answer documents

Each answer markdown document should look like this:

```markdown
---
sidebar_label: 'Title displayed in sidebar'
tags:
  - Tokyo-University
  - Physics.Thermodynamics.Grand-Canonical-Ideal-Gas
---

# Full page title

## **Author**
[Your Name](https://example.com)

## **Description**
Transcribe the complete original problem in its original language, including all conditions, formulas, subquestions, and answer requirements. Use text and LaTeX for ordinary content, and include necessary crops of the original figures beside the relevant questions. A summary, a source link, or a whole-page screenshot does not replace the transcription. Any translation should cover the same content in full.

## **Kai**
Your solution, derivation, explanation, or notes.
```

Rules enforced by the repository formatter:

- `sidebar_label` is required.
- `tags` is required.
- The first non-empty line after frontmatter must be an H1 title.
- `## **Author**` is required.
- `## **Description**` and `## **Kai**` are optional individually, but at least one of them must exist.
- If both are present, keep the order `Author` → `Description` → `Kai`.

Tag rules:

- Use canonical subsubject IDs and namespaced topic IDs from the [subject taxonomy files](src/data/tagTaxonomy/subjects). Top-level subject tags and retired topic IDs are invalid frontmatter tags. `searchAliases` only adds search terms; it does not define alternate tag IDs.
- When a concrete topic is present, do not also add its parent subsubject; the formatter treats that pair as redundant.
- Subject associations in the taxonomy should be strong associations found in actual problem content, not broad theoretical overlap.
- School tags describe university metadata; their links open the corresponding university archive. The site also derives school metadata from the first two directory levels under `docs/`.
- New subsubjects or topics may be proposed in a PR. `yarn review:format` flags unknown tags for review; register approved tags in the taxonomy and run `yarn tags:generate` before publication. The site build rejects unregistered tags.
- If a document only has a school tag and no learning tag, the formatter reports a warning. If it has only a subsubject tag, the formatter suggests adding a more concrete topic when the problem statement has enough signal.

Before opening a PR, please run:

```bash
yarn test
yarn review:format
yarn tags:audit
```

#### Admission stories and the directory

**Website submissions:** Open “Share an admission story” from the directory or Submissions, then use `/submit-experience` to recommend an external article or write an original story. Both modes share the exam archive's university/graduate-school/program data and accept multiple exam attempts. An exam year requires a summer/winter season, even when the admission year is explicit; the admission year alone is also accepted. External recommendations require a title, original URL, first publication year, and classifications; do not copy the article body. Original stories accept Markdown and use the contributor’s confirmed public nickname. Use a known parent scope and review notes when a program is missing.

Each submission creates a signed public Issue. After maintainer review and the `submission:ready-for-pr` label, the converter writes external links to `src/data/experiences/external/<source-hostname>/<admission-year>.json` or creates a native blog article with `experience` frontmatter, then opens a draft PR. Duplicate URLs are checked across all groups and become conflicts without overwriting existing entries; Zhihu share parameters and fragments do not identify separate articles. Publication requires merging and deploying the PR.

For a new fork, apply the [current baseline](src/services/schema.sql) to a blank database, then deploy `content-submissions` and configure its submission secrets. No additional upgrade SQL is required. The baseline includes `experience_data`, `admission_data`, review statuses and their constraints, and excludes experiences from solution/correction reputation points. Databases already on this version need no baseline rerun. External-link consent covers submitted metadata and does not license or reproduce the original article.

`/blog` groups on-site stories and external articles by university, graduate school, and program.

Only graduate school pages embed the story list, which readers can filter by program. Program pages no longer display stories. On `/blog`, each story shows up to three attempts by default. Readers can expand the rest. Sources remain visible, but the source filter has been removed. A story counts once per list and once in each relevant admission year.

Add an optional `outcome` to each confirmed attempt using `passed`, `failed`, `screened_out` (document screening), or `withdrawn` (withdrew after taking part). Omit it when the source is unclear. Never apply one result to every program or season. Website contributors can provide evidence in the notes for reviewers to check before adding a result. On-site stories can include a `keywords` array of search terms supported by the text.

Keep the original `outcome` values. The interface shows only “Passed”, “Failed”, and “Unmarked”, grouping unsuccessful document screening and withdrawals under “Failed”.

**Optional applicant background** appears once per story as “University · Major · Japanese / English”. Use an undergraduate school name or description such as 985, 211, 双非 or a Japanese university. Give a broad major such as math or computer science. Only include information the applicant has agreed to share. Leave unknown fields blank.

External entries and on-site frontmatter accept a top-level `background` object. Each field is an optional single-line string of up to 40 characters. Quote any numeric school category.

**On-site stories**: add a dated Markdown file under `blog/`, reference an author ID from [blog/authors.yml](blog/authors.yml), and supply `experience` classifications:

```yaml
---
title: My CBMS summer exam experience
authors: yourAuthorId
background:
  school: "211"
  major: Computer science
  japanese: JLPT N2
  english: TOEFL 92
experience:
  - scope: tokyo-university/frontier_sciences/cbms
    examYear: 2025
    season: summer
---
```

Write the article below the frontmatter. `scope` is required and references an existing `university/graduate-school/program` path in the exam hierarchy, without the `docs/` prefix. If only the university or graduate school is confirmed, reference that parent path rather than guessing a program. `examYear` is the calendar year of the exam; `season` is `summer` or `winter`. When both are known, summer exams default to admission the following year and winter exams to the same year: summer 2024 and winter 2025 both belong to 2025 admission. Set `admissionYear` when the article gives an explicit enrollment date; it overrides this inference, including AO and autumn enrollment exceptions. Do not use preparation years or update dates as exam dates. Omit unknown values; unresolved admission years use the labeled publication year. Add multiple classifications when a story covers multiple programs. University tags are unnecessary: title, author, and permalink come from blog metadata. See the [on-site example](blog/2025-04-02-zephyr.md).

**External articles**: group records by source and admission year under [external/](src/data/experiences/external/), with a JSON array in each file. For example, 2026 admission stories use `zhuanlan.zhihu.com/2026.json` for Zhihu and `note.com/2026.json` for note. Use the original URL's full hostname (including `www.`). Append the following record to the array in `example.com/2026.json`:

```json
{
  "title": "Original article title",
  "url": "https://example.com/story",
  "placements": [{"scope": "tokyo-university/frontier_sciences/cbms", "examYear": 2025, "season": "summer"}]
}
```

Keep one entry per URL and list all program/exam classifications in `placements`. For external articles without a known admission year, supply the known publication year as a top-level `publishedYear` (for example, `2025`); use the original publication year, not the update date or the date the link was added to the directory. The single source for university, graduate school, and program classifications is `docs/**/_category_.json`: use `label` for names and `customProps.aliases` for abbreviations and former names. Exam pages, stories, and submission forms share the generated [universities.js](src/data/universities.js); do not edit it by hand or create a separate story taxonomy. For a program without exam content, add its `_category_.json` in the same hierarchy with `customProps.catalogType: "program"` and no `link`. It can then classify stories without creating an empty exam page. Run `yarn generate:universities` after changes. Do not create blog posts that merely aggregate external links.

Store articles covering multiple schools or years once, under the latest admission year resolved from all `placements`; every school and exam attempt remains searchable. Storage and the directory share the same year rules: explicit `admissionYear` first, then summer exam year plus one or winter exam year unchanged, then `publishedYear` as a fallback. If every year is unknown, use the source's `unknown.json`. Move the record when a year or hostname correction changes its group. Each source/admission-year pair shares a file; do not create a file per article. The build merges these files into one frontend directory, and the submission converter uses the same reader and grouping rules.

Run `yarn test` and `yarn docusaurus build`. The build rejects misplaced records, duplicate URLs across files, unknown programs, and public articles without classifications.

#### File naming and location conventions

New files should follow the existing structure for the target university:

1. Base directory: `docs/`
2. Typical hierarchy: `university/graduate-school-or-department/[program-or-track/...]/academic-year/`. The program segment is optional and may contain multiple levels; follow nearby files and `_category_.json` labels.
3. Use a stable, descriptive filename, typically including the exam date or year, subject or section, and question number.

Year directories represent admission years. Start `sidebar_label` with the actual exam date, for example `2018年8月実施 数学 I（線形代数）`; prepend the university, graduate school, and program in the H1. Use Japanese subject names and retain the original question numbering. When programs share a directory, keep the program name after the date. If only the admission year is confirmed, use `2019年度入試`; label sample questions explicitly as `サンプル問題` and do not guess an exam month. Distinguish otherwise identical labels with short topic descriptions, never with invented official question numbers.

Verify year corrections against the original exam or its schedule, then update directories, filenames, titles, and references together. Do not retain aliases or identity mappings for incorrect year paths. Filename-only normalization with correct dates still follows the UUID-preserving move workflow.

```text
docs/
├── <university>/
│   ├── <graduate-school-or-department>/
│   │   ├── [<program-or-track>/...]
│   │   │   ├── <academic-year>/
│   │   │   │   └── <exam_file>.md
blog/
├── <blog_post>.md
```

Example:

`docs/tokyo-university/engineering/ap/2020/ap_201908_phys_3.md`

This corresponds to:

- University: The University of Tokyo (`tokyo-university`)
- Graduate school: Graduate School of Engineering (`engineering`)
- Program: Department of Applied Physics (`ap`)
- Academic year: `2020`
- Exam year and month: `201908`
- Subject: Physics
- Question number: `3`

### 📧 Email submissions

For contributors who are not familiar with Git, the project accepts contributions via email.

Steps for email submission:

1. Prepare your content following the formatting guidelines above.
2. Please read our [Contributor License Agreement (CLA)](CLA.md).
3. Send your content to the project email address: **376672994@qq.com**.
4. Include the following statement in your email body: *"I have read and agree to The Kai Project CLA."*
5. Project maintainers will review your submission and add it to the repository if approved.

### 📝 CLA signing

Before we can merge your contributions, you must sign our [Contributor License Agreement (CLA)](CLA.md).

**For website submissions:**

The submission form requires you to confirm the CLA before sending content. That confirmation is stored in the signed GitHub Issue payload and verified before an approved submission is converted into a draft pull request.

**For GitHub users (Pull Requests):**

The PR author should include this signature statement in the pull request description:

```text
I have read and agree to The Kai Project CLA.
```

Project maintainers verify the statement during review before merging the pull request.

**For non-GitHub users (Email submissions):**

As mentioned above, include the statement *"I have read and agree to The Kai Project CLA."* in the email body.
