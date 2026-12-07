// weibo-echo-qx-v1.js — QX echo 脚本（我自己写的，非原仓库代码）
// 把 WeiboPure Surge 模块里 [Map Local] 那些带自定义 JSON 的接口，直接在本地回包。
// 用法：rewrite_local 里对下面这些 URL 用 script-echo-response 指到这个脚本。
// 注意：QX 里 script-echo-response 必须回一个完整响应；所以规则的匹配模式与下面
// 的表用同一套正则，保证走到这里的请求一定能命中一行，绝不空手放行。
(() => {
  const MAP = [
    // AI 智搜预载
    [/^https?:\/\/ai\.s\.weibo\.com\/api\/chat\/pm\/preload\.json/, '{"code":0,"data":{}}'],
    // 私信 AI 提问气泡
    [/^https?:\/\/m?api\.weibo\.c(?:n|om)\/2\/direct_messages\/ai_may_be_ask_(?:show|generate)/, '{"code":0,"data":{}}'],
    // 直播头像行
    [/^https?:\/\/m?api\.weibo\.c(?:n|om)\/2\/(?:!\/)?live\/media_homelist/, '{"code":100000,"data":[],"msg":"succ"}'],
    // 任务 / 签到 / 金币 / 红包类弹窗接口
    [/^https?:\/\/m?api\.weibo\.c(?:n|om)\/2\/(?:!\/task\/[\w\/]*|checkin\/(?:add|show|list|stream|popup|task|reward|info)|ug\/(?:checkin|task|gold|coin|incentive|welfare)\/[\w\/]*)/, '{"status":40000,"show":0,"show_time":0,"msg":"","data":{}}'],
    // 轻享版：开屏 / 信息流广告配置
    [/^https?:\/\/weibointl\.api\.weibo\.c(?:n|om)\/portal\.php\?(?:.*&)?a=get_coopen_ads(?:&|$)/, '{"retcode":0,"info":"","data":{"ad_list":[],"pic_ad":[],"gdt_video_ad_ios":[],"gdt_video_ad_android":{},"display_ad":0,"close_cyt":1,"ad_ios_id":null,"app_ad_ios_id":null,"reserve_ad_ios_id":"","reserve_app_ad_ios_id":"","ad_duration":604800,"ad_cd_interval":604800}}'],
    // 轻享版：搜索页信息
    [/^https?:\/\/weibointl\.api\.weibo\.c(?:n|om)\/portal\.php\?(?:.*&)?a=get_searching_info(?:&|$)/, '{"retcode":0,"info":"","data":{"expiration_time":"86400","cards":[{"tip":"搜索微博","word":""}]}}'],
    // 轻享版：热搜用户 / 树洞
    [/^https?:\/\/weibointl\.api\.weibo\.c(?:n|om)\/portal\.php\?(?:.*&)?a=(?:hot_search_users|treehole)(?:&|$)/, '{"retcode":0,"info":"","data":[],"ext":{}}'],
    // 开屏实时广告
    [/^https?:\/\/bootrealtime\.uve\.weibo\.com\/v\d+\/ad\/realtime/, '{"code":4016}']
  ];
  const url = ($request && $request.url) || "";
  for (let i = 0; i < MAP.length; i++) {
    if (MAP[i][0].test(url)) {
      return $done({ status: 200, headers: { "Content-Type": "application/json" }, body: MAP[i][1] });
    }
  }
  // 按理不会走到这里（规则已精确匹配）；万一走到，回空 JSON 也不让请求悬着。
  return $done({ status: 200, headers: { "Content-Type": "application/json" }, body: "{}" });
})();
