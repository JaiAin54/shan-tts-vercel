export const metadata = {
  title: 'Shan TTS Generator',
  description: 'Web App สำหรับแปลงข้อความไทใหญ่เป็นเสียง',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  )
}