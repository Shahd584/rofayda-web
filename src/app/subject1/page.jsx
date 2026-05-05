export default function Subject1() {
  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      {/* رأس الصفحة - Header Section */}
      <div className="text-right border-r-8 border-gold pr-6 mb-12">
        <span className="text-gold font-bold text-xl tracking-widest uppercase">الموضوع الأول</span>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mt-2 font-cairo">
          التصوير وقواعد <span className="text-gold">التكوين</span>
        </h1>
      </div>

      {/* القسم الأول: التعريف */}
      <section className="relative bg-white p-10 md:p-16 rounded-[3rem] shadow-xl border border-gray-100 overflow-hidden">
        {/* لمسة ديكورية خلفية */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-gold/5 rounded-br-full"></div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">📖</span>
            <h2 className="text-3xl font-black text-gray-800 font-cairo">ما هو تكوين الصورة؟</h2>
          </div>
          
          <p className="text-2xl md:text-3xl text-gray-700 leading-relaxed font-medium">
            تكوين الصورة هو <span className="text-gold font-black underline decoration-gold/30 underline-offset-8">فن ترتيب العناصر البصرية</span> داخل إطار الكادر بطريقة تجعل المشهد جذاباً، منظماً، وواضح المعنى.
          </p>
          
          <div className="bg-gray-50 border-r-4 border-gold p-8 rounded-2xl mt-8">
            <p className="text-xl md:text-2xl text-gray-600 italic leading-relaxed">
              "هو ليس مجرد التقاط لما تراه العين، بل هو عملية اختيار ما يظهر في الصورة وأين يوضع بالضبط بالنسبة لبقية العناصر."
            </p>
          </div>
        </div>
      </section>

      {/* القسم الثاني: توجيه العين */}
      <section className="grid md:grid-cols-1 gap-8">
        <div className="bg-neutral-900 text-white p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden group transition-all hover:border-gold/50 border-2 border-transparent">
          {/* تأثير ضوئي خلفي */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl group-hover:bg-gold/20 transition-colors"></div>
          
          <div className="relative z-10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-5xl">👁️</span>
                <h3 className="text-3xl font-black text-gold font-cairo">توجيه عين المشاهد</h3>
              </div>
              <span className="hidden md:block text-gray-500 font-mono text-xl tracking-tighter">Visual Path</span>
            </div>

            <div className="space-y-4">
              <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed font-light">
                استخدم <span className="text-gold font-bold">الخطوط الرائدة</span> (مثل طريق أو سياج) لتبدأ من زاوية الصورة وتقود العين مباشرة إلى "البطل" أو الهدف الأساسي.
              </p>
              <p className="text-xl text-gray-400 border-t border-white/10 pt-4">
                هذا يجعل الصورة مريحة وسهلة القراءة بصرياً، ويضمن وصول رسالة المصور للمشاهد فوراً.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}