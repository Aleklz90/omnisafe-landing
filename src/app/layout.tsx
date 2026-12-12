import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniSafe Security Group — цифрова приватність, яку ви контролюєте",
  description:
    "OmniSafe Security Group налаштовує захищене середовище, мережу та звички для людей і команд.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelSquare.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
