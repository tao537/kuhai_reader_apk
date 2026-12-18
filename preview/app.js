/* 苦海阅读 · Web/PWA 预览逻辑（纯前端演示，不联网抓取任何第三方内容） */
(function () {
  'use strict';

  // ---------- 数据：原创示例 + 公版名篇（公版文本用于离线演示） ----------
  const CATALOG = [
    {
      id: 'shj', title: '山海小记', author: '苦海原创', source: '内置轻小说源 · 示例', group: 'novel', cover: 'cv-1',
      tags: ['原创', '轻小说', '航海'], desc: '雾港的少年阿岚在旧书摊得到一张残缺海图，图上标着一座会随潮汐移动的小岛。',
      chapters: [
        { title: '第一章 雾港', paras: [
          '雾港的清晨总是从潮声开始的。潮水退去的时候，礁石间会留下许多亮晶晶的小东西，贝壳、碎玻璃、还有被海水磨圆的旧铜片。阿岚每天都会沿着堤岸走一遍，把它们一一拾起来，放进口袋里。',
          '镇上的人说，雾港之所以叫雾港，是因为一年里有半年都笼在雾里。渡船鸣着低沉的汽笛从雾中穿出，又很快消失在另一片雾中，像一封寄错了地方的信。阿岚却喜欢这样的早晨，雾把远处的山和海连在一起，让人分不清哪里是岸，哪里是远方。',
          '那天他在旧书摊最底层的木箱里翻到一本没有封皮的手记。纸页泛黄，边角被海水浸得发皱，里面夹着一张折了四折的海图。图上用褪色的蓝墨水画着蜿蜒的航线，尽头标了三个字：回声岛。',
          '摊主是个戴旧毡帽的老人，正就着煤油灯修补一本潮汐年鉴。他抬眼看了看阿岚手里的海图，慢慢说：“这张图啊，是我父亲留下的。他说回声岛不在固定的地方，潮水往哪边走，它就往哪边挪半里。”',
          '阿岚把海图翻到背面，发现角落还有一行更小的字：“循着退潮的第三声响钟，向东南行。”他抬头想问些什么，老人已经低下头去，煤油灯的火苗在风里晃了一下，像有人在很远的地方眨了一次眼。'
        ]},
        { title: '第二章 旧图', paras: [
          '回到家里，阿岚把海图铺在木桌上，用四个茶杯压住四角。窗外雾气贴着玻璃流动，屋里的灯显得格外温暖。他拿铅笔在纸上比划，试着把图上的航线和熟悉的航道对上，却发现图里标出的几处礁石，在镇上的航海志里根本找不到。',
          '爷爷坐在藤椅上削竹篾，听他说完，手里的刀停了一停。“回声岛的事，你太爷爷也提过。”爷爷说，“那年他们出海，确实遇上了大雾，也听见了钟声。可等雾散了，船还在原地，谁也没见过什么岛。”',
          '“那他们为什么都说听见钟声？”阿岚问。爷爷把削好的竹篾递给他在手里掂了掂，笑道：“海上的声音最会骗人。有时候是浮标，有时候是别的船，有时候只是你自己心里太想听见什么。”',
          '夜深了，雾里果然传来一阵低沉的响声，一下，两下，不紧不慢。阿岚推开窗，潮水正在退，礁石一排排露出黑色的脊背。他数着那声音，数到第三下的时候，远处海面上浮起一点极淡的光。',
          '他忽然想起海图背面的那行小字，心口跳得厉害。桌上的旧手记被夜风吹开一页，上面画着一只很简略的小船，船头朝着东南，旁边注着两个字：轻舟。'
        ]},
        { title: '第三章 潮声', paras: [
          '第二天天还没亮，阿岚就把爷爷那条闲置的小木船推到了浅滩。船不大，船舷的蓝漆掉了大半，露出底下温润的木色。他带上淡水、干粮、海图和一支旧手电，解开缆绳的时候，手心里全是汗。',
          '退潮的水流比想象中更急。小船几乎不用划，就被一股温柔而坚定的力量推着，穿过一排排礁石，朝着东南方向滑去。雾气在船边分开又合拢，岸上的灯一盏盏退成模糊的光点，最后只剩下潮声。',
          '不知过了多久，前方雾中隐约出现一道竖直的光柱，一明一灭，像有人在缓慢地呼吸。阿岚屏住气，把船桨轻轻放低。光柱扫过来的时候，他看见一座低矮的航标灯立在礁石上，灯座是用旧船板拼成的，上面密密麻麻刻着许多名字。',
          '他伸手摸了摸其中几个名字，指尖触到潮湿的木纹。最下面一行刻得最新，字迹却不属于任何他认识的人：“愿后来的人，都能找到自己的岸。”旁边的缝隙里，塞着半张发脆的纸片，展开一看，正是同一张回声岛海图的另一半。',
          '潮水在这里转了个弯，发出悠长的回响，像一口看不见的钟。阿岚把两半海图并在一起，中间的断口严丝合缝，原本残缺的航线终于完整地连了起来，指向的地方，竟然是雾港码头后面那座再普通不过的小山。'
        ]},
        { title: '第四章 灯影', paras: [
          '回程的路上，雾渐渐薄了。太阳从云层后面露出一道边，海面被照成一片晃动的金色。阿岚没有直接回家，他把船拴在码头，沿着石阶一路走上镇后的小山，手心里紧紧攥着那两张拼好的海图。',
          '山顶只有一座废弃的石头小屋，屋顶塌了一半，墙上爬满耐盐的藤蔓。阿岚绕到小屋后面，在杂草间找到一块方形的石板。石板中央凿着一个浅浅的圆槽，大小刚好能放下他捡来的那些旧铜片。',
          '他把口袋里的铜片一枚枚摆进圆槽，铜片边缘的缺口彼此咬合，竟拼出了一幅完整的浮雕：海浪之上，一叶轻舟正朝着初升的太阳驶去。最底下一行刻着很小的字，是雾港最早一代守灯人的名字。',
          '阿岚忽然明白了。所谓回声岛，也许从来不是一座真正的岛。那些守灯人把自己听过、想过、错过的东西留在了海上，潮水一遍遍把它们送回来，等着某个愿意早起、愿意循着钟声出发的人去听见。',
          '下山的时候，镇上的灯次第亮了起来。阿岚远远望见爷爷坐在门口的藤椅上，朝他的方向抬了抬手。他把海图仔细叠好，贴身放进衣袋，脚步比来时轻快了许多。'
        ]},
        { title: '第五章 归航', paras: [
          '那年夏天，阿岚开始跟着爷爷学修船。刨花卷曲着落在地上，桐油的气味混着海风，慢慢渗进他的袖口。他把那张拼好的海图裱了起来，挂在修船铺最里面的墙上，来的人问起，他就从头讲一遍。',
          '有人笑他傻，说哪有什么会移动的岛。阿岚也不争辩，只是把修好的小船重新刷上蓝漆，在船头添了一盏小小的灯。每天傍晚收工后，他都会划着船到港口外转一圈，把漂在水面上的浮木和垃圾捞回来。',
          '秋天的一个清晨，雾又浓了起来。阿岚在堤岸上拾到一只玻璃瓶，瓶口用蜡封着，里面卷着一张陌生的纸条。纸条上写着：“谢谢你的灯。我在雾里看见了岸。”没有落款，字迹歪歪扭扭，像是小孩子写的。',
          '他把纸条夹进那本没有封皮的手记里，和旧海图放在一起。潮声从窗外涌进来，一下，两下，不紧不慢。阿岚忽然觉得，或许每个人心里都有一座回声岛，只是有的人听见了，有的人还没来得及出发。',
          '雾港的日子照旧一天天过去。渡船依旧鸣着笛穿出晨雾，又消失在更远的地方。只是从那以后，码头尽头的木桩上，多了一盏每天天黑准时亮起的小灯。'
        ]}
      ]
    },
    {
      id: 'xhyh', title: '星海夜航', author: '苦海原创', source: '内置轻小说源 · 示例', group: 'novel', cover: 'cv-2',
      tags: ['原创', '科幻', '治愈'], desc: '一艘负责回收旧卫星的夜航船，收到了一段来自二十年前的休眠广播。',
      chapters: [
        { title: '第一章 夜航船', paras: [
          '凌晨两点，夜航船「拾光号」从轨道维修站缓缓滑出。它的工作很简单：回收那些早已失联的旧卫星，把它们拆解、分类，送回地面。船上只有三名船员，林栖负责导航，也负责在漫长的夜里听广播。',
          '公开频道里大多是电流噪声，偶尔混进几段气象观测站自动循环的播报。林栖习惯了这种背景音，它像海边的潮声，让人确认自己还处在某个轨道上，还在朝某个方向移动。',
          '那天夜里，噪声里忽然浮出一段很轻的女声。她说：“今天是第二百一十七天，舷窗外能看到三颗很亮的星。如果有人听见，请替我们记住它们的顺序。”声音停了几秒，又从头开始，循环往复。',
          '林栖调出信号来源，屏幕上跳出一行旧编号。那是一颗二十年前就停止工作的气象卫星，按计划半个月后就会被「拾光号」回收。她盯着那行编号看了很久，把这段广播单独存了下来。',
          '第二天交班的时候，她把录音放给船长听。船长端着咖啡听完，沉默了一会儿，说：“先别删。回收之前，看看能不能把完整的数据带回来。”'
        ]},
        { title: '第二章 休眠广播', paras: [
          '接下来的几个夜晚，林栖一有空就监听那个频段。广播的内容每天都不一样，像一本被风翻动的日记。女声讲她种在舱里的豆苗，讲轨道上日出时地球边缘的一圈蓝光，讲她给每颗星起的名字。',
          '时间戳显示，这些录音录制于二十年前，那时这颗卫星还正常运行。记录在第四百天忽然中断，最后一条只有短短一句：“能源不够了，我们决定让系统休眠。如果有人来，请把歌放完。”',
          '“我们”是谁？林栖翻遍了旧档案，只查到一条简短的说明：该卫星曾参与一项面向偏远地区的太空教育实验，搭载了一台学生制作的小型发射机。参与者的名单在数据迁移时遗失了。',
          '第三晚，林栖在循环广播的末尾发现了一段极弱的副载波。她花了半夜时间写解码脚本，终于还原出一个不到两分钟的音乐文件。那是一首很简单的钢琴曲，旋律算不上熟练，却像有人在很认真地把一句话说完。',
          '她把耳机分给另外两名船员。驾驶舱里安静下来，只有星图在屏幕上缓慢转动。一曲终了，船长放下耳机，轻轻敲了敲控制台：“回收计划照旧。但这首歌，得让它放完。”'
        ]},
        { title: '第三章 三颗星', paras: [
          '回收作业安排在返航前一天。机械臂稳稳抱住那颗锈迹斑斑的卫星时，林栖透过舷窗看见它的太阳能板只剩下一半，另一半已经黑透，像一只合拢了很久的眼睛。',
          '卫星的内部存储比预想中保存得更好。数据导出的那一刻，控制台跳出一个从未见过的目录，里面整整齐齐排着四百多段音频，还有一个名为“给后来的人”的文本文件。',
          '文件很短。她说她们的实验站在一次设备故障后失去了联系，能源只够维持最低限度的广播。她们不知道会不会有人听见，但还是决定把想说的话录下来，留在轨道上。“星星的顺序是：东方一颗，稍暗的一颗，最后是最亮的那颗。我们给它们起名叫回家、等候、和再见。”',
          '返航途中，林栖把那段钢琴曲接进了公共频道。地球的弧线在前方慢慢展开，晨昏线像一条温柔的海岸。她想起广播里那些琐碎的日常，忽然觉得二十年的距离并没有想象中那么远。',
          '回到地面后，林栖把完整的录音和那首曲子交给了太空教育档案室。档案室后来找到了一届早已毕业的学生名单，其中一栏写着那个实验小组的名字，一共五个人。名单旁边有一张小小的合影，照片上的少年们挤在一起，笑得很亮。',
          '那年冬天，档案室在展览入口循环播放了那段钢琴曲。展板最后一行是林栖替他们补上的话：“我们听见了。三颗星，都在。”'
        ]}
      ]
    },
    {
      id: 'taohua', title: '桃花源记', author: '陶渊明（东晋）', source: '公版书库', group: 'public', cover: 'cv-3',
      tags: ['公版', '古文', '名篇'], desc: '武陵渔人缘溪而行，忽逢桃花林，由此走进一个与世隔绝的世界。',
      chapters: [
        { title: '桃花源记', paras: [
          '晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。忽逢桃花林，夹岸数百步，中无杂树，芳草鲜美，落英缤纷。渔人甚异之，复前行，欲穷其林。',
          '林尽水源，便得一山，山有小口，仿佛若有光。便舍船，从口入。初极狭，才通人。复行数十步，豁然开朗。土地平旷，屋舍俨然，有良田、美池、桑竹之属。阡陌交通，鸡犬相闻。其中往来种作，男女衣着，悉如外人。黄发垂髫，并怡然自乐。',
          '见渔人，乃大惊，问所从来。具答之。便要还家，设酒杀鸡作食。村中闻有此人，咸来问讯。自云先世避秦时乱，率妻子邑人来此绝境，不复出焉，遂与外人间隔。问今是何世，乃不知有汉，无论魏晋。此人一一为具言所闻，皆叹惋。余人各复延至其家，皆出酒食。停数日，辞去。此中人语云：“不足为外人道也。”',
          '既出，得其船，便扶向路，处处志之。及郡下，诣太守，说如此。太守即遣人随其往，寻向所志，遂迷，不复得路。',
          '南阳刘子骥，高尚士也，闻之，欣然规往。未果，寻病终。后遂无问津者。'
        ]}
      ]
    },
    {
      id: 'guancanghai', title: '观沧海', author: '曹操（东汉）', source: '公版书库', group: 'public', cover: 'cv-4',
      tags: ['公版', '古诗', '沧海'], desc: '东临碣石，以观沧海。日月之行，若出其中。',
      chapters: [
        { title: '观沧海', paras: [
          '东临碣石，以观沧海。',
          '水何澹澹，山岛竦峙。',
          '树木丛生，百草丰茂。',
          '秋风萧瑟，洪波涌起。',
          '日月之行，若出其中；',
          '星汉灿烂，若出其里。',
          '幸甚至哉，歌以咏志。'
        ]}
      ]
    },
    {
      id: 'loushiming', title: '陋室铭', author: '刘禹锡（唐）', source: '公版书库', group: 'public', cover: 'cv-5',
      tags: ['公版', '古文', '铭文'], desc: '山不在高，有仙则名。水不在深，有龙则灵。',
      chapters: [
        { title: '陋室铭', paras: [
          '山不在高，有仙则名。水不在深，有龙则灵。斯是陋室，惟吾德馨。',
          '苔痕上阶绿，草色入帘青。谈笑有鸿儒，往来无白丁。可以调素琴，阅金经。无丝竹之乱耳，无案牍之劳形。',
          '南阳诸葛庐，西蜀子云亭。孔子云：何陋之有？'
        ]}
      ]
    },
    {
      id: 'xiaoshitan', title: '小石潭记（节选）', author: '柳宗元（唐）', source: '公版书库', group: 'public', cover: 'cv-6',
      tags: ['公版', '古文', '山水'], desc: '从小丘西行百二十步，隔篁竹，闻水声，如鸣珮环。',
      chapters: [
        { title: '小石潭记', paras: [
          '从小丘西行百二十步，隔篁竹，闻水声，如鸣珮环，心乐之。伐竹取道，下见小潭，水尤清冽。全石以为底，近岸，卷石底以出，为坻，为屿，为嵁，为岩。青树翠蔓，蒙络摇缀，参差披拂。',
          '潭中鱼可百许头，皆若空游无所依，日光下澈，影布石上。佁然不动，俶尔远逝，往来翕忽，似与游者相乐。',
          '潭西南而望，斗折蛇行，明灭可见。其岸势犬牙差互，不可知其源。',
          '坐潭上，四面竹树环合，寂寥无人，凄神寒骨，悄怆幽邃。以其境过清，不可久居，乃记之而去。'
        ]}
      ]
    },
    {
      id: 'manga1', title: '海风四格', author: '苦海原创', source: '内置漫画源 · 示例', group: 'manga', type: 'manga', cover: 'cv-7',
      tags: ['原创', '漫画', '航海'], desc: '原创两格漫画示例：深夜海面、小船与灯塔，演示单页 / 双页翻页与竖向滚动。',
      mangaPages: [
        { panels: [
          { kind: 0, caption: '第一格　夜里，海面像一块深蓝的玻璃。' },
          { kind: 1, caption: '第二格　阿岚把小船推离了岸。' }
        ]},
        { panels: [
          { kind: 2, caption: '第三格　灯塔的光扫过船舷。' },
          { kind: 3, caption: '第四格　浪头轻轻托起了船。' }
        ]},
        { panels: [
          { kind: 4, caption: '第五格　天边浮起第一线晨光。' },
          { kind: 5, caption: '第六格　海底的鱼群也醒了。' }
        ]}
      ]
    }
  ];

  const DEFAULT_SHELF = ['shj', 'taohua', 'manga1'];
  const FALLBACK_ADS = { adEnabled: false, provider: 'none', testBannerText: '测试广告位 · 占位展示，不请求任何广告网络', adUnitIds: { banner: '', interstitial: '', native: '', splash: '' } };
  const FALLBACK_VERSION = { latest: { versionName: '10.0-kuhai.1', versionCode: 100000, publishedAt: '2026-12-17' }, license: 'GPL-3.0' };

  // ---------- 持久化 ----------
  const KEY = 'kuhai_preview_v1';
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function saveStore() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore quota */ }
  }
  const store = loadStore();
  store.imported = Array.isArray(store.imported) ? store.imported : [];
  store.shelfIds = Array.isArray(store.shelfIds) ? store.shelfIds : DEFAULT_SHELF.slice();
  store.progress = store.progress && typeof store.progress === 'object' ? store.progress : {};
  store.settings = Object.assign({ fontSize: 18, rtheme: 'paper', doublePage: false }, store.settings || {});
  /* 漫画排版：single 单页 / double 双页 / scroll 竖滚；旧数据从 doublePage 迁移 */
  if (!['single', 'double', 'scroll'].includes(store.settings.mangaMode)) {
    store.settings.mangaMode = store.settings.doublePage ? 'double' : 'single';
  }
  store.settings.doublePage = store.settings.mangaMode === 'double';
  store.bookmarks = store.bookmarks || {};
  store.previewAds = !!store.previewAds;

  const state = {
    tab: 'shelf', query: '', source: 'all',
    currentBook: null, chapter: 0, page: 0, pages: 1, pageRatio: 0,
    adsConfig: FALLBACK_ADS, versionInfo: FALLBACK_VERSION, adDismissed: false
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function mangaMode() { return store.settings.mangaMode || 'single'; }
  function allBooks() { return store.imported.concat(CATALOG); }
  function getBook(id) { return allBooks().find((b) => b.id === id) || null; }
  function isManga(book) { return book && book.type === 'manga'; }

  // ---------- toast ----------
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1900);
  }

  // ---------- 封面 ----------
  function coverHtml(book, extraClass) {
    return '<div class="book-cover ' + book.cover + ' ' + (extraClass || '') + '">'
      + '<span class="bc-cat">' + esc(book.source.replace(' · 示例', '')) + '</span>'
      + (book.group === 'public' ? '<span class="bc-badge">公版</span>' : '')
      + '<span class="bc-title">' + esc(book.title) + '</span></div>';
  }

  function progressOf(book) {
    const p = store.progress[book.id];
    if (!p) return 0;
    return clamp(Math.round(p.percent || 0), 0, 100);
  }
  function chapterCount(book) {
    if (isManga(book)) return Math.ceil(book.mangaPages.length / (mangaMode() === 'double' ? 2 : 1));
    return book.chapters.length;
  }

  // ---------- 书架 ----------
  function renderShelf() {
    const ids = store.shelfIds.filter((id) => getBook(id));
    const grid = $('#shelf-grid');
    $('#shelf-count').textContent = ids.length + ' 本';
    if (!ids.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">书架还是空的，去「发现」挑一本，或导入本地 TXT。</div>';
    } else {
      grid.innerHTML = ids.map((id) => {
        const b = getBook(id);
        const pct = progressOf(b);
        const imported = store.imported.some((x) => x.id === id);
        return '<div class="book-card' + (imported ? ' imported' : '') + '" data-book="' + b.id + '" role="button" tabindex="0">'
          + (imported ? '<button class="book-del" data-del="' + b.id + '" aria-label="移出书架">×</button>' : '')
          + coverHtml(b)
          + '<div class="book-meta"><strong>' + esc(b.title) + '</strong><span>' + esc(b.author) + '</span></div>'
          + '<div class="book-progress"><i style="width:' + pct + '%"></i></div></div>';
      }).join('');
    }
    $$('#shelf-grid .book-card').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-del]')) {
          const id = e.target.closest('[data-del]').dataset.del;
          store.imported = store.imported.filter((x) => x.id !== id);
          store.shelfIds = store.shelfIds.filter((x) => x !== id);
          saveStore(); renderShelf(); renderDiscover(); toast('已移出书架');
          return;
        }
        openReader(getBook(el.dataset.book));
      });
    });
    renderContinue();
  }

  function renderContinue() {
    const wrap = $('#continue-wrap');
    const ids = store.shelfIds.filter((id) => getBook(id));
    if (!ids.length) { wrap.innerHTML = ''; return; }
    let best = null, bestT = -1;
    ids.forEach((id) => {
      const p = store.progress[id];
      if (p && (p.updatedAt || 0) > bestT) { bestT = p.updatedAt || 0; best = { id, p }; }
    });
    if (!best) best = { id: ids[0], p: { chapter: 0, page: 0, percent: 0 } };
    const b = getBook(best.id);
    const pct = clamp(Math.round(best.p.percent || 0), 0, 100);
    const chTitle = isManga(b) ? '第 ' + ((best.p.page || 0) + 1) + ' 页' : (b.chapters[best.p.chapter || 0] || b.chapters[0]).title;
    wrap.innerHTML = '<div class="continue-card" id="continue-card" role="button" tabindex="0">'
      + '<div class="cc-kicker">继续阅读</div>'
      + '<div class="cc-title">' + esc(b.title) + '</div>'
      + '<div class="cc-sub">' + esc(b.author) + ' · ' + esc(chTitle) + '</div>'
      + '<div class="cc-progress"><i style="width:' + pct + '%"></i></div>'
      + '<div class="cc-foot"><span>已读 ' + pct + '%</span><span class="cc-go">接着读 ›</span></div></div>';
    $('#continue-card').addEventListener('click', () => openReader(b, best.p));
  }

  // ---------- 发现 ----------
  function sourceChips() {
    const list = [
      { key: 'all', label: '全部', count: CATALOG.length },
      { key: 'novel', label: '轻小说示例', count: CATALOG.filter((b) => b.group === 'novel').length },
      { key: 'manga', label: '漫画示例', count: CATALOG.filter((b) => b.group === 'manga').length },
      { key: 'public', label: '公版书库', count: CATALOG.filter((b) => b.group === 'public').length }
    ];
    $('#source-chips').innerHTML = list.map((c) => '<button class="chip' + (state.source === c.key ? ' on' : '') + '" data-src="' + c.key + '">' + c.label + ' <b>' + c.count + '</b></button>').join('');
    $$('#source-chips .chip').forEach((el) => el.addEventListener('click', () => { state.source = el.dataset.src; renderDiscover(); }));
  }

  function filteredBooks() {
    const q = state.query.trim().toLowerCase();
    return CATALOG.filter((b) => {
      if (state.source !== 'all' && b.group !== state.source) return false;
      if (!q) return true;
      return [b.title, b.author, b.source, b.desc].concat(b.tags || []).join(' ').toLowerCase().indexOf(q) >= 0;
    });
  }

  function renderDiscover() {
    sourceChips();
    const list = filteredBooks();
    $('#search-clear').hidden = !state.query;
    $('#result-count').textContent = state.query
      ? '找到 ' + list.length + ' 个结果 · 关键词「' + state.query + '」'
      : '共 ' + list.length + ' 个示例条目（内置源搜索在原生端实时联网）';
    const box = $('#catalog-list');
    if (!list.length) {
      box.innerHTML = '<div class="empty">没有找到匹配的内容<br/>试试「海」「公版」「原创」或清空关键词</div>';
      return;
    }
    box.innerHTML = list.map((b) => {
      const inShelf = store.shelfIds.indexOf(b.id) >= 0;
      return '<div class="cat-item" data-open="' + b.id + '">'
        + '<div class="cat-cover ' + b.cover + '"><span>' + esc(b.title) + '</span></div>'
        + '<div class="cat-info"><strong>' + esc(b.title) + '</strong>'
        + '<p>' + esc(b.author) + ' · ' + esc(b.source) + ' — ' + esc(b.desc) + '</p>'
        + '<div class="cat-tags">' + (b.tags || []).map((t) => '<span class="tag">' + esc(t) + '</span>').join('') + '</div></div>'
        + '<button class="cat-add" data-add="' + b.id + '" aria-label="' + (inShelf ? '已在书架' : '加入书架') + '">' + (inShelf ? '✓' : '＋') + '</button></div>';
    }).join('');
    $$('#catalog-list .cat-item').forEach((el) => {
      el.addEventListener('click', (e) => {
        const addBtn = e.target.closest('[data-add]');
        if (addBtn) {
          addToShelf(addBtn.dataset.add);
          renderDiscover();
          return;
        }
        openDetail(el.dataset.open);
      });
    });
  }

  function addToShelf(id) {
    if (store.shelfIds.indexOf(id) < 0) {
      store.shelfIds.unshift(id);
      saveStore(); renderShelf();
      toast('已加入书架');
    } else {
      toast('已在书架中');
    }
  }

  function openDetail(id) {
    const b = getBook(id);
    if (!b) return;
    const inShelf = store.shelfIds.indexOf(id) >= 0;
    $('#detail-sheet').innerHTML = '<div class="sheet-handle"></div>'
      + '<div class="sheet-book"><div class="sheet-cover ' + b.cover + '"><span>' + esc(b.title) + '</span></div>'
      + '<div class="sheet-info"><h3>' + esc(b.title) + '</h3><p class="by">' + esc(b.author) + ' · ' + esc(b.source) + '</p>'
      + '<div class="cat-tags">' + (b.tags || []).map((t) => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>'
      + '<p>' + esc(b.desc) + '</p></div></div>'
      + '<div class="sheet-actions"><button class="btn btn-ghost" id="detail-add">' + (inShelf ? '已在书架' : '加入书架') + '</button>'
      + '<button class="btn btn-primary" id="detail-read">开始阅读</button></div>';
    $('#detail-mask').hidden = false;
    $('#detail-add').addEventListener('click', () => { addToShelf(id); openDetail(id); renderDiscover(); });
    $('#detail-read').addEventListener('click', () => { closeDetail(); addToShelf(id); openReader(b); });
  }
  function closeDetail() { $('#detail-mask').hidden = true; }

  // ---------- 导入 TXT ----------
  function parseTxt(text, filename) {
    const clean = text.replace(/\r\n?/g, '\n').replace(/^\uFEFF/, '');
    const lines = clean.split('\n').map((l) => l.trim());
    const titleRe = /^(第[0-9零一二三四五六七八九十百千万两]+[章节回卷集部篇][^\n]{0,32}|序章[^\n]{0,24}|楔子[^\n]{0,24}|引子[^\n]{0,24}|Chapter\s+\d+[^\n]{0,32})$/i;
    const marks = [];
    lines.forEach((ln, i) => { if (ln && titleRe.test(ln)) marks.push(i); });
    const chapters = [];
    const pushChapter = (title, arr) => {
      const paras = arr.map((x) => x.trim()).filter(Boolean);
      if (paras.length) chapters.push({ title: title || '正文', paras });
    };
    if (marks.length >= 2) {
      pushChapter('前言', lines.slice(0, marks[0]));
      marks.forEach((start, k) => {
        const end = k + 1 < marks.length ? marks[k + 1] : lines.length;
        pushChapter(lines[start], lines.slice(start + 1, end));
      });
    } else {
      const paras = lines.filter(Boolean);
      let cur = [], size = 0, idx = 1, buf = [];
      paras.forEach((p) => {
        buf.push(p); size += p.length;
        if (size >= 1500) {
          cur = buf; pushChapter('第' + idx + '节', cur); idx++; buf = []; size = 0;
        }
      });
      if (buf.length) { pushChapter('第' + idx + '节', buf); }
    }
    return chapters.length ? chapters : [{ title: '正文', paras: ['（空文件）'] }];
  }

  function importTxtFile(file) {
    if (!file) return;
    if (file.size > 700 * 1024) { toast('预览版仅支持 700KB 以内的 TXT'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || '');
        const chapters = parseTxt(text, file.name);
        const title = file.name.replace(/\.txt$/i, '') || '本地文本';
        const book = {
          id: 'txt_' + Date.now(), title: title, author: '本地导入', source: '本地 TXT', group: 'local', type: 'novel',
          cover: 'cv-8', tags: ['本地', 'TXT'], desc: '本地导入的 TXT 文本，仅保存在当前浏览器中。', chapters: chapters
        };
        store.imported.unshift(book);
        store.shelfIds.unshift(book.id);
        saveStore(); renderShelf(); renderDiscover();
        toast('已导入《' + title + '》，共 ' + chapters.length + ' 章');
      } catch (e) { toast('解析失败：' + e.message); }
    };
    reader.onerror = () => toast('读取文件失败');
    reader.readAsText(file, 'utf-8');
  }

  // ---------- 阅读器 ----------
  const readerEl = $('#reader');
  const textEl = $('#reader-text');
  const mangaEl = $('#manga-pages');

  function setReaderTheme(theme) {
    readerEl.dataset.theme = theme;
    store.settings.rtheme = theme;
    saveStore();
    $$('#reader-themes button').forEach((b) => b.classList.toggle('on', b.dataset.rtheme === theme));
    $$('#theme-seg button').forEach((b) => b.classList.toggle('on', b.dataset.theme === theme));
  }

  function openReader(book, resume) {
    if (!book) return;
    state.currentBook = book;
    state.menuOpen = false; state.tocOpen = false;
    readerEl.hidden = false;
    readerEl.dataset.theme = store.settings.rtheme;
    readerEl.style.setProperty('--r-fs', store.settings.fontSize + 'px');
    $('#reader-menu').hidden = true;
    $('#toc-mask').hidden = true;
    $('#font-val').textContent = store.settings.fontSize;
    $('#rm-manga-row').hidden = !isManga(book);
    $('#rm-toc').style.visibility = isManga(book) ? 'hidden' : 'visible';
    $$('#reader-themes button').forEach((b) => b.classList.toggle('on', b.dataset.rtheme === store.settings.rtheme));
    $$('#theme-seg button').forEach((b) => b.classList.toggle('on', b.dataset.theme === store.settings.rtheme));
    syncMangaUi();
    readerEl.dataset.mangaMode = isManga(book) ? mangaMode() : '';
    const p = resume || store.progress[book.id] || { chapter: 0, page: 0 };
    state.chapter = clamp(p.chapter || 0, 0, Math.max(0, chapterLen(book) - 1));
    state.page = Math.max(0, p.page || 0);
    renderReader({ preserveRatio: false });
  }
  function closeReader() {
    if (readerEl.hidden) return;
    readerEl.hidden = true;
    $('#reader-menu').hidden = true;
    $('#toc-mask').hidden = true;
    state.currentBook = null;
    renderShelf(); renderDiscover();
  }
  function chapterLen(book) { return isManga(book) ? 1 : ((book.chapters || []).length || 1); }

  function renderReader(opts) {
    const book = state.currentBook;
    if (!book) return;
    if (isManga(book)) renderManga();
    else renderNovel(!!(opts && opts.preserveRatio));
    updateReaderChrome();
  }

  function renderNovel(preserveRatio) {
    const book = state.currentBook;
    state.chapter = clamp(state.chapter, 0, book.chapters.length - 1);
    const ch = book.chapters[state.chapter];
    $('#reader-title').textContent = book.title + ' · ' + ch.title;
    textEl.hidden = false; mangaEl.hidden = true;
    const isLast = state.chapter === book.chapters.length - 1;
    textEl.innerHTML = '<h3>' + esc(ch.title) + '</h3>'
      + ch.paras.map((p) => '<p>' + esc(p) + '</p>').join('')
      + (isLast ? '<p class="end">— 本章完 —</p>' : '');

    // 尺寸与分栏
    const body = $('#reader-body');
    const cs = getComputedStyle(body);
    const availW = Math.max(120, body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    const availH = Math.max(120, body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
    const gap = 48;
    textEl.style.height = availH + 'px';
    textEl.style.width = availW + 'px';
    textEl.style.columnWidth = availW + 'px';
    textEl.style.columnGap = gap + 'px';
    textEl.style.transform = 'translateX(0px)';
    const totalW = textEl.scrollWidth;
    const pages = Math.max(1, Math.round((totalW + gap) / (availW + gap)));
    state.pages = pages;
    if (preserveRatio && state.pageRatio) {
      state.page = clamp(Math.round(state.pageRatio * pages), 0, pages - 1);
      if (state.page >= pages) state.page = pages - 1;
    }
    state.page = clamp(state.page, 0, pages - 1);
    state.pageRatio = pages > 1 ? state.page / (pages - 1) : 0;
    textEl.style.transform = 'translateX(' + (-state.page * (availW + gap)) + 'px)';
    state._layout = { availW, gap };
    updateReaderChrome();
    saveProgress();
  }

  function mangaPageHtml(pg) {
    return '<div class="manga-page">' + pg.panels.map((pn) => {
      return '<div class="manga-panel">' + panelSvg(pn.kind) + '<div class="manga-caption">' + esc(pn.caption) + '</div></div>';
    }).join('') + '</div>';
  }

  function renderManga() {
    const book = state.currentBook;
    const rawTotal = book.mangaPages.length;
    const mode = mangaMode();
    readerEl.dataset.mangaMode = mode;
    textEl.hidden = true; mangaEl.hidden = false;
    if (mode === 'scroll') {
      /* 竖滚 / 条漫：全部页纵向堆叠，容器自身滚动 */
      mangaEl.classList.add('is-scroll');
      state.pages = rawTotal;
      state.page = clamp(state.page, 0, rawTotal - 1);
      $('#reader-title').textContent = book.title + ' · 竖向滚动';
      mangaEl.innerHTML = book.mangaPages.map(mangaPageHtml).join('');
      const target = mangaEl.children[state.page];
      if (target) mangaEl.scrollTop = Math.max(0, target.offsetTop - mangaEl.offsetTop);
      updateReaderChrome();
      updateScrollProgress();
      return;
    }
    mangaEl.classList.remove('is-scroll');
    mangaEl.scrollTop = 0;
    const step = mode === 'double' ? 2 : 1;
    const total = Math.ceil(rawTotal / step);
    state.pages = total;
    // state.page 存原始起始页索引（单页时即页码；双页时为偶数起始页）
    state.page = clamp(Math.floor(state.page / step) * step, 0, rawTotal - 1);
    $('#reader-title').textContent = book.title + ' · ' + (mode === 'double' ? '双页' : '单行本');
    const start = state.page;
    const slice = book.mangaPages.slice(start, start + step);
    mangaEl.innerHTML = slice.map(mangaPageHtml).join('');
    updateReaderChrome();
    saveProgress();
  }

  function updateScrollProgress() {
    const book = state.currentBook;
    if (!book || !isManga(book) || mangaMode() !== 'scroll') return;
    const rawTotal = book.mangaPages.length;
    const max = mangaEl.scrollHeight - mangaEl.clientHeight;
    const ratio = max > 0 ? clamp(mangaEl.scrollTop / max, 0, 1) : 0;
    state.page = clamp(Math.round(ratio * (rawTotal - 1)), 0, rawTotal - 1);
    state._percent = Math.round(ratio * 100);
    $('#reader-pageinfo').textContent = (state.page + 1) + ' / ' + rawTotal;
    $('#reader-percent').textContent = state._percent + '%';
    $('#reader-progress').style.width = state._percent + '%';
    saveProgress();
  }

  function setMangaMode(mode) {
    if (!['single', 'double', 'scroll'].includes(mode)) return;
    if (mode === mangaMode()) { syncMangaUi(); return; }
    store.settings.mangaMode = mode;
    store.settings.doublePage = mode === 'double';
    saveStore();
    syncMangaUi();
    if (state.currentBook && isManga(state.currentBook)) renderManga();
  }

  function syncMangaUi() {
    const mode = mangaMode();
    $$('#rm-manga-mode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
    $$('#manga-seg button').forEach((b) => b.classList.toggle('on', b.dataset.manga === mode));
  }

  function panelSvg(kind) {
    const wrap = (inner, bg1, bg2) => '<svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g' + kind + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + bg1 + '"/><stop offset="1" stop-color="' + bg2 + '"/></linearGradient></defs>' + inner + '</svg>';
    const sea = (y, c1, c2) => '<rect x="0" y="' + y + '" width="300" height="' + (190 - y) + '" fill="' + c2 + '"/>'
      + '<path d="M0 ' + (y + 12) + ' Q 25 ' + (y + 4) + ' 50 ' + (y + 12) + ' T 100 ' + (y + 12) + ' T 150 ' + (y + 12) + ' T 200 ' + (y + 12) + ' T 250 ' + (y + 12) + ' T 300 ' + (y + 12) + '" fill="none" stroke="' + c1 + '" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M0 ' + (y + 34) + ' Q 25 ' + (y + 26) + ' 50 ' + (y + 34) + ' T 100 ' + (y + 34) + ' T 150 ' + (y + 34) + ' T 200 ' + (y + 34) + ' T 250 ' + (y + 34) + ' T 300 ' + (y + 34) + '" fill="none" stroke="' + c1 + '" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
    if (kind === 0) {
      return wrap('<rect width="300" height="190" fill="url(#g0)"/>'
        + '<circle cx="228" cy="52" r="26" fill="#fff3c4"/><circle cx="228" cy="52" r="38" fill="#fff3c4" opacity=".18"/>'
        + '<circle cx="60" cy="36" r="1.8" fill="#fff"/><circle cx="98" cy="56" r="1.4" fill="#fff"/><circle cx="150" cy="30" r="1.6" fill="#fff"/><circle cx="182" cy="70" r="1.2" fill="#fff"/>'
        + sea(112, '#7fd4ff', '#0b3a5e')
        + '<path d="M206 128 L246 128 L238 142 L214 142 Z" fill="#061a2c"/><path d="M226 124 L226 92 L248 122 Z" fill="#e9f6ff"/>', '#0a2440', '#123c5e');
    }
    if (kind === 1) {
      return wrap('<rect width="300" height="190" fill="url(#g1)"/><circle cx="62" cy="44" r="20" fill="#ffe08a"/>'
        + sea(112, '#ffffff', '#17608f')
        + '<path d="M112 132 L198 132 L182 152 L128 152 Z" fill="#8a4b23"/><path d="M154 128 L154 62 L200 122 Z" fill="#fffdf2"/><path d="M148 128 L148 76 L114 122 Z" fill="#f3e3c2"/>'
        + '<path d="M210 130 L262 130 L254 140 L218 140 Z" fill="#33556e"/>', '#bfe6ff', '#7cc6ee');
    }
    if (kind === 2) {
      return wrap('<rect width="300" height="190" fill="url(#g2)"/>' + sea(120, '#ffe9a8', '#0a2a46')
        + '<path d="M150 190 L156 74 L176 74 L182 190 Z" fill="#f4f1e6"/><path d="M152 112 L179 112 L180 128 L151 128 Z" fill="#c4533f"/><path d="M151 146 L181 146 L182 162 L150 162 Z" fill="#c4533f"/>'
        + '<rect x="150" y="62" width="32" height="14" rx="3" fill="#17324a"/><rect x="158" y="66" width="16" height="7" rx="2" fill="#ffe9a8"/>'
        + '<path d="M166 68 L300 30 L300 86 Z" fill="#fff3c4" opacity=".34"/>', '#081f38', '#143c5a');
    }
    if (kind === 3) {
      return wrap('<rect width="300" height="190" fill="url(#g3)"/>'
        + '<path d="M0 190 L0 130 Q 46 76 96 116 Q 136 148 170 108 Q 216 54 300 96 L300 190 Z" fill="#1a6f9e"/>'
        + '<path d="M0 190 L0 158 Q 52 118 96 146 Q 146 178 192 136 Q 236 98 300 126 L300 190 Z" fill="#0d4e78"/>'
        + '<path d="M22 132 Q 54 96 86 118 M170 110 Q 202 76 246 88" fill="none" stroke="#d9f3ff" stroke-width="5" stroke-linecap="round" opacity=".85"/>'
        + '<circle cx="58" cy="104" r="5" fill="#fff" opacity=".9"/><circle cx="76" cy="92" r="3" fill="#fff" opacity=".8"/><circle cx="246" cy="74" r="4" fill="#fff" opacity=".8"/>', '#b9e8ff', '#4fb1dd');
    }
    if (kind === 4) {
      return wrap('<rect width="300" height="190" fill="url(#g4)"/>'
        + '<ellipse cx="80" cy="54" rx="46" ry="18" fill="#fff" opacity=".92"/><ellipse cx="118" cy="46" rx="34" ry="16" fill="#fff" opacity=".92"/><ellipse cx="220" cy="70" rx="52" ry="16" fill="#fff" opacity=".8"/>'
        + '<path d="M118 92 q 10 -9 20 0 q 10 -9 20 0 M182 108 q 8 -7 16 0 q 8 -7 16 0 M64 112 q 7 -6 14 0 q 7 -6 14 0" fill="none" stroke="#1d4a66" stroke-width="3" stroke-linecap="round"/>'
        + sea(140, '#ffffff', '#2a83b5'), '#f4d7a0', '#9bd7f5');
    }
    return wrap('<rect width="300" height="190" fill="url(#g5)"/>'
      + '<path d="M0 0 L300 0 L300 46 Q 250 70 190 48 Q 120 22 60 52 Q 28 66 0 50 Z" fill="#0a4c6e" opacity=".65"/>'
      + '<g fill="#ffd27f"><path d="M56 96 l 26 -10 l -6 14 l 18 4 l -24 6 z"/><path d="M128 128 l 30 -12 l -8 16 l 22 5 l -28 7 z"/><path d="M208 82 l 24 -9 l -6 13 l 18 4 l -22 5 z"/></g>'
      + '<g fill="#fff" opacity=".7"><circle cx="92" cy="72" r="4"/><circle cx="104" cy="60" r="2.6"/><circle cx="178" cy="112" r="3.4"/><circle cx="246" cy="126" r="4.2"/><circle cx="230" cy="146" r="2.4"/></g>'
      + '<path d="M0 168 Q 40 148 80 166 T 160 168 T 240 164 T 300 170 L300 190 L0 190 Z" fill="#073954"/>', '#0f86a8', '#063a55');
  }

  function updateReaderChrome() {
    const book = state.currentBook;
    if (!book) return;
    const manga = isManga(book);
    const bmKey = book.id + ':' + state.chapter;
    $('#rm-bookmark').textContent = store.bookmarks[bmKey] ? '★' : '☆';
    if (manga && mangaMode() === 'scroll') {
      const rawTotal = book.mangaPages.length;
      const idx = clamp(state.page, 0, rawTotal - 1);
      const max = mangaEl.scrollHeight - mangaEl.clientHeight;
      const ratio = max > 0 ? clamp(mangaEl.scrollTop / max, 0, 1) : 0;
      const pct = Math.round(ratio * 100);
      $('#reader-pageinfo').textContent = (idx + 1) + ' / ' + rawTotal;
      $('#reader-percent').textContent = pct + '%';
      $('#reader-progress').style.width = pct + '%';
      state._percent = pct;
      $('#rm-title').textContent = book.title + ' · 竖向滚动';
      return;
    }
    const pages = state.pages || 1;
    const step = manga ? (mangaMode() === 'double' ? 2 : 1) : 1;
    const screen = manga ? Math.floor(state.page / step) : state.page;
    $('#reader-pageinfo').textContent = (Math.min(screen, pages - 1) + 1) + ' / ' + pages;
    const chapterFrac = manga
      ? (state.page + step) / book.mangaPages.length
      : (state.chapter + (screen + 1) / pages) / book.chapters.length;
    const pct = Math.round(clamp(chapterFrac, 0, 1) * 100);
    $('#reader-percent').textContent = pct + '%';
    $('#reader-progress').style.width = pct + '%';
    state._percent = pct;
    $('#rm-title').textContent = isManga(book) ? book.title : (book.title + ' · ' + book.chapters[state.chapter].title);
  }

  function saveProgress() {
    const book = state.currentBook;
    if (!book) return;
    const pct = state._percent == null ? 0 : state._percent;
    store.progress[book.id] = {
      chapter: isManga(book) ? 0 : state.chapter,
      page: state.page,
      percent: pct,
      updatedAt: Date.now()
    };
    saveStore();
  }

  function goPage(delta) {
    const book = state.currentBook;
    if (!book) return;
    if (state.menuOpen) return;
    if (isManga(book)) {
      if (mangaMode() === 'scroll') {
        const max = Math.max(0, mangaEl.scrollHeight - mangaEl.clientHeight);
        const target = clamp(mangaEl.scrollTop + delta * Math.max(160, mangaEl.clientHeight * 0.86), 0, max);
        if (Math.abs(target - mangaEl.scrollTop) < 2) { toast(delta > 0 ? '已是最后一页' : '已是第一页'); return; }
        mangaEl.scrollTo({ top: target, behavior: 'smooth' });
        return;
      }
      const step = mangaMode() === 'double' ? 2 : 1;
      const next = state.page + delta * step;
      if (next < 0) { toast('已是第一页'); return; }
      if (next >= book.mangaPages.length) { toast('已是最后一页'); return; }
      state.page = next;
      renderManga();
      return;
    }
    if (delta > 0) {
      if (state.page + 1 < state.pages) {
        state.page++; state.pageRatio = state.pages > 1 ? state.page / (state.pages - 1) : 0;
        textEl.style.transform = 'translateX(' + (-state.page * (state._layout.availW + state._layout.gap)) + 'px)';
        updateReaderChrome(); saveProgress();
      } else if (state.chapter + 1 < book.chapters.length) {
        state.chapter++; state.page = 0; state.pageRatio = 0;
        renderNovel(false); updateReaderChrome();
      } else {
        toast('已经是最后一页了');
      }
    } else {
      if (state.page > 0) {
        state.page--; state.pageRatio = state.pages > 1 ? state.page / (state.pages - 1) : 0;
        textEl.style.transform = 'translateX(' + (-state.page * (state._layout.availW + state._layout.gap)) + 'px)';
        updateReaderChrome(); saveProgress();
      } else if (state.chapter > 0) {
        state.chapter--; state.page = 999; state.pageRatio = 1;
        renderNovel(true); updateReaderChrome();
      } else {
        toast('已经是第一页了');
      }
    }
  }

  function jumpChapter(idx) {
    const book = state.currentBook;
    if (!book || isManga(book)) return;
    state.chapter = clamp(idx, 0, book.chapters.length - 1);
    state.page = 0; state.pageRatio = 0;
    closeToc();
    renderNovel(false);
    updateReaderChrome();
    toast('已跳转：' + book.chapters[state.chapter].title);
  }

  function openMenu() {
    if (!state.currentBook || isManga(state.currentBook) && false) return;
    state.menuOpen = true;
    $('#reader-menu').hidden = false;
    updateReaderChrome();
  }
  function closeMenu() { state.menuOpen = false; $('#reader-menu').hidden = true; }
  function toggleMenu() { if (state.menuOpen) closeMenu(); else openMenu(); }

  function openToc() {
    const book = state.currentBook;
    if (!book || isManga(book)) return;
    closeMenu();
    state.tocOpen = true;
    $('#toc-list').innerHTML = book.chapters.map((c, i) => {
      return '<div class="toc-item' + (i === state.chapter ? ' on' : '') + '" data-ch="' + i + '"><span>' + esc(c.title) + '</span><small>' + c.paras.length + ' 段</small></div>';
    }).join('');
    $$('#toc-list .toc-item').forEach((el) => el.addEventListener('click', () => jumpChapter(Number(el.dataset.ch))));
    $('#toc-mask').hidden = false;
  }
  function closeToc() { state.tocOpen = false; $('#toc-mask').hidden = true; }

  // ---------- 广告占位 ----------
  function adsActive() {
    const c = state.adsConfig || FALLBACK_ADS;
    const cfgOn = !!c.adEnabled && c.provider && c.provider !== 'none';
    return store.previewAds || (cfgOn && !state.adDismissed);
  }
  function updateAdBanner() {
    const c = state.adsConfig || FALLBACK_ADS;
    const on = adsActive();
    const el = $('#ad-banner');
    el.hidden = !on;
    $('#ad-banner-text').textContent = c.testBannerText || '测试广告位 · 占位展示';
    $('#ads-switch').setAttribute('aria-checked', store.previewAds ? 'true' : 'false');
    $('#ads-state').textContent = 'ads.json：adEnabled=' + (c.adEnabled ? 'true' : 'false') + ' · provider=' + (c.provider || 'none');
  }

  // ---------- 设置 ----------
  function syncProfileSettings() {
    $$('#theme-seg button').forEach((b) => b.classList.toggle('on', b.dataset.theme === store.settings.rtheme));
    syncMangaUi();
  }

  // ---------- 书签导出 / 导入（JSON） ----------
  function bookmarkCount() { return Object.keys(store.bookmarks || {}).length; }

  function updateBookmarkUi() {
    const n = bookmarkCount();
    const el = $('#bookmark-count');
    if (el) el.textContent = '本机书签 ' + n + ' 条 · JSON 文件，可跨设备迁移';
    const ex = $('#bm-export');
    if (ex) ex.disabled = n === 0;
  }

  function exportBookmarks() {
    const n = bookmarkCount();
    if (!n) { toast('还没有书签可导出'); return; }
    const data = {
      app: 'kuhai-reader',
      kind: 'bookmarks',
      schema: 1,
      exportedAt: new Date().toISOString(),
      count: n,
      bookmarks: store.bookmarks
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const d = new Date();
    const stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kuhai-bookmarks-' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('已导出 ' + n + ' 条书签');
  }

  function importBookmarksText(text) {
    let parsed;
    try { parsed = JSON.parse(String(text || '')); } catch (e) { toast('导入失败：文件不是有效 JSON'); return false; }
    const src = parsed && typeof parsed === 'object' ? (parsed.bookmarks || parsed) : null;
    if (!src || typeof src !== 'object' || Array.isArray(src)) { toast('导入失败：不是有效的书签文件'); return false; }
    let added = 0, skipped = 0;
    for (const [k, v] of Object.entries(src)) {
      if (typeof k !== 'string' || !/^[^:]+:\d+$/.test(k) || !v || typeof v !== 'object') { skipped++; continue; }
      const chapter = Number(v.chapter), page = Number(v.page);
      const bookId = k.slice(0, k.lastIndexOf(':'));
      if (!Number.isFinite(chapter) || !Number.isFinite(page) || chapter < 0 || page < 0 || !getBook(bookId)) { skipped++; continue; }
      store.bookmarks[k] = { chapter: Math.floor(chapter), page: Math.floor(page), at: Number(v.at) || Date.now() };
      added++;
    }
    if (added) { saveStore(); updateBookmarkUi(); updateReaderChrome(); }
    toast(added ? ('已导入 ' + added + ' 条书签' + (skipped ? '，忽略 ' + skipped + ' 条' : '')) : '没有可导入的书签');
    return added > 0;
  }

  function importBookmarksFile(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => importBookmarksText(r.result);
    r.onerror = () => toast('读取文件失败');
    r.readAsText(file, 'utf-8');
  }

  // ---------- 初始化事件 ----------
  function bind() {
    // tabbar
    $$('#tabbar .tab').forEach((btn) => btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      state.tab = tab;
      $$('#tabbar .tab').forEach((b) => b.classList.toggle('on', b === btn));
      $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.view === tab));
      if (tab === 'shelf') renderShelf();
      if (tab === 'discover') renderDiscover();
      if (tab === 'profile') { syncProfileSettings(); updateBookmarkUi(); }
    }));

    // search
    $('#search-input').addEventListener('input', (e) => { state.query = e.target.value; renderDiscover(); });
    $('#search-clear').addEventListener('click', () => { state.query = ''; $('#search-input').value = ''; renderDiscover(); });

    // import
    const importCard = $('#import-card');
    importCard.addEventListener('click', () => $('#txt-file').click());
    importCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#txt-file').click(); } });
    $('#txt-file').addEventListener('change', (e) => { importTxtFile(e.target.files[0]); e.target.value = ''; });

    // detail sheet
    $('#detail-mask').addEventListener('click', (e) => { if (e.target.id === 'detail-mask') closeDetail(); });

    // reader stage tap
    $('#reader-stage').addEventListener('click', (e) => {
      if (!state.currentBook) return;
      if (state.menuOpen) { if (e.target.closest('.rm-body, .rm-top')) return; closeMenu(); return; }
      if (isManga(state.currentBook) && mangaMode() === 'scroll') { openMenu(); return; }
      const rect = $('#reader-stage').getBoundingClientRect();
      const r = (e.clientX - rect.left) / rect.width;
      if (r < 0.28) goPage(-1);
      else if (r > 0.72) goPage(1);
      else openMenu();
    });
    $('#reader-back').addEventListener('click', closeReader);
    $('#reader-menu-btn').addEventListener('click', openMenu);

    // menu
    $('#rm-close').addEventListener('click', closeMenu);
    $('#reader-menu').addEventListener('click', (e) => { if (e.target.id === 'reader-menu') closeMenu(); });
    $('#rm-prev-ch').addEventListener('click', () => {
      const b = state.currentBook; if (!b) return;
      if (isManga(b)) { closeMenu(); goPage(-1); return; }
      if (state.chapter > 0) { jumpChapter(state.chapter - 1); openMenuSoon(); } else toast('已经是第一章');
    });
    $('#rm-next-ch').addEventListener('click', () => {
      const b = state.currentBook; if (!b) return;
      if (isManga(b)) { closeMenu(); goPage(1); return; }
      if (state.chapter + 1 < b.chapters.length) { jumpChapter(state.chapter + 1); openMenuSoon(); } else toast('已经是最后一章');
    });
    function openMenuSoon() { const b = state.currentBook; if (b && !isManga(b)) { state.menuOpen = true; $('#reader-menu').hidden = false; updateReaderChrome(); } }
    $('#rm-toc').addEventListener('click', openToc);
    $('#toc-close').addEventListener('click', closeToc);
    $('#toc-mask').addEventListener('click', (e) => { if (e.target.id === 'toc-mask') closeToc(); });
    $('#rm-bookmark').addEventListener('click', () => {
      const b = state.currentBook; if (!b) return;
      const k = b.id + ':' + state.chapter;
      if (store.bookmarks[k]) { delete store.bookmarks[k]; toast('已移除书签'); }
      else { store.bookmarks[k] = { chapter: state.chapter, page: state.page, at: Date.now() }; toast('已添加书签'); }
      saveStore(); updateReaderChrome(); updateBookmarkUi();
    });

    // font size
    const applyFont = (delta) => {
      const next = clamp(store.settings.fontSize + delta, 14, 26);
      if (next === store.settings.fontSize) return;
      store.settings.fontSize = next; saveStore();
      readerEl.style.setProperty('--r-fs', next + 'px');
      $('#font-val').textContent = next;
      if (state.currentBook && !isManga(state.currentBook)) renderNovel(true);
    };
    $('#font-minus').addEventListener('click', () => applyFont(-1));
    $('#font-plus').addEventListener('click', () => applyFont(1));

    // reader themes
    $$('#reader-themes button').forEach((b) => b.addEventListener('click', () => setReaderTheme(b.dataset.rtheme)));
    // profile themes
    $$('#theme-seg button').forEach((b) => b.addEventListener('click', () => setReaderTheme(b.dataset.theme)));

    // manga layout: single / double / scroll
    $$('#rm-manga-mode button').forEach((b) => b.addEventListener('click', () => setMangaMode(b.dataset.mode)));
    $$('#manga-seg button').forEach((b) => b.addEventListener('click', () => setMangaMode(b.dataset.manga)));
    mangaEl.addEventListener('scroll', () => {
      if (!state.currentBook || !isManga(state.currentBook) || mangaMode() !== 'scroll') return;
      if (state._scrollRaf) return;
      state._scrollRaf = requestAnimationFrame(() => { state._scrollRaf = 0; updateScrollProgress(); });
    }, { passive: true });

    // bookmarks export / import
    $('#bm-export').addEventListener('click', exportBookmarks);
    $('#bm-import').addEventListener('click', () => $('#bm-file').click());
    $('#bm-file').addEventListener('change', (e) => { importBookmarksFile(e.target.files[0]); e.target.value = ''; });

    // ads switch
    $('#ads-switch').addEventListener('click', () => {
      store.previewAds = !store.previewAds; saveStore(); updateAdBanner();
      if (store.previewAds) toast('已开启预览广告占位（仅本次浏览器）'); else toast('已关闭预览广告占位');
    });
    $('#ad-close').addEventListener('click', () => {
      store.previewAds = false; state.adDismissed = true; saveStore(); updateAdBanner();
    });

    // disclaimer accordion
    $('#disclaimer-toggle').addEventListener('click', () => {
      const body = $('#disclaimer-body');
      const open = body.hidden;
      body.hidden = !open;
      $('#disclaimer-toggle').setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // keyboard
    document.addEventListener('keydown', (e) => {
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (readerEl.hidden) return;
      if (e.key === 'ArrowRight') goPage(1);
      else if (e.key === 'ArrowLeft') goPage(-1);
      else if (e.key === 'Escape') {
        if (!$('#toc-mask').hidden) closeToc();
        else if (!$('#reader-menu').hidden) closeMenu();
        else closeReader();
      }
    });

    // resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!state.currentBook) return;
        if (isManga(state.currentBook)) renderManga();
        else renderNovel(true);
      }, 140);
    });

    // popstate (Android 返回键近似)
    window.addEventListener('popstate', () => {
      if (!readerEl.hidden) closeReader();
    });
  }

  // ---------- 启动 ----------
  function boot() {
    bind();
    syncProfileSettings();
    updateBookmarkUi();
    renderShelf();
    renderDiscover();
    updateAdBanner();

    // 读取 ads.json / version.json（file:// 下失败则用内置副本）
    fetch('../ads.json').then((r) => r.ok ? r.json() : Promise.reject()).then((j) => {
      state.adsConfig = Object.assign({}, FALLBACK_ADS, j);
      updateAdBanner();
    }).catch(() => {});
    fetch('../version.json').then((r) => r.ok ? r.json() : Promise.reject()).then((j) => {
      state.versionInfo = j;
      const v = j.latest || FALLBACK_VERSION.latest;
      $('#profile-version').textContent = 'v' + v.versionName + ' · ' + (j.license || 'GPL-3.0');
    }).catch(() => {});

    // PWA
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // 暴露调试钩子（便于自动验收）
  window.__kuhai = {
    openBook(id) { const b = getBook(id); openReader(b); },
    goPage, closeReader, openMenu, closeMenu, openToc, closeToc, setMangaMode, exportBookmarks, importBookmarksText,
    setTab(tab) { const b = $('.tab[data-tab="' + tab + '"]'); if (b) b.click(); },
    state, store
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
