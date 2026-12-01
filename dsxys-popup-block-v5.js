// 大师兄影视 1.0.7 开屏弹窗屏蔽脚本 v5
// 拦截 app2.dsx.ac /v7/logs 的返回
//  1) 置顶公告(必读通告) -> data 置空, 不再弹 (已验证有效)
//  2) 所有加密返回 -> 返回空, 拦截"发现新版本"
//     (v3 已排除两个小加密返回, 版本信息只可能在约 3700 字节的大配置返回里,
//      或缓存在 app 本地; 这次把大配置也拦了做实验)
//     注意: 大配置里可能有播放源, 若拦掉后视频播不了, 立即回退到 v3
// 其他返回(分类/首页/通告 JSON)原样放行
// QX 规则:
//   ^http:\/\/app2\.dsx\.ac\/ndsx\.php\/v7\/logs url script-response-body https://cloud.sycain.xyz/dsxys-popup-block-v5.js
// 注意: app2.dsx.ac 是 http 明文, 不需要 MITM、不需要证书信任

var body = $response.body || "";

// 1) 置顶公告: 明文 JSON, msg 为"置顶公告"
//    注意原始报文里中文是 \u 转义的, 直接搜中文匹配不到, 必须 JSON.parse 后判断
var isNotice = false;
try {
  var obj = JSON.parse(body);
  if (obj && obj.msg === "置顶公告") isNotice = true;
} catch (e) {
  if (body.indexOf("\\u7f6e\\u9876\\u516c\\u544a") !== -1) isNotice = true;
}
if (isNotice) {
  $done({ body: JSON.stringify({ code: 1, msg: "置顶公告", data: null }) });
} else if (body.charAt(0) !== "{") {
  // 2) 所有加密返回(非 JSON)都拦掉
  $done({ body: "" });
} else {
  $done({});
}
