# PRD ↔ Demo Gap Audit

> 用 PRD v1.0 反向 audit 当前 14 页 demo，识别 P0 / P1 缺口

| 字段 | 内容 |
|------|------|
| 审计依据 | [docs/PRD.md](./PRD.md) v1.0 · § 4 需求矩阵 + § 6 业务流程 |
| 审计对象 | [prototype/](../prototype/) 14 页 + 共享层 |
| 日期 | 2026-05-30 |
| 结论 | Demo 在「数据展示」维度完成度 ~80%，在「Agent 智能」+「写操作流程」维度完成度 ~15%。距离能验证 PRD 核心论证还有 6–8 个关键页面 / 组件需要补 |

---

## 0. 总览评分

按 PRD § 4.2 主需求矩阵 + § 6 业务流程数 P0 项，逐项打分（✓ 完整 / ⚠ 部分 / ✗ 缺失）：

| 维度 | 总 P0 项 | ✓ | ⚠ | ✗ | 完成度 |
|------|---------|---|---|---|--------|
| 数据展示（Read 视图） | 14 | 13 | 1 | 0 | **93%** |
| 数据录入（Write 视图） | 8 | 1 | 1 | 6 | **19%** |
| Agent 智能（PRD § 6） | 7 个流程 + 7 个 Agent | 0 | 1 | 13 | **7%** |
| 横切能力（权限/Audit/集成） | 6 | 2 | 2 | 2 | **42%** |
| 跨模块业务流程触发 | 5 条 | 0 | 1 | 4 | **10%** |

**总加权完成度：约 42%**（按使用频次加权，因数据展示占日常 80% 操作，所以日常感知比 42% 高）

**核心论证风险**：PRD 把「跨模块 Agent」和「自动化替代手工」列为 **vs 现有方案的核心差异化**（§ 1.3），但 demo 完全没体现 Agent UI。如果就这版 demo 给欧美用户看，他们感受到的会是「另一个高级版 Notion / Linear」而不是「AI-native 一体化 ops」。

---

## 1. 模块功能缺口（vs PRD § 4.2 主需求矩阵）

### 🔴 Dashboard

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| 4 KPI tile + 6 模块 stats + Activity feed | ✓ 完整 | — |
| **月报 AI 起草入口（P1 但有 wow 价值）** | ✗ | "Generate monthly update" 按钮 + Concierge Agent 起草面板 |
| Inbox 跨模块通知聚合 | ✗ | Sidebar nav 有 Inbox 项但点击是 `#`，没真实页面 |

### 🟡 HR

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| 员工列表 + 状态/部门/薪酬 | ✓ [hr-employees.html](../prototype/hr-employees.html) | — |
| Onboarding 进度可视化 | ✓ [hr-onboarding.html](../prototype/hr-onboarding.html) | — |
| 本地化（W-2/Payslip/PAYE）| ✓ | — |
| **新建 / 编辑员工 (Write)** | ✗ | 表头有 "Add employee" 按钮但无 form |
| **请假管理（time-off / leave）** | ✗ | 状态可显示 "On leave" 但**无请假申请 / 审批 UI**——PRD § 4.2 HR 行明确含 "请假" |
| **离职流程**（PRD § 3 场景隐含 Offboarding） | ✗ | Status 有 "Notice period" 但无 offboarding checklist 页 |

### 🟡 Finance

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| 发票列表 + Aging | ✓ [finance-invoices.html](../prototype/finance-invoices.html) | — |
| 12 月现金流图 + 账户余额 | ✓ [finance-cashflow.html](../prototype/finance-cashflow.html) | — |
| **Bills (应付账款 / AP)** | ✗ | **PRD § 4.2 Finance 含 "Bills" 但 demo 完全没有 AP 模块**——这是「替代 QuickBooks」论证的关键缺口 |
| **开票表单 / 发票详情** | ✗ | 列表点击行无 detail 页，"New invoice" 按钮无 form |
| **录支出 / Bill 详情** | ✗ | 同上 |
| **自动对账 / 逾期催收 Agent** | ✗ | 见 § 3 Agent 章节 |

