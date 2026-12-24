# 开发与贡献指南

<p align="center">
  <a href="./CONTRIBUTING.md">English</a> | <a href="./CONTRIBUTING.zh.md">中文</a> | <a href="./CONTRIBUTING.ja.md">日本語</a>
</p>

[← 返回中文 README](./README.zh.md)

本指南面向内容贡献者、代码贡献者和项目维护者，集中说明本地开发、内容规范、账号与 API 配置、部署及投稿流程。

## 🛠️ 本地开发
### 环境要求
- Node.js `>=22.12.0`
- Yarn `>=1.22.0`

### 本地运行
安装依赖并启动开发服务器：

```bash
yarn install
yarn dev
```

然后访问 `http://localhost:3000`。

如果要本地预览生产构建结果：

```bash
yarn build
yarn serve
```

### 常用脚本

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

- `yarn test`：在本地运行仓库根目录 `tests/` 下的自动化测试。
- `yarn generate:universities`：当你修改 `docs/` 目录结构或 `_category_.json` 标签后，重新生成 `src/data/universities.js`。
- `yarn generate:site-stats`：使用 API 数据生成所采用的同一套本地内容扫描逻辑，重新生成 `src/data/siteStats.json` 和 `src/data/documentTitles.json`；开发服务器和生产构建会自动执行。
- `yarn generate:contributors`：从 GitHub 刷新 `src/data/githubContributors.json`；网络请求失败时保留已有缓存。
- `yarn tags:generate`：根据 `src/data/tagTaxonomy/` 下按科目拆分的文件重新生成 `docs/tags.yml`。
- `yarn content:validate`：校验文档身份、tag 生成结果、Description 章节规范化状态，以及 `src/data/` 下的结构化数据，包括参考链接、大学元数据、站点统计、文档标题和 tag taxonomy。
- `yarn tags:audit`：统计全站学校、学科、子科目、考点、待归类和废弃 tag 的使用情况。
- `yarn documents:validate`：校验自动推导的文档 UUID，以及仅在路径重命名时保存的 current override 与历史 alias。
- `yarn review:format`：在提交 PR 前检查 `docs/` 下题解文档的格式。
- `yarn api:validate`：检查 JSON API 使用的结构化题库数据。

仓库根目录 `tests/` 下的自动化测试文件纳入 Git 版本管理。贡献者必须在提交 commit 或发起 PR 前，在本地运行 `yarn test` 并修复所有失败项；部署工作流也会在 PR 和推送到 `main` 时运行同一套测试。`audits/` 下的审计报告仍仅保留在本地，由 Git 忽略，不纳入版本管理。

贡献者可编辑的内容数据位于 `src/data/`：`links.json`、`universityMetadata.json` 和 `tagTaxonomy/` 目录。tag 定义按主科目存放在 `tagTaxonomy/subjects/`，全局策略和学校 tag 则存放在同级文件中。普通新增文档会按 `docId` 自动推导 UUIDv5，不需要修改身份清单；只有移动或重命名文档时才需要执行 `yarn documents:move -- <旧-doc-id> <新-doc-id>`。`siteStats.json` 和 `documentTitles.json` 会在开发及构建时自动刷新，其余生成文件可用上面的脚本维护。

学科、子科目、考点和学校都以 canonical 英文 ID 为唯一标识，并在同一条 taxonomy 记录中必填 `labelZh`、`labelJa`、`labelEn`。frontmatter、URL 和筛选状态使用 ID，只翻译显示文字。可选的 `searchAliases` 按 `zh`、`ja`、`en` 保存搜索同义词数组，例如 `{"en": ["FFT"], "zh": ["快傅里叶变换"]}`；它不定义新的 tag ID。页面统一使用 `src/utils/tags.js` 的 `getTagLabel`、`getTagDescription`、`matchesTagSearch` 和 `compareTagLabels`，不另建组件翻译表，也不手改生成的 `docs/tags.yml`。修改后执行 `yarn tags:generate`、`yarn content:validate` 和 `yarn test`。

