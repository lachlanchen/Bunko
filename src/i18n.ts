/** Every visible string, in the four interface languages the app offers. */

export type UILanguage = 'en' | 'zh-Hans' | 'zh-Hant' | 'ja'

export interface UICopy {
  appName: string
  tagline: string
  library: string
  shelf: string
  reading: string
  settings: string
  search: string
  searchPlaceholder: string
  noResults: string
  allLanguages: string
  chinese: string
  japanese: string
  world: string
  physics: string
  learning: string
  finance: string
  travel: string
  onDevice: string
  chapters: string
  paragraphs: string
  download: string
  downloading: string
  downloaded: string
  remove: string
  removeConfirm: string
  open: string
  continueReading: string
  start: string
  offlineReady: string
  chapterList: string
  previous: string
  next: string
  finished: string
  show: string
  layout: string
  layoutSource: string
  layoutInterlinear: string
  layoutPaired: string
  ruby: string
  rubyHint: string
  grammar: string
  grammarHint: string
  translationBubbles: string
  translationBubblesHint: string
  textSize: string
  rubySize: string
  books: string
  refreshLibrary: string
  sortBooks: string
  librarySort: Record<import('./lib/settings').LibrarySort, string>
  years: Record<'all' | 'title' | 'bce' | 'before' | 'undated' | 'exact' | 'hint' | 'circa' | 'edition', string>
  theme: string
  themePaper: string
  themeNight: string
  themeSystem: string
  serif: string
  interfaceLanguage: string
  storage: string
  storageUsed: string
  requestBook: string
  requestHint: string
  requestPlaceholder: string
  requestSend: string
  about: string
  aboutBody: string
  dictionarySources: string
  rights: string
  rightsBody: string
  loading: string
  offlineError: string
  retry: string
  back: string
  close: string
  mobileStoreTitle: string
  mobileStoreAppleBody: string
  mobileStoreAndroidBody: string
  mobileStoreAndroidPending: string
  mobileStoreAppleAction: string
  mobileStoreAndroidAction: string
  mobileStoreContinue: string
}

