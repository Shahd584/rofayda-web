import Link from 'next/link';

export default function Subject3() {
  const rules = [ 
    { id: "01", title: "قاعدة الأثلاث", icon: "🔳", desc: "تقسيم الكادر إلى 9 مربعات متساوية لوضع العنصر في نقاط القوة." },
    { id: "02", title: "الخطوط الرائدة", icon: "🛤️", desc: "استخدام الخطوط الطبيعية لتوجيه عين المشاهد نحو هدف الصورة." },
    { id: "03", title: "التأطير", icon: "🖼️", desc: "استخدام عناصر من البيئة المحيطة لعمل إطار حول الموضوع الأساسي." },
    { id: "04", title: "العمق", icon: "🌊", desc: "توزيع العناصر في المقدمة والوسط والخلفية لإعطاء بعد ثلاثي للصورة." },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-24 px-4 relative text-right">
      
      {/* عنوان الصفحة */}
      <div className="border-r-8 border-gold pr-6 mb-16 mt-10">
        <span className="text-gold font-bold text-2xl tracking-widest uppercase">الموضوع الثالث</span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mt-2 font-cairo leading-tight">أنواع قواعد التكوين</h1>
      </div>

      {/* عرض القواعد في كروت ضخمة */}
      <div className="grid gap-10 md:grid-cols-2">
        {rules.map((rule) => (
          <div key={rule.id} className="group bg-white p-12 rounded-[3rem] shadow-2xl border-2 border-gray-100 transition-all hover:border-gold/50 active:scale-95">
             <span className="text-6xl mb-6 block">{rule.icon}</span>
             <h3 className="text-3xl font-black text-gray-800 font-cairo">{rule.title}</h3>
             <p className="text-xl mt-4 text-gray-600 font-medium leading-relaxed">{rule.desc}</p>
          </div>
        ))}
      </div>

      {/* زر الاختبار الثابت - يظهر في هذه الصفحة فقط في جهة اليسار */}
      <div className="fixed bottom-8 left-8 z-50">
        <Link 
          href="/exam" 
          className="bg-gold text-black px-12 py-5 rounded-2xl shadow-2xl hover:bg-yellow-600 hover:scale-110 active:bg-amber-700 transition-all font-black flex items-center gap-3 border-2 border-black/10 text-2xl shadow-gold/40"
        >
          الاختبار <span className="text-3xl">📝</span>
        </Link>
      </div>

    </div>
  );
}