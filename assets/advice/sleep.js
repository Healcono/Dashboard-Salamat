/*
 * Personal advice of the sleep assessment: which answer leads to which advice, and where the advice comes from.
 * area: the result area it belongs to; kind: 'safe' (safety first), 'doctor', 'habit'; tip: the advice; step: its short form in «برنامهٔ من»;
 * n: short name of a source; about: the reason shown in «برنامهٔ من»; src: keys of SRC in tools/sleep.html or of `src` below.
 * pick(a) returns [advice, reasons...]; a.v(q) = value of an answer, a.i(q) = index of the chosen option, a.st(area) = result of an area.
 */
(window.HC_ADVICE = window.HC_ADVICE || {}).sleep = {
  personal: true,
  src: {
    ais: { n: 'AIS 2000', t: 'Soldatos CR, Dikeos DG, Paparrigopoulos TJ. Athens Insomnia Scale. J Psychosom Res 2000;48(6):555–560.', u: 'https://pubmed.ncbi.nlm.nih.gov/11033374/' },
    acp: { n: 'ACP 2016', t: 'Qaseem A, et al. Management of chronic insomnia disorder in adults: ACP guideline. Ann Intern Med 2016;165(2):125–133.', u: 'https://doi.org/10.7326/M15-2175' },
    aasm: { n: 'AASM/SRS 2015', t: 'Watson NF, et al. Recommended amount of sleep for a healthy adult (AASM/SRS). Sleep 2015;38(6):843–844.', u: 'https://doi.org/10.5665/sleep.4716' },
    nsf: { n: 'NSF 2015', t: 'Hirshkowitz M, et al. National Sleep Foundation’s sleep time duration recommendations. Sleep Health 2015;1(1):40–43.', u: 'https://doi.org/10.1016/j.sleh.2014.12.010' },
    hyg: { n: 'Irish 2015', t: 'Irish LA, et al. The role of sleep hygiene in promoting public health. Sleep Med Rev 2015;22:23–36.', u: 'https://doi.org/10.1016/j.smrv.2014.10.001' },
    osa: { n: 'AASM 2009', t: 'Epstein LJ, et al. Clinical guideline for obstructive sleep apnea in adults. J Clin Sleep Med 2009;5(3):263–276.', u: 'https://doi.org/10.5664/jcsm.27497' },
    aasm21: { n: 'AASM 2021', t: 'Edinger JD, et al. Behavioral and psychological treatments for chronic insomnia disorder in adults: AASM guideline. J Clin Sleep Med 2021;17(2):255–262.', u: 'https://doi.org/10.5664/jcsm.8986' },
    habits: { n: 'AASM Healthy sleep habits', t: 'American Academy of Sleep Medicine. Healthy sleep habits.', u: 'https://aasm.org/wp-content/uploads/2026/11/healthy-sleep-habits-AASM.pdf' },
    regular: { n: 'NSF 2023', t: 'The importance of sleep regularity: a consensus statement of the National Sleep Foundation. Sleep Health 2023.', u: 'https://pubmed.ncbi.nlm.nih.gov/37684151/' },
    caf: { n: 'Gardiner 2023', t: 'Gardiner C, et al. The effect of caffeine on subsequent sleep: a systematic review and meta-analysis. Sleep Med Rev 2023.', u: 'https://pubmed.ncbi.nlm.nih.gov/36870101/' },
    nhsIns: { n: 'NHS Insomnia', t: 'NHS. Insomnia.', u: 'https://www.nhs.uk/conditions/insomnia/treatment/' },
    nhsOsa: { n: 'NHS Sleep apnoea', t: 'NHS. Obstructive sleep apnoea.', u: 'https://www.nhs.uk/conditions/obstructive-sleep-apnoea' },
    taper: { n: 'ASAM 2025', t: 'Joint clinical practice guideline on benzodiazepine tapering. J Gen Intern Med 2025;40(12):2814–2859.', u: 'https://doi.org/10.1007/s11606-025-09499-2' },
    alcohol: { n: 'WHO 2023', t: 'WHO. No level of alcohol consumption is safe for our health (2023).', u: 'https://www.who.int/azerbaijan/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health' }
  },
  /* What the person said. Read after "you said that ..." */
  why: {
    ais: { is: 1, fa: 'نمرهٔ بی‌خوابی شما ۶ یا بیشتر است', en: 'your insomnia score is 6 or more', ar: 'درجة الأرق لديك ٦ أو أكثر' },
    a1: { fa: 'دیر خوابتان می‌برد', en: 'you take long to fall asleep', ar: 'تتأخر في النوم' },
    a2: { fa: 'شب‌ها بیدار می‌شوید', en: 'you wake during the night', ar: 'تستيقظ ليلاً' },
    a3: { fa: 'صبح زودتر از دلخواه بیدار می‌شوید', en: 'you wake earlier than you want', ar: 'تستيقظ أبكر مما تريد' },
    a5: { fa: 'از کیفیت خوابتان راضی نیستید', en: 'you are not satisfied with your sleep quality', ar: 'لست راضياً عن جودة نومك' },
    a8: { fa: 'در روز خواب‌آلودگی زیادی دارید', en: 'you are very sleepy in the daytime', ar: 'تشعر بنعاس شديد نهاراً' },
    day: { fa: 'با وجود خواب کافی، در روز سرحال نیستید', en: 'you do not feel well in the day despite enough sleep', ar: 'لا تشعر بالنشاط نهاراً رغم كفاية نومك' },
    d6: { fa: 'کمتر از ۶ ساعت می‌خوابید', en: 'you sleep less than 6 hours', ar: 'تنام أقل من ٦ ساعات' },
    d7: { fa: 'کمتر از ۷ ساعت می‌خوابید', en: 'you sleep less than 7 hours', ar: 'تنام أقل من ٧ ساعات' },
    d9: { fa: 'بیش از ۹ ساعت می‌خوابید', en: 'you sleep more than 9 hours', ar: 'تنام أكثر من ٩ ساعات' },
    d2: { fa: 'ساعت خوابتان بین روزها بیش از یک ساعت فرق می‌کند', en: 'your sleep times differ by more than an hour between days', ar: 'يختلف موعد نومك بين الأيام أكثر من ساعة' },
    h1: { fa: 'بعد از ساعت ۱۶ چای، قهوه یا نوشیدنی کافئین‌دار می‌خورید', en: 'you have tea, coffee or other caffeine after 4 pm', ar: 'تتناول الشاي أو القهوة أو مشروبات بالكافيين بعد الرابعة عصراً' },
    h2: { fa: 'نیم‌ساعت پیش از خواب سراغ صفحهٔ موبایل، تلویزیون یا لپ‌تاپ می‌روید', en: 'you use a phone, TV or laptop in the last half hour before sleep', ar: 'تستخدم الهاتف أو التلفاز أو الحاسوب في نصف الساعة الأخيرة قبل النوم' },
    h3: { fa: 'چرت طولانی یا دیرهنگام دارید', en: 'you take long or late naps', ar: 'تأخذ قيلولة طويلة أو متأخرة' },
    h4: { fa: 'گاهی برای خوابیدن الکل یا دارو مصرف می‌کنید', en: 'you sometimes use alcohol or medicine to sleep', ar: 'تستخدم أحياناً الكحول أو الدواء لتنام' },
    h4r: { fa: 'به‌طور مرتب برای خوابیدن الکل یا دارو مصرف می‌کنید', en: 'you regularly use alcohol or medicine to sleep', ar: 'تستخدم بانتظام الكحول أو الدواء لتنام' },
    r1: { fa: 'خروپف بلند دارید', en: 'you snore loudly', ar: 'تشخر بصوت عالٍ' },
    r2: { fa: 'دیگران دیده‌اند نفستان در خواب می‌ایستد', en: 'others have seen your breathing stop in sleep', ar: 'لاحظ آخرون توقف تنفسك أثناء النوم' },
    r3: { fa: 'در روز ناخواسته چرت می‌زنید', en: 'you doze off unintentionally', ar: 'تغفو نهاراً دون قصد' },
    r3d: { fa: 'هنگام رانندگی یا در موقعیت خطرناک چرت می‌زنید', en: 'you doze while driving or in a dangerous situation', ar: 'تغفو أثناء القيادة أو في موقف خطر' }
  },
  tips: {
    drive: { area: 'apn', kind: 'safe', src: ['osa', 'nhsOsa'], about: 'خواب‌آلودگی زیاد در روز',
      tip: { fa: 'اگر هنگام رانندگی خواب‌آلودگی دارید رانندگی نکنید تا ارزیابی شود.', en: 'Do not drive while drowsy until assessed.', ar: 'لا تقد وأنت ناعس حتى يتم التقييم.' },
      step: 'تا وقتی علت خواب‌آلودگی بررسی نشده، با خواب‌آلودگی رانندگی نکنید.' },
    apnDoc: { area: 'apn', kind: 'doctor', src: ['osa', 'nhsOsa'], about: 'نشانه‌های احتمالی آپنهٔ خواب',
      tip: { fa: 'خروپف بلند، وقفهٔ تنفس یا چرت ناخواسته می‌تواند نشانهٔ آپنهٔ خواب باشد؛ برای ارزیابی (و در صورت لزوم آزمون خواب) به پزشک مراجعه کنید.', en: 'Loud snoring, breathing pauses or unintended dozing may signal sleep apnoea; see a doctor for assessment (and a sleep test if needed).', ar: 'قد يدل الشخير العالي أو توقف التنفس أو الغفوات غير المقصودة على انقطاع النفس النومي؛ راجع الطبيب للتقييم (واختبار نوم عند اللزوم).' },
      step: 'برای ارزیابی آپنهٔ خواب به پزشک مراجعه کنید.' },
    apnSed: { area: 'apn', kind: 'doctor', src: ['osa', 'nhsOsa'], about: 'نشانه‌های احتمالی آپنهٔ خواب',
      tip: { fa: 'تا آن زمان الکل و آرام‌بخش‌ها را پیش از خواب نخورید.', en: 'Until then avoid alcohol and sedatives before bed.', ar: 'وإلى ذلك الحين تجنب الكحول والمهدئات قبل النوم.' },
      step: 'تا زمان ارزیابی، الکل و آرام‌بخش پیش از خواب نخورید.' },
    /* apnoea signs and regular sleeping medicine: "avoid sedatives" and "do not stop on your own" meet here, so the doctor decides soon */
    apnPill: { area: 'apn', kind: 'doctor', src: ['osa', 'nhsOsa', 'taper'], about: 'نشانه‌های احتمالی آپنه همراه با مصرف مرتب داروی خواب',
      tip: { fa: 'الکل و آرام‌بخش می‌تواند آپنهٔ خواب را بدتر کند. اگر داروی خواب را مرتب می‌خورید، آن را خودسرانه قطع یا زیاد نکنید و هرچه زودتر دربارهٔ آن با پزشک صحبت کنید.', en: 'Alcohol and sedatives can worsen sleep apnoea. If you take sleeping medicine regularly, do not stop or increase it on your own; talk to a doctor about it as soon as you can.', ar: 'قد يزيد الكحول والمهدئات انقطاع النفس النومي سوءاً. إذا كنت تتناول دواء النوم بانتظام فلا توقفه ولا تزد جرعته من تلقاء نفسك، وتحدّث إلى الطبيب عنه في أقرب وقت.' },
      step: 'داروی خواب را خودسرانه قطع یا زیاد نکنید و هرچه زودتر دربارهٔ آن با پزشک صحبت کنید.' },
    apnSide: { area: 'apn', kind: 'habit', src: ['osa', 'nhsOsa'], about: 'نشانه‌های احتمالی آپنهٔ خواب',
      tip: { fa: 'تا زمان ارزیابی به پهلو بخوابید و در صورت اضافه‌وزن، کاهش وزن را جدی بگیرید.', en: 'Until you are assessed, sleep on your side, and take weight loss seriously if overweight.', ar: 'حتى يتم التقييم نم على جنبك، وخذ إنقاص الوزن بجدية إن كان لديك وزن زائد.' },
      step: 'تا زمان ارزیابی، به پهلو بخوابید.' },
    cbti: { area: 'ins', kind: 'doctor', src: ['ais', 'acp', 'aasm21'], about: 'نمرهٔ بی‌خوابی',
      tip: { fa: 'درمان شناختی-رفتاری بی‌خوابی (CBT-I) درمان خط اول است؛ از پزشک یا روان‌شناس بخواهید شما را به آن راهنمایی کند. قرص خواب راه‌حل بلندمدت نیست.', en: 'Cognitive-behavioural therapy for insomnia (CBT-I) is the first-line treatment; ask your doctor or psychologist about it. Sleeping pills are not a long-term fix.', ar: 'العلاج المعرفي السلوكي للأرق (CBT-I) هو العلاج الأول؛ اسأل طبيبك أو أخصائيك النفسي عنه. حبوب النوم ليست حلاً طويل الأمد.' },
      step: 'دربارهٔ درمان شناختی-رفتاری بی‌خوابی (CBT-I) از پزشک یا روان‌شناس بپرسید.' },
    bed20: { area: 'ins', kind: 'habit', src: ['aasm21', 'habits'], about: 'دیر خوابیدن یا بیدار شدن شبانه',
      tip: { fa: 'فقط وقتی خواب‌آلوده‌اید به رختخواب بروید؛ اگر بعد از ۲۰ دقیقه نخوابیدید، بلند شوید و کار آرامی بکنید تا خواب بیاید.', en: 'Go to bed only when sleepy; if you are not asleep after about 20 minutes, get up and do something calm until sleepy.', ar: 'اذهب إلى السرير عندما تشعر بالنعاس فقط؛ وإذا لم تنم بعد نحو ٢٠ دقيقة فانهض وافعل شيئاً هادئاً حتى تنعس.' },
      step: 'اگر بعد از حدود ۲۰ دقیقه خوابتان نبرد، بلند شوید و کار آرامی بکنید تا خواب بیاید.' },
    bedOnly: { area: 'ins', kind: 'habit', src: ['aasm21', 'habits'], about: 'کیفیت و پیوستگی خواب',
      tip: { fa: 'رختخواب را فقط برای خواب نگه دارید و صبح‌ها در ساعت ثابت بیدار شوید، حتی بعد از شب بدخواب.', en: 'Keep the bed for sleep only and get up at the same time every morning, even after a poor night.', ar: 'اجعل السرير للنوم فقط واستيقظ في موعد ثابت كل صباح حتى بعد ليلة سيئة.' },
      step: 'هر روز سر یک ساعت ثابت بیدار شوید، حتی بعد از شب بدخواب.' },
    dur: { area: 'dur', kind: 'habit', topic: 'hours', src: ['aasm', 'nsf'], about: 'خواب کمتر از ۷ ساعت',
      tip: { fa: 'هدف: ۷ تا ۹ ساعت خواب واقعی در شبانه‌روز برای بزرگسالان.', en: 'Aim for 7–9 hours of actual sleep per 24 hours as an adult.', ar: 'استهدف ٧–٩ ساعات نوم فعلي كل ٢٤ ساعة للبالغين.' },
      step: 'برنامهٔ شب را طوری بچینید که دست‌کم ۷ ساعت خواب واقعی داشته باشید.' },
    dur65: { area: 'dur', kind: 'habit', topic: 'hours', src: ['aasm', 'nsf'], about: 'خواب کمتر از ۷ ساعت',
      tip: { fa: 'هدف: ۷ تا ۸ ساعت خواب واقعی در شبانه‌روز برای ۶۵ سال و بالاتر.', en: 'Aim for 7–8 hours of actual sleep per 24 hours at age 65 and over.', ar: 'استهدف ٧–٨ ساعات نوم فعلي كل ٢٤ ساعة لمن هم في ٦٥ عاماً فأكثر.' },
      step: 'برنامهٔ شب را طوری بچینید که دست‌کم ۷ ساعت خواب واقعی داشته باشید.' },
    durDoc: { area: 'dur', kind: 'doctor', src: ['aasm'], about: 'خواب کم یا نامنظم',
      tip: { fa: 'اگر با وجود تلاش، خوابتان به ۷ ساعت نمی‌رسد، با پزشک صحبت کنید.', en: 'If you try and still cannot reach 7 hours of sleep, talk to a doctor.', ar: 'إذا حاولت ولم يصل نومك إلى ٧ ساعات فتحدّث إلى طبيب.' },
      step: 'اگر با وجود تلاش، خوابتان به ۷ ساعت نمی‌رسد، با پزشک صحبت کنید.' },
    long: { area: 'dur', kind: 'doctor', src: ['aasm'], about: 'خواب بیش از ۹ ساعت',
      tip: { fa: 'اگر به‌طور مرتب بیش از ۹ ساعت می‌خوابید، به پزشک بگویید.', en: 'If you regularly sleep more than 9 hours, tell your doctor.', ar: 'إذا كنت تنام أكثر من ٩ ساعات بانتظام فأخبر طبيبك.' },
      step: 'خواب مرتب بیش از ۹ ساعت را به پزشک بگویید.' },
    tired: { area: 'dur', kind: 'doctor', src: ['aasm'], about: 'خستگی با وجود خواب کافی',
      tip: { fa: 'اگر با خواب کافی هم خسته‌اید، به پزشک بگویید.', en: 'If you are tired despite enough sleep, tell your doctor.', ar: 'إذا شعرت بالتعب رغم النوم الكافي فأخبر طبيبك.' },
      step: 'خستگی با وجود خواب کافی را به پزشک بگویید.' },
    regular: { area: 'dur', kind: 'habit', topic: 'regular', src: ['regular', 'habits'], about: 'نامنظم بودن ساعت خواب',
      tip: { fa: 'ساعت خواب و بیداری را در تمام هفته (حتی تعطیلات) نزدیک به هم نگه دارید.', en: 'Keep bed and wake times close to each other all week, including weekends.', ar: 'أبقِ موعدَي النوم والاستيقاظ متقاربين طوال الأسبوع بما فيه العطل.' },
      step: 'ساعت خواب و بیداری این هفته را، حتی در تعطیلات، نزدیک به هم نگه دارید.' },
    caffeine: { area: 'hyg', kind: 'habit', src: ['habits', 'caf', 'hyg'], about: 'چای، قهوه یا کافئین بعد از ساعت ۱۶',
      tip: { fa: 'کافئین (چای، قهوه، کولا) را بعد از ظهر کنار بگذارید.', en: 'Drop caffeine (tea, coffee, cola) after noon.', ar: 'تجنب الكافيين (الشاي والقهوة والكولا) بعد الظهر.' },
      step: 'چای و قهوه را بعد از ظهر کنار بگذارید.' },
    screen: { area: 'hyg', kind: 'habit', topic: 'room', src: ['habits', 'nhsIns'], about: 'صفحهٔ روشن پیش از خواب',
      tip: { fa: 'دست‌کم ۳۰ دقیقه پیش از خواب صفحه‌ها را خاموش کنید؛ اتاق خواب خنک، تاریک و ساکت باشد.', en: 'Switch screens off at least 30 minutes before bed; keep the bedroom cool, dark and quiet.', ar: 'أطفئ الشاشات قبل النوم بثلاثين دقيقة على الأقل؛ واجعل غرفة النوم باردة ومظلمة وهادئة.' },
      step: 'دست‌کم ۳۰ دقیقه پیش از خواب، موبایل و تلویزیون را خاموش کنید.' },
    nap: { area: 'hyg', kind: 'habit', src: ['hyg'], about: 'چرت طولانی یا دیرهنگام',
      tip: { fa: 'چرت روزانه را کمتر از ۳۰ دقیقه و پیش از ساعت ۱۵ نگه دارید.', en: 'Keep naps under 30 minutes and before 3 pm.', ar: 'اجعل القيلولة أقل من ٣٠ دقيقة وقبل الثالثة عصراً.' },
      step: 'چرت روزانه را کمتر از ۳۰ دقیقه و پیش از ساعت ۱۵ نگه دارید.' },
    noNap: { area: 'hyg', kind: 'habit', src: ['aasm21', 'nhsIns'], about: 'چرت روزانه همراه با بی‌خوابی',
      tip: { fa: 'تا وقتی بی‌خوابی دارید، تا جای ممکن در روز چرت نزنید.', en: 'While you have insomnia, avoid daytime naps as far as you can.', ar: 'ما دمت تعاني من الأرق فتجنب القيلولة النهارية قدر الإمكان.' },
      step: 'این هفته تا جای ممکن در روز چرت نزنید.' },
    alcohol: { area: 'hyg', kind: 'habit', src: ['hyg', 'habits'], about: 'الکل یا دارو برای خوابیدن',
      tip: { fa: 'الکل را برای خوابیدن استفاده نکنید؛ الکل خواب را شکسته و کم‌کیفیت می‌کند.', en: 'Do not use alcohol to fall asleep; it fragments sleep and lowers its quality.', ar: 'لا تستخدم الكحول لتنام؛ فهو يقطّع النوم ويقلل جودته.' },
      step: 'برای خوابیدن از الکل کمک نگیرید.' },
    pillSome: { area: 'hyg', kind: 'doctor', src: ['acp'], about: 'الکل یا دارو برای خوابیدن',
      tip: { fa: 'قرص خواب راه‌حل بلندمدت نیست؛ دربارهٔ مصرف آن با پزشک صحبت کنید.', en: 'Sleeping pills are not a long-term fix; talk to your doctor about using them.', ar: 'حبوب النوم ليست حلاً طويل الأمد؛ تحدّث إلى طبيبك عن استخدامها.' },
      step: 'دربارهٔ داروی خواب با پزشک صحبت کنید.' },
    pill: { area: 'hyg', kind: 'doctor', src: ['taper', 'acp'], about: 'مصرف مرتب الکل یا دارو برای خوابیدن',
      tip: { fa: 'اگر مرتب قرص خواب مصرف می‌کنید، با پزشک دربارهٔ کاهش ایمن آن صحبت کنید و خودسرانه قطع نکنید.', en: 'If you take sleeping pills regularly, talk to your doctor about safe reduction rather than stopping alone.', ar: 'إذا كنت تتناول حبوب النوم بانتظام فتحدّث إلى طبيبك عن تقليلها بأمان ولا توقفها وحدك.' },
      step: 'دربارهٔ کاهش ایمن قرص خواب با پزشک صحبت کنید و خودسرانه قطع نکنید.' },
    alcDaily: { area: 'hyg', kind: 'doctor', src: ['hyg', 'alcohol'], about: 'مصرف مرتب الکل یا دارو برای خوابیدن',
      tip: { fa: 'الکل خواب را شکسته و کم‌کیفیت می‌کند. اگر مصرف سنگین یا روزانه دارید، قطع ناگهانی بدون نظر پزشک می‌تواند خطرناک باشد؛ با پزشک مشورت کنید.', en: 'Alcohol fragments sleep and lowers its quality. If you drink heavily or daily, stopping suddenly without medical advice can be dangerous; talk to a doctor.', ar: 'يقطّع الكحول النوم ويقلل جودته. إذا كنت تشرب بكثرة أو يومياً فقد يكون التوقف المفاجئ دون استشارة طبية خطراً؛ تحدّث إلى طبيب.' },
      step: 'اگر هر روز الکل می‌نوشید، ناگهانی قطع نکنید و با پزشک مشورت کنید.' }
  },
  pick: function (a) {
    var o = [], v = a.v, ais = a.st('ins') !== 'ok', apn = a.st('apn') !== 'ok';
    var add = function (id, why) { if (why.length) o.push([id].concat(why)); };
    var said = function (list) { return list.filter(function (x) { return x[1]; }).map(function (x) { return x[0]; }); };
    var unsafe = v('r3') === 3 || v('a8') >= 2;
    // safety and doctor first
    add('drive', said([['r3d', v('r3') === 3], ['a8', v('a8') >= 2]]));
    var signs = said([['r2', v('r2') > 0], ['r1', v('r1') > 0], ['r3d', v('r3') === 3], ['r3', v('r3') === 1]]);
    add('apnDoc', signs);
    if (apn) add(v('h4') === 2 ? 'apnPill' : 'apnSed', v('h4') === 2 ? signs.concat('h4r') : signs);
    add('apnSide', signs);
    // insomnia: the whole programme from the cut-off up; below it, only for a clearly marked problem
    var from = ais ? 1 : 2;
    if (ais) add('cbti', ['ais']);
    add('bed20', said([['a1', v('a1') >= from], ['a2', v('a2') >= from]]));
    add('bedOnly', said([['a2', v('a2') >= from], ['a3', v('a3') >= from], ['a5', v('a5') >= from]]));
    // length and regularity
    var h = a.i('d1');
    if (h < 2) add(a.age >= 65 ? 'dur65' : 'dur', [h === 0 ? 'd6' : 'd7']);
    if (h < 2 && a.st('dur') === 'ref') add('durDoc', [h === 0 ? 'd6' : 'd7']);
    if (h === 3) add('long', ['d9']);
    if (h >= 2 && Math.max(v('a6'), v('a7'), v('a8')) >= 2) add('tired', ['day']);
    add('regular', said([['d2', v('d2') > 0]]));
    // habits
    add('caffeine', said([['h1', v('h1') > 0]]));
    add('screen', said([['h2', v('h2') > 0]]));
    // "no naps" is part of insomnia treatment, but not for someone who is dangerously sleepy or may have apnoea
    add(ais && !unsafe && a.st('apn') !== 'ref' ? 'noNap' : 'nap', said([['h3', v('h3') > 0]]));
    if (v('h4') === 1) { add('alcohol', ['h4']); add('pillSome', ['h4']); }
    if (v('h4') === 2) { if (!apn) add('pill', ['h4r']); add('alcDaily', ['h4r']); }
    return o;
  }
};
