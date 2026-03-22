import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <Link href="/">Home</Link>
      <body>{children}</body>
    </html>
  );
}
