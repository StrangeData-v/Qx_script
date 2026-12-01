# qx-scripts

Quantumult X（圈 X）response-rewrite 脚本合集。三个脚本都是从线上实际抓包分析后写的，圈 X 里按下面规则引用即可（规则不带 `tag=`，带 tag 在部分圈 X 版本会解析失败）。

## 1. 高德开屏广告 — amap-launch.js

拦截高德启动时的开屏图配置：把 `aocs/updatable` 返回里的图片配置清空，并把 splash 次数上限改成 0。开屏图是联网下发的 zip，不是 App 自带的图。

```ini
[rewrite_local]
^https?:\/\/.*\.amap\.com\/ws\/shield\/frogserver\/aocs\/updatable url script-response-body https://raw.githubusercontent.com/StrangeData-v/Qx_script/main/amap-launch.js
```

需要把 `faas-image.amap.com` 也加进 `[mitm]`，否则 zip 直链拦不住。如果缓存的开屏图还在，卸载重装一次高德（规则开着的状态下装）。

## 2. 大师兄影视弹窗 — dsxys-popup-block-v5.js

拦截 `app2.dsx.ac/ndsx.php/v7/logs` 的返回：置顶公告按 `msg === "置顶公告"` 识别后把 `data` 置空（已验证有效）；非 JSON 的加密返回全部返回空体（v5 的实验做法：如果拦掉后视频播不了，换回 v3）。换新 URL 是为了强制圈 X 重新拉取脚本。

注意：更新弹窗是服务端下发的，1.0.7 是 IPA 最新版，弹窗里说的 1.0.4 是服务端旧标记；如果脚本拦不住，就点「暂不更新」。

```ini
[rewrite_local]
^http:\/\/app2\.dsx\.ac\/ndsx\.php\/v7\/logs url script-response-body https://raw.githubusercontent.com/StrangeData-v/Qx_script/main/dsxys-popup-block-v5.js
```

纯 HTTP 接口，不需要 MITM。

## 3. 微博首页悬浮红包 — weibo-redpacket.js

拦截 `api.weibo.cn/2/push/active` 的返回，把 `floating_windows` 里的 `ad_red_packet`、`red_pocket`（首页）、`find_red_packet`（发现页）三项去掉，悬浮窗就不显示了。

```ini
[rewrite_local]
^https?:\/\/api\.weibo\.cn\/\d\/push\/active url script-response-body https://raw.githubusercontent.com/StrangeData-v/Qx_script/main/weibo-redpacket.js
```

需要 `api.weibo.cn` 在 `[mitm]` 里、圈 X 证书已信任，且「兼容性增强」保持关闭，否则不生效。
