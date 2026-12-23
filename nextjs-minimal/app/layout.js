import "./globals.css";

export const metadata = {
  title: "Notes on moonvers",
  description: "A small Next.js app with a managed database. An example project for moonvers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