const en: UICopy = {
  appName: 'Bunko',
  tagline: 'Classics in three languages, with a reading above every character.',
  library: 'Library',
  shelf: 'My shelf',
  reading: 'Reading',
  settings: 'Settings',
  search: 'Search',
  searchPlaceholder: 'Title or author',
  noResults: 'Nothing here by that name.',
  allLanguages: 'All',
  chinese: 'Chinese canon',
  japanese: 'Japanese',
  world: 'World literature',
  physics: 'Physics',
  learning: 'Learning',
  finance: 'Finance',
  travel: 'Travel',
  onDevice: 'On this device',
  chapters: 'chapters',
  paragraphs: 'paragraphs',
  download: 'Download for offline',
  downloading: 'Downloading',
  downloaded: 'On this device',
  remove: 'Remove from device',
  removeConfirm: 'Remove the downloaded text? The book stays in the library.',
  open: 'Open',
  continueReading: 'Continue',
  start: 'Start reading',
  offlineReady: 'Ready to read offline',
  chapterList: 'Chapters',
  previous: 'Previous',
  next: 'Next',
  finished: 'End of the book.',
  show: 'Show',
  layout: 'Arrangement',
  layoutSource: 'Main text only',
  layoutInterlinear: 'Sentences',
  layoutPaired: 'Paragraphs',
  ruby: 'Readings',
  rubyHint: 'Furigana above kana, pinyin above hanzi.',
  grammar: 'Colour by grammar',
  grammarHint: 'Subject, predicate, object and the rest, as the generator labelled them.',
  translationBubbles: 'Comment bubbles on translations',
  translationBubblesHint: 'Open the same passage discussion from any translation.',
  textSize: 'Main text size',
  rubySize: 'Ruby size',
  books: 'books',
  refreshLibrary: 'Refresh library',
  sortBooks: 'Sort books',
  librarySort: { recent: 'Recently read', added: 'Recently added', oldest: 'Year · oldest', newest: 'Year · newest', title: 'Title', author: 'Author' },
  years: { all: 'All years', title: 'Filter by year', bce: 'BCE', before: '{n} BCE', undated: 'Undated', exact: 'Choose a year', hint: '“c.” marks an approximate date. “ed.” gives the year of the source edition.', circa: 'c. {n}', edition: '{n} ed.' },
  theme: 'Theme',
  themePaper: 'Light',
  themeNight: 'Dark',
  themeSystem: 'System',
  serif: 'Serif text',
  interfaceLanguage: 'Interface language',
  storage: 'Storage',
  storageUsed: 'used on this device',
  requestBook: 'Request a book',
  requestHint: 'Public-domain titles only. This opens a GitHub issue; nothing is sent to us.',
  requestPlaceholder: 'Which book?',
  requestSend: 'Open the request',
  about: 'About',
  aboutBody:
    'Bunko reads classics and original books in English, Chinese and Japanese, from one language to several. Downloaded books, private notes and optional dictionary packs stay on this device. Online lookups use Wiktionary; public discussions use GitHub.',
  dictionarySources: 'Dictionary sources',
  rights: 'Rights',
  rightsBody:
    'The classics are rights-audited public-domain editions. Original books and companion notes are published with the owner’s permission and source attribution; each downloadable bundle has a rights record.',
  loading: 'Loading',
  offlineError: 'Could not reach the library. Downloaded books still work.',
  retry: 'Try again',
  back: 'Back',
  close: 'Close',
  mobileStoreTitle: 'Take Bunko with you',
  mobileStoreAppleBody: 'The iPhone and iPad app is available on the App Store. Your web reader stays here whenever you prefer it.',
  mobileStoreAndroidBody: 'Bunko is available for Android on Google Play. Your web reader stays here whenever you prefer it.',
  mobileStoreAndroidPending: 'Bunko for Android is in review. Keep reading here while we wait for the public Google Play release.',
  mobileStoreAppleAction: 'Open App Store',
  mobileStoreAndroidAction: 'Open Google Play',
  mobileStoreContinue: 'Keep reading here',
}

