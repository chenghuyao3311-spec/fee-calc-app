# 手续费计算 iOS App 项目

Capacitor 项目：网页版计算器（www/）打包成 iOS 原生壳，图标为小马头像。
当前 Bundle ID 是占位值 `com.xiaoma.feecalc`，正式发布前改成开发者账号下创建的 App ID。

## 路线 A：只给自己用（免费，7 天重签）
1. 把本项目推到 GitHub 仓库（公开仓库 Actions 免费）。
2. 手动运行 workflow「Build unsigned IPA (sideload)」，下载生成的 `fee-calc-unsigned.ipa`。
3. 用 SideStore / AltStore 以自己的 Apple ID 签名安装到 iPhone。
4. 免费签名 7 天过期，SideStore 可在同一 Wi-Fi 下自动续签。

## 路线 B：TestFlight / App Store（¥688/年）
1. 在 iPhone 上用 Apple Developer App 注册个人开发者账号（¥688/年，身份证+自拍验证，绑银行卡，不能用 Apple 余额）。
2. 在 App Store Connect 创建 App（Bundle ID 与项目一致），生成 App Store Connect API Key。
3. 在 Codemagic 连接仓库并填入 API Key，运行 `ios-testflight` workflow，自动打包签名并上传 TestFlight。
4. 自己先用 TestFlight 安装测试；要上架中国区 App Store 还需 App 备案（ICP），也可先上其他地区。
5. 上架审核提示：纯计算器容易被以「功能过于简单」拒绝，建议上架版增加历史记录、多合约类型、资金费率与回本价计算等功能。

## 本地命令
- 安装依赖：`npm install`
- 同步网页到 iOS 工程：`npx cap sync ios`
- 网页文件在 `www/`，改完重新 sync 即可。
