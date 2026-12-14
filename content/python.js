/* ==========================================================================
   مسار بايثون — المحتوى
   كل درس: شرح عربي قصير + مثال قابل للتشغيل + تمارين بتصحيح تلقائي بمقارنة
   المخرجات + كويز قصير. الكود كله بيتنفّذ فعليًا في المتصفح عن طريق Pyodide.
   ========================================================================== */
window.PYSEC_PYTHON = {
  id: 'python',
  title: 'مسار بايثون',
  subtitle: 'من أول سطر كود لحد مستوى احترافي',
  desc: 'كل درس فيه شرح قصير، مثال بتشغّله بنفسك، وتمارين بتتصحّح لوحدها.',
  lessons: [

/* ---------------------------------------------------------------- 01 */
{
  id: 'py-01',
  title: 'المتغيرات والأنواع',
  level: 'مبتدئ',
  minutes: 10,
  goal: 'تخزّن قيم في متغيرات، تعرف نوع كل قيمة، وتحوّل بين الأنواع.',
  sections: [
    {
      h: 'المتغير إيه؟',
      p: 'المتغير اسم بتحطه على قيمة عشان ترجع تستخدمها بعدين. في بايثون مش بتقول النوع، بايثون بيعرفه من القيمة نفسها.',
      code: 'name = "أحمد"\nage = 20\nprint(name)\nprint(age)'
    },
    {
      h: 'الأنواع الأساسية',
      p: '<ul>' +
        '<li><code>int</code> عدد صحيح، زي 7</li>' +
        '<li><code>float</code> عدد عشري، زي 2.5</li>' +
        '<li><code>str</code> نص بين علامتي تنصيص</li>' +
        '<li><code>bool</code> يا <code>True</code> يا <code>False</code></li>' +
        '<li><code>None</code> معناها مفيش قيمة</li>' +
        '</ul>' +
        '<p>ودالة <code>type()</code> بتقولك نوع أي قيمة.</p>',
      code: 'print(type(7))\nprint(type(2.5))\nprint(type("نص"))\nprint(type(True))'
    },
    {
      h: 'التحويل بين الأنواع',
      p: 'لو عندك نص فيه رقم وتحتاج تحسب بيه، حوّله الأول. <code>int("15")</code> بقت رقم 15. و<code>str(7)</code> بتحوّل الرقم لنص عشان تلزقه بنص تاني.',
      code: 'x = "15"\nprint(int(x) * 2)\nprint("الرقم " + str(7))'
    },
    {
      h: 'الـ f-string: أسهل طريقة للطباعة',
      p: 'حط <code>f</code> قبل النص، وبعدين أي متغير بين <code>{}</code> هيتحط مكانه.',
      code: 'price = 30\nqty = 4\nprint(f"الإجمالي = {price * qty} جنيه")'
    }
  ],
  example: {
    title: 'مثال: مساحة مستطيل',
    code: 'width = 7\nheight = 4\narea = width * height\nprint(f"العرض {width} والطول {height}")\nprint(f"المساحة = {area}")',
    note: 'غيّر الأرقام وشغّل تاني، وشوف الناتج بيتغيّر معاك.'
  },
  exercises: [
    {
      id: 'py-01-ex1',
      prompt: 'اطبع مجموع 7 و 5.',
      starter: '# اكتب سطر الطباعة هنا\n',
      expected: '12',
      hint: 'استخدم print مع الجمع جوه الأقواس: <code>print(7 + 5)</code>.',
      solution: 'print(7 + 5)'
    },
    {
      id: 'py-01-ex2',
      prompt: 'عندك المتغيرين <code>name</code> و<code>age</code>. اطبع سطر واحد بالشكل ده بالظبط: <code>اسمي أحمد وعمري 20 سنة</code>',
      starter: 'name = "أحمد"\nage = 20\n# اكتب سطر الطباعة تحت بالأف-سترينج\n',
      expected: 'اسمي أحمد وعمري 20 سنة',
      hint: 'الشكل: <code>print(f"اسمي {name} وعمري {age} سنة")</code>.',
      solution: 'name = "أحمد"\nage = 20\nprint(f"اسمي {name} وعمري {age} سنة")'
    },
    {
      id: 'py-01-ex3',
      prompt: 'عندك النص <code>"15"</code>. حوّله لعدد، اضربه في 2، واطبع الناتج.',
      starter: 'text = "15"\n# حوّل ثم اضرب ثم اطبع\n',
      expected: '30',
      hint: 'النص مش رقم، فلو ضربته في 2 هيطلعلك <code>"1515"</code>. لازم <code>int(text)</code> الأول.',
      solution: 'text = "15"\nprint(int(text) * 2)'
    },
    {"id": "py-01-ex4", "prompt": "مهمة تنفيذ: اعمل متغير <code>price</code> قيمته 250 و<code>qty</code> قيمته 3، واطبع الإجمالي بالشكل: <code>الإجمالي: 750</code>", "starter": "price = 250\nqty = 3\n# اطبع الإجمالي\n", "expected": "الإجمالي: 750", "hint": "استخدم f-string: <code>print(f\"الإجمالي: {price * qty}\")</code>.", "solution": "price = 250\nqty = 3\nprint(f\"الإجمالي: {price * qty}\")"}
  ],
  quiz: [
    {
      q: 'نوع القيمة <code>3.0</code> في بايثون إيه؟',
      options: ['int', 'float', 'str', 'bool'],
      answer: 1,
      explain: 'أي رقم فيه فاصلة عشرية نوعه <b>float</b>، حتى لو الجزء العشري صفر.'
    },
    {
      q: 'إيه ناتج <code>print("5" + "3")</code>؟',
      options: ['8', '53', 'خطأ', '5 3'],
      answer: 1,
      explain: 'العلامة <b>+</b> بين نصين معناها لزق (concatenation) مش جمع، فالنتيجة النص <b>53</b>. للجمع لازم تحوّلهم لأرقام بـ <code>int()</code>.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "إيه نوع القيمة دي؟",
        "lead": "المتغير علبة باسم، ونوع القيمة جواه هو اللي بيحدد إيه اللي ينفع تعمله بيها.",
        "code": "age = 20\nprint(type(age))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "<class 'int'>",
            "<class 'str'>",
            "20",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "20 من غير علامات تنصيص = رقم صحيح (int)."
    },
    {
        "type": "run",
        "title": "f-string: طباعة أنضف",
        "lead": "بدل ما تلزق نص ورقم بـ +، الـ f-string بتحط القيمة جوه النص.",
        "code": "name = \"أحمد\"\nage = 20\nprint(f\"اسمي {name} وعمري {age} سنة\")",
        "after": "حط اسم المتغير بين { } جوه نص مبدوء بـ f، والقيمة بتتحول لنص تلقائيًا."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل متغيرين (اسمك وسنك) واطبعهم بـ f-string.",
        "task": "متغيرين + سطر طباعة واحد فيه f\"...\".",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: name = \"...\" و age = 20 وبعدين print(f\"اسمي {name} وعمري {age} سنة\")."
    },
    {
        "type": "edit",
        "title": "دورك: جملة كاملة",
        "lead": "من غير مساعدة: اطبع الجملة المطلوبة بالظبط.",
        "ex": "py-01-ex2",
        "task": "نفس شكل المثال، بالقيم المطلوبة.",
        "starter": "# اكتب هنا\n",
        "expected": "اسمي أحمد وعمري 20 سنة",
        "hint": "f-string: القيم جوه { } بين علامات التنصيص."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>المتغير اسم لقيمة، والنوع بيتحدد من القيمة.</li><li><b>type()</b> بتوريك النوع: int رقم، str نص، float عدد عشري.</li><li><b>f-string</b> أنضف طريقة للطباعة: <code>f\"عندي {count} عنصر\"</code>.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 02 */
{
  id: 'py-02',
  title: 'الشروط والتحكم في المسار',
  level: 'مبتدئ',
  minutes: 12,
  goal: 'تخلي الكود ياخد قرار: لو كذا اعمل كذا، وإلا اعمل حاجة تانية.',
  sections: [
    {
      h: 'القرار في الكود',
      p: 'في الحياة بتاخد قرارات بشروط: لو الدنيا بتمطر خد شمسية، وإلا متخدهاش. الكود بيعمل نفس الحاجة بالظبط: بتكتب شرط، والكمبيوتر بينفّذ الكتلة اللي تحت الشرط لو الشرط طلع صح، وبيتخطاها لو طلع غلط.',
      code: 'is_raining = True\nif is_raining:\n    print("خد الشمسية")'
    },
    {
      h: 'if و elif و else',
      p: 'الكود بيتقري من فوق لتحت، وأول شرط يتحقق هو اللي بيتنفّذ والباقي بيتخطى. <code>elif</code> معناها «وإلا لو»، و<code>else</code> معناها «ولا حاجة من اللي فوق». في المثال: 75 مش أكبر من 90، فبيروح لـ elif ويلاقيها أكبر من 50 فيطبع «ناجح» ويقف.',
      code: 'degree = 75\nif degree >= 90:\n    print("امتياز")\nelif degree >= 50:\n    print("ناجح")\nelse:\n    print("راسب")'
    },
    {
      h: 'النقطتين والإزاحة',
      p: 'كل شرط بينتهي بنقطتين <code>:</code>، والسطور اللي جواه لازم تكون مزاحة (4 مسافات). الإزاحة في بايثون مش تزيين، هي اللي بتحدد الكتلة. السطر اللي مش مزاح بيتنفّذ في كل الحالات.',
      code: 'score = 40\nif score >= 50:\n    print("ناجح")\nprint("التصحيح خلص")'
    },
    {
      h: 'المقارنة والربط',
      p: '<code>==</code> يساوي، <code>!=</code> لا يساوي، و<code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code> للمقارنة. وتربط شروط بـ <code>and</code> (لازم الاتنين) و<code>or</code> (يكفي واحد) و<code>not</code> (النفي).',
      code: 'age = 20\nhas_id = True\nif age >= 18 and has_id:\n    print("مسموح بالدخول")'
    },
    {
      h: 'أخطاء شائعة',
      p: 'أشهر غلطة: تكتب <code>=</code> بدل <code>==</code> جوه الشرط. الأول تعيين (بيحط قيمة)، والتاني مقارنة. كمان: نسيان النقطتين <code>:</code>، ونسيان الإزاحة، ومقارنة نص برقم زي <code>"18" == 18</code> (بتطلع False لأنهم نوعين مختلفين).'
    }
  ],
  example: {
    title: 'مثال: تصنيف درجة',
    code: 'degree = 68\nif degree >= 85:\n    print("ممتاز")\nelif degree >= 65:\n    print("جيد جدًا")\nelif degree >= 50:\n    print("ناجح")\nelse:\n    print("راسب")',
    note: 'جرّب تغيّر الرقم لـ 40 و 90 وشوف الترتيب بيفرق إزاي.'
  },
  exercises: [
    {
      id: 'py-02-ex1',
      prompt: 'لو <code>grade</code> أكبر من أو يساوي 50 اطبع <code>ناجح</code>، غير كده اطبع <code>راسب</code>. القيمة الحالية 75.',
      starter: 'grade = 75\n# اكتب الشرط\n',
      expected: 'ناجح',
      hint: 'السطر الأول <code>if grade >= 50:</code> وبعده سطر بعيد بـ 4 مسافات.',
      solution: 'grade = 75\nif grade >= 50:\n    print("ناجح")\nelse:\n    print("راسب")'
    },
    {
      id: 'py-02-ex2',
      prompt: 'عندك <code>n = 7</code>. اطبع <code>زوجي</code> لو الرقم يقبل القسمة على 2، وإلا اطبع <code>فردي</code>.',
      starter: 'n = 7\n# باقي القسمة بـ %\n',
      expected: 'فردي',
      hint: 'باقي القسمة: <code>n % 2 == 0</code> معناها زوجي.',
      solution: 'n = 7\nif n % 2 == 0:\n    print("زوجي")\nelse:\n    print("فردي")'
    },
    {
      id: 'py-02-ex3',
      prompt: 'عندك ثلاثة أرقام <code>a</code> و<code>b</code> و<code>c</code>. اطبع أكبر واحد فيهم.',
      starter: 'a = 12\nb = 45\nc = 30\n# اطبع الأكبر\n',
      expected: '45',
      hint: 'تقدر تقارن بـ <code>if a >= b and a >= c</code>، أو تستخدم <code>max(a, b, c)</code>.',
      solution: 'a = 12\nb = 45\nc = 30\nif a >= b and a >= c:\n    print(a)\nelif b >= c:\n    print(b)\nelse:\n    print(c)'
    },
    {"id": "py-02-ex4", "prompt": "مهمة تنفيذ: متغير <code>score</code> قيمته 68. اطبع <code>ناجح</code> لو 50 أو أكتر، و<code>راسب</code> غير كده.", "starter": "score = 68\n# شرط واحد\n", "expected": "ناجح", "hint": "<code>if score >= 50:</code> ثم اطبع، ومعاها <code>else</code>.", "solution": "score = 68\nif score >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")"}
  ],
  quiz: [
    {
      q: 'إيه الفرق بين <code>=</code> و<code>==</code>؟',
      options: ['مفيش فرق', '<code>=</code> تعيين قيمة، <code>==</code> مقارنة', '<code>=</code> مقارنة، <code>==</code> تعيين', 'الاتنين للمقارنة'],
      answer: 1,
      explain: '<b>=</b> بتحط قيمة في متغير، و<b>==</b> بتسأل: هل القيمتين متساويتين؟'
    },
    {
      q: 'إيه اللي هيطبعه الكود ده؟ <code>x = 10; if x &gt; 5: print("كبير")</code>',
      options: ['مفيش حاجة', 'كبير', 'خطأ في الكود', 'True'],
      answer: 1,
      explain: 'الشرط <b>x &gt; 5</b> صحيح، فالسطر اللي جوه الـ if بيتنفّذ.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الكود هياخد قرار",
        "lead": "الشرط بيخلي البرنامج يختار طريق واحد بس.",
        "code": "score = 45\nif score >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "ناجح",
            "راسب",
            "الاتنين",
            "خطأ"
        ],
        "answer": 1,
        "wrongHint": "45 أصغر من 50، فالشرط الأول مش صحيح وبنروح للـ else."
    },
    {
        "type": "run",
        "title": "جرّب غيّر الرقم",
        "lead": "غيّر 45 لـ 70 وشغّل تاني — النتيجة هتتغير.",
        "code": "score = 70\nif score >= 50:\n    print(\"ناجح\")\nelse:\n    print(\"راسب\")",
        "after": "الإزاحة (المسافة البادئة) هي اللي بتحدد الكود اللي جوه الشرط. 4 مسافات قاعدة تنسيق شائعة في بايثون — مش رقم بايثون نفسها بتفرضه، المهم إن الإزاحة تكون متسقة في نفس البلوك."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب شرط يطبع «زوجي» لو الرقم يقبل القسمة على 2، وإلا «فردي».",
        "task": "استخدم % 2 == 0.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: if n % 2 == 0: print(\"زوجي\") else: print(\"فردي\") مع الإزاحة."
    },
    {
        "type": "edit",
        "title": "دورك: ناجح",
        "lead": "من غير مساعدة: خلي البرنامج يطبع النتيجة المطلوبة.",
        "ex": "py-02-ex1",
        "task": "المطلوب كلمة واحدة بالظبط.",
        "starter": "# اكتب هنا\n",
        "expected": "ناجح",
        "hint": "الدرجة أعلى من أو تساوي 50، فاطبع «ناجح»."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>if / elif / else</b> بتختار طريق واحد حسب الشرط.</li><li>الإزاحة هي اللي بتحدد البلوك اللي جوه الشرط — و4 مسافات قاعدة تنسيق شائعة (مش شرط من بايثون)، والأهم إنها تكون متسقة.</li><li>المقارنة بـ <code>== != &gt; &lt; &gt;= &lt;=</code>، والربط بـ <code>and / or / not</code>.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 03 */
{
  id: 'py-03',
  title: 'الحلقات والتكرار',
  level: 'مبتدئ',
  minutes: 14,
  goal: 'تكرّر نفس الشغل على مجموعة قيم من غير ما تكرر الكود بإيدك.',
  sections: [
    {
      h: 'ليه محتاجين تكرار',
      p: 'تخيّل عندك 30 طالب وعايز تطبع اسم كل واحد. من غير تكرار هتكتب 30 سطر <code>print</code>، ولو غيّرت الرسالة هتعدّلهم كلهم بإيدك. الحلقة بتخليك تكتب السطر مرة واحدة وتقول للكمبيوتر: نفّذه على كل عنصر في المجموعة.',
      code: 'students = ["أحمد", "منى", "سارة"]\nfor name in students:\n    print("أهلاً", name)'
    },
    {
      h: 'for مع range',
      p: '<code>for</code> معناها: كرّر اللي جوه الحلقة لكل عنصر في المجموعة. و<code>range</code> بتولّد أرقام: <code>range(5)</code> بتطلع 0 1 2 3 4 (الرقم الأخير مش داخل)، <code>range(1, 6)</code> من 1 لـ 5، و<code>range(2, 11, 2)</code> بخطوة 2 يعني 2 4 6 8 10.',
      code: 'for i in range(1, 4):\n    print(i)'
    },
    {
      h: 'الإزاحة هي اللي بتحدد اللي بيتكرر',
      p: 'السطر اللي مزاح لجوه (4 مسافات) هو اللي بيتكرر. أول سطر مش مزاح بيتنفّذ مرة واحدة بس. لو نسيت الإزاحة بايثون هتطلع لك خطأ <code>IndentationError</code>.',
      code: 'for i in range(1, 4):\n    print("جوه الحلقة", i)\nprint("بره الحلقة")'
    },
    {
      h: 'while: كرّر طول ما الشرط صح',
      p: 'بتفضل تلف طول ما الشرط صح. لازم يكون فيه حاجة جوه الحلقة بتقرّبك من نهاية الشرط (زي <code>count = count - 1</code>)، وإلا هتلف للأبد. حلقة ما بتخلصش بتجمّد البرنامج.',
      code: 'count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint("انطلق!")'
    },
    {
      h: 'أمر break وأمر continue',
      p: '<code>break</code> تخرج من الحلقة خلاص، و<code>continue</code> تتخطى اللفة الحالية وتكمل اللي بعدها. في المثال: عند 4 بيقف خلاص، والأرقام الزوجية بتتخطى، فاللي بيطبع 1 ثم 3.',
      code: 'for i in range(1, 10):\n    if i == 4:\n        break\n    if i % 2 == 0:\n        continue\n    print(i)'
    }
  ],
  example: {
    title: 'مثال: مجموع الأرقام من 1 لـ 10',
    code: 'total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(f"المجموع = {total}")',
    note: 'نفس النتيجة باختصار: <code>sum(range(1, 11))</code>.'
  },
  exercises: [
    {
      id: 'py-03-ex1',
      prompt: 'اطبع الأرقام من 1 لـ 5، كل رقم في سطر لوحده.',
      starter: '# استخدم for مع range\n',
      expected: '1\n2\n3\n4\n5',
      hint: '<code>range(1, 6)</code> بيوصل لـ 5 لأن الحد الأخير مش داخل.',
      solution: 'for i in range(1, 6):\n    print(i)'
    },
    {
      id: 'py-03-ex2',
      prompt: 'اطبع مجموع الأعداد الزوجية من 1 لـ 20.',
      starter: 'total = 0\n# لف على الأرقام واجمع الزوجي\nprint(total)\n',
      expected: '110',
      hint: 'اختبر <code>i % 2 == 0</code> جوه الحلقة وزوّد على <code>total</code>.',
      solution: 'total = 0\nfor i in range(1, 21):\n    if i % 2 == 0:\n        total = total + i\nprint(total)'
    },
    {
      id: 'py-03-ex3',
      prompt: 'اطبع جدول ضرب 3 من 1 لـ 5، كل سطر بالشكل ده بالظبط: <code>3 * 1 = 3</code>',
      starter: 'for i in range(1, 6):\n    print(i)\n',
      expected: '3 * 1 = 3\n3 * 2 = 6\n3 * 3 = 9\n3 * 4 = 12\n3 * 5 = 15',
      hint: '<code>print(f"3 * {i} = {3 * i}")</code>',
      solution: 'for i in range(1, 6):\n    print(f"3 * {i} = {3 * i}")'
    },
    {"id": "py-03-ex4", "prompt": "مهمة تنفيذ: اطبع مجموع الأرقام من 1 لـ 5 بحلقة (بدون دالة sum).", "starter": "total = 0\nfor i in range(1, 6):\n    # اجمع\n    pass\nprint(total)\n", "expected": "15", "hint": "جوه الحلقة: <code>total = total + i</code>.", "solution": "total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)"}
  ],
  quiz: [
    {
      q: 'كام لفة هتعملها <code>for i in range(3)</code>؟',
      options: ['2', '3', '4', 'حسب الشرط'],
      answer: 1,
      explain: 'القيم 0 و1 و2، يعني <b>3</b> لفات. <code>range(n)</code> بيبدأ من صفر وبيقف قبل n.'
    },
    {
      q: 'إمتى نستخدم <code>while</code> بدل <code>for</code>؟',
      options: ['لما نعرف عدد اللفات مقدمًا', 'لما التكرار يعتمد على شرط بيتغيّر', 'الاتنين نفس الحاجة', 'لما نلف على قائمة'],
      answer: 1,
      explain: '<b>for</b> لما تعرف المجموعة أو العدد، و<b>while</b> لما التوقف يعتمد على شرط بيتغيّر أثناء التشغيل.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "range بتبدأ منين؟",
        "lead": "range(1, 4) بتبدأ من 1 وتقف قبل 4.",
        "code": "for i in range(1, 4):\n    print(i)",
        "question": "إيه اللي هيطلع؟",
        "options": [
                "الأرقام 1 و2 و3، كل واحد في سطر",
                "الأرقام 1 و2 و3 و4، كل واحد في سطر",
                "الأرقام 0 و1 و2 و3",
                "الرقم 4 بس"
            ],
        "answer": 0,
        "wrongHint": "النهاية مش بتتحسب: range(1, 4) بتدي 1 و2 و3."
    },
    {
        "type": "run",
        "title": "جمع بحلقة",
        "lead": "الحلقة بتجمع الأرقام من 1 لـ 5 في متغير واحد.",
        "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
        "after": "total += i معناها total = total + i، وبتتكرر في كل لفة."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع الأرقام من 1 لـ 3 بحلقة for.",
        "task": "حلقة + print جوه الحلقة.",
        "starter": "",
        "check": "nonempty",
        "hint": "for i in range(1, 4): وبعدها print(i) بإزاحة."
    },
    {
        "type": "edit",
        "title": "دورك: 1 لـ 5",
        "lead": "من غير مساعدة: اطبع الأرقام المطلوبة سطر لكل رقم.",
        "ex": "py-03-ex1",
        "task": "كل رقم في سطر.",
        "starter": "# اكتب هنا\n",
        "expected": "1\n2\n3\n4\n5",
        "hint": "range(1, 6) بتدي 1 لـ 5."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>for</b> بتلف على مدى أو قائمة، و<b>while</b> بتلف طول ما الشرط صح.</li><li><code>range(start, stop)</code> بتقف قبل stop.</li><li>الإزاحة بتحدد اللي بيتكرر، و<b>break</b> بتخرج من الحلقة فورًا.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 04 */
{
  id: 'py-04',
  title: 'الدوال',
  level: 'متوسط',
  minutes: 15,
  goal: 'تجمّع كود في دالة تستدعيها بالاسم، وتاخد مدخلات وترجّع نتيجة.',
  sections: [
    {
      h: 'تعريف الدالة واستدعاؤها',
      p: 'الدالة كتلة كود ليها اسم. بتعرّفها بـ <code>def</code>، وبتشغّلها لما تنادي عليها. الكود اللي جوه الدالة مش بيتنفّذ غير لما تنادي عليها.',
      code: 'def greet():\n    print("أهلاً بيك")\n\ngreet()\ngreet()'
    },
    {
      h: 'المعاملات و return',
      p: 'المعاملات (parameters) هي المدخلات بين الأقواس. <code>return</code> بترجّع قيمة للمكان اللي ناديت منه، وبعدها الدالة بتخلص. الفرق بين <code>print</code> و<code>return</code> مهم: الأول بيطبع على الشاشة، والتاني بيرجّع قيمة تستخدمها.',
      code: 'def add(a, b):\n    return a + b\n\nresult = add(3, 4)\nprint(result)\nprint(result * 2)'
    },
    {
      h: 'قيمة افتراضية',
      p: 'لو حطيت قيمة للمعامل في التعريف، يبقى اختياري. <code>def greet(name="صديقي")</code> تشتغل من غير ما تبعت حاجة.',
      code: 'def greet(name="صديقي"):\n    return "أهلاً " + name\n\nprint(greet())\nprint(greet("سارة"))'
    },
    {
      h: 'النطاق (scope)',
      p: 'المتغير اللي جوه الدالة مش بيتشاف برّاها. لو عايز القيمة تخرج، رجّعها بـ <code>return</code>.'
    }
  ],
  example: {
    title: 'مثال: دالة حساب الضريبة',
    code: 'def with_tax(price, rate=0.14):\n    return round(price * (1 + rate), 2)\n\nprint(with_tax(100))\nprint(with_tax(100, 0.05))',
    note: '<code>round(x, 2)</code> بتقرّب لرقمين عشريين.'
  },
  exercises: [
    {
      id: 'py-04-ex1',
      prompt: 'اكتب دالة <code>square(x)</code> ترجّع مربع الرقم، واطبع <code>square(7)</code>.',
      starter: 'def square(x):\n    # ارجّع المربع\n    pass\n\nprint(square(7))\n',
      expected: '49',
      hint: 'المربع = <code>x * x</code>. متنساش <code>return</code> مش <code>print</code>.',
      solution: 'def square(x):\n    return x * x\n\nprint(square(7))'
    },
    {
      id: 'py-04-ex2',
      prompt: 'اكتب دالة <code>greet(name="صديقي")</code> ترجّع <code>أهلاً</code> + مسافة + الاسم. اطبع ناتج <code>greet()</code> وناتج <code>greet("سارة")</code> كل واحد في سطر.',
      starter: 'def greet(name="صديقي"):\n    pass\n\nprint(greet())\nprint(greet("سارة"))\n',
      expected: 'أهلاً صديقي\nأهلاً سارة',
      hint: 'القيمة الافتراضية بتتكتب في التعريف نفسه: <code>def greet(name="صديقي"):</code>',
      solution: 'def greet(name="صديقي"):\n    return "أهلاً " + name\n\nprint(greet())\nprint(greet("سارة"))'
    },
    {
      id: 'py-04-ex3',
      prompt: 'اكتب دالة <code>average(numbers)</code> تاخد قائمة أرقام وترجّع متوسطها، واطبع ناتج <code>average([10, 20, 30])</code>.',
      starter: 'def average(numbers):\n    pass\n\nprint(average([10, 20, 30]))\n',
      expected: '20.0',
      hint: 'المتوسط = <code>sum(numbers) / len(numbers)</code>. القسمة في بايثون بترجّع float فالناتج 20.0.',
      solution: 'def average(numbers):\n    return sum(numbers) / len(numbers)\n\nprint(average([10, 20, 30]))'
    },
    {"id": "py-04-ex4", "prompt": "مهمة تنفيذ: اكتب دالة <code>area(w, h)</code> بترجّع المساحة، واطبع مساحة 4×5.", "starter": "def area(w, h):\n    # ارجع المساحة\n    pass\n\nprint(area(4, 5))\n", "expected": "20", "hint": "جوه الدالة: <code>return w * h</code>.", "solution": "def area(w, h):\n    return w * h\n\nprint(area(4, 5))"}
  ],
  quiz: [
    {
      q: 'إيه الفرق بين <code>print</code> و<code>return</code> جوه دالة؟',
      options: ['مفيش فرق', 'print بتطبع، return بترجّع قيمة للمستدعي', 'return بتطبع بس', 'print بتوقف الدالة'],
      answer: 1,
      explain: '<b>print</b> بتكتب على الشاشة وخلاص. <b>return</b> بتخرج قيمة تقدر تخزّنها أو تحسب بيها.'
    },
    {
      q: 'دالة من غير <code>return</code> بترجّع إيه؟',
      options: ['0', 'None', 'خطأ', 'آخر قيمة جواها'],
      answer: 1,
      explain: 'أي دالة من غير <code>return</code> بترجّع <b>None</b> تلقائيًا.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الدالة بترجّع قيمة",
        "lead": "الدالة بتاخد مدخل، وترجّع ناتج بـ return.",
        "code": "def double(x):\n    return x * 2\n\nprint(double(5))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "10",
            "5",
            "double",
            "None"
        ],
        "answer": 0,
        "wrongHint": "double(5) بترجّع 5 * 2 = 10، وprint بتطبع الناتج."
    },
    {
        "type": "run",
        "title": "قيمة افتراضية",
        "lead": "تقدر تحط قيمة افتراضية للمعامل، فلو مناديتهوش يشتغل بيها.",
        "code": "def greet(name=\"صديقي\"):\n    return \"أهلاً \" + name\n\nprint(greet())\nprint(greet(\"سارة\"))",
        "after": "أول نداء استخدم القيمة الافتراضية، والتاني استخدم اللي اتبعتله."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل دالة اسمها square ترجّع مربع الرقم، واطبع square(4).",
        "task": "def + return + print.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: def square(n): return n * n ثم print(square(4))."
    },
    {
        "type": "edit",
        "title": "دورك: 49",
        "lead": "من غير مساعدة: اطبع الناتج المطلوب باستخدام دالة.",
        "ex": "py-04-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "# اكتب هنا\n",
        "expected": "49",
        "hint": "مربع 7 = 49، والدالة بترجّع الناتج وبعدين print."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>def</b> بتعرّف دالة، و<b>return</b> بترجّع الناتج.</li><li>المعاملات بتتمرر بين الأقواس، وليها قيم افتراضية لو حبيت.</li><li>المتغير اللي جوه الدالة (scope) مش بيطلع برّه.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 05 */
{
  id: 'py-05',
  title: 'القوائم والقواميس',
  level: 'متوسط',
  minutes: 16,
  goal: 'تخزّن مجموعات بيانات وتوصل لأي عنصر فيها وتعدّله.',
  sections: [
    {
      h: 'القائمة list',
      p: 'القائمة بتشيل عناصر مرتّبة، والترقيم يبدأ من صفر. <code>append</code> بتضيف في الآخر، و<code>len</code> بتقولك العدد. التقطيع <code>[1:3]</code> بياخد من العنصر 1 لحد قبل 3.',
      code: 'fruits = ["تفاح", "موز", "عنب"]\nprint(fruits[0])\nprint(fruits[-1])\nfruits.append("مانجا")\nprint(len(fruits))'
    },
    {
      h: 'اللف على قائمة',
      p: 'أسهل طريقة تعدّي على كل العناصر. ولو محتاج الترتيب كمان استخدم <code>enumerate</code>.',
      code: 'degrees = [70, 90, 55]\ntotal = 0\nfor d in degrees:\n    total = total + d\nprint(total / len(degrees))'
    },
    {
      h: 'القاموس dict',
      p: 'القاموس بيخزّن مفتاح وقيمة. بتوصل للقيمة بالمفتاح مش بالترتيب. مفيد جدًا لتمثيل سجل واحد زي بيانات طالب.',
      code: 'student = {"name": "منى", "age": 21}\nprint(student["name"])\nstudent["age"] = 22\nprint(student["age"])'
    },
    {
      h: 'الفرق ببساطة',
      p: 'القائمة لما الترتيب مهم أو عندك عناصر متكررة. القاموس لما تحتاج تدوّر على حاجة باسمها بسرعة.'
    }
  ],
  example: {
    title: 'مثال: أعلى درجة',
    code: 'degrees = [70, 92, 55, 88]\nprint(f"أعلى درجة: {max(degrees)}")\nprint(f"المتوسط: {sum(degrees) / len(degrees)}")',
    note: 'في بايثون دوال جاهزة: <code>max</code> و<code>min</code> و<code>sum</code> و<code>len</code>.'
  },
  exercises: [
    {
      id: 'py-05-ex1',
      prompt: 'عندك <code>fruits</code>. اطبع أول عنصر في سطر، وآخر عنصر في سطر تاني.',
      starter: 'fruits = ["تفاح", "موز", "عنب"]\n# اطبع الأول ثم الأخير\n',
      expected: 'تفاح\nعنب',
      hint: 'آخر عنصر تقدر توصله بـ <code>fruits[-1]</code> من غير ما تحسب الطول.',
      solution: 'fruits = ["تفاح", "موز", "عنب"]\nprint(fruits[0])\nprint(fruits[-1])'
    },
    {
      id: 'py-05-ex2',
      prompt: 'عندك <code>nums = [1, 2, 3]</code>. ضيف 4 في الآخر، واطبع طول القائمة بعد الإضافة.',
      starter: 'nums = [1, 2, 3]\n# ضيف 4 واطبع الطول\n',
      expected: '4',
      hint: '<code>nums.append(4)</code> بعدين <code>print(len(nums))</code>.',
      solution: 'nums = [1, 2, 3]\nnums.append(4)\nprint(len(nums))'
    },
    {
      id: 'py-05-ex3',
      prompt: 'عندك قاموس <code>student</code>. اطبع الاسم والعمر في سطر واحد بالشكل: <code>منى 21</code>',
      starter: 'student = {"name": "منى", "age": 21}\n# اطبع الاسم والعمر\n',
      expected: 'منى 21',
      hint: '<code>print(f"{student[\'name\']} {student[\'age\']}")</code> — أو خزّن القيمتين في متغيرين الأول.',
      solution: 'student = {"name": "منى", "age": 21}\nprint(f"{student[\'name\']} {student[\'age\']}")'
    },
    {"id": "py-05-ex4", "prompt": "مهمة تنفيذ: قائمة <code>scores = [70, 90, 55]</code>. اطبع أعلى درجة وأقل درجة في سطرين.", "starter": "scores = [70, 90, 55]\n# اطبع الأعلى والأقل\n", "expected": "90\n55", "hint": "استخدم <code>max(scores)</code> و<code>min(scores)</code>.", "solution": "scores = [70, 90, 55]\nprint(max(scores))\nprint(min(scores))"}
  ],
  quiz: [
    {
      q: 'إيه ناتج <code>len([10, 20, 30, 40])</code>؟',
      options: ['3', '4', '40', 'خطأ'],
      answer: 1,
      explain: '<b>len</b> بترجّع عدد العناصر، وهنا 4 عناصر.'
    },
    {
      q: 'لو <code>d = {"a": 1}</code>، إيه اللي يحصل مع <code>print(d[0])</code>؟',
      options: ['يطبع 1', 'يطبع a', 'KeyError', 'يطبع None'],
      answer: 2,
      explain: 'القاموس بيتوصل بالمفتاح مش بالترتيب، والمفتاح <b>0</b> مش موجود، فبيطلع <b>KeyError</b>.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "القائمة بتتحفظ بالترتيب",
        "lead": "القائمة (list) عناصر مرتّبة، وبتوصل للعنصر برقمه بدءًا من صفر.",
        "code": "fruits = [\"تفاح\", \"عنب\", \"موز\"]\nprint(fruits[0])\nprint(fruits[-1])",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "تفاح ثم موز",
            "تفاح ثم عنب",
            "موز ثم تفاح",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "الرقم 0 أول عنصر، والرقم -1 آخر عنصر."
    },
    {
        "type": "run",
        "title": "القاموس بالمفتاح",
        "lead": "القاموس (dict) بتربط مفتاح بقيمة، وبتوصل للقيمة باسم المفتاح مش برقمه.",
        "code": "student = {\"name\": \"منى\", \"age\": 21}\nprint(student[\"name\"], student[\"age\"])\nfor key in student:\n    print(key, \"->\", student[key])",
        "after": "اللف على القاموس بيديك المفاتيح، وstudent[key] بتديك القيمة."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل قائمة فيها 3 أسماء واطبع طولها وكل اسم في سطر.",
        "task": "قائمة + len + حلقة.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: names = [\"أ\", \"ب\", \"ج\"] ثم print(len(names)) ثم for n in names: print(n)."
    },
    {
        "type": "edit",
        "title": "دورك: أول وآخر عنصر",
        "lead": "من غير مساعدة: اطبع المطلوب بالظبط.",
        "ex": "py-05-ex1",
        "task": "أول عنصر في سطر، وآخر عنصر في سطر.",
        "starter": "# اكتب هنا\n",
        "expected": "تفاح\nعنب",
        "hint": "fruits[0] و fruits[-1]، كل واحد في print لوحده."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>list</b> مرتّبة وبالرقم: <code>[0]</code> أول عنصر، <code>[-1]</code> آخر عنصر.</li><li><b>dict</b> بالمفتاح: <code>d[\"name\"]</code>، واللف بيديك المفاتيح.</li><li><code>len()</code> بتديك عدد العناصر في الاتنين.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 06 */
{
  id: 'py-06',
  title: 'الأخطاء والاستثناءات',
  level: 'متوسط',
  minutes: 15,
  goal: 'تتعامل مع الأخطاء من غير ما البرنامج يقع، وتفهم رسالة الخطأ.',
  sections: [
    {
      h: 'try / except',
      p: 'حط الكود اللي ممكن يفشل جوه <code>try</code>، ولو حصل خطأ هيقفز لـ <code>except</code> بدل ما البرنامج يقع.',
      code: 'try:\n    number = int("abc")\nexcept ValueError:\n    print("القيمة مش رقم صحيح")'
    },
    {
      h: 'أنواع الأخطاء الشائعة',
      p: '<code>ValueError</code> قيمة غلط للنوع، <code>ZeroDivisionError</code> قسمة على صفر، <code>KeyError</code> مفتاح مش موجود، <code>IndexError</code> فهرس خارج القائمة، <code>TypeError</code> نوع مش مناسب للعملية، و<code>NameError</code> اسم مش معرّف.'
    },
    {
      h: 'finally مع else',
      p: '<code>else</code> بيتنفّذ لو مفيش خطأ، و<code>finally</code> بيتنفّذ في كل الحالات — مناسب لإغلاق ملف أو تنظيف.',
      code: 'try:\n    x = 10 / 2\nexcept ZeroDivisionError:\n    print("مش هينفع")\nelse:\n    print(f"النتيجة {x}")\nfinally:\n    print("انتهى")'
    },
    {
      h: 'لما تعمل raise',
      p: 'لو الدالة استلمت قيمة مرفوضة، ارفع خطأ بنفسك بـ <code>raise ValueError("رسالة")</code>. أوضح بكتير من ما ترجّع None وتخلّي الخطأ يظهر بعيد.',
      code: 'def check_age(age):\n    if age < 0:\n        raise ValueError("العمر ما ينفعش يكون سالب")\n    return age'
    },
    {
      h: 'قاعدة مهمة',
      p: 'ما تستخدمش <code>except:</code> لوحدها أو <code>except Exception</code> وهي بتخفي كل حاجة، لأنك هتخفي أخطاء حقيقية في كودك. حدد النوع اللي مستني تتقبله.'
    }
  ],
  example: {
    title: 'مثال: قسمة آمنة',
    code: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))',
    note: 'لاحظ إن الدالة رجّعت None بدل ما تقع.'
  },
  exercises: [
    {
      id: 'py-06-ex1',
      prompt: 'حاول تحوّل النص <code>"abc"</code> لعدد. لو حصل خطأ، اطبع <code>قيمة غير صالحة</code>.',
      starter: 'text = "abc"\n# try / except\n',
      expected: 'قيمة غير صالحة',
      hint: 'الخطأ المتوقع هنا <code>ValueError</code> من دالة <code>int</code>.',
      solution: 'text = "abc"\ntry:\n    int(text)\nexcept ValueError:\n    print("قيمة غير صالحة")'
    },
    {
      id: 'py-06-ex2',
      prompt: 'حاول تقسم 10 على 0، ولو حصل خطأ اطبع <code>لا يمكن القسمة على صفر</code>.',
      starter: 'a = 10\nb = 0\n# try / except\n',
      expected: 'لا يمكن القسمة على صفر',
      hint: 'الخطأ اسمه <code>ZeroDivisionError</code>.',
      solution: 'a = 10\nb = 0\ntry:\n    print(a / b)\nexcept ZeroDivisionError:\n    print("لا يمكن القسمة على صفر")'
    },
    {
      id: 'py-06-ex3',
      prompt: 'اكتب دالة <code>check_age(age)</code> ترفع <code>ValueError</code> لو العمر أقل من صفر. بعدين ناديها بـ <code>-5</code> جوه try/except واطبع <code>عمر غير صحيح</code>.',
      starter: 'def check_age(age):\n    pass\n\ntry:\n    check_age(-5)\nexcept ValueError:\n    print("عمر غير صحيح")\n',
      expected: 'عمر غير صحيح',
      hint: 'جوه الدالة: <code>if age < 0: raise ValueError("...")</code>',
      solution: 'def check_age(age):\n    if age < 0:\n        raise ValueError("العمر سالب")\n    return age\n\ntry:\n    check_age(-5)\nexcept ValueError:\n    print("عمر غير صحيح")'
    },
    {"id": "py-06-ex4", "prompt": "مهمة تنفيذ: حوّل النص <code>\"abc\"</code> لرقم بـ <code>int()</code> جوه try/except ValueError، واطبع <code>قيمة غير صالحة</code> لو حصل خطأ.", "starter": "try:\n    print(int(\"abc\"))\nexcept ValueError:\n    # اطبع الرسالة\n    pass\n", "expected": "قيمة غير صالحة", "hint": "جوه except اطبع الرسالة بالظبط.", "solution": "try:\n    print(int(\"abc\"))\nexcept ValueError:\n    print(\"قيمة غير صالحة\")"}
  ],
  quiz: [
    {
      q: 'إيه نوع الخطأ في <code>int("مرحبا")</code>؟',
      options: ['TypeError', 'ValueError', 'NameError', 'KeyError'],
      answer: 1,
      explain: 'النوع صح (نص) لكن القيمة مش قابلة للتحويل، فالخطأ <b>ValueError</b>.'
    },
    {
      q: 'ليه ما نكتبش <code>except:</code> لوحدها؟',
      options: ['بطيئة', 'بتخفي كل الأخطاء حتى أخطاء الكود نفسه', 'مش موجودة في بايثون', 'مش شغالة مع الدوال'],
      answer: 1,
      explain: 'الـ <b>except</b> الفاضي بيمسك كل حاجة، فبتضيع أخطاء برمجتك الحقيقية ومش بتعرف إن فيه مشكلة.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الكود مش هيقع",
        "lead": "try/except بتمسك الخطأ وتكمّل بدل ما البرنامج يقف.",
        "code": "try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"قسمة على صفر\")",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "قسمة على صفر",
            "خطأ ووقف البرنامج",
            "10",
            "0"
        ],
        "answer": 0,
        "wrongHint": "القسمة على صفر بترمي ZeroDivisionError، والـ except بتمسكها."
    },
    {
        "type": "run",
        "title": "finally بتشتغل دايمًا",
        "lead": "شغّل وشوف ترتيب التنفيذ: try ثم except ثم finally.",
        "code": "try:\n    x = int(\"abc\")\nexcept ValueError as e:\n    print(\"خطأ في التحويل\")\nfinally:\n    print(\"خلصنا\")",
        "after": "finally بتشتغل سواء حصل خطأ أو لأ — مفيدة للتنظيف."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب try/except يمسك ValueError ويطبع رسالة من عندك.",
        "task": "حاول تحويل نص مش رقم، وامسك الخطأ.",
        "starter": "",
        "check": "nonempty",
        "hint": "try: int(\"x\") وبعدها except ValueError: print(\"...\")."
    },
    {
        "type": "edit",
        "title": "دورك: رسالة الخطأ",
        "lead": "من غير مساعدة: اطبع الرسالة المطلوبة بالظبط.",
        "ex": "py-06-ex1",
        "task": "المطلوب سطر واحد.",
        "starter": "# اكتب هنا\n",
        "expected": "قيمة غير صالحة",
        "hint": "امسك الخطأ واطبع الرسالة المطلوبة."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>try/except</b> بتمسك خطأ متوقع وتكمّل.</li><li><b>finally</b> بتشتغل في كل الحالات.</li><li><b>raise</b> بترفع خطأ بنفسك لما المدخل مش منطقي.</li></ul>"
    }
]}
,

/* ---------------------------------------------------------------- 07 */
{
  id: 'py-07',
  title: 'الملفات: قراءة وكتابة',
  level: 'متوسط',
  minutes: 14,
  goal: 'تقرأ بيانات من ملف وتكتب نتائج فيه، وتقفل الملف صح.',
  sections: [
    {
      h: 'ليه محتاجين ملفات',
      p: 'المتغيرات بتعيش في الذاكرة وبس: أول ما البرنامج يقفل أو الصفحة تتقفل، كل حاجة بتضيع. الملف بيحفظ البيانات على الجهاز، فتقدر تقراها تاني بعد يوم أو شهر، أو تبعت ملف فيه نتائج لحد تاني.',
      code: 'text = "سطر أول\\nسطر تاني\\n"\nprint(text)'
    },
    {
      h: 'فتح ملف وقراءته',
      p: 'دالة <code>open</code> بتفتح ملف وبترجّع كائن بيتقرا منه. الوضع <code>"r"</code> للقراءة، <code>"w"</code> للكتابة (بيمسح الملف القديم ويبدأ من الأول)، و<code>"a"</code> للإضافة في آخر الملف. و<code>with</code> بتقفل الملف لوحدها حتى لو حصل خطأ في النص.',
      code: 'with open("data.txt", "w", encoding="utf-8") as f:\n    f.write("سطر أول\\n")\n    f.write("سطر تاني\\n")\n\nwith open("data.txt", "r", encoding="utf-8") as f:\n    print(f.read())'
    },
    {
      h: 'قراءة سطر بسطر',
      p: 'لو الملف كبير، اقراه سطر سطر بدل ما تحمّله كله مرة واحدة. كل سطر بييجي وفي آخره علامة السطر الجديد <code>\\n</code>، و<code>strip()</code> بتشيلها. من غير <code>strip</code> هتلاقي سطور فاضية في الطباعة، والأرقام مش هتتحوّل صح.',
      code: 'with open("data.txt", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())'
    },
    {
      h: 'الكتابة والإضافة',
      p: '<code>"w"</code> بيمسح كل اللي في الملف ويكتب من الأول، فخد بالك: لو فتحت ملف مهم بـ <code>"w"</code> هتخسر محتواه. <code>"a"</code> بتضيف في الآخر وتسيب القديم زي ما هو.',
      code: 'with open("log.txt", "a", encoding="utf-8") as f:\n    f.write("زيارة جديدة\\n")'
    },
    {
      h: 'دايمًا encoding="utf-8"',
      p: 'الملف مش بيخزّن حروف، بيخزّن بايتات، والـ encoding هو القاعدة اللي بتحوّل الحروف لبايتات والعكس. من غير <code>encoding="utf-8"</code> ممكن النص العربي يتقرأ رموز غريبة على جهاز تاني. خليها عادة في كل <code>open</code>.'
    }
  ],
  example: {
    title: 'مثال: كتابة أرقام وقراءتها',
    code: 'with open("numbers.txt", "w", encoding="utf-8") as f:\n    for n in [10, 20, 30]:\n        f.write(f"{n}\\n")\n\ntotal = 0\nwith open("numbers.txt", encoding="utf-8") as f:\n    for line in f:\n        total += int(line.strip())\nprint(total)',
    note: 'الملف بيتكتب في ذاكرة المتصفح، فبيختفي لما تقفل الصفحة.'
  },
  exercises: [
    {
      id: 'py-07-ex1',
      prompt: 'اكتب النص <code>مرحبا</code> في ملف اسمه <code>hello.txt</code>، وبعدين اقرا الملف واطبع محتواه.',
      starter: 'with open("hello.txt", "w", encoding="utf-8") as f:\n    f.write("مرحبا")\n# اقرا واطبع\n',
      expected: 'مرحبا',
      hint: 'افتح الملف تاني بوضع <code>"r"</code> واطبع <code>f.read()</code>.',
      solution: 'with open("hello.txt", "w", encoding="utf-8") as f:\n    f.write("مرحبا")\n\nwith open("hello.txt", encoding="utf-8") as f:\n    print(f.read())'
    },
    {
      id: 'py-07-ex2',
      prompt: 'الملف <code>lines.txt</code> فيه 3 أسطر. اطبع عدد الأسطر.',
      starter: 'with open("lines.txt", "w", encoding="utf-8") as f:\n    f.write("أ\\nب\\nج\\n")\n\n# اطبع عدد الأسطر\n',
      expected: '3',
      hint: '<code>readlines()</code> بترجّع قائمة، و<code>len()</code> بتقولك عدد عناصرها.',
      solution: 'with open("lines.txt", "w", encoding="utf-8") as f:\n    f.write("أ\\nب\\nج\\n")\n\nwith open("lines.txt", encoding="utf-8") as f:\n    print(len(f.readlines()))'
    },
    {
      id: 'py-07-ex3',
      prompt: 'الملف <code>nums.txt</code> فيه رقم في كل سطر. اطبع مجموع الأرقام.',
      starter: 'with open("nums.txt", "w", encoding="utf-8") as f:\n    f.write("10\\n20\\n30\\n")\n\n# اجمع واطبع\n',
      expected: '60',
      hint: 'كل سطر بييجي كنص، فحوّله بـ <code>int(line.strip())</code> قبل ما تجمعه.',
      solution: 'with open("nums.txt", "w", encoding="utf-8") as f:\n    f.write("10\\n20\\n30\\n")\n\ntotal = 0\nwith open("nums.txt", encoding="utf-8") as f:\n    for line in f:\n        total += int(line.strip())\nprint(total)'
    },
    {"id": "py-07-ex4", "prompt": "مهمة تنفيذ: اكتب ملف <code>note.txt</code> فيه سطرين، واقراه واطبع السطر الأول بس.", "starter": "with open(\"note.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سطر أول\\n\")\n    f.write(\"سطر تاني\\n\")\n\nwith open(\"note.txt\", encoding=\"utf-8\") as f:\n    # اطبع السطر الأول\n    pass\n", "expected": "سطر أول", "hint": "استخدم <code>f.readline().strip()</code>.", "solution": "with open(\"note.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سطر أول\\n\")\n    f.write(\"سطر تاني\\n\")\n\nwith open(\"note.txt\", encoding=\"utf-8\") as f:\n    print(f.readline().strip())"}
  ],
  quiz: [
    {
      q: 'إيه اللي بيعمله وضع <code>"w"</code> لما تفتح ملف موجود؟',
      options: ['يضيف في الآخر', 'بيمسح المحتوى ويبدأ من الأول', 'بيقرأ بس', 'بيمنع الكتابة'],
      answer: 1,
      explain: '<b>"w"</b> بيفتح للكتابة وبيمسح الملف القديم. للإضافة استخدم <b>"a"</b>.'
    },
    {
      q: 'ليه نستخدم <code>with open(...)</code> بدل <code>open(...)</code> لوحدها؟',
      options: ['أسرع', 'بتقفل الملف تلقائيًا حتى لو حصل خطأ', 'بتشتغل على الموبايل بس', 'مفيش فرق'],
      answer: 1,
      explain: 'بلوك <b>with</b> بيقفل الملف تلقائيًا، وده بيمنع ضياع بيانات أو ملفات مفتوحة.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الملف بيتقري إزاي؟",
        "lead": "بنفتح الملف وبعدين بنقراه. النص اللي جوه هو اللي بيتطبع.",
        "code": "# بنكتب الملف الأول بعدين نقراه\nwith open(\"test.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"مرحبا\")\n\nwith open(\"test.txt\", encoding=\"utf-8\") as f:\n    print(f.read())",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "مرحبا",
            "test.txt",
            "خطأ",
            "ولا حاجة"
        ],
        "answer": 0,
        "wrongHint": "read() بترجّع محتوى الملف كنص، وprint بتطبعه."
    },
    {
        "type": "run",
        "title": "سطر سطر",
        "lead": "الملف ممكن يتقري سطر سطر بدل ما تقراه كله مرة واحدة.",
        "code": "with open(\"lines.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سطر أول\\nسطر تاني\\n\")\n\nwith open(\"lines.txt\", encoding=\"utf-8\") as f:\n    for line in f:\n        print(line.strip())",
        "after": "strip() بتشيل علامة السطر الجديد من آخر كل سطر."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب ملف فيه كلمة، وبعدين اقراه واطبع محتواه.",
        "task": "open للكتابة ثم open للقراءة.",
        "starter": "",
        "check": "nonempty",
        "hint": "استخدم with open(\"...\", \"w\", encoding=\"utf-8\") وبعدها \"r\"."
    },
    {
        "type": "edit",
        "title": "دورك: مرحبا",
        "lead": "من غير مساعدة: اطبع محتوى المطلوب.",
        "ex": "py-07-ex1",
        "task": "المطلوب كلمة واحدة.",
        "starter": "# اكتب هنا\n",
        "expected": "مرحبا",
        "hint": "اكتب الكلمة في الملف واقراها واطبعها."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>with open(...)</b> بتفتح الملف وتقفله تلقائي.</li><li><code>\"w\"</code> كتابة (بتمسح القديم)، <code>\"a\"</code> إضافة، والقراءة الافتراضية.</li><li>حدّد <code>encoding=\"utf-8\"</code> دايمًا عشان العربي.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 08 */
{
  id: 'py-08',
  title: 'الكلاسات والبرمجة الكائنية',
  level: 'متقدم',
  minutes: 18,
  goal: 'تعمل نوع بيانات خاص بيك: كلاس فيه بيانات ودوال بتشتغل عليها.',
  sections: [
    {
      h: 'المشكلة: بيانات ودوال ليها علاقة',
      p: 'تخيّل عندك 100 طالب، لكل واحد اسم وسن ودرجات. لو خزّنتهم في قواميس منفصلة، هتكرر نفس الدوال (احسب المجموع، اطبع البطاقة) لكل واحد. الكلاس بيجمع البيانات والدوال اللي بتشتغل عليها في مكان واحد.',
      code: 'student = {"name": "منى", "age": 21}\nprint(student["name"])'
    },
    {
      h: 'الكلاس والكائن',
      p: 'الكلاس قالب، والكائن نسخة منه. <code>__init__</code> دالة بتشتغل تلقائيًا أول ما تعمل كائن جديد وبتحدد بياناته، و<code>self</code> هو الكائن نفسه جوه الكلاس. كل كائن ليه بياناته المستقلة.',
      code: 'class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def intro(self):\n        return f"أنا {self.name} وعمري {self.age}"\n\ns = Student("منى", 21)\nprint(s.intro())'
    },
    {
      h: 'الدوال جوه الكلاس',
      p: 'أي دالة جوه الكلاس أول معامل فيها <code>self</code>، وبتنادي عليها من الكائن بنقطة: <code>s.intro()</code>. الدالة بتشوف بيانات الكائن من غير ما تمررها، لأن <code>self</code> معاها.',
      code: 'class Circle:\n    def __init__(self, r):\n        self.r = r\n\n    def area(self):\n        return round(3.14 * self.r ** 2, 2)\n\nprint(Circle(2).area())'
    },
    {
      h: '__str__: شكل الكائن لما تطبعه',
      p: 'من غير <code>__str__</code>، لو طبعت الكائن بـ <code>print</code> هتشوف عنوان في الذاكرة مش مفهوم. <code>__str__</code> بتخليك تحدد النص اللي يظهر بداله.',
      code: 'class Student:\n    def __init__(self, name):\n        self.name = name\n    def __str__(self):\n        return "طالب: " + self.name\n\nprint(Student("منى"))'
    },
    {
      h: 'الوراثة: خد وطوّر',
      p: 'الوراثة بتخلي كلاس ياخد خصائص كلاس تاني ويغيّر اللي محتاجه. هنا <code>Cat</code> وارث <code>Animal</code>، وغيّر <code>speak</code> بس؛ ولو ما غيّرهاش كانت هتاخد نسخة الأب.',
      code: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "صوت"\n\nclass Cat(Animal):\n    def speak(self):\n        return "مياو"\n\nprint(Animal("x").speak())\nprint(Cat("بسي").speak())'
    }
  ],
  example: {
    title: 'مثال: حساب بنكي بسيط',
    code: 'class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\nacc = Account("أحمد", 100)\nprint(acc.deposit(50))\nprint(acc.owner)',
    note: 'لاحظ إن <code>balance</code> ليها قيمة افتراضية، فتقدر تعمل حساب بـ 0 من غير ما تكتبها.'
  },
  exercises: [
    {
      id: 'py-08-ex1',
      prompt: 'اعمل كلاس <code>Counter</code> فيه عدّاد بيبدأ من 0، ودالة <code>inc()</code> بتزيده بواحد. نادي <code>inc()</code> 3 مرات واطبع القيمة.',
      starter: 'class Counter:\n    def __init__(self):\n        self.n = 0\n\n    def inc(self):\n        pass\n\nc = Counter()\n# نادي 3 مرات واطبع\n',
      expected: '3',
      hint: 'جوه <code>inc</code>: <code>self.n += 1</code>. بعدين <code>print(c.n)</code>.',
      solution: 'class Counter:\n    def __init__(self):\n        self.n = 0\n\n    def inc(self):\n        self.n += 1\n\nc = Counter()\nc.inc()\nc.inc()\nc.inc()\nprint(c.n)'
    },
    {
      id: 'py-08-ex2',
      prompt: 'اعمل كلاس <code>Rectangle</code> بياخد العرض والطول، ودالة <code>area()</code> ترجّع المساحة. اطبع مساحة مستطيل 5×4.',
      starter: 'class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        pass\n\nprint(Rectangle(5, 4).area())\n',
      expected: '20',
      hint: 'المساحة = <code>self.w * self.h</code>.',
      solution: 'class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\nprint(Rectangle(5, 4).area())'
    },
    {
      id: 'py-08-ex3',
      prompt: 'ضيف للكلاس <code>__str__</code> بترجّع <code>الاسم والعمر</code> مفصولين بمسافة، واطبع الكائن: لازم يطلع <code>منى 21</code>.',
      starter: 'class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    # ضيف __str__ هنا\n\nprint(Student("منى", 21))\n',
      expected: 'منى 21',
      hint: 'الدالة لازم ترجّع نص: <code>return f"{self.name} {self.age}"</code>.',
      solution: 'class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def __str__(self):\n        return f"{self.name} {self.age}"\n\nprint(Student("منى", 21))'
    },
    {"id": "py-08-ex4", "prompt": "مهمة تنفيذ: اعمل كلاس <code>Book</code> فيه عنوان وصفحات، ودالة بترجّع <code>العنوان (الصفحات صفحة)</code>، واطبع كتاب عنوانه <code>بايثون</code> و300 صفحة.", "starter": "class Book:\n    def __init__(self, title, pages):\n        # خزّن القيم\n        pass\n\n    def info(self):\n        # ارجع النص\n        pass\n\nprint(Book(\"بايثون\", 300).info())\n", "expected": "بايثون (300 صفحة)", "hint": "خزّن <code>self.title</code> و<code>self.pages</code>، وارجع f-string بالشكل المطلوب.", "solution": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def info(self):\n        return f\"{self.title} ({self.pages} صفحة)\"\n\nprint(Book(\"بايثون\", 300).info())"}
  ],
  quiz: [
    {
      q: 'إيه وظيفة <code>self</code>؟',
      options: ['كلمة مفتاحية للوراثة', 'إشارة للكائن نفسه جوه الكلاس', 'اسم الملف', 'بتخلي الدالة أسرع'],
      answer: 1,
      explain: '<b>self</b> بيمثل الكائن اللي الدالة شغالة عليه، وبيه توصل لبياناته.'
    },
    {
      q: 'إمتى بيتنفّذ <code>__init__</code>؟',
      options: ['لما تنادي عليه بإيدك', 'لحظة إنشاء الكائن', 'آخر البرنامج', 'لما تطبع الكائن'],
      answer: 1,
      explain: '<b>__init__</b> بيتنفّذ تلقائيًا وقت إنشاء الكائن، ومكانه الطبيعي لتهيئة البيانات.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الكلاس قالب والكائن نسخة",
        "lead": "الكلاس بيوصف شكل البيانات والدوال، والكائن نسخة منه بقيمها.",
        "code": "class Book:\n    def __init__(self, pages):\n        self.pages = pages\n\nb = Book(300)\nprint(b.pages)",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "300",
            "Book",
            "self",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "__init__ بتخزّن pages في الكائن، وb.pages بترجّعها."
    },
    {
        "type": "run",
        "title": "__str__ بشكل مقروء",
        "lead": "لما تطبع الكائن، __str__ هي اللي بتحدد شكله.",
        "code": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __str__(self):\n        return f\"{self.title} ({self.pages} صفحة)\"\n\nprint(Book(\"بايثون\", 300))",
        "after": "من غير __str__ كان هيطلع شكل غير مفهوم زي <__main__.Book object>."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل كلاس Student فيه name و age، واطبع كائن منه.",
        "task": "class + __init__ + print.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: class Student: def __init__(self, name, age): self.name = name ... ثم print(s.name)."
    },
    {
        "type": "edit",
        "title": "دورك: 3",
        "lead": "من غير مساعدة: اطبع الناتج المطلوب من الكلاس.",
        "ex": "py-08-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "# اكتب هنا\n",
        "expected": "3",
        "hint": "اعمل قائمة أو كلاس فيه 3 عناصر واطبع الطول أو القيمة المطلوبة زي ما في التمرين."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>class</b> قالب، و<b>الكائن</b> نسخة بقيم.</li><li><b>__init__</b> بتحضّر الكائن، و<b>self</b> بتشاور عليه.</li><li><b>__str__</b> بتحدد شكل الكائن في الطباعة، والوراثة بتخليك توسّع كلاس موجود.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 09 */
{
  id: 'py-09',
  title: 'المديولات والحزم',
  level: 'متقدم',
  minutes: 14,
  goal: 'تستخدم كود جاهز من مكتبة بايثون بدل ما تكتبه من الصفر.',
  sections: [
    {
      h: 'import مع from',
      p: 'المكتبة القياسية فيها مئات المديولات جاهزة: <code>math</code> للحساب، <code>random</code> للعشوائي، <code>json</code> للتحويل، <code>datetime</code> للتواريخ. <code>import math</code> بتجيب المديول كله، و<code>from math import sqrt</code> بتجيب دالة واحدة.',
      code: 'import math\nfrom math import sqrt\n\nprint(math.pi)\nprint(sqrt(81))'
    },
    {
      h: 'json: تحويل البيانات لنص والعكس',
      p: 'أي قاموس أو قائمة تقدر تحولها لنص JSON تتخزنه أو تبعته، وترجعها تاني لبيانات بايثون.',
      code: 'import json\n\ndata = {"name": "منى", "age": 21}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)["age"])'
    },
    {
      h: 'مديولاتك إنت',
      p: 'أي ملف <code>.py</code> تقدر تستورده لو في نفس المجلد. الملف <code>tools.py</code> فيه <code>def double(x): return x * 2</code>، وتستورده بـ <code>from tools import double</code>.'
    }
  ],
  example: {
    title: 'مثال: عشوائي ثابت بالـ seed',
    code: 'import random\n\nrandom.seed(7)\nprint(random.randint(1, 100))\nprint(round(random.random(), 3))',
    note: 'الـ <code>seed</code> بيخلي النتيجة متكررة — مفيد في الاختبارات.'
  },
  exercises: [
    {
      id: 'py-09-ex1',
      prompt: 'استورد <code>math</code> واطبع الجذر التربيعي لـ 81.',
      starter: 'import math\n# اطبع الجذر التربيعي لـ 81\n',
      expected: '9.0',
      hint: 'الدالة اسمها <code>math.sqrt(81)</code>. النتيجة float فبتطلع 9.0.',
      solution: 'import math\nprint(math.sqrt(81))'
    },
    {
      id: 'py-09-ex2',
      prompt: 'استورد <code>pi</code> من <code>math</code> واطبع قيمتها مقرّبة لرقمين عشريين.',
      starter: 'from math import pi\n# اطبع القيمة مقربة\n',
      expected: '3.14',
      hint: '<code>round(pi, 2)</code>.',
      solution: 'from math import pi\nprint(round(pi, 2))'
    },
    {
      id: 'py-09-ex3',
      prompt: 'حوّل القاموس <code>{"name": "منى", "age": 21}</code> لنص JSON (من غير ما تحوّل العربي لرموز) واطبعه، بعدين اطبع قيمة <code>age</code> من النص بعد ما ترجعه لقاموس.',
      starter: 'import json\n\ndata = {"name": "منى", "age": 21}\n# حوّل واطبع ثم ارجع واستخرج age\n',
      expected: '{"name": "منى", "age": 21}\n21',
      hint: 'استخدم <code>json.dumps(data, ensure_ascii=False)</code> وبعدين <code>json.loads(...)["age"]</code>.',
      solution: 'import json\n\ndata = {"name": "منى", "age": 21}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)["age"])'
    },
    {"id": "py-09-ex4", "prompt": "مهمة تنفيذ: استورد <code>sqrt</code> من <code>math</code> واطبع جذر 81.", "starter": "# استورد واطبع\n", "expected": "9.0", "hint": "<code>from math import sqrt</code> ثم <code>print(sqrt(81))</code>.", "solution": "from math import sqrt\nprint(sqrt(81))"}
  ],
  quiz: [
    {
      q: 'إيه الفرق بين <code>import math</code> و<code>from math import sqrt</code>؟',
      options: ['مفيش فرق', 'الأولى بتجيب المديول كله والثانية دالة واحدة بس', 'التانية أسرع دايمًا', 'الأولى للنسخ بس'],
      answer: 1,
      explain: 'الأولى بتستخدم <b>math.sqrt</b>، والتانية بتستخدم <b>sqrt</b> على طول.'
    },
    {
      q: 'إيه فايدة <code>ensure_ascii=False</code> في json؟',
      options: ['بتسرّع التحويل', 'بتخلي النص العربي يظهر عربي مش رموز \\u', 'بتمنع الأخطاء', 'ملهاش فايدة'],
      answer: 1,
      explain: 'من غيرها العربي بيتحول لرموز <b>\\uXXXX</b>، والنص بيبقى مش مقروء.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "استخدم كود جاهز",
        "lead": "المديول ملف فيه دوال جاهزة. <code>import</code> بتحمّله، وبعدها تنادي دواله بنقطة.",
        "code": "import math\n\nprint(math.sqrt(16))",
        "question": "إيه اللي هيظهر في المخرجات؟",
        "options": [
            "عدد بعلامة عشرية زي 4.0",
            "العدد الصحيح 4 من غير علامة عشرية",
            "خطأ لأن 16 مش مربع كامل",
            "السطر مكتوب زي ما هو"
        ],
        "answer": 0,
        "wrongHint": "math.sqrt بترجّع عدد عشري دايمًا، حتى لو الناتج رقم صحيح. جرّب type() تشوف النوع."
    },
    {
        "type": "run",
        "title": "json: من قاموس لنص والعكس",
        "lead": "<code>json.dumps</code> بتحوّل البيانات لنص، و<code>json.loads</code> بترجّعها بيانات تاني.",
        "code": "import json\n\ndata = {\"name\": \"منى\", \"age\": 21}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)[\"age\"])",
        "after": "السطر الأول نص JSON فيه العربي زي ما هو، والتاني استخرجنا منه الرقم بعد ما رجعناه قاموس."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "استورد <code>sqrt</code> لوحده من math واطبع جذر 81.",
        "task": "سطرين: from math import sqrt ثم print.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: from math import sqrt ثم print(sqrt(81))."
    },
    {
        "type": "edit",
        "title": "دورك: جذر 81",
        "lead": "من غير مساعدة: اطبع الناتج المطلوب.",
        "ex": "py-09-ex1",
        "task": "المطلوب رقم واحد فيه علامة عشرية.",
        "starter": "import math\n# اطبع الجذر التربيعي لـ 81\n",
        "expected": "9.0",
        "hint": "math.sqrt(81) بترجّع 9.0 مش 9."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>import مديول</b> ثم <code>مديول.دالة()</code>، أو <b>from مديول import دالة</b>.</li><li><b>json</b> للتحويل بين البيانات والنص.</li><li>مديولات بايثون القياسية كتير وجاهزة من غير تنزيل.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 10 */
{
  id: 'py-10',
  title: 'اختصار القوائم (Comprehension)',
  level: 'متقدم',
  minutes: 12,
  goal: 'تبني قوائم وقواميس في سطر واحد بدل حلقة كاملة.',
  sections: [
    {
      h: 'المشكلة اللي بيحلها',
      p: 'عشان تبني قائمة مربعات الأرقام بالطريقة العادية، بتعمل قائمة فاضية، وبعدين حلقة بتضيف فيها عنصر كل لفة:',
      code: 'squares = []\nfor n in range(1, 6):\n    squares.append(n * n)\nprint(squares)'
    },
    {
      h: 'نفس الشغل في سطر واحد',
      p: 'الـ comprehension بتختصر التلاتة (قائمة فاضية + حلقة + إضافة) في سطر. الشكل: <code>[التعبير for عنصر in المجموعة]</code>، وبيتقرا كأنه جملة: «مربع كل رقم في المدى من 1 لـ 5». النتيجة واحدة بالظبط.',
      code: 'squares = [n * n for n in range(1, 6)]\nprint(squares)'
    },
    {
      h: 'بشرط',
      p: 'تقدر تضيف <code>if</code> في الآخر لتصفية العناصر قبل ما تتضاف. هنا بناخد الأرقام الزوجية بس.',
      code: 'evens = [n for n in range(1, 11) if n % 2 == 0]\nprint(evens)'
    },
    {
      h: 'قاموس ومجموعة',
      p: 'نفس الفكرة بـ <code>{}</code>: <code>{key: value for ...}</code> للقاموس، و<code>{x for ...}</code> للمجموعة (بتمنع التكرار). في المثال بنحوّل كل اسم لطوله.',
      code: 'words = ["أحمد", "منى", "سارة"]\nlengths = {w: len(w) for w in words}\nprint(lengths)'
    },
    {
      h: 'امتى ما تستخدمهاش',
      p: 'لو السطر بقى طويل أو فيه شرطين متداخلين، الحلقة العادية أوضح وأسهل في القراءة. القاعدة: الاختصار مفيد لما تقدر تقرا السطر مرة واحدة وتفهمه.',
      code: 'prices = [100, 250, 80]\ncheap = [p for p in prices if p < 100]\ncheap2 = []\nfor p in prices:\n    if p < 100:\n        cheap2.append(p)\nprint(cheap, cheap2)'
    }
  ],
  example: {
    title: 'مثال: أسعار بعد الخصم',
    code: 'prices = [100, 250, 80, 40]\nfinal = [p * 0.9 for p in prices if p > 50]\nprint(final)',
    note: 'الشرط بيتنفّذ الأول، فالعناصر الصغيرة بتتشال قبل الحساب.'
  },
  exercises: [
    {
      id: 'py-10-ex1',
      prompt: 'اعمل قائمة فيها مربعات الأرقام من 1 لـ 5، واطبعها.',
      starter: '# comprehension في سطر واحد\n',
      expected: '[1, 4, 9, 16, 25]',
      hint: '<code>[n * n for n in range(1, 6)]</code>',
      solution: 'print([n * n for n in range(1, 6)])'
    },
    {
      id: 'py-10-ex2',
      prompt: 'من الأرقام 1 لـ 10، اعمل قائمة بالأرقام الزوجية بس واطبعها.',
      starter: '# استخدم if جوه الـ comprehension\n',
      expected: '[2, 4, 6, 8, 10]',
      hint: '<code>[n for n in range(1, 11) if n % 2 == 0]</code>',
      solution: 'print([n for n in range(1, 11) if n % 2 == 0])'
    },
    {
      id: 'py-10-ex3',
      prompt: 'اعمل قاموس مفتاحه كل كلمة من <code>["علي", "منى"]</code> وقيمته طول الكلمة، واطبعه.',
      starter: 'words = ["علي", "منى"]\n# قاموس بالـ comprehension\n',
      expected: "{'علي': 3, 'منى': 3}",
      hint: '<code>{w: len(w) for w in words}</code>',
      solution: 'words = ["علي", "منى"]\nprint({w: len(w) for w in words})'
    },
    {"id": "py-10-ex4", "prompt": "مهمة تنفيذ: بقائمة comprehension اطبع مربعات الأرقام من 1 لـ 4 في قائمة واحدة.", "starter": "# comprehension في سطر\n", "expected": "[1, 4, 9, 16]", "hint": "<code>print([n * n for n in range(1, 5)])</code>.", "solution": "print([n * n for n in range(1, 5)])"}
  ],
  quiz: [
    {
      q: 'إيه ناتج <code>[x * 2 for x in [1, 2, 3] if x != 2]</code>؟',
      options: ['[2, 4, 6]', '[2, 6]', '[4]', 'خطأ'],
      answer: 1,
      explain: 'الشرط بيشيل 2، فالباقي 1 و3، ومضروبين في 2 يبقوا <b>[2, 6]</b>.'
    },
    {
      q: 'إمتى الـ comprehension أوضح من الحلقة؟',
      options: ['دايمًا', 'لما تكون بتبني مجموعة بسيطة في خطوة واحدة', 'لما يكون فيه شغل معقد ومتعدد الخطوات', 'عمرها ما تكون أوضح'],
      answer: 1,
      explain: 'لو المنطق معقد، الحلقة العادية أوضح. الـ comprehension بيسهّل الحالات البسيطة.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "سطر واحد بدل حلقة",
        "lead": "اختصار القوائم (comprehension) بيعمل قائمة جديدة من قائمة قديمة في سطر واحد.",
        "code": "nums = [1, 2, 3]\nprint([n * n for n in nums])",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "قائمة فيها مربعات الأرقام: 1 و4 و9",
            "القائمة الأصلية زي ما هي",
            "الأرقام 1 و2 و3 مجموعها",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "n * n بتتحسب لكل عنصر، والنتيجة قائمة جديدة."
    },
    {
        "type": "run",
        "title": "مع شرط",
        "lead": "تقدر تضيف شرط في آخر السطر عشان تختار عناصر معينة.",
        "code": "nums = [1, 2, 3, 4, 5, 6]\nprint([n for n in nums if n % 2 == 0])\nprint({n: n * 2 for n in range(1, 4)})",
        "after": "الأول قائمة الأعداد الزوجية، والتاني قاموس مفتاحه الرقم وقيمته الضعف."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل قائمة فيها مربعات الأرقام من 1 لـ 5 باختصار القوائم.",
        "task": "سطر واحد: [ ... for ... ].",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: [n * n for n in range(1, 6)]."
    },
    {
        "type": "edit",
        "title": "دورك: مربعات 1..5",
        "lead": "من غير مساعدة: اطبع القائمة المطلوبة.",
        "ex": "py-10-ex1",
        "task": "المطلوب قائمة مربعات.",
        "starter": "# اكتب هنا\n",
        "expected": "[1, 4, 9, 16, 25]",
        "hint": "range(1, 6) مع n * n جوه أقواس مربعة."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>[تعبير for عنصر in مجموعة]</b> بتبني قائمة جديدة في سطر.</li><li>تقدر تضيف شرط: <code>if</code> في الآخر.</li><li>لو المنطق معقّد، الحلقة العادية أوضح — الاختصار مش دايمًا أفضل.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 11 */
{
  id: 'py-11',
  title: 'المكرّرات والمولّدات',
  level: 'متقدم',
  minutes: 16,
  goal: 'تنتج قيم واحدة واحدة بدل ما تحطها كلها في الذاكرة.',
  sections: [
    {
      h: 'iter مع next',
      p: 'أي حاجة تقدر تلف عليها بـ <code>for</code> هي مكرّر. <code>next()</code> بتجيب القيمة اللي بعدها، ولما تخلص بيرفع <code>StopIteration</code>.',
      code: 'nums = iter([10, 20])\nprint(next(nums))\nprint(next(nums))'
    },
    {
      h: 'دالة مولّد بـ yield',
      p: 'أي دالة فيها <code>yield</code> بتبقى مولّد: مش بترجّع القيم مرة واحدة، لكن بتطلّع قيمة وتقف، وتكمل من نفس المكان لما تطلب اللي بعدها. مفيدة للأرقام الكبيرة أو اللانهائية.',
      code: 'def count_up(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\nfor x in count_up(3):\n    print(x)'
    },
    {
      h: 'مولّد تعبيري',
      p: 'زي الـ comprehension بس بأقواس عادية <code>()</code>، وبيستهلك ذاكرة أقل لأنه بيطلّع قيمة واحدة في كل مرة.',
      code: 'total = sum(n * n for n in range(1, 5))\nprint(total)'
    }
  ],
  example: {
    title: 'مثال: مولّد أرقام فيبوناتشي',
    code: 'def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fib(7)))',
    note: '<code>list()</code> بس هي اللي بتحوّل المولّد لقائمة كاملة.'
  },
  exercises: [
    {
      id: 'py-11-ex1',
      prompt: 'اعمل مولّد <code>count_up(n)</code> بيطلّع الأرقام من 1 لـ n، واطبع قائمته لـ n=4.',
      starter: 'def count_up(n):\n    pass\n\nprint(list(count_up(4)))\n',
      expected: '[1, 2, 3, 4]',
      hint: 'جوه الدالة استخدم <code>for i in range(1, n + 1): yield i</code>.',
      solution: 'def count_up(n):\n    for i in range(1, n + 1):\n        yield i\n\nprint(list(count_up(4)))'
    },
    {
      id: 'py-11-ex2',
      prompt: 'استخدم مولّد تعبيري لحساب مجموع مربعات الأرقام من 1 لـ 4، واطبع الناتج.',
      starter: '# مولّد تعبيري جوه sum\n',
      expected: '30',
      hint: '<code>sum(n * n for n in range(1, 5))</code> — من غير أقواس مربعة.',
      solution: 'print(sum(n * n for n in range(1, 5)))'
    },
    {
      id: 'py-11-ex3',
      prompt: 'اعمل <code>nums = iter([5, 6])</code>، اطبع أول قيمة بـ <code>next</code>، وبعدين اطبع القيمة اللي بعدها.',
      starter: 'nums = iter([5, 6])\n# اطبع القيمتين بـ next\n',
      expected: '5\n6',
      hint: 'كل <code>next(nums)</code> بترجّع القيمة اللي بعدها وبتقدّم المكرّر.',
      solution: 'nums = iter([5, 6])\nprint(next(nums))\nprint(next(nums))'
    },
    {"id": "py-11-ex4", "prompt": "مهمة تنفيذ: اكتب مولّد <code>countdown(n)</code> بيرجّع الأرقام من n لـ 1، واطبع عناصره في قائمة.", "starter": "def countdown(n):\n    while n > 0:\n        # اكتب yield\n        n -= 1\n\nprint(list(countdown(3)))\n", "expected": "[3, 2, 1]", "hint": "جوه الحلقة: <code>yield n</code> قبل التنقيص.", "solution": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))"}
  ],
  quiz: [
    {
      q: 'إيه أهم فرق بين دالة عادية ومولّد؟',
      options: ['المولّد أسرع دايمًا', 'المولّد بيطلّع قيم واحدة واحدة ومش بيحتفظ بكل حاجة في الذاكرة', 'المولّد مش بيرجّع قيم', 'مفيش فرق'],
      answer: 1,
      explain: 'المولّد بيشتغل بالطلب، فمناسب للبيانات الضخمة أو اللانهائية.'
    },
    {
      q: 'إيه اللي بيحصل لما تخلص قيم المكرّر وتنادي <code>next</code> تاني؟',
      options: ['بيرجع None', 'بيرفع StopIteration', 'بيبدأ من الأول', 'بيطبع صفر'],
      answer: 1,
      explain: 'بيرفع <b>StopIteration</b>، وده اللي حلقة <b>for</b> بتفهم منه إنها توقف.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "next بتاخد العنصر اللي بعده",
        "lead": "المكرّر (iterator) بيدّي عنصر واحد في كل نداء لـ next.",
        "code": "it = iter([10, 20, 30])\nprint(next(it))\nprint(next(it))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "10 ثم 20",
            "10 ثم 10",
            "20 ثم 30",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "كل next بتقدّم المكرّر عنصر واحد."
    },
    {
        "type": "run",
        "title": "مولّد بـ yield",
        "lead": "الدالة اللي فيها yield بترجّع مولّد: بتوقف عند كل yield وتكمّل بعدها.",
        "code": "def count_up(n):\n    for i in range(1, n + 1):\n        yield i\n\nfor value in count_up(3):\n    print(value)",
        "after": "المولّد بيدّي القيم واحدة واحدة بدل ما يحسبها كلها ويخزّنها."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب دالة مولّد ترجّع الأرقام من 1 لـ 3، واطبعها بحلقة.",
        "task": "def + yield + for.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: def gen(): for i in range(1, 4): yield i ثم for v in gen(): print(v)."
    },
    {
        "type": "edit",
        "title": "دورك: 1..4",
        "lead": "من غير مساعدة: اطبع القائمة المطلوبة من المولّد.",
        "ex": "py-11-ex1",
        "task": "المطلوب قائمة.",
        "starter": "# اكتب هنا\n",
        "expected": "[1, 2, 3, 4]",
        "hint": "list(...) حوالين المولّد بتحوّله لقائمة."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>iter/next</b> بيدّوا عنصر واحد في المرة.</li><li><b>yield</b> بيعمل مولّد بيحسب القيمة وقت الحاجة (ذاكرة أقل).</li><li>المولّد التعبيري <code>(x for x in ...)</code> زي القائمة بس من غير تخزين.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 12 */
{
  id: 'py-12',
  title: 'الديكوريتورز',
  level: 'متقدم',
  minutes: 15,
  goal: 'تضيف سلوك لدالة موجودة من غير ما تعدّل كودها.',
  sections: [
    {
      h: 'الدوال قيم',
      p: 'في بايثون الدالة نفسها قيمة زي الرقم والنص: تقدر تخزنها في متغير، أو تبعتـها كمعامل لدالة تانية، أو ترجّعها من دالة. الفكرة دي هي أساس الديكوريتور.',
      code: 'def hello():\n    return "أهلاً"\n\nf = hello\nprint(f())'
    },
    {
      h: 'ليه محتاجينه',
      p: 'عندك 20 دالة وعايز تطبع وقت التنفيذ أو تسجّل كل استدعاء من غير ما تعدّل كود كل واحدة فيهم. الديكوريتور بيلف الدالة الأصلية بغلاف بيضيف السلوك ده، والدالة الأصلية تفضل زي ما هي.',
      code: 'def loud(func):\n    def wrapper():\n        return func().upper()\n    return wrapper\n\n@loud\ndef greet():\n    return "أهلاً"\n\nprint(greet())'
    },
    {
      h: 'إزاي بيتبني خطوة بخطوة',
      p: '١) <code>loud</code> بتاخد دالة. ٢) جواها بتعرّف <code>wrapper</code> بتنفّذ الدالة الأصلية وبتضيف عليها. ٣) بترجّع <code>wrapper</code>. و<code>@loud</code> فوق الدالة مجرد اختصار لـ <code>greet = loud(greet)</code>، يعني الاسم بقى بيشاور على النسخة الملفوفة.',
      code: 'def loud(func):\n    def wrapper():\n        return func().upper()\n    return wrapper\n\ndef greet():\n    return "أهلاً"\n\ngreet = loud(greet)\nprint(greet())'
    },
    {
      h: 'معاملات و functools.wraps',
      p: 'لو الدالة الأصلية بتاخد معاملات، لازم الـ wrapper ياخدها ويمررها: <code>*args</code> للمعاملات العادية و<code>**kwargs</code> للمسمّاة. و<code>@functools.wraps(func)</code> بتحافظ على اسم الدالة ووصفها، وإلا هتلاقي كل الدوال اسمها <code>wrapper</code>.',
      code: 'import functools\n\ndef logged(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f"بينفّذ {func.__name__}")\n        return func(*args, **kwargs)\n    return wrapper\n\n@logged\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))'
    }
  ],
  example: {
    title: 'مثال: ديكوريتور بيعدّ الاستدعاءات',
    code: 'def counter(func):\n    calls = {"n": 0}\n    def wrapper(*args, **kwargs):\n        calls["n"] += 1\n        print(f"استدعاء رقم {calls[\'n\']}")\n        return func(*args, **kwargs)\n    return wrapper\n\n@counter\ndef ping():\n    return "بونج"\n\nping()\nping()',
    note: 'المتغير <code>calls</code> عايش جوه الديكوريتور، فبيتحفظ بين الاستدعاءات.'
  },
  exercises: [
    {
      id: 'py-12-ex1',
      prompt: 'اعمل ديكوريتور <code>shout</code> بيحوّل نتيجة الدالة لحروف كبيرة، وطبّقه على دالة ترجّع <code>ok</code>. اطبع الناتج.',
      starter: 'def shout(func):\n    def wrapper():\n        pass\n    return wrapper\n\n@shout\ndef say():\n    return "ok"\n\nprint(say())\n',
      expected: 'OK',
      hint: 'جوه الـ wrapper: <code>return func().upper()</code>.',
      solution: 'def shout(func):\n    def wrapper():\n        return func().upper()\n    return wrapper\n\n@shout\ndef say():\n    return "ok"\n\nprint(say())'
    },
    {
      id: 'py-12-ex2',
      prompt: 'اعمل ديكوريتور <code>double_result</code> بيضرب نتيجة الدالة في 2، وطبّقه على دالة ترجّع 10. اطبع الناتج.',
      starter: 'def double_result(func):\n    def wrapper():\n        pass\n    return wrapper\n\n@double_result\ndef ten():\n    return 10\n\nprint(ten())\n',
      expected: '20',
      hint: '<code>return func() * 2</code>.',
      solution: 'def double_result(func):\n    def wrapper():\n        return func() * 2\n    return wrapper\n\n@double_result\ndef ten():\n    return 10\n\nprint(ten())'
    },
    {
      id: 'py-12-ex3',
      prompt: 'اعمل ديكوريتور <code>logged</code> بيطبع سطر <code>قبل</code> قبل تنفيذ الدالة، وطبّقه على دالة بترجّع <code>تم</code>، ثم اطبع ناتج الدالة.',
      starter: 'def logged(func):\n    def wrapper():\n        pass\n    return wrapper\n\n@logged\ndef work():\n    return "تم"\n\nprint(work())\n',
      expected: 'قبل\nتم',
      hint: 'جوه الـ wrapper اطبع <code>"قبل"</code> الأول، وبعدين <code>return func()</code>.',
      solution: 'def logged(func):\n    def wrapper():\n        print("قبل")\n        return func()\n    return wrapper\n\n@logged\ndef work():\n    return "تم"\n\nprint(work())'
    },
    {"id": "py-12-ex4", "prompt": "مهمة تنفيذ: اكتب ديكوريتور <code>twice</code> بينفّذ الدالة مرتين، وطبّقه على دالة بترجّع <code>مرحبا</code>، فالمخرجات تبقى سطرين.", "starter": "def twice(func):\n    def wrapper():\n        # نفّذ مرتين\n        pass\n    return wrapper\n\n@twice\ndef greet():\n    print(\"مرحبا\")\n\ngreet()\n", "expected": "مرحبا\nمرحبا", "hint": "جوه wrapper نادي <code>func()</code> مرتين.", "solution": "def twice(func):\n    def wrapper():\n        func()\n        func()\n    return wrapper\n\n@twice\ndef greet():\n    print(\"مرحبا\")\n\ngreet()"}
  ],
  quiz: [
    {
      q: 'الديكوريتور بيرجّع إيه؟',
      options: ['نتيجة الدالة', 'دالة جديدة بتحيط بالأصلية', 'None', 'قائمة'],
      answer: 1,
      explain: 'الديكوريتور بيرجّع <b>دالة جديدة</b> (wrapper) بتنفّذ الأصلية مع إضافة سلوك.'
    },
    {
      q: 'ليه نستخدم <code>@functools.wraps(func)</code>؟',
      options: ['بيسرّع الدالة', 'بيحافظ على اسم الدالة ووصفها', 'بيمنع الأخطاء', 'بيلغي الديكوريتور'],
      answer: 1,
      explain: 'من غيره اسم الدالة بيتغيّر لـ <b>wrapper</b>، وده بيلخبط أدوات التشخيص والتوثيق.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الدالة قيمة زي أي حاجة",
        "lead": "في بايثون الدالة نفسها قيمة تقدر تخزّنها في متغير وتمررها لدالة تانية.",
        "code": "def hello():\n    return \"مرحبا\"\n\nf = hello\nprint(f())",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "مرحبا",
            "hello",
            "خطأ",
            "None"
        ],
        "answer": 0,
        "wrongHint": "f بقى اسم تاني لنفس الدالة، فـ f() بتنفّذها."
    },
    {
        "type": "run",
        "title": "ديكوريتور بسيط",
        "lead": "الديكوريتور دالة بتاخد دالة وترجّع نسخة معدّلة منها.",
        "code": "def shout(func):\n    def wrapper():\n        print(\"قبل\")\n        func()\n    return wrapper\n\n@shout\ndef greet():\n    print(\"تم\")\n\ngreet()",
        "after": "@shout معناها greet = shout(greet)، فالطباعة بقت: قبل ثم تم."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل ديكوريتور يطبع «بداية» قبل تنفيذ أي دالة، وجرّبه.",
        "task": "def decorator(func) + wrapper + @.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: def log(func): def wrapper(): print(\"بداية\"); func(); return wrapper ثم @log."
    },
    {
        "type": "edit",
        "title": "دورك: OK",
        "lead": "من غير مساعدة: اطبع المطلوب بالظبط.",
        "ex": "py-12-ex1",
        "task": "المطلوب كلمة واحدة.",
        "starter": "# اكتب هنا\n",
        "expected": "OK",
        "hint": "ابعت الدالة للديكوريتور واستدعيها."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>الدوال قيم: تتخزن وتتمرر زي أي بيانات.</li><li><b>الديكوريتور</b> بيلف دالة بدالة تانية ويضيف سلوك.</li><li><code>functools.wraps</code> بيحافظ على اسم الدالة الأصلية.</li></ul>"
    }
]}
,

/* ---------------------------------------------------------------- 13 */
{
  id: 'py-13',
  title: 'الأنواع (Type Hints)',
  level: 'متقدم',
  minutes: 13,
  goal: 'تكتب أنواع المدخلات والمخرجات فتفهم دالتك من غير ما تقرا جسمها.',
  sections: [
    {
      h: 'ليه نكتب الأنواع؟',
      p: 'بايثون مش بتفرض الأنواع وقت التشغيل، لكن كتابتها بتوضّح نية الكود، وبتخلي المحرر وأدوات زي <code>mypy</code> تمسك أخطاء قبل ما تشغّل حاجة. الشكل: <code>اسم: النوع</code> وبعد الأقواس <code>-&gt; نوع الناتج</code>.',
      code: 'def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(2, 3))\nprint(add.__annotations__)'
    },
    {
      h: 'أنواع المجموعات',
      p: 'في بايثون الحديثة تكتب <code>list[int]</code> و<code>dict[str, int]</code> مباشرة. أقدم شوية كان <code>List[int]</code> من <code>typing</code>.',
      code: 'def total(numbers: list[int]) -> int:\n    return sum(numbers)\n\nprint(total([1, 2, 3]))'
    },
    {
      h: 'None مع Optional',
      p: 'لو الدالة ممكن ترجّع <code>None</code>، اكتبها صريح: <code>int | None</code>. ده بيمنع المستخدم إنه ينسى يتحقق من الحالة الفاضية.',
      code: 'def first(items: list[int]) -> int | None:\n    return items[0] if items else None\n\nprint(first([7]))\nprint(first([]))'
    }
  ],
  example: {
    title: 'مثال: دالة بأنواع وقيمة افتراضية',
    code: 'def greet(name: str, times: int = 2) -> str:\n    return " | ".join([f"أهلاً {name}"] * times)\n\nprint(greet("منى"))\nprint(greet("علي", 1))',
    note: 'الأنواع مش بتمنع تمرير نص مكان رقم، لكن بتخلي الخطأ واضح للمحرر وللقارئ.'
  },
  exercises: [
    {
      id: 'py-13-ex1',
      prompt: 'الدالة تحت بتلزق الأرقام كنصوص فبتطلع <code>23</code> بدل <code>5</code>. صلّحها تجمع جمع رقمي، وحدّد الأنواع: <code>a: int</code> و<code>b: int</code> والناتج <code>-&gt; int</code>.',
      starter: 'def add(a, b):\n    return str(a) + str(b)\n\nprint(add(2, 3))\n',
      expected: '5',
      hint: 'شيل <code>str()</code> وخليها <code>return a + b</code>، وبعدين ضيف الأنواع في التعريف.',
      solution: 'def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(2, 3))'
    },
    {
      id: 'py-13-ex2',
      prompt: 'اكتب <code>index_of(names: list[str], target: str) -> int</code> بترجّع فهرس الاسم، أو -1 لو مش موجود. اطبع <code>index_of(["سارة", "علي"], "علي")</code>.',
      starter: 'def index_of(names, target):\n    pass\n\nprint(index_of(["سارة", "علي"], "علي"))\n',
      expected: '1',
      hint: 'تقدر تستخدم <code>names.index(target)</code> جوه <code>try</code>، أو <code>for i, n in enumerate(names)</code>.',
      solution: 'def index_of(names: list[str], target: str) -> int:\n    for i, n in enumerate(names):\n        if n == target:\n            return i\n    return -1\n\nprint(index_of(["سارة", "علي"], "علي"))'
    },
    {
      id: 'py-13-ex3',
      prompt: 'اكتب <code>first(items: list[int]) -> int | None</code> ترجّع أول عنصر أو <code>None</code> لو القائمة فاضية. اطبع ناتج <code>first([])</code> في سطر، وناتج <code>first([7])</code> في السطر اللي بعده.',
      starter: 'def first(items):\n    pass\n\nprint(first([]))\nprint(first([7]))\n',
      expected: 'None\n7',
      hint: 'لو القائمة فاضية <code>items[0]</code> هيرفع <code>IndexError</code>، فاختبر <code>if not items:</code> الأول.',
      solution: 'def first(items: list[int]) -> int | None:\n    if not items:\n        return None\n    return items[0]\n\nprint(first([]))\nprint(first([7]))'
    },
    {"id": "py-13-ex4", "prompt": "مهمة تنفيذ: اكتب دالة <code>total(a: int, b: int) -> int</code> بترجّع المجموع، واطبع ناتج 3 و4.", "starter": "def total(a: int, b: int) -> int:\n    # ارجع المجموع\n    pass\n\nprint(total(3, 4))\n", "expected": "7", "hint": "<code>return a + b</code> — التلميحات للتوضيح، الحساب زي العادي.", "solution": "def total(a: int, b: int) -> int:\n    return a + b\n\nprint(total(3, 4))"}
  ],
  quiz: [
    {
      q: 'هل بايثون بتمنع تمرير نوع غلط وقت التشغيل بسبب الـ type hints؟',
      options: ['أيوه بتمنع', 'لأ، هي للتوضيح والتحقق الساكن بس', 'بتمنع في الدوال بس', 'بتمنع لو استخدمت mypy'],
      answer: 1,
      explain: 'الأنواع <b>إرشادية</b>: أدوات زي mypy بتفحصها قبل التشغيل، لكن بايثون نفسها مش هترفض القيمة.'
    },
    {
      q: 'إيه معنى <code>int | None</code> كناتج دالة؟',
      options: ['دالة بترجّع رقمين', 'ممكن ترجّع int أو None', 'دالة من غير ناتج', 'خطأ في الكتابة'],
      answer: 1,
      explain: 'ده اتحاد أنواع: الناتج إما <b>int</b> أو <b>None</b>، فالمستخدم لازم يتحقق قبل ما يستخدمه كرقم.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "الأنواع بتوضّح النية",
        "lead": "Type hints مش بتغيّر التنفيذ، لكنها بتوضّح المتوقع وتنفع المحرر والمراجعة.",
        "code": "def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(2, 3))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "5",
            "خطأ لأن فيه أنواع",
            "int",
            "a + b"
        ],
        "answer": 0,
        "wrongHint": "الأنواع توضيح للقارئ، بايثون بتنفّذ الجمع عادي."
    },
    {
        "type": "run",
        "title": "None و Optional",
        "lead": "Optional[int] معناها: عدد صحيح أو None — النوع نفسه مش أي رقم.",
        "code": "from typing import Optional\n\ndef find(x: Optional[int]) -> Optional[int]:\n    if x is None:\n        return None\n    return x + 1\n\nprint(find(None))\nprint(find(6))",
        "after": "أول نداء رجّع None، والتاني رجّع 7."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب دالة بأنواع: بتاخد رقم وترجّعه مضروب في 2.",
        "task": "def + type hints + return.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: def double(n: int) -> int: return n * 2."
    },
    {
        "type": "edit",
        "title": "دورك: 5",
        "lead": "من غير مساعدة: اطبع الناتج المطلوب.",
        "ex": "py-13-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "# اكتب هنا\n",
        "expected": "5",
        "hint": "استدعي الدالة بالقيمة اللي تطلع 5."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>Type hints</b> توضيح للنوع، مش فرض وقت التنفيذ.</li><li>بتنفع في القراءة والمراجعة وأدوات التحرير.</li><li><code>Optional[X]</code> معناها X أو None.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 14 */
{
  id: 'py-14',
  title: 'الاختبارات',
  level: 'متقدم',
  minutes: 14,
  goal: 'تتأكد إن الكود بتاعك شغال صح بعد أي تعديل، بدل ما تجرب بإيدك كل مرة.',
  sections: [
    {
      h: 'assert: أبسط اختبار',
      p: 'كلمة <code>assert</code> بتفحص شرط، ولو غلط بترفع <code>AssertionError</code>. لو البرنامج كمل للآخر يبقى كل الفحوصات نجحت.',
      code: 'assert 2 + 2 == 4\nassert "abc".upper() == "ABC"\nprint("كله تمام")'
    },
    {
      h: 'دوال اختبار',
      p: 'الطريقة المتعارف عليها: دوال اسمها يبدأ بـ <code>test_</code>، وكل واحدة بتختبر حاجة واحدة. مش محتاجة تطبع حاجة، النجاح معناه مفيش خطأ.',
      code: 'def is_even(n: int) -> bool:\n    return n % 2 == 0\n\ndef test_is_even():\n    assert is_even(4) is True\n    assert is_even(7) is False\n    assert is_even(0) is True\n\ntest_is_even()\nprint("الاختبارات نجحت")'
    },
    {
      h: 'pytest',
      p: 'في المشاريع الحقيقية بتستخدم <code>pytest</code>: بيشتغل تلقائيًا على أي ملف اسمه <code>test_*.py</code> وبينفّذ كل دالة اسمها يبدأ بـ <code>test_</code>، وبيقيس التغطية والتقارير. التشغيل في التيرمنال: <code>python -m pytest</code>.'
    }
  ],
  example: {
    title: 'مثال: اختبار دالة قسمة',
    code: 'def safe_div(a: float, b: float) -> float:\n    if b == 0:\n        raise ValueError("قسمة على صفر")\n    return a / b\n\nassert safe_div(10, 2) == 5\n\ntry:\n    safe_div(1, 0)\nexcept ValueError:\n    print("رفض القسمة على صفر كما هو متوقع")',
    note: 'اختبار الحالة الصحيحة والحالة الغلط أهم من اختبار الحالة الصحيحة بس.'
  },
  exercises: [
    {
      id: 'py-14-ex1',
      prompt: 'اكتب <code>assert</code> يتأكد إن <code>2 + 2 == 4</code>، وبعده اطبع <code>صح</code>.',
      starter: '# اكتب assert ثم الطباعة\n',
      expected: 'صح',
      hint: '<code>assert 2 + 2 == 4</code>',
      solution: 'assert 2 + 2 == 4\nprint("صح")'
    },
    {
      id: 'py-14-ex2',
      prompt: 'اكتب دالة <code>is_even(n)</code>، وبعدها 3 فحوصات assert (زوجي، فردي، صفر)، واطبع <code>كل الاختبارات نجحت</code>.',
      starter: 'def is_even(n):\n    pass\n\n# اكتب 3 asserts\n',
      expected: 'كل الاختبارات نجحت',
      hint: 'الزوجي باقي قسمته على 2 يساوي صفر: <code>n % 2 == 0</code>.',
      solution: 'def is_even(n):\n    return n % 2 == 0\n\nassert is_even(4) is True\nassert is_even(7) is False\nassert is_even(0) is True\nprint("كل الاختبارات نجحت")'
    },
    {
      id: 'py-14-ex3',
      prompt: 'لفّ فحص فاشل <code>assert 1 == 2</code> جوه <code>try/except AssertionError</code>، واطبع <code>فشل متوقع</code>.',
      starter: '# try / except AssertionError\n',
      expected: 'فشل متوقع',
      hint: 'نوع الخطأ اللي بيرفعه assert اسمه <code>AssertionError</code>.',
      solution: 'try:\n    assert 1 == 2\nexcept AssertionError:\n    print("فشل متوقع")'
    },
    {"id": "py-14-ex4", "prompt": "مهمة تنفيذ: الدالة <code>double</code> فيها غلطة والاختبار بيفشل بسببها. صحّح الدالة لحد ما الاختبار يعدّي، وبعدين اطبع <code>الاختبار نجح</code>.", "starter": "def double(n):\n    return n * 3   # غلطة: المفروض ضعف الرقم\n\ndef test_double():\n    assert double(3) == 6\n\ntest_double()\n# اطبع \"الاختبار نجح\" بعد ما الاختبار يعدّي\n", "expected": "الاختبار نجح", "hint": "ضِعف الرقم يعني <code>n * 2</code>. لو الـ assert فشل هتلاقي AssertionError، وده معناه إن الإصلاح لسه مش مظبوط.", "solution": "def double(n):\n    return n * 2\n\ndef test_double():\n    assert double(3) == 6\n\ntest_double()\nprint(\"الاختبار نجح\")"}
  ],
  quiz: [
    {
      q: 'إيه اللي بيحصل لو شرط <code>assert</code> طلع غلط؟',
      options: ['بيتجاهله', 'بيرفع AssertionError', 'بيطبع تحذير ويكمل', 'بيوقف الملف من غير رسالة'],
      answer: 1,
      explain: 'بيرفع <b>AssertionError</b>، ولو مفيش معالجة البرنامج بيقف ويقولك فين.'
    },
    {
      q: 'ليه الاختبارات مهمة بعد كل تعديل؟',
      options: ['بتسرّع الكود', 'بتكشف إن تعديل جديد كسر حاجة كانت شغالة', 'بتقلل حجم الملف', 'مش مهمة'],
      answer: 1,
      explain: 'الاختبارات شبكة أمان: بتلقط <b>regressions</b> قبل ما توصل للمستخدم.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "assert بيسكت لو عدّى",
        "lead": "<code>assert</code> بيتأكد من شرط: لو صح بيكمّل من غير ما يطبع حاجة، ولو غلط بيرمي AssertionError.",
        "code": "def double(n):\n    return n * 2\n\nassert double(3) == 6\nprint(\"تمام\")",
        "question": "إيه اللي هيظهر في المخرجات؟",
        "options": [
            "كلمة واحدة بس: تمام",
            "سطر بيقول AssertionError",
            "True ثم تمام",
            "مفيش أي مخرجات"
        ],
        "answer": 0,
        "wrongHint": "الشرط عدّى، والـ assert مش بيطبع أي حاجة لو نجح — السطر اللي بعده بس هو اللي بيطبع."
    },
    {
        "type": "run",
        "title": "لما الاختبار يفشل",
        "lead": "لو الشرط غلط، بايثون بترمي خطأ. تقدر تمسكه بـ try/except وتكمّل.",
        "code": "try:\n    assert 1 == 2\nexcept AssertionError:\n    print(\"فشل متوقع\")",
        "after": "الفشل المتوقع اتمسك، والبرنامج كمّل بدل ما يقف."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب اختبار بسيط: تأكد إن 2 + 2 = 4، وبعدها اطبع «صح».",
        "task": "سطرين: assert ثم print.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: assert 2 + 2 == 4 ثم print(\"صح\")."
    },
    {
        "type": "edit",
        "title": "دورك: اختبار يعدّي",
        "lead": "من غير مساعدة: خلي البرنامج يطبع المطلوب بعد اختبار ناجح.",
        "ex": "py-14-ex1",
        "task": "المطلوب كلمة واحدة.",
        "starter": "# اكتب assert ثم الطباعة\n",
        "expected": "صح",
        "hint": "الـ assert لازم يكون شرط صح، وبعده print(\"صح\")."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>assert</b> بيفحص شرط، ولو غلط بيرمي AssertionError.</li><li>الاختبارات بتخليك تعدّل بثقة بدل التجربة اليدوية كل مرة.</li><li>مش بنستخدم assert للتحقق من مدخلات المستخدم في برنامج شغّال — ده مكانه <code>if</code> و<code>raise</code>.</li></ul>"
    }
]}
,

/* ---------------------------------------------------------------- 15 */
{
  id: 'py-15',
  title: 'البرمجة غير المتزامنة (async)',
  level: 'احترافي',
  minutes: 16,
  goal: 'تشغّل أكتر من شغل «مستني» في نفس الوقت بدل ما تستنى واحد ورا التاني.',
  sections: [
    {
      h: 'المشكلة: الانتظار',
      p: 'لو الكود بيستنى الشبكة أو ملف، الوقت بيضيع. في بايثون العادي كل سطر بيستنى اللي قبله. مع <code>async</code> تقدر تبدأ شغل تاني وانت مستني.',
      code: '# متزامن: التاني بيستنى الأول\n# غير متزامن: الاتنين بيبدأوا مع بعض وبيستنوا في نفس الوقت'
    },
    {
      h: 'async def مع await',
      p: 'الدالة اللي فيها <code>async def</code> بترجّع كوروتين، مش نتيجة. لازم تشغّلها بـ <code>await</code> جوه دالة async تانية، أو بـ <code>asyncio.run()</code> من برّه. و<code>await</code> معناها: استنى النتيجة هنا من غير ما تقفل الدالة اللي بعدها.',
      code: 'import asyncio\n\nasync def get_name():\n    await asyncio.sleep(0.01)\n    return "وصلة"\n\nasync def main():\n    name = await get_name()\n    print(name)\n\nasyncio.run(main())'
    },
    {
      h: 'التوازي بـ gather',
      p: '<code>asyncio.gather</code> بتشغّل أكتر من كوروتين مع بعض وترجّع نتايجهم بترتيبهم. لو شغّلتهم واحد ورا التاني، الوقت بيجمع؛ مع gather الوقت بيبقى أطول واحد فيهم.',
      code: 'import asyncio\n\nasync def task(n):\n    await asyncio.sleep(0.01)\n    return n * 10\n\nasync def main():\n    results = await asyncio.gather(task(1), task(2))\n    print(results)\n\nasyncio.run(main())'
    },
    {
      h: 'قواعد سريعة',
      p: '<code>await</code> بره دالة async مش مسموح (في السكربتات العادية). و<code>async def</code> من غير await جواها مش بتضيف حاجة. والاستثناءات بتتناولت بـ <code>try/except</code> عادي جوه الدالة.'
    }
  ],
  example: {
    title: 'مثال: طلبان في نفس الوقت',
    code: 'import asyncio\n\nasync def fetch(item, delay):\n    await asyncio.sleep(delay)\n    return f"{item} جاهز"\n\nasync def main():\n    a, b = await asyncio.gather(fetch("مستخدم", 0.02), fetch("إعدادات", 0.01))\n    print(a)\n    print(b)\n\nasyncio.run(main())',
    note: 'الشغلانة اللي وقتها 0.02 بتحدد الوقت الكلي، مش مجموعهما.'
  },
  exercises: [
    {
      id: 'py-15-ex1',
      prompt: 'اكتب دالة async اسمها <code>get_value</code> ترجّع 42، وشغّلها بـ <code>asyncio.run</code> واطبع الناتج.',
      starter: 'import asyncio\n\nasync def get_value():\n    pass\n\n# شغّلها واطبع\n',
      expected: '42',
      hint: '<code>async def get_value(): return 42</code> وبعدين <code>print(asyncio.run(get_value()))</code>.',
      solution: 'import asyncio\n\nasync def get_value():\n    return 42\n\nprint(asyncio.run(get_value()))'
    },
    {
      id: 'py-15-ex2',
      prompt: 'اكتب <code>async def add(a, b)</code> بتستنى <code>await asyncio.sleep(0)</code> وبعدها ترجّع الجمع، واطبع ناتج <code>add(2, 3)</code>.',
      starter: 'import asyncio\n\nasync def add(a, b):\n    pass\n\n# اطبع الناتج\n',
      expected: '5',
      hint: 'متنساش <code>await asyncio.sleep(0)</code> جوه الدالة، وبعدها <code>return a + b</code>.',
      solution: 'import asyncio\n\nasync def add(a, b):\n    await asyncio.sleep(0)\n    return a + b\n\nprint(asyncio.run(add(2, 3)))'
    },
    {
      id: 'py-15-ex3',
      prompt: 'اعمل كوروتين <code>one()</code> بيرجّع 1 و<code>two()</code> بيرجّع 2، وشغّلهم مع بعض بـ <code>asyncio.gather</code> واطبع القائمة الناتجة.',
      starter: 'import asyncio\n\nasync def one():\n    return 1\n\nasync def two():\n    return 2\n\nasync def main():\n    pass\n\nasyncio.run(main())\n',
      expected: '[1, 2]',
      hint: 'جوه main: <code>print(await asyncio.gather(one(), two()))</code>.',
      solution: 'import asyncio\n\nasync def one():\n    return 1\n\nasync def two():\n    return 2\n\nasync def main():\n    print(await asyncio.gather(one(), two()))\n\nasyncio.run(main())'
    },
    {"id": "py-15-ex4", "prompt": "مهمة تنفيذ: اكتب دالة async اسمها <code>one()</code> بترجّع 1، وشغّلها بـ asyncio.run واطبع الناتج.", "starter": "import asyncio\n\nasync def one():\n    # ارجع 1\n    pass\n\nprint(asyncio.run(one()))\n", "expected": "1", "hint": "جوه الدالة: <code>return 1</code>، والتشغيل بـ <code>asyncio.run</code>.", "solution": "import asyncio\n\nasync def one():\n    return 1\n\nprint(asyncio.run(one()))"}
  ],
  quiz: [
    {
      q: 'إيه اللي بترجّعه الدالة اللي معرّفة بـ <code>async def</code> لما تناديها من غير await؟',
      options: ['النتيجة على طول', 'كوروتين لازم يتنفّذ', 'None دايمًا', 'خطأ فوري'],
      answer: 1,
      explain: 'بترجّع <b>coroutine object</b>، وده مش نتيجة. لازم <code>await</code> أو <code>asyncio.run</code>.'
    },
    {
      q: 'إيه فايدة <code>asyncio.gather</code>؟',
      options: ['بتشغّل المهام بالترتيب', 'بتشغّل مهام متعددة مع بعض وتجمع نتايجها', 'بتلغي المهام', 'بتخلي الكود أسرع حسابيًا'],
      answer: 1,
      explain: 'بيبدأهم مع بعض ويرجّع نتايجهم بنفس الترتيب، فالوقت الكلي بيقرب من أطول مهمة.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "async مش بتنفّذ لوحدها",
        "lead": "الدالة اللي قبلها <code>async</code> بترجّع coroutine، ومش بتشتغل غير لما تشغّلها بـ <code>asyncio.run</code>.",
        "code": "import asyncio\n\nasync def get():\n    return 42\n\nprint(asyncio.run(get()))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "الرقم 42",
            "كائن coroutine مطبوع زي ما هو",
            "None",
            "خطأ لأن الدالة async"
        ],
        "answer": 0,
        "wrongHint": "asyncio.run بتنفّذ الـ coroutine وترجّع ناتجها، فالمطبوع هو 42."
    },
    {
        "type": "run",
        "title": "شغلين مستنيين في نفس الوقت",
        "lead": "<code>gather</code> بيشغّل المهام مع بعض، فالانتظار بيتداخل بدل ما يتجمع.",
        "code": "import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return name + \" جاهز\"\n\nasync def main():\n    a, b = await asyncio.gather(fetch(\"مستخدم\", 0.02), fetch(\"إعدادات\", 0.01))\n    print(a)\n    print(b)\n\nasyncio.run(main())",
        "after": "المهمتين اشتغلوا مع بعض: الوقت الكلي قريب من أطول مهمة، مش مجموع الاتنين."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اكتب دالة async بترجّع 42 وشغّلها بـ asyncio.run.",
        "task": "async def + return + asyncio.run.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: async def get(): return 42 ثم print(asyncio.run(get()))."
    },
    {
        "type": "edit",
        "title": "دورك: 42",
        "lead": "من غير مساعدة: خلي البرنامج يطبع الناتج المطلوب.",
        "ex": "py-15-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "import asyncio\n\nasync def get_value():\n    pass\n\n# شغّلها واطبع\n",
        "expected": "42",
        "hint": "رجّع 42 من الدالة، وبعدها asyncio.run(get_value())."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>async def</b> بتعرّف دالة غير متزامنة، و<b>await</b> بتستنى نتيجة من غير ما تقفل البرنامج.</li><li><b>asyncio.gather</b> بيشغّل أكتر من مهمة مع بعض.</li><li>جوه async استخدم <code>await asyncio.sleep</code> مش <code>time.sleep</code>.</li></ul>"
    }
]},

/* ---------------------------------------------------------------- 16 */
{
  id: 'py-16',
  title: 'التعامل مع الـ APIs',
  level: 'احترافي',
  minutes: 15,
  goal: 'تقرأ رد JSON من خدمة، تاخد منه اللي محتاجه، وتتعامل مع الحالات الغلط.',
  sections: [
    {
      h: 'الطلب والرد',
      p: 'الـ API بقت زي دالة على الإنترنت: تبعت طلب (غالبًا GET أو POST) لمسار، بيرجعلك رد فيه كود حالة ومحتوى. <code>200</code> نجاح، <code>401</code> مش مسموح، <code>404</code> مش موجود، <code>429</code> كتير أوي، <code>500</code> مشكلة عندهم.',
      code: '# الشكل العام (بيتشغّل في التيرمنال مش هنا):\n# import requests\n# r = requests.get("https://api.example.com/v1/items", timeout=10)\n# r.raise_for_status()\n# data = r.json()'
    },
    {
      h: 'الرد JSON',
      p: 'معظم الـ APIs بترجّع JSON: قاموس أو قائمة. بعد ما تحوّله بـ <code>json.loads</code> أو <code>r.json()</code> بتتعامل معاه كبيانات بايثون عادية.',
      code: 'import json\n\nbody = \'{"name": "وصلة", "users": 12}\'\ndata = json.loads(body)\nprint(data["name"])\nprint(len(data))'
    },
    {
      h: 'المفاتيح الناقصة والأخطاء',
      p: 'استخدم <code>.get("key", default)</code> بدل <code>data["key"]</code> لما المفتاح ممكن يكون مش موجود، عشان ما توقعش البرنامج بـ <code>KeyError</code>. ودايمًا حدد <code>timeout</code> لأي طلب شبكة، وعالج الأخطاء بـ try/except.',
      code: 'data = {"name": "وصلة"}\nprint(data.get("bio", "مفيش بايو"))'
    },
    {
      h: 'الأسرار',
      p: 'مفتاح الـ API عمره ما يتكتب في الكود أو يترفع على GitHub. خزّنه في متغير بيئة (<code>os.environ["API_KEY"]</code>) أو ملف إعدادات مش مرفوع.'
    }
  ],
  example: {
    title: 'مثال: رد API فيه قائمة مستخدمين',
    code: 'import json\n\nraw = \'{"items": [{"name": "منى", "active": true}, {"name": "علي", "active": false}]}\'\ndata = json.loads(raw)\nactive = [u["name"] for u in data["items"] if u["active"]]\nprint(active)',
    note: 'الرد ممكن يبقى كبير، فخد اللي تحتاجه بس.'
  },
  exercises: [
    {
      id: 'py-16-ex1',
      prompt: 'حوّل النص <code>{"name": "Wasla", "stars": 5}</code> لقاموس واطبع قيمة <code>name</code>.',
      starter: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\n# اطبع name\n',
      expected: 'Wasla',
      hint: '<code>json.loads(raw)["name"]</code>.',
      solution: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\nprint(json.loads(raw)["name"])'
    },
    {
      id: 'py-16-ex2',
      prompt: 'من نفس النص، اطبع عدد المفاتيح في الرد.',
      starter: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\n# اطبع عدد المفاتيح\n',
      expected: '2',
      hint: '<code>len(data)</code> على القاموس بترجّع عدد المفاتيح.',
      solution: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\nprint(len(json.loads(raw)))'
    },
    {
      id: 'py-16-ex3',
      prompt: 'اطبع قيمة المفتاح <code>bio</code> من الرد، ولو مش موجود اطبع <code>مفيش بايو</code> (من غير ما البرنامج يقع).',
      starter: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\ndata = json.loads(raw)\n# استخدم get\n',
      expected: 'مفيش بايو',
      hint: '<code>data.get("bio", "مفيش بايو")</code> — من غير <code>data["bio"]</code> عشان ما يرفعش KeyError.',
      solution: 'import json\n\nraw = \'{"name": "Wasla", "stars": 5}\'\ndata = json.loads(raw)\nprint(data.get("bio", "مفيش بايو"))'
    },
    {"id": "py-16-ex4", "prompt": "مهمة تنفيذ: عندك نص JSON فيه اسم وسن. حوّله لقاموس بـ <code>json.loads</code> واطبع <code>الاسم: منى</code>.", "starter": "import json\n\ndata = '{\"name\": \"منى\", \"age\": 21}'\n# حوّل واطبع\n", "expected": "الاسم: منى", "hint": "<code>obj = json.loads(data)</code> ثم اطبع <code>obj[\"name\"]</code>.", "solution": "import json\n\ndata = '{\"name\": \"منى\", \"age\": 21}'\nobj = json.loads(data)\nprint(f\"الاسم: {obj['name']}\")"}
  ],
  quiz: [
    {
      q: 'إيه اللي بيعنيه كود الحالة <code>404</code>؟',
      options: ['نجاح', 'المسار أو المورد مش موجود', 'مشكلة في السيرفر', 'كلمة سر غلط'],
      answer: 1,
      explain: '<b>404</b> يعني المورد مش موجود. <b>500</b> مشكلة عند السيرفر، و<b>401</b> صلاحيات.'
    },
    {
      q: 'ليه نستخدم <code>data.get("key", default)</code>؟',
      options: ['أسرع', 'عشان ما نرفعش KeyError لو المفتاح مش موجود', 'بيحول النوع', 'بيشيل المفتاح'],
      answer: 1,
      explain: '<b>get</b> بترجّع قيمة افتراضية بدل ما ترفع خطأ، فالكود بيكمل بأمان.'
    }
  ]
,
  flow: [
    {
        "type": "predict",
        "title": "المفتاح الناقص",
        "lead": "الرد ممكن يكون ناقص مفتاح. <code>get</code> بترجّع قيمة افتراضية بدل ما ترمي خطأ.",
        "code": "import json\n\nraw = '{\"name\": \"Wasla\", \"stars\": 5}'\ndata = json.loads(raw)\nprint(data.get(\"bio\", \"مفيش\"))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "كلمة: مفيش",
            "None",
            "خطأ KeyError",
            "كلمة bio"
        ],
        "answer": 0,
        "wrongHint": "المفتاح bio مش موجود، فـ get رجّعت القيمة الافتراضية اللي انت كتبتها."
    },
    {
        "type": "run",
        "title": "تاخد اللي تحتاجه بس",
        "lead": "الرد ممكن يبقى كبير، فتفلتر منه اللي يهمك بدل ما تطبعه كله.",
        "code": "import json\n\nraw = '{\"items\": [{\"name\": \"منى\", \"active\": true}, {\"name\": \"علي\", \"active\": false}]}'\ndata = json.loads(raw)\nactive = [u[\"name\"] for u in data[\"items\"] if u[\"active\"]]\nprint(active)",
        "after": "طلعت بس الأسماء النشطة: قائمة فيها اسم واحد."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "من نص JSON فيه name، اطبع قيمة الاسم.",
        "task": "json.loads ثم اطبع المفتاح.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: import json ثم raw = '{\"name\": \"Wasla\"}' ثم print(json.loads(raw)[\"name\"])."
    },
    {
        "type": "edit",
        "title": "دورك: مفتاح ناقص",
        "lead": "من غير مساعدة: اطبع القيمة الافتراضية لما المفتاح مش موجود.",
        "ex": "py-16-ex3",
        "task": "المطلوب جملة واحدة.",
        "starter": "import json\n\nraw = '{\"name\": \"Wasla\", \"stars\": 5}'\ndata = json.loads(raw)\n# استخدم get\n",
        "expected": "مفيش بايو",
        "hint": "data.get(\"bio\", \"مفيش بايو\")."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>الرد غالبًا JSON: حوّله بـ <code>json.loads</code> وخد اللي تحتاجه.</li><li>استخدم <code>get</code> للمفاتيح اللي ممكن تكون ناقصة.</li><li>مفاتيح الـ API والأسرار مش بتتحط في الكود ولا في المتصفح.</li></ul>"
    }
]},

{"id": "py-17", "title": "venv و pip: بيئة نظيفة لكل مشروع", "level": "متوسط", "minutes": 16, "goal": "تفصل مكتبات كل مشروع في بيئة لوحدها، وتثبّت النسخ اللي محتاجها بالظبط.", "sections": [{"h": "المشكلة اللي بتحصل من غير بيئة", "p": "لو ثبّتت كل المكتبات في بايثون الأساسي، مشروعين ممكن يحتاجوا نسختين مختلفين من نفس المكتبة. واحد بيشتغل والتاني بيقع، ومش عارف ليه. الحل مش «ثبّت تاني»، الحل إن كل مشروع يبقى ليه بيئة معزولة."}, {"h": "الأوامر اللي هتستخدمها فعليًا", "p": "<b>١) اعمل بيئة:</b> <code>python -m venv .venv</code> — بيعمل مجلد فيه نسخة بايثون مستقلة. <b>٢) فعّلها:</b> على لينكس وماك <code>source .venv/bin/activate</code>، وعلى ويندوز <code>.venv\\\\Scripts\\\\activate</code>. <b>٣) ثبّت:</b> <code>pip install requests</code>. <b>٤) ثبّت من ملف:</b> <code>pip install -r requirements.txt</code>. <b>٥) سجّل النسخ:</b> <code>pip freeze &gt; requirements.txt</code>.", "code": "# دول أوامر بتتكتب في الطرفية مش في بايثون\n# python -m venv .venv\n# source .venv/bin/activate\n# pip install -r requirements.txt\n# pip freeze > requirements.txt"}, {"h": "ملف requirements.txt شكله إيه", "p": "كل سطر فيه اسم مكتبة، وممكن معاها النسخة بالظبط بعد <code>==</code>. تثبيت النسخة مهم عشان كل الناس تشتغل بنفس الحاجة، ومش تتغير من غير ما تعرف."}, {"h": "قواعد عملية", "p": "متضيفش مجلد <code>.venv</code> للمستودع (بيبقى كبير ومش محتاج). ثبّت النسخ. وراجع المكتبات بثغرات بـ <code>pip-audit</code> كل فترة."}], "example": {"title": "اقرا ملف المتطلبات واطبع خطة التثبيت", "code": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\nplan = []\nfor line in requirements.strip().splitlines():\n    line = line.strip()\n    if not line:\n        continue\n    name, _, version = line.partition(\"==\")\n    plan.append((name, version or \"أحدث نسخة\"))\n\nprint(\"عدد الحزم:\", len(plan))\nfor name, version in plan:\n    print(f\"هيثبّت {name} -> {version}\")", "note": "ده نفس المنطق اللي pip بيعمله: بيقرا الملف ويحدد نسخة كل مكتبة."}, "exercises": [{"id": "py-17-ex1", "prompt": "مهمة تنفيذ: من نص <code>requirements.txt</code> اطبع عدد الحزم المطلوبة.", "starter": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\n# اطبع عدد الحزم\n", "expected": "3", "hint": "قسّم النص لأسطر، واستبعد الأسطر الفاضية، وعدّ الباقي.", "solution": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\nlines = [l.strip() for l in requirements.strip().splitlines() if l.strip()]\nprint(len(lines))"}, {"id": "py-17-ex2", "prompt": "مهمة تنفيذ: اطبع أسماء الحزم اللي نسختها مثبّتة بـ <code>==</code> بس (اسم واحد في كل سطر).", "starter": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\n# اطبع الحزم المثبتة بنسخة\n", "expected": "requests\nflask", "hint": "اختبر إن السطر فيه <code>==</code>، وخد الجزء اللي قبلها.", "solution": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\nfor line in requirements.strip().splitlines():\n    line = line.strip()\n    if \"==\" in line:\n        print(line.split(\"==\")[0])"}], "quiz": [{"q": "ليه بنعمل بيئة افتراضية لكل مشروع؟", "options": ["عشان الكود يبقى أسرع", "عشان كل مشروع يبقى ليه نسخ مكتبات مستقلة ومفيش تعارض", "عشان الملفات تبقى أصغر", "مش مهمة"], "answer": 1, "explain": "التعارض بين نسخ المكتبات هو أكبر سبب لمشاكل «بيشتغل عندي ومش عندك»."}, {"q": "إيه فايدة requirements.txt؟", "options": ["بيخلي الكود أسرع", "بيثبّت نسخ المكتبات عشان كل حد يثبّت نفس الحاجة", "بيشفّر المشروع", "بيمنع الأخطاء"], "answer": 1, "explain": "الملف بيسجل النسخ بالظبط، فأي حد يثبّت يطلع عنده نفس البيئة."}],
  flow: [
    {
        "type": "predict",
        "title": "اقرا ملف المكتبات",
        "lead": "ملف <code>requirements.txt</code> سطر لكل حزمة، وممكن يكون فيه نسخة بعد <code>==</code>.",
        "code": "requirements = \"\"\"requests==2.32.3\nflask==3.0.3\npython-dotenv\"\"\"\n\nlines = [l for l in requirements.splitlines() if l.strip()]\nprint(len(lines))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "عدد الحزم: تلاتة",
            "عدد الحزم: اتنين",
            "نص فيه أسماء الحزم",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "كل سطر فيه حزمة، والملف فيه تلات أسطر — سطر python-dotenv من غير نسخة برضه حزمة."
    },
    {
        "type": "run",
        "title": "افصل الاسم عن النسخة",
        "lead": "<code>partition</code> بتقسم السطر لتلات أجزاء: الاسم، الفاصل، النسخة.",
        "code": "requirements = \"\"\"requests==2.32.3\npython-dotenv\"\"\"\n\nfor line in requirements.splitlines():\n    name, _, version = line.partition(\"==\")\n    print(name, version or \"بدون نسخة\")",
        "after": "الحزمة اللي ليها نسخة اتطبع جانبها رقمها، واللي من غير نسخة اتكتب جانبها «بدون نسخة»."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع عدد الحزم في ملف المكتبات.",
        "task": "قسّم الأسطر واشيل الفاضي واطبع العدد.",
        "starter": "",
        "check": "nonempty",
        "hint": "len([l for l in requirements.splitlines() if l.strip()])."
    },
    {
        "type": "edit",
        "title": "دورك: عدّ الحزم",
        "lead": "من غير مساعدة: اطبع العدد المطلوب.",
        "ex": "py-17-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "requirements = \"\"\"\nrequests==2.32.3\nflask==3.0.3\npython-dotenv\n\"\"\"\n\n# اطبع عدد الحزم\n",
        "expected": "3",
        "hint": "قسّم بـ splitlines، اشيل الأسطر الفاضية، واطبع len."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>بيئة افتراضية لكل مشروع: <code>python -m venv .venv</code> ثم تفعيلها.</li><li>تثبيت من ملف: <code>pip install -r requirements.txt</code>.</li><li>ثبّت النسخ (<code>==</code>) عشان المشروع يشتغل بنفس الشكل عند أي حد.</li></ul>"
    }
]},

{"id": "py-18", "title": "logging: سجل يحكي اللي حصل", "level": "متوسط", "minutes": 15, "goal": "تسجّل أحداث برنامجك بمستويات ووقت، وتقدر ترجع للسجل بعد ما المشكلة تحصل.", "sections": [{"h": "ليه print مش كفاية", "p": "<code>print</code> بيطبع وخلاص: مفيش مستوى، مفيش وقت، ومفيش طريقة تطفيه في الإنتاج. الـ <b>logging</b> بيديك سجل منظم: مين حصل، إمتى، وبأهمية قد إيه."}, {"h": "المستويات", "p": "من الأقل أهمية للأعلى: <code>DEBUG</code> (تفاصيل للمطور)، <code>INFO</code> (حاجة حصلت طبيعي)، <code>WARNING</code> (حاجة غريبة بس مكملين)، <code>ERROR</code> (عملية فشلت)، <code>CRITICAL</code> (البرنامج نفسه في خطر). بتحدد المستوى الأدنى اللي يهمك، والباقي بيتفلتر."}, {"h": "الشكل والإعداد", "p": "<code>logging.Formatter</code> بيحدد شكل السطر. <code>%(levelname)s</code> المستوى، <code>%(message)s</code> الرسالة، و<code>%(asctime)s</code> الوقت. و<code>StreamHandler</code> بيطلع للشاشة، و<code>FileHandler</code> بيكتب في ملف.", "code": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\nlog.info(\"المستخدم دخل\")\nlog.warning(\"محاولة دخول فاشلة للمرة 3\")\nprint(log_stream.getvalue())"}, {"h": "قاعدة الأمان", "p": "متسجّلش كلمات السر ولا التوكنات ولا بيانات شخصية في اللوج. اللوج نفسه ممكن يتسرّب، وساعتها اللي كتبته بيبقى مشكلة."}], "example": {"title": "سجل أحداث بمستويات مختلفة", "code": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\nlog.debug(\"قيمة المتغير x = 5\")\nlog.info(\"تم إنشاء الطلب #1024\")\nlog.warning(\"القرص قرب يتملى\")\nlog.error(\"فشل الاتصال بقاعدة البيانات\")\nprint(log_stream.getvalue())", "note": "لو غيّرت المستوى لـ WARNING، سطور INFO وDEBUG هتختفي من السجل."}, "exercises": [{"id": "py-18-ex1", "prompt": "مهمة تنفيذ: سجّل رسالة تحذير نصها <code>محاولة دخول فاشلة</code> بالمستوى WARNING، واطبع السجل. المخرجات المتوقعة بالسطر اللي إحنا ظابطينه.", "starter": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\n# سجّل التحذير واطبع السجل\n", "expected": "WARNING | محاولة دخول فاشلة", "hint": "استخدم <code>log.warning(...)</code> وبعدين <code>print(log_stream.getvalue().strip())</code>.", "solution": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\nlog.warning(\"محاولة دخول فاشلة\")\nprint(log_stream.getvalue().strip())"}, {"id": "py-18-ex2", "prompt": "مهمة تنفيذ: خلي مستوى الـ logger <code>ERROR</code>، وبعدين سجّل INFO وERROR، واطبع السجل — هتلاقي INFO اتفلترت.", "starter": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\n# غيّر المستوى وسجّل الاتنين\n", "expected": "ERROR | فشل الحفظ", "hint": "<code>log.setLevel(logging.ERROR)</code> قبل التسجيل.", "solution": "import logging, io\n\nlog_stream = io.StringIO()\nhandler = logging.StreamHandler(log_stream)\nhandler.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.DEBUG)\nlog.addHandler(handler)\n\nlog.setLevel(logging.ERROR)\nlog.info(\"حاجة عادية\")\nlog.error(\"فشل الحفظ\")\nprint(log_stream.getvalue().strip())"}], "quiz": [{"q": "إيه الفرق الأساسي بين print و logging؟", "options": ["مفيش فرق", "اللوج ليه مستويات ووقت وتقدر تفلتره وتوديه ملف", "اللوج أسرع", "اللوج بيشتغل من غير بايثون"], "answer": 1, "explain": "المستويات والفلترة والتوجيه لملف هي اللي بتخلي السجل مفيد وقت المشكلة."}, {"q": "إيه اللي مينفعش يتكتب في اللوج؟", "options": ["وقت الحدث", "كلمات السر والتوكنات", "اسم العملية", "كود الخطأ"], "answer": 1, "explain": "اللوج بيتنقل وبيتخزن ويتسرّب، فالأسرار ممنوعة فيه."}],
  flow: [
    {
        "type": "predict",
        "title": "المستوى بيصفّي الرسايل",
        "lead": "لما تحدد مستوى <code>WARNING</code>، الرسايل الأخف منه (زي INFO) مش بتظهر.",
        "code": "import logging, io\n\nstream = io.StringIO()\nh = logging.StreamHandler(stream)\nh.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app\")\nlog.setLevel(logging.WARNING)\nlog.handlers = [h]\n\nlog.info(\"تفاصيل\")\nlog.warning(\"محاولة دخول فاشلة\")\nprint(stream.getvalue().strip())",
        "question": "إيه اللي هيظهر في المخرجات؟",
        "options": [
            "سطر واحد بس: WARNING | محاولة دخول فاشلة",
            "سطرين: INFO ثم WARNING",
            "مفيش أي سطر",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "المستوى WARNING معناه إن INFO وDEBUG بيتشالوا، فاللي ظهر رسالة التحذير بس."
    },
    {
        "type": "run",
        "title": "مستوى ERROR",
        "lead": "نفس الفكرة: كل ما المستوى يعلى، الرسايل الأقل أهمية بتتشال.",
        "code": "import logging, io\n\nstream = io.StringIO()\nh = logging.StreamHandler(stream)\nh.setFormatter(logging.Formatter(\"%(levelname)s | %(message)s\"))\nlog = logging.getLogger(\"app2\")\nlog.setLevel(logging.ERROR)\nlog.handlers = [h]\n\nlog.warning(\"تحذير\")\nlog.error(\"فشل الحفظ\")\nprint(stream.getvalue().strip())",
        "after": "التحذير اتشال لأن المستوى ERROR، وفضل سطر الفشل بس."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "سجّل رسالة تحذير بنفس الشكل، واطبع اللي اتسجل.",
        "task": "log.warning ثم اطبع stream.getvalue().",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: log.warning(\"محاولة دخول فاشلة\") ثم print(stream.getvalue().strip())."
    },
    {
        "type": "edit",
        "title": "دورك: سطر تحذير",
        "lead": "من غير مساعدة: خلي السجل يطلع السطر المطلوب بالظبط.",
        "ex": "py-18-ex1",
        "task": "المطلوب سطر واحد بالشكل المستوى | الرسالة.",
        "starter": "",
        "expected": "WARNING | محاولة دخول فاشلة",
        "hint": "سجّل بـ log.warning بالنص المطلوب، واطبع محتوى السجل."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>السجل بيحتفظ بالوقت والمستوى، مش مجرد طباعة.</li><li>المستويات: DEBUG ثم INFO ثم WARNING ثم ERROR ثم CRITICAL.</li><li>قاعدة أمان: ممنوع تسجّل كلمات مرور أو توكنات في السجل.</li></ul>"
    }
]},

{"id": "py-19", "title": "sqlite3: قاعدة بيانات جوه ملف", "level": "متوسط", "minutes": 20, "goal": "تخزّن بيانات حقيقية في قاعدة بيانات، وتقراها باستعلام آمن.", "sections": [{"h": "ليه قاعدة بيانات مش ملف نصي", "p": "لو خزّنت البيانات في ملف نصي، البحث والتعديل والتزامن بيبقوا فوضى. قاعدة البيانات بتنظمها: جدول بأعمدة، بحث سريع، وقيود بتمنع بيانات غلط."}, {"h": "الاتصال وإنشاء جدول", "p": "<code>sqlite3.connect(\":memory:\")</code> بتعمل قاعدة في الذاكرة (بتختفي بعد التشغيل)، ولو كتبت اسم ملف بتتحفظ على القرص. <code>execute</code> بتنفّذ أمر SQL.", "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"منى\", \"معلمة\"))\nconn.commit()"}, {"h": "الاستعلام الآمن", "p": "استخدم دايمًا <code>?</code> وتمرير القيم في tuple. متبنیش الاستعلام بالنص، لأن ده بالظبط اللي بيفتح باب حقن SQL.", "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"منى\", \"معلمة\"))\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"أحمد\", \"طالب\"))\nconn.commit()\ncur.execute(\"SELECT name FROM users WHERE role = ?\", (\"طالب\",))\nprint(cur.fetchall())"}, {"h": "بعد الشغل", "p": "<code>conn.commit()</code> بيثبّت التغييرات، و<code>conn.close()</code> بيقفل الاتصال. ولو حصل خطأ في النص، <code>rollback</code> بيرجّع الحالة."}], "example": {"title": "جدول مستخدمين كامل", "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"منى\", \"معلمة\"))\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"أحمد\", \"طالب\"))\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"سارة\", \"طالب\"))\nconn.commit()\ncur.execute(\"SELECT COUNT(*) FROM users\")\nprint(\"عدد المستخدمين:\", cur.fetchone()[0])\ncur.execute(\"SELECT name FROM users WHERE role = ?\", (\"طالب\",))\nfor row in cur.fetchall():\n    print(row[0])\nconn.close()", "note": "جرّب تغيّر الاستعلام أو تضيف مستخدم، وشوف النتيجة."}, "exercises": [{"id": "py-19-ex1", "prompt": "مهمة تنفيذ: أنشئ جدول <code>notes</code> فيه عمود <code>text</code>، أدرج 3 ملاحظات، واطبع العدد.", "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\n# أنشئ الجدول وأدرج 3 ملاحظات واطبع العدد\n", "expected": "3", "hint": "<code>CREATE TABLE notes (text TEXT)</code>، وبعدين 3 أوامر INSERT و<code>SELECT COUNT(*)</code>.", "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE notes (text TEXT)\")\ncur.executemany(\"INSERT INTO notes (text) VALUES (?)\", [(\"أولى\",), (\"تانية\",), (\"تالتة\",)])\nconn.commit()\ncur.execute(\"SELECT COUNT(*) FROM notes\")\nprint(cur.fetchone()[0])"}, {"id": "py-19-ex2", "prompt": "مهمة تنفيذ: من جدول <code>users</code> فيه منى (معلمة) وأحمد (طالب)، اطبع أسماء الطلاب بس باستعلام مُعامَل.", "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\n\n# أدرج مستخدمين واطبع أسماء الطلاب\n", "expected": "أحمد", "hint": "أدرج الصفين، وبعدين <code>SELECT name FROM users WHERE role = ?</code> مع تمرير \"طالب\".", "solution": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"منى\", \"معلمة\"))\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"أحمد\", \"طالب\"))\nconn.commit()\ncur.execute(\"SELECT name FROM users WHERE role = ?\", (\"طالب\",))\nprint(cur.fetchone()[0])"}], "quiz": [{"q": "ليه بنستخدم ? في الاستعلام بدل ما نلزق القيم؟", "options": ["عشان الكود أقصر", "عشان القيم تتمرر كبيانات ومتتحوّلش كود (منع حقن SQL)", "عشان أسرع", "مش مهم"], "answer": 1, "explain": "الاستعلام المُعامَل هو الإصلاح الجذري لحقن SQL."}, {"q": "إيه وظيفة commit؟", "options": ["بتقفل الاتصال", "بتثبّت التغييرات في قاعدة البيانات", "بتمسح الجدول", "بتعمل نسخة احتياطية"], "answer": 1, "explain": "من غير commit التغييرات مش بتتثبت."}],
  flow: [
    {
        "type": "predict",
        "title": "قاعدة بيانات جوه الذاكرة",
        "lead": "<code>sqlite3</code> بيخليك تعمل جدول وتدخل بيانات وتقراها باستعلام، كله جوه برنامجك.",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\ncur.execute(\"INSERT INTO users (name) VALUES (?)\", (\"منى\",))\ncur.execute(\"SELECT count(*) FROM users\")\nprint(cur.fetchone()[0])",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "عدد الصفوف: واحد",
            "اسم منى",
            "None",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "الاستعلام بيرجّع صف فيه عدّ الصفوف، فالمطبوع رقم واحد."
    },
    {
        "type": "run",
        "title": "الاستعلام الآمن بعلامة ?",
        "lead": "بدل ما تحط القيمة جوه نص الاستعلام، سيب مكانها <code>?</code> وبعت القيمة لوحدها.",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\ncur.execute(\"INSERT INTO users (name) VALUES (?)\", (\"منى\",))\ncur.execute(\"INSERT INTO users (name) VALUES (?)\", (\"أحمد\",))\ncur.execute(\"SELECT name FROM users WHERE name = ?\", (\"أحمد\",))\nprint(cur.fetchone()[0])",
        "after": "الـ ? خلت القيمة تتعامل كبيانات مش كأمر، فالاستعلام رجّع الاسم المطلوب بس."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل جدول ملاحظات، أدرج تلات ملاحظات، واطبع العدد.",
        "task": "CREATE TABLE ثم 3 INSERT ثم SELECT count(*).",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: cur.execute(\"CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT)\") ثم INSERT مرتين بتلات قيم، ثم print(cur.fetchone()[0])."
    },
    {
        "type": "edit",
        "title": "دورك: عدّ الملاحظات",
        "lead": "من غير مساعدة: خلي البرنامج يطبع العدد المطلوب.",
        "ex": "py-19-ex1",
        "task": "المطلوب رقم واحد.",
        "starter": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\n# أنشئ الجدول وأدرج 3 ملاحظات واطبع العدد\n",
        "expected": "3",
        "hint": "بعد التلات INSERT نفّذ SELECT count(*) واطبع cur.fetchone()[0]."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>قاعدة البيانات بتحفظ البيانات منظمة وتقدر تستعلم عنها بسرعة.</li><li>دايمًا استخدم <code>?</code> مع القيم، ومتحطش نص المستخدم جوه الاستعلام.</li><li>اقفل الاتصال بعد الشغل: <code>conn.close()</code>.</li></ul>"
    }
]},

{"id": "py-20", "title": "Git: تحكم في نسخ الكود", "level": "متوسط", "minutes": 20, "goal": "تحفظ نسخ من شغلك، ترجع لأي نسخة قديمة، وتشتغل على فرع من غير ما تكسر الأصل.", "sections": [{"h": "المشكلة اللي Git بيحلها", "p": "لو حفظت نسخ من ملفك بأسماء زي <code>project_final_v3.py</code>، هتتوه: مين أحدث؟ إيه اللي اتغير؟ وإزاي ترجع لحاجة شغالة؟ Git بيسجّل <b>لقطات (commits)</b> من مشروعك، كل لقطة ليها رسالة ووقت، وتقدر ترجع لأي واحدة."}, {"h": "الأوامر الأساسية", "p": "<code>git init</code> بيعمل مستودع. <code>git status</code> بيقولك إيه اللي اتغير. <code>git add .</code> بيجهّز التغييرات. <code>git commit -m \"رسالة\"</code> بيسجّل اللقطة. <code>git log</code> بيعرض التاريخ.", "code": "# أوامر بتتكتب في الطرفية (Terminal) مش في بايثون:\n# git init\n# git add .\n# git commit -m \"أول نسخة من المشروع\"\n# git log"}, {"h": "الفروع (branches)", "p": "الفرع نسخة بتشتغل عليها لوحدك: <code>git branch feature</code> بيعمل فرع، <code>git checkout feature</code> بينقلك له، و<code>git merge feature</code> بيرجّع شغلك للفرع الأساسي. لو الفرعين عدّلوا نفس السطر، Git بيقولك فيه <b>تعارض (conflict)</b> وساعتها انت اللي بتختار."}, {"h": "قواعد بتفرق", "p": "اعمل commit صغير لكل خطوة منطقية. اكتب رسالة تقول <b>ليه</b> مش إيه. حطّ الملفات اللي مش عايزها (زي <code>.venv</code> وملفات الأسرار) في <code>.gitignore</code>. ومتعملش commit لكلمات السر أبدًا — التاريخ بيفضل موجود."}], "sim": {"kind": "repo", "title": "مستودع Git وهمي", "subtitle": "اكتب أوامر Git الحقيقية على مستودع محاكاة جوّه الصفحة"}, "example": {"title": "إزاي لقطات المشروع بتتسجل (نفس فكرة الـ commits)", "code": "# بنمثّل المستودع كقائمة لقطات: كل لقطة فيها رسالة والملفات وقتها\nhistory = []\n\ndef commit(msg, files):\n    history.append({\"msg\": msg, \"files\": dict(files)})\n    print(f\"لقطة رقم {len(history)}: {msg}\")\n\nfiles = {\"main.py\": \"print(1)\"}\ncommit(\"أول نسخة\", files)\nfiles[\"main.py\"] = \"print(2)\"\ncommit(\"عدّلت الطباعة\", files)\n\nprint(\"--- git log ---\")\nfor i, c in enumerate(reversed(history), 1):\n    print(f\"{i}. {c['msg']} -> {list(c['files'].items())[0]}\")\nprint(\"آخر نسخة محفوظة فيها:\", history[-1][\"files\"][\"main.py\"])", "note": "نفس الفكرة: كل commit لقطة كاملة تقدر ترجع لها."}, "exercises": [{"id": "py-20-ex1", "prompt": "مهمة تنفيذ: عندك قائمة لقطات. اطبع رسائلها من الأحدث للأقدم (زي <code>git log</code>).", "starter": "commits = [\"أول نسخة\", \"أضفت تسجيل الدخول\", \"صلّحت خطأ في الحفظ\"]\n# اطبع الرسائل من الأحدث للأقدم\n", "expected": "صلّحت خطأ في الحفظ\nأضفت تسجيل الدخول\nأول نسخة", "hint": "<code>reversed(commits)</code> أو <code>commits[::-1]</code>.", "solution": "commits = [\"أول نسخة\", \"أضفت تسجيل الدخول\", \"صلّحت خطأ في الحفظ\"]\nfor msg in reversed(commits):\n    print(msg)"}, {"id": "py-20-ex2", "prompt": "مهمة تنفيذ: عندك لقطات على فرعين. اطبع اسم الفرع اللي عليه عدد لقطات أكبر.", "starter": "commits = [(\"main\", \"أول نسخة\"), (\"feature\", \"جرّبت زر\"), (\"main\", \"صلّحت خطأ\"), (\"feature\", \"كمّلت الزر\"), (\"feature\", \"جرّبت تاني\")]\n# اطبع اسم الفرع الأكثر لقطات\n", "expected": "feature", "hint": "عدّ كل فرع في قاموس، وبعدين هات الأكبر بـ <code>max(counts, key=counts.get)</code>.", "solution": "commits = [(\"main\", \"أول نسخة\"), (\"feature\", \"جرّبت زر\"), (\"main\", \"صلّحت خطأ\"), (\"feature\", \"كمّلت الزر\"), (\"feature\", \"جرّبت تاني\")]\ncounts = {}\nfor branch, _ in commits:\n    counts[branch] = counts.get(branch, 0) + 1\nprint(max(counts, key=counts.get))"}], "quiz": [{"q": "إيه اللي بيعمله git commit؟", "options": ["بيرفع الكود على الإنترنت", "بيسجّل لقطة من التغييرات المرحّلة برسالة", "بيمسح الملفات", "بيعمل نسخة من بايثون"], "answer": 1, "explain": "commit لقطة محلية. الرفع على الإنترنت حاجة تانية اسمها push."}, {"q": "إيه فايدة الفرع (branch)؟", "options": ["بيخلي الكود أسرع", "بتشتغل على تغيير من غير ما تلمس الفرع الأساسي", "بيحذف التاريخ", "بيعمل نسخة احتياطية على السحابة"], "answer": 1, "explain": "الفرع مساحة تجريب معزولة، وبعد ما تخلص بتدمجه."}],
  flow: [
    {
        "type": "predict",
        "title": "آخر لقطة هي الأحدث",
        "lead": "سجل اللقطات (commits) بيرتب من الأقدم للأحدث، فآخر عنصر هو آخر شغل عملته.",
        "code": "commits = [\"أول نسخة\", \"أضفت تسجيل الدخول\", \"صلّحت خطأ\"]\nprint(commits[-1])",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "صلّحت خطأ",
            "أول نسخة",
            "التلاتة مع بعض",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "الفهرس السالب -1 بيشاور على آخر عنصر في القائمة، وهو الأحدث."
    },
    {
        "type": "run",
        "title": "كل لقطة بتحفظ حالة الملفات",
        "lead": "تخيّل كل commit صورة كاملة للملفات وقتها: تقدر ترجع لأي صورة.",
        "code": "history = []\n\ndef commit(msg, files):\n    history.append({\"msg\": msg, \"files\": dict(files)})\n    print(f\"لقطة رقم {len(history)}: {msg}\")\n\nfiles = {\"main.py\": \"print(1)\"}\ncommit(\"أول نسخة\", files)\nfiles[\"main.py\"] = \"print(2)\"\ncommit(\"غيّرت الطباعة\", files)\nprint(\"عدد اللقطات:\", len(history))",
        "after": "اللقطة التانية اتاخدت والملف متغيّر، والأولى فضلت زي ما هي في السجل."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع رسايل اللقطات من الأحدث للأقدم.",
        "task": "اقلب القائمة واطبع كل رسالة في سطر.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: for msg in reversed(commits): print(msg)."
    },
    {
        "type": "edit",
        "title": "دورك: من الأحدث للأقدم",
        "lead": "من غير مساعدة: خلي الطباعة بالترتيب المطلوب.",
        "ex": "py-20-ex1",
        "task": "تلات أسطر بالترتيب من الأحدث.",
        "starter": "commits = [\"أول نسخة\", \"أضفت تسجيل الدخول\", \"صلّحت خطأ في الحفظ\"]\n# اطبع الرسائل من الأحدث للأقدم\n",
        "expected": "صلّحت خطأ في الحفظ\nأضفت تسجيل الدخول\nأول نسخة",
        "hint": "reversed(commits) أو commits[::-1]."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>Git بيحفظ لقطات (commits) وتقدر ترجع لأي واحدة.</li><li>الأوامر: <code>git init</code> ثم <code>git add</code> ثم <code>git commit</code>.</li><li>الفرع (<code>branch</code>) بيخليك تجرب من غير ما تلمس الأصل، وبعدها تدمج.</li></ul>"
    }
]},

{"id": "py-21", "title": "تصحيح الأخطاء: اقرا الخطأ بدل ما تخمّن", "level": "متوسط", "minutes": 18, "goal": "تقرا رسالة الخطأ وتعرف مكان المشكلة، وتختبر الحالات الحدية قبل ما المستخدم يلاقيها.", "sections": [{"h": "الخطأ بيقولك مكانه", "p": "الـ traceback بيتقرا <b>من تحت لفوق</b>: آخر سطر فيه نوع الخطأ والرسالة، واللي فوقه السطر اللي حصل فيه. <code>ZeroDivisionError: division by zero</code> معناها إنك بتقسم على صفر، و<code>KeyError: 'age'</code> معناها إن المفتاح مش موجود في القاموس."}, {"h": "أنواع الأخطاء اللي هتشوفها كتير", "p": "<code>SyntaxError</code> (الكود نفسه مكتوب غلط)، <code>NameError</code> (اسم مش معرّف)، <code>TypeError</code> (نوع غلط زي جمع نص مع رقم)، <code>IndexError</code> (اندكس برّه القائمة)، <code>KeyError</code> (مفتاح مش موجود)، <code>ValueError</code> (القيمة مش مقبولة زي <code>int(\"abc\")</code>)."}, {"h": "إزاي تشخّص بسرعة", "p": "اطبع القيمة اللي شاكك فيها بـ <code>print(repr(x))</code> عشان تشوف النوع والحواف. جرّب حالات حدية: قائمة فاضية، صفر، نص فاضي، <code>None</code>. الحالة الحدية هي اللي بتوقع البرنامج، مش الحالة العادية.", "code": "def average(nums):\n    return sum(nums) / len(nums)\nprint(average([2, 4, 6]))\ntry:\n    print(average([]))\nexcept ZeroDivisionError as e:\n    print(\"خطأ متوقع:\", e)"}, {"h": "الإصلاح الصح مش try/except", "p": "<code>try/except</code> بيمنع السقوط، بس مش بيصلّح المنطق. لو المتوسط لقائمة فاضية مالوش معنى، الصح إنك تتعامل مع الحالة صراحةً (ترجّع <code>None</code> أو ترفع <code>ValueError</code> برسالة واضحة) مش تسكت الخطأ."}], "example": {"title": "من الخطأ للإصلاح", "code": "def average(nums):\n    return sum(nums) / len(nums)\ndef safe_average(nums):\n    if not nums:\n        return None\n    return sum(nums) / len(nums)\n\nprint(\"عادي:\", average([10, 20]))\ntry:\n    average([])\nexcept ZeroDivisionError as e:\n    print(\"النسخة القديمة وقعت:\", e)\nprint(\"النسخة المصلّحة:\", safe_average([]))", "note": "جرّب تشيل الشرط وتشوف الخطأ بيرجع."}, "exercises": [{"id": "py-21-ex1", "prompt": "مهمة تنفيذ: الكود بيرمي خطأ على القائمة الفاضية. صلّحه بحيث يرجّع <code>None</code> بدل ما يقع.", "starter": "def average(nums):\n    return sum(nums) / len(nums)\n\n# صلّح الدالة بحيث ترجّع None لو القائمة فاضية\nprint(average([]))\n", "expected": "None", "hint": "ضيف في أول الدالة: <code>if not nums: return None</code>.", "solution": "def average(nums):\n    if not nums:\n        return None\n    return sum(nums) / len(nums)\n\nprint(average([]))"}, {"id": "py-21-ex2", "prompt": "مهمة تنفيذ: امسك خطأ تحويل النص لرقم واطبع رسالة الخطأ نفسها.", "starter": "value = \"abc\"\n# حوّل value لرقم، وامسك ValueError واطبع رسالة الخطأ\n", "expected": "invalid literal for int() with base 10: 'abc'", "hint": "<code>try: int(value)</code> و<code>except ValueError as e: print(e)</code>.", "solution": "value = \"abc\"\ntry:\n    int(value)\nexcept ValueError as e:\n    print(e)"}], "quiz": [{"q": "من فين تبدأ تقرا الـ traceback؟", "options": ["من أول سطر", "من آخر سطر (نوع الخطأ والرسالة) وبعدين السطر اللي حصل فيه", "من النص", "مش مهم"], "answer": 1, "explain": "آخر سطر بيقول نوع المشكلة، واللي فوقه بيقول مكانها."}, {"q": "إيه الصح لما دالة تستقبل قائمة فاضية ومش عارف تحسب؟", "options": ["تسيب الخطأ يحصل", "تتعامل مع الحالة صراحةً (ترجّع None أو ترفع ValueError برسالة)", "تحط try/except حوالين كل حاجة", "تحذف الدالة"], "answer": 1, "explain": "معالجة الحالة صراحةً بتخلي السلوك واضح، مش مخفي."}],
  flow: [
    {
        "type": "predict",
        "title": "الخطأ بيقولك السبب",
        "lead": "القسمة على طول قائمة فاضية بترمي خطأ. رسالة الخطأ بتقولك نوعه ومكانه.",
        "code": "def average(nums):\n    return sum(nums) / len(nums)\n\nprint(average([]))",
        "question": "إيه اللي هيحصل لما تشغّل الكود؟",
        "options": [
            "هيقع بخطأ قسمة على صفر",
            "هيطبع صفر",
            "هيطبع None",
            "هيطبع قائمة فاضية"
        ],
        "answer": 0,
        "wrongHint": "طول القائمة صفر، والقسمة على صفر بترمي ZeroDivisionError."
    },
    {
        "type": "run",
        "title": "الإصلاح مش try/except حوالين كل حاجة",
        "lead": "الحل الصح إنك تتعامل مع الحالة الحدية نفسها جوه الدالة.",
        "code": "def safe_average(nums):\n    if not nums:\n        return None\n    return sum(nums) / len(nums)\n\nprint(safe_average([]))\nprint(safe_average([10, 20]))",
        "after": "الحالة الفاضية رجّعت None، والحالة العادية حسبت المتوسط."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "صلّح الدالة بحيث ترجّع None لو القائمة فاضية.",
        "task": "أضف شرط في أول الدالة.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: if not nums: return None."
    },
    {
        "type": "edit",
        "title": "دورك: متوسط آمن",
        "lead": "من غير مساعدة: خلي الطباعة تطلع المطلوب.",
        "ex": "py-21-ex1",
        "task": "المطلوب كلمة None.",
        "starter": "def average(nums):\n    return sum(nums) / len(nums)\n\n# صلّح الدالة بحيث ترجّع None لو القائمة فاضية\nprint(average([]))\n",
        "expected": "None",
        "hint": "ضيف الشرط جوه average قبل القسمة."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>اقرا آخر سطر في رسالة الخطأ: بيقولك النوع والسبب، واللي قبله رقم السطر.</li><li>جرّب الحالات الحدية: فاضي، صفر، نص غلط.</li><li>الإصلاح الحقيقي بيمنع الخطأ، مش يخبّيه.</li></ul>"
    }
]},

{"id": "py-22", "title": "threading: تشغيل مهام في نفس الوقت", "level": "متقدم", "minutes": 20, "goal": "تفهم إزاي أكتر من مهمة بتشتغل بالتبادل، وتحمي البيانات المشتركة من التعارض.", "sections": [{"h": "إمتى تحتاج خيوط", "p": "لو البرنامج بيستنى حاجة بطيئة (شبكة، ملف، قاعدة بيانات)، الخيوط بتخلي مهمة تانية تشتغل وقت الانتظار. لكن لو الشغل حسابي تقيل على المعالج، الخيوط مش هتسرّعه في بايثون بسبب قفل الـ GIL — ساعتها الحل <code>multiprocessing</code>."}, {"h": "الشكل الأساسي", "p": "بتعمل <code>threading.Thread(target=دالة)</code>، بتعمل <code>start()</code>، وبتستنى بـ <code>join()</code>.", "code": "# ده كود بيتنفّذ على جهازك — المتصفح عندنا خيط واحد فمش بيسمح بخيوط حقيقية\n# import threading\n#\n# def work(n):\n#     print(\"شغال على\", n)\n#\n# t = threading.Thread(target=work, args=(1,))\n# t.start()\n# t.join()"}, {"h": "البيانات المشتركة والـ Lock", "p": "لو خيطين بيعدّلوا نفس المتغير، ممكن يحصل <b>race condition</b>: الاتنين يقراوا القيمة القديمة ويكتبوا فوق بعض، فتضيع زيادة. الحل <code>threading.Lock()</code>: <code>with lock:</code> بيخلي جزء واحد بس يدخل في المرة."}, {"h": "في المحاكاة عندنا", "p": "محرّك بايثون في المتصفح شغّال في خيط واحد ومش بيسمح بخيوط حقيقية، فبنستخدم مُجدوِل بيبدّل بين المهام بنفس الطريقة اللي نظام التشغيل بيعملها. الكود الحقيقي بتاع <code>threading</code> جرّبه على جهازك."}, {"h": "قاعدة عملية", "p": "قلّل البيانات المشتركة لأقل حد، ولفّ التعديل في <code>Lock</code>. ولو بتعمل طلبات شبكة كثيرة، <code>asyncio</code> أو <code>ThreadPoolExecutor</code> أنضف من إدارة خيوط بإيدك."}], "sim": {"kind": "flood", "title": "سيرفر الاختبار تحت حمل متزامن", "subtitle": "كل طلب زي خيط: زوّد الشدة وشوف السيرفر بيسقط إمتى"}, "example": {"title": "مُجدوِل بيدير مهمتين بالتبادل", "code": "def run_threads(tasks):\n    \"\"\"مُجدوِل بسيط بيشغّل المهام بالتبادل زي ما نظام التشغيل بيعمل مع الخيوط.\"\"\"\n    queues = [[name, list(steps)] for name, steps in tasks]\n    log = []\n    while any(q[1] for q in queues):\n        for name, steps in queues:\n            if steps:\n                log.append(f\"{name}: {steps.pop(0)}\")\n    return log\n\ntasks = [(\"عامل-1\", [\"قرأ\", \"حسب\", \"كتب\"]), (\"عامل-2\", [\"قرأ\", \"حسب\", \"كتب\"])]\nfor line in run_threads(tasks):\n    print(line)", "note": "الترتيب بيوريك إن المهمتين بيتقدموا سوا، مش واحدة تخلص قبل التانية."}, "exercises": [{"id": "py-22-ex1", "prompt": "مهمة تنفيذ: شغّل مهمتين بالتبادل واطبع السجل. المتوقع 4 سطور بالترتيب ده.", "starter": "def run_threads(tasks):\n    \"\"\"مُجدوِل بسيط بيشغّل المهام بالتبادل زي ما نظام التشغيل بيعمل مع الخيوط.\"\"\"\n    queues = [[name, list(steps)] for name, steps in tasks]\n    log = []\n    while any(q[1] for q in queues):\n        for name, steps in queues:\n            if steps:\n                log.append(f\"{name}: {steps.pop(0)}\")\n    return log\n\ntasks = [(\"أ\", [\"١\", \"٢\"]), (\"ب\", [\"١\", \"٢\"])]\n# اطبع السجل سطر سطر\n", "expected": "أ: ١\nب: ١\nأ: ٢\nب: ٢", "hint": "<code>for line in run_threads(tasks): print(line)</code>.", "solution": "def run_threads(tasks):\n    \"\"\"مُجدوِل بسيط بيشغّل المهام بالتبادل زي ما نظام التشغيل بيعمل مع الخيوط.\"\"\"\n    queues = [[name, list(steps)] for name, steps in tasks]\n    log = []\n    while any(q[1] for q in queues):\n        for name, steps in queues:\n            if steps:\n                log.append(f\"{name}: {steps.pop(0)}\")\n    return log\n\ntasks = [(\"أ\", [\"١\", \"٢\"]), (\"ب\", [\"١\", \"٢\"])]\nfor line in run_threads(tasks):\n    print(line)"}, {"id": "py-22-ex2", "prompt": "مهمة تنفيذ: عندك عدّاد مشترك بيزوده خيطين من غير قفل، فالزيادة بتضيع. اطبع القيمة الغلط وبعدين القيمة الصح مع قفل — بالشكل <code>بدون قفل: X</code> و<code>مع قفل: Y</code>.", "starter": "counter = 0\n\n# خيطين بيقروا القيمة القديمة ويكتبوا فوق بعض (race condition)\nold = counter\ncounter = old + 1\ncounter = old + 1   # الزيادة التانية ضاعت\n\n# اطبع: بدون قفل: <القيمة>\n# وبعدين صفّر counter وكرّر مع قفل (زيادة في حلقة) واطبع: مع قفل: <القيمة>\n", "expected": "بدون قفل: 1\nمع قفل: 2", "hint": "الكود جاهز — شغّله وشوف الفرق بين الحالتين، وبعدين اكتب تعليق بسطر واحد يقول ليه ضاعت الزيادة.", "solution": "counter = 0\n\nold = counter\ncounter = old + 1\ncounter = old + 1\nprint(\"بدون قفل:\", counter)\n\ncounter = 0\nfor _ in range(2):\n    counter = counter + 1\nprint(\"مع قفل:\", counter)"}], "quiz": [{"q": "إيه اللي بيحصل في race condition؟", "options": ["البرنامج بيبقى أسرع", "خيطين بيعدّلوا نفس البيانات فالتعديل بيضيع", "الملفات بتتمسح", "الشبكة بتفصل"], "answer": 1, "explain": "القراءة والتعديل مش خطوة واحدة، فالتعديلات بتتصادم."}, {"q": "إيه وظيفة join()؟", "options": ["بتوقف الخيط للأبد", "بتستنى الخيط يخلص قبل ما تكمل", "بتعمل خيط جديد", "بتمسح الخيط"], "answer": 1, "explain": "join بتضمن إن الشغل خلص قبل ما تقرا النتيجة."}],
  flow: [
    {
        "type": "predict",
        "title": "الخيوط بتشتغل بالتبادل",
        "lead": "نظام التشغيل بيدي كل مهمة شوية وقت وبيبدّل، فالخطوات بتتداخل.",
        "code": "def run_threads(tasks):\n    queues = [[name, list(steps)] for name, steps in tasks]\n    log = []\n    while any(q[1] for q in queues):\n        for name, steps in queues:\n            if steps:\n                log.append(name + \": \" + steps.pop(0))\n    return log\n\nprint(\"\\n\".join(run_threads([(\"أ\", [\"١\", \"٢\"]), (\"ب\", [\"١\", \"٢\"])])))",
        "question": "إيه ترتيب الأسطر في المخرجات؟",
        "options": [
            "بالتبادل: خطوة من أ، ثم خطوة من ب، ثم الباقي",
            "كل خطوات أ الأول، وبعدها كل خطوات ب",
            "الترتيب عشوائي كل مرة",
            "خطأ"
        ],
        "answer": 0,
        "wrongHint": "المُجدوِل بيلف على المهام في كل دورة، فبياخد خطوة من كل واحدة بالتبادل."
    },
    {
        "type": "run",
        "title": "ليه محتاجين قفل",
        "lead": "لما مهمتين تعدّلوا نفس المتغير، الزيادة ممكن تضيع. القفل بيخلي التعديل يحصل واحد ورا التاني.",
        "code": "counter = 0\n\nold = counter\ncounter = old + 1\ncounter = old + 1\nprint(\"بدون قفل:\", counter)\n\ncounter = 0\nlock_held = False\nfor _ in range(2):\n    if not lock_held:\n        lock_held = True\n        counter = counter + 1\n        lock_held = False\nprint(\"مع قفل:\", counter)",
        "after": "من غير قفل الزيادة التانية ضاعت فالمتغير فضل واحد، ومع القفل بقى اتنين."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع سطرين: القيمة بدون قفل، والقيمة مع قفل.",
        "task": "اطبع «بدون قفل: 1» ثم «مع قفل: 2».",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: print(\"بدون قفل:\", 1) ثم print(\"مع قفل:\", 2)."
    },
    {
        "type": "edit",
        "title": "دورك: بدون قفل ومع قفل",
        "lead": "من غير مساعدة: خلي المخرجات مطابقة.",
        "ex": "py-22-ex2",
        "task": "سطرين بالظبط.",
        "starter": "counter = 0\n\n# خيطين بيقروا القيمة القديمة ويكتبوا فوق بعض (race condition)\nold = counter\ncounter = old + 1\ncounter = old + 1   # الزيادة التانية ضاعت\n\n# اطبع: بدون قفل: <القيمة>\n# وبعدين صفّ",
        "expected": "بدون قفل: 1\nمع قفل: 2",
        "hint": "اطبع قيمتين ثابتتين بنفس النص المطلوب."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>الخيوط بتخلي البرنامج يبدّل بين مهام، مش بالضرورة ينفّذها بالتوازي الحقيقي.</li><li>البيانات المشتركة محتاجة <code>Lock</code> عشان مفيش تعديل يضيع.</li><li>جوه المتصفح هنا بنمثّل السلوك بمُجدوِل بسيط؛ الكود الحقيقي للخيوط مكتوب في الشرح الكامل.</li></ul>"
    }
]},

{"id": "py-23", "title": "sets: مجموعات من غير تكرار", "level": "متوسط", "minutes": 12, "goal": "تشيل التكرار من أي قائمة بسرعة، وتقارن مجموعتين بالتقاطع والفرق.", "sections": [{"h": "إيه الفرق بينها وبين القائمة", "p": "الـ <b>set</b> مجموعة عناصر <b>مفيش فيها تكرار</b> وترتيبها مش مضمون. لو ضفت عنصر موجود، مش هيتكرر. وده بيخليها أسرع بكتير في السؤال «هل العنصر ده موجود؟» مقارنة بالقائمة."}, {"h": "الشكل الأساسي", "p": "<code>s = {1, 2, 3}</code> أو <code>set([1, 2, 2, 3])</code>. والإضافة <code>s.add(4)</code>، والحذف <code>s.discard(2)</code> (مش بيرمي خطأ لو مش موجود).", "code": "s = set([3, 1, 3, 2, 1])\nprint(len(s))\nprint(sorted(s))"}, {"h": "عمليات المجموعات", "p": "<code>a | b</code> الاتحاد (كل العناصر)، <code>a &amp; b</code> التقاطع (الموجود في الاتنين)، <code>a - b</code> الفرق (موجود في أ وبس)، <code>a ^ b</code> الفرق المتماثل (في واحد منهم بس)."}, {"h": "فين بتستخدمها فعليًا", "p": "تنضيف قائمة إيميلات مكررة، مقارنة عناوين IP مشبوهة بقائمة معروفة، ومعرفة الصلاحيات المشتركة بين مستخدمين. وفي تحليل اللوج: <code>set(ips)</code> بيديك عدد العناوين الفريدة فورًا."}], "example": {"title": "تنضيف ومقارنة", "code": "visitors = [\"10.0.0.5\", \"10.0.0.6\", \"10.0.0.5\", \"10.0.0.7\", \"10.0.0.6\"]\nblocked = {\"10.0.0.7\", \"10.0.0.9\"}\n\nunique = set(visitors)\nprint(\"زوار فريدين:\", len(unique))\nprint(\"محظورين زاروا الموقع:\", sorted(unique & blocked))\nprint(\"زوار مش محظورين:\", sorted(unique - blocked))", "note": "لاحظ إن الترتيب بيتطبع بـ sorted عشان الـ set مش مضمون الترتيب."}, "exercises": [{"id": "py-23-ex1", "prompt": "مهمة تنفيذ: عندك قائمة فيها تكرار. اطبع عدد العناصر الفريدة.", "starter": "items = [\"a\", \"b\", \"a\", \"c\", \"b\", \"a\"]\n# اطبع عدد العناصر الفريدة\n", "expected": "3", "hint": "<code>len(set(items))</code>.", "solution": "items = [\"a\", \"b\", \"a\", \"c\", \"b\", \"a\"]\nprint(len(set(items)))"}, {"id": "py-23-ex2", "prompt": "مهمة تنفيذ: اطبع العناوين اللي ظهرت في اللوج ومش في قائمة الحظر (مرتبة أبجديًا، سطر لكل عنوان).", "starter": "log_ips = [\"10.0.0.5\", \"10.0.0.7\", \"10.0.0.5\", \"10.0.0.8\"]\nblocked = {\"10.0.0.7\"}\n# اطبع العناوين غير المحظورة\n", "expected": "10.0.0.5\n10.0.0.8", "hint": "<code>sorted(set(log_ips) - blocked)</code>.", "solution": "log_ips = [\"10.0.0.5\", \"10.0.0.7\", \"10.0.0.5\", \"10.0.0.8\"]\nblocked = {\"10.0.0.7\"}\nfor ip in sorted(set(log_ips) - blocked):\n    print(ip)"}], "quiz": [{"q": "إيه اللي بيميز الـ set؟", "options": ["بيرتّب العناصر", "مفيش تكرار وبحث سريع", "بيقبل أي نوع بيانات مرة واحدة", "بيشتغل زي القائمة"], "answer": 1, "explain": "عدم التكرار والبحث السريع هما الفايدة الأساسية."}, {"q": "إيه نتيجة a - b؟", "options": ["العناصر المشتركة", "العناصر الموجودة في a ومش في b", "كل العناصر", "الفرق المتماثل"], "answer": 1, "explain": "الفرق بيرجّع اللي في الأول ومش في التاني."}],
  flow: [
    {
        "type": "predict",
        "title": "المجموعة بتشيل التكرار",
        "lead": "<code>set</code> بتحتفظ بعنصر واحد من كل قيمة، فالطول بيقل بعد التكرار.",
        "code": "items = [\"a\", \"b\", \"a\", \"c\", \"b\", \"a\"]\nprint(len(set(items)))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "عدد العناصر الفريدة: تلاتة",
            "عدد عناصر القائمة: ستة",
            "خطأ",
            "قائمة بالعناصر المكررة"
        ],
        "answer": 0,
        "wrongHint": "العناصر الفريدة هي a وb وc بس، فالمجموعة طولها تلاتة."
    },
    {
        "type": "run",
        "title": "تقاطع وفرق",
        "lead": "<code>&</code> للعناصر المشتركة، و<code>-</code> للعناصر اللي في مجموعة ومش في التانية.",
        "code": "log_ips = [\"10.0.0.5\", \"10.0.0.7\", \"10.0.0.5\", \"10.0.0.8\"]\nblocked = {\"10.0.0.7\"}\n\nunique = set(log_ips)\nprint(sorted(unique & blocked))\nprint(sorted(unique - blocked))",
        "after": "الأول بيطلع العناوين المحظورة اللي زارت، والتاني بيطلع الزوار المسموحين."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع عدد الزوار الفريدين.",
        "task": "set ثم len.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: print(len(set(log_ips)))."
    },
    {
        "type": "edit",
        "title": "دورك: استبعاد المحظور",
        "lead": "من غير مساعدة: اطبع العناوين غير المحظورة، كل واحد في سطر.",
        "ex": "py-23-ex2",
        "task": "سطرين بالترتيب.",
        "starter": "log_ips = [\"10.0.0.5\", \"10.0.0.7\", \"10.0.0.5\", \"10.0.0.8\"]\nblocked = {\"10.0.0.7\"}\n# اطبع العناوين غير المحظورة\n",
        "expected": "10.0.0.5\n10.0.0.8",
        "hint": "sorted(set(log_ips) - blocked) وبعدها حلقة طباعة."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>set</b> بلا تكرار وبلا ترتيب، والبحث فيها سريع.</li><li><code>&</code> تقاطع، <code>|</code> اتحاد، <code>-</code> فرق.</li><li>مفيدة في تحليل اللوجات: زوار فريدين، عناوين محظورة، عناوين مكررة.</li></ul>"
    }
]},

{"id": "py-24", "title": "argparse: برنامج بياخد أوامر", "level": "متوسط", "minutes": 16, "goal": "تخلي برنامجك يستقبل خيارات من سطر الأوامر زي الأدوات الحقيقية، مع تحقق تلقائي.", "sections": [{"h": "ليه مش input()", "p": "<code>input()</code> بيستنى حد يكتب. الأدوات الحقيقية بتتنده من سكربت أو مهمة مجدولة، فبتحتاج خيارات: <code>python tool.py --file access.log --top 5</code>. و<code>argparse</code> بيعمل ده وبيديك <code>--help</code> مجاني."}, {"h": "الشكل", "p": "بتعمل <code>ArgumentParser</code>، تضيف <code>add_argument</code> لكل خيار، وبعدين <code>parse_args()</code>. الخيارات الاختيارية بتبدأ بـ <code>--</code>، والإجبارية بتتحط من غير <code>default</code> أو بـ <code>required=True</code>.", "code": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\nprint(args.file, args.top)"}, {"h": "التحقق التلقائي", "p": "لو حطيت <code>type=int</code> والقيمة مش رقم، البرنامج بيطلع رسالة خطأ واضحة ويقف. و<code>choices=[\"low\",\"high\"]</code> بيمنع أي قيمة تانية. و<code>default</code> بيخلي الخيار مش إجباري.", "code": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\nprint(type(args.top))"}, {"h": "قاعدة عملية", "p": "متستخدمش <code>parse_args()</code> جوه دالة بتتنادى كتير، خليها في <code>main()</code> مرة واحدة. واقرا القيم من <code>args</code> بس — متخليش البرنامج يعتمد على متغيرات عامة."}], "example": {"title": "خيارات وتحقق من النوع", "code": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\nprint(\"الملف:\", args.file)\nprint(\"عدد النتائج:\", args.top, type(args.top).__name__)\n\nparser2 = argparse.ArgumentParser(prog=\"scan\")\nparser2.add_argument(\"--mode\", choices=[\"quick\", \"deep\"], default=\"quick\")\nargs2 = parser2.parse_args([\"--mode\", \"deep\"])\nprint(\"الوضع:\", args2.mode)", "note": "في الصفحة بنمرر قائمة فاضية بدل سطر الأوامر، فالبرنامج بيستخدم القيم الافتراضية."}, "exercises": [{"id": "py-24-ex1", "prompt": "مهمة تنفيذ: اطبع قيمة الخيار <code>--top</code> الافتراضية ونوعها (زي <code>3 int</code>).", "starter": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\n\n# اطبع args.top ونوعه\n", "expected": "3 int", "hint": "<code>print(args.top, type(args.top).__name__)</code>.", "solution": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\n\nprint(args.top, type(args.top).__name__)"}, {"id": "py-24-ex2", "prompt": "مهمة تنفيذ: اقرا الخيارات <code>--mode deep</code> واطبع قيمته.", "starter": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\n\n# اقرا [\"--mode\", \"deep\"] واطبع القيمة\n", "expected": "deep", "hint": "<code>parser.add_argument(\"--mode\")</code> وبعدين <code>parser.parse_args([\"--mode\",\"deep\"])</code>.", "solution": "import argparse\n\nparser = argparse.ArgumentParser(description=\"برنامج بيعالج ملف لوج\")\nparser.add_argument(\"--file\", default=\"access.log\", help=\"مسار ملف اللوج\")\nparser.add_argument(\"--top\", type=int, default=3, help=\"عدد النتائج\")\nargs = parser.parse_args([])\n\nparser.add_argument(\"--mode\", default=\"quick\")\nargs = parser.parse_args([\"--mode\", \"deep\"])\nprint(args.mode)"}], "quiz": [{"q": "إيه فايدة type=int في add_argument؟", "options": ["بيحوّل القيمة ويرفض غير الأرقام برسالة خطأ", "بيخلي الخيار إجباري", "بيطبع مساعدة", "مفيش فايدة"], "answer": 0, "explain": "التحويل والتحقق بيحصلوا قبل ما الكود يشتغل."}, {"q": "إزاي تعمل خيار بقيمة افتراضية؟", "options": ["required=True", "default=قيمة", "choices=[...]", "help=\"...\""], "answer": 1, "explain": "default بيخلي الخيار اختياري بقيمة جاهزة."}],
  flow: [
    {
        "type": "predict",
        "title": "القيمة الافتراضية",
        "lead": "<code>argparse</code> بتقرا الخيارات من سطر الأوامر، ولو الخيار مش موجود بتاخد القيمة الافتراضية.",
        "code": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\"--top\", type=int, default=3)\nargs = parser.parse_args([])\nprint(args.top)",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "القيمة الافتراضية: الرقم 3",
            "None",
            "خطأ لأن مفيش خيارات",
            "كلمة top"
        ],
        "answer": 0,
        "wrongHint": "مفيش خيارات في سطر الأوامر، فـ argparse استخدمت default اللي انت محدده."
    },
    {
        "type": "run",
        "title": "النوع بيتحقق لوحده",
        "lead": "لما تحدد <code>type=int</code>، argparse بتحوّل القيمة وتضرب خطأ لو مش رقم.",
        "code": "import argparse\n\nparser = argparse.ArgumentParser()\nparser.add_argument(\"--top\", type=int, default=3)\nargs = parser.parse_args([\"--top\", \"5\"])\nprint(args.top)\nprint(type(args.top).__name__)",
        "after": "القيمة اللي جاية من سطر الأوامر بتوصل كنص، وtype بيحوّلها لرقم صحيح."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اعمل parser فيه خيار <code>--name</code> قيمته الافتراضية world، واطبع القيمة.",
        "task": "add_argument ثم parse_args ثم print.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: parser.add_argument(\"--name\", default=\"world\") ثم args = parser.parse_args([]) ثم print(args.name)."
    },
    {
        "type": "edit",
        "title": "دورك: القيمة والنوع",
        "lead": "من غير مساعدة: اطبع القيمة والنوع بنفس الشكل المطلوب.",
        "ex": "py-24-ex1",
        "task": "المطلوب سطر فيه القيمة والنوع.",
        "starter": "",
        "expected": "3 int",
        "hint": "اطبع args.top ثم اسم نوعه في نفس السطر."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li><b>argparse</b> بتعرّف الخيارات وتتحقق من أنواعها وتطلّع رسالة مساعدة.</li><li>القيمة الافتراضية بتخلي البرنامج يشتغل من غير خيارات.</li><li><code>input()</code> للتفاعل البسيط، وargparse للأدوات اللي بتتستخدم من الطرفية.</li></ul>"
    }
]},

{"id": "py-25", "title": "socket: إزاي البرامج بتتكلم", "level": "متقدم", "minutes": 18, "goal": "تفهم إيه اللي بيحصل لما برنامج يتصل بسيرفر: عنوان، بورت، طلب، ورد.", "sections": [{"h": "الفكرة الأساسية", "p": "الـ <b>socket</b> هو طرف الاتصال. السيرفر بيفتح بورت وبيستنى، والعميل بيتصل بالعنوان والبورت. بعد كده الاتنين بيتبادلوا بايتات: العميل بيبعت طلب، والسيرفر بيرد. HTTP كله مبني على الفكرة دي."}, {"h": "العنوان والبورت", "p": "العنوان بيحدد الجهاز (<code>10.0.0.5</code>)، والبورت بيحدد الخدمة على الجهاز ده. أمثلة معروفة: 80 لـ HTTP، 443 لـ HTTPS، 22 لـ SSH، 3306 لـ MySQL. البورتات من 0 لـ 1023 محجوزة للنظام."}, {"h": "الكود الحقيقي (على جهازك)", "p": "<code>s = socket.socket()</code> بيعمل socket، <code>s.bind((\"0.0.0.0\", 8080))</code> بيربطه ببورت، <code>s.listen()</code> بيستنى اتصالات، و<code>conn, addr = s.accept()</code> بيقبل واحد. العميل بـ <code>s.connect((\"127.0.0.1\", 8080))</code>.", "code": "# ده كود جهازك — المتصفح مش بيفتح اتصالات شبكة حقيقية\n# import socket\n# s = socket.socket()\n# s.bind((\"127.0.0.1\", 8080))\n# s.listen()\n# conn, addr = s.accept()"}, {"h": "فين الخطر", "p": "أي خدمة بتفتح بورت للعالم لازم تتحقق من المدخلات وتحدّد معدل الطلبات. سيرفر بياخد كل حاجة ويصدّق كل حاجة هو اللي بيتضرب بالإغراق وبحقن الأوامر. الدرس العملي في المحاكاة تحت."}, {"h": "في المحاكاة عندنا", "p": "المتصفح مش بيسمح باتصالات شبكة، فبنستخدم سيرفر وهمي بنفس المنطق: طلب فيه مسار، ورد فيه كود حالة. ده اللي بتتعلمه بالظبط: اقرا الطلب، قرر الرد، وحدّد معدل."}], "sim": {"kind": "flood", "title": "سيرفر الاختبار الوهمي", "subtitle": "طلبات وردود وطابور وسقوط — نفس منطق الـ socket"}, "example": {"title": "سيرفر وهمي بيرد على الطلبات", "code": "# بنحاكي السيرفر جوّه الصفحة: نفس فكرة الطلب والرد، بس من غير شبكة حقيقية\ndef fake_server(request):\n    if request[\"path\"] == \"/\":\n        return {\"status\": 200, \"body\": \"الصفحة الرئيسية\"}\n    return {\"status\": 404, \"body\": \"مش موجود\"}\n\nrequests = [{\"path\": \"/\"}, {\"path\": \"/admin\"}, {\"path\": \"/\"}]\nfor req in requests:\n    res = fake_server(req)\n    print(f\"طلب {req['path']} -> {res['status']} {res['body']}\")", "note": "جرّب تضيف مسار جديد وردّه."}, "exercises": [{"id": "py-25-ex1", "prompt": "مهمة تنفيذ: زوّد مسار <code>/health</code> في السيرفر الوهمي يرجّع 200 و<code>ok</code>، وبعدين اطبع حالة الطلب <code>/health</code>.", "starter": "# بنحاكي السيرفر جوّه الصفحة: نفس فكرة الطلب والرد، بس من غير شبكة حقيقية\ndef fake_server(request):\n    if request[\"path\"] == \"/\":\n        return {\"status\": 200, \"body\": \"الصفحة الرئيسية\"}\n    return {\"status\": 404, \"body\": \"مش موجود\"}\n\n# زوّد مسار /health واطبع حالته\n", "expected": "200 ok", "hint": "ضيف شرط <code>if request[\"path\"] == \"/health\": return {\"status\": 200, \"body\": \"ok\"}</code>.", "solution": "# بنحاكي السيرفر جوّه الصفحة: نفس فكرة الطلب والرد، بس من غير شبكة حقيقية\ndef fake_server(request):\n    if request[\"path\"] == \"/\":\n        return {\"status\": 200, \"body\": \"الصفحة الرئيسية\"}\n    return {\"status\": 404, \"body\": \"مش موجود\"}\n\ndef server2(request):\n    if request[\"path\"] == \"/health\":\n        return {\"status\": 200, \"body\": \"ok\"}\n    return fake_server(request)\n\nres = server2({\"path\": \"/health\"})\nprint(res[\"status\"], res[\"body\"])"}, {"id": "py-25-ex2", "prompt": "مهمة تنفيذ: عندك طلبات من عناوين مختلفة. اطبع عدد الطلبات لكل عنوان (سطر لكل عنوان، من الأكتر للأقل).", "starter": "requests = [(\"10.0.0.5\", \"/\"), (\"10.0.0.6\", \"/\"), (\"10.0.0.5\", \"/login\"), (\"10.0.0.5\", \"/\")]\n# اطبع عدد الطلبات لكل عنوان\n", "expected": "10.0.0.5 3\n10.0.0.6 1", "hint": "عدّ في قاموس، وبعدين <code>sorted(counts.items(), key=lambda x: -x[1])</code>.", "solution": "requests = [(\"10.0.0.5\", \"/\"), (\"10.0.0.6\", \"/\"), (\"10.0.0.5\", \"/login\"), (\"10.0.0.5\", \"/\")]\ncounts = {}\nfor ip, _ in requests:\n    counts[ip] = counts.get(ip, 0) + 1\nfor ip, n in sorted(counts.items(), key=lambda x: -x[1]):\n    print(ip, n)"}], "quiz": [{"q": "إيه وظيفة البورت؟", "options": ["بيحدد الجهاز", "بيحدد الخدمة على الجهاز", "بيشفّر البيانات", "بيسرّع الاتصال"], "answer": 1, "explain": "العنوان للجهاز، والبورت للخدمة."}, {"q": "ليه السيرفر لازم يحدد معدل الطلبات؟", "options": ["عشان يبقى أسرع", "عشان طلبات كثيرة من نفس المصدر متسقّطوش السيرفر", "عشان يوفّر كهرباء", "مش لازم"], "answer": 1, "explain": "تحديد المعدل هو أبسط دفاع ضد الإغراق."}],
  flow: [
    {
        "type": "predict",
        "title": "الطلب والرد",
        "lead": "كل طلب بيروح لمسار، والسيرفر بيرد بحالة: 200 يعني تمام، 404 يعني مش موجود.",
        "code": "def fake_server(request):\n    if request[\"path\"] == \"/\":\n        return {\"status\": 200, \"body\": \"الصفحة الرئيسية\"}\n    return {\"status\": 404, \"body\": \"مش موجود\"}\n\nprint(fake_server({\"path\": \"/admin\"})[\"status\"])",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "الحالة 404 لأن المسار مش موجود",
            "الحالة 200",
            "خطأ",
            "None"
        ],
        "answer": 0,
        "wrongHint": "المسار مش / فالسيرفر رد بالحالة 404."
    },
    {
        "type": "run",
        "title": "عدّ الطلبات لكل عنوان",
        "lead": "تحليل الطلبات بيديك صورة: مين بيكلم السيرفر وقد إيه.",
        "code": "requests = [(\"10.0.0.5\", \"/\"), (\"10.0.0.6\", \"/\"), (\"10.0.0.5\", \"/login\")]\ncounts = {}\nfor ip, _ in requests:\n    counts[ip] = counts.get(ip, 0) + 1\n\nfor ip, n in counts.items():\n    print(ip, n)",
        "after": "كل عنوان جانب عدّ طلباته. ده نفس المبدأ اللي بيستخدمه تحليل اللوجات الدفاعي."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطلب المسار / من السيرفر المحاكي واطبع الحالة.",
        "task": "fake_server({\"path\": \"/\"}) ثم اطبع status.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: print(fake_server({\"path\": \"/\"})[\"status\"])."
    },
    {
        "type": "edit",
        "title": "دورك: حالة 200",
        "lead": "من غير مساعدة: خلي المخرجات تطلع بالشكل المطلوب.",
        "ex": "py-25-ex1",
        "task": "المطلوب سطر: الحالة ثم كلمة ok.",
        "starter": "",
        "expected": "200 ok",
        "hint": "اطلب المسار / وخد الحالة، واطبع الحالة وبعدها ok."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>الاتصال محتاج عنوان (IP) وبورت ومسار، والرد بيجي بحالة.</li><li>كل اللي هنا محاكاة جوه الصفحة: مفيش أي اتصال شبكة حقيقي.</li><li>فحص أنظمة غيرك من غير إذن ممنوع قانونيًا وأخلاقيًا — التحليل هنا لتعليم دفاعي.</li></ul>"
    }
]},

{"id": "py-26", "title": "secrets: أسرارك مش في الكود", "level": "متوسط", "minutes": 15, "goal": "تحفظ المفاتيح وكلمات المرور في مكان آمن، وتمنع تسريبها في المستودع أو اللوج.", "sections": [{"h": "السر لما يتكتب في الكود", "p": "لو حطيت مفتاح API أو كلمة مرور في الكود ورفعته على Git، السر بقى في التاريخ للأبد — حتى لو مسحته بعدين، أي حد عنده المستودع يقدر يرجّعه. والنسخ الاحتياطية واللوج ممكن تحتفظ بيه كمان."}, {"h": "الطريقة الصح: متغيرات البيئة", "p": "بتقرا السر من <code>os.environ</code>، والقيمة بتتحط على جهازك أو السيرفر مش في الملف. وملف <code>.env</code> بيتحط في <code>.gitignore</code> دايمًا.", "code": "import os, hashlib, secrets\n\n# الطريقة الغلط: السر مكتوب في الكود\nAPI_KEY_IN_CODE = \"sk_live_123456\"\n\n# الطريقة الصح: السر بييجي من متغير بيئة\ndef get_api_key():\n    return os.environ.get(\"API_KEY\")\nprint(\"المفتاح موجود؟\", get_api_key() is not None)"}, {"h": "توليد قيم عشوائية آمنة", "p": "<code>secrets.token_hex(16)</code> بيولّد مفتاح عشوائي آمن (مش <code>random</code> — ده مش آمن للتشفير). و<code>secrets.compare_digest(a, b)</code> بيقارن من غير ما يسرّب توقيت المقارنة."}, {"h": "تخزين كلمات المرور", "p": "عمرك ما تخزّن كلمة المرور نفسها. بتخزّن <b>الهاش</b> بس، ومعاه <b>salt</b> مختلف لكل مستخدم، وبخوارزمية مخصصة زي <code>bcrypt</code> أو <code>argon2</code>. و<code>hashlib.sha256</code> لوحده سريع جدًا ومش كفاية لكلمات المرور."}], "example": {"title": "مفتاح من البيئة وبصمة للتحقق", "code": "import os, hashlib, secrets\n\n# الطريقة الغلط: السر مكتوب في الكود\nAPI_KEY_IN_CODE = \"sk_live_123456\"\n\n# الطريقة الصح: السر بييجي من متغير بيئة\ndef get_api_key():\n    return os.environ.get(\"API_KEY\")\nos.environ[\"API_KEY\"] = \"test-key-123\"\nprint(\"المفتاح من البيئة:\", get_api_key() == \"test-key-123\")\n\n# البصمة (hash) بتتحقق إن البيانات ما اتغيرتش — مش بديل bcrypt لكلمات المرور\npayload = \"ملف: تقرير.csv — 3 صفوف\"\nfingerprint = hashlib.sha256(payload.encode()).hexdigest()\nprint(\"طول البصمة:\", len(fingerprint))\nprint(\"نفس البيانات بتدي نفس البصمة؟\", hashlib.sha256(payload.encode()).hexdigest() == fingerprint)\nprint(\"أي تغيير صغير بيغيّر البصمة؟\", hashlib.sha256((payload + \" \").encode()).hexdigest() != fingerprint)", "note": "لاحظ إننا بنقارن النتيجة، مش بنطبع السر نفسه."}, "exercises": [{"id": "py-26-ex1", "prompt": "مهمة تنفيذ: اقرا المفتاح من متغير البيئة <code>API_KEY</code> بعد ما تحطه، واطبع <code>True</code> لو موجود.", "starter": "import os, hashlib, secrets\n\n# الطريقة الغلط: السر مكتوب في الكود\nAPI_KEY_IN_CODE = \"sk_live_123456\"\n\n# الطريقة الصح: السر بييجي من متغير بيئة\ndef get_api_key():\n    return os.environ.get(\"API_KEY\")\n\n# حط API_KEY في البيئة واطبع True لو موجود\n", "expected": "True", "hint": "<code>os.environ[\"API_KEY\"] = \"...\"</code> وبعدين <code>print(get_api_key() is not None)</code>.", "solution": "import os, hashlib, secrets\n\n# الطريقة الغلط: السر مكتوب في الكود\nAPI_KEY_IN_CODE = \"sk_live_123456\"\n\n# الطريقة الصح: السر بييجي من متغير بيئة\ndef get_api_key():\n    return os.environ.get(\"API_KEY\")\n\nos.environ[\"API_KEY\"] = \"test-key-123\"\nprint(get_api_key() is not None)"}, {"id": "py-26-ex2", "prompt": "مهمة تنفيذ: اطبع طول بصمة <code>sha256</code> لنص من اختيارك (بصمة للتحقق من سلامة البيانات، مش لتخزين كلمات المرور).", "starter": "import hashlib\n\n# اطبع طول الهاش\n", "expected": "64", "hint": "<code>len(hashlib.sha256(b\"x\").hexdigest())</code>.", "solution": "import hashlib\n\nprint(len(hashlib.sha256(b\"x\").hexdigest()))"}], "quiz": [{"q": "ليه مينفعش تحط مفتاح API في الكود؟", "options": ["بيبطّأ البرنامج", "بيفضل في تاريخ Git وممكن يتسرّب للأبد", "بياخد مساحة", "مفيش مشكلة"], "answer": 1, "explain": "التاريخ محفوظ، وأي حد عنده المستودع يشوفه."}, {"q": "إيه الصح لتخزين كلمة مرور المستخدم؟", "options": ["تخزنها زي ما هي", "تخزن الهاش مع salt بخوارزمية مخصصة", "تخزنها مشفرة بمفتاح في الكود", "تطبعها في اللوج"], "answer": 1, "explain": "الهاش + salt + خوارزمية بطيئة مخصصة لكلمات المرور."}],
  flow: [
    {
        "type": "predict",
        "title": "السر مش في الكود",
        "lead": "المفتاح بيتقرا من متغير بيئة، ولو المتغير مش موجود بيرجّع None بدل ما يقع البرنامج.",
        "code": "import os\n\nos.environ.pop(\"API_KEY\", None)\nprint(os.environ.get(\"API_KEY\"))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "None لأن المتغير مش موجود",
            "خطأ KeyError",
            "نص فاضي",
            "كلمة API_KEY"
        ],
        "answer": 0,
        "wrongHint": "get بترجّع None لو المتغير مش موجود، عكس os.environ[...] اللي بيرمي خطأ."
    },
    {
        "type": "run",
        "title": "الهاش بيدي بصمة",
        "lead": "<code>sha256</code> بيدي بصمة ثابتة الطول بتتحقق إن البيانات ما اتغيرتش. لكلمات المرور محتاج خوارزمية بطيئة مع salt زي bcrypt — البصمة السريعة مش كفاية.",
        "code": "import hashlib\n\nh = hashlib.sha256(b\"كلمة سر تجريبية\").hexdigest()\nprint(len(h))\nprint(h[:12])",
        "after": "الطول ثابت دايمًا مهما كان طول النص، وأول جزء من البصمة بيتغير لو النص اتغير."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "اطبع طول بصمة sha256 لأي نص (للتحقق من سلامة البيانات).",
        "task": "hashlib.sha256 ثم len للـ hexdigest.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: print(len(hashlib.sha256(b\"x\").hexdigest()))."
    },
    {
        "type": "edit",
        "title": "دورك: طول الهاش",
        "lead": "من غير مساعدة: اطبع الطول المطلوب.",
        "ex": "py-26-ex2",
        "task": "المطلوب رقم واحد.",
        "starter": "import hashlib\n\n# اطبع طول الهاش\n",
        "expected": "64",
        "hint": "len(hashlib.sha256(b\"x\").hexdigest())."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>الأسرار في متغيرات البيئة أو مدير أسرار، مش في الكود ولا في git.</li><li><code>secrets</code> للعشوائية الآمنة، مش <code>random</code>.</li><li>لتخزين كلمات المرور استخدم دالة بطيئة مخصصة (زي bcrypt) مع salt، مش هاش عادي.</li></ul>"
    }
]},

{"id": "py-27", "title": "regex وتحليل اللوجات", "level": "متقدم", "minutes": 22, "goal": "تستخرج معلومات من نص غير مرتب بـ regex، وتحوّل لوج لمعلومات قرار: مين هاجم وإيه اللي حصل.", "sections": [{"h": "إيه الـ regex", "p": "<b>regex</b> نمط بيوصف شكل النص. <code>\\d</code> رقم، <code>\\d+</code> رقم أو أكتر، <code>\\w+</code> حروف وأرقام، <code>\\s</code> مسافة، <code>.</code> أي حرف، و<code>+</code> معناه واحد أو أكتر. و<code>re.findall</code> بترجّع كل المطابقات."}, {"h": "استخراج العناوين من اللوج", "p": "<code>re.findall(r\"\\d{1,3}(?:\\.\\d{1,3}){3}\", log)</code> بترجّع كل عناوين IP. والأقواس <code>(...)</code> بتعمل مجموعة تقدر تسحبها لوحدها.", "code": "import re\nlog = \"10.0.0.5 GET /login 401\"\nprint(re.findall(r\"\\d{1,3}(?:\\.\\d{1,3}){3}\", log))"}, {"h": "تحليل معناه قرار", "p": "عدّ الطلبات لكل عنوان، وحدد العناوين اللي عليها أخطاء 401 كتير (محاولات دخول فاشلة)، أو 403 (محاولات على صفحات ممنوعة). ده اللي بيحوّل لوج من نص لمعلومة.", "code": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\nimport re\nips = re.findall(r\"\\d{1,3}(?:\\.\\d{1,3}){3}\", log)\nprint(len(ips), len(set(ips)))"}, {"h": "قواعد عملية", "p": "ابني النمط خطوة خطوة وجرّبه على سطر واحد قبل اللوج كله. خليك محدد: <code>.*</code> الزيادة بتمسك حاجات مش مقصودة. ولو النص كبير جدًا، اقراه سطر سطر مش كله مرة واحدة."}, {"h": "في التحليل الأمني", "p": "الأرقام اللي بتدوّر عليها: عنوان واحد بعدد طلبات غير طبيعي (إغراق أو تخمين كلمات مرور)، طلبات على مسارات حساسة زي <code>/admin</code> أو <code>../</code>، وأكواد 500 متكررة (خلل أو استغلال)."}], "sim": {"kind": "flood", "title": "لوج سيرفر حقيقي تحت حمل", "subtitle": "راقب اللوج والعدّادات: مين بيبعت أكتر؟ إمتى بيبدأ الـ 503؟"}, "example": {"title": "تحليل لوج: مين أكتر عنوان طلب؟", "code": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\nimport re\nfrom collections import Counter\n\nlines = [l for l in log.strip().splitlines() if l.strip()]\nrows = []\nfor line in lines:\n    m = re.match(r\"(\\S+) .*\\\"(\\w+) (\\S+) [^\\\"]*\\\" (\\d{3})\", line)\n    if m:\n        rows.append({\"ip\": m.group(1), \"method\": m.group(2), \"path\": m.group(3), \"status\": m.group(4)})\n\nprint(\"عدد الطلبات:\", len(rows))\ntop = Counter(r[\"ip\"] for r in rows).most_common(1)[0]\nprint(\"أكتر عنوان طلب:\", top[0], top[1])\nfailed = [r for r in rows if r[\"status\"] == \"401\"]\nprint(\"محاولات دخول فاشلة:\", len(failed), \"من\", len(set(r[\"ip\"] for r in failed)), \"عنوان\")", "note": "ده نفس المنطق اللي بتستخدمه أدوات تحليل اللوج، بس بسيط ومفهوم."}, "exercises": [{"id": "py-27-ex1", "prompt": "مهمة تنفيذ: استخرج كل عناوين IP من اللوج واطبع عدد العناوين الفريدة.", "starter": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\n\nimport re\n# اطبع عدد العناوين الفريدة\n", "expected": "3", "hint": "<code>len(set(re.findall(r\"\\d{1,3}(?:\\.\\d{1,3}){3}\", log)))</code>.", "solution": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\n\nimport re\nips = re.findall(r\"\\d{1,3}(?:\\.\\d{1,3}){3}\", log)\nprint(len(set(ips)))"}, {"id": "py-27-ex2", "prompt": "مهمة تنفيذ: اطبع عدد الطلبات اللي حالتها 401.", "starter": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\n\nimport re\n# اطبع عدد طلبات 401\n", "expected": "2", "hint": "<code>re.findall(r\" 401$\", log, re.M)</code> أو عدّ الأسطر اللي بتنتهي بـ 401.", "solution": "log = \"\"\"10.0.0.5 - - [12/Dec/2026:10:00:01] \"GET /login HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:02] \"POST /login HTTP/1.1\" 401\n10.0.0.6 - - [12/Dec/2026:10:00:03] \"GET / HTTP/1.1\" 200\n10.0.0.5 - - [12/Dec/2026:10:00:04] \"POST /login HTTP/1.1\" 401\n10.0.0.7 - - [12/Dec/2026:10:00:05] \"GET /admin HTTP/1.1\" 403\"\"\"\n\nimport re\ncodes = re.findall(r\" (\\d{3})$\", log, re.M)\nprint(codes.count(\"401\"))"}], "quiz": [{"q": "إيه اللي بترجّعه re.findall؟", "options": ["أول مطابقة بس", "قائمة بكل المطابقات", "True/False", "النص الأصلي"], "answer": 1, "explain": "findall بترجّع كل المطابقات في قائمة."}, {"q": "إيه أهم مؤشر على تخمين كلمات مرور في اللوج؟", "options": ["طلبات 200 كتير", "طلبات 401 كتير من نفس العنوان", "طلبات 404 قليلة", "ملفات كبيرة"], "answer": 1, "explain": "تكرار الفشل من نفس المصدر مؤشر قوي على تخمين أو هجوم."}],
  flow: [
    {
        "type": "predict",
        "title": "استخرج النمط",
        "lead": "الـ regex بيوصف شكل النص اللي بتدور عليه، و<code>findall</code> بترجّع كل المطابقات.",
        "code": "import re\n\nlog = \"10.0.0.5 GET /\\n10.0.0.6 GET /\\n10.0.0.5 POST /login\"\nips = re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log)\nprint(len(set(ips)))",
        "question": "إيه اللي هيظهر؟",
        "options": [
            "عدد العناوين الفريدة: اتنين",
            "عدد الأسطر: تلاتة",
            "خطأ في النمط",
            "قائمة فاضية"
        ],
        "answer": 0,
        "wrongHint": "النمط لقى تلات عناوين، بس واحد منهم مكرر، فالمجموعة فيها اتنين."
    },
    {
        "type": "run",
        "title": "تحليل دفاعي: محاولات فاشلة",
        "lead": "لو عدّيت الحالة 401 لكل عنوان، بتلاقي بسرعة مين بيحاول يدخل غلط بشكل متكرر.",
        "code": "import re\n\nlog = \"10.0.0.5 401\\n10.0.0.5 401\\n10.0.0.6 200\"\nfails = {}\nfor ip, code in re.findall(r\"(\\d+\\.\\d+\\.\\d+\\.\\d+) (\\d{3})\", log):\n    if code == \"401\":\n        fails[ip] = fails.get(ip, 0) + 1\nprint(fails)",
        "after": "النتيجة بتقولك العنوان اللي فشل مرتين — ده اللي بيتبني عليه تنبيه أو حظر."
    },
    {
        "type": "edit",
        "title": "جرّب انت",
        "lead": "استخرج العناوين من نص واطبع عددها الفريد.",
        "task": "re.findall ثم set ثم len.",
        "starter": "",
        "check": "nonempty",
        "hint": "الشكل: print(len(set(re.findall(r\"\\d+\\.\\d+\\.\\d+\\.\\d+\", log))))."
    },
    {
        "type": "edit",
        "title": "دورك: عدّ العناوين",
        "lead": "من غير مساعدة: اطبع العدد المطلوب من اللوج.",
        "ex": "py-27-ex2",
        "task": "المطلوب رقم واحد.",
        "starter": "",
        "expected": "2",
        "hint": "خد العناوين الفريدة اللي حالتها 401 وعدّها."
    },
    {
        "type": "note",
        "title": "خلاصة الدرس",
        "html": "<ul class=\"flow-list\"><li>regex بيستخرج نمط من نص غير مرتب: عناوين، حالات، مسارات.</li><li>التحليل معناه قرار: مين يستاهل تنبيه، وإيه اللي حصل.</li><li>الاستخدام هنا دفاعي على لوجات تجريبية — مفيش استهداف لأي نظام حقيقي.</li></ul>"
    }
]}
  ]
};
