export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      
      {/* رأس الصفحة */}
      <div className="text-center mb-16 space-y-4">
        <span className="bg-gold/20 text-gold px-6 py-2 rounded-full border border-gold/30 text-sm font-bold uppercase tracking-widest">الدعم الفني</span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 font-cairo">
          ابقَ على <span className="text-gold">تواصل</span> معنا
        </h1>
      </div>

      <div className="grid lg:grid-cols-5 gap-0 bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border-2 border-gray-100">
        
        {/* معلومات التواصل الجانبية - الجانب الأسود */}
        <div className="lg:col-span-2 bg-neutral-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* تأثير زخرفي خلفي */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 border-4 border-gold rounded-full"></div>
            <div className="absolute bottom-20 right-10 w-20 h-20 bg-gold rounded-full"></div>
          </div>

          <div className="relative z-10 space-y-8">
            <div>
              <h2 className="text-4xl font-black mb-6 font-cairo text-gold">تواصل مباشر</h2>
              <p className="text-xl text-gray-400 leading-relaxed font-medium">
                نحن هنا للإجابة على استفساراتك حول منهج تكوين الصورة وتطبيقاته العملية.
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-gold/10 p-5 rounded-2xl border border-gold/30 group-hover:bg-gold group-hover:text-black transition-all">
                  <span className="text-3xl">📍</span>
                </div>
                <div>
                  <p className="text-sm text-gold font-bold tracking-widest uppercase">الموقع</p>
                  <p className="text-xl font-bold">جمهورية مصر العربية</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-gold/10 p-5 rounded-2xl border border-gold/30 group-hover:bg-gold group-hover:text-black transition-all">
                  <span className="text-3xl">📧</span>
                </div>
                <div>
                  <p className="text-sm text-gold font-bold tracking-widest uppercase">البريد الإلكتروني</p>
                  <p className="text-xl font-bold break-all">support@rofayda-web.edu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-10 border-t border-white/10 mt-10">
            <p className="text-gray-500 font-bold italic">استجابة سريعة خلال 24 ساعة</p>
          </div>
        </div>

        {/* استمارة التواصل - الجانب الأبيض */}
        <div className="lg:col-span-3 p-12 md:p-16 bg-white">
          <form className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-lg font-black text-neutral-800 mr-2">الاسم الكامل</label>
                <input 
                  type="text" 
                  className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-gold focus:ring-0 outline-none transition-all text-xl font-bold placeholder:text-gray-300" 
                  placeholder="أدخل اسمك الثلاثي" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-lg font-black text-neutral-800 mr-2">البريد الإلكتروني</label>
                <input 
                  type="email" 
                  className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-gold focus:ring-0 outline-none transition-all text-xl font-bold placeholder:text-gray-300" 
                  placeholder="example@mail.com" 
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-lg font-black text-neutral-800 mr-2">موضوع الرسالة</label>
              <select className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-gold outline-none transition-all text-xl font-bold appearance-none cursor-pointer">
                <option>استفسار عن محتوى الدروس</option>
                <option>مشكلة في الوصول للاختبار</option>
                <option>اقتراح لتطوير المنصة</option>
                <option>أخرى</option>
              </select>
            </div>

            <div className="space-y-3">
              <label className="text-lg font-black text-neutral-800 mr-2">رسالتك بالتفصيل</label>
              <textarea 
                rows="5" 
                className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-gold outline-none transition-all text-xl font-bold placeholder:text-gray-300 resize-none" 
                placeholder="كيف يمكننا مساعدتك اليوم؟"
              ></textarea>
            </div>

            <button className="w-full bg-neutral-900 hover:bg-gold hover:text-black text-gold font-black py-6 rounded-2xl shadow-2xl transition-all active:scale-95 text-2xl border-2 border-gold/50 group flex items-center justify-center gap-4">
              إرسال الرسالة الآن 
              <span className="group-hover:translate-x-[-10px] transition-transform">🚀</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}