# 宝宝记录 Baby Record

A bilingual (Chinese + English) Android baby-care tracker built with Kotlin and Jetpack Compose.

基于 Kotlin 和 Jetpack Compose 的中英双语宝宝护理记录应用。

## Features / 功能

### Baby profile / 宝宝资料
- Baby name, date of birth and sex / 昵称、出生日期、性别
- Birth length and weight / 出生身长、出生体重
- Editable latest length and weight / 可随时更新当前身长、体重
- Automatic age display in days and approximate months / 自动显示出生天数和约几个月

### Feeding / 喂养
- Direct breastfeeding with duration / 亲喂母乳，记录时长
- Expressed breast milk with amount in mL / 瓶喂母乳，记录毫升数
- Formula with amount in mL / 配方奶，记录毫升数
- Timestamp and notes for every record / 每次记录自动保存时间和备注
- Age-stage feeding information in Chinese and English / 根据月龄显示中英双语喂养提示

### Diaper / 尿布
- Pee, poop, both, and diaper change / 记录尿液、便便、大小便和更换尿布
- Timestamp and notes / 自动记录时间并可填写备注

### Bath / 洗澡
- One-tap bath record with timestamp / 一键记录洗澡时间
- Optional notes / 可添加备注

### Daily dashboard and calendar / 每日统计与月历
- The home dashboard shows today's feeding count, bottle-fed milk total, diaper-entry count, and bath count. / 主页显示当天喂养次数、瓶喂总奶量、尿布记录次数和洗澡次数。
- Counts update immediately whenever a feeding, diaper, or bath record is saved. / 每次保存吃、拉、洗澡记录后，统计立即更新。
- The calendar allows browsing each month and selecting a date to see that day's totals and record details. / 月历可切换月份、选择日期，查看当天统计和具体记录。
- Every day is calculated from 00:00 to 23:59 using the phone's local time zone. The dashboard rolls over at local midnight; previous records remain in the calendar. / 每天按手机本地时区从 00:00 到 23:59 统计；午夜后主页自动切换到新一天，历史数据保留在月历。
- Milk volume sums only expressed breast milk and formula records entered in mL. Direct breastfeeding is included in feeding count but not converted to an estimated volume. / 奶量只累计以 mL 记录的瓶喂母乳和配方奶；亲喂母乳计入喂养次数，不估算奶量。

### Age stages / 月龄阶段
- The age label and feeding guidance are split into Week 1, Week 2, Week 3, Week 4, 1–2 months, 2–3 months, 3–4 months, 4–5 months, 5–6 months and later stages. / 日龄显示和喂养提示细分为第 1、2、3、4 周，以及 1–2、2–3、3–4、4–5、5–6 个月等阶段。

## Data storage / 数据保存

Baby profile and care records are saved locally on the Android device using app-private preferences.
宝宝资料和护理记录保存在手机本地应用数据中。

- Records remain after closing and reopening the app. / 关闭并重新打开应用后，记录仍会保留。
- No account or cloud sync is configured. / 当前版本不需要账号，也没有云端同步。
- Clearing app data or uninstalling the app may delete local records. / 清除应用数据或卸载应用可能导致本地记录丢失。

## Feeding information notice / 喂养提示说明

The age-stage text is general information, not a medical prescription. Feeding needs differ by baby, weight, growth and feeding cues. Direct breastfeeding volume should not be guessed from duration. Follow your pediatrician's advice.
月龄提示仅供一般信息参考，不是医疗处方。宝宝的喂养需求受体重、成长情况和饥饱信号影响；亲喂时长不能准确换算为奶量。请以儿科医生建议为准。


The feeding card displays approximate formula bottle-feeding volumes by age as educational reference points, including approximately 30–60 mL per feed in the first week and a gradual increase during the first months. These are not targets and are not a prescription for an individual baby. Direct breastfeeding should not be converted into a guessed mL amount. Follow the baby's hunger/fullness cues, growth and pediatric advice.

