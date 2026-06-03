// 1. تحديد العناصر من الـ HTML (تأكد إن الـ IDs دي مطابقة لملف الـ HTML عندك)
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('capture-btn');
const translatedTextDiv = document.getElementById('translated-text');

// 2. دالة تشغيل الكاميرا (تستخدم الطريقة الحديثة والمضمونة)
async function startCamera() {
    try {
        // طلب إذن فتح الكاميرا (فيديو فقط بدون صوت)
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } // 'environment' لفتح الكاميرا الخلفية في الموبايل
        });
        
        // ربط بث الكاميرا بعنصر الـ video في الـ HTML
        video.srcObject = stream;
    } catch (error) {
        console.error("خطأ في فتح الكاميرا: ", error);
        alert("تأكد من إعطاء صلاحية الكاميرا للموقع، أو تأكد من استخدام HTTPS أو Localhost");
    }
}

// 3. التقاط الصورة من الكاميرا وتحويلها لنص (OCR) ثم ترجمتها
captureBtn.addEventListener('click', async () => {
    // ضبط أبعاد الـ Canvas لتطابق أبعاد الفيديو الحالية
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // رسم اللقطة الحالية من الفيديو داخل الـ Canvas
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // تحويل الصورة في الـ Canvas إلى صيغة Base64 (Data URL) عشان نقدر نبعتها للـ API
    const imageDataUrl = canvas.toDataURL('image/jpeg');

    translatedTextDiv.innerText = "جاري التعرف على النص وترجمته...";

    try {
        // 4. هنا بتبعت الصورة للـ API المسؤول عن الـ OCR والترجمة (مثال توضيحي)
        const extractedText = await extractTextFromImage(imageDataUrl); 
        const translatedText = await translateText(extractedText, 'en', 'ar'); // من إنجليزي لعربي مثلاً
        
        // عرض النتيجة للمستخدم
        translatedTextDiv.innerText = translatedText;
    } catch (error) {
        translatedTextDiv.innerText = "حدث خطأ أثناء معالجة الصورة أو الترجمة.";
        console.error(error);
    }
});

// --- دوال مساعدة وهمية (هتحتاج تربطها بـ APIs حقيقية زي Google Cloud Vision أو Tesseract.js للـ OCR و Google Translate للترجمة) ---

async function extractTextFromImage(base64Image) {
    // هنا بتكتب كود الـ API الخاص بـ OCR (التعرف على النصوص)
    // كمثال افتراضي:
    return "Hello World"; 
}

async function translateText(text, sourceLang, targetLang) {
    // هنا بتكتب كود الـ API الخاص بالترجمة
    // كمثال افتراضي:
    return "مرحباً بالعالم"; 
}

// 5. تشغيل الكاميرا تلقائياً بمجرد تحميل الصفحة
window.addEventListener('DOMContentLoaded', startCamera);