### 🔴 Tax

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| 申报日历 + 时间线 | ✓ [tax-overview.html](../prototype/tax-overview.html) | — |
| 申报记录表 | ✓ [tax-filings.html](../prototype/tax-filings.html) | — |
| 区域决定 form 类型 | ✓ | — |
| **Tax Agent 自动起草季度申报（PRD § 6.2.3 P0 杀手特性）** | ✗ | **最致命缺口**——填申报草稿的编辑器 + Agent 协同界面完全没有。点击 "Form 941 · Q2 · Draft" 没有 detail 页 |
| **税务申报 detail 页 + 字段编辑器** | ✗ | 同上 |
| **一键提交 + 回执展示** | ✗ | 没有提交确认流 |

### 🟡 Legal

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| 合同库列表 + 详情 | ✓ [legal-contracts.html](../prototype/legal-contracts.html) + [legal-detail.html](../prototype/legal-detail.html) | — |
| 区域 governing law 本地化 | ✓ | — |
| **选模板 → 填字段 wizard（PRD § 6.2.4）** | ✗ | "New contract" / "From template" 按钮无 wizard |
| **Legal Redliner Agent**（PRD § 6.2.4 P1）| ✗ | 详情页无 "non-standard clause" 风险标记 UI |
| **续签提醒主面板** | ⚠ | 列表有 "Renewal due" badge 但无统一续签 dashboard |

### 🔴 Sales

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| Kanban Pipeline | ✓ [sales-pipeline.html](../prototype/sales-pipeline.html) | — |
| Customer 360° | ✓ [sales-customer.html](../prototype/sales-customer.html) | — |
| **新建 deal / 联系记录录入** | ✗ | "New deal" 按钮无 form |
| **Deal coach Agent + 跟进邮件起草**（PRD § 6.2.5 P1）| ✗ | 无 Agent UI |
| **Won → 自动触发 invoice 草稿**（PRD § 6.2.5 跨模块）| ✗ | Pipeline → Finance 跨模块联动未展示 |
| 协作 deal 评论 (P0) | ✗ | Customer 详情页无评论区 |

### 🔴 CS

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| Ticket 列表 + 详情对话 | ✓ [cs-tickets.html](../prototype/cs-tickets.html) + [cs-ticket-detail.html](../prototype/cs-ticket-detail.html) | — |
| 回复 / 内部 note composer | ✓ | — |
| Customer context sidebar | ✓ | — |
| Channel 集成（Email/Chat）展示 | ⚠ | UI 有 channel pill，但无多渠道路由的设置入口 |
| **Customer Concierge Agent: Reply suggester（PRD § 6.2.6 P0 杀手特性）** | ✗ | composer 里没有 "AI draft this reply" 按钮 + suggested draft 面板。这是 CS 模块最高频价值点 |
| **自动分类 / 路由** | ⚠ | 详情页 activity 有一条 "Auto-tagged Browser-specific" 暗示存在，但**没有路由建议 UI** |
| **CSAT 调查发送** | ✗ | 列表显示 "CSAT 4.7/5" 但没有调查触发 / 回收 UI |

### 🟡 Settings

| PRD 要求 | Demo 状态 | 缺口 |
|----------|----------|------|
| Region & Localization（含 Live Preview）| ✓ [settings.html](../prototype/settings.html) | — |
| Language & Display | ✓ | — |
| Team & Permissions（基础列表）| ⚠ | 有成员列表，但**点击 "Manage" 无角色编辑/权限粒度面板**——PRD § 4.3 P0 含 "按模块 scope 权限" |
| Billing 概览 | ✓ | — |
| **Integrations 详情页** | ✗ | Nav 有 link 但无实际页面——PRD 把集成 12+ provider 列为 P0 |
| **API & Webhooks 管理** | ✗ | 同上 |
| **自定义 Region**（PRD § 4.3 P1）| ✗ | 只有 US/EU/UK 硬编码 |

---

## 2. 横切能力缺口（vs PRD § 4.3）