const zhHans: UICopy = {
  ...en,
  appName: '文库',
  tagline: '三语经典，字字有音。',
  library: '书库',
  shelf: '我的书架',
  reading: '阅读',
  settings: '设置',
  search: '搜索',
  searchPlaceholder: '书名或作者',
  noResults: '没有找到这本书。',
  allLanguages: '全部',
  chinese: '中华经典',
  japanese: '日本文学',
  world: '世界文学',
  physics: '物理学',
  learning: '学习',
  finance: '财经',
  travel: '旅行',
  onDevice: '已下载',
  chapters: '章',
  paragraphs: '段',
  download: '下载以离线阅读',
  downloading: '下载中',
  downloaded: '已在本机',
  remove: '从本机删除',
  removeConfirm: '删除已下载的正文？书仍然留在书库里。',
  open: '打开',
  continueReading: '继续阅读',
  start: '开始阅读',
  offlineReady: '可离线阅读',
  chapterList: '目录',
  previous: '上一章',
  next: '下一章',
  finished: '全书完。',
  show: '显示',
  layout: '排列',
  layoutSource: '只看主文',
  layoutInterlinear: '逐句对照',
  layoutPaired: '整段对照',
  ruby: '注音',
  rubyHint: '汉字上标拼音，假名上标振假名。',
  grammar: '语法着色',
  grammarHint: '主语、谓语、宾语等，按生成时的标注。',
  translationBubbles: '译文评论气泡',
  translationBubblesHint: '从任意译文打开同一段落的讨论。',
  textSize: '正文字号',
  rubySize: '注音字号',
  books: '本书',
  refreshLibrary: '刷新书库',
  sortBooks: '书籍排序',
  librarySort: { recent: '最近阅读', added: '最新加入', oldest: '年份从早到晚', newest: '年份从晚到早', title: '书名', author: '作者' },
  years: { all: '全部年份', title: '按年份筛选', bce: '公元前', before: '公元前{n}年', undated: '年代不详', exact: '选择具体年份', hint: '按作品成书或出版年份排列。约数标有“约”，所据版本的年份标有“版”。', circa: '约{n}', edition: '{n}版' },
  theme: '主题',
  themePaper: '纸色',
  themeNight: '夜间',
  themeSystem: '跟随系统',
  serif: '衬线字体',
  interfaceLanguage: '界面语言',
  storage: '存储',
  storageUsed: '已用于本机',
  requestBook: '申请新书',
  requestHint: '仅限公共领域作品。将打开 GitHub 议题，不会发送到我们的服务器。',
  requestPlaceholder: '想读哪本书？',
  requestSend: '提交申请',
  about: '关于',
  aboutBody:
    '文库收录英、中、日文经典和原创书籍，支持单语、双语和多语阅读。已下载的书、私人笔记和可选词典包保存在本机。在线查词使用维基词典，公开讨论使用 GitHub。',
  dictionarySources: '词典来源',
  rights: '版权',
  rightsBody:
    '经典作品经过公共领域权利审核。原创书籍和课程伴读笔记经所有者授权发布，并标注来源；每个下载书包都有权利记录。',
  loading: '加载中',
  offlineError: '无法连接书库，已下载的书仍可阅读。',
  retry: '重试',
  back: '返回',
  close: '关闭',
  mobileStoreTitle: '随身阅读文库',
  mobileStoreAppleBody: 'iPhone 和 iPad 版已在 App Store 上架。也可以继续使用网页版阅读。',
  mobileStoreAndroidBody: '安卓版已在 Google Play 上架，也可以继续使用网页版阅读。',
  mobileStoreAndroidPending: '安卓版正在审核中。Google Play 正式上架前，可继续在这里阅读。',
  mobileStoreAppleAction: '前往 App Store',
  mobileStoreAndroidAction: '前往 Google Play',
  mobileStoreContinue: '继续在这里阅读',
}

const zhHant: UICopy = {
  ...zhHans,
  appName: '文庫',
  tagline: '三語經典，字字有音。',
  library: '書庫',
  shelf: '我的書架',
  reading: '閱讀',
  settings: '設定',
  search: '搜尋',
  searchPlaceholder: '書名或作者',
  noResults: '沒有找到這本書。',
  allLanguages: '全部',
  chinese: '中華經典',
  japanese: '日本文學',
  world: '世界文學',
  physics: '物理學',
  learning: '學習',
  finance: '財經',
  travel: '旅行',
  onDevice: '已下載',
  download: '下載以離線閱讀',
  downloading: '下載中',
  downloaded: '已在本機',
  remove: '從本機刪除',
  removeConfirm: '刪除已下載的正文？書仍然留在書庫裡。',
  open: '開啟',
  continueReading: '繼續閱讀',
  start: '開始閱讀',
  offlineReady: '可離線閱讀',
  chapterList: '目錄',
  previous: '上一章',
  next: '下一章',
  finished: '全書完。',
  show: '顯示',
  layout: '排列',
  layoutSource: '只看主文',
  layoutInterlinear: '逐句對照',
  layoutPaired: '整段對照',
  ruby: '注音',
  rubyHint: '漢字上標拼音，假名上標振假名。',
  grammar: '語法著色',
  grammarHint: '主語、謂語、賓語等，按生成時的標註。',
  translationBubbles: '譯文評論氣泡',
  translationBubblesHint: '從任意譯文開啟同一段落的討論。',
  textSize: '正文字號',
  rubySize: '注音字號',
  books: '本書',
  refreshLibrary: '重新整理書庫',
  sortBooks: '書籍排序',
  librarySort: { recent: '最近閱讀', added: '最新加入', oldest: '年份從早到晚', newest: '年份從晚到早', title: '書名', author: '作者' },
  years: { all: '全部年份', title: '按年份篩選', bce: '西元前', before: '西元前{n}年', undated: '年代不詳', exact: '選擇確切年份', hint: '依作品成書或出版年份排列。概略年份標有「約」，所據版本的年份標有「版」。', circa: '約{n}', edition: '{n}版' },
  theme: '主題',
  themePaper: '紙色',
  themeNight: '夜間',
  themeSystem: '跟隨系統',
  serif: '襯線字體',
  interfaceLanguage: '介面語言',
  storage: '儲存空間',
  storageUsed: '已用於本機',
  requestBook: '申請新書',
  requestHint: '僅限公共領域作品。將開啟 GitHub 議題，不會送到我們的伺服器。',
  requestPlaceholder: '想讀哪本書？',
  requestSend: '提交申請',
  about: '關於',
  aboutBody:
    '文庫收錄英、中、日文經典和原創書籍，支援單語、雙語與多語閱讀。已下載的書、私人筆記和可選詞典包儲存在本機。線上查詞使用維基詞典，公開討論使用 GitHub。',
  dictionarySources: '詞典來源',
  rights: '版權',
  rightsBody:
    '經典作品經過公共領域權利審核。原創書籍與課程伴讀筆記經所有者授權發布，並標明來源；每個下載書包都有權利記錄。',
  loading: '載入中',
  offlineError: '無法連線書庫，已下載的書仍可閱讀。',
  retry: '重試',
  back: '返回',
  close: '關閉',
  mobileStoreTitle: '隨身閱讀文庫',
  mobileStoreAppleBody: 'iPhone 與 iPad 版已在 App Store 上架，也可以繼續使用網頁版閱讀。',
  mobileStoreAndroidBody: '安卓版已在 Google Play 上架，也可以繼續使用網頁版閱讀。',
  mobileStoreAndroidPending: '安卓版正在審核中。Google Play 正式上架前，可繼續在這裡閱讀。',
  mobileStoreAppleAction: '前往 App Store',
  mobileStoreAndroidAction: '前往 Google Play',
  mobileStoreContinue: '繼續在這裡閱讀',
}

