# Northwind — SMB 一体化办公系统 PRD

> 给欧美 5–50 人创业团队 / 工作室的「人 · 财 · 法 · 税 · 客」一体化办公中枢

| 字段 | 内容 |
|------|------|
| 版本 | v1.0 (基于高保真原型反推) |
| 日期 | 2026-05-30 |
| 状态 | Draft · 待评审 |
| 关联原型 | [prototype/dashboard.html](../prototype/dashboard.html) 等 14 页 |
| 目标市场 | US / EU / UK |
| 文档语言 | 中文（团队内部用）· 产品 UI 英文为主 + 中文备选 |

---

## 1. 产品概述

### 1.1 一句话定义

**Northwind 是一套替代 8 套 SaaS 的轻量办公中枢**，把欧美创业团队日常打交道的 HR、Finance、Tax、Legal、Sales、CS 收进一个工作空间，预置好 US / EU / UK 三套合规模板，老板自己就能用，不用养 IT 团队。

### 1.2 市场定位

| 维度 | 定位 |
|------|------|
| 用户规模 | 5–50 人创业团队 / 工作室主理人 / 跨境 freelance studio |
| 地理 | US / EU / UK 三大市场（亚太、拉美在 V2 阶段） |
| 替代对象 | Gusto + QuickBooks + DocuSign + HubSpot + Intercom + Notion 的「轻量替代品」 |
| 不替代 | 不替代 ERP（SAP/Oracle），不替代 enterprise CRM（Salesforce） |
| 定价锚点 | $36 / seat / mo（参考 Linear $10、Notion $10、Mercury 免费、Ramp 免费 + 卡费）—— 因为是「一对多」替代，单价偏高合理 |

### 1.3 核心差异化（vs 现有方案）

| 现有痛点 | Northwind 的解法 |
|---------|-----------------|
| 老板要在 8 个工具之间切来切去，数据对不上 | **一个工作空间一份数据**，员工签合同 → HR 自动建档 → Finance 拉薪资到工资单 → Tax 按 region 推 941/VAT/PAYE |
| US 工具不懂 EU 合规，反之亦然 | **本地化插槽（Region Slots）**：US/EU/UK 三套税表、合同模板、银行字段、薪资 provider 即开即用 |
| Enterprise 工具学习曲线陡，小团队用不起 | **老板自助设置**：30 分钟完成区域 + 银行 + 模板 wiring，不需要 implementation consultant |
| 中文出海团队的工具栈是「英文 SaaS + 中文运营」割裂 | **中英双语切换**：界面、合同摘要、AI Agent 都能在 EN/中 之间切，方便国内总部理解海外业务 |
| AI 工具是单点助手，不知道公司上下文 | **跨模块 Agent**：客服 Agent 知道这个 ticket 来自 enterprise 客户、上个月 MRR $14K、当前 SLA 剩 12 分钟 |

---

## 2. 用户画像

### 2.1 P0 · Alex（创业老板 / Founder-CEO）—— **最主要画像**

| 维度 | 描述 |
|------|------|
| 身份 | 38 岁，二次创业，前 BigTech PM，跨境 SaaS startup 联合创始人 + CEO |
| 团队 | 8 人全远程：Berlin（自己 + CFO）、London、Amsterdam、SF、Austin、Lisbon、Mexico City、Bangalore |
| 一天 | 6:30 起床看夜里 Slack → 8:30 看 Dashboard 6 个模块状态 → 9:30 sales call → 11:00 review 合同 → 14:00 一对一 → 16:00 处理 founder 杂事（DocuSign / Mercury / Gusto 切来切去） → 19:00 看 metrics |
| 痛点 | (1) 8 个 SaaS 月费叠加 ~$2,400 / mo (2) 跨境合规没人帮看（自己 Google IRS 公告） (3) 投资人月度更新要去 6 个工具截图 (4) 招新人入职 5 个工具账号要 IT 花半天 |
| 目标 | 把「公司运营杂事」时间压缩 50%，把精力还给产品和销售 |
| 决策权 | **付费决策者** · 不需要走采购流程 · self-serve 上手 |
| 付费意愿 | 愿为「一个工具替代多个」付 premium，但讨厌 enterprise sales 流程 |
| 触发购买 | 报税季 / 季度 board meeting / 招新人前一周 / 跨国客户付款问题 |
| **核心 jobs to be done** | "Run my company without thinking about which tool to open" |

### 2.2 P1 · Jordan（运营负责人 / COO / Head of Ops）

| 维度 | 描述 |
|------|------|
| 身份 | 33 岁，团队第 2–3 号员工，handle 一切「不是产品、不是销售」的事 |
| 一天 | 70% 时间在 HR + Finance + Legal 模块；30% 跟 vendor / accountant / 律师 |
| 痛点 | (1) 工具栈是别人定的，自己要维护数据 sync (2) 合同到期没人提醒，错过续签谈判窗口 (3) accountant 要的数据每月手动拼 |
| 目标 | 把例行操作自动化，把谈判和异常处理的时间留出来 |
| 决策权 | 工具评估的实际推动者，老板批钱 |
| **核心 jobs to be done** | "Make my CEO trust that operations are handled" |

### 2.3 P1 · Maya（工作室主理人 / Solopreneur 升级到 5–10 人）

| 维度 | 描述 |
|------|------|
| 身份 | 30 岁，独立设计师 → 设计工作室 → 招了 4 个人；自己是 owner 也是 first sales 也是 first CS |
| 一天 | 上午客户电话 → 下午做设计 → 晚上对账户、发发票、review 工时 |
| 痛点 | (1) 不是会计也不是 HR，但要承担这两个角色 (2) 没有 Salesforce 那种「全套 CRM」的需要，但 spreadsheet 已经管不过来 (3) 跨国客户要 EU/US 不同发票格式 |
| 目标 | 把「公司变正规」的成本降到能接受 |
| 决策权 | 自己 |
| **核心 jobs to be done** | "Look professional to clients twice my team's size, without hiring an ops person" |

### 2.4 P2 · Simone（CFO / 财务/税务协作者）

