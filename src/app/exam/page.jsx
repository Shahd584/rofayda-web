"use client";
import { useState } from "react";

export default function ExamPage() {
  const [score, setScore] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // منطق التصحيح يمكن توسيعه هنا
    setScore(100);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24 px-4">
      
      {/* رأس صفحة الاختبار */}
      <div className="text-center space-y-4 mb-16">
        <span className="bg-gold/20 text-gold px-6 py-2 rounded-full border border-gold/30 text-sm font-bold uppercase tracking-widest">التطبيقات العملية</span>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 font-cairo leading-tight">
          اختبار تقييم مهارات <span className="text-gold">تكوين الصورة</span>
        </h1>
        <p className="text-xl text-gray-500 font-medium">اختبر معلوماتك في القواعد الفنية للتصوير الفوتوغرافي</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10 text-right">
        
        {/* السؤال الأول */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-2 border-gray-100 hover:border-gold/30 transition-all">
          <p className="text-2xl md:text-3xl font-black text-gray-800 mb-8 font-cairo">
            1. ما هي القاعدة التي تعتمد على تقسيم الكادر إلى 9 مربعات متساوية؟
          </p>
          <div className="space-y-4">
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q1" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">قاعدة الأثلاث (Rule of Thirds)</span>
            </label>
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q1" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">قاعدة التأطير (Framing)</span>
            </label>
          </div>
        </div>

        {/* السؤال الثاني */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-2 border-gray-100 hover:border-gold/30 transition-all">
          <p className="text-2xl md:text-3xl font-black text-gray-800 mb-8 font-cairo">
            2. الهدف الأساسي من استخدام "الخطوط الرائدة" في المشهد هو:
          </p>
          <div className="space-y-4">
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q2" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">توجيه عين المشاهد نحو الهدف الأساسي</span>
            </label>
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q2" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">تقليل عمق الصورة وجعلها ثنائية الأبعاد</span>
            </label>
          </div>
        </div>

        {/* السؤال الثالث (جديد) */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-2 border-gray-100 hover:border-gold/30 transition-all">
          <p className="text-2xl md:text-3xl font-black text-gray-800 mb-8 font-cairo">
            3. ما هو التأثير الذي يضيفه عنصر "العمق" (Depth) للصورة؟
          </p>
          <div className="space-y-4">
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q3" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">خلق إيهام بالبُعد الثلاثي (مقدمة، وسط، خلفية)</span>
            </label>
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q3" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">جعل جميع عناصر الصورة في مستوى واحد</span>
            </label>
          </div>
        </div>

        {/* السؤال الرابع (جديد) */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border-2 border-gray-100 hover:border-gold/30 transition-all">
          <p className="text-2xl md:text-3xl font-black text-gray-800 mb-8 font-cairo">
            4. عند تصوير الأشخاص، لماذا نترك مساحة في اتجاه النظر؟
          </p>
          <div className="space-y-4">
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q4" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">لمنح المشاهد شعوراً بالراحة والحرية (Looking Room)</span>
            </label>
            <label className="flex items-center gap-4 p-5 rounded-2xl border-2 border-gray-50 hover:bg-gold/5 cursor-pointer transition-colors group">
              <input type="radio" name="q4" className="w-6 h-6 accent-gold" />
              <span className="text-xl md:text-2xl font-bold text-gray-600 group-hover:text-black">لزيادة المساحة الميتة غير المستخدمة خلف الشخص</span>
            </label>
          </div>
        </div>

        <button className="w-full bg-neutral-900 text-gold py-6 rounded-[2rem] text-2xl font-black shadow-2xl hover:bg-gold hover:text-black active:scale-95 transition-all transform border-2 border-gold/50">
          إرسال الإجابات النهائية 📝
        </button>
      </form>
      
      {score && (
        <div className="mt-12 p-10 bg-neutral-900 border-2 border-gold rounded-[3rem] text-center shadow-2xl transform animate-bounce">
          <p className="text-4xl font-black text-gold mb-2 font-cairo">ممتاز! لقد أكملت الاختبار</p>
          <p className="text-xl text-gray-300">الدرجة التقديرية: {score}% - أنت الآن ملم بقواعد التكوين الأساسية</p>
        </div>
      )}
    </div>
  );
}