| 横切能力 | PRD P0 要求 | Demo 状态 | 严重度 |
|---------|-------------|----------|-------|
| **身份与权限** | Login / Sign-up / SSO + 4 角色 | ✗ **没有登录 / 注册页**，无法演示「self-serve 上手」核心卖点 | 🔴 致命 |
| **本地化（Region）** | US/EU/UK 三套 preset | ✓ | — |
| **i18n** | EN/ZH 双语 | ✓ | — |
| **Agent 基础设施** | 每模块独立 Agent + grounding | ✗ **0 / 7 Agent 有 UI** | 🔴 致命 |
| **集成层** | 12+ provider | ⚠ 在 cashflow 页 logo 展示了 4 个账户，但无统一 Integrations 管理页 | 🟡 |
| **API & Webhooks** | Read-only API + 6 类 webhook | ✗ | 🟡 |
| **审计 / 合规** | 操作 audit log + GDPR 导出 | ✗ | 🟡（B2B 销售时投资人会问）|

### 特别缺口：登录 / 注册 / Onboarding 漏斗

PRD § 9.2 关键指标树明确写了三层漏斗：
- Landing → Sign-up 转化率
- Sign-up → 完成 region 配置
- 完成配置 → 邀请第 2 个 user

**Demo 里只有"已登录后的 dashboard"，整条获客漏斗没有任何 UI。**给欧美用户演示时无法回答「我怎么开始」。

---

## 3. 业务流程 + Agent 缺口（vs PRD § 6）—— 最大块短板

### Agent UI 整体缺位

PRD § 6.1 + § 6.2 定义了 **7 个 Agent**，每个 Agent 都有 Triggers / Tools / 输出。Demo 里 **0 个 Agent 有可视化呈现**。

| Agent | PRD 触发场景 | Demo 应呈现的 UI | 当前状态 |
|-------|------------|-----------------|---------|
| **HR Onboarding Concierge** | 创建 employee 时 / 每天巡检 stuck 项 | Onboarding 页 sidebar 有 "Concierge 建议" 卡片 / 每天 stuck 项提醒 | ✗ |
| **Finance Reconciler** | Deal 成交后 / 每天对账 / 银行 webhook | Cashflow 页有 "Reconciler 建议" 面板 / Invoice 页有 "起草催收" 按钮 | ✗ |
| **Tax Compliance Assistant** | 季度结束前 60/30/14/7/1 天 | Filing 详情有 Agent 协同编辑器（cite 数据来源 + 法规章节） | ✗ |
| **Legal Redliner** | 合同 Draft 编辑时 / 续签前 | Contract 详情页有 "Non-standard clause" 风险面板 | ✗ |
| **Sales Coach** | 新 lead / deal 停滞 > 阈值 | Pipeline Kanban 卡片有 "stuck" badge / customer 页有 "next step suggestion" | ✗ |
| **Customer Concierge** | 新 ticket / SLA 临期 | composer 上方有 "AI drafted reply (review and send)" 横幅 | ✗ |
| **Northwind Concierge**（跨模块）| Dashboard 月报 / 用户问 | Dashboard 顶部有 "Ask Concierge" 输入框 / "Generate monthly update" 按钮 | ✗ |

### 跨模块触发缺位

PRD § 6 多次出现「A 模块触发 B 模块」的关键流程，demo 都没演示：

| 触发链 | PRD 章节 | Demo |
|--------|---------|------|
| Sales: Closed-Won → Finance: 起草 invoice | § 6.2.2 | ✗ |
| HR: 新员工入职 → Finance: 加入工资单 | § 6.2.1 | ✗ |
| HR: 入职 → Legal: 雇佣合同归档 | § 6.2.1 | ⚠ Contract 列表有「Employment agreement — Maya Patel」但跳转关联缺失 |
| HR: 员工 → Tax: Year-end W-2 列入 | § 6.2.1 | ✗ |
| Sales: Proposal → Legal: 起草 SOW from 模板 | § 6.2.5 | ✗ |
| CS: ticket → Eng: 内部 @ + context 传递 | § 6.2.6 | ⚠ 详情页有内部 note 但**无跨团队 @ + ticket context 自动附带**的演示 |

