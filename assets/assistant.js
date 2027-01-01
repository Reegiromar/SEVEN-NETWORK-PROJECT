/*
 * SEVEN AI, local guide preview. No inference calls, transcript, storage or telemetry.
 * Each topic contains a title and a reviewed-site-based draft reply. Validate the
 * translations with native speakers before release. Never turn typed text into a URL.
 */
(() => {
  'use strict';
  const launch = document.getElementById('ask-seven');
  const panel = document.getElementById('seven-chat');
  if (!launch || !panel || typeof panel.showModal !== 'function') return;
  const ui = {
    en: {
      tag:'en', mode:'Guide mode', close:'Close help', lang:'Language', back:'All topics',
      title:'How can I help?', intro:'Choose a topic or type a question. I use prepared answers and can’t see your account.',
      input:'Ask about SEVEN…', send:'Ask', warning:'Keep passwords and codes private.', help:'Support',
      app:'Open SEVEN', android:'View on APKPure', guide:'See the steps', safety:'Safety tips',
      directory:'Find support options', faq:'Browse the FAQ', token:'View token details', extra:'More topics'
    },
    ar: {
      tag:'ar', mode:'وضع الدليل', close:'إغلاق المساعدة', lang:'اللغة', back:'كل المواضيع',
      title:'كيف يمكنني مساعدتك؟', intro:'اختر موضوعاً أو اكتب سؤالك. أستخدم إجابات مُعدّة مسبقاً ولا يمكنني الاطلاع على حسابك.',
      input:'اسأل عن SEVEN…', send:'إرسال', warning:'احتفظ بكلمات المرور والرموز لنفسك.', help:'الدعم',
      app:'افتح SEVEN', android:'اعرض التطبيق على APKPure', guide:'عرض الخطوات', safety:'نصائح الأمان',
      directory:'خيارات الدعم', faq:'الأسئلة الشائعة', token:'تفاصيل الرمز', extra:'مواضيع أخرى'
    },
    badini: {
      tag:'kmr-Arab', mode:'ڕێبەر', close:'داخستن', lang:'زمان', back:'هەمی بابەت',
      title:'دێ چاوا هاریکاریا تە کەم؟', intro:'بابەتەکی هەلبژێرە یان پرسیارا خۆ بنڤیسە. ئەز بەرسڤێن ئامادە ب کار دئینم و نەشێم حسابێ تە ببینم.',
      input:'دەربارەی SEVEN بپرسە…', send:'هنارتن', warning:'پەیڤا نهێنی و کۆدێن خۆ نەدە کەسی.', help:'پشتەڤانی',
      app:'SEVEN ڤەکە', android:'ل سەر APKPure ببینە', guide:'پێنگاڤان ببینە', safety:'ئاسایش',
      directory:'ڕێکێن پشتەڤانیێ', faq:'پرسیارێن بەربەلاڤ', token:'زانیاریێن تۆکنی', extra:'بابەتێن دی'
    },
    sorani: {
      tag:'ckb', mode:'ڕێبەر', close:'داخستن', lang:'زمان', back:'هەموو بابەتەکان',
      title:'چۆن دەتوانم یارمەتیت بدەم؟', intro:'بابەتێک هەڵبژێرە یان پرسیارەکەت بنووسە. وەڵامی ئامادە بەکاردەهێنم و ناتوانم هەژمارەکەت ببینم.',
      input:'دەربارەی SEVEN بپرسە…', send:'ناردن', warning:'وشەی نهێنی و کۆدەکانت بە کەس مەدە.', help:'پشتیوانی',
      app:'SEVEN بکەرەوە', android:'لە APKPure بیبینە', guide:'هەنگاوەکان ببینە', safety:'ئاسایش',
      directory:'ڕێگاکانی پشتیوانی', faq:'پرسیارە باوەکان', token:'زانیاریی تۆکن', extra:'بابەتی زیاتر'
    }
  };
  const articles = {
    start: {
      icon:'telegram', action:'app', next:['task','android','referral'],
      en:['Get started in Telegram','Sign in to Telegram and tap Open SEVEN. Check for @sevnnetwork_miner_bot before you start. Use the Mini App option in the bot. If a friend invited you, open their original link instead.'],
      ar:['البدء في تيليجرام','سجّل الدخول إلى تيليجرام ثم اضغط على زر فتح SEVEN. تأكّد من أن اسم البوت هو @sevnnetwork_miner_bot ثم افتح التطبيق المصغّر. إذا دعاك صديق، استخدم رابط دعوته الأصلي.'],
      badini:['دەستپێکرن ل تێلێگرامێ','بچۆ ژوور د تێلێگرامێ دا و SEVEN ڤەکە. پشتڕاست بکە کو ناڤێ بۆتی @sevnnetwork_miner_bot یە. مینی ئەپێ د بۆتی دا ڤەکە. ئەگەر هەڤالەکی تو ڤەخواندبی، لینکێ وی یێ ڕەسەن ب کار بینە.'],
      sorani:['دەستپێکردن لە تێلیگرام','بچۆ ژوورەوە بۆ تێلیگرام و SEVEN بکەرەوە. دڵنیا بە ناوی بۆتەکە @sevnnetwork_miner_bot ـە. ئەپی بچووک لە بۆتەکە بکەرەوە. ئەگەر هاوڕێیەک بانگهێشتی کردوویت، لینکی ڕەسەنی ئەو بەکاربهێنە.']
    },
    android: {
      icon:'android', action:'android', next:['start','loading'],
      en:['Get the Android app','Look for SEVEN Network on APKPure, a third-party store. Check the package name is network.sevennetwork.app. If the details differ, stop. On iPhone, use the Telegram Mini App.'],
      ar:['تحميل تطبيق أندرويد','ابحث عن SEVEN Network في متجر APKPure الخارجي. تأكّد أن اسم الحزمة هو network.sevennetwork.app. توقّف إذا اختلفت البيانات. على آيفون استخدم تطبيق تيليجرام المصغّر.'],
      badini:['ئەپێ ئەندرۆیدێ دابەزینە','ل فرۆشگەها دەرەکی APKPure ل SEVEN Network بگەڕێ. ناڤێ پاکێجێ دڤێت network.sevennetwork.app بیت. ئەگەر جودا بیت، ڕابوەستە. ل ئایفۆنێ مینی ئەپێ تێلێگرامێ ب کار بینە.'],
      sorani:['داگرتنی ئەپی ئەندرۆید','لە فرۆشگای دەرەکی APKPure بەدوای SEVEN Network بگەڕێ. ناوی پاکێجەکە دەبێت network.sevennetwork.app بێت. ئەگەر جیاواز بوو، بوەستە. لە ئایفۆن ئەپی بچووکی تێلیگرام بەکاربهێنە.']
    },
    task: {
      icon:'tasks', action:'guide', next:['start','loading','support'],
      en:['Find your first task','In the Telegram Mini App, open Tasks → Ambassadors → Partners. Look for the official channel task if it is available. Follow the instructions, return to the same card and look for Verify. Never pay to unlock this task.'],
      ar:['العثور على أول مهمة','في تطبيق تيليجرام المصغّر افتح Tasks ثم Ambassadors ثم Partners. إذا ظهرت مهمة القناة الرسمية، اتبع التعليمات ثم عد إلى البطاقة وابحث عن Verify. لا تدفع لفتح هذه المهمة.'],
      badini:['ئێکەم ئەرکێ خۆ ببینە','د مینی ئەپێ تێلێگرامێ دا Tasks، پاشی Ambassadors و Partners ڤەکە. ئەگەر ئەرکێ کەنالێ فەرمی بەردەست بیت، ڕێنماییان ب جێ بینە و ڤەگەڕە سەر هەمان کارتێ و ل Verify بگەڕێ. بۆ ڤەکرنا ڤی ئەرکی پارە نەدە.'],
      sorani:['یەکەم ئەرکت بدۆزەوە','لە ئەپی بچووکی تێلیگرام Tasks پاشان Ambassadors و Partners بکەرەوە. ئەگەر ئەرکی کەناڵی فەرمی بەردەست بوو، ڕێنماییەکان جێبەجێ بکە و بگەڕێوە بۆ هەمان کارت و بەدوای Verify بگەڕێ. بۆ کردنەوەی ئەم ئەرکە پارە مەدە.']
    },
    withdraw: {
      icon:'wallet', action:'directory', next:['support','safety'],
      en:['Withdrawal help','I cannot see or approve a withdrawal. Check its status inside the app before trying again. If it is still pending or funds are missing, contact support. Never pay someone who promises to release funds or share account details in a group.'],
      ar:['مساعدة بشأن السحب','لا يمكنني الاطلاع على السحب أو الموافقة عليه. افحص الحالة في التطبيق قبل إعادة المحاولة. إذا بقي الطلب معلّقاً أو فقدت رصيداً، تواصل مع الدعم. لا تدفع لأحد مقابل تحرير أموالك ولا تنشر بيانات الحساب في مجموعة.'],
      badini:['هاریکاری بۆ ڕاکێشانا پارەی','ئەز نەشێم داخوازیا تە ببینم یان پەسەند بکەم. بەری دووبارە هەوڵ بدەی، ڕەوشێ د ئەپێ دا ببینە. ئەگەر داخواز هێشتا ل بەندێ یە یان پارە کێم بوویە، پەیوەندیێ ب پشتەڤانیێ بکە. پارە نەدە کەسی و زانیاریێن حسابێ خۆ د گروپێ دا بەلاڤ نەکە.'],
      sorani:['یارمەتیی ڕاکێشانی پارە','ناتوانم داواکارییەکەت ببینم یان پەسەندی بکەم. پێش دووبارە هەوڵدانەوە دۆخەکە لە ئەپەکە بپشکنە. ئەگەر هێشتا چاوەڕوانیت یان باڵانست کەم بووەتەوە، پەیوەندی بە پشتیوانی بکە. پارە بە کەس مەدە و زانیاریی هەژمارەکەت لە گرووپدا بڵاو مەکەرەوە.']
    },
    mining: {
      icon:'spark', action:'faq', next:['task','referral'],
      en:['Mining and levels','Mining here means a timed activity in the app. Your phone does not validate Solana transactions. Review the current rules and cost before choosing any optional upgrade. Rewards are not guaranteed.'],
      ar:['التعدين والمستويات','التعدين هنا نشاط محدد الوقت داخل التطبيق. هاتفك لا يتحقق من معاملات سولانا. راجع الشروط والتكلفة قبل اختيار ترقية اختيارية. المكافآت غير مضمونة.'],
      badini:['ماینینگ و ئاست','ماینینگ ل ڤێرە چالاکییەکا ب دەمە د ئەپێ دا. مۆبایلا تە دانوستاندنێن سۆلانا پشتڕاست ناکەت. بەری ئاستێ خۆ بلند بکەی، مەرج و بها بخوینە. خەلات نە یێ مسۆگەرە.'],
      sorani:['ماینینگ و ئاستەکان','ماینینگ لێرە چالاکییەکی کات‌دیاریکراوە لە ئەپەکەدا. مۆبایلەکەت مامەڵەکانی سۆلانا پشتڕاست ناکاتەوە. پێش بەرزکردنەوەی ئاست، مەرج و تێچوو بخوێنەوە. پاداشت مسۆگەر نییە.']
    },
    referral: {
      icon:'people', action:'faq', next:['support','task'],
      en:['Friends and invitations','Use the complete invitation your friend sent. A general Open SEVEN button cannot recover a referral code. To invite someone, look in Friends. Keep your invitation link intact.'],
      ar:['الأصدقاء والدعوات','استخدم رابط الدعوة الكامل الذي أرسله صديقك. زر فتح SEVEN العام لا يسترد رمز الإحالة. لدعوة صديق، افتح Friends وأرسل الرابط من دون تعديله.'],
      badini:['هەڤال و ڤەخواندن','لینکێ ڤەخواندنێ یێ تەمام یێ هەڤالێ تە هنارتی ب کار بینە. دوگمەیا گشتی یا SEVEN کۆدێ ڤەخواندنێ ناڤەگەرینیت. بۆ ڤەخواندنا هەڤالەکی بچۆ Friends و لینکی نەگوهۆڕە.'],
      sorani:['هاوڕێ و بانگهێشت','لینکی تەواوی بانگهێشتەکەی هاوڕێکەت بەکاربهێنە. دوگمەی گشتیی SEVEN کۆدی بانگهێشت ناگەڕێنێتەوە. بۆ بانگهێشتی هاوڕێ بچۆ بۆ Friends و لینکەکە مەگۆڕە.']
    },
    token: {
      icon:'coin', action:'token', next:['safety','support'],
      en:['Check the SEVEN token','SEVEN is a token on Solana. Use the token section to copy the mint and compare every character, including capital letters. Never rely on a token name or logo alone.'],
      ar:['التحقق من رمز SEVEN','رمز SEVEN على شبكة سولانا. انسخ عنوان الرمز من قسم معلومات الرمز وقارن كل حرف مع مراعاة حالة الأحرف. لا تعتمد على الاسم أو الشعار وحدهما.'],
      badini:['تۆکنێ SEVEN بپشکنە','SEVEN تۆکنەکە ل سەر تۆڕا سۆلانا. ناڤنیشانی ژ بەشێ تۆکنی کۆپی بکە و هەمی پیتان، مەزن و بچووک، بەراورد بکە. بتنێ پشتێ ب ناڤ یان لوگۆیێ نەبەستە.'],
      sorani:['تۆکنی SEVEN بپشکنە','SEVEN تۆکنێکە لەسەر تۆڕی سۆلانا. ناونیشانەکە لە بەشی تۆکن کۆپی بکە و پیت بە پیت، گەورە و بچووک، بەراوردی بکە. تەنها پشت بە ناو یان لۆگۆ مەبەستە.']
    },
    loading: {
      icon:'phone', action:'faq', next:['start','android','support'],
      en:['The app won’t open','Check your connection. Try the website in Safari or Chrome. For the Mini App, update Telegram and reopen the bot. If the Android store page is unavailable, avoid APK files sent in messages.'],
      ar:['التطبيق لا يفتح','تحقق من اتصالك وافتح الموقع في سفاري أو كروم. للتطبيق المصغّر، حدّث تيليجرام وأعد فتح البوت. إذا تعذّر فتح صفحة المتجر، تجنّب ملفات التثبيت المرسلة في الرسائل.'],
      badini:['ئەپ ڤەنابیت','ئینتەرنێتا خۆ بپشکنە و مالپەڕی د سەفاری یان کرۆمێ دا ڤەکە. بۆ مینی ئەپێ تێلێگرامێ نوو بکە و بۆتی دیسان ڤەکە. ئەگەر فرۆشگە ڤەنەبیت، فایلێن د نامەیان دا بۆ تە هاتینە هنارتن ب کار نەینە.'],
      sorani:['ئەپەکە ناکرێتەوە','ئینتەرنێتەکەت بپشکنە و ماڵپەڕەکە لە سەفاری یان کرۆم بکەرەوە. بۆ ئەپی بچووک تێلیگرام نوێ بکەرەوە و بۆتەکە دووبارە بکەرەوە. ئەگەر لاپەڕەی فرۆشگاکە نەکرایەوە، فایلی دامەزراندن لە نامەکانەوە وەرمەگرە.']
    },
    safety: {
      icon:'shield', action:'safety', next:['support','token'],
      en:['Stay safe','Stop if anyone asks for a password, private key, recovery phrase or login code. Never paste those here or in a chat. Do not send money to unlock funds. Use the support options on this website.'],
      ar:['حماية حسابك','توقّف إذا طلب أحد كلمة المرور أو المفتاح الخاص أو عبارة الاسترداد أو رمز الدخول. لا تكتبها هنا أو في أي محادثة. لا ترسل مالاً لفك الحجز. استخدم خيارات الدعم على هذا الموقع.'],
      badini:['حسابێ خۆ بپارێزە','ئەگەر کەسەکی پەیڤا نهێنی، کلیلا تایبەت، دەستەواژەیا ڤەگەڕاندنێ یان کۆدێ چوونەژوورێ ژ تە داخواز کر، ڕابوەستە. ل ڤێرە یان د چەتێ دا وان نەڤیسە. بۆ ئازادکرنا پارەی پارە نەهنێرە.'],
      sorani:['هەژمارەکەت بپارێزە','ئەگەر کەسێک داوای وشەی نهێنی، کلیلی تایبەت، دەستەواژەی گەڕاندنەوە یان کۆدی چوونەژوورەوەی کرد، بوەستە. لێرە یان لە چاتدا مەیاننووسە. بۆ ئازادکردنی پارە هیچ بڕێک مەنێرە.']
    },
    support: {
      icon:'help', action:'directory', next:['safety','withdraw'],
      en:['Talk to a person','Find support in the website directory. I can’t open a ticket or see your account. In a group, ask only a general question. Keep personal details private and ignore unsolicited messages.'],
      ar:['التحدث إلى شخص','ابحث عن الدعم في دليل الموقع. لا يمكنني إنشاء تذكرة أو رؤية حسابك. في المجموعات اطرح سؤالاً عاماً فقط. حافظ على خصوصية بياناتك وتجاهل الرسائل غير المطلوبة.'],
      badini:['پەیوەندی ب پشتەڤانیێ','ل لیستا لینکێن مالپەڕی ل پشتەڤانیێ بگەڕێ. ئەز نەشێم داخوازەکێ هنێرم یان حسابێ تە ببینم. د گروپێ دا بتنێ پرسیارەکا گشتی بکە. زانیاریێن خۆ یێن تایبەت بەلاڤ نەکە.'],
      sorani:['پەیوەندی بە پشتیوانی','لە لیستی لینکەکانی ماڵپەڕەکە بەدوای پشتیوانیدا بگەڕێ. ناتوانم داواکاری تۆمار بکەم یان هەژمارەکەت ببینم. لە گرووپدا تەنها پرسیاری گشتی بکە و زانیاریی تایبەت بڵاو مەکەرەوە.']
    },
    unknown: {
      icon:'chat', action:'faq', next:['support','start','task'],
      en:['I’m not sure','I don’t have a reliable answer for that. Try a topic below, check the FAQ or choose Support for help from a person.'],
      ar:['لست متأكداً','لا تتوفر لديّ إجابة موثوقة. اختر موضوعاً أدناه أو راجع الأسئلة الشائعة أو اختر الدعم للتواصل مع شخص.'],
      badini:['ئەز نە دلنیام','بەرسڤەکا پشتڕاستکری ل دەف من نینە. بابەتەکی هەلبژێرە، پرسیارێن بەربەلاڤ بخوینە یان پەیوەندیێ ب پشتەڤانیێ بکە.'],
      sorani:['دڵنیا نیم','وەڵامێکی دڵنیام نییە. بابەتێک هەڵبژێرە، پرسیارە باوەکان بخوێنەوە یان پەیوەندی بە پشتیوانی بکە.']
    }
  };

  // Local routing only. A visitor's input is never saved, echoed, or used as markup.
  const byId = id => panel.querySelector('#sc-' + id);
  const scroll = byId('scroll');
  const chooser = byId('language');
  const input = byId('input');
  const roots={en:'/',ar:'/ar/',badini:'/badini/',sorani:'/sorani/'};
  const routes={task:'tasks',withdraw:'withdrawals',referral:'referrals',safety:'security',support:'security',unknown:'start',token:'token'};
  const lessons={"start":{"en":["Open SEVEN in Telegram","Use your original invitation if a friend sent one. A general link cannot recover a missing referral.","Sign in to Telegram and check the bot name is @sevnnetwork_miner_bot.","Start the bot if prompted. Open the Mini App from its welcome message.","If the launch button is missing, update Telegram and reopen the bot in the app."],"badini":["SEVEN د تێلێگرامێ دا ڤەکە","ئەگەر هەڤالەکی ڤەخواندن هنارتییە، هەر وێ ڤەکە. لینکەکا گشتی کۆدێ وەندابووی نازڤڕینیت.","بچۆ ژوور و ناڤێ بۆتی بپشکنە @sevnnetwork_miner_bot.","ئەگەر داخواز کر دەست ب بۆتی بکە. ژ پەیاما بخێرهاتنێ مینی ئەپێ ڤەکە.","ئەگەر دوگمە نینە، تێلێگرامێ نوو بکە و بۆتی ژ نوو ڤەکە."],"sorani":["SEVEN لە تێلیگرام بکەرەوە","ئەگەر هاوڕێیەک بانگهێشتی ناردوویت هەر ئەوە بکەرەوە. بەستەری گشتی کۆدی ونبوو ناگەڕێنێتەوە.","بچۆ ژوورەوە و ناوی بۆت بپشکنە @sevnnetwork_miner_bot.","ئەگەر داواکرا بۆتەکە دەست پێ بکە. لە پەیامی بەخێرهاتن مینی ئەپ بکەرەوە.","ئەگەر دوگمەکە نییە تێلیگرام نوێ بکەرەوە و بۆتەکە بکەرەوە."],"ar":["افتح SEVEN في تيليجرام","إذا دعاك صديق فاستخدم رابط دعوته الأصلي. الرابط العام لا يستعيد رمز إحالة مفقوداً.","سجّل الدخول وتحقق من اسم البوت @sevnnetwork_miner_bot.","ابدأ البوت إذا طُلب منك وافتح التطبيق المصغّر من رسالة الترحيب.","إن غاب زر الفتح حدّث تيليجرام وأعد فتح البوت في التطبيق."]},"mini":{"en":["Find your way around","The bottom bar connects your main screens.","Open Mine for the session or Tasks for activities.","Use Team, Wallet, Miners or Gaming to explore the other sections.","If a tab differs, check the current labels before tapping."],"badini":["ڕێکا خۆ د ئەپێ دا ببینە","شریتێ خارێ شاشێن سەرەکی گرێ ددەت.","بۆ دانیشتنێ Mine یان بۆ چالاکییان Tasks ڤەکە.","بۆ بەشێن دی Team، Wallet، Miners یان Gaming ڤەکە.","ئەگەر تاب جودایە، بەری کرتێ ناڤی بخوینە."],"sorani":["بەشەکانی ئەپ بناسە","تووڵی خوارەوە شاشە سەرەکییەکان دەبەستێتەوە.","بۆ دانیشتن Mine یان بۆ چالاکی Tasks بکەرەوە.","بۆ بەشەکانی تر Team، Wallet، Miners یان Gaming بکەرەوە.","ئەگەر تاب جیاوازە پێش کرتەکردن ناوەکە بخوێنەوە."],"ar":["تعرّف على أقسام التطبيق","يربط الشريط السفلي الشاشات الرئيسية.","افتح Mine للجلسة أو Tasks للأنشطة.","افتح Team أو Wallet أو Miners أو Gaming لباقي الأقسام.","إذا اختلف الترتيب اقرأ اسم التبويب قبل الضغط."]},"android":{"en":["Install on Android","APKPure is a third-party store. On iPhone, use Telegram.","Check the publisher and the package network.sevennetwork.app against official information.","Check version, file size, Android requirements and release notes. Only proceed if verified. Follow the device prompts.","Stop on a security warning. Keep Play Protect on and avoid files sent by message."],"badini":["ل ئەندرۆیدێ دابمەزرینە","APKPure فرۆشگەهەکا لایەنێ سێیێ یە. ل ئایفۆنێ تێلێگرامێ بکاربینە.","بەلاڤکەر و پاکێجا network.sevennetwork.app دگەل زانیاریێن فەرمی بەراورد بکە.","وەشان، قەبارە، پێدڤی و تێبینیان بپشکنە. تەنێ پشتی پشتڕاستکرنێ ڕێنماییێن ئامیری بدویڤ بچە.","ل هشداریێ بوەستە. Play Protect چالاک بهێلە و فایلێن پەیامان دابمەنەرێنە."],"sorani":["لە ئەندرۆید دایبمەزرێنە","APKPure فرۆشگای لایەنی سێیەمە. لە ئایفۆن تێلیگرام بەکاربهێنە.","بڵاوکەرەوە و پاکێجی network.sevennetwork.app لەگەڵ زانیاریی فەرمی بەراورد بکە.","وەشان، قەبارە، پێداویستی و تێبینی بپشکنە. تەنها دوای دڵنیابوون ڕێنمایی ئامێرەکە جێبەجێ بکە.","لە کاتی ئاگادارکردنەوە بوەستە. Play Protect چالاک بهێڵە و فایلی پەیام دامەزرێنە."],"ar":["التثبيت على أندرويد","متجر APKPure تابع لطرف ثالث. استخدم تيليجرام على آيفون.","طابق الناشر والحزمة network.sevennetwork.app مع المعلومات الرسمية.","راجع الإصدار والحجم ومتطلبات أندرويد وسجل التغييرات. اتبع تعليمات الجهاز بعد التحقق فقط.","توقف عند ظهور تحذير أمني. أبقِ Play Protect مفعّلاً وتجنب ملفات الرسائل."]},"mining":{"en":["Mining dashboard","Mining is a timed activity inside the app. Your phone does not validate Solana transactions.","Select Mine and check the session status and timer.","If a session is available, read its terms and use the available control.","If the timer is running, wait for the session to finish before trying again."],"badini":["شاشا ماینینگێ","ماینینگ چالاکییەکا دەم‌دیارە د ئەپێ دا. مۆبایلەکێ تە سولانا پەسەند ناکەت.","Mine هەلبژێرە و ڕەوش و دەمژمێرێ بپشکنە.","ئەگەر بەردەستە مەرجهان بخوینە و دوگمەیا دیار بکاربینە.","ئەگەر دەمژمێر کار دکەت، هیڤییا دوماهیێ بکە."],"sorani":["شاشەی ماینینگ","ماینینگ چالاکییەکی کاتییە لە ئەپدا. مۆبایلەکەت پشتڕاستکردنەوەی سولانا ناکات.","Mine هەڵبژێرە و دۆخ و کاتژمێر بپشکنە.","ئەگەر بەردەستە مەرجەکان بخوێنەوە و دوگمەکە بەکاربهێنە.","ئەگەر کاتژمێر دەڕوات چاوەڕێی کۆتایی دانیشتن بە."],"ar":["لوحة التعدين","التعدين نشاط مؤقت داخل التطبيق. هاتفك لا يتحقق من معاملات سولانا.","اختر Mine وراجع الحالة والمؤقت.","إذا توفرت جلسة فاقرأ شروطها واستخدم الزر الظاهر.","إذا كان المؤقت يعمل فانتظر انتهاء الجلسة قبل المحاولة ثانية."]},"levels":{"en":["Mining levels 1–77","Basic mining is free. Paid upgrades are optional.","Check your current level and read the next level’s conditions.","Compare the cost and change shown before deciding.","If a payment is pending, check its status with support before paying again."],"badini":["ئاستێن ماینینگێ ١–٧٧","ماینینگا بنەڕەتی بێ بەرامبەرە. بلندکرنا ب پارە ب دلێ تەیە.","ئاستێ خۆ و مەرجهێن ئاستێ دویڤدا بپشکنە.","بەری بریارێ بها و گوهۆڕینێ بەراورد بکە.","ئەگەر پارەدان ل چاڤەڕێیێ یە، بەری دووبارەکرنێ ژ پشتەڤانیێ بپرسە."],"sorani":["ئاستەکانی ماینینگ ١–٧٧","ماینینگی بنەڕەتی بەخۆڕاییە. بەرزکردنەوەی بە پارە ئیختیارییە.","ئاستی خۆت و مەرجەکانی ئاستی داهاتوو بپشکنە.","پێش بڕیار نرخ و گۆڕانکاری بەراورد بکە.","ئەگەر پارەدان چاوەڕوانە پێش دووبارەکردنەوە لە پشتگیری بپرسە."],"ar":["مستويات التعدين ١–٧٧","التعدين الأساسي مجاني والترقيات المدفوعة اختيارية.","راجع مستواك وشروط المستوى التالي.","قارن التكلفة والتغيير المعروض قبل القرار.","إن كانت الدفعة معلقة فتحقّق مع الدعم قبل الدفع مجدداً."]},"tasks":{"en":["Complete a channel task","Try the official channel task when available. You don’t need to buy tokens or add a channel.","Open Tasks, second from the left. Select Ambassadors in the middle.","Choose Partners. Scroll past Add your channel to Partner channels.","Find SEVEN Network Official. Tap Join and check @SevenNetworkOfficiall before joining.","Return to the same card. Tap Verify and look for Claimed.","Missing Verify? The task or its budget may be unavailable. Never pay to unlock it."],"badini":["ئەرکا کەنالێ بجهـ بینە","دەمێ بەردەستە ئەرکا کەنالێ فەرمی تاقی بکە. پێدڤی ب کرینا تۆکنان یان زێدەکرنا کەنالێ نینە.","Tasks دووەم ژ چەپێ ڤەکە. Ambassadors د ناڤەڕاستێ دا هەلبژێرە.","Partners هەلبژێرە. ژ Add your channel دەرباز ببە هەتا Partner channels.","SEVEN Network Official ببینە. ل Join بدە و بەری چوونێ @SevenNetworkOfficiall بپشکنە.","بزڤڕە هەمان کارتێ. ل Verify بدە و ل Claimed بگەڕێ.","Verify نینە؟ دکاریت ئەرک یان بودجە بەردەست نەبیت. پارە نەدە."],"sorani":["ئەرکی کەناڵ تەواو بکە","کاتێک بەردەستە ئەرکی کەناڵی فەرمی تاقی بکەرەوە. پێویست بە کڕینی تۆکن یان زیادکردنی کەناڵ نییە.","Tasks دووەم لە چەپ بکەرەوە. Ambassadors لە ناوەڕاست هەڵبژێرە.","Partners هەڵبژێرە. لە Add your channel تێپەڕە بۆ Partner channels.","SEVEN Network Official بدۆزەرەوە. Join دابگرە و پێش بەشداربوون @SevenNetworkOfficiall بپشکنە.","بگەڕێوە هەمان کارت. Verify دابگرە و بگەڕێ بۆ Claimed.","Verify نییە؟ لەوانەیە ئەرک یان بودجە نەماوە. پارە مەدە."],"ar":["أكمل مهمة قناة","جرّب مهمة القناة الرسمية عند توافرها. لا يلزم شراء رموز أو إضافة قناة.","افتح Tasks، الثاني من اليسار. اختر Ambassadors في المنتصف.","اختر Partners وتجاوز Add your channel حتى تصل إلى Partner channels.","ابحث عن SEVEN Network Official واضغط Join وتحقّق من @SevenNetworkOfficiall قبل الانضمام.","عد إلى البطاقة نفسها واضغط Verify وابحث عن Claimed.","لا يظهر Verify؟ قد تكون المهمة أو ميزانيتها غير متاحة. لا تدفع لتفعيلها."]},"daily":{"en":["Daily rewards","Daily activities can have their own availability windows.","Find the daily activity and check its timer.","Follow the current instructions and check the result.","If already collected, check when the next opportunity opens."],"badini":["خەلاتێن ڕۆژانە","چالاکیێن ڕۆژانە دکارن دەمی خۆ هەبن.","چالاکیا ڕۆژانە ببینە و دەمی بپشکنە.","ڕێنمایییان بدویڤ بچە و ئەنجامی بپشکنە.","ئەگەر وەرگرتیە، دەمی جارەکا دی ببینە."],"sorani":["پاداشتی ڕۆژانە","چالاکیی ڕۆژانە کاتی تایبەتی هەیە.","چالاکیی ڕۆژانە بدۆزەرەوە و کاتەکەی بپشکنە.","ڕێنماییەکان جێبەجێ بکە و ئەنجامەکە بپشکنە.","ئەگەر وەرتگرتووە کاتی جارێکی تر ببینە."],"ar":["المكافآت اليومية","قد يكون لكل نشاط يومي وقت محدد.","ابحث عن النشاط اليومي وراجع مؤقته.","اتّبع التعليمات الحالية وراجع النتيجة.","إذا استلمتها بالفعل فراجع موعد الفرصة التالية."]},"games":{"en":["Open Gaming","Find the games currently available to your account in the Mini App.","Open Gaming at the far right of the bottom bar. Choose a game shown there.","Read the controls, eligibility, attempt limits, costs and reward rules before playing.","You get 18 welcome points once. Your first win in each game each day gives you 18 points and the project 2 points. Snake Arena requires a live room win. Ice unlocks at 90 points. Game points have no cash value.","If the rules are unclear, ask support first. Playing does not guarantee a reward."],"badini":["Gaming ڤەکە","یاریێن بەردەست بۆ هژمارا خۆ د مینی ئەپێ دا ببینە.","Gaming ل ڕاستا شریتێ خارێ ڤەکە. یارییەکا دیار هەلبژێرە.","بەری یاریێ کۆنترۆل، مەرج، هەول، بها و یاسایێن خەلاتان بخوینە.","جارەکێ ١٨ خالێن بخێرهاتنێ وەردگری. هەر ڕۆژ ئێکەم بردن د هەر یارییەکێ دا ١٨ خال بۆ تە و ٢ بۆ پڕۆژەی ددەت. د Snake Arena دا دڤێت د ژوورەکا زیندی دا ببەی. Ice ل ٩٠ خالان ڤەدبیت. خالێن یاریێ بهایێ نەختی نینە.","ئەگەر یاسا نە ڕوونن ژ پشتەڤانیێ بپرسە. خەلات مسۆگەر نینە."],"sorani":["Gaming بکەرەوە","یارییە بەردەستەکانی هەژمارەکەت لە مینی ئەپ ببینە.","Gaming لە ڕاستی شریتی خوارەوە بکەرەوە و یارییەک هەڵبژێرە.","پێش یاری کۆنترۆڵ، مەرج، سنووری هەوڵ، تێچوو و یاسای پاداشت بخوێنەوە.","١٨ خاڵی بەخێرهاتن تەنها جارێک وەردەگریت. یەکەم بردنەوەی هەر یارییەک لە ڕۆژێکدا ١٨ خاڵ بۆ تۆ و ٢ بۆ پڕۆژەکەیە. لە Snake Arena دەبێت لە ژوورێکی ڕاستەوخۆ ببەیتەوە. Ice لە ٩٠ خاڵ دەکرێتەوە. خاڵەکان بەهای نەختینەیان نییە.","ئەگەر یاساکان ڕوون نین لە پشتگیری بپرسە. پاداشت مسۆگەر نییە."],"ar":["افتح Gaming","تعرّف على الألعاب المتاحة لحسابك الآن داخل التطبيق المصغّر.","افتح Gaming أقصى يمين الشريط السفلي واختر لعبة ظاهرة.","راجع أدوات اللعب والأهلية وحدود المحاولات والتكلفة وشروط المكافآت قبل اللعب.","تحصل على ١٨ نقطة ترحيب مرة واحدة. يمنحك أول فوز في كل لعبة يومياً ١٨ نقطة ويمنح المشروع نقطتين. تتطلب Snake Arena فوزاً في غرفة مباشرة. يُفتح Ice عند ٩٠ نقطة. لا قيمة نقدية لنقاط الألعاب.","اسأل الدعم إذا كانت القواعد غير واضحة. اللعب لا يضمن مكافأة."]},"wheel":{"en":["Lucky Wheel","Look for Daily spin in Tasks. The result can vary.","Open the activity and read the timer and any fee.","Check remaining attempts and the result after each spin.","If no result appears, check the activity status before another attempt."],"badini":["چەرخا بەختی","ل Daily spin د Tasks دا بگەڕێ. ئەنجام دگوهۆڕیت.","چالاکیێ ڤەکە و دەمی و هەر کرێیەکێ ببینە.","هەولێن مای و ئەنجاما هەر گەڕەکێ بپشکنە.","ئەگەر ئەنجام دیار نەبوو، بەری هەولەکا دی ڕەوشێ ببینە."],"sorani":["چەرخی بەخت","لە Tasks بۆ Daily spin بگەڕێ. ئەنجام دەگۆڕێت.","چالاکییەکە بکەرەوە و کات و کرێ بپشکنە.","هەوڵە ماوەکان و ئەنجامی هەر سووڕێک بپشکنە.","ئەگەر ئەنجام نەهات پێش هەوڵێکی تر دۆخەکە بپشکنە."],"ar":["عجلة الحظ","ابحث عن Daily spin في Tasks. قد تختلف النتيجة.","افتح النشاط وراجع المؤقت وأي رسوم.","تحقّق من المحاولات المتبقية ونتيجة كل دورة.","إذا لم تظهر نتيجة فراجع حالة النشاط قبل محاولة أخرى."]},"referrals":{"en":["Friends & referrals","An invitation works through the complete personal link.","Open Invite and copy the full link.","Share it unchanged with a friend who wants to join.","If the link was cut short, resend the original. A visit alone does not prove eligibility."],"badini":["هەڤال و ڤەخواندن","ڤەخواندن ب لینکێ تایبەت یێ تەمام کار دکەت.","Invite ڤەکە و هەمی لینکی کۆپی بکە.","بێ گوهۆڕین بۆ هەڤالەکێ دڤێت بەشدار ببیت بهنێرە.","ئەگەر لینک کورت بوو، یێ ڕەسەن بهنێرە. سەرەدان ب تنێ بەس نینە."],"sorani":["هاوڕێ و بانگهێشت","بانگهێشت بە بەستەری کەسیی تەواو کار دەکات.","Invite بکەرەوە و هەموو بەستەرەکە کۆپی بکە.","بێ گۆڕان بۆ هاوڕێیەک بنێرە کە دەیەوێت بەشدار بێت.","ئەگەر کورت بووە ئەسڵەکە بنێرە. سەردان بە تەنها بەس نییە."],"ar":["الأصدقاء والإحالات","تعتمد الدعوة على الرابط الشخصي الكامل.","افتح Invite وانسخ الرابط كاملاً.","أرسله دون تعديل لصديق يريد المشاركة.","إذا قُطع الرابط فأعد إرسال الأصل. الزيارة وحدها لا تثبت الأهلية."]},"team":{"en":["Team Wallet","Review eligible team activity separately from your personal balance.","Open Team and locate Team Wallet if available.","Read the conditions for each entry and check its status.","Only count amounts explicitly shown as available for withdrawal."],"badini":["جزدانێ تیمێ","چالاکیا تیمێ ژ بالانسێ خۆ جودا بپشکنە.","Team ڤەکە و ل Team Wallet بگەڕێ ئەگەر هەبیت.","مەرج و ڕەوشا هەر تۆمارەکێ بخوینە.","تەنێ بریێ بەردەست بۆ ڤەکێشانێ بهژمێرە."],"sorani":["جزدانی تیم","چالاکیی تیم جیا لە باڵانسی خۆت بپشکنە.","Team بکەرەوە و ئەگەر هەبوو Team Wallet بدۆزەرەوە.","مەرج و دۆخی هەر تۆمارێک بخوێنەوە.","تەنها بڕی بەردەست بۆ ڕاکێشان بژمێرە."],"ar":["محفظة الفريق","راجع نشاط الفريق المؤهل بشكل منفصل عن رصيدك الشخصي.","افتح Team وابحث عن Team Wallet إن كانت متاحة.","راجع شروط كل بند وحالته.","احسب فقط المبلغ الظاهر كمتاح للسحب."]},"pay":{"en":["SEVEN Pay","Send SEVEN between accounts inside the app.","On Mine, find SEVEN Pay and tap Open.","Check the recipient and the amount they will receive after fees.","For an external Solana wallet, read the withdrawal guide first."],"badini":["SEVEN Pay","SEVEN د ناڤبەرا هژماران دا د ئەپێ دا بهنێرە.","ل Mine د SEVEN Pay دا ل Open بدە.","وەرگر و بریێ پشتی کرێیێ بپشکنە.","بۆ جزدانێ دەرەکی یێ Solana، ڕێبەرا ڤەکێشانێ بخوینە."],"sorani":["SEVEN Pay","لەناو ئەپدا SEVEN لەنێوان هەژمارەکان بنێرە.","لە Mine لە SEVEN Pay کرتە لە Open بکە.","وەرگر و بڕی دوای کرێ بپشکنە.","بۆ جزدانی دەرەکیی Solana ڕێبەری ڕاکێشان بخوێنەوە."],"ar":["SEVEN Pay","أرسل SEVEN بين الحسابات داخل التطبيق.","في Mine ابحث عن SEVEN Pay واضغط Open.","راجع المستلم والمبلغ الذي يصله بعد الرسوم.","لمحفظة Solana خارجية اقرأ دليل السحب أولاً."]},"transfer":{"en":["Internal transfers","Internal transfers stay within SEVEN. Review the final screen carefully.","In SEVEN Pay, use the recipient format requested on screen.","Compare the amount, fee, total and net amount with the recipient before proceeding.","If the result is unclear, check the existing transfer before repeating it."],"badini":["ڤەگوهاستنا ناڤخۆیی","ڤەگوهاستنا ناڤخۆیی د SEVEN دا دمینیت. شاشا دوماهیێ بپشکنە.","د SEVEN Pay دا شێوێ وەرگری یێ دیار بکاربینە.","بری، کرێ، کۆم و بریێ صافی دگەل وەرگری بەراورد بکە.","ئەگەر ئەنجام نە ڕوونە، بەری دووبارەکرنێ ڤەگوهاستنێ بپشکنە."],"sorani":["گواستنەوەی ناوخۆیی","گواستنەوەی ناوخۆیی لە SEVEN دەمێنێتەوە. شاشەی کۆتایی بپشکنە.","لە SEVEN Pay شێوەی داواکراوی وەرگر بەکاربهێنە.","بڕ، کرێ، کۆ و بڕی خاوێن لەگەڵ وەرگر بپشکنە.","ئەگەر ئەنجام ناڕوونە پێش دووبارەکردنەوە گواستنەوەکە بپشکنە."],"ar":["التحويلات الداخلية","يبقى التحويل الداخلي ضمن SEVEN. راجع الشاشة الأخيرة بعناية.","استخدم صيغة المستلم المطلوبة في SEVEN Pay.","طابق المبلغ والرسم والإجمالي والصافي مع المستلم قبل المتابعة.","إذا كانت النتيجة غير واضحة فتحقّق من التحويل قبل تكراره."]},"staking":{"en":["Staking","Staking sets tokens aside for a period. They may be unavailable until release.","Open your positions and choose the relevant entry.","Check its amount, maturity date and release conditions.","Dates can differ. Check each position separately."],"badini":["ستەیکینگ","ستەیکینگ تۆکنان بۆ دەمەکی دادەنیت. دکارن هەتا ئازادبوونێ بەردەست نەبن.","لیستا خۆ ڤەکە و تۆمارا پەیوەندیدار هەلبژێرە.","بری، مێژوویا دوماهیێ و مەرجێن ئازادکرنێ بپشکنە.","مێژوو دکارن جودا بن. هەر ئێکێ جودا بپشکنە."],"sorani":["ستەیکینگ","ستەیکینگ تۆکن بۆ ماوەیەک دادەنێت. ڕەنگە تا ئازادبوون بەردەست نەبن.","لیستەکەت بکەرەوە و تۆمارەکە هەڵبژێرە.","بڕ، بەرواری پێگەیشتن و مەرجی ئازادکردن بپشکنە.","بەروارەکان دەگۆڕێن. هەر یەک جیا بپشکنە."],"ar":["التحصيص","يخصّص التحصيص رموزاً لفترة قد يتعذّر استخدامها خلالها.","افتح قائمة مراكزك واختر البند المطلوب.","راجع المبلغ وتاريخ الاستحقاق وشروط التحرير.","تختلف التواريخ. راجع كل مركز على حدة."]},"withdrawals":{"en":["Solana withdrawals","Use the app to check eligibility and track a request to a compatible external wallet.","Check your available balance. A pending request may reserve part of the total during review.","Check the minimum, maximum, fee, net amount and waiting period shown in the app. Stop if any term is missing.","Confirm the recipient supports this SEVEN mint on Solana. Compare the full public receiving address. Never enter the token mint as the recipient.","In Withdraw SEVEN, check Review destination and Saved Solana. Set Amount to Withdraw with the slider or a percentage. Use CONFIRM WITHDRAW only in the app after all checks.","Keep the request reference private. Return to the same request to check progress.","If the address, network or supported asset differs, stop and contact support before proceeding."],"badini":["ڤەکێشان ل Solana","ب ئەپێ مەرجان بپشکنە و داخوازا بۆ جزدانەکێ دەرەکی یێ گونجای بدویڤ بچە.","بالانسێ بەردەست بپشکنە. دەمێ پشکنینێ داخواز دکاریت بەشەکی بگرێت.","کێمترین، زێدەترین، کرێ، بریێ صافی و دەمی هێڤیێ د ئەپێ دا بپشکنە. ئەگەر مەرجەک نەدیارە بوەستە.","پشتڕاست بکە وەرگر ڤی مینتێ SEVEN ل Solana پشتەڤانی دکەت. ناڤونیشانێ وەرگرتنێ هەمی بەراورد بکە. مینتی وەک وەرگر نەدەرە.","د Withdraw SEVEN دا Review destination و Saved Solana بپشکنە. ب شریت یان ڕێژەیێ Amount to Withdraw دیار بکە. تەنێ د ئەپێ دا پشتی پشکنینێ CONFIRM WITHDRAW بکاربینە.","ژمارا داخوازێ نهێنی بهێلە. بۆ ڕەوشێ بزڤڕە هەمان داخوازێ.","ئەگەر ناڤونیشان، تۆڕ یان تۆکن جودایە، بوەستە و ژ پشتەڤانیێ بپرسە."],"sorani":["ڕاکێشان لە Solana","لە ئەپدا مەرج بپشکنە و داواکاری بۆ جزدانێکی دەرەکیی گونجاو بەدوادا بچۆ.","باڵانسی بەردەست بپشکنە. لە پشکنین بەشێک لە کۆی گشتی ڕادەگیرێت.","کەمترین، زۆرترین، کرێ، بڕی خاوێن و ماوەی چاوەڕوانی بپشکنە. ئەگەر مەرجێک نییە بوەستە.","دڵنیابە وەرگر ئەم مینتەی SEVEN لە Solana پشتگیری دەکات. هەموو ناونیشانی وەرگرتن بپشکنە. مینت وەک وەرگر مەنووسە.","لە Withdraw SEVEN بەشەکانی Review destination و Saved Solana بپشکنە. بە شریت یان ڕێژە Amount to Withdraw دیاری بکە. تەنها لە ئەپ و دوای پشکنین CONFIRM WITHDRAW بەکاربهێنە.","ژمارەی داواکاری نهێنی بهێڵە. بۆ دۆخەکە بگەڕێوە هەمان داواکاری.","ئەگەر ناونیشان، تۆڕ یان تۆکن جیاوازە بوەستە و لە پشتگیری بپرسە."],"ar":["السحب عبر Solana","استخدم التطبيق لفحص الأهلية ومتابعة طلب السحب إلى محفظة خارجية متوافقة.","راجع الرصيد المتاح. قد يُحجز جزء من الإجمالي أثناء مراجعة طلب معلّق.","تحقّق في التطبيق من الحدين الأدنى والأقصى والرسم والصافي وفترة الانتظار. توقف إذا غابت أي شروط.","تأكد من دعم المستلم لرمز SEVEN بهذا العنوان على Solana. طابق عنوان الاستلام العام كاملاً. لا تضع عنوان الرمز مكان المستلم.","في Withdraw SEVEN راجع Review destination وSaved Solana. حدّد Amount to Withdraw بالمؤشر أو النسبة. استخدم CONFIRM WITHDRAW داخل التطبيق فقط بعد التحقق.","احتفظ بمرجع الطلب بشكل خاص وارجع للطلب نفسه لمتابعة حالته.","إذا اختلف العنوان أو الشبكة أو الأصل المدعوم فتوقف واسأل الدعم قبل المتابعة."]},"ads":{"en":["Advertise a channel","Explore available placements and manage campaigns inside the Mini App.","Open Tasks, then Ambassadors and Advertise. Check the placement, duration, requirements and quoted price.","For channel review, use Add your channel under Partners. Check My channel requests for the administrator’s decision.","Track an advertising campaign in My Campaigns.","A submission still needs review. Confirm availability before committing. This site accepts no payments."],"badini":["ڕیکلام بۆ کەنالەکی","جهێن بەردەست ببینە و کەمپەینان د مینی ئەپێ دا برێڤە ببە.","Tasks پاشی Ambassadors و Advertise ڤەکە. جهـ، دەم، مەرج و بها بپشکنە.","بۆ پشکنینێ ل بن Partners ل Add your channel بدە. بریارا رێڤەبەری ل My channel requests ببینە.","کەمپەینێ د My Campaigns دا بدویڤ بچە.","هنارتن پێدڤی ب پشکنینێ یە. بەردەستبوونێ بپشکنە. سایت پارە وەرناگریت."],"sorani":["بانگەشەی کەناڵ","شوێنە بەردەستەکان ببینە و لە مینی ئەپ کەمپین بەڕێوە ببە.","Tasks پاشان Ambassadors و Advertise بکەرەوە. شوێن، ماوە، مەرج و نرخ بپشکنە.","بۆ پشکنین لە Partners دوگمەی Add your channel بەکاربهێنە. بڕیاری بەڕێوەبەر لە My channel requests ببینە.","کەمپین لە My Campaigns بەدوادا بچۆ.","ناردن پێویستی بە پشکنینە. بەردەستبوون بپشکنە. ماڵپەڕ پارە وەرناگرێت."],"ar":["إعلان لقناة","استعرض المواضع المتاحة وأدر الحملات داخل التطبيق المصغّر.","افتح Tasks ثم Ambassadors ثم Advertise. راجع الموضع والمدة والشروط والسعر المعروض.","لمراجعة القناة استخدم Add your channel في Partners وتابع قرار المشرف في My channel requests.","تابع الحملة في My Campaigns.","الإرسال يتطلب مراجعة. تأكد من التوافر أولاً. لا يقبل الموقع مدفوعات."]},"profile":{"en":["Profile & settings","Check the account you are using before changing settings.","Open the profile or settings area available in your version.","Review the displayed account and available options.","If you see an unfamiliar account, stop and check your Telegram login."],"badini":["پرۆفایل و ڕێکخستن","بەری گوهۆڕینا ڕێکخستنان هژمارێ بپشکنە.","بەشێ پرۆفایل یان ڕێکخستنان ل وەشانا خۆ ڤەکە.","هژمار و هەلبژارتنێن دیار ببینە.","ئەگەر هژمار نە یا تەیە، چوونا تێلێگرامێ بپشکنە."],"sorani":["پرۆفایل و ڕێکخستن","پێش گۆڕینی ڕێکخستن هەژمارەکە بپشکنە.","بەشی پرۆفایل یان ڕێکخستنی وەشانەکەت بکەرەوە.","هەژمار و هەڵبژاردەکان ببینە.","ئەگەر هەژمارەکە نامۆیە چوونەژوورەوەی تێلیگرام بپشکنە."],"ar":["الملف والإعدادات","تحقّق من الحساب المستخدم قبل تغيير الإعدادات.","افتح الملف أو الإعدادات المتاحة في إصدارك.","راجع الحساب والخيارات المعروضة.","إذا ظهر حساب غريب فتوقف وتحقق من حساب تيليجرام."]},"account":{"en":["Missing balance or account review","A different Telegram login can show a different account.","Check the original login and any review message.","Tell support the time, device and issue. Hide identifiers and balances.","Creating another account will not move your balance."],"badini":["بالانسێ نەدیار یان پشکنینا هژمارێ","چوونا جودا دکاریت هژمارەکا دی نیشان بدەت.","هژمارا ڕەسەن و پەیاما پشکنینێ ببینە.","دەمی، ئامیر و ئاریشەیێ بۆ پشتەڤانیێ بێژە. ناسنامە و بالانسێ ڤەشێرە.","هژمارەکا نوو بالانسێ ڤەناگوهازیت."],"sorani":["باڵانسی دیارنەماو یان پشکنینی هەژمار","چوونەژوورەوەی جیاواز دەکرێت هەژمارێکی تر پیشان بدات.","هەژماری سەرەکی و پەیامی پشکنین ببینە.","کات و ئامێر و کێشەکە بە پشتگیری بڵێ. ناسنامە و باڵانس بشارەوە.","هەژمارێکی نوێ باڵانس ناگوازێتەوە."],"ar":["رصيد مفقود أو مراجعة حساب","قد يظهر حساب مختلف عند تغيير حساب تيليجرام.","تحقّق من حسابك الأصلي ورسالة المراجعة.","أبلغ الدعم بالوقت والجهاز والمشكلة وأخفِ المعرّفات والأرصدة.","إنشاء حساب آخر لا ينقل الرصيد."]},"security":{"en":["Security","Verify public links before opening an app or asking for help.","Compare the full username against the official directory.","Hide codes, QR images, addresses and personal information.","Ignore private offers to unlock funds for a fee."],"badini":["پاراستن","بەری ڤەکرنێ یان هاریکاریێ لینکان بپشکنە.","ناڤی هەمی دگەل لیستا فەرمی بەراورد بکە.","کۆد، وێنێن QR، ناڤونیشان و زانیاریێن تایبەت ڤەشێرە.","پێشنیارێن تایبەت بۆ ئازادکرنا پارەی ب کرێ پشتگوە بهاڤێژە."],"sorani":["پاراستن","پێش کردنەوە یان داوای یارمەتی بەستەرەکان بپشکنە.","ناوی تەواو بە لیستی فەرمی بەراورد بکە.","کۆد، وێنەی QR، ناونیشان و زانیاریی کەسی بشارەوە.","پێشنیاری تایبەت بۆ ئازادکردنی پارە بە کرێ پشتگوێ بخە."],"ar":["الأمان","تحقّق من الروابط قبل فتح التطبيق أو طلب المساعدة.","طابق اسم المستخدم كاملاً مع الدليل الرسمي.","أخفِ الرموز وصور QR والعناوين والمعلومات الشخصية.","تجاهل رسائل من يعد بتحرير الأموال مقابل رسوم."]},"loading":{"en":["Troubleshooting","If the Mini App stays blank, check the browser and connection.","Open this site in Safari or Chrome. Update Telegram.","Close the Mini App and reopen it from the official bot.","If it still fails, tell support the device and Telegram version. Never send a login code."],"badini":["چارەسەرکرنا ئاریشان","ئەگەر شاشا مینی ئەپێ ڤالایە، وێبگەڕ و پەیوەندیێ بپشکنە.","سایتی ل Safari یان Chrome ڤەکە. تێلێگرامێ نوو بکە.","مینی ئەپێ دابخە و ژ بۆتێ فەرمی ڤەکە.","ئەگەر نەچالاکە، ئامیر و وەشانا تێلێگرامێ بۆ پشتەڤانیێ بێژە. کۆدی نەهنێرە."],"sorani":["چارەسەری کێشەکان","ئەگەر شاشە بەتاڵە وێبگەڕ و پەیوەندی بپشکنە.","ماڵپەڕ لە Safari یان Chrome بکەرەوە. تێلیگرام نوێ بکەرەوە.","مینی ئەپ دابخە و لە بۆتی فەرمی بیکەرەوە.","ئەگەر نەکرا ئامێر و وەشانی تێلیگرام بە پشتگیری بڵێ. کۆد مەنێرە."],"ar":["حل المشكلات","إذا بقيت الشاشة فارغة فتحقق من المتصفح والاتصال.","افتح الموقع في Safari أو Chrome وحدّث تيليجرام.","أغلق التطبيق المصغّر وأعد فتحه من البوت الرسمي.","إذا استمرت المشكلة فأخبر الدعم بالجهاز وإصدار تيليجرام. لا ترسل رمز الدخول."]}};
  const labels={"en":"View guide","badini":"ڕێبەری ببینە","sorani":"ڕێبەر ببینە","ar":"عرض الدليل"};
  for(const [key,lesson] of Object.entries(lessons)){
    if(!articles[key]) articles[key]={...lesson,icon:'chat',action:'guide',next:['task','safety','support']};
  }
  const common=['start','task','games','withdraw'];
  const other=['mining','levels','android','overview','compareapps','wheel','daily','pay','transfer','staking','referral','team','ads','profile','token','loading','safety','support'];
  let lang=document.documentElement.dataset.lang;
  let current = '';
  let expanded = false;
  const icon = key => byId('symbols').content.querySelector('.i-'+key).cloneNode(true);
  const isolate = (node,value) => {
    node.replaceChildren();
    for (const bit of value.split(/([@a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*)/u)) {
      if (/^[@a-zA-Z0-9_-]/.test(bit)) {
        const safe = document.createElement('bdi');
        safe.dir = 'ltr';
        safe.textContent = bit;
        node.append(safe);
      } else node.append(bit);
    }
  };
  const labels2={"en":{"intro":"Play games for points and complete eligible tasks for SEVEN rewards in the Telegram Mini App.","ecosystem":"Explore the ecosystem","android":"Android app","compareapps":"Choose how to open SEVEN","tgnote":"Open the bot on iPhone or Android. Use your Telegram account for the task walkthrough, games and mining guides here.","vfeatures":"The store describes mining sessions, balance tracking, tasks, inviting friends, account activity and withdrawal requests for eligible users.","support":"Support","showwhere":"Show me where to tap","hidewhere":"Hide screen","which":"What do you see?","continue":"Continue with","trysolve":"Find a solution","answered":"Did this help?","privateguide":"Your questions stay on this device.","snakewin":"For Snake Arena, only a live room win counts toward the first-win points. Check whether you already received today’s points for this game. If an eligible win is missing, report the game and time to support.","snakeq":"Missing Snake points","misspts":"Missing game points","cashq":"Can I withdraw game points?","cashtxt":"Game points have no cash value. The withdrawal screen is for SEVEN on Solana. There is no verified conversion from game points to SEVEN.","wrongapp":"I’m on iPhone","where":"Where is Verify?","whereans":"Go back to the same Partner channels card after joining. Look there for Verify and then Claimed. If Verify is missing, the task or its budget may be unavailable. Don’t pay anyone to enable it.","who":"Where do I get help?","pickhelp":"Choose the closest match","asktopic":"Ask a follow-up…","teams":"Team Wallet","withstate":"Check a withdrawal status","aidone":"Last step","stepsbegin":"Start the walkthrough","morelike":"Related questions","openpoints":"Point rules","aiprice":"Where can I check the price?","priceanswer":"Use the SEVEN / SOL chart for public hourly prices from GeckoTerminal. Check the timestamp and pool. I can’t predict prices or guarantee returns.","screen":"Mini App screen","example":"Example screen with private details hidden","old":"Historical example. Check today’s offer in the app.","versionnote":"An earlier Telegram banner shows 1.0.1. The APKPure listing shown here identifies 1.0.0. Check the publisher and the actual version before installing.","aiIntro":"Ask a question or pick a topic. I use SEVEN guides and can’t see your account.","aicap":"Private · On this device","aitry":"Try asking","aitask":"How do I claim my first task?","aipt":"How do game points work?","ailim":"What are my withdrawal limits?","aifees":"Which fees apply?","ailimit":"A verified account screen on 1 Jan 2027 shows 0.0010 to 5.0000 SEVEN, once per 24 hours on Solana. I can’t check your account or approve requests.","aiapp":"How do I get Android?","aistuck":"I’m stuck","aigame":"Choose a game","aiverify":"I can’t find Verify","aibody":"Check the fee on the confirmation screen before proceeding. Which service are you using?","aiwhy":"How do I start?","aiprev":"Previous answer","step":"Step","assistant":"Interactive guide","pts":"You get 18 welcome points once. Your first win in each game each day gives you 18 points and the project 2 points. Snake Arena requires a live room win. Ice unlocks at 90 points. Game points have no cash value.","points":"Game points","chaltxt":"In Gaming, tap Play on SEVEN Challenge. Follow the puzzle instructions for the grid shown. The Arcade menu describes unlimited free play.","gamepath":"Launch the Mini App and select Gaming. Choose a title under All games. The +18 badge refers to game points.","social":"Use Online players to find invitations, voice and gifts. The menu also includes VIP, Gifts, League, Live chat and Send gift. Check the terms before sending anything.","pending":"Pending or under review","pendingtxt":"Check any account review notice. A reserved amount may still appear in the total. Avoid duplicate requests. If the stated wait has passed, contact support.","rejected":"Rejected","rejectedtxt":"Read the reason, correct the issue and check the available balance again. Ask support if the amount remains reserved or the reason is unclear.","sent":"Sent or successful","senttxt":"Look up the transaction signature in Solana Explorer. Check success, confirmation, destination, mint and amount. If missing or failed, ask support before retrying.","fee":"The 24-hour limit controls request frequency. Processing time and fees are unconfirmed. Check your current terms before proceeding.","a2":"Some tasks require screenshot proof and manual approval. Follow the card and check the status before resubmitting.","q2":"Why is my task pending?","q3":"Can I use the same balance on Android?","sync":"Use only sign-in options shown in the Android app. Shared accounts, balances and identical features are unconfirmed. Ask support before creating a second account.","vtext":"The listing shows version 1.0.0, updated 8 December 2026. The release notes dated 30 November describe the initial release. Check APKPure for later versions.","storecard":"APKPure listing","prev":"Previous","next":"Next","game0":"A numbered tile game. Check which sets the game accepts before placing your tiles.","game1":"Roll the dice and move your pieces around the board. Check the direction of play first.","game2":"Line up the cue ball with your target. Check the table rules before taking the shot.","game3":"Match the dots on a tile to an open end. Check what to do if you have no match.","game4":"Protect your king and aim for checkmate. Check whose turn it is before moving.","game5":"A strategy game with light and dark pieces. Check the move and capture rules for this version.","game6":"A snake-themed arcade game. Check the controls and round objective before starting.","verifyProblem":"Missing Verify? The task or its budget may be unavailable. Never pay to unlock it."},"badini":{"intro":"د مینی ئەپا تێلێگرامێ دا یاری بکە بۆ خالان و ئەرکێن شیاو بجهـ بینە بۆ خەلاتێن SEVEN.","ecosystem":"سیستەما SEVEN ببینە","android":"ئەپا ئەندرۆیدێ","compareapps":"شێوازێ ڤەکرنا SEVEN هەلبژێرە","tgnote":"ل ئایفۆن یان ئەندرۆید بۆتی ڤەکە. هژمارا تێلێگرامێ بۆ ڕێبەرێن ئەرک، یاری و ماینینگێ بکاربینە.","vfeatures":"فرۆشگەهـ دانیشتنێن ماینینگێ، بالانس، ئەرک، ڤەخواندن، چالاکیا هژمارێ و داخوازێن ڤەکێشانێ بۆ یێن شیاو باس دکەت.","support":"پشتەڤانی","showwhere":"نیشا من بدە ل کیرێ بدەم","hidewhere":"شاشێ ڤەشێرە","which":"تو چ دبینی؟","continue":"بەردەوام بە دگەل","trysolve":"چارەسەرییەکێ ببینە","answered":"ئەڤە مفا بوو؟","privateguide":"پرسیارێن تە ل ڤی ئامیری دمینن.","snakewin":"د Snake Arena دا تەنێ بردن د ژوورەکا زیندی دا بۆ خالێن بردنا ئێکێ دهێتە هژمارتن. بپشکنە کا خالێن ئەڤرۆ وەرگرتین. ئەگەر خال نەهاتن، ناڤ و دەمێ یاریێ بۆ پشتەڤانیێ بهنێرە.","snakeq":"خالێن Snake نەهاتن","misspts":"خالێن یاریێ نەهاتن","cashq":"دکارم خالێن یاریێ ڤەکێشم؟","cashtxt":"خالێن یاریێ بهایێ نەختی نینە. شاشا ڤەکێشانێ بۆ SEVEN ل Solana یە. گوهۆڕینا خالان بۆ SEVEN نەهاتییە پشتڕاستکرن.","wrongapp":"ئەز ل ئایفۆنێ مە","where":"Verify ل کیرە؟","whereans":"پشتی بەشداربوونێ بزڤڕە هەمان کارتا Partner channels. ل وێرێ ل Verify و پاشی Claimed بگەڕێ. ئەگەر Verify نینە دکاریت ئەرک یان بودجە بەردەست نەبیت. پارە نەدە.","who":"ل کیرێ هاریکاریێ وەردگرم؟","pickhelp":"نێزیکترین هەلبژێرە","asktopic":"پرسیارەکا دی بکە…","teams":"Team Wallet","withstate":"ڕەوشا ڤەکێشانێ بپشکنە","aidone":"پێنگاڤا دوماهیێ","stepsbegin":"ڕێبەری دەست پێ بکە","morelike":"پرسیارێن پەیوەندیدار","openpoints":"مەرجێن خالان","aiprice":"ل کیرێ بهای بپشکنم؟","priceanswer":"گرافێ SEVEN / SOL بۆ بهایێن هەر دەمژمێرێ ژ GeckoTerminal بکاربینە. مێژوو و حەوزێ بپشکنە. ئەز نەشێم بهای پێشبینی بکەم یان قازانجێ مسۆگەر بکەم.","screen":"شاشا مینی ئەپێ","example":"نموونەیەک ب زانیاریێن ڤەشارتی","old":"نموونەیا کەڤنە. پێشکێشا ئەڤرۆ د ئەپێ دا ببینە.","versionnote":"بانەرەکێ تێلێگرامێ 1.0.1 نیشان ددەت. لاپەرێ APKPure ل ڤێرە 1.0.0 نیشان ددەت. بەری دامەزراندنێ بەلاڤکەر و وەشانا ڕاست بپشکنە.","aiIntro":"پرسیارەکێ بکە یان بابەتەکی هەلبژێرە. ئەز ڕێبەرێن SEVEN بکار دئینم و هژمارا تە نابینم.","aicap":"نهێنی · ل ڤی ئامیری","aitry":"تاقی بکە و بپرسە","aitask":"چاوا ئەرکا ئێکێ بجهـ بینم؟","aipt":"خالێن یاریێ چاوا کار دکەن؟","ailim":"سنوورێن ڤەکێشانێ چنە؟","aifees":"کیژان کرێ هەنە؟","ailimit":"شاشا هژمارەکا پشتڕاستکری ل ١ کانوونا دووێ ٢٠٢٧ ل Solana ژ 0.0010 بۆ 5.0000 SEVEN جارەک د ٢٤ دەمژمێران دا نیشان ددەت. ئەز نەشێم هژمارا تە بپشکنم یان داخوازێ پەسەند بکەم.","aiapp":"ئەپا ئەندرۆیدێ چاوا دابەزینم؟","aistuck":"ئاریشە هەیە","aigame":"یارییەکێ هەلبژێرە","aiverify":"Verify نابینم","aibody":"کرێیێ ل شاشا پشتڕاستکرنێ ببینە. تو کیژ خزمەتگوزاریێ بکار دئینی؟","aiwhy":"چاوا دەست پێ بکەم؟","aiprev":"بەرسڤا بەری نوکە","step":"پێنگاڤ","assistant":"ڕێبەرا هەڤکار","pts":"جارەکێ ١٨ خالێن بخێرهاتنێ وەردگری. هەر ڕۆژ ئێکەم بردن د هەر یارییەکێ دا ١٨ خال بۆ تە و ٢ بۆ پڕۆژەی ددەت. د Snake Arena دا دڤێت د ژوورەکا زیندی دا ببەی. Ice ل ٩٠ خالان ڤەدبیت. خالێن یاریێ بهایێ نەختی نینە.","points":"خالێن یاریێ","chaltxt":"د Gaming دا ل Play یا SEVEN Challenge بدە. ڕێنماییێن تۆڕکا دیار بدویڤ بچە. لیستا Arcade یاریا بێ بەرامبەر و بێ سنوور باس دکەت.","gamepath":"مینی ئەپێ ڤەکە و Gaming هەلبژێرە. یارییەکێ ل بن All games هەلبژێرە. +18 بۆ خالێن یاریێ یە.","social":"Online players بۆ ڤەخواندن، دەنگ و دیارییان ببینە. VIP، Gifts، League، Live chat و Send gift ژی د لیستێ دانە. بەری هنارتنێ مەرجان ببینە.","pending":"چاوەڕێ یان د پشکنینێ دا","pendingtxt":"پەیاما پشکنینێ ببینە. بریێ ڕاگری دکاریت د کۆمێ دا دیار بیت. دووبارە نەهنێرە. پشتی دەمێ دیار ژ پشتەڤانیێ بپرسە.","rejected":"ڕەتکری","rejectedtxt":"ئەگەری بخوینە، ئاریشەیێ چارە بکە و بالانسێ ببینە. ئەگەر بری ڕاگری ما یان ئەگەر نەڕوونە ژ پشتەڤانیێ بپرسە.","sent":"هنارتی یان سەرکەفتی","senttxt":"واژۆیا ڤەگوهاستنێ ل Solana Explorer بگەڕێ. سەرکەفتن، پشتڕاستکرن، وەرگر، مینت و بری بپشکنە. ئەگەر نینە یان شکستی ئینا ژ پشتەڤانیێ بپرسە.","fee":"سنوورێ ٢٤ دەمژمێران بۆ ژمارا داخوازانە. دەمێ جێبەجێکرنێ و کرێ نەهاتینە پشتڕاستکرن. مەرجێن خۆ بپشکنە.","a2":"هندەک ئەرک پێدڤی ب وێنە و پەسەندکرنێ نە. بەری هنارتنا دی کارت و ڕەوشێ ببینە.","q2":"بۆچی ئەرکا من ل هێڤیێ یە؟","q3":"دکارم هەمان بالانسی ل ئەندرۆیدێ بکاربینم؟","sync":"تەنێ ڕێکێن چوونا ژوور یێن د ئەپا ئەندرۆیدێ دا بکاربینە. هژمار، بالانس و تایبەتمەندیێن هەڤپشک نەهاتینە پشتڕاستکرن. بەری هژمارەکا دی ژ پشتەڤانیێ بپرسە.","vtext":"لاپەر وەشانا 1.0.0 نیشان ددەت، ٨ کانوونا ئێکێ ٢٠٢٦. تێبینیێن ٣٠ تشرینا دووێ وەشانا ئێکێ باس دکەن. بۆ وەشانێن نوو APKPure ببینە.","storecard":"لاپەرێ APKPure","prev":"بەری نوکە","next":"دویڤدا","game0":"یارییا پارچەیێن ب ژمارە. بەری دانانێ کۆمەڵێن ڕێپێدای ببینە.","game1":"زەران بهاڤێژە و پارچەیان بگوهێزە. ئاراستەیێ بپشکنە.","game2":"تۆپا سپی دگەل نیشانێ ڕێک بخە. بەری لێدانێ یاسایان ببینە.","game3":"خالێن پارچەی ب دوماهییا ڤەکری ڕێک بخە. ئەگەر نەگونجا یاسایان ببینە.","game4":"شاهێ خۆ بپارێزە و هەول بدە مات بکەی. نۆرەیێ بپشکنە.","game5":"یارییا ستراتیژی ب پارچەیێن ڕوون و تاری. یاسایێن جوولە و گرتنێ ببینە.","game6":"یارییا ئارکەیدێ ب بابەتێ ماری. بەری دەستپێکێ کۆنترۆل و ئارمانجا گەڕێ ببینە.","verifyProblem":"Verify نینە؟ دکاریت ئەرک یان بودجە بەردەست نەبیت. پارە نەدە."},"sorani":{"intro":"لە مینی ئەپی تێلیگرامدا بۆ خاڵ یاری بکە و ئەرکە شیاوەکان بۆ پاداشتی SEVEN تەواو بکە.","ecosystem":"سیستەمی SEVEN بناسە","android":"ئەپی ئەندرۆید","compareapps":"شێوەی کردنەوەی SEVEN هەڵبژێرە","tgnote":"لە ئایفۆن یان ئەندرۆید بۆت بکەرەوە. هەژماری تێلیگرام بۆ ڕێبەری ئەرک و یاری و ماینینگ بەکاربهێنە.","vfeatures":"فرۆشگا باس لە ماینینگ، باڵانس، ئەرک، بانگهێشت، چالاکیی هەژمار و داوای ڕاکێشان بۆ شیاوان دەکات.","support":"پشتگیری","showwhere":"پیشانم بدە لە کوێ کرتە بکەم","hidewhere":"شاشە بشارەوە","which":"چی دەبینیت؟","continue":"بەردەوام بە بە","trysolve":"چارەسەر بدۆزەرەوە","answered":"ئەمە سوودی هەبوو؟","privateguide":"پرسیارەکانت لەم ئامێرە دەمێننەوە.","snakewin":"لە Snake Arena تەنها بردنەوە لە ژوورێکی ڕاستەوخۆ بۆ خاڵی یەکەم بردنەوە دەژمێردرێت. ببینە ئەمڕۆ خاڵت وەرگرتووە یان نا. ئەگەر ون بوو ناو و کاتی یاری بە پشتگیری بڵێ.","snakeq":"خاڵی Snake وەرنەگیرا","misspts":"خاڵی یاری وەرنەگیرا","cashq":"دەتوانم خاڵی یاری ڕابکێشم؟","cashtxt":"خاڵی یاری بەهای نەختینەی نییە. شاشەی ڕاکێشان بۆ SEVEN لە Solana یە. گۆڕینی خاڵ بۆ SEVEN پشتڕاست نەکراوەتەوە.","wrongapp":"ئایفۆن بەکاردەهێنم","where":"Verify لە کوێیە؟","whereans":"دوای بەشداربوون بگەڕێوە هەمان کارتی Partner channels. لەوێ بۆ Verify و دواتر Claimed بگەڕێ. ئەگەر Verify نییە ڕەنگە ئەرک یان بودجە نەماوە. پارە مەدە.","who":"لە کوێ یارمەتی وەردەگرم؟","pickhelp":"نزیکترین هەڵبژێرە","asktopic":"پرسیارێکی تر بکە…","teams":"Team Wallet","withstate":"دۆخی ڕاکێشان بپشکنە","aidone":"دوا هەنگاو","stepsbegin":"ڕێبەر دەست پێ بکە","morelike":"پرسیارە پەیوەندیدارەکان","openpoints":"یاساکانی خاڵ","aiprice":"لە کوێ نرخ بپشکنم؟","priceanswer":"هێڵکاریی SEVEN / SOL بۆ نرخی کاتژمێری GeckoTerminal بەکاربهێنە. کات و حەوز بپشکنە. ناتوانم پێشبینی نرخ بکەم یان قازانج مسۆگەر بکەم.","screen":"شاشەی مینی ئەپ","example":"نموونەی شاشە بە زانیاریی شاراوە","old":"نموونەی پێشووە. ئۆفەری ئەمڕۆ لە ئەپ ببینە.","versionnote":"بانەرێکی پێشووی تێلیگرام 1.0.1 پیشان دەدات. پەڕەی APKPure لێرە 1.0.0 پیشان دەدات. پێش دامەزراندن بڵاوکەرەوە و وەشان بپشکنە.","aiIntro":"پرسیار بکە یان بابەتێک هەڵبژێرە. ڕێبەرەکانی SEVEN بەکاردەهێنم و هەژمارەکەت نابینم.","aicap":"تایبەت · لەم ئامێرە","aitry":"تاقی بکەرەوە","aitask":"چۆن یەکەم ئەرکم تەواو بکەم؟","aipt":"خاڵەکانی یاری چۆن کار دەکەن؟","ailim":"سنوورەکانی ڕاکێشان چین؟","aifees":"چ کرێیەک هەیە؟","ailimit":"شاشەی هەژماری پشتڕاستکراو لە ١ی کانوونی دووەمی ٢٠٢٧ لە Solana لە 0.0010 بۆ 5.0000 SEVEN جارێک لە ٢٤ کاتژمێردا پیشان دەدات. ناتوانم هەژمار بپشکنم یان داواکاری پەسەند بکەم.","aiapp":"چۆن ئەپی ئەندرۆید دابگرم؟","aistuck":"کێشەم هەیە","aigame":"یارییەک هەڵبژێرە","aiverify":"Verify نادۆزمەوە","aibody":"کرێ لە شاشەی پشتڕاستکردنەوە ببینە. کام خزمەتگوزاری بەکاردەهێنیت؟","aiwhy":"چۆن دەست پێ بکەم؟","aiprev":"وەڵامی پێشوو","step":"هەنگاو","assistant":"ڕێبەری کارلێککار","pts":"١٨ خاڵی بەخێرهاتن تەنها جارێک وەردەگریت. یەکەم بردنەوەی هەر یارییەک لە ڕۆژێکدا ١٨ خاڵ بۆ تۆ و ٢ بۆ پڕۆژەکەیە. لە Snake Arena دەبێت لە ژوورێکی ڕاستەوخۆ ببەیتەوە. Ice لە ٩٠ خاڵ دەکرێتەوە. خاڵەکان بەهای نەختینەیان نییە.","points":"خاڵەکانی یاری","chaltxt":"لە Gaming لەسەر SEVEN Challenge کرتە لە Play بکە. ڕێنمایی تۆڕەکە جێبەجێ بکە. لیستی Arcade باس لە یاریی بێ سنوور و بەخۆڕایی دەکات.","gamepath":"مینی ئەپ بکەرەوە و Gaming هەڵبژێرە. لە All games یارییەک هەڵبژێرە. +18 بۆ خاڵی یارییە.","social":"لە Online players بانگهێشت، دەنگ و دیاری ببینە. VIP، Gifts، League، Live chat و Send gift لە لیستدان. پێش ناردن مەرجەکان بپشکنە.","pending":"چاوەڕوان یان لە پشکنین","pendingtxt":"پەیامی پشکنین ببینە. بڕی ڕاگیراو لە کۆی گشتی دەردەکەوێت. دووبارە مەنێرە. دوای کاتی دیاریکراو لە پشتگیری بپرسە.","rejected":"ڕەتکراوە","rejectedtxt":"هۆکارەکە بخوێنەوە، کێشەکە چارەسەر بکە و باڵانس بپشکنە. ئەگەر بڕەکە ڕاگیرا یان هۆکار ناڕوون بوو لە پشتگیری بپرسە.","sent":"نێردراو یان سەرکەوتوو","senttxt":"واژۆ لە Solana Explorer بگەڕێ. سەرکەوتن، پشتڕاستکردنەوە، وەرگر، مینت و بڕ بپشکنە. ئەگەر نییە یان سەرنەکەوت لە پشتگیری بپرسە.","fee":"سنووری ٢٤ کاتژمێر بۆ ژمارەی داواکارییە. ماوەی جێبەجێکردن و کرێ پشتڕاست نەکراوەتەوە. مەرجەکانت بپشکنە.","a2":"هەندێک ئەرک پێویستی بە وێنە و پەسەندکردن هەیە. پێش ناردنەوە کارت و دۆخ بپشکنە.","q2":"بۆچی ئەرکەکەم چاوەڕوانە؟","q3":"دەتوانم هەمان باڵانس لە ئەندرۆید بەکاربهێنم؟","sync":"تەنها ڕێگای چوونەژوورەوەی ناو ئەپی ئەندرۆید بەکاربهێنە. هاوبەشی هەژمار و باڵانس و تایبەتمەندی پشتڕاست نەکراوەتەوە. پێش هەژماری دووەم لە پشتگیری بپرسە.","vtext":"پەڕەکە وەشانی 1.0.0 پیشان دەدات، ٨ی کانوونی یەکەمی ٢٠٢٦. تێبینیی ٣٠ی تشرینی دووەم باس لە یەکەم وەشان دەکات. بۆ وەشانی نوێ APKPure ببینە.","storecard":"پەڕەی APKPure","prev":"پێشوو","next":"دواتر","game0":"یاریی پارچەی ژمارەدار. پێش دانان کۆمەڵە ڕێپێدراوەکان ببینە.","game1":"تاس بدە و پارچەکان بگوازەوە. ئاراستە بپشکنە.","game2":"تۆپی سپی لەگەڵ ئامانج ڕێک بخە. پێش لێدان یاساکان ببینە.","game3":"خاڵەکان بە کۆتایی کراوە بگونجێنە. ئەگەر نەگونجا یاساکان ببینە.","game4":"شاکەت بپارێزە و هەوڵی ماتکردن بدە. نۆرەکە بپشکنە.","game5":"یاریی ستراتیژی بە پارچەی ڕوون و تاریک. یاسای جووڵە و گرتن ببینە.","game6":"یاریی ئارکەید بە بابەتی مار. پێش دەستپێک کۆنترۆڵ و ئامانجی خول ببینە.","verifyProblem":"Verify نییە؟ لەوانەیە ئەرک یان بودجە نەماوە. پارە مەدە."},"ar":{"intro":"العب لجمع النقاط وأكمل المهام المؤهلة لمكافآت SEVEN في تطبيق تيليجرام المصغّر.","ecosystem":"اكتشف منظومة SEVEN","android":"تطبيق أندرويد","compareapps":"اختر طريقة فتح SEVEN","tgnote":"افتح البوت على آيفون أو أندرويد. استخدم حساب تيليجرام لتطبيق أدلة المهام والألعاب والتعدين هنا.","vfeatures":"يذكر المتجر جلسات التعدين ومتابعة الرصيد والمهام ودعوة الأصدقاء ونشاط الحساب وطلب السحب للمؤهلين.","support":"الدعم","showwhere":"أرني أين أضغط","hidewhere":"إخفاء الشاشة","which":"ماذا يظهر لك؟","continue":"تابع مع","trysolve":"ابحث عن حل","answered":"هل ساعدك هذا؟","privateguide":"تبقى أسئلتك على هذا الجهاز.","snakewin":"في Snake Arena يُحتسب فقط الفوز في غرفة مباشرة لنقاط الفوز الأول. راجع إن كنت قد حصلت على نقاط اليوم لهذه اللعبة. إذا غابت نقاط فوز مؤهل فأبلغ الدعم باسم اللعبة والوقت.","snakeq":"لم تصل نقاط Snake","misspts":"نقاط اللعبة لم تصل","cashq":"هل أستطيع سحب نقاط اللعب؟","cashtxt":"لا قيمة نقدية لنقاط اللعب. شاشة السحب مخصّصة لرموز SEVEN على Solana. لا توجد طريقة مؤكدة لتحويل نقاط اللعب إلى SEVEN.","wrongapp":"أستخدم آيفون","where":"أين Verify؟","whereans":"بعد الانضمام ارجع إلى البطاقة نفسها في Partner channels وابحث عن Verify ثم Claimed. إذا غاب Verify فقد تكون المهمة أو الميزانية غير متاحة. لا تدفع لتفعيله.","who":"أين أطلب المساعدة؟","pickhelp":"اختر الأقرب لسؤالك","asktopic":"اسأل عن التفاصيل…","teams":"Team Wallet","withstate":"تحقق من حالة السحب","aidone":"الخطوة الأخيرة","stepsbegin":"ابدأ الشرح","morelike":"أسئلة ذات صلة","openpoints":"قواعد النقاط","aiprice":"أين أراجع السعر؟","priceanswer":"استخدم رسم SEVEN / SOL للأسعار بالساعة من GeckoTerminal وتحقّق من الوقت والمجمع. لا أستطيع التنبؤ بالأسعار أو ضمان الأرباح.","screen":"شاشة التطبيق المصغّر","example":"شاشة توضيحية مع إخفاء التفاصيل الخاصة","old":"مثال سابق. راجع العرض الحالي في التطبيق.","versionnote":"تُظهر لافتة سابقة في تيليجرام 1.0.1 بينما تعرض صفحة APKPure هنا 1.0.0. تحقّق من الناشر والإصدار الفعلي قبل التثبيت.","aiIntro":"اسأل أو اختر موضوعاً. أستخدم أدلة SEVEN ولا أستطيع رؤية حسابك.","aicap":"خاص · على جهازك","aitry":"جرّب أن تسأل","aitask":"كيف أستلم مكافأة مهمتي الأولى؟","aipt":"كيف تعمل نقاط الألعاب؟","ailim":"ما حدود السحب؟","aifees":"ما الرسوم المطبقة؟","ailimit":"تعرض شاشة حساب موثّق في ١ يناير ٢٠٢٧ من 0.0010 إلى 5.0000 SEVEN مرة كل ٢٤ ساعة عبر Solana. لا يمكنني فحص حسابك أو الموافقة على الطلبات.","aiapp":"كيف أحصل على تطبيق أندرويد؟","aistuck":"واجهت مشكلة","aigame":"اختر لعبة","aiverify":"لا أجد Verify","aibody":"راجع الرسم على شاشة التأكيد. ما الخدمة التي تستخدمها؟","aiwhy":"كيف أبدأ؟","aiprev":"الإجابة السابقة","step":"الخطوة","assistant":"دليل تفاعلي","pts":"تحصل على ١٨ نقطة ترحيب مرة واحدة. يمنحك أول فوز في كل لعبة يومياً ١٨ نقطة ويمنح المشروع نقطتين. تتطلب Snake Arena فوزاً في غرفة مباشرة. يُفتح Ice عند ٩٠ نقطة. لا قيمة نقدية لنقاط الألعاب.","points":"نقاط الألعاب","chaltxt":"في Gaming اضغط Play على SEVEN Challenge واتبع تعليمات الشبكة الظاهرة. تعرض قائمة Arcade لعباً مجانياً بلا حدود.","gamepath":"افتح التطبيق المصغّر واختر Gaming ثم لعبة في All games. تشير علامة +18 إلى نقاط الألعاب.","social":"افتح Online players لدعوات اللعب والصوت والهدايا. تضم القائمة أيضاً VIP وGifts وLeague وLive chat وSend gift. راجع الشروط قبل الإرسال.","pending":"معلّق أو قيد المراجعة","pendingtxt":"راجع أي إشعار بمراجعة الحساب. قد يظهر المبلغ المحجوز ضمن الإجمالي. تجنب تكرار الطلب وتواصل مع الدعم إذا انقضت المهلة المعروضة.","rejected":"مرفوض","rejectedtxt":"اقرأ السبب وعالج المشكلة ثم راجع المتاح. اسأل الدعم إذا بقي المبلغ محجوزاً أو لم يتضح السبب.","sent":"مُرسل أو ناجح","senttxt":"ابحث بتوقيع المعاملة في Solana Explorer وراجع النجاح والتأكيد والوجهة وعنوان الرمز والمبلغ. إن غابت أو فشلت فاسأل الدعم قبل التكرار.","fee":"حدّ ٢٤ ساعة يضبط تكرار الطلبات. لم تتأكد مدة المعالجة أو الرسوم. راجع شروط حسابك قبل المتابعة.","a2":"تتطلب بعض المهام لقطة شاشة ومراجعة يدوية. اتبع تعليمات البطاقة وتحقّق من الحالة قبل إعادة الإرسال.","q2":"لماذا مهمتي معلّقة؟","q3":"هل أستطيع استخدام الرصيد نفسه على أندرويد؟","sync":"استخدم خيارات الدخول المعروضة في تطبيق أندرويد فقط. لم يتأكد اشتراك الحسابات والأرصدة أو تطابق الميزات. اسأل الدعم قبل إنشاء حساب ثانٍ.","vtext":"تعرض الصفحة الإصدار 1.0.0 وتاريخ التحديث ٨ ديسمبر ٢٠٢٦. تصف ملاحظات ٣٠ نوفمبر الإصدار الأول. راجع APKPure للإصدارات الأحدث.","storecard":"صفحة APKPure","prev":"السابق","next":"التالي","game0":"لعبة قطع مرقمة. راجع المجموعات المقبولة قبل ترتيب القطع.","game1":"ارمِ النرد وحرّك قطعك على اللوح. تحقّق أولاً من اتجاه اللعب.","game2":"حاذِ الكرة البيضاء مع هدفك وراجع قواعد الطاولة قبل التسديد.","game3":"طابق نقاط القطعة مع طرف مفتوح. راجع التعليمات عند غياب التطابق.","game4":"احمِ ملكك وحاول تحقيق كش مات. راجع الدور قبل التحريك.","game5":"لعبة استراتيجية بقطع فاتحة وداكنة. راجع قواعد الحركة والأسر لهذه النسخة.","game6":"لعبة أركيد بطابع الثعبان. راجع أدوات التحكم وهدف الجولة قبل البدء.","verifyProblem":"لا يظهر Verify؟ قد تكون المهمة أو ميزانيتها غير متاحة. لا تدفع لتفعيلها."}};
  // Answer only reviewed topics. Store topic keys while the dialog is open, never user messages.
  const namesOfGames=['Konkan','Backgammon','Billiards','Dominoes','Chess','Dama','Snake Arena'];
  const additions={
    overview:['ecosystem','intro','mini',['start','compareapps','games','task']],
    compareapps:['compareapps','tgnote','android',['android','start','sync']],
    market:['aiprice','priceanswer','token',['token','safety']],
    snakewin:['snakeq','snakewin','games',['gamepoints','games','support']],
    cashpoints:['cashq','cashtxt','games',['gamepoints','withdraw','safety']],
    fees:['aifees','aibody','transfer',['pay','withdraw','ads']],
    gamepoints:['points','pts','games',['snakewin','cashpoints','challenge']],
    challenge:['SEVEN Challenge','chaltxt','games',['gamepoints','games']],
    verify:['where','whereans','tasks',['task','support']],
    review:['pending','pendingtxt','withdrawals',['sent','rejected','support']],
    rejected:['rejected','rejectedtxt','withdrawals',['withdraw','support']],
    sent:['sent','senttxt','withdrawals',['withdraw','token','support']],
    sync:['q3','sync','android',['android','support']],
    taskreview:['q2','a2','tasks',['task','verify','support']],
    social:['Online players','social','games',['games','gamepoints']],
    listing:['storecard','vtext','android',['android','sync']],
    charge:['aifees','fee','withdrawals',['withdraw','review']]
  };
  namesOfGames.forEach((s,i)=>additions['game'+i]=[s,'game'+i,'games',['gamepoints','games','challenge']]);
  for(const [k,[heading,body,path,next]] of Object.entries(additions)){
    const a=articles[k]={icon:'spark',action:'guide',next};
    routes[k]=path;
    for(const code of Object.keys(ui)){
      a[code]=[labels2[code][heading]||heading,labels2[code][body]];
      if(/^game[0-6]$/.test(k))a[code][1]+='\n'+labels2[code].gamepath+(k==='game6'?'\n'+labels2[code].pts:'');
    }
  }
  for(const code of Object.keys(ui)){
    const w=labels2[code];
    ui[code].android=w.android;
    articles.compareapps[code][1]+='\n\n'+w.android+' · '+w.vfeatures+' '+w.sync;
    ui[code].intro=w.aiIntro; ui[code].mode=w.assistant;
    articles.withdraw[code][1]=w.ailimit;
    articles.android[code][1]+='\n1.0.0 · 2.0 MB · Android 8.0+';
    articles.listing[code][1]+='\n'+w.versionnote;
    articles.games[code][1]=w.gamepath;
    articles.mining[code][1]=lessons.mining[code][1];
    articles.referral[code][1]=lessons.referrals[code][1];
  }
  articles.withdraw.action='guide';
  articles.start.next=['task','compareapps','referral'];
  articles.withdraw.next=['charge','review','rejected','sent','support'];
  articles.task.next=['verify','taskreview','referral'];
  articles.games.next=['gamepoints','challenge','social','snakewin'];
  articles.android.next=['sync','listing','loading'];
  articles.mining.next=['levels','daily','task'];
  articles.token.next=['market','withdraw','safety'];
  articles.unknown.next=['task','games','pay','withdraw','support'];
  articles.pay.next=['transfer','withdraw','safety'];
  const trail=[];
  let position=0;
  const put=(tag,cls,parent)=>{const el=document.createElement(tag);el.className=cls;parent.append(el);return el};
  const action=(parent,text,run)=>{const b=put('button','coach-btn',parent);b.type='button';isolate(b,text);b.addEventListener('click',run);return b};
  const board=put('div','coach',panel.querySelector('.sc-bubble'));
  byId('action').before(board);
  const historyButton=action(byId('answer'),'',()=>{const prev=trail.pop();show(prev||'',true,false)});
  byId('back').after(historyButton);
  const hint=put('div','hint',byId('home'));
  byId('intro').after(hint);
  const suggestions=put('div','suggestions',panel.querySelector('.sc-foot'));
  byId('form').before(suggestions);
  const options={home:'withdraw',start:'task',mini:'mining',android:'android',games:'gamepoints',academy:'task',withdrawals:'withdraw',news:'safety',community:'support',business:'ads',token:'token'};
  const starters={start:'aiwhy',task:'aitask',gamepoints:'aipt',withdraw:'ailim',android:'aiapp'};
  const startKey=options[document.documentElement.dataset.page]||'task';
  function drawGuide(key){
    const w=labels2[lang];
    historyButton.hidden=!trail.length;historyButton.textContent=w.aiprev;
    suggestions.replaceChildren();input.value='';input.placeholder=key?w.asktopic:ui[lang].input;
    hint.replaceChildren();board.replaceChildren();
    if(!key){
      const best=Object.keys(starters).filter(s=>s!==startKey&&s!=='start').slice(0,2);
      const topics=document.documentElement.dataset.page==='home'?['task','gamepoints','withdraw']:[startKey,...best];
      put('small','',hint).textContent=w.aitry;
      for(const entry of topics) action(hint,w[starters[entry]]||articles[entry][lang][0],()=>show(entry,true));
      put('small','sc-private',hint).textContent=w.privateguide;
      return;
    }
    const ref=routes[key]||key;
    if(key==='games'||key==='gamepoints'){
      const games=put('div','sc-games',board);
      put('strong','',games).textContent=w.aigame;
      namesOfGames.forEach((g,i)=>action(games,g,()=>show('game'+i,true)));
    }
    if(Object.hasOwn(additions,key))visualSteps(key,0,board);
    if(!lessons[ref]||Object.hasOwn(additions,key)||key==='support'||key==='unknown')return;
    const lesson=lessons[ref][lang],course=lesson.slice(2,-1);
    if(!course.length)return;
    const guide=put('div','walk',board);
    const update=focus=>{
      guide.replaceChildren();
      const row=put('div','split',guide);
      put('small','',row).textContent=w.step+' '+(position+1)+' / '+course.length;
      const tracker=put('progress','',row);tracker.value=position+1;tracker.max=course.length;tracker.setAttribute('aria-label',w.step);
      const p=put('p','',guide);p.tabIndex=-1;isolate(p,course[position]);
      visualSteps(key,position,guide);
      const nav=put('div','',guide);
      if(position)action(nav,w.prev,()=>{position--;update(true)});
      if(position<course.length-1)action(nav,w.next,()=>{position++;update(true)});
      const fix=put('details','',guide);put('summary','',fix).textContent=w.aistuck+' +';isolate(put('p','',fix),lesson.at(-1));
      if(focus)p.focus();
    };
    update(false);
  }
  function refine(raw){
    const q=raw.toLowerCase().normalize('NFKC').trim();
    const basic=classify(raw);
    if(basic==='safety'||/private|رمز الدخول|وشەی نهێنی|پەیڤا نهێنی|private key|recovery phrase|password/.test(q))return 'safety';
    if(/prediction|guarantee|profit|پێشبین|توقع|ربح/.test(q))return 'unknown';
    if(/human support|contact support|talk to (a )?(person|human)|customer service|help desk|پشتیوانی|پشتەڤانی|الدعم/.test(q))return 'support';
    const aboutWithdrawal=basic==='withdraw'||(['withdraw','review','sent','charge','rejected'].includes(current)&&!/(task|pay|advert|ئەرک|مهم)/.test(q));
    if(/rejected|رفض|مرفوض|ڕەت/.test(q)&&aboutWithdrawal)return 'rejected';
    if(/signature|successful|transaction id|sent|توقيع|توقیع|واژۆ/.test(q)&&aboutWithdrawal)return 'sent';
    if(/pending|under review|معلق|معلّق|قيد المراجعة|چاوەڕ|پشکنین/.test(q)){
      if(aboutWithdrawal)return 'review';
      if(basic==='task'||current==='task'||current==='verify')return 'taskreview';
    }
    if(aboutWithdrawal&&/how long|processing time|duration|when will|how many days|كم يستغرق|ماوە|چەند دەم/.test(q))return 'charge';
    if(/fee|cost|رسوم|کرێ/.test(q)){
      if(aboutWithdrawal)return 'charge';
      if(['pay','transfer','ads','levels','wheel'].includes(basic))return basic;
      if(['pay','transfer','ads'].includes(current))return current;
      return 'fees';
    }
    if(aboutWithdrawal&&/minimum|maximum|how much|limit|time|wait|کەمترین|سنوور|حدود|الحد/.test(q))return 'withdraw';
    if(/sync|same account|same balance|مزامن|نفس الرصيد|هەمان بالانس|هەمان هەژمار/.test(q))return 'sync';
    if(/apk|android|اندرويد|أندرويد|ئەندرۆید/.test(q)&&/version|size|mb\b|اصدار|إصدار|حجم|وەشان|قەبارە/.test(q))return 'listing';
    if(/verify|claimed/.test(q)&&/find|missing|no|where|cannot|can't|نابین|نییە|أجد|يظهر/.test(q))return 'verify';
    if(/challenge|puzzle|لغز|مەتەل|مەتەڵ/.test(q))return 'challenge';
    if(/game points|points?|\bice\b|نقاط|خالێن|خاڵ/.test(q))return 'gamepoints';
    if(/online players|live chat|league|gifts|هدايا|هەدیە/.test(q))return 'social';
    const game=namesOfGames.findIndex(n=>q.includes(n.split(' ')[0].toLowerCase()));
    if(game!==-1)return 'game'+game;
    if(/^(back|previous|go back|پاشڤە|پێشوو|السابق|رجوع)$/.test(q)&&trail.length){
      historyButton.click();input.value='';return '';
    }
    if(/^(next|دواتر|دویڤدا|التالي)$/.test(q)&&current){
      const step=board.querySelector('.walk .coach-btn:last-child');
      if(step&&step.textContent===labels2[lang].next){step.click();input.value='';return ''}
    }
    if(/^(previous step|back one step|الخطوة السابقة|هەنگاوی پێشوو|پێنگاڤا بەری نوک)$/.test(q)&&position>0){
      const prev=board.querySelector('.walk .coach-btn');
      if(prev){prev.click();input.value='';return ''}
    }
    if(basic!=='unknown')return basic;
    if(['task','verify','taskreview'].includes(current)&&/stuck|can't find|missing|no button/.test(q))return 'verify';
    if(['android','listing','sync'].includes(current)&&/version|size|وەشان|حجم/.test(q))return 'listing';
    if(/security|protect|safe|پاراستن|الأمان/.test(q))return 'safety';
    if(/withdrawl|withdra|widraw|withraw|widthdraw|width.draw|سحب|ڤه‌کێشان/.test(q))return 'withdraw';
    if(/minin|minning|miner/.test(q))return 'mining';
    if(/referal|reffer/.test(q))return 'referral';
    if(/سلام|مرحبا|سلاڤ|سڵاو|^hi$|hello/.test(q))return 'start';
    return 'unknown';
  }
  input.addEventListener('input',()=>{
    suggestions.replaceChildren();
    const q=input.value.trim().toLowerCase();
    if(q.length<2||classify(q)==='safety')return;
    const choices=[...new Set([diagnose(q,classify(q)),...choicesFor(q,true)])].filter(k=>k!=='unknown').slice(0,3);
    for(const k of choices)action(suggestions,articles[k][lang][0],()=>show(k,true));
  });
   // Compact synonym and title index. Never use typed text in URLs, UI or persistence.
  const spellings={
    withdraw:['withdraw','withdrawal','cashout','withdrawals','سحب','ڤەکێشان','ڕاکێشان'],
    mining:['mining','mine','mining session','ماینینگ','تعدين'],
    referral:['referral','referrals','invitation','invite','دعوة','بانگهێشت','ڤەخواندن'],
    ads:['advertising','advertisement','campaign','advertise','ڕیکلام','اعلان'],
    staking:['staking','stake','ستەیکینگ','تحصيص'],
    android:['android','apkpure','ئەندرۆید','اندرويد'],
    games:['gaming','games','arcade','یاری','العاب'],
    task:['tasks','ambassadors','partners','ئەرک','مهام'],
    gamepoints:['points','خاڵ','خال','نقاط'],transfer:['transfer','transfering','تحويل'],
    security:['security','الأمان','پاراستن']
  };
  function normalized(s){
    return s.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0640]/gu,'')
      .replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[أإآ]/g,'ا')
      .replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  }
  function near(a,b){
    if(a===b)return true;
    if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
    if(b.length>a.length)return near(b,a);
    let i=0;while(a[i]===b[i]&&i<b.length)i++;
    if(a.length!==b.length)return a.slice(i+1)===b.slice(i);
    if(a.slice(i+1)===b.slice(i+1))return true;
    return a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
  }
  const topicIndex=[];
  for(const [k,a] of Object.entries(articles)){
    if(['unknown','referrals','withdrawals','tasks','security'].includes(k))continue;
    const terms=Object.keys(ui).map(code=>a[code][0]).concat(spellings[k]||[]);
    topicIndex.push([k,[...new Set(terms.flatMap(x=>normalized(x).split(' ')).filter(x=>x.length>=3&&!/^(the|how|and|for|this|can|app|seven|about|your|are|what|where|من|على|في)$/.test(x)))]]);
  }
  function choicesFor(raw,partial){
    const bits=normalized(raw).split(' ').filter(x=>x.length>=3).slice(0,15);
    if(!bits.length)return [];
    return topicIndex.map(([k,words])=>{
      const score=bits.reduce((sum,b)=>sum+Math.max(0,...words.map(w=>w===b?10:near(b,w)?7:partial&&w.startsWith(b)?3:0)),0);
      return {k,score};
    }).filter(hit=>hit.score>0).sort((a,b)=>b.score-a.score).map(hit=>hit.k);
  }
  function visualSteps(key,step,place){
    const screens={
      task:[['tasks','ambassadors','Ambassadors'],['partners','partners','Partners']],
      start:[null,['mine','tasks','Tasks']],
      verify:[['partners','partners','Partners']],
      ads:[['partners','advertise','Advertise'],['partners','partners','Partners']],
      mining:[['mine','mine','Mine']],pay:[['mine','pay','SEVEN Pay']],team:[['mine','team','Team']],
      referral:[['mine','invite','Invite']],wheel:[['tasks','spin','Daily spin']],
      games:[['games','library','Gaming']],gamepoints:[['games','library','All games']],
      withdraw:[null,null,null,['withdraw','amount','Amount to Withdraw']],
      android:[['listing','library','APKPure']],listing:[['listing','library','APKPure']],
      challenge:[['arcade','challenge-spot','Play']]
    };
    const pict=screens[key]?.[step];if(!pict)return;
    const [screen,spot,caption]=pict,w=labels2[lang];
    const details=put('details','sc-visual',place);
    const label=put('summary','',details);
    label.textContent=w.showwhere+' · '+caption;
    if(spot==='library')label.textContent=w.screen+' · '+caption;
    let drawn=false;
    details.addEventListener('toggle',()=>{
      if(!details.open)return;
      if(!drawn){
        const frame=put('div','frame',details);frame.dir='ltr';
        const image=put('img','',frame);image.alt=w.example+' · '+caption;
        image.src='/assets/'+(screen==='arcade'?'arcade':'screen-'+screen)+'.webp';
        if(spot!=='library')put('span','spot '+spot,frame).setAttribute('aria-hidden','true');
        put('small','',details).textContent=screen==='mine'?w.old:w.example;
        drawn=true;
      }
      details.scrollIntoView({block:'nearest'});
    });
  }
  function diagnose(question,baseline){
    const q=normalized(question);
    if(baseline==='safety'||/credentials?|pin code|login code|کلید|مفتاح|كود الدخول|secret|passcode|mnemonic|seed phrase|كلمة السر|کلمة السر/.test(q))return 'safety';
    if(/price prediction|predict|profit|guarantee|توقع|ربح|پێشبینی/.test(q))return 'unknown';
    if(/what is seven(?: network)?$|what s seven$|about seven$|explain seven$|what can i do (here|in seven)|^seven( network)?$|^ما (هی|هو) (seven|سیفن)|seven چیی?ە|seven چی یە/.test(q))return 'overview';
    if(/iphone|ios|ایفون|ئایفۆن/.test(q)&&!/android|اندروید|ئەندرۆید/.test(q))return 'start';
    if(/(telegram|mini app|تیلیجرام|تلیگرام|تێلێگرام|تێلیگرام)/.test(q)&&/(android|apk|اندروید|ئەندرۆید)/.test(q)&&!/balance|sync|رصید|باڵانس|بالانس/.test(q))return 'compareapps';
    if(/which app|difference between app|compare app|ما الفرق بین التطبیقین|جیاوازی.*ئەپ/.test(q))return 'compareapps';
    if(/how (do|can) i (get|earn) seven|earn rewards|earn tokens|first reward|اول مکافاة/.test(q))return 'task';
    if(/how much (is|does) (a |one |1 )?seven|^price$|price today|current price|how much is the token/.test(q))return 'market';
    const game=/snake|game|point|یاری|خاڵ|خالێن|نقاط|لعب/.test(q);
    if((game||(['games','gamepoints','game6','challenge'].includes(current)&&/them|these|those|convert|cash value|redeem/.test(q)))&&/withdraw|cash out|cash value|convert|redeem|سحب|تحویل|ڤەکێشان|ڕاکێشان/.test(q)&&!/withdrawal (status|limit|fee)/.test(q))return 'cashpoints';
    if(/snake|مار|ثعبان/.test(q)&&/why|lost|no points|didn|did not|missing|نەهاتن|نەگەیشت|لم تصل/.test(q))return 'snakewin';
    if(/snake/.test(q))return 'game6';
    if(/challenge|puzzle|مەتەل|مەتەڵ|لغز/.test(q))return 'challenge';
    if(/verify|التحقق من المهمة|تا[یئ]ید/.test(q)&&!/account|verified account|حساب/.test(q))return 'verify';
    if(/points?|نقاط|خاڵ|خالێن/.test(q))return 'gamepoints';
    if(/(token price|price chart|price of seven|seven price|market chart|geckoterminal|raydium|سعر العملة|سعر الرمز|بهایێ تۆکن|نرخی تۆکن)/.test(q))return 'market';
    if(/android|اندروید|ئەندرۆید/.test(q)&&/balance|باڵانس|بالانس|رصید|sync/.test(q))return 'sync';
    if(/blank|white screen|black screen|can t open|doesn t open|won t open|not loading|لا یفتح|ڤالایە/.test(q))return 'loading';
    if(/wallet address|receiv.*address|destination|address for withdraw/.test(q))return 'withdraw';
    if(/lost balance|wrong account|under review|account blocked|missing balance|حسابی|رصیدی/.test(q)&&!/(withdraw|سحب)/.test(q))return 'account';
    if(baseline==='unknown'&&q.split(' ').some(s=>near(s,'mining')))return 'mining';
    if(baseline==='unknown'&&!/price|worth|cost|قیمت|سعر|نرخ/.test(q)){
      const matches=choicesFor(q,false);
      if(matches.length===1)return matches[0];
    }
    return baseline;
  }

  function item(id) {
    const b = document.createElement('button');
    const label = document.createElement('span');
    const topic = articles[id];
    b.type='button';
    b.className='sc-choice';
    b.dataset.topic=id;
    isolate(label,topic ? topic[lang][0] : ui[lang].extra);
    b.append(icon(topic ? topic.icon : 'chat'),label,icon('arrow'));
    b.addEventListener('click',()=>{
      if (id==='more') {
        expanded=true;
        show('',true);
      } else show(id,true);
    });
    return b;
  }
  function show(which,focus,remember=true) {
    if(which!==current){
      if(remember&&current&&which){trail.push(current);if(trail.length>10)trail.shift()}
      if(!which)trail.length=0;
      position=0;
    }
    drawGuide(which);
    current=which;
    const loc=ui[lang];
    const a=articles[current];
    const heading=byId(a?'heading':'hi');
    byId('home').hidden=!!a;
    byId('answer').hidden=!a;
    if(a) {
      isolate(heading,a[lang][0]);
      isolate(byId('text'),a[lang][1]);
      const link = byId('action');
      const root=roots[lang],ref=routes[which]||which;
      const lesson=which==='compareapps'?root+'android/':which==='market'?root+'token/#chart':ref==='games'?root+'games/':ref==='token'?root+'token/':ref==='withdrawals'?root+'withdrawals/':root+'academy/#'+ref;
      const dest={app:'https://t.me/sevnnetwork_miner_bot',android:root+'android/',guide:lesson,faq:root+'academy/#help',safety:root+'community/#safety',directory:root+'community/',token:root+'token/'};
      link.href=dest[a.action];
      let more=byId('tutorial');
      if(!more){more=document.createElement('a');more.id='sc-tutorial';more.className='inline';link.after(more)}
      more.textContent=labels[lang];more.href=lesson;more.hidden=link.href===more.href;
      more.onclick=()=>panel.close();
      if (link.protocol==='https:' && dest[a.action].startsWith('https:')) link.rel='noreferrer';
      else link.removeAttribute('rel');
      isolate(link.querySelector('span'),loc[a.action]);
      const related=panel.querySelector('.sc-related');
      const group=document.createElement('strong');group.className='sc-follow-title';
      group.textContent=which==='withdraw'?labels2[lang].which:which==='unknown'?labels2[lang].pickhelp:labels2[lang].morelike;
      related.replaceChildren(group,...a.next.map(item));
    } else {
      heading.textContent=loc.title;
      byId('intro').textContent=loc.intro;
      const keys=expanded ? [...common,...other] : [...common,'more'];
      panel.querySelector('.sc-topics').replaceChildren(...keys.map(item));
    }
    if (focus) {
      input.blur();
      if (expanded && !a) panel.querySelector('[data-topic="mining"]').focus();
      else heading.focus({preventScroll:true});
    }
    if(!expanded || a) scroll.scrollTop=0;
    else if (focus) scroll.scrollTop=panel.querySelector('[data-topic="mining"]').offsetTop-scroll.offsetTop-10;
  }
  function localize() {
    const t=ui[lang];
    panel.lang=t.tag;
    panel.dir=lang==='en'?'ltr':'rtl';
    chooser.value=lang;
    chooser.setAttribute('aria-label',t.lang);
    panel.querySelector('#seven-mode').textContent=t.mode;
    byId('close').setAttribute('aria-label',t.close);
    byId('back').querySelector('span').textContent=t.back;
    byId('support').querySelector('span').textContent=t.help;
    byId('warning').textContent=t.warning;
    input.placeholder=t.input;
    input.setAttribute('aria-label',t.input);
    byId('send').setAttribute('aria-label',t.send);
    show(current,false);
  }
  function classify(raw) {
    const q=raw.normalize('NFKC').toLowerCase().replace(/[\u064b-\u065f\u0640]/gu,'')
      .replace(/[ك]/g,'ک').replace(/ي/g,'ی').replace(/[أإآ]/g,'ا').trim();
    if (/password|recovery|scam|seed|fraud|phrase|login code|safety|private key|fake|secret|otp|https?:|t\.me|@|[0-9]{5}|[a-z\d]{28}|کلمة المرور|عبارة الاسترداد|رمز الدخول|مفتاح|نهێنی|ئاسایش|کۆد|فێل|احتیال/.test(q)) return 'safety';
        if (/withdraw|cash out|ڤەکێشان|سحب|سحب|ڤەکێشان|ڕاکێشان/.test(q)) return 'withdraw';
    if (/game|gaming|snake|konkan|dama\b|chess|domino|backgammon|billiards|arcade|points|challenge|یاری|خالێن|خاڵ|لعب|العاب|نقاط/.test(q)) return 'games';
    if (/daily spin|lucky wheel|spin|wheel|عجلة|چەرخ/.test(q)) return 'wheel';
    if (/daily|یۆمی|یومی|ڕۆژانە/.test(q)) return 'daily';
    if (/team wallet|محفظة الفریق|جزدان.*تیم/.test(q)) return 'team';
    if (/se[v7]en pay|\bpay\b|payment|دفع|پارەدان/.test(q)) return 'pay';
    if (/transfer|send seven|تحویل|ڤەگوهاستن|گواستنەوە/.test(q)) return 'transfer';
    if (/stak|تحصیص|ستەیک/.test(q)) return 'staking';
    if (/advert|\bads?\b|promot|campaign|اعلان|ڕیکلام/.test(q)) return 'ads';
    if (/level|upgrade|مستوی|ئاست/.test(q)) return 'levels';
    if (/profile|settings|اعداد|الملف|پرۆفایل|ڕێکخستن/.test(q)) return 'profile';

    if (/support|human|agent|person|helpdesk|manager|complaint|پشتەڤانی|پشتیوانی|دعم|موظف|شخص/.test(q)) return 'support';
    if (/withdraw|cash out|ڤەکێشان|سحب|missing funds|سحب|ڕاکێشان|راکیشان|وەرگرتنەوە/.test(q)) return 'withdraw';
    if (/pending|banned|paid|payment|my account|balance|lost|locked|blocked|dispute|حساب|رصید|معلق|دفعت|باڵانس|هەژمار|پارە/.test(q)) return 'support';
    if (/not working|won.t|can.t open|cannot open|doesn.t open|blank|load(ing)?\b|not open|error|broken|unavailable|لا یفتح|لا یعمل|خطا|ڤەنابیت|ناکرێتەوە/.test(q) && !/download/.test(q)) return 'loading';
    if (/price|return|profit|guarantee|prediction|invest|سعر|ربح|نرخ|قازانج/.test(q)) return 'unknown';
    if (/referr|invite|invitation|friends|دعوة|احالة|اصدقاء|بانگهێشت|هاوڕێ|ڤەخواندن|هەڤال/.test(q)) return 'referral';
    if (/task|verify|mission|ambassador|مهم[ةا]|مهام|ئەرک/.test(q)) return 'task';
    if (/iphone|\bios\b|ipad|ایفون|ئایفۆن/.test(q)) return 'start';
    if (/android|apk|download|install|play store|تنزیل|تحمیل|اندروید|ئەندرۆید|دابەزین|داگرتن/.test(q)) return 'android';
    if (/mining|\bmine\b|level|upgrade|تعدین|مستوی|ترقیة|ماینینگ|ئاست/.test(q)) return 'mining';
    if (/\bmint\b|contract|token address|solana address|عنوان الرمز|عنوان العقد|تۆکن/.test(q)) return 'token';
    if (/telegram|start|begin|open seven|mini app|new here|new user|sign up|ابدا|البدء|تیلیجرام|تلیجرام|تلیگرام|تلغرام|تلیغرام|د[ەه]ست ?پ|تێلێگرام|تێلیگرام/.test(q)) return 'start';
    return 'unknown';
  }
  function reset() {
    input.value='';
    expanded=false;
    show('',false);
  }
  chooser.addEventListener('change',()=>{
    if (!Object.hasOwn(ui,chooser.value)) return;
    lang=chooser.value;
    localize();
  });
  byId('form').addEventListener('submit',event=>{
    event.preventDefault();
    if (!input.value.trim()) {input.focus();return;}
    const resolved=refine(input.value);if(!resolved)return;const key=diagnose(input.value,resolved);
    input.value='';
    show(key,true);
  });
  byId('support').addEventListener('click',()=>show('support',true));
  byId('back').addEventListener('click',()=>{expanded=false;show('',true);});
  byId('close').addEventListener('click',()=>panel.close());
  byId('action').addEventListener('click',()=>panel.close());
  panel.addEventListener('click',e=>{if(e.target===panel)panel.close();});
  panel.addEventListener('close',()=>{reset();launch.setAttribute('aria-expanded','false');});
  // Keep the composer in view on mobile when the virtual keyboard opens.
  function sizePanel(){
    if (!panel.open || !window.visualViewport) return;
    const viewport=window.visualViewport;
    if (viewport.scale===1 && viewport.height<innerHeight-100) {
      panel.style.height=Math.min(720,viewport.height)+'px';
      panel.style.top=viewport.offsetTop+'px';
      panel.style.bottom='auto';
    } else {
      panel.style.removeProperty('height');
      panel.style.removeProperty('top');
      panel.style.removeProperty('bottom');
    }
  }
  window.visualViewport?.addEventListener('resize',sizePanel);
  window.visualViewport?.addEventListener('scroll',sizePanel);
  launch.addEventListener('click',()=>{
    if(panel.open) return;
    panel.showModal();
    launch.setAttribute('aria-expanded','true');
    sizePanel();
    scroll.scrollTop=0;
  });
  localize();
  panel.hidden=false;
  launch.setAttribute('aria-expanded','false');
  document.getElementById('ai-fallback').hidden=true;
  launch.hidden=false;
})();