喂养页面会根据宝宝日龄/月龄显示配方奶瓶喂的粗略参考量，例如出生第一周约 30–60 mL/次，随后随月龄逐步增加。这些数值不是必须完成的目标，也不是针对某个宝宝的处方。亲喂母乳不应按时长猜算毫升数。请结合宝宝饥饱信号、体重增长和儿科医生建议调整。

Reference sources / 参考来源:
- CDC: https://www.cdc.gov/infant-toddler-nutrition/formula-feeding/how-much-and-how-often.html
- American Academy of Pediatrics: https://www.healthychildren.org/English/ages-stages/baby/formula-feeding/Pages/amount-and-schedule-of-formula-feedings.aspx

## Build APK with GitHub Actions / 自动构建 APK

Every push to any branch, every pull request, and manual workflow dispatch starts the Android APK build.
每次推送到任意分支、创建拉取请求或手动运行工作流，都会触发 APK 构建。

1. Open the repository's **Actions** tab.
2. Select **Build Android APK** and open the newest successful run.
3. Download the artifact named **BabyRecord-APK-{run number}**.
4. Extract the ZIP file and install `BabyRecord-debug.apk` on an Android device.

Repository: https://github.com/wangyangyuan18-design/BABY-RECORD

## Web app / 网页版（PWA）

The repository now contains an installable bilingual web app in `web/`. It supports feeding, diaper, bath, daily totals, month calendar, baby profile, local browser storage, and a family sharing flow backed by Firebase Authentication + Cloud Firestore.

仓库现已增加中英双语 PWA 网页版，支持喂养、尿布、洗澡、每日统计、月历、宝宝资料、本机保存，以及基于 Firebase 的家庭共享/云同步流程。

### Publish the web app / 发布网页

1. Open **Settings → Pages** in this GitHub repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** and save.
3. The `Deploy Baby Record Web App` workflow will publish the site after the next push. The expected URL is:
   `https://wangyangyuan18-design.github.io/BABY-RECORD/`
4. Open the URL in Safari on the iPhone. Tap **Share → Add to Home Screen**.

首次需要在 GitHub 仓库设置中手动启用 Pages：**Settings → Pages → Build and deployment → Source: GitHub Actions**。启用后，工作流会自动发布网页。

### Enable family cloud sync / 开启家庭云同步

Until Firebase is configured, the PWA works in local-only mode: records stay in the browser on the current device and are not shared with another phone.

Firebase 尚未配置前，网页可以单机记录，但数据只保存在当前浏览器，爸爸和妈妈两台手机之间还不会同步。

1. Create a project in [Firebase Console](https://console.firebase.google.com/), then register a **Web app**.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. Create a **Cloud Firestore** database.
4. Publish the security rules from the repository's `firestore.rules` file.
5. Copy the Firebase Web app configuration values into `web/firebase-config.js` and commit the change. The Firebase web config is public project-identification data; **never** place service-account private keys or Admin SDK credentials in the web app.
6. Open the PWA on the first parent's phone, create an account, and create the family space. Generate a 48-hour invitation code from **☁**. The other parent signs in on their own account and joins with that code.

两位家长分别注册自己的邮箱账号。第一位家长创建家庭空间并生成邀请码；第二位家长登录后输入邀请码加入。宝宝资料和每条记录都会保存在同一个家庭空间中。

The family reporting time zone defaults to `Asia/Shanghai`; either parent can change it in the baby profile. Both devices use this shared time zone for daily totals, regardless of the phone's own time zone.

家庭统计时区默认是 `Asia/Shanghai)，可在宝宝资料中调整。即使爸爸、妈妈手机所在国家不同，每日统计也按同一个家庭时区计算。

### Important / 注意

- The existing native Android APK still stores its data locally. To use shared data immediately, open this same PWA on **both** Android and iPhone. Native Android-to-cloud sync is a separate follow-up change.
- Existing Android local records are not automatically merged into the PWA. When the first parent creates the family space from a browser that already has local PWA records, those browser records are imported.
- Do not use the PWA with sensitive medical information beyond the intended baby-care log. Review Firebase access rules and privacy settings before sharing the app publicly.