---

## 4. 关键发现（5 条 takeaway）

### 4.1 「AI-native」论证完全没在 demo 里出现

PRD § 1.3 把「跨模块 Agent」列为 vs 现有方案的 **核心差异化**之一，但用户在当前 demo 上能看到的所有内容（深色 UI、表格、KPI、Kanban）都已经在 Linear / Stripe / Mercury / HubSpot 上见过。**点开当前 demo 给欧美创业老板看，他们感受到的是「另一个 Notion」而不是「AI-native ops」**——这与 PRD 战略冲突。

> **首要补救建议**：先做 1 个最有代表性的 Agent UI（推荐 **Customer Concierge** 在 CS Ticket 详情页的 reply draft 面板），然后做 **Northwind Concierge** 在 Dashboard 的「Ask Concierge」入口。这两个就能撑起 demo 的 AI 论证。

### 4.2 缺登录漏斗 = 无法讲「self-serve」故事

PRD § 1.3 第 3 条明确写「老板自助设置，不需要 implementation consultant」。但 demo 进来就在 dashboard，没有：
- Landing page（卖什么）
- Sign-up（如何起步）
- 首次 region 选择 + 银行连接 + 第一个员工/客户录入（"30 分钟上手"的论证）

> **补救建议**：做一个简化的 **5 步 onboarding wizard**（welcome → region pick → connect bank → import / add first employee → invite team），把 PRD § 9.2 漏斗的关键节点展示出来。

### 4.3 写操作（Write）覆盖率仅 19%，影响北极星指标论证

PRD 北极星指标是 **WAW = ≥3 模块产生 write 操作**。但当前 demo 几乎全是「读视图」，只有 CS composer 是写操作（且没真发送）。这意味着：
- 无法演示「日常工作流」（用户进来 5 分钟干什么）
- 无法验证「移动到我们这」的迁移成本（怎么导入老数据）
- 投资人 demo 时如果点击 "New invoice" / "New deal" / "Add employee" 按钮无反应，会被质疑「这是不是只是 UI mockup」

> **补救建议**：至少做 3 个最高频 write 场景的 form：(a) New invoice (b) New deal (c) Add employee。剩下的可以是 "wizard"-style modal。

### 4.4 缺 AP（Bills）= 「替代 QuickBooks」论证缺失

Finance 模块 PRD 含 Bills（应付）但 demo 只做了 Invoices（应收）。**Mercury 也只能管现金，QuickBooks / Xero 能管 AP**——如果不做 Bills，对小公司财务岗的吸引力只覆盖了一半。

> **补救建议**：复用 Invoices 页结构做一个 `finance-bills.html`，工作量约 0.5 天。

### 4.5 缺税务申报详情编辑器 = Tax 模块论证缺一脚

PRD § 6.2.3 把 Tax Agent 列为 **P0 杀手特性**，但 demo 里点击 "Form 941 · Q2 · Draft" 没有详情页。**目前的 Tax 模块只是个「日历 + 表格」**，没体现「Agent 起草 + 引用数据来源 + 一键提交」的核心价值。

> **补救建议**：做 `tax-filing-detail.html`——一个分两栏的编辑器（左：Form 字段表单，右：Agent 解释 / 数据 cite / 法规引用）。这一页能撑起整个 Tax 模块的差异化。

---

## 5. 补救路线（按优先级排序）

### 🔴 P0 阻断（demo 不补这些，无法验证 PRD 核心论证）