| 维度 | 描述 |
|------|------|
| 身份 | 42 岁，fractional CFO 或全职 CFO，给 3–5 个 startup 服务 |
| 模块使用 | Finance + Tax 为主，偶尔 Legal（合同金额相关） |
| 痛点 | (1) 每个客户用不同工具，每个月切换 mental model (2) 报税截止日前一周通宵导数据 |
| 目标 | 客户用同一套工具，自己的工作流标准化 |
| **核心 jobs to be done** | "Onboard a new client and start filing taxes within 1 week" |

### 2.5 P3 · Lena（CS / 销售 / 普通员工）

| 维度 | 描述 |
|------|------|
| 身份 | 25–35 岁，team member，每天只用 1–2 个模块（CS 或 Sales） |
| 痛点 | 工具好用就行，不在乎价格；讨厌切上下文 |
| 决策权 | 无，但 NPS 影响留存 |
| **核心 jobs to be done** | "Close my tickets / deals fast without leaving my inbox" |

### 2.6 反画像（明确不服务的人）

| 不服务 | 原因 |
|-------|------|
| 100+ 人公司 | 应该用 Workday + NetSuite，我们不做 enterprise 合规 |
| 单人 freelancer | 应该用 Bonsai / Stripe Atlas，Northwind 起付费门槛太高 |
| 强 regulated 行业（金融/医疗） | 合规要求超出 region preset 能覆盖的范围 |
| 中国本土团队（仅在国内运营） | 合规模板不覆盖金税四期等本土需求 |

---

## 3. 4W1H 核心场景

> 每个场景按 **When · Where · Who · What · How** 描述，按「使用频次 × 业务价值」排序

### 场景 1 · 早晨 Dashboard 巡视（最高频）

| W1H | 内容 |
|-----|------|
| **When** | 工作日早晨 8:30–9:30，喝咖啡时 |
| **Where** | 家里 / 咖啡馆 / co-working 电脑前，浏览器开 Northwind tab |
| **Who** | Alex（founder） · Jordan（COO） · Maya（studio owner） |
| **What** | 5 分钟扫一眼公司「6 模块状态」：现金流是否正常、有没有逾期发票、合同有没有到期、招聘进度、销售管道、紧急工单 |
| **How** | 打开 [dashboard.html](../prototype/dashboard.html) → 看 4 个 KPI tile + 6 个 module entry card 的 stats → 看 Activity feed → 点击异常项进入对应模块 |
| **成功标准** | 5 分钟内识别所有「需要本人处理」的事项，并把「不需要本人」的事项标记 ack |

### 场景 2 · 新员工入职（中频高价值）

| W1H | 内容 |
|-----|------|
| **When** | 每 2–4 周一次（10 人团队的招聘节奏） |
| **Where** | 候选人接受 offer 后到入职第一周 |
| **Who** | Jordan（COO） 主导 + Alex 审批 + 候选人本人 + IT/Eng（Sasha）配合 |
| **What** | 走完 23 项 onboarding checklist：合同签署 → 税务表（按 region 选 W-2 / VAT / PAYE）→ 银行信息 → 福利 enrollment → 设备发货 → 账号开通 → buddy assign → first-week 计划 |
| **How** | 打开 [hr-onboarding.html](../prototype/hr-onboarding.html) → 系统按 region 预填 paperwork section → 候选人收邮件自助完成 → COO 看进度环（"61%"）→ 各角色被 @ 推动卡住的环节 |
| **成功标准** | 候选人 day 1 所有账号 + 设备就绪，paperwork 100% 完成，无需 follow-up |

### 场景 3 · 月度发薪 + 报税截止日（高 stress 高价值）

| W1H | 内容 |
|-----|------|
| **When** | 每月 15 日发薪 + 每季度末报税（Q1/Q2/Q3/Q4 + 年报） |
| **Where** | Simone（CFO）的 office，全天 focus |
| **Who** | Simone 主操作 + Jordan 审核 + Alex 最终签字 |
| **What** | (a) 触发 Gusto/PayFit 把工资发给 18 人 (b) 准备 Form 941（US）或 VAT Return（EU）或 PAYE（UK）季度申报 (c) 提交给 IRS/HMRC/EU 税局 |
| **How** | [tax-overview.html](../prototype/tax-overview.html) 显示倒计时（"46 days"）→ 点 "Form 941 · Q2 · Draft" → AI Agent 拉过去 12 月工资数据自动起草 → Simone review → Alex 签字 → 一键提交 |
| **成功标准** | 截止日前 5 天完成，无加班，无延期罚款 |

### 场景 4 · 销售线索到成交（高频低价值单次 / 高累积价值）

| W1H | 内容 |
|-----|------|
| **When** | 每天，销售时间 9:00–17:00 |
| **Where** | Ramon（Account Executive）的 Mac，多 tab：Northwind + Gmail + Calendar + LinkedIn |
| **Who** | Ramon 主操作 + Alex 偶尔进入大单 |
| **What** | 把线索从 Lead → Qualified → Proposal → Negotiation → Won 推进；每个 deal 关联 customer 360°、相关合同、过往交易 |
| **How** | [sales-pipeline.html](../prototype/sales-pipeline.html) Kanban 拖卡 → 进入 deal 看 customer 历史 ([sales-customer.html](../prototype/sales-customer.html)) → 一键起草 SOW（从 Legal 模板）→ 发 DocuSign → 成交后 invoice 自动生成 |
| **成功标准** | 不需要在 5 个工具之间复制粘贴客户信息 |

### 场景 5 · 客户 ticket 处理（高频实时）

| W1H | 内容 |
|-----|------|
| **When** | 工作日全天，紧急 ticket 会破 SLA |
| **Where** | Lena 的 Mac，主要在 inbox view |
| **Who** | Lena（CS Lead）+ Sasha（Eng，技术 escalation）+ Simone（财务问题） |
| **What** | 接 ticket → 判断优先级和路由 → 必要时内部 @ 工程查 root cause → 回复客户 → 标记 resolved + 触发 CSAT |
| **How** | [cs-tickets.html](../prototype/cs-tickets.html) 列表按 SLA 倒序 → 进入 [cs-ticket-detail.html](../prototype/cs-ticket-detail.html) → AI Agent 显示 customer context（plan / MRR / 历史 ticket / 相关 deals）→ 起草回复 → review 发送 |
| **成功标准** | 平均首次响应 < 2h，CSAT > 4.5 / 5 |

