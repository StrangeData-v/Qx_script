// jd-echo-qx-v1.js — QX echo 脚本（我自己写的，非原仓库代码）
// 把 JDPure Surge 模块里 [Map Local] 那些带自定义 JSON 的接口，直接在本地回包。
// 用法：rewrite_local 里对下面这些 URL 用 script-echo-response 指到这个脚本。
// 注意：QX 里 script-echo-response 必须回一个完整响应；所以规则的匹配模式与下面
// 的表用同一套正则，保证走到这里的请求一定能命中一行，绝不空手放行。
(() => {
  const MAP = [
    // 商品曝光 / 广告点击上报
    [/^https?:\/\/sh\.jd\.com\/j\//, '{"code":"0","state":"1"}'],
    [/^https?:\/\/ccc-x\.jd\.com\/dsp\//, '{"state":"1"}'],
    // 各类日志 / 监控 / 行为上报
    [/^https?:\/\/(?:mars\.jd\.com\/log\/|uranus\.jd\.com\/log\/|saturn\.jd\.com\/log\/|perf(?:-lite)?\.m\.jd\.com\/app_monitor\/|ex\.m\.jd\.com\/exception_monitor\/|cactus\.jd\.com\/behavior_report|h5speed\.m\.jd\.com\/(?:v\d+|event)\/|cltm\.jd\.com\/event\/|anti-sdk-report\.m\.jd\.com\/|dsap\.jd\.com\/api\/v\d+\/websdk\/report|mllog\.jd\.com\/|policy\.jd\.com\/m\/log\/|sgm-w\.jd\.com\/h5|talos-transfer\.jd\.com\/upload)/, '{"code":0,"c":"0","errCode":"0"}'],
    // 客户端追踪
    [/^https?:\/\/(?:(?:beta-)?api\.m\.jd\.com|api-ai\.jd\.com)\/client\.action\?(?:.*&)?functionId=cfc_traces(?:&|$)/, '{"result":"请求成功","resultCode":"1"}'],
    // 弹窗 / 引导 / 挂件类接口
    [/^https?:\/\/(?:(?:beta-)?api\.m\.jd\.com|api-ai\.jd\.com)\/client\.action\?(?:.*&)?functionId=(?:queryPagePopWindow|babelGetGuideTips|getWidgetV\d+|stationPullService|pendant|videoRedPacket|hourOrder_entrance_bubble|discoverCorner\w*|bottomNavigationCorner\w*)(?:&|$)/, '{"code":"0","subCode":"0","isShow":"0","msg":"success","result":{},"success":true}'],
    // 角标轮播
    [/^https?:\/\/(?:(?:beta-)?api\.m\.jd\.com|api-ai\.jd\.com)\/client\.action\?(?:.*&)?functionId=cornerCarousel(?:&|$)/, '{"code":"0","bizCode":"0","message":"success","data":{"cornerInfoList":[]}}'],
    // 气泡信息
    [/^https?:\/\/(?:(?:beta-)?api\.m\.jd\.com|api-ai\.jd\.com)\/client\.action\?(?:.*&)?functionId=getBubbleInfo(?:&|$)/, '{"code":"0","result":[]}'],
    // 搜索框热词
    [/^https?:\/\/(?:(?:beta-)?api\.m\.jd\.com|api-ai\.jd\.com)\/client\.action\?(?:.*&)?functionId=searchBoxWord(?:&|$)/, '{"code":"0","data":[],"list":[]}'],
    // 秒送搜索推荐榜
    [/^https?:\/\/color\.jddj\.com\/client\.action\?(?:.*&)?functionId=search_recommendRanking(?:&|$)/, '{"code":"0","result":[]}']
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
