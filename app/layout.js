import "./globals.css";

export const metadata = {
  title: "DMForge | Focused outreach drafts",
  description:
    "Turn a clear offer, audience, and tone into a concise first-draft outreach message.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