### 场景 6 · 合同审签（中频高 stakes）

| W1H | 内容 |
|-----|------|
| **When** | 销售成交 / 新员工入职 / vendor 续约 时触发 |
| **Where** | Alex（小公司，自己当 in-house counsel）+ 大额时找外部律师 |
| **Who** | Jordan 起草 + Alex review + 外部律师（金额 > $50K 时） |
| **What** | 选模板 → 填字段 → AI agent 做 redline 风险检查 → 双方签署 → 归档 |
| **How** | [legal-contracts.html](../prototype/legal-contracts.html) → 点 "New contract" → 选 MSA 模板（按 region 预置 Delaware 法管辖）→ 填对方 → AI 标记非标条款 → 发 DocuSign → 签完归档 |
| **成功标准** | 标准合同 < 30 分钟从起草到发出，金额 > $50K 合同 24h 内有律师 review |

### 场景 7 · 投资人月度更新（月频高 stakes）

| W1H | 内容 |
|-----|------|
| **When** | 每月 5 日前 |
| **Where** | Alex 一个人的深度 focus 时间 |
| **Who** | Alex 自己 |
| **What** | 写一篇月度更新邮件，包含 revenue / runway / headcount / pipeline / 三件重要的事 / 三件 ask |
| **How** | Dashboard → 拉 KPI tiles 数据（不用 screenshot 跳工具）→ AI Agent 起草「上月 vs 本月」叙事 → Alex 编辑成自己语气 → 发送 |
| **成功标准** | 写月报时间从 3h 压到 45min |

### 场景 8 · 跨区域第一次扩张（V2 关键场景）

| W1H | 内容 |
|-----|------|
| **When** | 公司从 US-only 拓到 EU / 雇第一个海外员工 / 拿第一个 EU 客户 |
| **Where** | Jordan + Simone 在做 due diligence |
| **Who** | Jordan + Simone + 外部 advisor |
| **What** | 评估「我们在 EU 雇人需要做什么 / 客户付欧元怎么处理 / VAT 怎么收」 |
| **How** | [settings.html](../prototype/settings.html) → 切到 EU region → 看 Live Preview → 看到所有需要做的事（IBAN、VAT ID、Payslip、country corp tax） → 触发 onboarding checklist |
| **成功标准** | 不需要请 PWC 做 1 小时咨询就能开始 |

---

## 4. 需求矩阵

### 4.1 优先级定义

| Priority | 含义 | MVP 阶段 |
|----------|------|---------|
| **P0** | 必须有，少了产品不成立 | MVP 必含 |
| **P1** | 重要，影响产品 wow 时刻 | MVP 必含 |
| **P2** | 增强，提升留存 | Beta 阶段 |
| **P3** | 探索，需要验证 | V1+ |

### 4.2 主需求矩阵（模块 × 能力）

| 模块 | 数据展示 | 数据录入 | 自动化 / Agent | 集成 | 本地化 | 协作 |
|------|---------|---------|---------------|------|-------|------|
| **Dashboard** | P0 · 4 KPI + 6 模块 stats + Activity feed | — | P1 · 月报 AI 起草 | P0 · 各模块数据 | P0 · 货币/语言 | P2 · 模块状态评论 |
| **HR** | P0 · 员工列表 + Onboarding 进度 | P0 · 人员/薪酬/请假 | P1 · Onboarding agent 自动建任务、提醒 | P1 · Gusto / Deel / PayFit | P0 · 税务表/合同模板/Bank fields | P1 · 任务 @ 分配 |
| **Finance** | P0 · 发票/Bills/现金流 + 12 月图 | P0 · 开票/录支出 | P1 · 自动对账 / 逾期催收 agent | P0 · Stripe / Mercury / Brex / N26 | P0 · USD/EUR/GBP/VAT | P2 · 发票内部备注 |
| **Tax** | P0 · 申报日历 + 申报记录表 | P1 · 申报草稿编辑 | **P0 · Tax Agent 自动起草季度申报** | P1 · IRS / HMRC / EU 电子申报 | **P0** · 区域决定 form 类型 | P1 · 与 accountant 共享 |
| **Legal** | P0 · 合同库 + 详情 / 条款 / 签署进度 | P0 · 选模板填字段 | P1 · Redline AI 标非标条款 | P0 · DocuSign / HelloSign | P0 · Governing law / 合同模板 | P1 · 律师评审角色 |
| **Sales** | P0 · Kanban Pipeline + Customer 360 | P0 · 新 deal / 联系记录 | P1 · Deal coach / 跟进邮件起草 | P1 · Gmail / Calendar / LinkedIn | P1 · 货币、行业、地区数据 | P0 · 协作 deal 评论 |
| **CS** | P0 · Ticket 列表 + 详情对话 | P0 · 回复 / 内部 note | **P0 · Reply suggester + 路由 agent** | P0 · Email / Live chat | P1 · 多语回复 | P1 · 内部 @ 工程 |
| **Settings** | P0 · 区域 / 语言 / 团队 / 账单 | P0 · 三选一区域 + 自定义 | — | P1 · SSO / SCIM | **P0** · Region presets | P0 · 角色权限 |

### 4.3 横切能力矩阵

| 横切能力 | P0 | P1 | P2 |
|----------|----|----|----|
| **身份与权限** | Workspace + Email/SSO 登录、Owner/Admin/Editor/Viewer 4 角色 | 按模块 scope 权限（如 Lena 只能进 CS） | SCIM 自动配置 |
| **本地化（Region）** | US/EU/UK 三套 preset，全栈生效 | 自定义 region（基于 preset 改）+ 多 region 公司 | 亚太、拉美 region |
| **国际化（i18n）** | EN/ZH 双语切换 | 西班牙语、德语 | 法语、日语 |
| **AI Agent 基础设施** | 每个模块独立 Agent + 上下文 grounding（不跨模块幻觉）| 跨模块 concierge agent | 自定义 agent / 行业 agent |
| **集成层** | 银行（Stripe/Mercury/Brex/N26）+ 邮件（Gmail/Outlook）+ 签署（DocuSign）+ 薪资（Gusto/Deel） | Calendar / Slack / Linear | Salesforce / HubSpot 双向 sync |
| **API & Webhooks** | Read-only API + 6 类 webhook | Write API + 自定义 webhook | Zapier / Make 官方 connector |
| **审计 / 合规** | 操作 audit log + GDPR 用户数据导出 | SOC 2 Type I | SOC 2 Type II / ISO 27001 / HIPAA |
| **移动端** | 响应式 web | iOS app（CS / 审批） | Android |

