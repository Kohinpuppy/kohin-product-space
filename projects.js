// 站点项目在这里维护。外部原型使用 HTTPS，本地原型可用 ./ 文件路径。
window.portfolioProjects = [
  {
    id: "content-platform",
    title: "内容中台",
    tag: "门店任务管理",
    summary: "总部在 PC 端配置、下发和跟踪门店任务。门店人员在 APP 端执行通用任务，完成视频拍摄、重拍和作品回传。",
    updates: [
      {
        date: "2026-12-14",
        title: "多人任务优化｜豁免详情、演示流程、渠道回传与定时下发",
        scope: "PC · APP · PRD",
        changes: [
          "区分个人豁免和全店豁免。店长本人也接到任务时，可以在同一个弹窗选择仅本人或全店豁免。任一人有效提交后，其他人待审的个人豁免自动关闭。最后一位执行人的个人豁免获批后，直接记为全店豁免。",
          "APP 通用任务、视频任务和历史转发任务在豁免审批中、批准或自动关闭后保留原任务详情，可查看原说明、素材和提交要求。审批中暂停受影响的执行操作，驳回后恢复原执行阶段。审批详情展示申请时间、原因及已有的处理记录。",
          "APP 的演示工具移至手机画框右侧。任一人完成和全员完成每次从待执行开始，可以切换账号实际提交，右侧提示门店状态和下一步。新增个人豁免已批准样例，并补齐自动关闭样例的操作提示。",
          "PC 修复旧计划没有定时下发错误记录时，任务跟踪首页打不开的问题。任务跟踪可搜索「门店陈列确认 · 个人豁免关闭样例」，查看门店完成和申请关闭留痕。",
          "视频审核按有效送审人汇总，未送审人数单独提示。渠道回传按执行人展示。同店两人回传同一链接时各显示一条，更正只更新提交人自己的记录。",
          "定时任务在实际下发时按最新组织数据确定并冻结接收名单。闭店跳过，营业门店缺有效接收人时整批保留待下发，修正后可重试。"
        ],
        checks: "APP 在右侧「多人任务演示」验证任一人完成、全员完成、店长豁免范围、个人豁免自动关闭与已批准。规则及验收见 PRD §3.3、§7.2–7.3、§8.3.2、§8.4 和 AC-TR-57～69。"
      },
      {
        date: "2026-12-11",
        title: "多人任务支持任一人完成和全员完成",
        scope: "PC · APP · PRD",
        changes: [
          "PC 可同时选择店长和美体师，按门店合并账号并去重。APP 个人提交成功后移出本人的待办。",
          "视频按执行人独立拍摄、审核、重拍、自审及回传。"
        ],
        checks: "测试关注 PRD AC-TR-57～61。"
      },
      {
        date: "2026-12-07",
        title: "PC 待办中心合并总部和直属管理待办",
        scope: "PC · PRD",
        changes: [
          "按账号和市场展示合并列表。逾期豁免同时具备两类权限时，分组展示总部督办和直属审批操作。"
        ],
        checks: "测试关注 PRD AC-TR-55～56。"
      },
      {
        date: "2026-11-25",
        title: "视频审核报表与异常处理",
        scope: "PC · PRD",
        changes: [
          "补齐视频审核报表交接、批次结论、重拍复审和全局统计，确认审核请求失败后最多自动重试两次。"
        ],
        checks: "测试关注 PRD AC-TR-47～54。"
      },
      {
        date: "2026-11-17",
        title: "技术预研 PRD v1.0 基线",
        scope: "PRD",
        changes: [
          "汇总总部任务管理、门店执行、视频配置和审核规则，将待定事项集中到第 12 节。"
        ]
      }
    ],
    materials: [
      { label: "更新记录", kind: "updates" },
      { label: "PRD", url: "./content-platform/prd.html", source: "./content-platform/prd.md", kind: "document" },
      {
        label: "PC 端原型",
        url: "./content-platform/pc.html",
        previewUrl: "./prototype-preview.html?edition=pc",
        kind: "owned-prototype",
        downloadFilename: "内容中台-PC端原型.html"
      },
      {
        label: "APP 端原型",
        url: "./content-platform/app.html",
        previewUrl: "./prototype-preview.html?edition=app",
        kind: "owned-prototype",
        downloadFilename: "内容中台-APP端原型.html"
      }
    ]
  }
];
