# 手续费计算 App 安装指南（免费自签）

原理：用你自己的免费 Apple ID 给安装包签名装到手机上，苹果规定每 7 天要续签一次（点一下即可，不丢数据）。全程免费，不用越狱。建议用一个不常用的 Apple ID 小号来签（签名工具会在本机保存登录状态）。

## 第一次安装（需要 Windows 电脑，约 10 分钟）

1. 电脑上安装苹果官方的「Apple 设备」App（Microsoft Store 搜 Apple Devices，苹果官方出品）或官网版 iTunes。微软商店版 iTunes 不行，要用苹果官方的。
2. 电脑下载 iLoader：github.com/nab138/iloader 的 Releases 页，展开 Show all assets，下载 iloader-windows-x64.exe。
3. iPhone 用数据线连电脑，解锁并点「信任」。
4. 打开 iLoader，登录你的 Apple ID（小号），点安装 SideStore（稳定版），它会自动装好并写入配对文件。
5. iPhone 上：设置 → 通用 → VPN 与设备管理 → 点你的 Apple ID → 信任。
6. 设置 → 隐私与安全性 → 开发者模式 → 打开，按提示重启，重启后点「打开」输锁屏密码。
7. App Store 下载 LocalDevVPN（免费）。中国区如果搜不到，需要用其他地区 Apple ID 下载；装好后打开点 Connect，允许 VPN 配置。
8. 打开 SideStore 登录同一个 Apple ID。国内网络若报 -1001 / -1005 / 503 / -1：进 Settings → ADVANCED SETTINGS → User Customizations，关掉 On-Device Anisette 并重启 SideStore；再到 Settings → Anisette Servers 选 jkcoxson（mac-ani.jkcoxson.com）。
9. 在 My Apps 里先点 SideStore 旁边的 7 DAYS 续签一次，成功即设置完成。

## 安装手续费计算 App

1. 把我发你的 fee-calc-unsigned.ipa 存到 iPhone 的「文件」里。
2. 打开 LocalDevVPN 点 Connect，连上 Wi-Fi。
3. 打开 SideStore → My Apps → 右上角 + → 选刚存的 IPA → 安装。
4. 桌面出现「手续费计算」图标，点开即用。

## 每 7 天续签

打开 LocalDevVPN 点 Connect → SideStore → My Apps → 点 App 旁边的天数。免费账号最多同时签 3 个 App（SideStore 本身占 1 个）。

## 备选：Sideloadly（步骤最少，每次续签要接电脑）

电脑装 Sideloadly + 官网 iTunes，数据线连手机，把 IPA 拖进去输 Apple ID 点 Start 即可；续签时再接电脑装一次，或开自动续签让电脑后台完成。