### 4.4 反需求（明确不做）

| 不做 | 原因 |
|------|------|
| 库存管理 / WMS / 供应链 | 我们服务知识工作团队，不服务实体商品业务 |
| 复杂工程项目管理（Gantt / 资源平衡） | 用 Linear / Asana / Jira，我们做 PMO 层面的轻协作即可 |
| 财务报表深度自定义（GAAP / IFRS 切换 ） | 复杂报表交给 accountant，我们提供导出 |
| Marketing 自动化 / EDM | 与 HubSpot / Mailchimp 集成而非自建 |
| 视频会议 | 集成 Zoom / Google Meet，不自建 |
| Forum / Community / 学习管理 | 不在 ops 中心范畴 |

---

## 5. 产品架构

### 5.1 信息架构（IA）

```
Northwind Workspace
│
├── Overview
│   ├── Dashboard          ── 6 模块入口 + KPI + Activity
│   └── Inbox              ── 跨模块通知聚合
│
├── People
│   └── HR
│       ├── Employees      ── 花名册 / 薪酬 / 状态
│       └── Onboarding     ── 入离职流程 / 模板
│
├── Money
│   ├── Finance
│   │   ├── Invoices       ── AR / AP / Aging
│   │   └── Cash Flow      ── 账户 / 12 月图 / Upcoming
│   └── Tax
│       ├── Overview       ── 日历 / 倒计时 / 合规检查
│       └── Filings        ── 历史 + 待办申报
│
├── Operations
│   ├── Legal
│   │   ├── Contracts      ── 合同库
│   │   └── (Detail)       ── 单合同视图
│   ├── Sales
│   │   ├── Pipeline       ── Kanban
│   │   └── Customers      ── Customer 360°
│   └── Customer Support
│       ├── Tickets        ── 工单列表
│       └── (Detail)       ── 工单详情对话
│
└── Settings
    ├── Region & Localization   ── 三选一 + Live Preview
    ├── Language & Display      ── EN/ZH + Theme
    ├── Team & Permissions      ── 成员 / 角色
    ├── Billing                 ── 订阅 / 支付方式
    ├── Integrations            ── 第三方连接器
    └── API & Webhooks          ── 开发者
```

### 5.2 核心数据模型

```
Workspace (1)
  ├─ Region: enum {US, EU, UK}      ← 决定本地化插槽行为
  ├─ Currency / Date / Tax preset   ← 衍生自 Region
  ├─ User (M)
  │    ├─ Role: {Owner, Admin, Editor, Viewer}
  │    └─ Module Scopes: [HR, Finance, ...]
  │
  ├─ Employee (M)
  │    ├─ Employment Type, Region, Compensation
  │    ├─ Onboarding Checklist (任务集合)
  │    └─ Linked Contract (Employment)
  │
  ├─ Customer (M)
  │    ├─ Contacts (M)
  │    ├─ Deals (M) — Pipeline stages
  │    ├─ Invoices (M)
  │    ├─ Contracts (M)
  │    └─ Tickets (M)
  │
  ├─ Invoice (M)
  │    ├─ Status: {Draft, Sent, Partial, Paid, Overdue}
  │    ├─ Currency (从 Workspace.Region 衍生)
  │    └─ Lines (M)
  │
  ├─ Contract (M)
  │    ├─ Type: {MSA, NDA, SOW, Employment, Vendor}
  │    ├─ Parties (Provider, Counterparty)
  │    ├─ Clauses (本地化, 按 Region preset)
  │    ├─ Signatures (M)
  │    └─ Versions (M)
  │
  ├─ TaxFiling (M)
  │    ├─ Form Type ← 按 Region 决定 (W-2/VAT/PAYE/...)
  │    ├─ Period, Due Date, Submitted Date
  │    ├─ Status: {Draft, Scheduled, Filed, Late}
  │    └─ Amount
  │
  ├─ Deal (M)
  │    ├─ Stage: {Lead, Qualified, Proposal, Negotiation, Won, Lost}
  │    ├─ Owner (User), Value, Win Probability
  │    └─ Activities (M)
  │
  ├─ Ticket (M)
  │    ├─ Status: {Open, Pending, Resolved, Closed}
  │    ├─ Priority: {Urgent, High, Normal, Low}
  │    ├─ SLA Deadline ← 按 Customer Plan 衍生
  │    ├─ Assignee
  │    └─ Messages (M) — Customer + Agent + Internal Note
  │
  └─ Account (M) — 银行/支付账户
       ├─ Provider: Mercury/Stripe/N26/Brex/...
       ├─ Balance (实时 / 缓存)
       └─ Transactions (M)
```

**核心关系**：
- `Customer → Deal → Invoice → Contract → Ticket` 是销售/服务全链路骨干
- `Employee → Contract → TaxFiling` 是 HR/合规全链路骨干
- 所有「金额 / 日期 / 表单类型 / 法律条款」字段在渲染时都会过一层 `Workspace.Region` resolver

### 5.3 技术架构

#### 5.3.1 前端

| 层 | 选型 | 说明 |
|----|------|------|
| 框架 | Next.js 15 + React 19 | SSR + Server Components 优势明显 |
| UI 系统 | 自建 design system（demo 已落地）+ Radix Primitives | tokens.css 已经成熟 |
| 状态 | Zustand + React Query | 本地状态 + 服务端数据 |
| i18n | next-intl | EN/ZH 字典模式 |
| 区域 | Workspace.region context provider | 全应用可读 |

#### 5.3.2 后端

