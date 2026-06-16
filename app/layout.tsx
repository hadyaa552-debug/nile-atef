import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ريفر ديستريكت النيل العاصمة الإدارية | River District Nile Developments — واتساب للاستفسار",
  description:
    "ريفر ديستريكت River District — أحدث مشاريع النيل للتطوير العقاري Nile Developments في العاصمة الإدارية الجديدة. ٤٠ فدان على بحيرة العاصمة والنهر الأخضر مباشرة. شقق وجاردن فيلا وسكاي فيلا من ١٢٥ م²، ٥٪ مقدم، تقسيط حتى ١٠ سنوات، خصم كاش حتى ٣٠٪. ريفر ديستريكت النيل — تواصل واتساب للرد الفوري.",
  keywords:
    "ريفر ديستريكت,River District,النيل للتطوير العقاري,Nile Developments,ريفر ديستريكت العاصمة,ريفر ديستريكت النيل,River District New Capital,بحيرة العاصمة,النهر الأخضر,شقق ريفر ديستريكت,فيلات ريفر ديستريكت,Nile River District",
  openGraph: {
    title: "ريفر ديستريكت — النيل | River District Nile — تواصل واتساب",
    description: "ريفر ديستريكت على بحيرة العاصمة. ٤٠ فدان، ٥٪ مقدم، خصم كاش ٣٠٪. النيل Nile Developments. تواصل واتساب الآن.",
    locale: "ar_EG", type: "website",
    images: ["https://nile-developments.com/mainsite/wp-content/uploads/2026/06/1500-x-694-158-KB.jpg"],
  },
};
export default function L({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl"><head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap" rel="stylesheet" />
      {/* ══ Google Ads Tag — ضع كودك هنا ══ */}
      {/* <script async src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXX" /> */}
      {/* <script dangerouslySetInnerHTML={{__html:`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','AW-XXXXXXX');`}} /> */}
    </head><body>{children}</body></html>
  );
}