## 账号与数据库配置
不配置 Supabase 时，文档、博客、题目与题解等公开内容仍可正常阅读。进度、笔记、文中注释、私人题集和排行榜仅向登录用户开放，数据直接写入数据库，不提供匿名学习数据模式。

```bash
export SUPABASE_URL="https://your-project.supabase.co"
export SUPABASE_ANON_KEY="your-anon-key"
export HCAPTCHA_SITE_KEY="your-hcaptcha-site-key"
export PROBLEM_SETS_ENABLED="true"
```

- `SUPABASE_URL` 和 `SUPABASE_ANON_KEY` 用于开启认证与账号数据功能。
- `HCAPTCHA_SITE_KEY` 是可选项，但建议配置，用于登录/注册页的人机验证。
- `PROBLEM_SETS_ENABLED` 是发布开关；只有值严格为 `true` 时才显示私人题集界面。请在最新数据库结构完成部署和验证后再开启。

如果你要完整启用账号功能：
1. 创建一个 Supabase 项目。全新空数据库先执行一次 `src/services/schema.sql` 作为基线；已有数据库不要重复执行该文件。
2. 已有数据库需应用 `supabase/migrations/` 中尚未执行的迁移；部署流程会先迁移数据库，再发布前端。题集分享需要 `202611070001_problem_set_sharing.sql`，完整新建基线也已包含该结构。
3. 在 Supabase Authentication 中配置认证限流、密码策略及 hCaptcha 或其他人机验证。
4. 在 Supabase Authentication → URL Configuration 中加入站点回调地址，包括 `https://your-domain/auth/callback` 和 `https://your-domain/reset-password`。
5. 如需启用站内投稿，部署 `supabase/functions/content-submissions`，并配置 `CONTENT_BOT_TOKEN`、`CLA_ATTESTATION_SECRET` 和 `CONTENT_SUBMISSION_CALLBACK_SECRET`。fork 部署还应将 `GITHUB_REPOSITORY` 设为自己的 `owner/repo`，让审核 Issue 创建到自己的仓库；投稿署名来自用户已确认的公开昵称，而不是请求数据。
6. 使用测试账号验证公开昵称和私人题集 RPC，再以 `PROBLEM_SETS_ENABLED=true` 重新构建。

自定义题集详情中的「分享题集」会生成稳定的分享码，保存完整题目顺序、题集说明与公开署名。逐题批注默认不公开，勾选后才加入分享版本；修改题集后需点击「更新分享内容」。接收者可以从「我的题集 → 导入题集」输入分享码，或打开 `/shared-set?code=...` 预览，保存时可自定义名称（默认沿用原名称）。导入创建独立副本，保留接收者自己的学习进度。关闭分享或删除来源题集会停用公开读取，不删除已经导入的副本。

## 开发者 JSON API
注册用户可以在个人中心申请 JSON API 访问权限。项目维护者审核通过后，用户可以创建 API Key 并读取题目与答案数据。API Key 明文只在创建时显示一次，请立即保存；数据库只保存 SHA-256 hash。

### 注册用户如何使用
1. 登录网站后打开“个人中心 → 开发者 API”，或直接访问 `/me?tab=developer-api`。
2. 填写 API 访问申请；使用目的为选填项，如涉及机构项目、批量复用或商业性接入，请在申请中如实说明。
3. 等待项目维护者审核。审核通过后，页面会开放 API Key 创建功能。
4. 创建一个 API Key，并保存 `kai_live_...` 明文。
5. 使用 `Authorization: Bearer kai_live_...` 调用内容 API。内容 API 不接受匿名请求或登录 JWT。

可用接口：

- `GET /v1/catalog`：返回大学、院系、专攻、年份和题目数量。
- `GET /v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content`：按条件查询题目；`include=content` 会返回题目/答案正文。
- `GET /v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache`：按派生学习 taxonomy 过滤题目。
- `GET /v1/exams/{doc_id}`：按文档 ID 查询单篇题目。

