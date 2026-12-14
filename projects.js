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
        title: "多人任务豁免、渠道回传与定时下发",
        scope: "PC · APP · PRD",
        changes: [
          "区分个人豁免和全店豁免。任一人有效提交后，待审的个人豁免自动关闭。最后一位执行人的个人豁免获批后，直接记为全店豁免。",
          "视频审核按有效送审人汇总，渠道回传按执行人分别留痕。同店不同执行人回传同一链接时，各保留一条记录。",
          "定时任务在实际下发时按组织数据确认并冻结收件名单。营业门店缺少有效接收人时，整批保留待下发。"
        ],
        checks: "测试关注 PRD §3.3、§7.2–7.3、§8.3.2、§8.4，以及 AC-TR-62～69。"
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
        kind: "owned-prototype",
        downloadFilename: "内容中台-PC端原型.html"
      },
      {
        label: "APP 端原型",
        url: "./content-platform/app.html",
        kind: "owned-prototype",
        downloadFilename: "内容中台-APP端原型.html"
      }
    ]
  }
];
