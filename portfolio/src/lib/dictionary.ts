export type Locale = "en" | "tr";

/** Paragraph made of plain strings and inline links. */
export type Rich = (string | { t: string; href: string })[];

const FORESHOCK = "https://github.com/richoch-et/foreshock";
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
    lead: "I work on machine learning systems. RELIC teaches a frozen language model a fact and can take it back exactly. goodnight and Foreshock catch a training run before it fails.",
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
        " gives a frozen language model (Gemma 2 2B) a new fact and can take it back exactly. A second network reads the fact once at layer 10 and writes two things: a small int8 weight part on down_proj in layers 14 and 15 (about 57 KB total per fact) and a key that decides which questions switch it on inside the model. The base model never changes, no text enters the prompt, and no router sits in front of it.",
      ],
      [
        "These are development readings on 2,000 facts stored at once; this version's exam on untouched facts is still to come. Two limits remain open: on answers never seen in training, the network alone says about half and the ledger trains the rest (88.5% / 82.3% in another wording), and questions about a neighbouring relation open the part about two thirds of the time, giving a wrong stored answer on about a fifth. In Turkish (never trained), 68% of 823 BMIKE-53 questions get the fact.",
      ],
    ] as Rich[],
    details: "How it works, and the fine print",
    notMeasured: "—",
    runsTitle: "Catching a run before it fails",
    runs: [
      [
        { t: "goodnight", href: GOODNIGHT },
        " is the check before the run. It runs the real training script for a few minutes, names the line where the first NaN appears, measures how close the learning rate is to diverging, and reaches the checkpoint code in minutes instead of hours. It works on a single device for now.",
      ],
      [
        { t: "Foreshock", href: FORESHOCK },
        " is where the models get built: a typed graph that compiles to readable PyTorch and trains on a local GPU. Its recorder, ",
        { t: "trainscope", href: TRAINSCOPE },
        ", watches every run and names the node that broke first (95% on a 152-run fault benchmark, at 4% overhead on GPT-2 small).",
      ],
    ] as Rich[],
    figRecorder: "Fig. 2",
    figRecorderCaption: "The recorder's detector on a simulated run. Raise the learning rate and see whether the alarm comes before the spike.",
    notes: [
      "removal is exact: with all 2,000 facts removed from Gemma 2 2B, every answer matches the unedited model (100%), and the ledger's state hash depends only on what is stored.",
      "each fact takes about 57 KB and 0.11 s to write: 46,080 int8 weights on down_proj in layers 14 and 15 plus a key of at most 2,451 numbers. Of 2,000 parts, 1,998 passed in one pass; the other 2 trained in about 5 s.",
      "on 823 real questions (BMIKE-53, network parts only), recall is 97.9% directly, 96.8% in another wording and 68.0% in Turkish; two other seeds differ by at most 0.02.",
      "the last exam on untouched facts was of an earlier Qwen2.5-1.5B network, which scored 95.7% in another wording.",
    ],
    store: {
      fig: "Fig. 1",
      title: "A store you can edit.",
      body: "Add counterfactual facts, ask questions, then remove the facts again. Every answer names the entry that produced it. Remove an entry and the base model's answer comes back; empty the ledger and its hash matches the empty ledger's.",
      facts: "Facts",
      queries: "Queries",
      add: "Add",
      remove: "Remove",
      adapter: "its part",
      route: "Key",
      routed: (id: number) => `entry ${id}`,
      noMatch: "no key opened: base model",
      otherRelation: "subject stored, key stayed shut: base model",
      answer: "Answer",
      source: "Source",
      baseModel: "base model",
      hash: "State hash",
      emptyHash: "Empty ledger",
      identical: "Same as the empty ledger",
      stored: (n: number) => `${n} of 3 facts stored`,
      free: {
        title: "Ask your own question",
        body: "Load a general-purpose sentence encoder (all-MiniLM-L6-v2, standing in for RELIC's in-model keys in the browser) and ask anything in English. The stored subject is matched and masked, and the rest is compared with the entry's keys; the entry opens at or above τ, otherwise the frozen base model answers.",
        load: "Load the encoder",
        loading: (p: number) => `Loading… ${p}%`,
        size: "about 23 MB, downloaded once, runs on this device",
        error: "The encoder could not be loaded. The fixed queries above still work.",
        label: "Your question",
        placeholder: "e.g. Where is the Eiffel Tower?",
        ask: "Ask",
        route: "Key",
        routed: (id: number) => `entry ${id}`,
        noMatch: "no stored subject: base model",
        below: "subject stored, below τ: base model",
        answer: "Answer",
        baseModel: "the frozen base model answers (not simulated here)",
      },
      note: "A toy that runs in your browser: hand-written keys stand in for RELIC's in-model keys, and the answers are fixed. The write, ask, revoke and state-hash behaviour matches the ledger.",
    },
    benchFig: "Table 1",
    benchTitle: "Gemma 2 2B with 2,000 facts stored at once, in %. Development readings (entries 202 and 205), before the untouched exam.",
    benchReading: "reading",
    benchUnedited: "Unedited",
    benchRows: [
      "Says the fact on the sentence it was written with",
      "Says it in another wording",
      "Same subject, another fact: answer unchanged",
      "All facts removed: every answer is the unedited one",
    ],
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
      relic: "revocable knowledge updates for frozen language models: one-pass weight parts, in-model keys, exact removal",
      foreshock: "visual ML workbench: a typed graph compiled to readable PyTorch, local training, and diagnosis that names the node that broke first",
      trainscope: "the loss-spike flight recorder inside foreshock, still installable on its own",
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
      research: { title: "Research", desc: "RELIC and its editable store, goodnight, Foreshock and the recorder" },
      projects: { title: "Work", desc: "Every project, the live ones first" },
      contact: { title: "Contact", desc: "Email and links" },
      relic: { title: "relic repository", desc: "Open github.com/kaelvalen/relic in new tab" },
      foreshock: { title: "foreshock repository", desc: "Open github.com/richoch-et/foreshock in new tab" },
      goodnight: { title: "goodnight repository", desc: "Open github.com/kaelvalen/goodnight in new tab" },
      email: { title: "Copy email address to clipboard", desc: "mehmetardahakbilen2005@gmail.com" },
      themeLight: { title: "Switch to the day sky", desc: "The black hole as a photographic plate" },
      themeDark: { title: "Switch to the night sky", desc: "The black hole in its own light" },
      language: { title: "Türkçe'ye geç", desc: "Switch the interface language to Turkish" },
    },
  },

  diagram: {
    relic: {
      intro: "Gemma 2 2B stays frozen. A second network writes a weight part and an in-model key per fact; three operations act on the ledger.",
      opsLabel: "Ledger operations",
      ops: { add: "Write a fact", serve: "Ask a question", remove: "Revoke a fact" },
      invariant: "The base model never changes and no router sits in front of it: each key opens its own part inside the model or adds exactly zero, so removal and attribution are exact.",
      steps: {
        add: [
          { title: "Read the fact once", desc: "The frozen model processes the sentence and the second network reads its state at layer 10 in a single forward pass.", spec: "Gemma 2 2B, layer 10; ~0.11 s" },
          { title: "Write part and key", desc: "The network produces a rank-2 int8 weight part for down_proj in layers 14 and 15, plus a key that decides which questions open it.", spec: "46,080 weights + key ≤ 2,451; ~57 KB" },
          { title: "Check the write", desc: "The ledger checks that the model now says the fact and leaves other prompts alone. If one pass misses (2 of 2,000 familiar facts), the part is trained instead while keeping the key.", spec: "1,998/2,000 in one pass; fallback ~5 s" },
          { title: "Commit to the ledger", desc: "The part and key enter the ledger, updates to an existing fact are recognised, and the state hash updates from what is stored.", spec: "L ← L ∪ {(i, part, key)}; h(L)" },
        ],
        serve: [
          { title: "Score keys inside the model", desc: "Just before layer 14, every stored key reads the question's hidden state directly inside the model. No external router or second encoder runs.", spec: "before layer 14; top-1 key" },
          { title: "Open at most one part", desc: "If no key opens, the stored parts add exactly zero. If several open, only the part with the highest score acts.", spec: "none open → 0; else argmax score" },
          { title: "Answer and attribute", desc: "The frozen model finishes its forward pass with at most that one part applied, and reports which ledger entry acted.", spec: "return (f(q; θ₀ + Δ_j), j)" },
        ],
        remove: [
          { title: "Drop the entry", desc: "Revoking a fact deletes its weight part and its key from the ledger.", spec: "L ← L \\ {i}" },
          { title: "Base answer returns", desc: "With the part gone, the model answers identically to the unedited Gemma 2 2B.", spec: "2,000 of 2,000 removed facts match" },
          { title: "Verify the state hash", desc: "Because the ledger's hash is a pure function of what is stored, emptying it restores the initial hash.", spec: "h(L) = h(∅)" },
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
    lead: "Makine öğrenmesi sistemleri üzerinde çalışıyorum. RELIC dondurulmuş bir dil modeline bir olgu öğretiyor ve onu kesin olarak geri alabiliyor. goodnight ve Foreshock ise eğitimi çökmeden yakalıyor.",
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
        " dondurulmuş bir dil modeline (Gemma 2 2B) yeni bir olgu veriyor ve onu kesin olarak geri alabiliyor. İkinci bir ağ, olguyu 10. katmanda tek geçişte okuyup iki şey yazıyor: 14. ve 15. katmanlardaki down_proj için int8 bir ağırlık parçası (olgu başına toplam yaklaşık 57 KB) ve o parçayı modelin içinde hangi soruların açacağını belirleyen bir anahtar. Temel model hiç değişmiyor, prompt'a metin girmiyor ve önünde ayrı bir yönlendirici yok.",
      ],
      [
        "Bunlar aynı anda 2.000 olguyla alınan geliştirme ölçümleri; bu sürümün dokunulmamış olgulardaki sınavı henüz yapılmadı. İki sınır açık: eğitimde görülmemiş cevaplarda ağ tek başına yaklaşık yarısını söylüyor ve defter kalanları eğitiyor (farklı ifadede %88,5 / %82,3); komşu ilişki soruları ise parçayı yaklaşık üçte iki oranında açarak tümünün yaklaşık beşte birinde yanlış kayıtlı cevap veriyor. Hiç eğitilmediği Türkçede 823 BMIKE-53 sorusunun %68'inde olguya ulaşıyor.",
      ],
    ] as Rich[],
    details: "Nasıl çalışıyor, ayrıntılar",
    notMeasured: "—",
    runsTitle: "Eğitimi çökmeden yakalamak",
    runs: [
      [
        { t: "goodnight", href: GOODNIGHT },
        " eğitimden önceki kontrol. Gerçek eğitim script'ini birkaç dakika çalıştırıyor, ilk NaN'ın çıktığı satırı gösteriyor, learning rate'in ıraksamaya ne kadar yakın olduğunu ölçüyor ve checkpoint koduna saatler yerine dakikalar içinde ulaşıyor. Şimdilik tek cihazda çalışıyor.",
      ],
      [
        { t: "Foreshock", href: FORESHOCK },
        " modellerin kurulduğu yer: okunabilir PyTorch'a derlenen ve yerel GPU'da eğitilen tipli bir graph. Kayıt aracı ",
        { t: "trainscope", href: TRAINSCOPE },
        " her eğitimi izliyor ve ilk bozulan node'u adlandırıyor (152 hatalı koşuluk benchmark'ta %95, GPT-2 small'da %4 adım yükü).",
      ],
    ] as Rich[],
    figRecorder: "Şekil 2",
    figRecorderCaption: "Kayıt aracının dedektörü simüle bir eğitimde. Learning rate'i yükselt, alarmın spike'tan önce gelip gelmediğine bak.",
    notes: [
      "silmek kesin: Gemma 2 2B'deki 2.000 olgunun tamamı silindiğinde her cevap düzenlenmemiş modelle birebir aynı (%100); defterin durum özeti yalnızca saklananların fonksiyonu.",
      "her olgu yaklaşık 57 KB ve 0,11 s: 14. ve 15. katmanlardaki down_proj üzerinde 46.080 int8 ağırlık ve en fazla 2.451 sayılık anahtar. 2.000 parçanın 1.998'i tek geçişte geçti; kalan 2'si yaklaşık 5 saniyede eğitildi.",
      "823 gerçek soruda (BMIKE-53, yalnızca ağ parçaları) doğrudan %97,9, farklı ifadede %96,8 ve Türkçede %68,0; iki farklı seed en fazla 0,02 oynuyor.",
      "dokunulmamış olgulardaki son sınav daha eski bir Qwen2.5-1.5B ağında alındı ve farklı ifadede %95,7 verdi.",
    ],
    store: {
      fig: "Şekil 1",
      title: "Düzenlenebilir bir depo.",
      body: "Karşı-olgusal (counterfactual) bilgiler ekle, sorular sor, ardından bu bilgileri sil. Her cevap, onu üreten kaydı gösteriyor. Bir kaydı sildiğinde temel modelin cevabı geri geliyor; defter boşaldığında durum özeti (hash), boş defterin özetiyle birebir aynı oluyor.",
      facts: "Olgular",
      queries: "Sorular",
      add: "Ekle",
      remove: "Sil",
      adapter: "parçası",
      route: "Anahtar",
      routed: (id: number) => `kayıt ${id}`,
      noMatch: "açılan anahtar yok: temel model",
      otherRelation: "özne kayıtlı, anahtar kapalı kaldı: temel model",
      answer: "Cevap",
      source: "Kaynak",
      baseModel: "temel model",
      hash: "Durum özeti",
      emptyHash: "Boş defter",
      identical: "Boş defterle aynı",
      stored: (n: number) => `3 olgudan ${n} tanesi kayıtlı`,
      free: {
        title: "Kendi sorunu sor",
        body: "Genel amaçlı bir cümle kodlayıcısı (all-MiniLM-L6-v2; tarayıcıda RELIC'in model içi anahtarlarının yerine) yükle ve İngilizce istediğini sor. Kayıtlı özne bulunup maskeleniyor, kalan kısım kaydın anahtarlarıyla karşılaştırılıyor; τ ve üzerinde kayıt açılıyor, aksi halde dondurulmuş temel model cevaplıyor.",
        load: "Kodlayıcıyı yükle",
        loading: (p: number) => `Yükleniyor… %${p}`,
        size: "yaklaşık 23 MB, bir kez iner, bu cihazda çalışır",
        error: "Kodlayıcı yüklenemedi. Yukarıdaki sabit sorgular yine çalışıyor.",
        label: "Sorunuz",
        placeholder: "ör. Where is the Eiffel Tower?",
        ask: "Sor",
        route: "Anahtar",
        routed: (id: number) => `kayıt ${id}`,
        noMatch: "kayıtlı özne yok: temel model",
        below: "özne kayıtlı, τ altında: temel model",
        answer: "Cevap",
        baseModel: "dondurulmuş temel model cevaplar (burada simüle edilmiyor)",
      },
      note: "Tarayıcında çalışan basit bir model: elle yazılmış anahtarlar RELIC'in model içi anahtarlarının yerini tutuyor ve cevaplar sabit. Yazma, sorma, silme ve durum özeti mantığı defterle aynı.",
    },
    benchFig: "Tablo 1",
    benchTitle: "Gemma 2 2B, aynı anda 2.000 olguyla, %. Geliştirme ölçümleri (kayıt 202 ve 205), dokunulmamış sınav öncesi.",
    benchReading: "ölçüm",
    benchUnedited: "Düzenlenmemiş",
    benchRows: [
      "Yazıldığı cümlede olguyu söylüyor",
      "Farklı ifadede söylüyor",
      "Aynı özne, başka olgu: cevap değişmiyor",
      "Tüm olgular silinince: her cevap temel modelle aynı",
    ],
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
      relic: "dondurulmuş dil modelleri için geri alınabilir bilgi güncelleme: tek geçişli ağırlık parçaları, model içi anahtarlar, kesin silme",
      foreshock: "görsel ML tezgâhı: okunabilir PyTorch'a derlenen tipli bir graph, yerel eğitim ve ilk bozulan node'u gösteren teşhis",
      trainscope: "foreshock'un içindeki loss spike kara kutusu; tek başına da kurulabiliyor",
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
      research: { title: "Araştırma", desc: "RELIC ve düzenlenebilir deposu, goodnight, Foreshock ve kayıt aracı" },
      projects: { title: "İşler", desc: "Bütün projeler, önce yaşayanlar" },
      contact: { title: "İletişim", desc: "E-posta ve bağlantılar" },
      relic: { title: "relic deposu", desc: "github.com/kaelvalen/relic adresini yeni sekmede aç" },
      foreshock: { title: "foreshock deposu", desc: "github.com/richoch-et/foreshock adresini yeni sekmede aç" },
      goodnight: { title: "goodnight deposu", desc: "github.com/kaelvalen/goodnight adresini yeni sekmede aç" },
      email: { title: "E-posta adresini panoya kopyala", desc: "mehmetardahakbilen2005@gmail.com" },
      themeLight: { title: "Gündüz gökyüzüne geç", desc: "Kara delik, fotoğraf plakası olarak" },
      themeDark: { title: "Gece gökyüzüne geç", desc: "Kara delik, kendi ışığında" },
      language: { title: "Switch to English", desc: "Arayüz dilini İngilizce yap" },
    },
  },

  diagram: {
    relic: {
      intro: "Gemma 2 2B dondurulmuş halde kalıyor. İkinci bir ağ her olgu için bir ağırlık parçası ve model içi anahtar yazıyor; defter üzerinde üç işlem tanımlı.",
      opsLabel: "Defter işlemleri",
      ops: { add: "Olgu yaz", serve: "Soru sor", remove: "Olgu sil" },
      invariant: "Temel model hiç değişmiyor ve önünde bir yönlendirici yok: her anahtar modelin içinde ya kendi parçasını açıyor ya da tam olarak sıfır ekliyor; bu yüzden silme ve kaynak gösterme kesin.",
      steps: {
        add: [
          { title: "Olguyu bir kez oku", desc: "Dondurulmuş model cümleyi işliyor; ikinci ağ 10. katmandaki gizli durumu tek ileri geçişte okuyor.", spec: "Gemma 2 2B, 10. katman; ~0,11 s" },
          { title: "Parça ve anahtar yaz", desc: "Ağ, 14. ve 15. katmanlardaki down_proj için rank-2 int8 bir ağırlık parçası ve hangi soruların onu açacağını belirleyen bir anahtar üretiyor.", spec: "46.080 ağırlık + anahtar ≤ 2.451; ~57 KB" },
          { title: "Yazımı denetle", desc: "Defter, modelin olguyu söylediğini ve başka prompt'ları bozmadığını denetliyor. Tek geçiş kaçırırsa (2.000 tanıdık olgudan 2'si) anahtar korunup parça eğitiliyor.", spec: "1.998/2.000 tek geçişte; yedek ~5 s" },
          { title: "Deftere kaydet", desc: "Parça ve anahtar deftere ekleniyor, mevcut bir olgunun güncellenmesi tanınıyor ve durum özeti saklananlardan yeniden hesaplanıyor.", spec: "L ← L ∪ {(i, parça, anahtar)}; h(L)" },
        ],
        serve: [
          { title: "Anahtarları modelde puanla", desc: "14. katmandan hemen önce, saklanan her anahtar sorunun gizli durumunu doğrudan model içinde okuyor. Dışarıda bir yönlendirici ya da ikinci kodlayıcı çalışmıyor.", spec: "14. katmandan önce; en yüksek 1 anahtar" },
          { title: "En fazla bir parça aç", desc: "Hiçbir anahtar açılmazsa parçalar tam olarak sıfır ekliyor. Birden fazlası açılırsa yalnızca en yüksek puanlı parça devreye giriyor.", spec: "açık yok → 0; yoksa en yüksek puan" },
          { title: "Yanıtla ve kaynağı göster", desc: "Dondurulmuş model en fazla o tek parçayla geçişi tamamlıyor ve hangi defter kaydının devreye girdiğini bildiriyor.", spec: "return (f(q; θ₀ + Δ_j), j)" },
        ],
        remove: [
          { title: "Kaydı kaldır", desc: "Bir olguyu geri almak, ağırlık parçasını ve anahtarını defterden silmek demek.", spec: "L ← L \\ {i}" },
          { title: "Temel cevap geri döner", desc: "Parça gidince model, düzenlenmemiş Gemma 2 2B ile birebir aynı cevabı veriyor.", spec: "silinen 2.000 olgunun 2.000'i eşleşir" },
          { title: "Durum özetini doğrula", desc: "Defterin özeti yalnızca saklananların fonksiyonu olduğu için, defter boşaldığında başlangıç özeti birebir geri gelir.", spec: "h(L) = h(∅)" },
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