题目响应会返回不会随路径变化的 `documentUuid`，保留 frontmatter 原始 `tags`，并额外返回派生字段：`schoolTags`、`learningTags`、`subjectIds`、`subsubjectIds`、`topicIds`。普通新增文档的 UUID 会由固定 namespace 和 `docId` 自动推导，无需登记；移动文档路径时请执行 `yarn documents:move -- <旧-doc-id> <新-doc-id>`，该命令只在 `documentIdentityOverrides.json` 中记录重命名例外与旧路径 alias，让进度、笔记、难度投票和题集条目继续指向同一份内容。考点 ID 使用 `Subject.Subsubject.Topic` 命名空间；`learningTags` 会标明每个学习 tag 是 `subsubject`、具体 `topic`，还是待归类 tag，topic 项还会包含 `short_id`。

调用示例：

```bash
curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/catalog"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?university=tokyo-university&department=IST&program=cs&year=2024&include=content"

curl -H "Authorization: Bearer kai_live_..." \
  "https://your-project.supabase.co/functions/v1/kai-api/v1/exams?subject=Computer-Science&subsubject=Computer-Science.Computer-Architecture&topic=Computer-Science.Computer-Architecture.Cache"
```

成功响应包含 `apiVersion`、`sourceUrl`、`license`、`contentNotice`；错误响应返回带有 code 和 message 的 `error` 对象。核心公开内容保持开放访问；API 访问、批量复用、再分发、商业性接入及其他超出普通浏览和个人学习范围的使用，应遵守项目另行公布的内容/API 条款，并自行确保取得相关权利人的必要授权。

### 项目维护者如何部署
本项目复用现有登录系统作为开发者身份层，并通过 Supabase Edge Functions 对外提供题目与答案 JSON。

1. 全新空数据库只执行一次 [src/services/schema.sql](src/services/schema.sql)，即可创建截至 2026-09-16 的完整结构，包括题解、纠错、招生数据和经验贴投稿。已有数据库不要重复执行基线。
2. 部署 [supabase/functions](supabase/functions) 中的 Edge Functions。生产 GitHub Actions 使用 `SUPABASE_ACCESS_TOKEN` 和 `SUPABASE_PROJECT_REF` 自动部署函数；只有存在新的数据库迁移时才额外需要 `SUPABASE_DB_PASSWORD`：

```bash
npx supabase functions deploy developer-api-keys --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy kai-api --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy content-submissions --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-session --project-ref "$SUPABASE_PROJECT_REF"
npx supabase functions deploy agent-context --project-ref "$SUPABASE_PROJECT_REF"
```

`kai-api` 和 `agent-context` 共用 `supabase/functions/_shared/published-content.ts` 中的静态正文加载器；Supabase CLI 和 GitHub Actions 会自动把共享模块打包，无需手工复制，也无需你在 Dashboard 中逐个更新函数。

3. 文档正文不会镜像到数据库，而是由构建流程按稳定 UUID 发布到 `/api-content/v1/documents/`。每次推送到 `main`，GitHub Actions 会从同一次网站构建生成目录 SQL，复用 `SUPABASE_ACCESS_TOKEN`、`SUPABASE_PROJECT_REF` 和 `SUPABASE_DB_PASSWORD` 自动同步文档身份、路径、标题、标签及内容哈希，不需要保存 `SUPABASE_SERVICE_ROLE_KEY`。同步和完整性校验在同一个事务中完成；失败会阻止 Pages 发布。自动同步保留历史别名和旧目录，不改动用户题集、笔记或进度。

如需在本地手动同步并清理已下架的目录记录，可在受信任的终端临时设置 service-role 密钥：

```bash
printf 'Supabase service-role key: '
IFS= read -r -s SUPABASE_SERVICE_ROLE_KEY
printf '\n'
export SUPABASE_SERVICE_ROLE_KEY
SUPABASE_URL="https://your-project.supabase.co" yarn catalog:sync
unset SUPABASE_SERVICE_ROLE_KEY
```

