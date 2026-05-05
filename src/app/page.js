import Link from 'next/link';

export default function HomePage() {
  const objectives = [
    { 
      
      topic: "الموضوع الأول", 
      text: "تعريف تكوين الصورة", 
      link: "/subject1",
      icon: "",
    },
    { 
      
      topic: "الموضوع الثاني", 
      text: "شرح كيفية الاستفادة من تكوين الصورة", 
      link: "/subject2",
      icon: "",
    },
    { 
      
      topic: "الموضوع الثالث", 
      text: "معرفة أنواع قواعد تكوين الصورة", 
      link: "/subject3",
      icon: "",
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="hero-gradient text-white min-h-[80vh] flex flex-col justify-center items-center relative overflow-hidden px-4 rounded-b-[3rem] shadow-2xl">
        <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-center"></div>
        <div className="z-10 text-center space-y-6">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight font-cairo">تكوين <span className="text-gold">الصورة</span></h1>
          <p className="text-2xl md:text-3xl font-light text-gray-400">Image Composition</p>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-300 font-medium leading-relaxed">
            فن ترتيب العناصر البصرية داخل إطار الكادر بطريقة تجعل المشهد جذاباً ومنظماً.
          </p>
          <Link href="/subject1" className="inline-block bg-gold hover:bg-yellow-600 text-black font-black px-12 py-5 rounded-full transition-all transform hover:scale-110 shadow-2xl shadow-gold/40 text-xl">
            ابدأ رحلة التعلم الآن ↓
          </Link>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold font-bold text-2xl tracking-[0.2em] uppercase">الهدف المحتوى</span>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-4 leading-tight">
            بعد دراسة البرنامج<br/>يجب أن يكون الطالب قادراً على:
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {objectives.map((obj, i) => (
            <Link 
              href={obj.link} 
              key={i} 
              className="group relative bg-white p-12 rounded-[2.5rem] shadow-xl border-2 border-gray-100 flex flex-col items-center text-center transition-all duration-150 transform hover:-translate-y-4 active:scale-95 touch-manipulation overflow-hidden"
            >
              {/* طبقة اللون الغامق عند الضغط - تظهر فقط في حالة الـ active */}
              <div className="absolute inset-0 bg-neutral-900 opacity-0 group-active:opacity-100 transition-opacity duration-75 z-0"></div>

              {/* رقم الموضوع (Badge) */}
              <div className="absolute top-6 right-6 bg-gray-100 text-gray-900 text-xs font-bold px-3 py-1 rounded-full group-active:bg-gold group-active:text-black z-10 transition-colors">
                {obj.topic}
              </div>

              {/* المحتوى الداخلي - تم رفعه ليكون فوق طبقة اللون */}
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-7xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {obj.icon}
                </span>

                <span className="text-gold font-bold text-lg mb-2 group-active:text-gold transition-colors">
                  {obj.topic}
                </span>

                <p className="text-2xl md:text-3xl font-black text-gray-800 group-active:text-white leading-snug transition-colors">
                  {obj.text}
                </p>

                <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity text-gold group-active:text-white font-bold text-lg flex items-center gap-2">
                  دخول المحتوى <span>←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}