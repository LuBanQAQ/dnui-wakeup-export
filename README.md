# DNUI → WakeUp 课程表 CSV 导出（Tampermonkey）

## ✨ 功能特性

- ✅ 从 DNUI 课表页面 **自动读取 `scheduleList`**
- ✅ 一键导出 **WakeUp 课程表可导入 CSV**
- ✅ **严格遵循 WakeUp 导入规则**

## 🛠 使用方法

### 1️⃣ 安装 Tampermonkey

- Chrome / Edge / Firefox  
- https://www.tampermonkey.net/

---

### 2️⃣ 安装脚本

1. Tampermonkey → **新建脚本**
2. 复制本仓库中的脚本代码
3. 保存

---

### 3️⃣ 导出课表

1. 打开 DNUI 选课系统  
   `https://xk.neusoft.edu.cn/`
2. 进入 **“我的课表” 页面**
3. 页面右下角点击  
   👉 **「导出 WakeUp CSV」**
4. 下载得到：  
   `WakeUp课表-XXXX-XXXX-X.csv`

---

### 4️⃣ 导入 WakeUp

WakeUp App → 课表导入 → Excel / CSV 导入  
选择导出的 CSV 文件即可，无需再编辑。

---

## ⚠️ 注意事项

- ❗ 必须在 **“我的课表” 页面** 使用
- ❗ 请等待页面完全加载后再点击导出
- ❗ 不要手动修改导出的 CSV 列名
- ❗ 老师 / 地点 **不能为空**（脚本已自动处理）

---

## 🔐 隐私与安全

- 本脚本 **仅在本地浏览器运行**
- 不会上传、收集或发送任何用户数据
- 不依赖后端服务


