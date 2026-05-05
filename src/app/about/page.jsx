export default function AboutPage() {
  const goals = [
    "تعريف الطالب بمفهوم فن تكوين الصورة (Image Composition).",
    "شرح كيفية الاستفادة من ترتيب العناصر داخل الكادر.",
    "تطبيق القواعد الاحترافية مثل قاعدة الأثلاث والخطوط الرائدة.",
    "تمكين الطالب من خلق عمق وقصة بصرية من خلال الصور."
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-20 py-16 px-4">
      
      {/* رأس الصفحة */}
      <section className="text-center space-y-6">
        <span className="bg-gold/20 text-gold px-8 py-2 rounded-full border border-gold/30 text-sm font-bold uppercase tracking-widest">من نحن</span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 font-cairo leading-tight">
          عن منصة <span className="text-gold">رفيدة التعليمية</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-medium max-w-3xl mx-auto leading-relaxed">
          منصة متخصصة تهدف إلى تبسيط مفاهيم تكنولوجيا التعليم وفنون التصوير الفوتوغرافي للطلاب بأسلوب تفاعلي حديث.
        </p>
      </section>

      {/* الرؤية - تم نقلها هنا لتأخذ مساحة عرض كاملة وتعطي طابعاً أقوى */}
      <section className="relative group">
        <div className="bg-neutral-900 p-12 md:p-16 rounded-[3.5rem] text-right border-2 border-gold/20 shadow-2xl overflow-hidden relative">
          {/* تأثير ضوئي خلفي */}
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
          
          <h3 className="text-3xl md:text-4xl font-black text-gold mb-8 font-cairo flex items-center gap-4">
             رؤيتنا المنصية <span className="text-4xl md:text-5xl">🌟</span>
          </h3>
          <p className="text-2xl md:text-3xl text-gray-300 font-medium leading-[1.8] relative z-10">
            نسعى لأن نكون المرجع الأول لطلاب تكنولوجيا التعليم في إتقان مهارات التصوير الرقمي، وتحويل المحتوى الدراسي إلى تجربة بصرية ممتعة وملهمة تخدم العملية التعليمية.
          </p>
          
          {/* خط زخرفي ذهبي في الأسفل */}
          <div className="absolute bottom-0 right-0 w-1/3 h-2 bg-gold"></div>
        </div>
      </section>

      {/* أهداف البرنامج التعليمي */}
      <section className="bg-white p-12 rounded-[3.5rem] shadow-2xl border-2 border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        
        <h2 className="text-3xl md:text-4xl font-black text-neutral-900 mb-12 border-r-8 border-gold pr-6 font-cairo">
          أهدافنا التعليمية
        </h2>
        
        <ul className="grid md:grid-cols-2 gap-8">
          {goals.map((goal, index) => (
            <li key={index} className="flex items-center gap-6 bg-gray-50 p-8 rounded-[2.5rem] border border-transparent hover:border-gold/30 hover:bg-white hover:shadow-xl transition-all group">
              <span className="bg-neutral-900 text-gold rounded-2xl w-16 h-16 flex items-center justify-center shrink-0 text-3xl font-black shadow-lg group-hover:scale-110 group-hover:bg-gold group-hover:text-black transition-all">
                {index + 1}
              </span>
              <span className="text-xl md:text-2xl font-bold text-gray-700 leading-snug group-hover:text-black transition-colors">
                {goal}
              </span>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}