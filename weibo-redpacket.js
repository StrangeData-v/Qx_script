// 微博去除首页右下角悬浮红包（v1）
// 原理：首页悬浮窗由 /2/push/active 下发的 floating_windows 列表控制，
// 其中 ad_red_packet（广告红包）、red_pocket（首页红包）、
// find_red_packet（发现页红包）就是右下角那个「必得 0.2元 点击激活」的悬浮红包。
// 本脚本把这三项从列表里删掉，其它悬浮窗（消息、直播等）不受影响。
// 注意：墨鱼 WeiboAds.conf 里没有 push/active 这条，不冲突。
// 生效需要杀后台冷启动微博；如仍在，说明客户端缓存了旧配置，卸载重装后再试。
try {
  var obj = JSON.parse($response.body);
  var list = obj && obj.floating_windows;
  if (list && list.length) {
    var drop = { ad_red_packet: 1, red_pocket: 1, find_red_packet: 1 };
    obj.floating_windows = list.filter(function (w) { return !drop[w.subtype]; });
  }
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  $done({});
}
