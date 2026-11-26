import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { pageMetadata, siteDescription, siteName, siteUrl } from "@/lib/seo";
import { QueryProvider } from "@/app/providers/QueryProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { AuthProvider } from "@/components/domain/auth/AuthProvider";
import { GoogleAnalytics } from "@/components/layout/GoogleAnalytics";
import "./globals.css";

const pretendard = localFont({
  src: "../../public/fonts/PretendardVariable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  ...pageMetadata("귀뜸 | 오늘, 당신의 선택은?", siteDescription, "/"),
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  formatDetection: { telephone: false, address: false, email: false },
  category: "community",
};

export const viewport: Viewport = { themeColor: "#f8f9fb" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body>
        <QueryProvider>
          <ToastProvider>
            <AuthProvider>{children}</AuthProvider>
          </ToastProvider>
        </QueryProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
