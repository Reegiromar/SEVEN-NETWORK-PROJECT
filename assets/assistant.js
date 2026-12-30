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
  const publicRoot = document.querySelector('#community') ? '' : '../';
  const dest = {
    app:'https://t.me/sevnnetwork_miner_bot', android:'https://apkpure.com/p/network.sevennetwork.app',
    guide:'#guide', faq:'#help', safety:'#safety', directory:publicRoot+'#community', token:publicRoot+'#token'
  };
  const common = ['start','android','task','withdraw'];
  const other = ['mining','referral','token','loading','safety','support'];
  let lang = 'en';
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
  function show(which,focus) {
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
      link.href=dest[a.action];
      if (link.protocol==='https:' && dest[a.action].startsWith('https:')) link.rel='noreferrer';
      else link.removeAttribute('rel');
      isolate(link.querySelector('span'),loc[a.action]);
      panel.querySelector('.sc-related').replaceChildren(...a.next.map(item));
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
    if (/support|human|agent|person|helpdesk|manager|complaint|پشتەڤانی|پشتیوانی|دعم|موظف|شخص/.test(q)) return 'support';
    if (/withdraw|cash out|missing funds|سحب|ڕاکێشان|راکیشان|وەرگرتنەوە/.test(q)) return 'withdraw';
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
    const key=classify(input.value);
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
