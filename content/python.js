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
    }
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
},

/* ---------------------------------------------------------------- 02 */
{
  id: 'py-02',
  title: 'الشروط والتحكم في المسار',
  level: 'مبتدئ',
  minutes: 12,
  goal: 'تخلي الكود ياخد قرار: لو كذا اعمل كذا، وإلا اعمل حاجة تانية.',
  sections: [
    {
      h: 'if / elif / else',
      p: 'الكود بيتنفّذ من فوق لتحت، والشرط اللي يتحقق بيدخل جواه. المسافة البادئة (indentation) مش تزيين في بايثون، هي اللي بتحدد الكتلة.',
      code: 'degree = 75\nif degree >= 90:\n    print("امتياز")\nelif degree >= 50:\n    print("ناجح")\nelse:\n    print("راسب")'
    },
    {
      h: 'عمليات المقارنة والربط',
      p: '<code>==</code> يساوي، <code>!=</code> لا يساوي، <code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code>. وتربط شروط بـ <code>and</code> (لازم الاتنين) و<code>or</code> (يكفي واحد) و<code>not</code> (النفي).',
      code: 'age = 20\nhas_id = True\nif age >= 18 and has_id:\n    print("مسموح بالدخول")'
    },
    {
      h: 'أخطاء شائعة',
      p: 'استخدام <code>=</code> بدل <code>==</code> جوه الشرط (الأول تعيين والتاني مقارنة)، ونِسيان النقطتين <code>:</code>، وعدم عمل مسافة بادئة للسطر اللي جوه الشرط.'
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
    }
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
},

/* ---------------------------------------------------------------- 03 */
{
  id: 'py-03',
  title: 'الحلقات: for و while',
  level: 'مبتدئ',
  minutes: 14,
  goal: 'تكرّر نفس الشغل على مجموعة قيم من غير ما تكرر الكود بإيدك.',
  sections: [
    {
      h: 'for مع range',
      p: '<code>range(5)</code> بتطلع 0 1 2 3 4 (الرقم الأخير مش داخل). <code>range(1, 6)</code> من 1 لـ 5. و<code>range(2, 11, 2)</code> بخطوة 2.',
      code: 'for i in range(1, 4):\n    print(i)'
    },
    {
      h: 'while',
      p: 'بتفضل تلف طول ما الشرط صح. لو الشرط ما بقاش False هتلف للأبد، فخلّي بالك من متغير العدّاد.',
      code: 'count = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint("انطلق!")'
    },
    {
      h: 'break و continue',
      p: '<code>break</code> تخرج من الحلقة خلاص، و<code>continue</code> تتخطى اللفة الحالية وتكمل اللي بعدها.',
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
      starter: '# استخدم for و range\n',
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
    }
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
},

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
    }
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
},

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
    }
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
},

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
      h: 'finally و else',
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
    }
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
}

  ]
};