这个手动命令只 upsert UUID、路径、标题、链接、标签、分类和内容哈希，并清理已经不存在的 `document_catalog` 目录行；不会上传 Markdown，也不会修改笔记、进度、题集或其他用户表。JSON API 和 Agent 需要正文时，会按 UUID 读取随网站一起发布的静态 JSON。
该输入方式不会把密钥写入终端历史；不要把它写入仓库、GitHub Secrets 或构建日志。

文档移动时使用 `yarn documents:move -- <old-doc-id> <new-doc-id>` 保留 UUID；当前路径和 alias 会在下一次 `main` 发布时自动同步。用户学习记录通过稳定的 UUID 关联文档，无需执行额外的历史归一化脚本。

如果需要通过 Supabase 网页手动恢复，可在本地运行 `yarn catalog:export`，然后将生成的 `.local-work/outputs/problem-set-repair/document-catalog-sync.sql` 全文粘贴到 SQL Editor 执行。该脚本与自动发布使用相同的目录事务；遇到路径与 UUID 冲突时会中止。题目能打开但收藏返回 `invalid_doc_id` 时，应检查该题是否已同步到 `document_aliases` 和 `document_catalog`；仅在 SQL Editor 执行题集分享迁移不会补齐这些数据。

4. 按 [supabase/config.toml](supabase/config.toml) 保持上述五个函数的 `verify_jwt = false`；每个函数会自行完成 API Key、登录 token、回调 secret 或 JWK 校验。为 `kai-api` 配置 `API_LOG_SALT`；站内投稿与 Agent bridge 在启用前还需分别配置 GitHub、CLA、回调或 Agent/JWK secrets。
5. 通过 Supabase Dashboard 审核 `api_access_requests` 表中的申请：将 `status` 改为 `approved` 即可允许用户创建 API Key；可用 `rejected` 或 `revoked` 拒绝或暂停访问。

当前默认基础访问配置为 `60 requests/minute`、最多 `3` 个 active key；维护者可以调整申请记录中保存的访问配置。`api_access_requests` 和 `api_keys` 中预留了 `plan`、`commercial_allowed` 等字段，可用于合作接入、机构场景和分层配额管理。

## 👏 贡献方式
项目通过多种渠道鼓励社区贡献：
- GitHub Pull Request：适合熟悉 Git 的贡献者
- 站内投稿：登录后提交新题解，或从现有题解页发起纠错
- 邮件投稿：适合希望通过邮件发送内容的用户
- 社区讨论：通过 Discord 或 QQ 群讨论题目答案和备考经验，或通过 GitHub Issues 告知我们答案错误

合并进入公开题库与公开题解库的贡献，将作为 The Kai Project 核心公开内容的一部分持续开放访问。项目围绕学习工具、数据接口、辅导支持或合作接入开展的可持续运营探索，不改变这些已合并核心公开内容的开放访问属性。

登录用户可打开“个人中心 → 我的投稿”，或访问 `/me?tab=contribute`，提交新题解；纠错也可以从对应题解页直接发起。表单会将 CLA 确认写入带签名的 payload，并创建公开 GitHub Issue。维护者审核内容并添加 `submission:ready-for-pr` 标签后，[投稿转 PR 工作流](.github/workflows/submission-issue-to-pr.yml)会验证该 payload 并创建 Draft Pull Request。

新题解转换时会创建所需目录，补齐学校、研究科、各级专攻和年度目录中缺失的 `_category_.json`，并与题解一起提交；已有分类配置保持不变。年度分类使用投稿表单填写的年份（如 `2027年度`），其他分类优先使用共享目录中的名称，未知分类暂用目录名。工作流还会重新生成 `src/data/universities.js`；维护者应在草稿 PR 中核对新分类的显示名及年度。

未指定文件名时，自动文件名会包含投稿 ID 后缀，避免日文科目名被清理后只剩相同日期而撞名。签名验证通过后，转换器会规范化新题解生成文件中可安全修复的 `$$` 换行和外侧空行；Issue 原文和签名保持不变。标题、表格等需要人工判断的公式格式仍由检查器报告。

所有参与者都应遵守[社区行为准则](CODE_OF_CONDUCT.md)。

