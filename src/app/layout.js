import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Anas Maaqboul - Fitness Trainer & Coach',
  description: 'Portfolio of Anas Maaqboul, a dedicated fitness trainer and coach specializing in personalized training programs and nutrition guidance to help clients achieve their health and fitness goals.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}