console.log("hello world")
const sliderTrack = document.getElementById('sliderTrack');

function moveRight() {
  // 1. تفعيل تأثير الحركة والانتقال لليمين
  sliderTrack.style.transition = "transform 0.5s ease-in-out";
  
  // 2. تحريك الشريط بمقدار شاشة كاملة لليمين (العرض بالكامل)
  sliderTrack.style.transform = "translateX(-100%)";

  // 3. ننتظر حتى تنتهي الحركة (بعد 500 مللي ثانية) ثم نرتب العناصر في الخلفية
  setTimeout(() => {
    // جلب أول صورة (التي تحركت واختفت)
    const firstSlide = sliderTrack.querySelector('.slide');
    
    // إلغاء تأثير الحركة مؤقتاً لإعادة الشريط لمكانه بدون أن يلاحظ المستخدم
    sliderTrack.style.transition = "none";
    sliderTrack.style.transform = "translateX(0)";
    
    // نقل الصورة الأولى لتصبح الأخيرة في الطابور
    sliderTrack.appendChild(firstSlide);
  }, 500); // 500 مللي ثانية تطابق وقت الـ CSS تماماً
}

// تشغيل السلايدر تلقائياً كل 3 ثوانٍ
setInterval(moveRight, 5000);