### 📝 格式规范
`docs/` 下的题解文档请尽量遵循统一格式。

#### 题解文档
每个题解 markdown 文档建议使用如下结构：

```markdown
---
sidebar_label: '在侧边栏显示的标题'
tags:
  - Tokyo-University
  - Physics.Thermodynamics.Grand-Canonical-Ideal-Gas
---

# 完整标题

## **Author**
[你的名字](https://example.com)

## **Description**
按原语言完整誊写原题，包括全部条件、公式、小问和作答要求。普通内容使用文字与 LaTeX，必要的原题图裁切后放在对应题目附近。摘要、来源链接或整页截图不能代替文字题面；如提供译文，也应完整对应原题。

## **Kai**
你的解答、推导、说明或补充笔记。
```

当前仓库中的格式审阅脚本会检查这些规则：
- `sidebar_label` 必填
- `tags` 必填
- frontmatter 后第一行非空内容必须是 H1 标题
- `## **Author**` 必填
- `## **Description**` 和 `## **Kai**` 可以分别缺省，但两者至少要有一个存在
- 如果两个章节都存在，顺序应保持为 `Author` → `Description` → `Kai`

tag 规则：
- 使用[按科目拆分的 tag 文件](src/data/tagTaxonomy/subjects)中的 canonical 子科目 ID 与 namespaced 考点 ID。一级学科 tag 和已移除的旧考点 ID 均不是有效的 frontmatter tag；`searchAliases` 只用于补充搜索词，不定义另一套 tag ID。
- 已添加具体考点时，不要再同时添加它的父级子科目；格式检查会把这组 tag 判定为冗余。
- tag 池中的关联科目应以题目内容中确实出现的强关联为准，不按宽泛的理论交叉来归类。
- 学校 tag 表示大学元数据，点击后进入对应大学的题目目录。站点也会从 `docs/` 下前两级目录推导学校和研究科信息。
- 可以在 PR 中提议新的子科目或考点；`yarn review:format` 会提示未登记 tag 以供审查。发布前须把审定的 tag 加入分类定义并运行 `yarn tags:generate`，站点构建会拒绝未登记 tag。
- 如果一篇文档只有学校 tag，没有任何学习 tag，脚本会给 warning。若只有子科目 tag，脚本会建议在题面线索足够时继续补充具体考点。

提交 PR 前建议先运行：

```bash
yarn test
yarn review:format
yarn tags:audit
```

#### 经验贴目录与文章

**网页投稿**：从经验目录的“分享备考经验”或“我的投稿”进入 `/submit-experience`，选择“推荐外链”或“站内原创”。两种方式都使用题解的共享学校／研究科／专攻，并支持多次报考经历。填写考试年份时必须同时选择考期（夏入／冬入）；只知道入学年度时可单独填写。外链填写标题、原文 URL、首次发布年及分类，不复制正文；原创填写 Markdown，公开署名取自已确认昵称。未知专攻可先选择已知学校／研究科，再在说明中补充；审核者应核实年份和新分类。

提交后生成带签名的公开 Issue。维护者添加 `submission:ready-for-pr` 后，外链按来源和入学年度写入 `src/data/experiences/external/<来源域名>/<入学年度>.json`，原创生成带 `experience` frontmatter 的博客文件，并创建草稿 PR。重复外链会跨所有分组检查并进入冲突处理，不覆盖原记录；知乎分享参数和锚点不视为不同文章。只有合并 PR 并部署后才出现在公开目录。

新 fork 在空数据库执行 [当前基线](src/services/schema.sql)，部署 `content-submissions` Edge Function 并配置投稿 secrets 后即可使用经验贴投稿，无需额外升级 SQL。基线包含 `experience_data`、`admission_data`、审核状态和完整约束，经验贴不计入题解／纠错积分。已经完成当前版本升级的数据库无需再次执行基线。外链的 CLA 确认只涉及提交的文章信息，不代表原作者授权转载正文。

`/blog` 是按院校、研究科和专攻浏览的统一目录，包含站内正文与直接跳转的外部文章。

