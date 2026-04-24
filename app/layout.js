import "./globals.css";

export const metadata = {
  title: "MoMA Catalogue Manager",
  description: "Enterprise-style artwork catalogue management application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
