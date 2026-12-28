const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// إعدادات الحماية
app.use(helmet());

app.use(express.json({ limit: "10kb" }));

// تقديم ملفات الموقع
app.use(express.static(path.join(__dirname, "public")));

// الصفحة الرئيسية
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "index.html")
    );
});

// فحص حالة الخادم
app.get("/api/status", (req, res) => {
    res.json({
        status: "online",
        name: "MASTER PLEASE",
        message: "Server is running successfully"
    });
});

// التعامل مع الصفحات غير الموجودة
app.use((req, res) => {
    res.status(404).json({
        error: "Page not found"
    });
});

// تشغيل الخادم
app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `MASTER PLEASE running on port ${PORT}`
    );
});
