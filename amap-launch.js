// 高德地图去除「高德2026」启动图
// 原理：这张启动图不是 App 自带的，是服务端下发的动态资源。
// aocs 配置里的 LaunchDynamicResource.imageConfig 指向
// https://faas-image.amap.com/shaolin/images/1625_start_pic/static_pic_v5_iOS1.zip
// App 下载后缓存，下次冷启动时显示。本脚本把 imageConfig 清空并关闭 splashview，
// 让 App 认为没有启动图可显示；同时把开屏广告频次归零。
// 配合一条 reject 规则拦住该 zip 的下载（见 QX 配置），效果最好。
// 注意：iOS 系统级的默认启动画面（包内 LaunchScreen）去不掉，只能去掉这张 2026 活动图。
try {
  var obj = JSON.parse($response.body);
  var data = obj && obj.data;
  if (data) {
    if (data.LaunchDynamicResource && data.LaunchDynamicResource.value) {
      try {
        var v = JSON.parse(data.LaunchDynamicResource.value);
        v.imageConfig = [];
        data.LaunchDynamicResource.value = JSON.stringify(v);
      } catch (e) {}
    }
    if (data.splashview_config && data.splashview_config.value) {
      data.splashview_config.value = JSON.stringify({ enable: 0 });
    }
    if (data.SplashScreenControl && data.SplashScreenControl.value) {
      try {
        var s = JSON.parse(data.SplashScreenControl.value);
        s.MaxTimesPerDay = 0;
        data.SplashScreenControl.value = JSON.stringify(s);
      } catch (e) {}
    }
  }
  $done({ body: JSON.stringify(obj) });
} catch (e) {
  $done({});
}
