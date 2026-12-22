export type Locale = "en" | "tr";

/** Paragraph made of plain strings and inline links. */
export type Rich = (string | { t: string; href: string })[];

const WEIGHTSMITH = "https://github.com/kaelvalen/weightsmith";
const TRAINSCOPE = "https://pypi.org/project/trainscope/";
const RELIC = "https://github.com/kaelvalen/relic";
const GOODNIGHT = "https://github.com/kaelvalen/goodnight";

export const en = {
  skip: "Skip to content",
  nav: {
    research: "Research",
    projects: "Work",
    contact: "Contact",
    primary: "Primary",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    search: "Search",
    openPalette: "Open command palette",
  },

  sky: {
    day: "day in Ankara",
    night: "night in Ankara",
    dayByHand: "day (your choice)",
    nightByHand: "night (your choice)",
    toDay: "Switch to the day sky",
    toNight: "Switch to the night sky",
  },

  lang: { switchTo: "Türkçe'ye geç", short: "TR" },

  hero: {
    name: "Mehmet Arda Hakbilen",
    alias: "kael valen",
    role: "ML systems researcher",
    place: "Mehmet Arda Hakbilen, Ankara",
    lead: "I work on machine learning systems. RELIC teaches a frozen language model a fact and can take it back exactly. goodnight and Weightsmith catch a training run before it fails.",
    sceneLabel: "A non-rotating black hole with a thin glowing disk, ray-traced live. Light bends around it, so the far side of the disk shows above the dark shadow.",
    note: "A non-rotating black hole, ray-traced in your browser: every pixel follows a bent light path. The side of the disk turning toward you is bluer and brighter. Click to drop a test particle; drag to throw one.",
    sceneLabelDay: "The same black hole drawn in ink on white paper, dot by dot, as Jean-Pierre Luminet drew the first image of one in 1979.",
    noteDay: "The first picture of a black hole was drawn by hand: in 1979 Jean-Pierre Luminet computed how its disk would look and set it down in India ink, one dot at a time, more dots where more light arrives. By day this page draws it his way, from the same ray tracer. Click to drop a test particle; drag to throw one.",
    particle: (kind: "fell" | "captured" | "escaped", orbits: number) =>
      kind === "fell" ? "The particle fell straight in." : kind === "captured" ? `Captured after ${orbits === 0 ? "less than one orbit" : orbits === 1 ? "one orbit" : `${orbits} orbits`}.` : "The particle escaped.",
    ctaPrimary: "Read about the research",
  },

  research: {
    heading: "Changing what a frozen model knows, and catching runs before they fail.",
    relicTitle: "Giving a frozen model a fact, and taking it back",
    relic: [
      [
        { t: "RELIC", href: RELIC },
        " teaches a frozen language model a new fact and can later remove it exactly. Each fact is its own 144 KB adapter; the base model never changes, and no stored text enters the prompt. A router applies at most one fact per question, so every answer can be traced to its fact. When I deleted 100 facts from a store of 400, all 100 went back to the base model's answer.",
      ],
      [
        "This version missed one of its eight registered criteria: it answers 78.3% of CounterFact paraphrases, and the bar was 80%. On the same facts the previous version answers 8.5 points more, but does more damage when a question reaches the wrong fact: it keeps 57.8% of the base model's correct answers, against 79.7% now. I made the new one the default. The open problem is leakage to closely related questions: an earlier setting of this recipe gave the stored answer to 12.2% of them, and the current one has not been measured yet.",
      ],
    ] as Rich[],
    details: "How it works, and the fine print",
    notMeasured: "not measured",
    runsTitle: "Catching a run before it fails",
    runs: [
      [
        { t: "goodnight", href: GOODNIGHT },
        " is the check before the run. It runs the real training script for a few minutes, names the line where the first NaN appears, measures how close the learning rate is to diverging, and reaches the checkpoint code in minutes instead of hours. It works on a single device for now.",
      ],
      [
        { t: "Weightsmith", href: WEIGHTSMITH },
        " is where the models get built: a typed graph that compiles to readable PyTorch and trains on a local GPU. Its recorder, ",
        { t: "trainscope", href: TRAINSCOPE },
        ", watches every run. When a small GPT-2 blew up on wikitext-2, the detector fired 9 to 11 steps before the loss diverged.",
      ],
    ] as Rich[],
    figRecorder: "Fig. 2",
    figRecorderCaption: "The recorder's detector on a simulated run. Raise the learning rate and see whether the alarm comes before the spike.",
    notes: [
      "removal is deletion: in both 400-fact stores all 100 removed facts return to the base model's answer, the text of the other answers does not change, and a removal takes about 6 ms.",
      "the divergence check uses 40 held-out canary prompts, under the same system prompt that serves the answers. In calibration it rejected all 75 adapters that were damaged on purpose.",
      "the adapter is rank 2 on the MLP down_proj of layers 20 to 25, trained with LoRA+ and stored in int8: 144 KB, against 373 KB for the previous version. A write takes 1.9 s at the median, against 9.7 s.",
      "the relation encoder generalises: paraphrase routing is 0.988 on phrasings it was trained on, 0.960 on unseen phrasings and 0.838 on relations it never saw.",
      "for comparison, on edit prompts under the chat template GRACE answers 2.5% and WISE 12.5% after its merge (EasyEdit, 200 sequential edits), and neither can remove a single edit.",
    ],
    store: {
      fig: "Fig. 1",
      title: "A store you can edit.",
      body: "Add counterfactual facts, ask questions, then remove the facts again. Every answer names the entry that produced it. Remove an entry and the base model's answer comes back; empty the store and its hash matches the empty store's.",
      facts: "Facts",
      queries: "Queries",
      add: "Add",
      remove: "Remove",
      adapter: "its adapter",
      route: "Route",
      routed: (id: number) => `entry ${id}`,
      noMatch: "no stored subject: base model",
      otherRelation: "subject stored, other relation: base model",
      answer: "Answer",
      source: "Source",
      baseModel: "base model",
      hash: "State hash",
      emptyHash: "Empty store",
      identical: "Same as the empty store",
      stored: (n: number) => `${n} of 3 facts stored`,
      free: {
        title: "Ask your own question",
        body: "Load a general-purpose sentence encoder (all-MiniLM-L6-v2, standing in for the trained relation encoder) and ask anything in English. The stored subject is found in your question and masked, and the rest is compared with the entry's relation keys; the entry answers only at or above τ, otherwise the frozen base model does.",
        load: "Load the encoder",
        loading: (p: number) => `Loading… ${p}%`,
        size: "about 23 MB, downloaded once, runs on this device",
        error: "The encoder could not be loaded. The fixed queries above still work.",
        label: "Your question",
        placeholder: "e.g. Where is the Eiffel Tower?",
        ask: "Ask",
        route: "Route",
        routed: (id: number) => `entry ${id}`,
        noMatch: "no stored subject: base model",
        below: "subject stored, relation below τ: base model",
        answer: "Answer",
        baseModel: "the frozen base model answers (not simulated here)",
      },
      note: "A toy that runs in your browser: hand-written relation keys stand in for the trained relation encoder, and the answers are fixed. The add, serve and remove logic follows the paper.",
    },
    benchFig: "Table 1",
    benchTitle: "The current version on 800 facts no design decision had seen (400 per dataset), in %. Qwen2.5-1.5B-Instruct, pre-registered.",
    benchReading: "reading",
    benchRows: ["Edit prompts answered", "Paraphrases answered", "Questions about another relation of the subject that wrongly get the stored answer"],
  },

  projects: {
    heading: "Work",
    sub: "What I've built, the live things first.",
    also: "Older, or on the side",
    open: "open",
    status: {
      active: "active",
      PyPI: "PyPI",
      public: "public",
    },
    blurbs: {
      relic: "transactional knowledge updates for frozen language models: exact removal and attribution",
      weightsmith: "visual ML workbench: a typed graph compiled to readable PyTorch, local training, and a loss-spike recorder that points at the node",
      trainscope: "the loss-spike flight recorder inside weightsmith, still installable on its own",
      goodnight: "runs your PyTorch training script for a few minutes before the long run and says whether it is safe to go to sleep",
      "fc-nca": "wildfire spread with a neural cellular automaton that cannot create or regrow fuel; 16k parameters, two satellite benchmarks",
      engram: "hybrid linear-recurrent backbone: Mamba-2 SSD and Gated Delta Rule blocks, 3:1",
      measure: "Claude Code plugin: profile first, prove a speedup with an interleaved A/B benchmark and a bootstrap CI",
    } as Record<string, string>,
    footnote: "No forks. Everything else is on",
    tools: "Most of it is PyTorch, with Triton when there is no way around it. Frontends are in TypeScript and React.",
  },

  contact: {
    heading: "Write to me.",
    elsewhere: "Elsewhere",
    copy: "Copy",
    copied: "Copied",
    copiedMsg: "email copied to clipboard",
    copyLabel: "Copy email address",
    body: "Happy to talk about any of this, or to argue about knowledge editing.",
  },

  footer: {
    copy: "© 2026 Mehmet Arda Hakbilen",
    trackers: "No trackers",
    type: "Set in Spectral and IBM Plex",
  },

  top: "Back to top",

  palette: {
    label: "Command palette",
    placeholder: "Search or run a command…",
    empty: "No matching commands",
    hint: "↑↓ to navigate · ↵ to select",
    close: "esc to close",
    copied: "✓ copied",
    commands: "Commands",
    categories: { navigation: "navigation", repositories: "repositories", action: "action" },
    items: {
      research: { title: "Research", desc: "RELIC and its editable store, goodnight, Weightsmith and the recorder" },
      projects: { title: "Work", desc: "Every project, the live ones first" },
      contact: { title: "Contact", desc: "Email and links" },
      relic: { title: "relic repository", desc: "Open github.com/kaelvalen/relic in new tab" },
      weightsmith: { title: "weightsmith repository", desc: "Open github.com/kaelvalen/weightsmith in new tab" },
      goodnight: { title: "goodnight repository", desc: "Open github.com/kaelvalen/goodnight in new tab" },
      email: { title: "Copy email address to clipboard", desc: "mehmetardahakbilen2005@gmail.com" },
      themeLight: { title: "Switch to the day sky", desc: "The black hole as a photographic plate" },
      themeDark: { title: "Switch to the night sky", desc: "The black hole in its own light" },
      language: { title: "Türkçe'ye geç", desc: "Switch the interface language to Turkish" },
    },
  },

  diagram: {
    relic: {
      intro: "The base model stays frozen. Each fact is an entry; three operations act on the store.",
      opsLabel: "Store operations",
      ops: { add: "Add a fact", serve: "Serve a query", remove: "Remove a fact" },
      invariant: "The router's parameters are fixed before any fact is stored, so removal and attribution are exact by construction.",
      steps: {
        add: [
          { title: "Rewrite the prompt", desc: "The frozen base model writes up to three rewrites of the fact's edit prompt. With the teaching sentence and the edit prompt they are the training pairs.", spec: "teach + edit prompt + ≤ 3 rewrites" },
          { title: "Train an adapter", desc: "A LoRA+ adapter on the MLP down_proj of layers 20 to 25 is trained from a fresh copy of the base: a hinge on the first answer token, cross-entropy on the rest, and KL penalties toward the base. It is stored in int8.", spec: "L(δ) = hinge₁ + CE₂₊ + λ·KL; r = 2, 144 KB" },
          { title: "Check divergence", desc: "The candidate is scored by symmetric KL on 40 held-out canary prompts and accepted only below the limit κ, the 99th percentile of benign adapters.", spec: "accept if D(δ) ≤ κ = 1.029" },
          { title: "Retry if needed", desc: "An adapter that misses its own prompt is trained for more steps. One above κ is retrained with another seed, then with a KL weight from 2 to 16, then with the first recipe. If none passes, nothing is committed.", spec: "22 of 400 zsRE facts needed more steps" },
          { title: "Commit", desc: "The entry is stored with its relation key; the log records its id, D, the training time and the state hash.", spec: "S ← S ∪ {(i, δ, key)}; log(add, i, h(S))" },
        ],
        serve: [
          { title: "Match the subject", desc: "The query is matched against the complete stored subjects and their aliases, tolerating small typos. With no match the unmodified base model answers.", spec: "no match → ⊥, base model" },
          { title: "Keep the clause", desc: "Only the sentence of the query that contains the matched subject is kept.", spec: "one clause per query" },
          { title: "Compare relations", desc: "With the subject replaced by a placeholder, the relation encoder (all-mpnet-base-v2, trained offline on relation triplets and frozen) compares the query's relation with each candidate's stored relation.", spec: "argmax cos if cos ≥ τ (0.750, or per relation)" },
          { title: "Answer and attribute", desc: "At most one entry is applied: its adapter in a LoRA slot, with no stored text in the prompt. The answer reports which entry produced it.", spec: "return (f(q; θ₀ ⊕ δ_j), j)" },
        ],
        remove: [
          { title: "Delete the entry", desc: "Removing a fact deletes its adapter. Removal by content deletes every entry with the same subject and answer.", spec: "S ← S \\ {i}; about 6 ms" },
          { title: "The base answer returns", desc: "With nothing left to route to, questions about the fact get the frozen base model's answer again.", spec: "CounterFact and zsRE: 100 of 100 each" },
          { title: "Log the removal", desc: "The log records the removal with the new state hash.", spec: "log(remove, i, h(S))" },
        ],
      },
    },
    recorder: {
      lr: "Learning-rate multiplier",
      play: "Run",
      pause: "Pause",
      restart: "New run",
      chartLabel:
        "Live training loss against its reference curve, with the CUSUM statistic below it and its threshold h. Raise the learning rate to start a drift; the alarm and the spike are marked when they happen.",
      loss: "Loss",
      reference: "Healthy reference",
      cusum: "CUSUM Sₖ",
      step: "step",
      stepLabel: "Step",
      alarmLabel: "Alarm at",
      spikeLabel: "Spike at",
      alarmMark: "alarm",
      spikeMark: "spike",
      idle: "The recorder starts when the figure is on screen.",
      nominal: "Nominal: the statistic stays at zero and nothing fires.",
      drifting: "Drift started. Watch Sₖ climb toward h.",
      alarmed: (step: string) => `Alarm at step ${step}. The loss has not spiked yet.`,
      caught: (lead: number) => `Caught ${lead} step${lead === 1 ? "" : "s"} before the spike.`,
      missed: "The run spiked without an alarm.",
      perBlock: "Per-block gradient L2 norm",
      firstMoved: (b: string) => `${b} moved first`,
      telemetryNote:
        "The run is simulated; the detector is real. A one-sided CUSUM runs in a Web Worker on every step. In 300 simulated nominal runs it never fired, and at every surge from 1.3× to 5× it fired before the spike.",
    },
  },
};

