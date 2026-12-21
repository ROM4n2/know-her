# Project Guidelines

know-her — Astro 静态女性健康科普站，部署于 GitHub Pages 子路径 `base: '/know-her'`。零后端、零数据库、零隐私收集。

## 验证命令

- 全量：`pnpm test`
- 类型检查：`pnpm check`（`astro check`）
- 图谱/卫生：`pnpm test:graph`（串联 9 个 python 套件：decision_tree / glossary / tools / daily_loop / source_discovery / article_hygiene / security_contracts / pwa_contracts / reading_ux）
- Schema 策展：`pnpm curate:check`（`python -X utf8 scripts/curate.py check`）
- 外链探活：`pnpm curate:links`（`python -X utf8 scripts/curate.py check-links`）
- 静态构建：`pnpm build`

## 架构地图

- **框架**：Astro + Tailwind CSS v4（`@tailwindcss/vite`）+ TypeScript strict。
- **路由**（`src/pages/`）：`index.astro` 首页（DailyCard + 每日一答 + 分类卡片流）、`articles/[id].astro` 长文详情（ReadingProgress / TableOfContents / 循证徽标 / 原出处直达）、`categories/[category].astro`、`glossary/index.astro`、`guide/decision-tree.astro`、`tools/index.astro`、`how-we-source.astro` 与 `privacy.astro` 信任双页、`rss.xml.ts`。
- **布局/组件**（`src/layouts/`、`src/components/`）：`Base.astro` 全站基底（Paper & Ink 调色盘、导航、免责声明、移动端吸底操作栏、PWA 注册）；`AmbientHero.astro` WebGL2 光幕；`DailyCard.astro` 积日轮换 + 速测打卡；`DecisionGuide.astro` 离线决策树；`SearchModal.astro` Pagefind 即时搜索（Cmd/Ctrl+K 或 `/`）；`LangSwitcher.astro` 简繁转换；`PanicExit.astro` 防窥避险；`components/tools/` 9 个离线工具（倒计时、漏服补救、周期自测、唤起油门刹车、体位力学、避孕矩阵、门诊小抄、报告解码、双盲核对）。
- **数据层**：`src/content.config.ts` 定义 `articles`（title/pubDate/summary/category/tags/source_url/source_name/evidence_tier A|B|C/is_full_text，含 reviewed_by / last_verified_at）与 `glossary`（term/en_term/aliases/letter/definition/category/source/related_article）两个 Zod 集合；`src/data/` 下为决策树、速测题、避孕矩阵、问诊小抄、报告解码、体位力学、伴侣清单等数据集。

## 工程红线与安全铁律

- **纯静态零隐私**：无后端、无数据库、不收集个人隐私；敏感门诊输入不得写 localStorage。
- **Zero-innerHTML**：禁止 `innerHTML` 拼接，一律 `textContent` / DOM API（`test_article_hygiene.py` 全站扫描）。
- **URL 协议白名单**：`z.string().url()` 符合 RFC 3986，**会放行 `javascript:`**；所有 URL 校验必须追加 `.refine(u => /^https?:\/\//i.test(u))`。
- **Zero-Emoji**：使用单色 SVG 与结构化标签（`[ 01 // PRINCIPLE ]`），不用彩色系统 Emoji。
- **Base URL**：客户端动态链接读根容器 `data-base-url` 或 `import.meta.env.BASE_URL`，**禁止**从 `nav a[href]` 反推（子路由会被误采）。完成判据：`pnpm build` 后所有内部锚点/资源链接以 `/know-her/` 开头。
- **移动端与手势**：吸底栏（`z-50`）需留出净空（悬浮栏用 `bottom-20 sm:bottom-6` 或 `bottom-24 sm:bottom-6`）；禁止在 `touchstart` 绑定多指判定劫持原生双指缩放。
- **存储容错**：Safari 隐身模式 `localStorage` 抛 `SecurityError`，所有存取用 `try...catch` 降级。
- **Astro 作用域**：组件 `<style>` 默认带 `[data-astro-cid-...]` 作用域，`body *` 不会泄漏到兄弟组件，排查样式串扰勿先怀疑此处。
- **文章卫生**：MDX 仅作纯内容，正文禁止内嵌/导入布局组件；工具与词条引用的 `related_article` 必须在 `src/content/articles/` 真实存在。
- **外链真实性**：禁止凭记忆脑补第三方 URL，收录必须通过 `curate:check-links` 在线探测 200 OK。