| 优先级 | 工作量 | 交付物 | 解决的论证缺口 |
|--------|-------|--------|---------------|
| #1 | 0.5d | `cs-ticket-detail.html` 改造：composer 上方加 **"AI drafted reply"** 面板（带 cite customer context / SLA / 历史 ticket）+ 折叠展开互动 | **AI-native 杀手特性 #1** |
| #2 | 0.5d | `dashboard.html` 改造：顶部加 **"Ask Concierge"** 输入框 + 弹出 panel；含「Generate monthly update」入口 | **AI-native 杀手特性 #2** + 月报场景 |
| #3 | 0.5d | `tax-filing-detail.html` 新增：分栏编辑器（form 字段 + Agent 解释 / 数据 cite） | **Tax Agent 杀手特性** |
| #4 | 1d | `onboarding-wizard.html` 新增：5 步 wizard（welcome → region → bank → first employee → team invite） | **Self-serve 论证** + 漏斗起点 |
| #5 | 0.5d | `auth-signup.html` + `auth-login.html` 新增：极简登录漏斗 | 漏斗起点 |

**P0 阻断总工期：~3 天**

### 🟡 P0 补强（demo 已能讲清楚论证，但显得不够「真」）

| 优先级 | 工作量 | 交付物 |
|--------|-------|--------|
| #6 | 0.5d | `finance-bills.html` — AP / 应付账款页（复用 invoices 结构） |
| #7 | 0.5d | `finance-invoice-detail.html` — 单张发票详情 + Agent 催收建议面板 |
| #8 | 0.5d | `legal-contract-wizard.html` — 选模板 + 填字段 wizard（含 Redliner Agent 标记非标条款） |
| #9 | 0.5d | `sales-deal-detail.html` — 单 deal 详情 + Sales Coach 建议面板 |
| #10 | 0.5d | `hr-employee-detail.html` — 单员工详情（薪资 / 合同 / 假期记录）+ 关联到 Finance / Legal |
| #11 | 0.5d | `settings-integrations.html` — 集成管理页（含 12 个 provider 卡片，已连接 / 可连接状态） |

**P0 补强总工期：~3 天**

### 🟢 P1 改进（V1 阶段可补，不影响 demo 论证）

| 优先级 | 交付物 |
|--------|--------|
| #12 | `hr-timeoff.html` — 请假申请 + 审批 |
| #13 | `inbox.html` — 跨模块通知聚合 |
| #14 | `settings-permissions.html` — 角色 + 模块 scope 权限矩阵 |
| #15 | `settings-api.html` — API key + webhook 管理 |
| #16 | `settings-audit-log.html` — 审计日志 |
| #17 | 跨模块触发动画 demo（Sales Won → Finance Invoice 自动起草的过场） |

---

## 6. 一句话结论

**Demo 在「视觉成品度」上 80% 完成，但在「PRD 战略论证度」上 40% 完成**——最严重的两个缺口是「Agent UI 完全缺位」和「登录漏斗完全缺位」，导致当前 demo 给欧美创业老板看时，无法说明「我们和 Notion / Linear 有什么本质区别」和「我怎么开始用」。建议优先补 P0 阻断的 5 个交付物（共 3 天工期），优先做 #1 + #2 + #3 把 AI 论证立起来。

---

## 附录 · 模块完成度矩阵速查

| 模块 | 视觉 | 数据展示 | Write | Agent | 跨模块联动 | 总评 |
|------|------|---------|-------|-------|----------|------|
| Dashboard | 🟢 | 🟢 | — | 🔴 (Concierge 缺) | 🟢 | 🟡 |
| HR | 🟢 | 🟢 | 🔴 | 🔴 | 🟡 | 🟡 |
| Finance | 🟢 | 🟡 (缺 AP) | 🔴 | 🔴 | 🔴 | 🔴 |
| Tax | 🟢 | 🟢 | 🔴 (缺编辑器) | 🔴 (P0 缺) | 🔴 | 🔴 |
| Legal | 🟢 | 🟢 | 🔴 (缺 wizard) | 🔴 | 🟡 | 🟡 |
| Sales | 🟢 | 🟢 | 🔴 | 🔴 | 🔴 | 🟡 |
| CS | 🟢 | 🟢 | 🟢 | 🔴 (P0 缺) | 🟡 | 🟡 |
| Settings | 🟢 | 🟢 | 🟢 (区域切换)| — | — | 🟡 (缺集成/权限/API/Audit) |
| **横切** | — | — | — | — | — | 🔴 (缺登录/SSO/Audit) |
