import "./globals.css";

export const metadata = {
  title: "Git Demo Counter",
  description: "A simple Next.js and .NET app for learning Git workflows",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}