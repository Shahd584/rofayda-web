export default function Subject2() {
  const points = [
    {
      title: "خلق عمق وقصة للمشهد",
      icon: "🌊",
      desc: "وضع عنصر في مقدمة الصورة (Foreground) يعطي إحساساً للمشاهد بأنه 'داخل' المشهد وليس مجرد مراقب، مما يضيف بعداً ثالثاً للصورة المسطحة."
    },
    {
      title: "إبراز البطل (Framing)",
      icon: "🖼️",
      desc: "استخدام إطار طبيعي (مثل نافذة، باب، أو غصن شجرة) يعزل المشتتات ويحصر رؤية المشاهد مباشرة نحو الهدف الأساسي أو 'بطل' الصورة."
    },
    {
      title: "قاعدة مساحة النظر (Looking Glass)",
      icon: "👤",
      desc: "عند تصوير الأشخاص، يجب ترك مساحة فارغة في الجهة التي ينظر إليها الشخص؛ هذا يمنح المشاهد شعوراً بالراحة النفسية والحرية ويمنع الشعور بالاختناق داخل الكادر."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      {/* رأس الصفحة - Header Section */}
      <div className="text-right border-r-8 border-gold pr-6 mb-12">
        <span className="text-gold font-bold text-xl tracking-widest uppercase">الموضوع الثاني</span>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mt-2 font-cairo">
          فوائد <span className="text-gold">تكوين الصورة</span>
        </h1>
        <p className="text-2xl text-gray-500 mt-4 font-medium">كيف يحول التكوين الجيد لقطتك من عادية إلى احترافية؟</p>
      </div>

      {/* مقدمة القسم */}
      <section className="bg-neutral-900 text-white p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -mr-32 -mt-32"></div>
        <p className="relative z-10 text-2xl md:text-3xl leading-relaxed font-light">
          التكوين ليس مجرد ترتيب، بل هو <span className="text-gold font-bold">لغة بصرية</span> نستخدمها لإيصال مشاعر معينة أو تسليط الضوء على تفاصيل قد يغفل عنها المشاهد العادي.
        </p>
      </section>

      {/* الكروت التعليمية - Content Cards */}
      <div className="grid gap-8">
        {points.map((point, index) => (
          <div 
            key={index}
            className="group bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 transition-all hover:border-gold/30 hover:-translate-y-2"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              {/* أيقونة جانبية */}
              <div className="bg-gray-50 w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-inner group-hover:bg-gold/10 transition-colors">
                {point.icon}
              </div>

              <div className="flex-1 space-y-4">
                <h2 className="text-3xl font-black text-gray-800 font-cairo group-hover:text-gold transition-colors">
                  {point.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                  {point.desc}
                </p>
              </div>

              {/* رقم الترتيب خلفي */}
              <span className="hidden md:block text-8xl font-black text-gray-50 opacity-10 select-none font-cairo">
                0{index + 1}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* نصيحة ختامية */}
      <div className="bg-gold/10 p-8 rounded-3xl border-2 border-dashed border-gold/30 text-center">
        <p className="text-xl md:text-2xl font-bold text-gray-800">
          💡 تذكر دائماً: التكوين هو الفرق بين "التقاط صورة" و "صناعة صورة".
        </p>
      </div>
    </div>
  );
}