| 层 | 选型 | 说明 |
|----|------|------|
| 主语言 | TypeScript + Node.js | 团队复用 |
| Framework | Hono + tRPC | RPC 风格 type-safe |
| DB | PostgreSQL（行级 multi-tenant）+ Redis（缓存/队列） | row-level workspace_id 隔离 |
| 文件 / 文档 | S3 + Cloudflare R2（合同 / 发票 PDF） | |
| 搜索 | Postgres FTS（MVP）→ Typesense（V1） | |
| 后台任务 | BullMQ（提醒 / 同步 / Agent 异步任务） | |
| Agent | OpenAI / Anthropic API（Claude Sonnet/Opus 为主），Function calling 调用业务工具 | |

#### 5.3.3 集成层

| 集成 | 用途 | MVP |
|------|------|-----|
| Stripe | 收款 + Invoice 同步 | ✓ |
| Mercury / N26 / Brex | 账户余额 + 交易拉取 | ✓ |
| Plaid / Tink | 银行 aggregation（兜底）| ✓ |
| Gusto / Deel / PayFit | 薪资同步 | ✓ |
| DocuSign / HelloSign | 合同签署 | ✓ |
| Gmail / Outlook | Ticket / Sales 邮件双向 | ✓ |
| Slack | 通知 + Ticket 创建 | V1 |
| Zoom / Google Calendar | Sales activity | V1 |
| Avalara / TaxJar | Sales Tax 自动计算 | V1 |

### 5.4 本地化插槽机制（核心差异化的工程实现）

```
┌─────────────────────────────────────────────────────────────┐
│                    Workspace.region                          │
│                  (US / EU / UK)                              │
└──────────────┬──────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────┐
│                    Region Resolver                           │
│  ┌────────────────────┬──────────────────┬───────────────┐  │
│  │ currency           │ taxForms         │ legalClauses  │  │
│  │ dateFormat         │ - payroll        │ - governing   │  │
│  │ weekStart          │ - sales          │ - default     │  │
│  │ taxIdLabel         │ - corp           │ - termination │  │
│  │ bankFieldLabel     │ - quarterly      │               │  │
│  │ addressFields      │ - contractor     │               │  │
│  │ payrollProvider    │                  │               │  │
│  └────────────────────┴──────────────────┴───────────────┘  │
└──────┬────────────────────┬───────────────────┬─────────────┘
       │                    │                   │
       ▼                    ▼                   ▼
┌─────────────┐    ┌──────────────────┐   ┌────────────────┐
│ Number/Date │    │  Form Template   │   │ Contract       │
│  Formatter  │    │   Renderer       │   │ Template       │
│             │    │ (HR/Finance/Tax) │   │ Engine (Legal) │
└─────────────┘    └──────────────────┘   └────────────────┘
```

**关键设计原则**：
1. **Region 是 first-class concept**，不是设置项里的可选字段
2. 所有金额/日期/税表/合同字段，在渲染层从 region context 拉默认值；用户可以 override，但默认要对
3. 加新 region（如 SG / CA / AU）只需添加新 region preset 配置，不需要改业务代码
4. 单个 workspace 可以有多 region（V2）—— 比如 US 公司在 EU 雇人，雇佣合同走 EU preset，公司报税走 US preset

### 5.5 双语机制（i18n）

| 设计点 | 实现 |
|--------|------|
| 字典存储 | `i18n/{en,zh}.json` 扁平 key，已在 demo 验证（约 150 keys / module） |
| 切换粒度 | 用户级（store 在 user pref），不是 workspace 级 |
| Fallback | 缺失 key 时 fallback 到 en |
| 动态字段 | 用户输入数据不翻译（人名、客户名等保持原文）|
| 区域 ↔ 语言 解耦 | 美国公司也可以用中文界面（出海中国团队场景） |

---

## 6. 业务流程 + Agent 设计

### 6.1 Agent 设计原则（贯穿所有模块）

| 原则 | 含义 |
|------|------|
| **Module-scoped** | 每个模块的 Agent 只能调用本模块 + 共享上下文的 tools，不跨权限 |
| **Grounded** | Agent 决策必须 cite 数据来源（哪个 invoice、哪个 employee），不臆造 |
| **Human-in-the-loop by default** | 所有「外发动作」（发邮件、提交申报、签合同）默认要人审批 |
| **Reversible** | Agent 的内部操作（建草稿、加标签、加任务）全部可一键 undo |
| **Audit-logged** | Agent 的每个 tool call 都进 audit log，可追溯 |
| **Region-aware** | 每个 agent 都读 Workspace.region，输出按本地化规则 |
| **Bilingual** | Agent 用 User Locale 输出（中文用户看到中文摘要）|

### 6.2 各模块核心业务流程

#### 6.2.1 HR · 员工入职流程

```
触发: Recruiter 把候选人 status 设为 "Offer Accepted"
  │
  ▼
[系统] 创建 Employee record (status=Onboarding)
  │
  ▼
[HR Agent] 按 region + employment type 实例化 checklist
  │     ├─ US Full-time   → 23 项（W-2 / 401k / I-9 ...）
  │     ├─ EU Full-time   → 19 项（Payslip / NDA / GDPR consent ...）
  │     ├─ Contractor     → 10 项（1099 / IP assignment ...）
  │     └─ 自动 assign owner（candidate / manager / IT / HR）
  │
  ▼
[系统] 发候选人门户邀请邮件
  │
  ▼
[候选人] 自助完成: paperwork → 银行 → 福利
[IT (Sasha)] 处理: 账号 / 设备
[Manager (Alex)] 1:1 calendar
  │
  ▼
[HR Agent] 每天检查进度，标记 stuck 项目，@ 卡住的人
  │
  ▼
入职 Day 1 触发
  │
  ▼
[系统] 状态 Onboarding → Active
[Finance] Employee 自动加入下次工资单
[Tax] Year-end W-2/Payslip 自动列入
[Legal] 雇佣合同归档关联到 Employee
```

**Agent: HR Onboarding Concierge**

