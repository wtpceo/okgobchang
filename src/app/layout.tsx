import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "오케이곱창 - 안산야채곱창 맛집 | 월피동곱창 전문점",
  description: "맛! 가격! 서비스까지 모두 OK~ 국내산 100% 곱창·순대만 사용하는 안산야채곱창, 월피동곱창, 상록구순대곱창 전문점. 당일 공수 원칙으로 신선도 유지. 가맹문의 환영합니다.",
  keywords: "오케이곱창, 안산야채곱창, 월피동곱창, 상록구순대곱창, 안산곱창, 곱창전문점, 곱창가맹, 앗싸곱창, 안산맛집, 월피동맛집",
  openGraph: {
    title: "오케이곱창 - 안산야채곱창 맛집 | 월피동곱창 전문점",
    description: "맛! 가격! 서비스까지 모두 OK~ 국내산 100% 곱창·순대만 사용하는 안산야채곱창, 월피동곱창, 상록구순대곱창 전문점",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
