/* ==========================================================================
   ورشة عملية — مشاريع كاملة: تبني، تهجم على اللي بنيته، تحصّنه، وتشوف الهجوم بيتصد
   كل الكود بيتنفّذ فعليًا في المتصفح. كل هدف للهجوم هو تطبيقك انت على جهازك.
   ========================================================================== */
window.PYSEC_PROJECTS = {
  id: 'projects',
  title: 'ورشة عملية',
  subtitle: 'تبني تطبيق بكود حقيقي، تهجم عليه، تحصّنه، وتشوف الهجوم بيتصد',
  desc: 'مشاريع كاملة بكود بتكتبه وتشغّله بنفسك، وشرط نجاح واضح في كل خطوة.',
  lessons: [
{"id": "p-01", "title": "مشروع ١: ابني تطبيقك الأول", "level": "مشروع", "minutes": 20, "flowNotice": "تنبيه: التطبيق ده نموذج تعليمي ببيانات وهمية. كلمات المرور مكتوبة في الكود كنص صريح، فمينفعش تستخدمه لتسجيل دخول حقيقي ولا تحط فيه بياناتك الحقيقية.", "goal": "تبني تطبيق صغير فيه مستخدمين وتسجيل دخول وبحث، وتشغّله وتشوف نتيجته بعينك.", "sections": [{"h": "المشروع ده بيبني إيه", "p": "هنبني «دفتر درجات» مصغّر: قائمة مستخدمين، كل واحد ليه اسم وكلمة سر ودور، ودالة <code>login</code> بتتحقق من البيانات، ودالة <code>search</code> بتدوّر على مستخدم بالاسم. ده نفس الشكل اللي أي تطبيق حقيقي بيبدأ بيه، بس بحجم صغير تقدر تقرا كله في دقيقة.", "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]"}, {"h": "الكود الكامل — شغّله زي ما هو", "p": "اقرا الكود سطر سطر قبل ما تشغّله. <code>login</code> بيلف على المستخدمين وبيوقف عند أول واحد بياناته مطابقة، و<code>search</code> بيرجّع كل الأسماء اللي فيها الجزء اللي بتبحث عنه.", "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\ndef login(username, password):\n    for u in USERS:\n        if u[\"username\"] == username and u[\"password\"] == password:\n            return \"أهلاً \" + u[\"username\"] + \" (\" + u[\"role\"] + \")\"\n    return \"بيانات غلط\"\n\ndef search(part):\n    return [u[\"username\"] for u in USERS if part in u[\"username\"]]\n\nprint(login(\"mona\", \"mona2024\"))\nprint(login(\"mona\", \"1234\"))\nprint(search(\"m\"))"}, {"h": "اقرا المخرجات", "p": "السطر الأول رجّع ترحيب بالدور، والتاني رجّع «بيانات غلط» لأن كلمة السر مش مطابقة، والتالت رجّع الأسماء اللي فيها حرف m. لو المخرجات مختلفة عن توقعك، ده مش خطأ في المتصفح: ده أول مكان تبدأ منه الفهم.", "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\ndef search(part):\n    return [u[\"username\"] for u in USERS if part in u[\"username\"]]\n\nprint(search(\"a\"))\nprint(search(\"m\"))"}, {"h": "إيه اللي ناقص في التطبيق ده؟", "p": "التطبيق شغال، بس فيه تلات حاجات هتقع في المشاريع الجاية: كلمة السر متخزنة نص صريح، والتطبيق بيثق في أي مدخل من غير فحص، ومفيش أي حد لعدد المحاولات. سيبهم في دماغك، لأن المشروع الجاي هيهجم على التطبيق ده بالظبط."}], "example": {"title": "شغّل التطبيق كامل", "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\ndef login(username, password):\n    for u in USERS:\n        if u[\"username\"] == username and u[\"password\"] == password:\n            return \"أهلاً \" + u[\"username\"] + \" (\" + u[\"role\"] + \")\"\n    return \"بيانات غلط\"\n\ndef search(part):\n    return [u[\"username\"] for u in USERS if part in u[\"username\"]]\n\nprint(login(\"mona\", \"mona2024\"))\nprint(login(\"mona\", \"1234\"))\nprint(search(\"m\"))", "note": "عدّل البيانات أو الأسماء وشغّل تاني. التجربة هي أسرع طريق تفهم."}, "exercises": [{"id": "p-01-ex1", "prompt": "كمّل دالة <code>login</code> بحيث ترجّع <code>\"أهلاً \" + الاسم</code> لما البيانات تظبط، و<code>\"بيانات غلط\"</code> غير كده. اطبع نتيجة <code>login(\"mona\", \"mona2024\")</code>.", "starter": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\"},\n]\n\ndef login(username, password):\n    # اكتب الكود هنا\n    pass\n\nprint(login(\"mona\", \"mona2024\"))", "expected": "أهلاً mona", "hint": "لف على <code>USERS</code>، ولو الاسم وكلمة السر مطابقين ارجع الترحيب فورًا. بعد الحلقة ارجع «بيانات غلط».", "solution": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\"},\n]\n\ndef login(username, password):\n    for u in USERS:\n        if u[\"username\"] == username and u[\"password\"] == password:\n            return \"أهلاً \" + u[\"username\"]\n    return \"بيانات غلط\"\n\nprint(login(\"mona\", \"mona2024\"))"}, {"id": "p-01-ex2", "prompt": "ضيف مستخدم جديد اسمه <code>sara</code> وكلمة سرّه <code>sara2024</code> ودوره <code>طالب</code>، وبعدين اطبع عدد المستخدمين.", "starter": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\n# ضيف المستخدم هنا\n\nprint(len(USERS))", "expected": "3", "hint": "استخدم <code>USERS.append({...})</code> بنفس شكل القاموس اللي فوق.", "solution": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\nUSERS.append({\"username\": \"sara\", \"password\": \"sara2024\", \"role\": \"طالب\"})\n\nprint(len(USERS))"}, {"id": "p-01-ex3", "prompt": "اطبع أسماء كل المستخدمين اللي دورهم <code>معلمة</code> (اسم واحد في كل سطر).", "starter": "USERS = [\n    {\"username\": \"admin\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"role\": \"معلمة\"},\n    {\"username\": \"sara\", \"role\": \"طالب\"},\n]\n\n# اطبع الأسماء هنا", "expected": "mona", "hint": "لف على القائمة واختبر <code>u[\"role\"] == \"معلمة\"</code>.", "solution": "USERS = [\n    {\"username\": \"admin\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"role\": \"معلمة\"},\n    {\"username\": \"sara\", \"role\": \"طالب\"},\n]\n\nfor u in USERS:\n    if u[\"role\"] == \"معلمة\":\n        print(u[\"username\"])"}], "quiz": [{"q": "إيه أول حاجة تعملها لو مخرجات الكود مش زي ما توقعت؟", "options": ["تغيّر الكود كله", "تطبع القيم الوسيطة وتشوف فين انحرفت", "تقفل الصفحة", "تفترض إن المتصفح غلط"], "answer": 1, "explain": "الطباعة خطوة خطوة بتوريك أول مكان اختلفت فيه القيمة، والتخمين بيضيّع وقت."}, {"q": "التطبيق اللي بنيته بيخزّن كلمة السر إزاي؟", "options": ["هاش مع salt", "نص صريح زي ما هو", "مشفّرة بمفتاح", "مش بيخزّنها"], "answer": 1, "explain": "في النسخة دي كلمة السر نص صريح، وده من أكبر الأخطاء اللي هنتعلم نصلحها."}],
  flow: [
    {
        "type": "predict",
        "title": "تطبيقك الأول",
        "lead": "التطبيق ده فيه مستخدمين ودالة دخول. شوف هيطبعه إيه لما تدخل باسم مستخدم صح.",
        "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\ndef login(username, password):\n    for u in USERS:\n        if u[\"username\"] == username and u[\"password\"] == password:\n            return \"أهلاً \" + u[\"username\"]\n    return \"بيانات غلط\"\n\nprint(login(\"mona\", \"mona2024\"))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "أهلاً mona",
            "بيانات غلط",
            "أهلاً admin",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "الاسم وكلمة المرور مطابقين لمستخدم mona، فالدالة رجّعت التحية."
    },
    {
        "type": "run",
        "title": "شغّل التطبيق وشوف النتيجة",
        "lead": "جرّب مستخدم صح ومستخدم غلط، وشوف الفرق في الرد.",
        "code": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\", \"role\": \"مدير\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\", \"role\": \"معلمة\"},\n]\n\ndef login(username, password):\n    for u in USERS:\n        if u[\"username\"] == username and u[\"password\"] == password:\n            return \"أهلاً \" + u[\"username\"]\n    return \"بيانات غلط\"\n\nprint(login(\"mona\", \"mona2024\"))\nprint(login(\"mona\", \"غلط\"))\nprint(\"عدد المستخدمين:\", len(USERS))",
        "after": "الشغل تمام، لكن بص على الكود: كلمات المرور مكتوبة زي ما هي جوه البرنامج — ده أول حاجة هتتصلح في مشروع التحصين."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب دالة login بترجّع تحية لو البيانات صح، و«بيانات غلط» غير كده.",
        "task": "حلقة على USERS ومقارنة ثم return.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: for u in USERS: if u[\"username\"] == username and u[\"password\"] == password: return \"أهلاً \" + u[\"username\"]."
    },
    {
        "type": "edit",
        "title": "دورك: أول دخول",
        "lead": "من غير مساعدة: خلي الطباعة تطلع التحية المطلوبة.",
        "ex": "p-01-ex1",
        "task": "المطلوب تحية واحدة.",
        "starter": "USERS = [\n    {\"username\": \"admin\", \"password\": \"S3cr3t-P@ss\"},\n    {\"username\": \"mona\", \"password\": \"mona2024\"},\n]\n\ndef login(username, password):\n    # اكتب الكود هنا\n    pass\n",
        "expected": "أهلاً mona",
        "hint": "لف على USERS وقارن الاسم وكلمة المرور، وارجع التحية."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>التطبيق بقى فيه مستخدمين ودخول وبحث، وشغّلته وشفت نتيجته بنفسك.</li><li>سؤال مهم: إيه الناقص؟ كلمات المرور مخزنة كنص صريح، ومفيش حد لمحاولات الدخول.</li><li>ده بالظبط اللي هتصلحه في المشروع الجاي: تخزين صح، صلاحيات، وسجلات.</li></ul>"
    }
]},

{
  "id": "p-02",
  "title": "مشروع ٢: احمِ تطبيقك من الحقن",
  "level": "مشروع",
  "minutes": 20,
  "goal": "تاخد تطبيقك الأول وتصلح فيه بناء الاستعلامات، وتثبت الإصلاح باختبار.",
  "sections": [
    {
      "h": "الشكل اللي بيفتح الباب",
      "p": "لو بنيت الاستعلام بدمج نص المستخدم جوه الأمر، القاعدة بتقرا النص كأنه جزء من الأمر. الكود اللي تحت مش بينفّذ أي حاجة على قاعدة بيانات — هو بس بيوضّح شكل البناء الغلط.",
      "code": "name = \"منى\"\nbad = \"SELECT * FROM users WHERE name = '\" + name + \"'\"\nprint(bad)"
    },
    {
      "h": "الإصلاح: استعلام ثابت وقيمة منفصلة",
      "p": "الاستعلام بيبقى نص ثابت فيه <code>?</code>، والقيمة بتتبعت في tuple لوحدها. القاعدة بتستلم الأمر جاهز، فمهما كان شكل القيمة مش هتتحول لأمر.",
      "code": "name = \"منى\"\nquery = \"SELECT * FROM users WHERE name = ?\"\nparams = (name,)\nprint(query, params)"
    },
    {
      "h": "تحقق قبل الاستعلام",
      "p": "قبل ما القيمة توصل، اتأكد إنها من الشكل المسموح (حروف إنجليزي وأرقام و_ بطول معقول). القائمة المسموحة أقوى من محاولة حصر الغلط."
    },
    {
      "h": "اختبار الإصلاح",
      "p": "اختبارين: مدخل عادي لازم يعدّي، ومدخل فيه رموز غريبة لازم يترفض. الاختبار التاني هو اللي بيمنع رجوع الثغرة."
    }
  ],
  "example": {
    "title": "بناء استعلام آمن",
    "code": "import re\n\nALLOWED = re.compile(r\"[a-z0-9_]{3,20}\")\n\ndef user_query(raw):\n    name = raw.strip().lower()\n    if not ALLOWED.fullmatch(name):\n        return None\n    return (\"SELECT id, role FROM users WHERE username = ?\", (name,))\n\nprint(user_query(\"mona_2024\"))\nprint(user_query(\"mona;drop\"))",
    "note": "الدالة بترجّع استعلام ثابت ومعاه القيمة، أو None لو المدخل مش من الشكل المسموح."
  },
  "exercises": [
    {
      "id": "p-02-ex1",
      "prompt": "عندك قائمة استعلامات. اطبع عدد الاستعلامات المُعاملة (اللي فيها <code>?</code>).",
      "starter": "queries = [\n    \"SELECT * FROM users WHERE name = ?\",\n    \"SELECT * FROM users WHERE name = 'mona'\",\n    \"SELECT * FROM notes WHERE id = ?\",\n]\n\n# اطبع عدد الاستعلامات المُعاملة\n",
      "expected": "2",
      "hint": "عدّ اللي فيها <code>\"?\"</code>.",
      "solution": "queries = [\n    \"SELECT * FROM users WHERE name = ?\",\n    \"SELECT * FROM users WHERE name = 'mona'\",\n    \"SELECT * FROM notes WHERE id = ?\",\n]\n\nprint(sum(1 for q in queries if \"?\" in q))"
    },
    {
      "id": "p-02-ex2",
      "prompt": "كمّل دالة التحقق بحيث ترفض أي اسم فيه رموز غريبة، واطبع نتيجتها للمدخل الغريب.",
      "starter": "import re\n\nALLOWED = re.compile(r\"[a-z0-9_]{3,20}\")\n\ndef valid(raw):\n    # نفّذ الفحص\n    pass\n\nprint(valid(\"mona;drop\"))\n",
      "expected": "مرفوض",
      "hint": "لو <code>ALLOWED.fullmatch(raw)</code> رجّعت None ارجع «مرفوض».",
      "solution": "import re\n\nALLOWED = re.compile(r\"[a-z0-9_]{3,20}\")\n\ndef valid(raw):\n    if not ALLOWED.fullmatch(raw):\n        return \"مرفوض\"\n    return \"مقبول\"\n\nprint(valid(\"mona;drop\"))"
    }
  ],
  "quiz": [
    {
      "q": "إيه أهم تغيير في المشروع ده؟",
      "options": [
        "تغيير لون الواجهة",
        "بناء الاستعلام بقيمة منفصلة والتحقق قبلها",
        "زيادة سرعة الاستعلام",
        "حذف جدول المستخدمين"
      ],
      "answer": 1,
      "explain": "الفصل بين الأمر والبيانات هو الإصلاح الأساسي، والتحقق بيدعمه."
    },
    {
      "q": "ليه بنكتب اختبار للمدخل المرفوض؟",
      "options": [
        "عشان يبان الشغل",
        "عشان نضمن إن الفحص مش هيتشال بعدين",
        "عشان السرعة",
        "مش مهم"
      ],
      "answer": 1,
      "explain": "الاختبار المرفوض بيكشف رجوع الثغرة بعد أي تعديل."
    }
  ],
  "flow": [
    {
      "type": "predict",
      "title": "الفرق بين البناءين",
      "lead": "الأول بيدمج النص في الأمر، والتاني بيسيب الأمر ثابت ويبعت القيمة لوحدها.",
      "code": "name = \"منى\"\nbad = \"SELECT * FROM users WHERE name = '\" + name + \"'\"\ngood = \"SELECT * FROM users WHERE name = ?\"\nprint(bad)\nprint(good)",
      "question": "إيه الفرق اللي بيمنع الحقن؟",
      "options": [
        "إن الأمر ثابت والقيمة بتوصل كبيانات",
        "إن الاستعلام التاني أقصر",
        "إن الاسم عربي",
        "مفيش فرق"
      ],
      "answer": 0,
      "wrongHint": "القيمة لما تتبعت لوحدها بتفضل بيانات، ومش بتتحول لأمر."
    },
    {
      "type": "run",
      "title": "دالة بترجّع استعلام آمن",
      "lead": "الدالة بتتحقق الأول، وبعدها بترجّع الأمر الثابت مع القيمة.",
      "code": "import re\n\nALLOWED = re.compile(r\"[a-z0-9_]{3,20}\")\n\ndef user_query(raw):\n    name = raw.strip().lower()\n    if not ALLOWED.fullmatch(name):\n        return None\n    return (\"SELECT id, role FROM users WHERE username = ?\", (name,))\n\nprint(user_query(\"mona_2024\"))\nprint(user_query(\"mona;drop\"))",
      "after": "المدخل الصح رجّع استعلام مُعامل، والغريب رجّع None — الفحص قبل أي استعلام."
    },
    {
      "type": "edit",
      "title": "جرّب انت",
      "lead": "كمّل دالة التحقق ترجّع «مرفوض» للشكل الغريب.",
      "task": "fullmatch ثم return.",
      "starter": "",
      "check": "nonempty",
      "hint": "if not ALLOWED.fullmatch(raw): return \"مرفوض\"."
    },
    {
      "type": "edit",
      "title": "دورك: رفض الاسم",
      "lead": "من غير مساعدة: اطبع «مرفوض».",
      "ex": "p-02-ex2",
      "task": "المطلوب كلمة واحدة.",
      "expected": "مرفوض",
      "hint": "اختبر المدخل بالقائمة المسموحة."
    },
    {
      "type": "note",
      "title": "خلاصة الدرس",
      "html": "<ul class=\"flow-list\"><li>الإصلاح: أمر ثابت + قيمة منفصلة + تحقق بقائمة مسموحة.</li><li>اختبار للمدخل العادي واختبار للمرفوض.</li><li>مفيش أي حمولة ولا تنفيذ على قاعدة بيانات في المشروع ده.</li></ul>"
    }
  ]
},

{
  "id": "p-03",
  "title": "مشروع ٣: أمّن التعليقات بترميز المخرجات",
  "level": "مشروع",
  "minutes": 18,
  "goal": "تعرض تعليقات المستخدمين كنص آمن، وتضيف سياسة حماية، وتثبت النتيجة باختبار.",
  "sections": [
    {
      "h": "المشكلة في العرض الخام",
      "p": "لو عرضت نص المستخدم زي ما هو، المتصفح ممكن يقراه كوسم. الحل مش حذف النص — الحل ترميزه قبل العرض عشان يتعرض كنص."
    },
    {
      "h": "الترميز",
      "p": "<code>html.escape</code> بتحوّل الرموز الخاصة لتمثيل نصي. نفس المبدأ في أي قالب: الترميز حسب مكان العرض (نص، خاصية، أو JSON).",
      "code": "import html\nprint(html.escape(\"<b>مرحبا</b>\"))"
    },
    {
      "h": "سياسة CSP",
      "p": "هيدر <code>Content-Security-Policy</code> بيحدد مصادر السكربت المسموحة. لو حصل خطأ في الترميز، السكربت الغريب بيتبلوك كطبقة تانية."
    },
    {
      "h": "اختبار العرض",
      "p": "اختبار بيتأكد إن النص اللي فيه رموز بيتعرض مرمّز، وإن النص العادي بيفضل زي ما هو."
    }
  ],
  "example": {
    "title": "ترميز التعليقات قبل العرض",
    "code": "import html\n\ncomments = [\n    \"شرح واضح، شكرًا\",\n    \"<b>عايز خط أعرض</b>\",\n]\n\nfor c in comments:\n    safe = html.escape(c)\n    print(\"آمن:\", safe)\n\nprint(\"عدد التعليقات اللي فيها رموز:\", sum(1 for c in comments if \"<\" in c))",
    "note": "النص المرمّز بيتعرض كنص، والمحتوى الأصلي بيفضل زي ما هو في التخزين."
  },
  "exercises": [
    {
      "id": "p-03-ex1",
      "prompt": "رمّز النص ده قبل عرضه واطبع الناتج.",
      "starter": "import html\n\ncomment = \"<script>\"\n# اطبع النص المرمّز\n",
      "expected": "&lt;script&gt;",
      "hint": "استخدم <code>html.escape(comment)</code>.",
      "solution": "import html\n\ncomment = \"<script>\"\nprint(html.escape(comment))"
    },
    {
      "id": "p-03-ex2",
      "prompt": "اطبع عدد التعليقات اللي فيها رموز وسم (فيها <code>&lt;</code>).",
      "starter": "comments = [\"شرح واضح\", \"<b>خط أعرض</b>\", \"<i>مائل</i>\", \"شكرًا\"]\n# اطبع عدد التعليقات اللي فيها رموز\n",
      "expected": "2",
      "hint": "عدّ اللي فيها <code>\"<\"</code>.",
      "solution": "comments = [\"شرح واضح\", \"<b>خط أعرض</b>\", \"<i>مائل</i>\", \"شكرًا\"]\nprint(sum(1 for c in comments if \"<\" in c))"
    }
  ],
  "quiz": [
    {
      "q": "إيه الصح لعرض تعليق فيه رموز؟",
      "options": [
        "حذف الرموز من النص",
        "ترميز النص قبل العرض",
        "تحويله لصورة",
        "عرضه زي ما هو"
      ],
      "answer": 1,
      "explain": "الترميز بيحافظ على المحتوى ويمنع تفسيره كوسم."
    },
    {
      "q": "إيه دور CSP؟",
      "options": [
        "بيخلي الموقع أسرع",
        "بيحدد مصادر السكربت المسموحة كطبقة حماية إضافية",
        "بيشفّر الكوكيز",
        "بيمنع الصور"
      ],
      "answer": 1,
      "explain": "CSP طبقة تانية لو الترميز اتنسي في مكان."
    }
  ],
  "flow": [
    {
      "type": "predict",
      "title": "قبل وبعد الترميز",
      "lead": "شوف نفس النص قبل الترميز وبعده.",
      "code": "import html\n\ncomment = \"<b>عايز خط أعرض</b>\"\nprint(html.escape(comment))",
      "question": "إيه اللي هيظهر؟",
      "options": [
        "النص مرمّز فبيتعرض كنص عادي",
        "وسم عريض شغّال",
        "النص اتشال",
        "خطأ"
      ],
      "answer": 0,
      "wrongHint": "escape بيحوّل الرموز لتمثيل نصي، فالمتصفح بيعرضهم كنص."
    },
    {
      "type": "run",
      "title": "ترميز قائمة تعليقات",
      "lead": "نفس الفكرة على قائمة: كل تعليق بيترمّز قبل العرض.",
      "code": "import html\n\ncomments = [\"شرح واضح، شكرًا\", \"<b>عايز خط أعرض</b>\"]\n\nfor c in comments:\n    print(\"آمن:\", html.escape(c))\n\nprint(\"فيها رموز:\", sum(1 for c in comments if \"<\" in c))",
      "after": "التعليق العادي فضل زي ما هو، واللي فيه رموز اتعرض مرمّز."
    },
    {
      "type": "edit",
      "title": "جرّب انت",
      "lead": "رمّز نص فيه وسم واطبع الناتج.",
      "task": "html.escape ثم print.",
      "starter": "",
      "check": "nonempty",
      "hint": "print(html.escape(comment))."
    },
    {
      "type": "edit",
      "title": "دورك: ترميز",
      "lead": "من غير مساعدة: اطبع النص المرمّز.",
      "ex": "p-03-ex1",
      "task": "المطلوب الترميز الكامل.",
      "expected": "&lt;script&gt;",
      "hint": "html.escape(\"<script>\")."
    },
    {
      "type": "note",
      "title": "خلاصة الدرس",
      "html": "<ul class=\"flow-list\"><li>الترميز قبل العرض هو الأساس، وCSP طبقة تانية.</li><li>التخزين بيفضل النص الأصلي، والترميز وقت العرض.</li><li>اختبار بيتأكد إن النص بيتعرض مرمّز.</li></ul>"
    }
  ]
},

{
  "id": "p-04",
  "title": "مشروع ٤: قِس أثر التحصين باختبارات حماية",
  "level": "مشروع",
  "minutes": 18,
  "goal": "تبني اختبارات حماية تثبت إن الإصلاحات شغالة وتفضل شغالة.",
  "sections": [
    {
      "h": "ليه اختبار مش ملاحظة",
      "p": "«جرّبتها واشتغلت» مش كفاية. الاختبار بيتكتب مرة، وبيشتغل تلقائي كل مرة، وبيوقف أي تعديل بيكسر الحماية."
    },
    {
      "h": "شكل الاختبار",
      "p": "<code>assert</code> بيتأكد من شرط، ولو الشرط غلط البرنامج بيقف. في الاختبارات بنختبر الحالة الصح والحالة اللي لازم تترفض."
    },
    {
      "h": "أربعة اختبارات حماية",
      "p": "صلاحية المورد، ترميز المخرجات، حد محاولات الدخول، ورفض العناوين الداخلية. دول بيغطوا أغلب الأخطاء اللي بتتكرر."
    },
    {
      "h": "تقرير بسيط",
      "p": "عدّ الاختبارات اللي عدّت واللي فشلت. الفشل مش مشكلة — الفشل هو اللي بيقولك فيه إيه."
    }
  ],
  "example": {
    "title": "تشغيل اختبارات الحماية",
    "code": "def test_permission():\n    orders = {1: \"mona\"}\n    assert orders.get(1) == \"mona\"\n    assert orders.get(2) != \"mona\"\n    return True\n\ndef test_escape():\n    import html\n    assert html.escape(\"<b>\") == \"&lt;b&gt;\"\n    return True\n\nresults = [test_permission(), test_escape()]\nprint(\"عدّى:\", sum(1 for r in results if r), \"من\", len(results))",
    "note": "كل اختبار بيرجّع True لو عدّى، والعدّاد بيقولك النتيجة بسرعة."
  },
  "exercises": [
    {
      "id": "p-04-ex1",
      "prompt": "عندك نتائج اختبارات. اطبع عدد الاختبارات اللي عدّت.",
      "starter": "results = [True, False, True]\n# اطبع عدد اللي عدّى\n",
      "expected": "2",
      "hint": "استخدم <code>sum(1 for r in results if r)</code>.",
      "solution": "results = [True, False, True]\nprint(sum(1 for r in results if r))"
    },
    {
      "id": "p-04-ex2",
      "prompt": "اكتب اختبار بيتأكد إن النص المرمّز صح، واطبع «الاختبار عدّى» بعد ما ينجح.",
      "starter": "import html\n\ndef test_escape():\n    # اكتب assert هنا\n    return \"الاختبار عدّى\"\n\nprint(test_escape())\n",
      "expected": "الاختبار عدّى",
      "hint": "استخدم <code>assert html.escape(\"<b>\") == \"&lt;b&gt;\"</code>.",
      "solution": "import html\n\ndef test_escape():\n    assert html.escape(\"<b>\") == \"&lt;b&gt;\"\n    return \"الاختبار عدّى\"\n\nprint(test_escape())"
    }
  ],
  "quiz": [
    {
      "q": "إيه فايدة اختبار الحماية؟",
      "options": [
        "بيبطّأ النشر",
        "بيكشف رجوع الخطأ بعد أي تعديل",
        "بيزود حجم الكود",
        "مش مفيد"
      ],
      "answer": 1,
      "explain": "الاختبار بيمسك الانحدار في الحماية قبل ما يوصل للمستخدمين."
    },
    {
      "q": "إيه أهم اختبار في قائمة الحماية؟",
      "options": [
        "اختبار السرعة",
        "اختبار الحالة اللي لازم تترفض",
        "اختبار الشكل",
        "اختبار عدد الملفات"
      ],
      "answer": 1,
      "explain": "الحالة المرفوضة هي اللي بتكشف غياب الفحص."
    }
  ],
  "flow": [
    {
      "type": "predict",
      "title": "اختبار بيفشل",
      "lead": "الاختبار اللي بيفشل بيقولك فيه مشكلة، ومش بيكسر البرنامج.",
      "code": "def test_escape():\n    import html\n    return html.escape(\"<b>\") == \"&lt;b&gt;\"\n\ndef test_bad():\n    return html.escape(\"<b>\") == \"<b>\"\n\nprint(test_escape())\nprint(test_bad())",
      "question": "إيه اللي هيظهر؟",
      "options": [
        "True ثم False",
        "False ثم True",
        "True ثم True",
        "خطأ"
      ],
      "answer": 0,
      "wrongHint": "الترميز بيغيّر الرموز، فالمقارنة بالشكل الخام بترجع False."
    },
    {
      "type": "run",
      "title": "تشغيل مجموعة اختبارات",
      "lead": "كل اختبار بيرجّع True لو عدّى، والعدّاد بيجمع النتيجة.",
      "code": "import html\n\ndef test_permission():\n    orders = {1: \"mona\"}\n    assert orders.get(1) == \"mona\"\n    assert orders.get(2) != \"mona\"\n    return True\n\ndef test_escape():\n    assert html.escape(\"<b>\") == \"&lt;b&gt;\"\n    return True\n\nresults = [test_permission(), test_escape()]\nprint(\"عدّى:\", sum(1 for r in results if r), \"من\", len(results))",
      "after": "الاختبارين عدّوا، والعدّاد بيقول 2 من 2 — ده اللي بيتشغّل كل مرة قبل النشر."
    },
    {
      "type": "edit",
      "title": "جرّب انت",
      "lead": "اكتب assert للترميز وارجع «الاختبار عدّى».",
      "task": "assert ثم return.",
      "starter": "",
      "check": "nonempty",
      "hint": "assert html.escape(\"<b>\") == \"&lt;b&gt;\"."
    },
    {
      "type": "edit",
      "title": "دورك: اختبار يعدّي",
      "lead": "من غير مساعدة: اطبع «الاختبار عدّى».",
      "ex": "p-04-ex2",
      "task": "المطلوب جملة واحدة.",
      "expected": "الاختبار عدّى",
      "hint": "assert صحيح وبعده return للنص."
    },
    {
      "type": "note",
      "title": "خلاصة الدرس",
      "html": "<ul class=\"flow-list\"><li>اختبارات الحماية بتتكتب مرة وتشتغل كل مرة.</li><li>اختبر الحالة المسموحة والحالة المرفوضة.</li><li>عدّاد بسيط بيقولك النتيجة قبل أي نشر.</li></ul>"
    }
  ]
},

{
  "id": "p-05",
  "title": "مشروع ٥: حدّ المعدل ومراقبة الضغط",
  "level": "مشروع",
  "minutes": 18,
  "goal": "تحمي خدمتك من الضغط الزائد بحدود معدل وتنبيهات، من غير محاكاة أي ضغط حقيقي.",
  "sections": [
    {
      "h": "الفكرة: نافذة وعدّاد",
      "p": "بنعدّ الطلبات في نافذة زمنية لكل عنوان. لو العدّاد تعدّى الحد، بنرفض الطلبات الزيادة لحد ما النافذة تخلص. الحساب هنا على بيانات وهمية بدون أي طلب حقيقي."
    },
    {
      "h": "الحد المناسب",
      "p": "الحد بيعتمد على العملية: تسجيل الدخول حد صغير، وقراءة الصفحات حد أكبر. الحد الواحد لكل حاجة بيأذي المستخدم أو مايحميش الخدمة."
    },
    {
      "h": "رد واضح",
      "p": "الرد عند التجاوز بيبقى حالة <code>429</code> مع رسالة عامة، ومن غير تفاصيل عن النظام."
    },
    {
      "h": "تنبيه قبل السقوط",
      "p": "الأفضل تنبيه عند اقتراب الحد (مثلاً 80%) بدل انتظار السقوط. المراقبة جزء من الحماية."
    }
  ],
  "example": {
    "title": "عدّاد نافذة بسيط",
    "code": "LIMIT = 3\nWINDOW = 60\n\nhits = {}\n\ndef allow(ip, now):\n    window_start = now - (now % WINDOW)\n    key = (ip, window_start)\n    hits[key] = hits.get(key, 0) + 1\n    return hits[key] <= LIMIT\n\nfor t in [0, 5, 10, 15]:\n    print(t, \"مسموح\" if allow(\"10.0.0.5\", t) else \"مرفوض 429\")",
    "note": "نفس العنوان بياخد ثلاث طلبات في النافذة، والرابع بيترفض — كله حساب على أرقام، مفيش طلبات حقيقية."
  },
  "exercises": [
    {
      "id": "p-05-ex1",
      "prompt": "اطبع عدد الطلبات المسموحة في النافذة (الحد = 3).",
      "starter": "LIMIT = 3\nrequests = [1, 2, 3, 4, 5]\n# اطبع عدد المسموح\n",
      "expected": "3",
      "hint": "المسموح = أقل من أو يساوي الحد.",
      "solution": "LIMIT = 3\nrequests = [1, 2, 3, 4, 5]\nprint(min(LIMIT, len(requests)))"
    },
    {
      "id": "p-05-ex2",
      "prompt": "لو العدّاد تعدّى الحد، اطبع كود الرفض <code>429</code>، وإلا اطبع <code>200</code>.",
      "starter": "count = 4\nLIMIT = 3\n\n# اطبع كود الحالة\n",
      "expected": "429",
      "hint": "قارن <code>count &gt; LIMIT</code>.",
      "solution": "count = 4\nLIMIT = 3\n\nif count > LIMIT:\n    print(429)\nelse:\n    print(200)"
    }
  ],
  "quiz": [
    {
      "q": "إيه اللي بيمنع الضغط الزائد؟",
      "options": [
        "زيادة عدد السيرفرات بس",
        "حد معدل لكل عنوان في نافذة زمنية",
        "تغيير الألوان",
        "حذف السجلات"
      ],
      "answer": 1,
      "explain": "حد المعدل بيوزّع الحمل ويحمي الخدمة، والتوسع مكمل مش بديل."
    },
    {
      "q": "إيه الكود الصح عند تجاوز الحد؟",
      "options": [
        "200",
        "404",
        "429",
        "500"
      ],
      "answer": 2,
      "explain": "429 Too Many Requests هو الرد القياسي."
    }
  ],
  "flow": [
    {
      "type": "predict",
      "title": "إمتى بيترفض",
      "lead": "الحد ثلاثة في النافذة، فإمتى الطلب الرابع؟",
      "code": "LIMIT = 3\ncount = 0\n\nfor i in range(4):\n    count += 1\n    print(i + 1, \"مسموح\" if count <= LIMIT else \"429\")",
      "question": "إيه اللي هيظهر في السطر الرابع؟",
      "options": [
        "429 لأن العدّاد تعدّى الحد",
        "مسموح",
        "خطأ",
        "200"
      ],
      "answer": 0,
      "wrongHint": "الحد ثلاثة، فالطلب الرابع بيتجاوزه."
    },
    {
      "type": "run",
      "title": "نافذة زمنية",
      "lead": "النافذة بتتقسم على الوقت، والعدّاد بيبدأ من جديد في كل نافذة.",
      "code": "LIMIT = 3\nWINDOW = 60\nhits = {}\n\ndef allow(ip, now):\n    start = now - (now % WINDOW)\n    key = (ip, start)\n    hits[key] = hits.get(key, 0) + 1\n    return hits[key] <= LIMIT\n\nfor t in [0, 5, 10, 15]:\n    print(t, \"مسموح\" if allow(\"10.0.0.5\", t) else \"429\")\nprint(\"العدّادات:\", hits)",
      "after": "ثلاث طلبات عدّوا والرابع اترفض، والعدّاد مربوط بنافذة الوقت."
    },
    {
      "type": "edit",
      "title": "جرّب انت",
      "lead": "اطبع 429 لو العدّاد تعدّى الحد.",
      "task": "شرط ثم طباعة.",
      "starter": "",
      "check": "nonempty",
      "hint": "if count > LIMIT: print(429) else: print(200)."
    },
    {
      "type": "edit",
      "title": "دورك: كود الرفض",
      "lead": "من غير مساعدة: اطبع كود الحالة.",
      "ex": "p-05-ex2",
      "task": "المطلوب رقم واحد.",
      "expected": "429",
      "hint": "قارن العدّاد بالحد."
    },
    {
      "type": "note",
      "title": "خلاصة الدرس",
      "html": "<ul class=\"flow-list\"><li>حد معدل لكل عنوان في نافذة زمنية، ورد 429 عند التجاوز.</li><li>حدود مختلفة حسب نوع العملية، وتنبيه عند اقتراب الحد.</li><li>كل الحساب على بيانات وهمية — مفيش أي ضغط أو طلبات حقيقية.</li></ul>"
    }
  ]
}
  ]
};