| 属性 | 内容 |
|------|------|
| 名称 | HR Onboarding Concierge |
| 模型 | Claude Sonnet 4.6（成本/能力平衡）|
| Tools | `create_checklist_item`, `assign_owner`, `send_reminder`, `query_employee`, `query_template` |
| Read scope | Employee, Contract (Employment), Template Library |
| Write scope | Checklist items, Reminders, Activity log |
| 不能做 | 发对外 email（必须人审）· 修改 compensation · 接触 candidate PII 训练用途 |
| Triggers | 创建 employee 时、每天 9am 检查 stuck 项目、候选人完成任务后 |

#### 6.2.2 Finance · 开票到收款流程

```
触发: Sales deal 标记 Closed-Won
  │
  ▼
[Finance Agent] 起草 invoice (Draft)
  │  - 从 deal / SOW 拉金额 / 客户信息
  │  - 按 customer.region 决定币种 + 税率（含 VAT）
  │  - 关联 contract (line items 引用 SOW 条款)
  │
  ▼
[人 (Simone)] review draft → 调整 → Send
  │
  ▼
[系统] 发邮件给客户 + 同步到 Stripe 生成 payment link
  │
  ▼
[Finance Agent] 每天巡检
  │  - T-3 提醒（未付）
  │  - T+1 标记 Overdue
  │  - 起草催收邮件 draft
  │
  ▼
[客户] 付款 → Stripe webhook
  │
  ▼
[系统] Invoice → Paid · Customer.LTV += amount
[Dashboard] Cash Flow 更新
```

**Agent: Finance Reconciler**

| 属性 | 内容 |
|------|------|
| 名称 | Finance Reconciler |
| 模型 | Claude Sonnet 4.6 |
| Tools | `query_invoices`, `match_transaction`, `draft_invoice`, `draft_reminder_email`, `flag_anomaly` |
| Read scope | Invoices, Bank Transactions, Customers, Deals |
| Write scope | Draft invoices, Draft emails, Anomaly flags |
| 不能做 | 实际发送邮件、实际触发付款、修改已 Sent 的 invoice |
| Triggers | Deal 成交后、每天对账巡检、银行 webhook、用户主动 ask |

#### 6.2.3 Tax · 季度申报流程

```
触发: 每季度结束前 60 天系统倒计时启动
  │
  ▼
[Tax Agent] 自动起草 Filing
  │  - 按 region 选 form (W-2/VAT/PAYE/...)
  │  - 拉过去季度的 payroll + revenue 数据
  │  - 填好已知字段 → 状态 Draft
  │
  ▼
[Dashboard] 显示 "Next deadline: Form 941 · Q2 · 46 days"
  │
  ▼
[Simone] 进入 [tax-overview.html] → 点 draft → 编辑
  │
  ▼
[Tax Agent] 在编辑过程中
  │  - 标记缺失字段
  │  - 提示与同 region 行业平均的异常（如 payroll tax rate 偏低）
  │  - 引用对应税务条款（IRS Pub 15 / EU VAT Directive）
  │
  ▼
[Alex] 最终签字
  │
  ▼
[系统] 一键提交 (通过 IRS e-File / HMRC / EU 税局 API)
  │
  ▼
[Tax Agent] 接收回执 → 更新状态 → 归档
```

**Agent: Tax Compliance Assistant**

| 属性 | 内容 |
|------|------|
| 名称 | Tax Compliance Assistant |
| 模型 | Claude Opus 4.7（高 stakes，复杂推理）|
| Tools | `query_payroll`, `query_revenue`, `query_region_rules`, `draft_filing`, `cite_regulation`, `check_anomaly` |
| Read scope | Payroll, Invoices, Past Filings, Region Rule Base |
| Write scope | Draft filings, Anomaly flags, Annotations |
| 不能做 | **实际提交申报（必须 Owner 签字）**、修改已 Filed 记录 |
| Triggers | 季度结束前 60 / 30 / 14 / 7 / 1 天 |
| 特殊要求 | 所有数字必须 cite 原始数据来源；引用税务条款必须给章节号 |

#### 6.2.4 Legal · 合同起草与审签流程

```
触发: Sales 进入 Negotiation / 新员工入职 / vendor 续约
  │
  ▼
[人] 选模板（按 region 自动 filter MSA-US / MSA-EU / MSA-UK）
  │
  ▼
[Legal Agent] 填充字段
  │  - 公司方信息自动填
  │  - Counterparty 从 Customer record 拉
  │  - 默认条款按 region preset
  │
  ▼
[人 (Jordan)] review → 修改非标条款
  │
  ▼
[Legal Agent] 自动 Redline 检查
  │  - 标记偏离标准模板 > 20% 的条款
  │  - 提示风险（如责任上限被去掉 / 管辖法被改）
  │  - 高 stakes（金额 > $50K）自动通知 Owner
  │
  ▼
[Owner (Alex)] approve
  │
  ▼
[系统] 通过 DocuSign 发签
  │
  ▼
双方签完 → Contract Active
  │
  ▼
[Legal Agent] 到期前 60/30/7 天提醒续签
```

**Agent: Legal Redliner**

| 属性 | 内容 |
|------|------|
| 名称 | Legal Redliner |
| 模型 | Claude Opus 4.7 |
| Tools | `query_template`, `diff_against_template`, `cite_clause_law`, `flag_high_risk`, `notify_owner` |
| Read scope | Contracts, Templates, Customer records, Standard clause library |
| Write scope | Redline annotations, Risk flags, Owner notifications |
| 不能做 | 实际发送 DocuSign（人审）· 改 already-signed 合同 · 出具法律意见（声明非律师）|
| Triggers | 合同 status = "Draft" 编辑过程、Submit for review 时、定期合同到期提醒 |
| 特殊要求 | 输出必须有 "this is not legal advice" disclaimer，鼓励咨询律师 |

#### 6.2.5 Sales · 线索到成交流程

```
[Lead 来源] Form / Email / 手动录入
  │
  ▼
[Sales Agent] 自动 enrich
  │  - 从 LinkedIn / Clearbit 拉公司信息
  │  - 行业 / 规模 / 决策人
  │  - 评估 "match score" vs ICP
  │
  ▼
[Ramon] 决定 Qualify 或 Disqualify
  │
  ▼
[Sales Agent] 推进过程中提供 coach
  │  - 长时间停滞 deal → 提示 follow-up
  │  - 起草跟进邮件 draft
  │  - 提示 customer 上次反馈的 objection
  │
  ▼
[Sales] Proposal stage → 调用 Legal 模板起草 SOW
  │
  ▼
[Sales] Won → 触发 Finance 开票
  │
  ▼
[Customer] 360° view 更新
```

