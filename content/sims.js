/* ربط المحاكاة بالدروس (من غير ما نلمس ملفات المحتوى) */
window.PYSEC_SIMS = {
  "py-21": {
    kind: "code",
    title: "كود بايظ — شوف الخطأ وصلّحه",
    subtitle: "الخطأ الحقيقي هيظهر زي ما هو في بايثون",
    task: "شغّل الكود الأول وشوف الـ traceback، وبعدين صلّح الدالة بحيث تطبع الناتج من غير ما تقع.",
    starter: "def average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([4, 8]))\nprint(average([]))"
  },
  "py-23": {
    kind: "code",
    title: "خط تحليل: شيل التكرار من اللوج",
    subtitle: "بيانات لوج وهمية جوه الصفحة",
    task: "من اللوج اللي في الكود، اطبع العناوين الفريدة مرتّبة (سطر لكل عنوان) باستخدام set.",
    starter: "log_ips = [\"10.0.0.5\", \"10.0.0.7\", \"10.0.0.5\", \"10.0.0.8\", \"10.0.0.7\", \"10.0.0.9\"]\n\n# اطبع العناوين الفريدة مرتّبة\n"
  },
  "py-24": {
    kind: "code",
    title: "أداة سطر أوامر: جرّب خيارات غلط",
    subtitle: "الرفض والرسالة جزء من الدرس",
    argv: true,
    argvDefault: "--top abc",
    task: "جرّب خيارات مختلفة (زي --top abc أو --mode fast) وشوف رسالة الرفض، وبعدين اصلح القيمة.",
    starter: "import argparse\n\nparser = argparse.ArgumentParser(prog=\"scan\")\nparser.add_argument(\"--file\", default=\"access.log\")\nparser.add_argument(\"--top\", type=int, default=3)\nparser.add_argument(\"--mode\", choices=[\"quick\", \"deep\"], default=\"quick\")\nargs = parser.parse_args()\nprint(\"الملف:\", args.file, \"| النتائج:\", args.top, \"| الوضع:\", args.mode)"
  },
  "py-25": { kind: "campaign", scenario: "server", title: "سيرفر الاختبار وعقد الدفاع", subtitle: "guard يحدد مين يعدّي" },
  "py-26": {
    kind: "leak",
    title: "مستودع اتسرّب منه مفتاح",
    subtitle: "افحص وصلّح بنفسك"
  },
  "p-02": { kind: "sqli", title: "صفحة دخول فيها ثغرة حقن SQL", subtitle: "هجوم على التطبيق بتاعك (محاكاة)" },
  "p-03": { kind: "xss", title: "تعليق فيه كود — XSS", subtitle: "نفس التعليق في كود ضعيف وكود آمن" },
  "p-04": { kind: "sqli", title: "أعِد نفس الهجوم بعد التحصين", subtitle: "الاستعلام المُعامَل بيقفل الثغرة" },
  "p-05": { kind: "campaign", scenario: "mobile", title: "شبكة SIM وهمية: سبام رسائل ومكالمات", subtitle: "أرقام افتراضية وبوابتان منفصلتان" },
  "sec-06": { kind: "flood", title: "الطلب والاستجابة تحت الحمل", subtitle: "شوف الردود واللوج" },
  "sec-07": { kind: "sqli", title: "هدف فيه ثغرة حقن SQL", subtitle: "قاعدة بيانات وهمية" },
  "sec-09": { kind: "xss", title: "هدف XSS", subtitle: "تنفيذ في إطار معزول" },
  "sec-16": { kind: "flood", title: "لوج حادثة حقيقية", subtitle: "اقرا اللوج واستنتج إيه اللي حصل" },
  "sec-05": { kind: "campaign", scenario: "traversal", title: "مخزن ملفات افتراضي", subtitle: "استطلاع المسارات والملفات" },
  "sec-10": { kind: "campaign", scenario: "idor", title: "خزنة فواتير اصطناعية", subtitle: "وصول لفاتورة مش بتاعتك" },
  "sec-11": { kind: "campaign", scenario: "ssrf", title: "مفهرس روابط محلي", subtitle: "قائمة سماح للوجهات" },
  "sec-12": { kind: "campaign", scenario: "auth", title: "بوابة دخول تدريبية", subtitle: "تخمين كلمات مرور ومفتاح مسرّب" },
  "sec-13": { kind: "campaign", scenario: "mobile", title: "شبكة SIM وهمية", subtitle: "رسائل احتيالية ومكالمات — بلا إرسال حقيقي" }
};
