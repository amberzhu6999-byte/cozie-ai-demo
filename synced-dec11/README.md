# 2026-12-14 网站内容同步

来源：https://aachenyj-max.github.io/cozie-ai-dec11/#device
来源提交：03ffc81c83782063ac0ab42221fab8a37bc5c720
目标：https://amberzhu6999-byte.github.io/cozie-ai-demo/#device

来源仓库只发布了生成后的 HTML，未包含完整的构建源码。本目录将其内嵌样式和脚本拆分保存，保留执行顺序、作用域和已内嵌的图片。根目录的 cozie-view.template、device-view.template 和 build-offline.mjs 为当前维护入口。

- cozie.css：Cozie 页面样式。
- cozie-00.js：Cozie 页面交互、Air1 欢迎、配对和教学流程；assetUrls 由构建脚本从真实资源生成。
- device-00.js：设备适配器与设备样式。
- device-01.js 至 device-70.js：依照来源网站顺序执行的设备交互及导航。
- asset-manifest.json：内嵌资源路径和 MIME 信息。
- entry.template：统一 HTML 的启动模板。
- report-bridge.js：报告演示入口。

修改上述文件后运行 node build-offline.mjs。首次同步的构建产物与来源 index.html 的 SHA-256 均为 553784cf86967bef13c038711e389f99f7ef255f90ffc2ae7fbc9035f8f52f4e。

仓库中保留的其他旧版 JS、CSS 供后续整理与历史对照；当前统一入口以本目录拆出的源码为准。

用户已选择来源网站的 Air1 新流程。本地尚未发布的 before-pumping.js、before-pumping.css 和插画不进入本次发布，备份位于项目外的 同步备份/cozie-20261214/本地吸奶前教学旧版.tar.gz。
