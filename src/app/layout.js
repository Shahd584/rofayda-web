import "./globals.css";
import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&family=Tajawal:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen font-tajawal text-right">
        
        {/* Header */}
        <header className="bg-neutral-900 text-white shadow-2xl border-b border-gold/30 sticky top-0 z-50">
          <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📷</span>
              <h1 className="text-2xl font-cairo font-black tracking-tight text-gold">تكوين الصورة</h1>
            </div>

            <ul className="flex gap-8 items-center font-bold text-lg">
              <li>
                <Link href="/" className="hover:text-gold transition-colors underline-offset-8 hover:underline">الرئيسية</Link>
              </li>
              <li>
                {/* تم تعديل النص هنا بناءً على طلبك */}
                <Link href="/exam" className="hover:text-gold transition-colors underline-offset-8 hover:underline">الاختبار</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors underline-offset-8 hover:underline">عن المنصة</Link>
              </li>
              <li>
                <Link href="/contact" className="bg-gold text-black px-5 py-2 rounded-full hover:bg-yellow-600 transition-all shadow-lg shadow-gold/20">تواصل معنا</Link>
              </li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow container mx-auto py-10 px-6">
          {children}
        </main>

        {/* زر الرئيسية الثابت - يظهر في كل الصفحات */}
        <div className="fixed bottom-8 right-8 z-50">
          <Link 
            href="/" 
            className="bg-neutral-900 text-gold border-2 border-gold/50 px-8 py-3 rounded-2xl shadow-2xl hover:bg-gold hover:text-black transition-all font-bold flex items-center gap-3 pointer-events-auto"
          >
            <span className="text-xl">🏠</span> الرئيسية
          </Link>
        </div>

        <footer className="bg-neutral-900 text-white py-10 border-t border-gold/30 mt-auto text-center">
          <p className="text-xl font-bold text-gold">إعداد / رفيدة عادل جمعة</p>
          <p className="text-gray-400">تحت إشراف / د. أمل حسان ، د. محمد عادل</p>
        </footer>
      </body>
    </html>
  );
}