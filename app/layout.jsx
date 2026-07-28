import "./globals.css";

export const metadata = {
  title: "人格测试 Web App",
  description: "从 Android APK 恢复的网页版人格测试应用"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