**Agent: Sales Coach**

| 属性 | 内容 |
|------|------|
| 名称 | Sales Coach |
| 模型 | Claude Sonnet 4.6 |
| Tools | `enrich_lead`, `query_customer_history`, `draft_follow_up`, `score_deal_health`, `suggest_next_step` |
| Read scope | Deals, Customers, Past activities, Email history |
| Write scope | Draft emails, Activity suggestions, Health scores |
| 不能做 | 实际发送邮件（人审）· 修改 deal stage（建议但人 confirm）· cold outreach 给非客户 |
| Triggers | 新 lead 创建、deal 停滞 > 阈值、用户主动 ask "what should I do next" |

#### 6.2.6 CS · 工单处理流程

```
[Ticket 来源] 邮件 / Web form / Live chat / API
  │
  ▼
[CS Agent] 接收 → 自动操作
  │  - 抓取 customer context（plan / MRR / 历史 ticket）
  │  - 自动分类（Bug / Billing / Onboarding / Feature request）
  │  - 自动路由（Eng / Finance / Sales / CS）
  │  - 设置优先级 + SLA 倒计时
  │  - 起草初步回复 draft
  │
  ▼
[Agent (Lena)] 接手
  │  - 看 customer context（自动展示在 sidebar）
  │  - review CS Agent draft → 编辑 → 发送
  │  - 必要时 @ 内部团队（带 ticket context）
  │
  ▼
[内部 (Sasha 工程)] 处理 root cause → 内部 note → 通知 CS
  │
  ▼
[Agent] 回复 → 客户 confirm → Resolve
  │
  ▼
[CS Agent] 自动发 CSAT 调查 + 归档
```

**Agent: Customer Concierge**

| 属性 | 内容 |
|------|------|
| 名称 | Customer Concierge |
| 模型 | Claude Sonnet 4.6 |
| Tools | `classify_ticket`, `route_to_team`, `draft_reply`, `query_customer_context`, `search_knowledge_base`, `send_csat_survey` |
| Read scope | Tickets, Customers, Knowledge Base, Past similar tickets |
| Write scope | Draft replies, Tickets tags + routing, Internal notes（不能直接 reply 到 customer） |
| 不能做 | **实际回复客户（必须人审）**、修改 customer profile、cancel subscription |
| Triggers | 新 ticket 创建、SLA 即将到期、Agent 主动 ask "draft a reply" |
| 特殊要求 | 中英用户回复时自动适配语言；引用 KB 文档时必须 cite 文档 ID |

#### 6.2.7 Dashboard · 月报生成流程（Concierge Agent）

```
触发: 用户点 "Generate monthly update"  或 每月 1 号自动起草
  │
  ▼
[Concierge Agent] 跨模块拉数据
  │  - Finance: revenue / runway 
  │  - HR: headcount / 新人入职
  │  - Sales: 新 deal / 成交 / pipeline
  │  - CS: CSAT / 处理量
  │  - Legal: 重要合同变动
  │
  ▼
[Concierge Agent] 起草「上月 vs 本月」narrative
  │  - 引用 KPI 数字（带链接到对应模块）
  │  - 自动 highlight TOP 3 wins / TOP 3 challenges
  │  - 适配 user locale (EN/ZH)
  │
  ▼
[Alex] 编辑成自己语气 → 发送 (邮件 / Notion / Slack)
```

**Agent: Northwind Concierge**

| 属性 | 内容 |
|------|------|
| 名称 | Northwind Concierge |
| 模型 | Claude Opus 4.7 |
| Tools | 全模块 read-only tools + `draft_narrative`, `cite_metric`, `compare_periods` |
| Read scope | 跨模块只读 + 历史 narrative 偏好 |
| Write scope | Draft documents（不直接 publish） |
| 不能做 | 直接发送月报到 stakeholder，必须 Owner 签字 |
| 特殊要求 | 数字必须 cite 来源，避免幻觉；保留 Owner 个人语气习惯（从历史月报学习） |

### 6.3 Agent 治理矩阵

| 治理维度 | 实现方式 |
|---------|---------|
| **权限** | Agent 复用调用方的 user role + module scope；不能 escalate |
| **审批** | 所有外发动作（邮件、合同、申报）默认人审，关键审批可以 owner pre-approve 规则 |
| **审计** | 每个 tool call 入 audit log，含 input / output / user / timestamp |
| **可观测性** | Owner 后台可看 "本月 Agent 帮你做了 X 件事，节省 Y 小时" |
| **关闭开关** | Per-module agent 可以关，per-user 可以关 |
| **数据隔离** | Agent 推理 prompt 不会跨 workspace 串数据；不用客户数据训练模型 |
| **成本控制** | 每个 workspace 每月 Agent 调用次数有 quota，超出 metered billing |

---

## 7. 非功能需求

| 维度 | MVP 标准 | V1 标准 |
|------|---------|---------|
| **性能** | Dashboard FCP < 1.5s · 表格 100 行渲染 < 200ms | 5K 行虚拟滚动 |
| **可用性** | 99.5% | 99.9% |
| **数据持久性** | Daily backup + 30 天保留 | Continuous backup + PITR |
| **安全** | TLS 1.3 · Argon2id 密码 · 强制 2FA(可选) | 强制 2FA(可强制) · SSO · IP allowlist |
| **合规** | GDPR 数据导出 / 删除 · CCPA · SOC 2 Type I in progress | SOC 2 Type II · ISO 27001 |
| **可访问性** | WCAG 2.1 AA（颜色对比 / 键盘导航） | + 屏幕阅读器 full pass |
| **浏览器** | Chrome 119+ · Safari 17+ · Firefox 119+ · Edge 119+ | 同上 + 上下 2 个 major |
| **响应式** | Desktop 1280+ 主战场，Tablet 768+ 可用，Mobile 只支持 CS Reply / 审批 | Mobile 全功能 |

---

## 8. 发布路线

### 8.1 阶段划分