const ja: UICopy = {
  ...en,
  appName: '文庫',
  tagline: '三か国語の古典に、すべての文字へ読みを。',
  library: '書庫',
  shelf: '本棚',
  reading: '読書',
  settings: '設定',
  search: '検索',
  searchPlaceholder: '書名または著者',
  noResults: 'その名前の本は見つかりません。',
  allLanguages: 'すべて',
  chinese: '中国古典',
  japanese: '日本文学',
  world: '世界文学',
  physics: '物理学',
  learning: '学び',
  finance: 'お金',
  travel: '旅',
  onDevice: '端末にあり',
  chapters: '章',
  paragraphs: '段落',
  download: 'オフライン用にダウンロード',
  downloading: 'ダウンロード中',
  downloaded: '端末にあり',
  remove: '端末から削除',
  removeConfirm: 'ダウンロードした本文を削除しますか。本は書庫に残ります。',
  open: '開く',
  continueReading: '続きから',
  start: '読み始める',
  offlineReady: 'オフラインで読めます',
  chapterList: '目次',
  previous: '前の章',
  next: '次の章',
  finished: '本書は以上です。',
  show: '表示',
  layout: '並べ方',
  layoutSource: '本文のみ',
  layoutInterlinear: '対訳（文ごと）',
  layoutPaired: '対訳（段落ごと）',
  ruby: 'ふりがな',
  rubyHint: '漢字にはふりがな、中国語にはピンイン。',
  grammar: '文法で色分け',
  grammarHint: '主語・述語・目的語など、生成時の注記に従います。',
  translationBubbles: '訳文のコメントボタン',
  translationBubblesHint: 'どの訳文からも同じ箇所のディスカッションを開けます。',
  textSize: '文字の大きさ',
  rubySize: 'ルビの大きさ',
  books: '冊',
  refreshLibrary: 'ライブラリを更新',
  sortBooks: '本の並び順',
  librarySort: { recent: '最近読んだ順', added: '追加が新しい順', oldest: '年代の古い順', newest: '年代の新しい順', title: 'タイトル順', author: '著者順' },
  years: { all: 'すべての年代', title: '年代で絞り込む', bce: '紀元前', before: '紀元前{n}年', undated: '年代不明', exact: '年を選ぶ', hint: '作品の成立年または刊行年を表示します。推定年には「頃」、底本の刊行年には「版」が付きます。', circa: '{n}頃', edition: '{n}年版' },
  theme: 'テーマ',
  themePaper: '紙',
  themeNight: '夜',
  themeSystem: 'システム',
  serif: '明朝体',
  interfaceLanguage: '表示言語',
  storage: '保存容量',
  storageUsed: 'を使用中',
  requestBook: '本をリクエスト',
  requestHint: 'パブリックドメインの作品のみ。GitHub の issue が開きます。',
  requestPlaceholder: 'どの本を読みたいですか',
  requestSend: 'リクエストを開く',
  about: 'このアプリについて',
  aboutBody:
    '文庫では英語・中国語・日本語の古典とオリジナル書籍を、単言語から多言語まで読めます。ダウンロードした本、個人メモ、任意の辞書パックは端末に保存します。オンライン検索にはウィクショナリー、公開討論には GitHub を使います。',
  dictionarySources: '辞書の出典',
  rights: '権利',
  rightsBody:
    '古典は権利確認済みのパブリックドメイン版です。オリジナル書籍と講義の伴読ノートは所有者の許可と出典表示の下で公開され、各書籍に権利記録があります。',
  loading: '読み込み中',
  offlineError: '書庫に接続できません。ダウンロード済みの本は読めます。',
  retry: '再試行',
  back: '戻る',
  close: '閉じる',
  mobileStoreTitle: '文庫を持ち歩こう',
  mobileStoreAppleBody: 'iPhone・iPad 版は App Store で公開中です。ウェブ版でもそのまま読めます。',
  mobileStoreAndroidBody: 'Android 版は Google Play で公開中です。ウェブ版でもそのまま読めます。',
  mobileStoreAndroidPending: 'Android 版は審査中です。Google Play で公開されるまで、こちらでお読みください。',
  mobileStoreAppleAction: 'App Store を開く',
  mobileStoreAndroidAction: 'Google Play を開く',
  mobileStoreContinue: 'ここで読み続ける',
}