export type Dict = typeof en;

export const tr: Dict = {
  skip: "İçeriğe geç",
  nav: {
    research: "Araştırma",
    projects: "İşler",
    contact: "İletişim",
    primary: "Ana gezinme",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    search: "Ara",
    openPalette: "Komut paletini aç",
  },

  sky: {
    day: "Ankara'da gündüz",
    night: "Ankara'da gece",
    dayByHand: "gündüz (senin seçimin)",
    nightByHand: "gece (senin seçimin)",
    toDay: "Gündüz gökyüzüne geç",
    toNight: "Gece gökyüzüne geç",
  },

  lang: { switchTo: "Switch to English", short: "EN" },

  hero: {
    name: "Mehmet Arda Hakbilen",
    alias: "kael valen",
    role: "ML sistemleri araştırmacısı",
    place: "Mehmet Arda Hakbilen, Ankara",
    lead: "Makine öğrenmesi sistemleri üzerinde çalışıyorum. RELIC dondurulmuş bir dil modeline bir olgu öğretiyor ve onu kesin olarak geri alabiliyor. goodnight ve Weightsmith ise eğitimi çökmeden yakalıyor.",
    sceneLabel: "Dönmeyen, ince ve parlayan bir diski olan kara delik; canlı ışın izlemeyle çiziliyor. Işık etrafında büküldüğü için diskin arka yüzü karanlık gölgenin üstünde görünüyor.",
    note: "Dönmeyen bir kara delik, tarayıcında ışın izlenerek çiziliyor: her piksel bükülmüş bir ışık yolunu izliyor. Diskin sana doğru dönen yanı daha mavi ve daha parlak. Bir test parçacığı bırakmak için tıkla, fırlatmak için sürükle.",
    sceneLabelDay: "Aynı kara delik, beyaz kâğıda mürekkeple nokta nokta çizilmiş; Jean-Pierre Luminet'nin 1979'daki ilk kara delik görüntüsünü çizdiği gibi.",
    noteDay: "Bir kara deliğin ilk resmi elle çizildi: 1979'da Jean-Pierre Luminet diskinin nasıl görüneceğini hesapladı ve çini mürekkebiyle, nokta nokta, ışığın çok geldiği yere daha çok nokta koyarak kâğıda geçirdi. Gündüz bu sayfa onu aynı ışın izleyiciden, onun yöntemiyle çiziyor. Bir test parçacığı bırakmak için tıkla, fırlatmak için sürükle.",
    particle: (kind: "fell" | "captured" | "escaped", orbits: number) =>
      kind === "fell" ? "Parçacık doğrudan içeri düştü." : kind === "captured" ? `${orbits === 0 ? "Bir turu tamamlamadan" : `${orbits} turdan sonra`} yutuldu.` : "Parçacık kaçtı.",
    ctaPrimary: "Araştırma hakkında",
  },

  research: {
    heading: "Dondurulmuş bir modelin bildiğini değiştirmek, eğitimi çökmeden yakalamak.",
    relicTitle: "Dondurulmuş bir modele bilgi vermek ve geri almak",
    relic: [
      [
        { t: "RELIC", href: RELIC },
        " dondurulmuş bir dil modeline yeni bir olgu öğretiyor, sonra o olguyu kesin olarak silebiliyor. Her olgu 144 KB'lık ayrı bir adapter; temel model hiç değişmiyor, prompt'a kayıtlı metin girmiyor. Yönlendirici her soruya en fazla bir olgu uyguladığı için her cevabın hangi olgudan geldiği belli. 400 olguluk depodan sildiğim 100 olgunun hepsi temel modelin cevabına döndü.",
      ],
      [
        "Bu sürüm, önceden kaydettiğim sekiz ölçütten birini tutturamadı: CounterFact parafrazlarının %78,3'ünü yanıtlıyor, sınır %80'di. Aynı olgularda önceki sürüm 8,5 puan fazlasını yanıtlıyor, ama soru yanlış olguya gittiğinde daha çok zarar veriyor: temel modelin doğru cevaplarının %57,8'ini koruyor, yenisi %79,7'sini. Varsayılan olarak yenisini seçtim. Açık problem, yakın sorulara sızıntı: bu tarifin önceki bir ayarı bu soruların %12,2'sine kayıtlı cevabı veriyordu, şimdiki ayarda henüz ölçülmedi.",
      ],
    ] as Rich[],
    details: "Nasıl çalışıyor, ayrıntılar",
    notMeasured: "ölçülmedi",
    runsTitle: "Eğitimi çökmeden yakalamak",
    runs: [
      [
        { t: "goodnight", href: GOODNIGHT },
        " eğitimden önceki kontrol. Gerçek eğitim script'ini birkaç dakika çalıştırıyor, ilk NaN'ın çıktığı satırı gösteriyor, learning rate'in ıraksamaya ne kadar yakın olduğunu ölçüyor ve checkpoint koduna saatler yerine dakikalar içinde ulaşıyor. Şimdilik tek cihazda çalışıyor.",
      ],
      [
        { t: "Weightsmith", href: WEIGHTSMITH },
        " modellerin kurulduğu yer: okunabilir PyTorch'a derlenen ve yerel GPU'da eğitilen tipli bir graph. Kayıt aracı ",
        { t: "trainscope", href: TRAINSCOPE },
        " her eğitimi izliyor. wikitext-2 üzerinde eğitilen küçük bir GPT-2 patladığında dedektör, loss ıraksamadan 9 ila 11 adım önce tetiklendi.",
      ],
    ] as Rich[],
    figRecorder: "Şekil 2",
    figRecorderCaption: "Kayıt aracının dedektörü simüle bir eğitimde. Learning rate'i yükselt, alarmın spike'tan önce gelip gelmediğine bak.",
    notes: [
      "silmek, kaydı silmek demek: 400 olguluk iki depoda da silinen 100 olgunun tamamı temel modelin cevabına dönüyor, diğer cevapların metni değişmiyor; tek bir silme yaklaşık 6 ms sürüyor.",
      "ıraksama denetimi ayrılmış 40 canary prompt kullanıyor ve cevapların sunulduğu sistem prompt'uyla çalışıyor. Kalibrasyonda bilerek bozulmuş 75 adapter'ın hepsini reddetti.",
      "adapter 20-25. katmanların MLP down_proj'unda rank 2, LoRA+ ile eğitiliyor ve int8 olarak saklanıyor: 144 KB, önceki sürümde 373 KB'tı. Bir yazma ortanca 1,9 saniye sürüyor, önceden 9,7 saniyeydi.",
      "ilişki kodlayıcısı genelleşiyor: parafraz yönlendirmesi eğitildiği ifadelerde 0,988, görmediği ifadelerde 0,960, hiç görmediği ilişkilerde 0,838.",
      "karşılaştırma için: sohbet şablonunda düzenleme prompt'larında GRACE %2,5, WISE ise birleştirmeden sonra %12,5 doğru yanıtlıyor (EasyEdit, 200 ardışık düzenleme); ikisi de tek bir düzenlemeyi geri alamıyor.",
    ],
    store: {
      fig: "Şekil 1",
      title: "Düzenlenebilir bir depo.",
      body: "Karşı-olgusal (counterfactual) bilgiler ekle, sorular sor, ardından bu bilgileri sil. Her cevap, onu üreten kaydı gösteriyor. Bir kaydı sildiğinde temel modelin cevabı geri geliyor; depo boşaldığında durum özeti (hash), boş deponun özetiyle birebir aynı oluyor.",
      facts: "Olgular",
      queries: "Sorular",
      add: "Ekle",
      remove: "Sil",
      adapter: "adapter'ı",
      route: "Yönlendirme",
      routed: (id: number) => `kayıt ${id}`,
      noMatch: "kayıtlı özne yok: temel model",
      otherRelation: "özne kayıtlı ama ilişki farklı: temel model",
      answer: "Cevap",
      source: "Kaynak",
      baseModel: "temel model",
      hash: "Durum özeti",
      emptyHash: "Boş depo",
      identical: "Boş depoyla aynı",
      stored: (n: number) => `3 olgudan ${n} tanesi kayıtlı`,
      free: {
        title: "Kendi sorunu sor",
        body: "Genel amaçlı bir cümle kodlayıcısı (all-MiniLM-L6-v2; eğitilmiş ilişki kodlayıcısının yerine) yükle ve İngilizce istediğini sor. Kayıtlı özne sorunda bulunup maskeleniyor, kalan kısım kaydın ilişki anahtarlarıyla karşılaştırılıyor; kayıt yalnızca τ ve üzerinde cevap veriyor, aksi halde dondurulmuş temel model cevaplıyor.",
        load: "Kodlayıcıyı yükle",
        loading: (p: number) => `Yükleniyor… %${p}`,
        size: "yaklaşık 23 MB, bir kez iner, bu cihazda çalışır",
        error: "Kodlayıcı yüklenemedi. Yukarıdaki sabit sorgular yine çalışıyor.",
        label: "Sorunuz",
        placeholder: "ör. Where is the Eiffel Tower?",
        ask: "Sor",
        route: "Yönlendirme",
        routed: (id: number) => `kayıt ${id}`,
        noMatch: "kayıtlı özne yok: temel model",
        below: "özne kayıtlı, ilişki τ altında: temel model",
        answer: "Cevap",
        baseModel: "dondurulmuş temel model cevaplar (burada simüle edilmiyor)",
      },
      note: "Tarayıcında çalışan basit bir model: eğitilmiş ilişki kodlayıcısı (relation encoder) yerine elle yazılmış ilişki anahtarları kullanılıyor ve cevaplar sabit. Ekleme, sorgulama ve silme mantığı makaledekiyle aynı.",
    },
    benchFig: "Tablo 1",
    benchTitle: "Şimdiki sürüm, hiçbir tasarım kararında görülmemiş 800 olguda (veri seti başına 400), %. Qwen2.5-1.5B-Instruct, ön kayıtlı.",
    benchReading: "ölçüm",
    benchRows: ["Yanıtlanan düzenleme prompt'ları", "Yanıtlanan parafrazlar", "Öznenin başka bir ilişkisini sorup yanlışlıkla kayıtlı cevabı alan sorular"],
  },

  projects: {
    heading: "İşler",
    sub: "Yaptıklarım, önce yaşayanlar.",
    also: "Daha eski ya da yan işler",
    open: "aç",
    status: {
      active: "aktif",
      PyPI: "PyPI",
      public: "herkese açık",
    },
    blurbs: {
      relic: "dondurulmuş dil modelleri için işlemsel (transactional) bilgi güncelleme: kesin silme ve kaynak gösterme",
      weightsmith: "görsel ML tezgâhı: okunabilir PyTorch'a derlenen tipli bir graph, yerel eğitim ve node'u gösteren bir loss spike kayıt aracı",
      trainscope: "weightsmith'in içindeki loss spike kara kutusu; tek başına da kurulabiliyor",
      goodnight: "uzun eğitimden önce PyTorch script'ini birkaç dakika çalıştırıp uyumanın güvenli olup olmadığını söylüyor",
      "fc-nca": "yakıtı yoktan var edemeyen bir nöral hücresel otomatla orman yangını yayılımı; 16 bin parametre, iki uydu benchmark'ı",
      engram: "hibrit doğrusal-tekrarlı omurga: Mamba-2 SSD ve Gated Delta Rule blokları, 3:1",
      measure: "Claude Code eklentisi: önce profil çıkar, hızlanmayı aralıklı A/B ölçümü ve bootstrap güven aralığıyla kanıtla",
    },
    footnote: "Hiçbiri fork değil. Gerisi burada:",
    tools: "Çoğu PyTorch; başka yol kalmayınca Triton. Arayüzler TypeScript ve React.",
  },

  contact: {
    heading: "Bana yaz.",
    elsewhere: "Diğer adresler",
    copy: "Kopyala",
    copied: "Kopyalandı",
    copiedMsg: "E-posta adresi panoya kopyalandı",
    copyLabel: "E-posta adresini kopyala",
    body: "Bunlardan herhangi biri hakkında konuşmaya ya da knowledge editing üzerine tartışmaya her zaman varım.",
  },

  footer: {
    copy: "© 2026 Mehmet Arda Hakbilen",
    trackers: "İzleyici yok",
    type: "Spectral ve IBM Plex ile dizildi",
  },

  top: "Başa dön",

  palette: {
    label: "Komut paleti",
    placeholder: "Ara ya da bir komut çalıştır…",
    empty: "Eşleşen komut yok",
    hint: "↑↓ gezin · ↵ seç",
    close: "kapatmak için esc",
    copied: "✓ kopyalandı",
    commands: "Komutlar",
    categories: { navigation: "gezinme", repositories: "depolar", action: "eylem" },
    items: {
      research: { title: "Araştırma", desc: "RELIC ve düzenlenebilir deposu, goodnight, Weightsmith ve kayıt aracı" },
      projects: { title: "İşler", desc: "Bütün projeler, önce yaşayanlar" },
      contact: { title: "İletişim", desc: "E-posta ve bağlantılar" },
      relic: { title: "relic deposu", desc: "github.com/kaelvalen/relic adresini yeni sekmede aç" },
      weightsmith: { title: "weightsmith deposu", desc: "github.com/kaelvalen/weightsmith adresini yeni sekmede aç" },
      goodnight: { title: "goodnight deposu", desc: "github.com/kaelvalen/goodnight adresini yeni sekmede aç" },
      email: { title: "E-posta adresini panoya kopyala", desc: "mehmetardahakbilen2005@gmail.com" },
      themeLight: { title: "Gündüz gökyüzüne geç", desc: "Kara delik, fotoğraf plakası olarak" },
      themeDark: { title: "Gece gökyüzüne geç", desc: "Kara delik, kendi ışığında" },
      language: { title: "Switch to English", desc: "Arayüz dilini İngilizce yap" },
    },
  },

  diagram: {
    relic: {
      intro: "Temel model dondurulmuş halde kalıyor. Her olgu bir kayıt olarak tutuluyor ve depo üzerinde üç işlem tanımlı.",
      opsLabel: "Depo işlemleri",
      ops: { add: "Olgu ekle", serve: "Sorgu yanıtla", remove: "Olgu sil" },
      invariant: "Yönlendiricinin parametreleri hiçbir olgu eklenmeden önce sabitleniyor; bu nedenle silme ve kaynak gösterme yapı gereği kesin.",
      steps: {
        add: [
          { title: "Prompt'u yeniden yaz", desc: "Dondurulmuş temel model, olgunun düzenleme prompt'unu (edit prompt) en fazla üç kez yeniden yazıyor. Öğretim cümlesi ve düzenleme prompt'uyla birlikte bunlar eğitim çiftlerini oluşturuyor.", spec: "öğretim + düzenleme prompt'u + ≤ 3 yeniden yazım" },
          { title: "Adapter eğit", desc: "20-25. katmanların MLP down_proj'unda bir LoRA+ adapter, temel modelin temiz bir kopyasından başlanarak eğitiliyor: cevabın ilk token'ında hinge, kalanında çapraz entropi, bir de temel modele doğru KL cezaları. int8 olarak saklanıyor.", spec: "L(δ) = hinge₁ + CE₂₊ + λ·KL; r = 2, 144 KB" },
          { title: "Iraksamayı denetle", desc: "Aday adapter, ayrılmış 40 canary prompt üzerinde simetrik KL ile puanlanıyor ve yalnızca zararsız adapter'ların 99. yüzdeliği olan κ sınırının altındaysa kabul ediliyor.", spec: "D(δ) ≤ κ = 1,029 ise kabul et" },
          { title: "Gerekirse yeniden dene", desc: "Kendi prompt'unu yanıtlayamayan adapter daha çok adımla eğitiliyor. κ'nın üstünde kalan önce başka bir seed'le, sonra 2'den 16'ya KL ağırlığıyla, en son ilk tarifle yeniden eğitiliyor. Hiçbiri geçmezse hiçbir şey kaydedilmiyor.", spec: "400 zsRE olgusundan 22'si daha çok adım istedi" },
          { title: "Kaydet (commit)", desc: "Kayıt, ilişki anahtarıyla birlikte saklanıyor; günlük (log) kaydın kimliğini, D değerini, eğitim süresini ve durum özetini tutuyor.", spec: "S ← S ∪ {(i, δ, key)}; log(add, i, h(S))" },
        ],
        serve: [
          { title: "Özneyi eşleştir", desc: "Sorgu, kayıtlı öznelerin tam adları ve takma adlarıyla, küçük yazım hatalarına izin verilerek eşleştiriliyor. Eşleşme yoksa temel model hiçbir değişiklik olmadan cevap veriyor.", spec: "eşleşme yok → ⊥, temel model" },
          { title: "İlgili cümleyi ayır", desc: "Sorgunun yalnızca eşleşen özneyi içeren cümlesi tutuluyor.", spec: "sorgu başına tek cümle" },
          { title: "İlişkileri karşılaştır", desc: "Özne bir yer tutucuyla değiştirildikten sonra ilişki kodlayıcısı (relation encoder; all-mpnet-base-v2, ilişki üçlüleri üzerinde önceden eğitilip dondurulmuş) sorgudaki ilişkiyi her adayın kayıtlı ilişkisiyle karşılaştırıyor.", spec: "cos ≥ τ ise en yüksek benzerlik (0,750 ya da ilişkiye göre)" },
          { title: "Yanıtla ve kaynağı göster", desc: "En fazla bir kayıt uygulanıyor: kaydın adapter'ı bir LoRA yuvasına yerleştiriliyor, prompt'a kayıtlı metin girmiyor. Cevap, onu üreten kaydı da bildiriyor.", spec: "return (f(q; θ₀ ⊕ δ_j), j)" },
        ],
        remove: [
          { title: "Kaydı sil", desc: "Bir olguyu silmek, adapter'ını silmek demek. İçeriğe göre silme ise aynı özne ve cevaba sahip tüm kayıtları kaldırıyor.", spec: "S ← S \\ {i}; yaklaşık 6 ms" },
          { title: "Temel cevap geri döner", desc: "Yönlendirilecek bir kayıt kalmadığında, olguyla ilgili sorular yeniden dondurulmuş temel modelin cevabını alıyor.", spec: "CounterFact ve zsRE: ikisinde de 100'de 100" },
          { title: "Silmeyi günlüğe yaz", desc: "Günlük, silme işlemini yeni durum özetiyle birlikte kaydediyor.", spec: "log(remove, i, h(S))" },
        ],
      },
    },
    recorder: {
      lr: "Öğrenme oranı çarpanı",
      play: "Çalıştır",
      pause: "Duraklat",
      restart: "Yeni koşu",
      chartLabel:
        "Canlı eğitim loss'u ve sağlıklı referans eğrisi; altında CUSUM istatistiği ve h eşiği. Kaymayı başlatmak için öğrenme oranını artır; alarm ve spike olduğu anda işaretlenir.",
      loss: "Loss",
      reference: "Sağlıklı referans",
      cusum: "CUSUM Sₖ",
      step: "adım",
      stepLabel: "Adım",
      alarmLabel: "Alarm",
      spikeLabel: "Spike",
      alarmMark: "alarm",
      spikeMark: "spike",
      idle: "Kaydedici, şekil ekrana gelince başlar.",
      nominal: "Normal: istatistik sıfırda kalıyor, hiçbir şey tetiklenmiyor.",
      drifting: "Kayma başladı. Sₖ'nin h'ye tırmanışını izle.",
      alarmed: (step: string) => `${step}. adımda alarm. Loss henüz patlamadı.`,
      caught: (lead: number) => `Spike'tan ${lead} adım önce yakalandı.`,
      missed: "Koşu alarm vermeden patladı.",
      perBlock: "Blok başına gradyan L2 normu",
      firstMoved: (b: string) => `ilk kıpırdayan: ${b}`,
      telemetryNote:
        "Koşu simüle, dedektör gerçek. Tek yönlü bir CUSUM her adımda bir Web Worker içinde çalışıyor. Simüle edilmiş 300 normal koşuda hiç tetiklenmedi; 1,3× ile 5× arasındaki her artışta spike'tan önce tetiklendi.",
    },
  },
};

export const dictionaries: Record<Locale, Dict> = { en, tr };