仅研究科页嵌入可按专攻筛选的经验列表，专攻页不再展示经验贴。`/blog` 中每篇经验默认显示前 3 条报考记录，其余可展开查看。列表保留文章来源，取消来源筛选。篇数按文章去重，跨年度的文章在年度图中每个相关年度各计一次。

每次报考可单独填写 `outcome`。只在原文能确认对应专攻、考期和结果时标注，取值为 `passed`（合格）、`failed`（未合格）、`screened_out`（书类未过）或 `withdrawn`（已参加部分选拔后放弃）。不确定就省略，不能把一处合格套用到全部志愿。网页投稿可在补充说明中注明依据，审核者核实后在对应分类补入结果。站内原创可用 `keywords` 字符串数组补充正文中确实涉及的检索词。

保留 `outcome` 原值。界面只显示「合格」「未合格」「未标注」，书类未过和中途放弃并入「未合格」。

**考生背景（选填）** 每篇文章只填一次。目录按「学校 · 专业 · 日语成绩 / 英语成绩」显示，自动跳过空项。学校可写 985、211、双非、日本学部或具体校名，专业写计算机、机械、数学等大类即可。只填考生同意公开的信息，缺失时留空，不根据报考专攻推测本科背景。

手动投稿时，外链记录和原创文章的 frontmatter 都可使用顶层 `background` 对象。四个字段均为单行字符串，每项最多 40 个字符。数字形式的学校类别也要加引号。

**站内投稿**：在 `blog/` 下新增带日期的 Markdown 文件，使用 [blog/authors.yml](blog/authors.yml) 中的作者 ID，并在 frontmatter 中填写 `experience` 分类：

```yaml
---
title: 我的 CBMS 夏入经验
authors: yourAuthorId
background:
  school: "211"
  major: 计算机
  japanese: JLPT N2
  english: TOEFL 92
experience:
  - scope: tokyo-university/frontier_sciences/cbms
    examYear: 2025
    season: summer
---
```

正文写在 frontmatter 后。`scope` 必填，使用题解目录中已有的 `大学/研究科/专攻` 路径（省略 `docs/`）。如果只能确认学校或研究科，就引用相应的上级路径，不猜测专攻；`examYear` 是考试实际发生的公历年份，`season` 为 `summer` 或 `winter`；两者齐全时，夏季考试默认归入次年入学年度，冬季考试归入当年。例如 2024 夏入和 2025 冬入都属于 2025 年度。正文明确入学时间时填写 `admissionYear`，优先于推算结果（也适用于 AO、秋季入学等例外）。不要把准备年份或更新日期当成考试年，不确定的字段应省略；无法确定入学年度时使用发布年份，并标注“发布年”。同一篇涉及多个专攻时可添加多条分类。无需再写院校标签；标题、作者和站内地址由博客元数据自动提供。参考 [站内文章示例](blog/2025-04-02-zephyr.md)。

**外部文章**：在 [external/](src/data/experiences/external/) 中按来源和入学年度分组，每个文件保存一个 JSON 数组。例如，2026 入学年度的知乎文章放在 `zhuanlan.zhihu.com/2026.json`，note 文章放在 `note.com/2026.json`。来源使用原文 URL 的完整域名（保留 `www.`）。以下单条记录应追加到 `example.com/2026.json` 的数组中：

```json
{
  "title": "经验贴原始标题",
  "url": "https://example.com/story",
  "placements": [{"scope": "tokyo-university/frontier_sciences/cbms", "examYear": 2025, "season": "summer"}]
}
```

同一个 URL 只保留一条记录，多专攻、多考期写在 `placements` 中。外链无法确定入学年度时，在记录顶层填写已知的 `publishedYear`（如 `2025`），目录将以发布年份归类；使用原文首次发布年，不要使用更新或目录收录日期。院校、研究科、专攻的唯一分类源是 `docs/**/_category_.json`：名称使用 `label`，简称和旧称使用 `customProps.aliases`。题解页、经验目录和投稿表单共用自动生成的 [universities.js](src/data/universities.js)，不要手改生成文件或另建经验分类表。尚无题解的专攻也在同一目录新增 `_category_.json`，填写 `customProps.catalogType: "program"`，暂不添加 `link`；这样可用于经验分类，又不会产生空题解页面。修改后运行 `yarn generate:universities`。不要把外链汇总写成博客正文。

