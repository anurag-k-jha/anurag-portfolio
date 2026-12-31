import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: "Anurag Kumar Jha | Full-Stack Developer",
  description:
    "Portfolio of Anurag Kumar Jha — Computer Science and Engineering student, full-stack web developer, and builder of practical web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