```
MVP (Month 1-3)              Beta (Month 4-6)             V1 (Month 7-9)
│                            │                            │
├─ Auth + Workspace          ├─ Tax Agent (US/EU/UK)      ├─ 多 workspace 切换
├─ Region preset (US/EU/UK)  ├─ Legal Redline             ├─ SSO + SCIM
├─ EN/ZH                     ├─ Sales Coach               ├─ Custom region
├─ Dashboard                 ├─ Concierge 月报             ├─ Mobile app
├─ HR (基础 + Onboarding)    ├─ Slack 集成                 ├─ API write
├─ Finance (基础)            ├─ 移动响应式                  ├─ SOC 2 Type II
├─ Tax (基础展示)            ├─ Bank reconciliation 自动化  ├─ Self-serve trial
├─ Legal (合同库)            ├─ SOC 2 Type I               ├─ Marketplace plugin
├─ Sales (Pipeline)          
├─ CS (Tickets + Concierge)  
├─ Settings                  
├─ 基础 Agent (HR/CS)         
├─ Stripe + Mercury 集成     
├─ DocuSign + Gmail 集成     
└─ Beta 邀请制                
```

### 8.2 GTM 假设

| 假设 | 验证手段 |
|------|---------|
| Founder 自己愿意 self-serve 设置 | MVP Beta 30 个 invite 用户里 20+ 完成 region 配置 |
| 一个产品替代多个的价值能讲清楚 | Landing page 点击 → 注册 转化 > 5% |
| $36/seat 定价能 hold 住 | Beta 期免费 → 转付费转化 > 30% |
| Tax Agent 是杀手特性 | Beta 用户用过 Tax Agent 的留存率 > 不用的 2x |
| 中英双语对中国出海团队是吸引力 | 中文界面用户占比 ≥ 15% |

---

## 9. 成功指标

### 9.1 北极星指标

**Weekly Active Workspace (WAW)**：一周内有 ≥3 个不同模块产生 write 操作的 workspace 数

> 选这个的逻辑：单模块活跃说明用户没有把我们当 "office system" 用，只当某一垂类工具；3 个模块以上活跃才证明我们成为了 ops 中枢。

### 9.2 关键指标树

```
WAW
│
├─ 获客
│   ├─ Landing → Sign-up 转化率（target > 5%）
│   ├─ Sign-up → 完成 region 配置（target > 80%）
│   └─ 完成配置 → 邀请第 2 个 user（target > 50%）
│
├─ 激活
│   ├─ Day 1 触达模块数（target ≥ 2）
│   ├─ Week 1 触达模块数（target ≥ 4）
│   └─ 创建第一个真实数据（员工/客户/发票/合同）的时间（target < 30 min）
│
├─ 留存
│   ├─ Week 4 → Week 8 留存率（target > 70%）
│   ├─ Month 3 留存（target > 60%）
│   └─ Owner 月报生成率（target ≥ 1 次/月，强制使用信号）
│
├─ 收入
│   ├─ Beta → Paid 转化率（target > 30%）
│   ├─ Seat expansion 率（target > 20% 季度环比）
│   └─ Churn 率（target < 5% / month）
│
└─ Agent 价值证明
    ├─ Agent action / Manual action 比率（target > 1:1）
    ├─ Agent draft 接受率（target > 60%）
    └─ "本月节省 X 小时" 数据是否被点开看（信任建立信号）
```

### 9.3 反指标（监控避免做错事）

| 反指标 | 红线 |
|--------|------|
| Tax Agent 错误申报率 | 0%（任何错误都是 P0 incident） |
| Customer 回复错语言 | < 0.1% |
| Legal Agent 给出错误"管辖法"建议 | < 0.5%（强制人审兜底） |
| 客户数据跨 workspace 串扰 | 0%（架构级保证） |
| Agent 调用月成本占 ARPU 比例 | < 15% |

---

## 10. 开放问题（待评审）

1. **Tax Agent 的责任边界** — 我们是否对 Agent 起草的申报承担责任？保险方案如何？
2. **Region 之外的复杂性** — 美国公司在加州 + 德州 + 纽约都有员工，需要"sub-region"概念吗？V2 还是 V3？
3. **AI 数据使用** — 用户数据是否能用于 fine-tune 自家模型？GDPR 下需要什么 consent flow？
4. **价格分层** — 是按 seat 卖一个 plan，还是 Team ($36) / Business ($72) / Enterprise (custom) 三档？
5. **小工作室 vs 创业团队定位冲突** — Maya 的需求和 Alex 不一致，是同一个产品还是分两条 SKU？

---

## 附录 A · 文档关联

| 资源 | 路径 |
|------|------|
| 高保真原型入口 | [prototype/index.html](../prototype/index.html) |
| 设计系统 tokens | [prototype/shared/tokens.css](../prototype/shared/tokens.css) |
| i18n 字典 | [prototype/shared/i18n.js](../prototype/shared/i18n.js) |
| Region 配置 | [prototype/shared/region.js](../prototype/shared/region.js) |
| 14 页截图 | [prototype/_screenshots/](../prototype/_screenshots/) |

## 附录 B · 角色定义速查

| 角色 | 模块权限 | 典型用户 |
|------|---------|---------|
| Owner | 全部 + Billing + Region + 邀请 | Alex |
| Admin | 全部 - Billing - Region 切换 | Jordan, Simone |
| Editor | 仅自己 scope 内可写 | Ramon (Sales), Lena (CS) |
| Viewer | 仅可读 | accountant 外部协作者 |

## 附录 C · 术语表

| 术语 | 定义 |
|------|------|
| Workspace | 一个公司/团队的数据隔离单元 |
| Region | US / EU / UK 三选一，决定本地化插槽行为 |
| Module | HR / Finance / Tax / Legal / Sales / CS 六大业务单元 |
| Region Slot | 由 Region 决定具体值的字段（货币、税表名、合同条款等） |
| Concierge | 跨模块的总 Agent（vs Module Agent） |
| ICP | Ideal Customer Profile，理想客户画像 |
| MRR | Monthly Recurring Revenue |
| ARPU | Average Revenue Per User |
| WAW | Weekly Active Workspace（北极星指标） |