## 发布流水线与坏链分诊

- `deploy.yml` 的外链探活（`curate:links`）必须软失败（`continue-on-error: true`），第三方宕机不得阻断发布；硬门禁只保留本地可判定的 `curate:check`。`ci.yml` 目前是阻断式，改门禁策略属策略变更，先经维护者确认。
- `weekly-full-audit.yml` 开的「坏链」issue 必须先分型：① `NETWORK_ERR: ... timed out` → 第三方瞬时抖动，非死链（同一域名任意文章路径都失败即整站抖动，可交叉验证）；② HTTP 403 二次确认仍 403 → 反爬墙，软失败放行；③ 404/410（或 403 二次转 404）→ 真死链，换真实出处回写 `source_url`。

## 内容策展门禁

- **文章 ↔ 速测题 1:1**（G1）：每篇新 `.mdx` 必须在 `src/data/quizzes/` 下有同名 articleId 条目（按分类前缀落到 `body.ts` / `contraception.ts` / `pleasure.ts` / `intimacy.ts`；`src/data/dailyQuiz.ts` 仅为聚合入口），题干/选项/正确项/解析写全；缺题或占位文本（`待人工补题` 等）均判红。
- **占位全库扫描**：`curate:check` 与 CI 扫描所有文章的 `待人工提炼` / `待人工补题` / `待维护者人工提炼` / `TODO(human)`，任一处遗留即阻断发布。
- **轮换周期**（G3）：`lcm(文章池, 词典池) >= 90` 且两池互不整除。扩文章先算 lcm，不达标须在同次改动里扩词典（如文章 42 + 词典 33 ⇒ 462）。
- **frontmatter 人工字段**：`evidence_tier` / `reviewed_by` / `last_verified_at` 由人工核验后填写，机器不得代填（禁止机器自证）。
- **slug 撞名与重复 PR**：`curate_harvester.generate_slug` 仅截 URL 末段前 30 字符，长 URL 会撞名并加时间戳后缀（`-222` 等）绕过分支去重。处理积压 PR 前必须按 `source_url` 查重（关闭重复单 + 删远端分支），策展时把截断/带后缀文件名规范化为完整语义 slug 并同步速测题键。

## Git / PR 工作流

- **禁止任何 merge commit**。同步 master 到特性分支用 rebase（`git fetch origin && git rebase origin/master`），PR 合入 master 用 `--squash`，保持线性历史。
- **候选 PR 的题条模块冲突**：harvester 在 `src/data/quizzes/` 对应分类模块的对象尾部追加带 `TODO(human)` 的占位条目，rebase 到含新题条的 master 时必然冲突。化解方式：按 articleId **保留双方题条**（master 已完成条目 + 本条真实条目），清除占位文字；随后人工内容提交会替换占位。
- **长行对象字面量编辑纪律**：`patch` 对 `src/data/quizzes/*.ts` 的长单行字符串易整体多缩进 2 空格；发现缩进漂移不要连续 patch，用 `awk`/`sed` 或 python 按行号区间整段重写（读 `rb`、`splitlines(keepends)` 保留 CRLF），改后跑 `pnpm check` 与 `test_daily_loop`。
- **commit/push 通畅**：本地 pre-commit 只跑秒级检查（leak + hygiene + .dfs isolation），全量验证与长门禁交给 CI，不在提交前串行跑长验证。