跨校、跨年度文章只存一份，按全部 `placements` 算出的最新入学年度存放，所有院校和考试记录仍可筛选。文件归档和页面共用年度规则：明确的 `admissionYear` 优先，其次夏试为考试年加一、冬试为考试当年，无法确认时用 `publishedYear` 兜底；全部未知时放入该来源的 `unknown.json`。调整年份或来源导致分组改变时，需要移动该记录。每个“来源＋入学年度”共用一个文件，无需为每篇文章建文件。构建时合并为一份前端目录，投稿转换器也使用同一套读取和分组规则。

运行 `yarn test` 和 `yarn docusaurus build` 验证；构建会拒绝放错分组的记录、跨文件重复 URL、未知专攻和缺少分类的公开文章。

#### 文件命名和位置约定
新增文件应沿用目标院校的现有目录结构：

1. 基础目录：`docs/`
2. 常见层级：`大学/研究科（或院系）/[专攻或项目/...]/年度/`。专攻层可以省略，也可能包含多级；请参考相邻文件和 `_category_.json` 标签。
3. 文件名应保持稳定且具有描述性，通常包含考试年月或年度、科目或试卷部分以及题号。

年度目录表示入学年度；`sidebar_label` 以实际考试年月开头，例如 `2018年8月実施 数学 I（線形代数）`，正文一级标题在此前加学校、研究科和专攻。科目名使用日文，保留原卷的题号体系；多个专业共用一个目录时，在日期后保留专业名。只有入学年度得到确认时使用 `2019年度入試`，样题明确标为 `サンプル問題`，不推测实施月份。同一目录下同年月、同科目的不同题目可加简短考点后缀，但不得把收录序号当作官方题号。

年份纠错须依据原卷或当年日程，同步目录、文件名、标题及引用；不为错误年份路径保留别名或身份映射。仅规范文件名、且年份无误的迁移仍按文档身份规则保留 UUID。

```text
docs/
├── <大学>/
│   ├── <研究科或院系>/
│   │   ├── [<专攻或项目>/...]
│   │   │   ├── <年度>/
│   │   │   │   └── <题解文件>.md
blog/
├── <博客文章>.md
```

示例：

`docs/tokyo-university/engineering/ap/2020/ap_201908_phys_3.md`

这对应于：
- 大学：东京大学（`tokyo-university`）
- 研究科：工学系研究科（`engineering`）
- 专攻：物理工学专攻（`ap`）
- 入学年度：`2020`
- 考试年月：`201908`
- 科目：物理
- 题目编号：`3`

### 📧 邮件投稿
对于不熟悉 Git 的贡献者，本项目接受通过邮件提交贡献。

邮件提交步骤：
1. 按照上面的格式指南准备内容。
2. 阅读我们的 [贡献者许可协议（CLA）](CLA.md)。
3. 将内容发送至项目邮箱：**376672994@qq.com**。
4. 在邮件正文中明确写上：*“我已阅读并同意 The Kai Project CLA。”*
5. 维护者审核通过后，会将内容添加到仓库中。

### 📝 签署 CLA
在合并贡献之前，你需要签署 [贡献者许可协议（CLA）](CLA.md)。

**对于站内投稿：**
提交表单前必须确认同意 CLA。该确认会写入带签名的 GitHub Issue payload，并在审核通过的投稿转换为 Draft Pull Request 前完成验证。

**对于 GitHub 用户（Pull Requests）：**
请由 PR 作者本人在 Pull Request 描述中写入以下签署语句：

```text
I have read and agree to The Kai Project CLA.
```

项目维护者会在合并 Pull Request 前核对该声明。

**对于非 GitHub 用户（邮件投稿）：**
如上所述，在邮件正文中包含 *“我已阅读并同意 The Kai Project CLA。”* 即可。
