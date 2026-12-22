(() => {
  'use strict';

  const BOOKS = [
    {id:'sirat',title:'الصراط المستقيم',sub:'رؤية استراتيجية',cat:'quran',catLabel:'رؤية استراتيجية ببوصلة قرآنية',pages:47,size:'٠٫٩ ميغابايت',badge:'عمل مميز',desc:'تخطيط استراتيجي شخصي في سبعة فصول على بوصلة القرآن، بنحو ٢٤٦ آية موثقة بمراجعها وفهرس ختامي للآيات.'},
    {id:'maqam',title:'الرحمن: المقال والمقام',sub:'',cat:'quran',catLabel:'تأملات قرآنية',pages:39,size:'٠٫٧ ميغابايت',badge:'النسخة المدمجة',desc:'ثمانية عشر فصلًا حول سور القرآن واسم «الرحمن»، مع خاتمة وملحق يجمع ٤٧ آية ورد فيها الاسم الكريم بمراجعها. النسخة المدمجة.'},
    {id:'maqal',title:'الرحمن.. المقال...',sub:'',cat:'quran',catLabel:'ابتهالات وتأملات',pages:27,size:'٠٫٧ ميغابايت',badge:'ابتهالات',desc:'ابتهالات افتتاحية وأربعة عشر قسمًا في القلب والنفس والإنسان والتقوى، مع آيات «الرحمن» في ٤٧ موضعًا موثقة بمراجعها.'},
    {id:'nabi',title:'النبي محمد ﷺ: الوصف والصف',sub:'',cat:'quran',catLabel:'عشر حلقات تأملية',pages:26,size:'١٫٢ ميغابايت',badge:'مع مقطع صوتي',desc:'التعرّف إلى النبي ﷺ من خلال أوصاف القرآن له في عشر حلقات، ببطاقات آيات مميزة بمراجعها وأسئلة للقارئ.'},
    {id:'novel',title:'التبادل والتبدل',sub:'رواية',cat:'novel',catLabel:'رواية',pages:42,size:'٠٫٦ ميغابايت',badge:'رواية',desc:'رواية في ستة فصول، من «ليلة الديمة» إلى «الرحمن»، غلافها طير ذهبي متشكّل من نبض القلب.'},
    {id:'ghareeb',title:'كلمات شاب غريب',sub:'خواطر من ماليزيا في الحياة والصداقة والطموح',cat:'khawater',catLabel:'من سلسلة عسليات',pages:31,size:'٤٫٠ ميغابايت',badge:'١٤٧ خاطرة',desc:'١٤٧ خاطرة في تسعة أبواب: الرحمة والتسامح، التوازن، الأفق، الأمل، الصداقة، العمل والطموح… كتبها شاب في غربته للدراسة في ماليزيا.'},
    {id:'maryam',title:'حبيبتي مريم',sub:'نصوص وجدانية',cat:'khawater',catLabel:'نصوص وجدانية',pages:34,size:'٠٫٩ ميغابايت',badge:'نصوص وجدانية',desc:'نصوص وجدانية كتبها شاب، بمقدمة مؤرخة في 17/11/2012 وثلاثة عشر قسمًا، تحضر فيها مريم رمزًا للنور في عمق الذات، وتُختم المقدمة بنداء: «حبوا تصحوا».'}
  ];

  const QUOTES = [
    {t:'«الابتسامة كتيبة تنتصر على جيوش من العبوس»',s:'من «كلمات شاب غريب»'},
    {t:'«أحتفظ بكِ في قلبي نجمةً لا تنطفئ»',s:'من «حبيبتي مريم»'},
    {t:'«إنها كلمات شاب، وليست كلمات كهل حكيم؛ تجربة غصن طري، وليست تجارب غصن قد خبر العواصف والرياح»',s:'من مقدمة «كلمات شاب غريب»'},
    {t:'«لا تخجلوا من تجاربكم العاطفية، إنها علامة حياة… حبوا تصحوا»',s:'من مقدمة «حبيبتي مريم»'}
  ];

  /* اقتباس اليوم: ٣٥ اقتباسًا حرفيًا، خمسة من كل كتاب بالتناوب */
  const DAILY_QUOTES = [
    {t:'«إن الوقوف بهذه المنطقة هو الخطر الأكبر، فإما أن تؤمن وإما أن تكفر. اصرخ في نفسك: لا تكوننّ من الممترين، احسم أمورك وإياك أن تبقى في مناطق غير واضحة.»',book:'الصراط المستقيم'},
    {t:'«لست نبيًّا ولا رسولًا، ولست عالمًا ولا فقيهًا. أنا فقط إنسان أحبّ ربه، فسعى ليعرفه، فكتب ما رآه على قلبه. فإن أصبت فمن الله، وإن أخطأت فمن نفسي والشيطان.»',book:'الرحمن: المقال والمقام'},
    {t:'«لا زلت أتعرّف عليك يا رحمن، أتشبّث بتلابيب وصفك كطفلٍ مع كل خطوة يخطوها تبهره وتأسره نظرة أمّه فيزداد إصرارًا ومحاولة»',book:'الرحمن.. المقال...'},
    {t:'«فإننا لا نجد أمامنا مجرد وصف عابر، وإنما نجد قلبًا يحمل همّ الإنسان.»',book:'النبي محمد ﷺ: الوصف والصف'},
    {t:'«الرحمن ليس اسمًا، بل فعل. من رحم يرحم. ومن وصف فقد وصل»',book:'التبادل والتبدل'},
    {t:'«الابتسامة كتيبةٌ تنتصر على جيوش من العبوس والحقد والضغينة.»',book:'كلمات شاب غريب'},
    {t:'«مريم الرمز الخالد لمشاعر النور في عمق الذات البشرية، اتّقادٌ للفطرة ومواجهة المستقبل بكثير من ابتسامات وخليط أمل مع صمود…»',book:'حبيبتي مريم'},
    {t:'«العلم ضروري لخطورة عكسه المتمثل بالجهل والهوى والضلال، وأول علم يحتاجه الإنسان هو العلم المتعلق بالله، وهذا هو أول لبنة يتشكل منها الصراط المستقيم.»',book:'الصراط المستقيم'},
    {t:'«الآيات تحتاج إلى رؤية، والرؤية منبعها الحبّ، وكلاهما منوط بالتسبيح والحمد، ويورث ذلك السجود.»',book:'الرحمن: المقال والمقام'},
    {t:'«إنها رحلة عروج، ارتقاء ورقيّ، أتخيّل أن الأشياء الأكثر جمالًا وإبداعًا وحسنًا وعظمة واستثنائية التي خلقها الله تتواجد وتكتمل بتواجد واكتمال الرحمن»',book:'الرحمن.. المقال...'},
    {t:'«فتتسع الدائرة حتى لا تعود الرحمة وصفًا لجماعة بعينها، بل تصبح الرحمة إطارًا لفهم الرسالة نفسها.»',book:'النبي محمد ﷺ: الوصف والصف'},
    {t:'«عندما تصل إلى الرحمن، ستجد أنك كنت دائمًا هناك»',book:'التبادل والتبدل'},
    {t:'«الحلم نقطة مضيئة تضيء شوارع الأمل واليأس.»',book:'كلمات شاب غريب'},
    {t:'«لذا، قررتُ أن أحتفظ بكِ في قلبي نجمةً لا تنطفئ وسرًا لا يصلُ إليه أي أحد، سأجعلكِ كل شيء هناك، أعدُك بذلك…»',book:'حبيبتي مريم'},
    {t:'«كي تستقيم داوم على الوصف، اشغل لسانك وجنانك وتفكيرك بوصف الله، وكبّره في مخيلتك تكبيرًا، وقدّر نعمه وآلاءه وآمن بها من غير تكذيب أو إهمال.»',book:'الصراط المستقيم'},
    {t:'«إن مريم سورة الحبّ، ولا حبّ إلا بالرحمن الذي خلق بالحبّ وعلّم بالحبّ ووهب بالحبّ وأعطى بالحبّ، وهو الذي خلق الحبّ ولا أحد سواه.»',book:'الرحمن: المقال والمقام'},
    {t:'«أسافر في أفياء الرحمن وأنا الأشعث الأغبر، ليس ثمة من استحقاق غير رغبة بالتعرّف عليك، وليس هناك من أمل إلا بك»',book:'الرحمن.. المقال...'},
    {t:'«فالرحمة تبدو متصلة بالعلم؛ لأن الرحمة لا تكتفي بأن تحب للإنسان الخير، بل تريد أن تهديه إليه.»',book:'النبي محمد ﷺ: الوصف والصف'},
    {t:'«لا أحد يفهم كل شيء. حتى الفقيه غنم لم يفهم كل شيء. لكنه رأى. والرؤية هي البداية.»',book:'التبادل والتبدل'},
    {t:'«رُبَّ صديقٍ تفهمه ويفهمك خير من جيش من أشباه الأصدقاء.»',book:'كلمات شاب غريب'},
    {t:'«الكتمان لغة الكبرياء، والحب أمنية صادقة ترتسم كالشفق في ثغر السماء…»',book:'حبيبتي مريم'},
    {t:'«الصراط المستقيم: أن ترى فلا تكون أعمى، وأن تمشي سويًّا على صراط مستقيم…»',book:'الصراط المستقيم'},
    {t:'«إنه الرحمن الذي يخلق ويدهش؛ استثناء يعرّفنا بالرحمن الذي إذا أراد شيئًا فإنما يقول له كن فيكون، لا تحكمه قوانين، ولا تقيّده أفهام البشر.»',book:'الرحمن: المقال والمقام'},
    {t:'«التقوى علم ترى فيه الرحمن في إطار الإنسان وأوامر الله له، كما رأيته في الكون وفي الكتاب.»',book:'الرحمن.. المقال...'},
    {t:'«وهكذا قد لا يكون التعرّف إلى النبي ﷺ غاية معرفية فقط، بل يمكن أن يصبح طريقًا لإعادة بناء الإنسان.»',book:'النبي محمد ﷺ: الوصف والصف'},
    {t:'«لأنه يتحرّك. يبسط ويقبض. ينبض. والحياة هي الحركة. والرحمن هو ما يحرّك»',book:'التبادل والتبدل'},
    {t:'«إن أبشع أنواع القتل أن تقتل برعم أمل، بذرة تفاؤل، شعاع ضوء لمحاولة قادمة، جنين موهبة ومهارة تحاول أن تصير كائناً كاملاً.»',book:'كلمات شاب غريب'},
    {t:'«كوني كالشمس إذا أشرقت لا تستثني أحدًا، كالغيث إذا هطل لا يحابي الأشياء، كالنسمات ترسم ألوان البهجة على كل الوجوه…»',book:'حبيبتي مريم'},
    {t:'«إن الآخرة هي خير وأبقى، إذ لا خلود للإنسان في هذه الحياة مع وجود الموت، ولا ديمومة مع وجود المرض والكبر وتقلب الأحوال، ولا شيء يبقى كما هو مع حتمية الفناء والزوال.»',book:'الصراط المستقيم'},
    {t:'«يضيء الرحمن في أنحاء سورة الرعد ليصعق بالحبّ والوحي كل عقل متواضع فيسجد، ويضيء جنبات كل قلب واعٍ فينير.»',book:'الرحمن: المقال والمقام'},
    {t:'«فلا تكون خاتمتك: لعلّي أعمل صالحًا فيما تركت، يوم لا تنفع لعلّ..»',book:'الرحمن.. المقال...'},
    {t:'«ربما تكون هذه هي المسافة التي يحاول هذا الكتاب أن يقطعها: من أن نعرف النبي ﷺ كما وصفه الله، إلى أن نرى كيف يمكن لهذا الوصف أن يغيّرنا.»',book:'النبي محمد ﷺ: الوصف والصف'},
    {t:'«الوجه هو الوصف. الوجه هو ما نراه. والرحمن هو الوجه الذي يبقى. والرحمن هو الوصف الذي لا يفنى.»',book:'التبادل والتبدل'},
    {t:'«لن يكون أفقاً إذا لم تتكامل الأرض والسماء، ولن تكون حياة إذا لم يكن هناك أفق، ولا إنسان بلا حياة، رفعت الأقلام وجفت الصحف.»',book:'كلمات شاب غريب'},
    {t:'«الحب ليس معركة فيها فوزٌ وخسارة، الحب ليس عنادًا فيه مكابرة وإذعان… الحب لحظاتُ صدق والصدق هو مطابقة القول والعمل والشعور…»',book:'حبيبتي مريم'}
  ];

  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const arabicNum = n => Number(n).toLocaleString('ar-EG');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grid = $('#grid');
  const search = $('#q');
  const clearSearch = $('#clearSearch');
  const sort = $('#sort');
  const empty = $('#empty');
  const count = $('#count');
  const toast = $('#toast');
  let activeCat = 'all';
  let toastTimer;
  let favorites = new Set();
  try { favorites = new Set(JSON.parse(localStorage.getItem('alasali-favorites') || '[]')); } catch (_) {}

  const icons = {
    eye:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>',
    download:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16"/></svg>',
    heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9.3 5.1c-1.8 4.4-9.3 9-9.3 9Z"/></svg>',
    share:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.4 10.8 6.7-4M8.4 13.2l6.7 4"/></svg>'
  };

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3300);
  }

  function saveFavorites() {
    try { localStorage.setItem('alasali-favorites', JSON.stringify([...favorites])); } catch (_) {}
    $('#favCount').textContent = arabicNum(favorites.size);
  }

  function sortedBooks() {
    const books = [...BOOKS];
    if (sort.value === 'pages-asc') books.sort((a,b) => a.pages - b.pages);
    if (sort.value === 'pages-desc') books.sort((a,b) => b.pages - a.pages);
    if (sort.value === 'title') books.sort((a,b) => a.title.localeCompare(b.title, 'ar'));
    return books;
  }

  function renderBooks() {
    const term = search.value.trim().toLowerCase();
    const visible = sortedBooks().filter(book => {
      const categoryOk = activeCat === 'all' || (activeCat === 'favorites' ? favorites.has(book.id) : book.cat === activeCat);
      const haystack = `${book.title} ${book.sub} ${book.catLabel} ${book.desc}`.toLowerCase();
      return categoryOk && (!term || haystack.includes(term));
    });

    grid.innerHTML = visible.map((book, i) => {
      const fav = favorites.has(book.id);
      const width = Math.round(book.pages / 47 * 100);
      return `<article class="book-card" style="--i:${i}" data-book-card="${book.id}">
        <div class="cover-stage">
          <span class="book-badge">${book.badge}</span>
          <button class="fav-btn ${fav ? 'is-fav' : ''}" type="button" data-fav="${book.id}" aria-pressed="${fav}" aria-label="${fav ? 'إزالة' : 'إضافة'} ${book.title} ${fav ? 'من' : 'إلى'} المفضلة">${icons.heart}</button>
          <button class="cover-btn tilt" type="button" data-open-book="${book.id}" aria-label="عرض نبذة عن ${book.title}">
            <img src="assets/covers/${book.id}.jpg" alt="غلاف كتاب ${book.title}" loading="${i < 3 ? 'eager' : 'lazy'}">
          </button>
        </div>
        <div class="book-body">
          <div class="cat">${book.catLabel}</div>
          <h3>${book.title}</h3>
          <div class="book-sub">${book.sub || 'عبدالرحمن العسلي'}</div>
          <p class="book-desc">${book.desc}</p>
          <div class="page-meter"><div><span>حجم العمل</span><b>${arabicNum(book.pages)} صفحة</b></div><i style="--w:${width}%"></i></div>
          <div class="book-meta"><span>PDF</span><span>${book.size}</span><span>مجّانًا</span></div>
          <div class="book-actions">
            <a class="btn btn-primary" href="assets/books/${book.id}.pdf" target="_blank" rel="noopener">${icons.eye} قراءة PDF</a>
            <a class="btn btn-glass icon-action" href="assets/books/${book.id}.pdf" download="${book.title} - عبدالرحمن العسلي.pdf" aria-label="تحميل ${book.title}" title="تحميل">${icons.download}</a>
            <button class="btn btn-ghost icon-action" type="button" data-share-book="${book.id}" aria-label="مشاركة ${book.title}" title="مشاركة">${icons.share}</button>
          </div>
        </div>
      </article>`;
    }).join('');

    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    count.textContent = visible.length === BOOKS.length ? `${arabicNum(BOOKS.length)} أعمال` : `${arabicNum(visible.length)} من ${arabicNum(BOOKS.length)}`;
    clearSearch.hidden = !search.value;
    bindTilt(grid);
  }

  search.addEventListener('input', renderBooks);
  clearSearch.addEventListener('click', () => { search.value = ''; renderBooks(); search.focus(); });
  sort.addEventListener('change', renderBooks);
  $$('.chip').forEach(chip => chip.addEventListener('click', () => {
    $$('.chip').forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-pressed','false'); });
    chip.classList.add('is-active');
    chip.setAttribute('aria-pressed','true');
    activeCat = chip.dataset.cat;
    renderBooks();
  }));
  $('#resetFilters').addEventListener('click', () => {
    search.value = '';
    activeCat = 'all';
    $$('.chip').forEach(c => {
      const active = c.dataset.cat === 'all';
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    renderBooks();
  });

  grid.addEventListener('click', event => {
    const favBtn = event.target.closest('[data-fav]');
    if (favBtn) {
      const id = favBtn.dataset.fav;
      const book = BOOKS.find(b => b.id === id);
      if (favorites.has(id)) { favorites.delete(id); showToast(`أُزيل «${book.title}» من المفضلة`); }
      else { favorites.add(id); showToast(`أُضيف «${book.title}» إلى المفضلة`); }
      saveFavorites();
      renderBooks();
      return;
    }
    const shareBtn = event.target.closest('[data-share-book]');
    if (shareBtn) shareBook(BOOKS.find(b => b.id === shareBtn.dataset.shareBook));
  });

  /* Book dialog */
  const dialog = $('#bookDialog');
  let currentBook = null;
  function openBook(id) {
    const book = BOOKS.find(b => b.id === id);
    if (!book) return;
    currentBook = book;
    $('#dlgCover').src = `assets/covers/${book.id}.jpg`;
    $('#dlgCover').alt = `غلاف كتاب ${book.title}`;
    $('#dlgBadge').textContent = book.badge;
    $('#dlgCat').textContent = book.catLabel;
    $('#dlgTitle').textContent = book.title;
    $('#dlgSub').textContent = book.sub || 'عبدالرحمن العسلي';
    $('#dlgDesc').textContent = book.desc;
    $('#dlgPages').textContent = arabicNum(book.pages);
    $('#dlgSize').textContent = book.size;
    $('#dlgRead').href = `assets/books/${book.id}.pdf`;
    const dl = $('#dlgDl');
    dl.href = `assets/books/${book.id}.pdf`;
    dl.setAttribute('download', `${book.title} - عبدالرحمن العسلي.pdf`);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open','');
  }
  document.addEventListener('click', event => {
    const opener = event.target.closest('[data-open-book]');
    if (opener) openBook(opener.dataset.openBook);
  });
  $('#dlgClose').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  $('#dlgShare').addEventListener('click', () => currentBook && shareBook(currentBook));

  /* Sharing */
  const libraryUrl = () => `${location.origin}${location.pathname}`;
  async function shareData(data, fallbackMessage) {
    try {
      if (navigator.share) { await navigator.share(data); return; }
      throw new Error('Web Share unavailable');
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(data.url);
        showToast(fallbackMessage);
      } catch (_) { showToast(data.url); }
    }
  }
  function shareLibrary() {
    shareData({
      title:'مكتبة عبدالرحمن العسلي',
      text:'مكتبة عبدالرحمن العسلي — سبعة أعمال في التأمل القرآني والرواية والخواطر، متاحة مجانًا للقراءة والتحميل لتعمّ الفائدة.',
      url:libraryUrl()
    }, 'تم نسخ رابط المكتبة، الصقه حيث تشاء');
  }
  function shareBook(book) {
    if (!book) return;
    shareData({
      title:`${book.title} — عبدالرحمن العسلي`,
      text:`«${book.title}» لعبدالرحمن العسلي، متاح مجانًا للقراءة والتحميل في مكتبته الرقمية.`,
      url:`${libraryUrl()}#${book.id}`
    }, 'تم نسخ رابط الكتاب');
  }
  $('#shareBtn').addEventListener('click', shareLibrary);
  $('#shareBtn2').addEventListener('click', shareLibrary);


  /* اقتباس اليوم وكتاب الأسبوع — تبديل حتمي بحسب تاريخ جهاز القارئ */
  function localDayNumber(date) {
    return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  }
  function renderDaily(now) {
    const quote = DAILY_QUOTES[((localDayNumber(now) % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length];
    $('#dailyQuoteText').textContent = quote.t;
    $('#dailyQuoteBook').textContent = `— من «${quote.book}»`;
    const dateEl = $('#dailyDate');
    dateEl.textContent = new Intl.DateTimeFormat('ar-EG-u-ca-gregory', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(now);
    dateEl.setAttribute('datetime', `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`);
    $('#shareDailyQuote').onclick = async () => {
      const text = `اقتباس اليوم من مكتبة عبدالرحمن العسلي:\n${quote.t}\n— من «${quote.book}»`;
      const url = libraryUrl();
      try {
        if (navigator.share) { await navigator.share({title:'اقتباس اليوم — مكتبة عبدالرحمن العسلي', text, url}); return; }
        throw new Error('Web Share unavailable');
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        try {
          await navigator.clipboard.writeText(`${text}\n${url}`);
          showToast('تم نسخ اقتباس اليوم، الصقه حيث تشاء');
        } catch (_) { showToast(url); }
      }
    };

    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    const weekNumber = Math.floor(localDayNumber(monday) / 7);
    const book = BOOKS[((weekNumber % BOOKS.length) + BOOKS.length) % BOOKS.length];
    const cover = $('#weekCover');
    cover.src = `assets/covers/${book.id}.jpg`;
    cover.alt = `غلاف كتاب ${book.title}`;
    $('#weekCoverBtn').setAttribute('aria-label', `عرض نبذة ${book.title}`);
    $('#weekCoverBtn').dataset.openBook = book.id;
    $('#weekCat').textContent = book.catLabel;
    $('#weekTitle').textContent = book.title;
    $('#weekDesc').textContent = book.desc;
    $('#weekPages').textContent = `${arabicNum(book.pages)} صفحة`;
    $('#weekRead').href = `assets/books/${book.id}.pdf`;
    const weekDl = $('#weekDl');
    weekDl.href = `assets/books/${book.id}.pdf`;
    weekDl.setAttribute('download', `${book.title} - عبدالرحمن العسلي.pdf`);
  }
  renderDaily(new Date());

  /* Theme */
  $('#themeBtn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('alasali-theme', next); } catch (_) {}
    document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'dark' ? '#071521' : '#f7f1e5');
    showToast(next === 'dark' ? 'تم تفعيل الوضع الليلي' : 'تم تفعيل الوضع النهاري');
  });

  /* Animated counters */
  const counters = $$('[data-count]');
  if (reducedMotion) {
    counters.forEach(el => el.textContent = arabicNum(el.dataset.count));
  } else {
    counters.forEach(el => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / 1300, 1);
        el.textContent = arabicNum(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* Reveal on scroll */
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold:.14}) : null;
  $$('.reveal').forEach(el => revealObserver ? revealObserver.observe(el) : el.classList.add('is-visible'));

  /* Pointer tilt + card glow */
  function bindTilt(root=document) {
    if (reducedMotion || !matchMedia('(pointer:fine)').matches) return;
    $$('.tilt', root).forEach(el => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('pointermove', event => {
        const r = el.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * -10}deg) rotateX(${y * 8}deg) translateY(-5px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
    $$('.book-card', root).forEach(card => {
      if (card.dataset.glowBound) return;
      card.dataset.glowBound = '1';
      card.addEventListener('pointermove', event => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(event.clientX - r.left) / r.width * 100}%`);
        card.style.setProperty('--my', `${(event.clientY - r.top) / r.height * 100}%`);
      });
    });
  }
  bindTilt();


  /* Orbiting hero books: seven covers circle the centre like planets */
  const orbitStage = $('#orbitStage');
  if (orbitStage) {
    const orbitBooks = $$('.hero-book', orbitStage);
    let angle = 0, last = performance.now(), paused = false, resumeTimer;
    const SPEED = Math.PI * 2 / 30000; // one full orbit per 30s
    function place() {
      const w = orbitStage.clientWidth, h = orbitStage.clientHeight;
      const bw = orbitBooks[0].offsetWidth, bh = bw * 1.414;
      const rx = Math.max(40, w / 2 - bw * .62 - 4);
      const ry = Math.max(40, h / 2 - bh * .62 - 6);
      let front = null, frontDepth = -2;
      orbitBooks.forEach((book, i) => {
        const t = angle + i * Math.PI * 2 / orbitBooks.length;
        const depth = Math.cos(t); // 1 = front (bottom), -1 = back
        const scale = .58 + .6 * (depth + 1) / 2;
        book.style.transform = `translate(-50%,-50%) translate(${Math.sin(t) * rx}px,${depth * ry}px) scale(${scale})`;
        book.style.zIndex = String(10 + Math.round((depth + 1) * 10));
        book.style.opacity = String(.55 + .45 * (depth + 1) / 2);
        book.style.filter = `brightness(${.72 + .28 * (depth + 1) / 2})`;
        if (depth > frontDepth) { frontDepth = depth; front = book; }
      });
      orbitBooks.forEach(b => b.classList.toggle('is-front', b === front));
    }
    function tick(now) {
      if (!paused) angle += (now - last) * SPEED;
      last = now;
      place();
      requestAnimationFrame(tick);
    }
    place();
    if (!reducedMotion) requestAnimationFrame(tick);
    const pause = () => { paused = true; clearTimeout(resumeTimer); };
    const resume = delay => { clearTimeout(resumeTimer); resumeTimer = setTimeout(() => { paused = false; }, delay); };
    orbitStage.addEventListener('pointerenter', pause);
    orbitStage.addEventListener('pointerleave', () => resume(300));
    orbitStage.addEventListener('pointerdown', pause);
    orbitStage.addEventListener('pointerup', () => resume(2500));
    orbitStage.addEventListener('pointercancel', () => resume(600));
    orbitStage.addEventListener('focusin', pause);
    orbitStage.addEventListener('focusout', () => resume(600));
    addEventListener('resize', place);
  }

  /* Quotes */
  let quoteIndex = 0;
  let quoteTimer;
  let quoteStarted = 0;
  const quoteStage = $('.quote-stage');
  const quoteText = $('#quoteText');
  const quoteSrc = $('#quoteSrc');
  const quoteDots = $('#quoteDots');
  const quoteProgress = $('#quoteProgress');
  QUOTES.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', `اقتباس ${arabicNum(i + 1)}`);
    btn.innerHTML = '<i></i>';
    btn.addEventListener('click', () => { showQuote(i); restartQuotes(); });
    quoteDots.appendChild(btn);
  });
  function paintQuote() {
    quoteText.textContent = QUOTES[quoteIndex].t;
    quoteSrc.textContent = QUOTES[quoteIndex].s;
    $$('button', quoteDots).forEach((dot, i) => dot.setAttribute('aria-current', String(i === quoteIndex)));
  }
  function showQuote(i) {
    quoteIndex = (i + QUOTES.length) % QUOTES.length;
    if (reducedMotion) { paintQuote(); return; }
    quoteStage.classList.add('is-changing');
    setTimeout(() => { paintQuote(); quoteStage.classList.remove('is-changing'); }, 260);
  }
  function animateQuoteProgress() {
    if (reducedMotion) return;
    const elapsed = performance.now() - quoteStarted;
    quoteProgress.style.width = `${Math.min(elapsed / 6500 * 100, 100)}%`;
    if (elapsed < 6500) requestAnimationFrame(animateQuoteProgress);
  }
  function restartQuotes() {
    clearInterval(quoteTimer);
    quoteStarted = performance.now();
    quoteProgress.style.width = '0';
    if (!reducedMotion) {
      requestAnimationFrame(animateQuoteProgress);
      quoteTimer = setInterval(() => { showQuote(quoteIndex + 1); quoteStarted = performance.now(); requestAnimationFrame(animateQuoteProgress); }, 6500);
    }
  }
  $('#quotePrev').addEventListener('click', () => { showQuote(quoteIndex - 1); restartQuotes(); });
  $('#quoteNext').addEventListener('click', () => { showQuote(quoteIndex + 1); restartQuotes(); });
  $('.quote-shell').addEventListener('mouseenter', () => clearInterval(quoteTimer));
  $('.quote-shell').addEventListener('mouseleave', restartQuotes);
  paintQuote();
  restartQuotes();

  /* Custom audio player */
  const audio = $('#authorAudio');
  const playBtn = $('#playBtn');
  const range = $('#audioRange');
  const current = $('#audioCurrent');
  const duration = $('#audioDuration');
  const formatTime = seconds => {
    if (!Number.isFinite(seconds)) return '٠:٠٠';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2,'0');
    return `${arabicNum(m)}:${s.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d])}`;
  };
  playBtn.addEventListener('click', async () => {
    if (audio.paused) {
      try { await audio.play(); } catch (_) { showToast('تعذر تشغيل المقطع الآن'); }
    } else audio.pause();
  });
  audio.addEventListener('play', () => { playBtn.classList.add('is-playing'); playBtn.setAttribute('aria-label','إيقاف المقطع الصوتي'); });
  audio.addEventListener('pause', () => { playBtn.classList.remove('is-playing'); playBtn.setAttribute('aria-label','تشغيل المقطع الصوتي'); });
  audio.addEventListener('loadedmetadata', () => { duration.textContent = formatTime(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    current.textContent = formatTime(audio.currentTime);
    if (audio.duration) range.value = audio.currentTime / audio.duration * 100;
  });
  audio.addEventListener('ended', () => { range.value = 0; current.textContent = formatTime(0); });
  range.addEventListener('input', () => {
    if (audio.duration) audio.currentTime = Number(range.value) / 100 * audio.duration;
  });

  /* PWA install */
  const installDialog = $('#installDialog');
  let deferredPrompt = null;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) { $('#installBtn').hidden = true; $('#installBtn2').hidden = true; }
  addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; });
  addEventListener('appinstalled', () => {
    deferredPrompt = null;
    $('#installBtn').hidden = true;
    $('#installBtn2').hidden = true;
    if (installDialog.open) installDialog.close();
    showToast('تم تثبيت «مكتبة العسلي» على هاتفك');
  });
  async function install() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') { $('#installBtn').hidden = true; $('#installBtn2').hidden = true; }
      deferredPrompt = null;
      return;
    }
    const ua = navigator.userAgent || '';
    const ios = /iphone|ipad|ipod/i.test(ua);
    $('#helpAndroid').hidden = ios;
    $('#helpIos').hidden = !ios && /android/i.test(ua);
    if (typeof installDialog.showModal === 'function') installDialog.showModal();
    else installDialog.setAttribute('open','');
  }
  $('#installBtn').addEventListener('click', install);
  $('#installBtn2').addEventListener('click', install);
  $('#installClose').addEventListener('click', () => installDialog.close());
  installDialog.addEventListener('click', event => { if (event.target === installDialog) installDialog.close(); });

  /* Deep link to a book, e.g. #sirat */
  const hashId = location.hash.replace('#','');
  if (BOOKS.some(b => b.id === hashId)) setTimeout(() => openBook(hashId), 350);

  saveFavorites();
  renderBooks();

  if ('serviceWorker' in navigator) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
