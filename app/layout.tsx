import type { Metadata } from 'next'
import { Inter, Poppins, Roboto_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const robotoMono = Roboto_Mono({ 
  subsets: ['latin'],
  variable: '--font-roboto-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Kanchi Sai Venkata Chaitanya | Data Engineer | Python Developer | Azure Specialist',
  description: 'Passionate data engineer skilled in building scalable data pipelines, optimizing ETL workflows, and developing data solutions on Azure Cloud. Experienced in Databricks, PySpark, and FastAPI.',
  keywords: 'Data Engineer, Python Developer, Azure Specialist, Databricks, PySpark, FastAPI, ETL, Data Pipelines, Azure Data Factory, Synapse Analytics',
  authors: [{ name: 'Kanchi Sai Venkata Chaitanya' }],
  openGraph: {
    title: 'Kanchi Sai Venkata Chaitanya | Data Engineer & Python Developer',
    description: 'Transforming Data into Scalable Insights | Building cloud-native data pipelines and intelligent systems',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kanchi Sai Venkata Chaitanya | Data Engineer & Python Developer',
    description: 'Transforming Data into Scalable Insights',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} ${robotoMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