export const copies: Record<UILanguage, UICopy> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ja }

export const uiLanguageNames: Record<UILanguage, string> = {
  en: 'English',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
  ja: '日本語',
}

/** The label for a book language, in the reader's own interface language. */
export function languageName(lang: string, ui: UILanguage): string {
  const table: Record<string, Record<UILanguage, string>> = {
    en: { en: 'English', 'zh-Hans': '英文', 'zh-Hant': '英文', ja: '英語' },
    zh: { en: 'Simplified Chinese', 'zh-Hans': '简体中文', 'zh-Hant': '簡體中文', ja: '簡体字中国語' },
    'zh-Hans': { en: 'Simplified Chinese', 'zh-Hans': '简体中文', 'zh-Hant': '簡體中文', ja: '簡体字中国語' },
    'zh-Hant': { en: 'Traditional Chinese', 'zh-Hans': '繁体中文', 'zh-Hant': '繁體中文', ja: '繁体字中国語' },
    ja: { en: 'Japanese', 'zh-Hans': '日文', 'zh-Hant': '日文', ja: '日本語' },
    wenyan: { en: 'Classical Chinese', 'zh-Hans': '文言文', 'zh-Hant': '文言文', ja: '漢文' },
    zh_modern: { en: 'Modern Chinese (Simplified)', 'zh-Hans': '现代中文（简体）', 'zh-Hant': '現代中文（簡體）', ja: '現代中国語（簡体字）' },
    ja_modern: { en: 'Modern Japanese', 'zh-Hans': '现代日文', 'zh-Hant': '現代日文', ja: '現代日本語' },
  }
  if (table[lang]?.[ui]) return table[lang][ui]
  try { return new Intl.DisplayNames([ui], { type: 'language' }).of(lang) ?? lang } catch { return lang }
}
