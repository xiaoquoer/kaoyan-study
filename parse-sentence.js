(function (root) {
  const PHRASES = {
    "according to": "根据，按照",
    "owing to": "由于",
    "because of": "因为",
    "instead of": "而不是",
    "in spite of": "尽管",
    "in front of": "在……前面",
    "in the hands of": "掌握在……手中，由……控制",
    "in the face of": "面对",
    "in the course of": "在……过程中",
    "in the event of": "如果发生，万一",
    "in the absence of": "在没有……的情况下",
    "in the presence of": "有……在场",
    "in the form of": "以……的形式",
    "in the name of": "以……的名义",
    "in the light of": "根据，鉴于",
    "in the long run": "从长远看",
    "in the short run": "从短期看",
    "in the region of": "大约",
    "in the meantime": "在此期间",
    "in the middle of": "在……中间",
    "in the end": "最后",
    "on the basis of": "根据",
    "on the grounds of": "以……为理由",
    "on behalf of": "代表",
    "on account of": "因为",
    "on the whole": "总体而言",
    "on the contrary": "相反",
    "on the other hand": "另一方面",
    "on purpose": "故意",
    "on time": "准时",
    "on average": "平均",
    "on duty": "值班",
    "on foot": "步行",
    "on sale": "出售；降价出售",
    "on the spot": "当场",
    "at least": "至少",
    "at most": "至多",
    "at last": "终于",
    "at first": "起初",
    "at once": "立刻",
    "all at once": "突然；同时",
    "at all": "根本，到底",
    "at all times": "始终，一直",
    "at all costs": "不惜一切代价",
    "at any cost": "不惜任何代价",
    "at any rate": "无论如何",
    "at best": "充其量",
    "at worst": "在最坏的情况下",
    "at first sight": "乍一看",
    "at length": "详细地；终于",
    "at large": "逍遥法外；普遍地",
    "at stake": "处于危险中，利害攸关",
    "at times": "有时",
    "at present": "目前",
    "at work": "在工作，在上班",
    "at the beginning of": "在……开始时",
    "at the end of": "在……末尾",
    "at the same time": "同时",
    "at the risk of": "冒……的风险",
    "at the expense of": "以……为代价",
    "at the mercy of": "任由……摆布",
    "by the way": "顺便说",
    "by means of": "凭借",
    "by no means": "绝不",
    "by all means": "当然可以；尽一切办法",
    "by any means": "用任何办法",
    "not by any means": "绝不",
    "by accident": "偶然",
    "by chance": "偶然",
    "by mistake": "错误地",
    "by heart": "熟记",
    "by far": "最，……得多",
    "by and large": "大体上",
    "by virtue of": "凭借，由于",
    "by way of": "经由；作为",
    "for example": "例如",
    "for instance": "例如",
    "for the sake of": "为了",
    "for the purpose of": "为了",
    "for the time being": "暂时",
    "for good": "永久地",
    "for sure": "确实",
    "for fear of": "生怕，以免",
    "for lack of": "因缺乏",
    "with regard to": "关于",
    "with respect to": "关于",
    "with the exception of": "除……之外",
    "with a view to": "为了",
    "without doubt": "无疑",
    "under control": "处于控制之下",
    "under way": "在进行中",
    "under pressure": "处于压力之下",
    "under the circumstances": "在这种情况下",
    "under no circumstances": "绝不",
    "out of date": "过时",
    "out of work": "失业",
    "out of control": "失控",
    "out of order": "出故障",
    "out of the question": "不可能",
    "out of reach": "够不着",
    "out of touch": "失去联系",
    "out of place": "不合适",
    "as a result": "因此",
    "as a result of": "由于",
    "as a whole": "总体上",
    "as a rule": "通常",
    "as usual": "照常",
    "business as usual": "一切照常，照旧",
    "as follows": "如下",
    "as regards": "关于",
    "as opposed to": "而不是，相对于",
    "as far as": "就……而言；远至",
    "as long as": "只要",
    "as soon as": "一……就",
    "as well as": "以及，也",
    "as for": "至于",
    "as if": "好像",
    "as though": "好像",
    "such as": "例如",
    "rather than": "而不是",
    "other than": "除了",
    "more than": "多于；不只是",
    "less than": "少于",
    "no more than": "仅仅，不超过",
    "no less than": "不少于，竟然",
    "no longer": "不再",
    "no more": "不再；没有更多",
    "no doubt": "无疑",
    "no wonder": "难怪",
    "no matter": "无论",
    "not only": "不仅",
    "but also": "而且",
    "not to mention": "更不用说",
    "nothing but": "只不过",
    "anything but": "根本不，绝不",
    "thanks to": "多亏，由于",
    "due to": "由于",
    "prior to": "在……之前",
    "apart from": "除……之外",
    "aside from": "除……之外",
    "except for": "除……之外",
    "but for": "要不是",
    "regardless of": "不管",
    "from time to time": "不时",
    "now and then": "偶尔",
    "sooner or later": "迟早",
    "more or less": "或多或少",
    "first of all": "首先",
    "once again": "再次",
    "once more": "再次",
    "all in all": "总的来说",
    "after all": "毕竟",
    "above all": "首先，尤其",
    "of course": "当然",
    "so that": "以便，以致",
    "so as to": "以便",
    "now that": "既然",
    "provided that": "如果，条件是",
    "even if": "即使",
    "even though": "尽管",
    "in case of": "如果，万一",
    "in case": "以防",
    "in terms of": "就……而言",
    "in order to": "为了",
    "in addition to": "除……之外还",
    "in contrast to": "与……对比",
    "in relation to": "关于",
    "in response to": "作为对……的回应",
    "in return": "作为回报",
    "in return for": "作为对……的回报",
    "in favor of": "支持；赞成；改用",
    "in favour of": "支持；赞成；改用",
    "in charge of": "负责",
    "in need of": "需要",
    "in search of": "寻找",
    "in place of": "代替",
    "in detail": "详细地",
    "in brief": "简言之",
    "in short": "总之",
    "in common": "共同",
    "in danger": "处于危险中",
    "in debt": "负债",
    "in effect": "实际上；生效",
    "in force": "生效",
    "in person": "亲自",
    "in practice": "实际上",
    "in theory": "理论上",
    "in time": "及时；迟早",
    "in turn": "依次，反过来",
    "in vain": "徒劳",
    "in advance": "提前",
    "in public": "公开地",
    "in private": "私下",
    "in fact": "事实上",
    "in general": "大体上，一般而言",
    "in particular": "尤其",
    "in other words": "换句话说",
    "in touch with": "与……有联系",
    "in line with": "与……一致",
    "in accordance with": "按照，与……一致",
    "in comparison with": "与……相比",
    "in contrast with": "与……对比",
    "in trouble": "处于困境",
    "in demand": "有需求",
    "in progress": "在进行中",
    "interference with": "对……的干扰；对……的干预",
    "interference in": "对……的干涉",
    "aware of": "意识到",
    "capable of": "能够",
    "conscious of": "意识到",
    "guilty of": "犯有……罪",
    "short of": "缺乏；除了",
    "full of": "充满",
    "fond of": "喜欢",
    "proud of": "为……骄傲",
    "tired of": "厌倦",
    "afraid of": "害怕",
    "ashamed of": "为……感到羞愧",
    "jealous of": "嫉妒",
    "suspicious of": "怀疑",
    "typical of": "是……的典型",
    "worthy of": "值得",
    "endowed with": "被赋予",
    "equipped with": "配备有",
    "faced with": "面对",
    "associated with": "与……有关",
    "concerned with": "与……有关",
    "familiar with": "熟悉",
    "identical with": "与……相同",
    "popular with": "受……欢迎",
    "satisfied with": "对……满意",
    "superior to": "优于",
    "inferior to": "比……差",
    "contrary to": "与……相反",
    "similar to": "与……相似",
    "equal to": "等于，能胜任",
    "subject to": "受……影响；取决于",
    "rich in": "富含",
    "poor in": "缺乏",
    "eager to": "渴望",
    "reluctant to": "不愿",
    "willing to": "愿意",
    "ready to": "准备好，乐于",
    "bound to": "必定，一定会",
    "about to": "即将",
    "responsible for": "对……负责",
    "access to": "通道；接触或使用……的机会",
    "concern about": "对……的担忧",
    "concern for": "对……的关心",
    "confidence in": "对……的信心",
    "contribution to": "对……的贡献",
    "demand for": "对……的需求",
    "effect on": "对……的影响",
    "emphasis on": "对……的强调",
    "evidence of": "……的证据",
    "exception to": "……的例外",
    "faith in": "对……的信任",
    "impact on": "对……的影响",
    "influence on": "对……的影响",
    "insight into": "对……的洞察",
    "interest in": "对……的兴趣",
    "objection to": "对……的反对",
    "preference for": "对……的偏爱",
    "protection from": "保护免受",
    "reason for": "……的原因",
    "reference to": "提及，参考",
    "regard for": "对……的尊重",
    "reliance on": "对……的依赖",
    "respect for": "对……的尊重",
    "response to": "对……的回应",
    "solution to": "……的解决办法",
    "tendency to": "……的倾向",
    "threat to": "对……的威胁",
    "agree with": "同意",
    "disagree with": "不同意",
    "comply with": "遵守",
    "interfere with": "干扰，妨碍",
    "reason with": "与……讲道理",
    "get along with": "与……相处",
    "go along with": "同意，遵从",
    "along with": "连同",
    "together with": "和……一起",
    "come up with": "提出",
    "put up with": "忍受",
    "keep up with": "跟上",
    "catch up with": "赶上，追上",
    "catch up": "赶上，追上",
    "look for": "寻找",
    "look after": "照顾",
    "look at": "看",
    "look into": "调查",
    "look forward to": "期待",
    "pick out": "挑出",
    "pick up": "捡起；抱起；学会；收取；重新拾起",
    "point out": "指出",
    "figure out": "弄明白",
    "find out": "发现，查明",
    "fill out": "填写",
    "try out": "试用",
    "speak out": "大胆说出",
    "set out": "出发，着手",
    "set up": "建立",
    "set aside": "留出；搁置",
    "set off": "出发；引发",
    "take part in": "参加",
    "take place": "发生",
    "take care of": "照顾，处理",
    "take advantage of": "利用",
    "take into account": "考虑到",
    "take over": "接管",
    "take up": "拿起；开始从事；占据；着手处理",
    "take in": "吸收；理解；欺骗",
    "make use of": "利用",
    "make sense": "有意义，讲得通",
    "make sure": "确保",
    "make up": "构成；弥补；编造；化妆",
    "pay attention to": "注意",
    "pay for": "为……付款",
    "carry out": "执行，开展",
    "carry on": "继续",
    "give up": "放弃",
    "give in": "屈服",
    "give rise to": "引起",
    "turn out": "结果是；生产出；关掉",
    "turn into": "变成",
    "turn on": "打开；攻击",
    "turn off": "关掉",
    "turn in": "上交",
    "put off": "推迟",
    "put forward": "提出",
    "put on": "穿上；戴上；敷上",
    "put in": "安装；投入",
    "put up": "搭建；张贴；挂起",
    "break down": "出故障，分解；消除，打破",
    "break out": "爆发",
    "break into": "闯入",
    "break up": "打碎；拆散；结束",
    "bring about": "引起",
    "bring up": "提出，抚养",
    "call for": "要求；需要；呼吁",
    "call off": "取消",
    "call on": "拜访；号召",
    "come across": "偶然遇到",
    "come true": "实现",
    "come into": "进入；得到",
    "cut down": "削减",
    "cut down on": "减少",
    "cut off": "切断",
    "deal with": "处理，论述",
    "cope with": "应对",
    "dispose of": "处理，处置",
    "get rid of": "摆脱",
    "get through": "穿过；完成；接通",
    "get back": "返回；取回",
    "get out": "出来，离开",
    "get in line": "排队",
    "go through": "经历，仔细检查",
    "go back": "回去；追溯到",
    "go off": "爆炸；离开；（警报等）响起；贸然行动",
    "go up": "上升；登上",
    "hand in": "上交",
    "hold on to": "抓住，保住",
    "hold on": "等一下；坚持住；抓住不放",
    "end up": "最终，结果是",
    "fall into": "落入；分成",
    "recover from": "从……恢复",
    "wait for": "等待",
    "work on": "从事；致力于",
    "warm up": "热身",
    "talk about": "谈论",
    "tend to": "倾向于",
    "concentrate on": "集中精力于",
    "invest in": "投资于",
    "impose on": "强加于",
    "persist in": "坚持",
    "ask for": "请求，要求；需要",
    "refer to": "指的是；提到；查阅；称为",
    "relate to": "与……有关",
    "stick to": "坚持",
    "suffer from": "遭受",
    "think of": "想到；认为",
    "think about": "考虑",
    "account for": "解释，占比例",
    "consist of": "由……组成",
    "belong to": "属于",
    "apply for": "申请",
    "apply to": "适用于；申请；涂，敷",
    "contribute to": "促成，捐献",
    "adapt to": "适应",
    "object to": "反对",
    "respond to": "回应",
    "appeal to": "吸引；呼吁；诉诸；上诉",
    "attend to": "处理，照料",
    "amount to": "总计，等于",
    "approve of": "赞成",
    "accuse of": "指控",
    "remind of": "使想起",
    "lead to": "导致",
    "result in": "导致",
    "result from": "起因于",
    "depend on": "取决于，依赖",
    "rely on": "依靠",
    "focus on": "聚焦于",
    "based on": "基于，以……为基础",
    "be based on": "基于，以……为基础",
    "a couple of": "几个，一对",
    "a number of": "许多",
    "a lot of": "许多",
    "lots of": "许多",
    "a variety of": "各种各样的",
    "a series of": "一系列",
    "a set of": "一套",
    "a pair of": "一双，一对",
    "a range of": "一系列，各种",
    "a few": "几个，一些",
    "a piece of": "一块，一件，一张",
    "dozens of": "许多，几十",
    "hundreds of": "数百",
    "thousands of": "数千",
    "millions of": "数百万",
    "kind of": "一种，某种",
    "sort of": "某种，一类",
    "per cent": "百分之",
    "used to": "过去常常",
    "be used to": "习惯于",
    "am used to": "习惯于",
    "is used to": "习惯于",
    "are used to": "习惯于",
    "was used to": "习惯于",
    "were used to": "习惯于",
    "been used to": "习惯于",
    "being used to": "习惯于",
    "get used to": "习惯于",
    "ought to": "应该",
    "have to": "必须",
    "had to": "不得不",
    "has to": "必须",
    "be able to": "能够",
    "be likely to": "很可能",
    "be supposed to": "应该，被期望",
    "be going to": "将要",
    "far from": "远离；远非",
    "so far as": "就……而言",
    "close to": "接近；靠近",
    "up to": "达到，直到，多达；由……决定",
    "ahead of": "在……前面；提前",
    "public figure": "公众人物",
    "public figures": "公众人物",
    "well versed in": "精通，熟悉",
    "well-versed in": "精通，熟悉",
    "rule of thumb": "经验法则",
    "rules of thumb": "经验法则",
    "take the veil": "当修女，出家",
    "took the veil": "当修女，出家",
    "taken the veil": "当修女，出家",
  };

  const VERB_FORMS = {
    look: ["look", "looks", "looked", "looking"],
    take: ["take", "takes", "took", "taken", "taking"],
    make: ["make", "makes", "made", "making"],
    give: ["give", "gives", "gave", "given", "giving"],
    set: ["set", "sets", "setting"],
    put: ["put", "puts", "putting"],
    get: ["get", "gets", "got", "getting"],
    come: ["come", "comes", "came", "coming"],
    go: ["go", "goes", "went", "gone", "going"],
    carry: ["carry", "carries", "carried", "carrying"],
    turn: ["turn", "turns", "turned", "turning"],
    pick: ["pick", "picks", "picked", "picking"],
    break: ["break", "breaks", "broke", "broken", "breaking"],
    bring: ["bring", "brings", "brought", "bringing"],
    call: ["call", "calls", "called", "calling"],
    cut: ["cut", "cuts", "cutting"],
    figure: ["figure", "figures", "figured", "figuring"],
    find: ["find", "finds", "found", "finding"],
    hand: ["hand", "hands", "handed", "handing"],
    hold: ["hold", "holds", "held", "holding"],
    keep: ["keep", "keeps", "kept", "keeping"],
    point: ["point", "points", "pointed", "pointing"],
    deal: ["deal", "deals", "dealt", "dealing"],
    cope: ["cope", "copes", "coped", "coping"],
    depend: ["depend", "depends", "depended", "depending"],
    rely: ["rely", "relies", "relied", "relying"],
    focus: ["focus", "focuses", "focused", "focusing"],
    result: ["result", "results", "resulted", "resulting"],
    lead: ["lead", "leads", "led", "leading"],
    account: ["account", "accounts", "accounted", "accounting"],
    consist: ["consist", "consists", "consisted", "consisting"],
    belong: ["belong", "belongs", "belonged", "belonging"],
    refer: ["refer", "refers", "referred", "referring"],
    suffer: ["suffer", "suffers", "suffered", "suffering"],
    think: ["think", "thinks", "thought", "thinking"],
    apply: ["apply", "applies", "applied", "applying"],
    agree: ["agree", "agrees", "agreed", "agreeing"],
    pay: ["pay", "pays", "paid", "paying"],
    reason: ["reason", "reasons", "reasoned", "reasoning"],
    interfere: ["interfere", "interferes", "interfered", "interfering"],
    ask: ["ask", "asks", "asked", "asking"],
    wait: ["wait", "waits", "waited", "waiting"],
    persist: ["persist", "persists", "persisted", "persisting"],
    dispose: ["dispose", "disposes", "disposed", "disposing"],
    catch: ["catch", "catches", "caught", "catching"],
    end: ["end", "ends", "ended", "ending"],
    fill: ["fill", "fills", "filled", "filling"],
    recover: ["recover", "recovers", "recovered", "recovering"],
    speak: ["speak", "speaks", "spoke", "spoken", "speaking"],
    switch: ["switch", "switches", "switched", "switching"],
    talk: ["talk", "talks", "talked", "talking"],
    tend: ["tend", "tends", "tended", "tending"],
    try: ["try", "tries", "tried", "trying"],
    warm: ["warm", "warms", "warmed", "warming"],
    work: ["work", "works", "worked", "working"],
    concentrate: ["concentrate", "concentrates", "concentrated", "concentrating"],
    impose: ["impose", "imposes", "imposed", "imposing"],
    invest: ["invest", "invests", "invested", "investing"],
  };

  const PREP_ZH = {
    of: "……的",
    in: "在……里",
    on: "在……上",
    at: "在……",
    by: "被……，通过……",
    for: "为了……",
    with: "用……，与……一起",
    from: "从……",
    about: "关于……",
    into: "进入……",
    over: "在……上方，超过……",
    after: "在……之后",
    before: "在……之前",
    between: "在……之间",
    through: "通过……，穿过……",
    during: "在……期间",
    without: "没有……",
    within: "在……之内",
    under: "在……下面",
    against: "反对……，靠着……",
    among: "在……之中",
    across: "穿过……",
    around: "在……周围",
    behind: "在……后面",
    beyond: "超出……",
    toward: "朝向……",
    towards: "朝向……",
    upon: "在……上",
    onto: "到……上",
  };

  const DETERMINER_ZH = {
    a: "",
    an: "",
    the: "",
    this: "这个",
    that: "那个",
    these: "这些",
    those: "那些",
    my: "我的",
    his: "他的",
    her: "她的",
    their: "他们的",
    our: "我们的",
    your: "你的",
    its: "它的",
    some: "一些",
    any: "任何",
    no: "没有",
    every: "每个",
    each: "每个",
  };

  const MODIFIER_ZH = {
    surrounding: "周围的",
    following: "随后的",
    "well-versed": "精通的",
  };

  const ADJECTIVES = new Set(["special", "relational", "scientific", "federal", "nonstandard", "upper", "extra", "modern", "great", "important", "new", "vast", "particular", "future", "past", "other", "following", "surrounding", "public", "royal", "human", "unanimous", "long", "less", "fortunate", "dubious", "national", "essential", "increased", "next", "graduate", "socially", "integrated", "accidental", "significant", "main", "major", "local", "foreign", "political", "economic", "social", "natural", "basic", "common", "certain", "various", "several", "many", "much", "few", "little", "good", "bad", "high", "low", "old", "young", "early", "late", "big", "small", "large", "right", "left", "whole", "same", "different", "own"]);

  const SENSE_HINT = {
    market: "市场",
    markets: "市场",
    field: "领域",
    fields: "领域",
    school: "学校",
    thinking: "想法",
    sign: "符号",
    signs: "符号",
    election: "选举",
    elections: "选举",
    beating: "殴打",
    beatings: "殴打",
    graduate: "研究生",
    next: "下一个",
    baal: "巴力",
    psalms: "诗篇",
    psalmist: "诗篇作者",
    hills: "山",
    hill: "山",
    beam: "横梁",
    bound: "界限",
    make: "使得",
    draw: "得出",
    taking: "作出",
    take: "作出",
  };

  const PRONOUN_ZH = {
    i: "我",
    you: "你",
    he: "他",
    she: "她",
    it: "它",
    we: "我们",
    they: "他们",
    me: "我",
    him: "他",
    them: "他们",
    us: "我们",
    one: "一",
    everyone: "每个人",
  };

  const IRREGULAR_PP = new Set(["found", "made", "done", "gone", "seen", "taken", "given", "known", "written", "spoken", "broken", "chosen", "driven", "eaten", "fallen", "forgotten", "hidden", "ridden", "risen", "shown", "sung", "swum", "thrown", "worn", "won", "built", "bought", "brought", "caught", "taught", "thought", "sought", "sold", "told", "held", "kept", "left", "lost", "meant", "met", "paid", "said", "sent", "spent", "stood", "understood", "become", "come", "run", "cut", "hit", "put", "set", "let", "read", "heard", "felt", "got", "begun", "drawn", "grown", "blown", "flown", "thrown", "worn"]);

  const CLAUSE_START = new Set(["because", "although", "though", "if", "unless", "when", "while", "since", "before", "after", "until", "where", "whether"]);  const PARTICLES = new Set(["up", "out", "off", "on", "in", "away", "back", "down", "over", "through", "along", "around", "about", "across"]);
  const PREPS = new Set(["in", "on", "at", "by", "for", "with", "from", "of", "about", "into", "over", "after", "before", "between", "through", "during", "without", "within", "under", "against", "among", "across", "around", "behind", "beyond", "toward", "towards", "upon", "onto"]);
  const CLAUSE = {
    because: "原因状语从句",
    although: "让步状语从句",
    though: "让步状语从句",
    if: "条件状语从句",
    unless: "条件状语从句",
    when: "时间状语从句",
    while: "时间或让步状语从句",
    since: "时间或原因状语从句",
    before: "时间状语从句",
    after: "时间状语从句",
    until: "时间状语从句",
    where: "地点状语从句或定语从句",
    why: "名词性从句",
    that: "名词性从句或定语从句",
    which: "定语从句",
    who: "定语从句",
    whom: "定语从句",
    whose: "定语从句",
    whether: "名词性从句",
  };
  const FINITE = /\b(am|is|are|was|were|be|been|being|have|has|had|do|does|did|can|could|may|might|must|shall|should|will|would|[A-Za-z]+ed)\b/i;
  const PRONOUNS = new Set(["i", "you", "he", "she", "it", "we", "they"]);
  const ARTICLES = new Set(["a", "an", "the", "this", "that", "these", "those", "my", "his", "her", "their", "our", "your", "its"]);
  const FUNCTION = new Set(["a", "an", "the", "this", "that", "these", "those", "my", "his", "her", "their", "our", "your", "its", "some", "any", "no", "every", "each"]);
  const COMMON_VERBS = new Set(["keep", "keeps", "show", "shows", "fund", "funds", "make", "makes", "made", "become", "becomes", "became", "survive", "survives", "seem", "seems", "seemed", "include", "includes", "regard", "regards", "plan", "plans", "try", "tries", "publish", "determine", "rate", "pay", "hear", "heard", "bring", "brought", "feel", "felt", "support", "supported", "require", "requires", "compute", "computed", "increase", "increased", "find", "found", "say", "says", "see", "saw", "take", "takes", "took", "give", "gives", "gave", "get", "gets", "got", "go", "goes", "went", "come", "comes", "came", "use", "uses", "used", "need", "needs", "want", "wants", "know", "knows", "think", "thinks", "look", "looks", "work", "works", "call", "calls", "help", "helps", "play", "plays", "run", "runs", "move", "moves", "live", "lives", "believe", "believes", "hold", "holds", "bring", "leave", "leaves", "left", "put", "puts", "mean", "means", "set", "sets", "let", "lets", "begin", "begins", "began", "start", "starts", "turn", "turns", "ask", "asks", "change", "changes", "follow", "follows", "stop", "stops", "create", "creates", "open", "opens", "walk", "walks", "win", "wins", "won", "offer", "offers", "offered", "read", "reads", "write", "writes", "wrote", "spend", "spends", "spent", "grow", "grows", "grew", "cut", "cuts", "reach", "reaches", "kill", "kills", "remain", "remains", "suggest", "suggests", "raise", "raises", "pass", "passes", "sell", "sells", "sold", "decide", "decides", "return", "returns", "explain", "explains", "develop", "develops", "carry", "carries", "break", "breaks", "receive", "receives", "agree", "agrees", "hit", "hits", "produce", "produces", "eat", "eats", "cover", "covers", "catch", "catches", "draw", "draws", "choose", "chooses", "fail", "fails", "build", "builds", "built", "sit", "sits", "stand", "stands", "lose", "loses", "lost", "pay", "pays", "paid", "meet", "meets", "met", "include", "continue", "continues", "learn", "learns", "lead", "leads", "understand", "understands", "watch", "watches", "speak", "speaks", "allow", "allows", "add", "adds", "appear", "appears", "serve", "serves", "die", "dies", "send", "sends", "sent", "expect", "expects", "stay", "stays", "fall", "falls", "fell", "cut", "reach", "kill", "remain", "suggest", "raise", "pass", "sell", "decide", "return", "explain", "happen", "happens", "provide", "provides", "sit", "stand", "lose", "pay", "meet", "include", "continue", "set", "learn", "change", "lead", "understand", "watch", "follow", "stop", "create", "speak", "read", "allow", "add", "spend", "grow", "open", "walk", "win", "offer", "remember", "remembers", "love", "loves", "consider", "considers", "buy", "buys", "bought", "wait", "waits", "serve", "die", "send", "expect", "build", "stay", "fall", "cut", "reach", "kill", "remain"]);

  function isVerbish(word) {
    const lowerWord = String(word || "").toLowerCase();
    if (!lowerWord) return false;
    if (FINITE.test(lowerWord) || COMMON_VERBS.has(lowerWord)) return true;
    return /ed$/.test(lowerWord) && lowerWord.length > 3;
  }

  function isParticiple(word) {
    const lowerWord = String(word || "").toLowerCase();
    return /(?:ed|ing)$/.test(lowerWord) && lowerWord.length > 4;
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function phraseEntries() {
    return Object.entries(PHRASES).sort((a, b) => b[0].length - a[0].length);
  }

  function cleanGloss(line) {
    return String(line || "")
      .replace(/^(n|v|adj|adv|prep|conj|pron|int|vt|vi)\.\s*/i, "")
      .split(/[；;]/)[0]
      .split(/[，,]/)[0]
      .replace(/（[^）]*）/g, "")
      .replace(/\([^)]*\)/g, "")
      .trim();
  }

  function pickGloss(word, role, lookup) {
    const lowerWord = String(word || "").toLowerCase();
    if (MODIFIER_ZH[lowerWord] && role === "adj") return MODIFIER_ZH[lowerWord];
    if (DETERMINER_ZH[lowerWord] !== undefined) return DETERMINER_ZH[lowerWord];
    if (/^\d+$/.test(lowerWord)) return lowerWord;
    if (lowerWord === "second") return "第二";
    if ((lowerWord === "call" || lowerWord === "called") && role === "verb") return "称呼";
    if (PRONOUN_ZH[lowerWord]) return PRONOUN_ZH[lowerWord];
    if (lowerWord === "one") return "一";
    if (SENSE_HINT[lowerWord] && role !== "verb") return role === "adj" ? `${SENSE_HINT[lowerWord]}的` : SENSE_HINT[lowerWord];
    if (SENSE_HINT[lowerWord] && role === "verb") return SENSE_HINT[lowerWord];
    const info = typeof lookup === "function" ? lookup(word) || {} : {};
    const senses = Array.isArray(info.senses) ? info.senses.map((row) => row.t || row) : [];
    const lines = senses.length ? senses : String(info.meaning || "").split(/\n+/);
    const prefer = role === "adj" ? /^adj\./i : role === "verb" ? /^v\./i : role === "noun" ? /^n\./i : null;
    let line = (prefer && lines.find((item) => prefer.test(item))) || "";
    if (!line && role === "adj") {
      const nearby = lines.find((item) => /周围|随后|增加|精通/.test(item));
      if (nearby) line = nearby;
    }
    if (!line) line = lines[0] || "";
    let text = cleanGloss(line);
    if (role === "adj" && text && !text.endsWith("的")) text += "的";
    return text || word;
  }

  function composeObject(words, lookup) {
    return words
      .map((word, index) => {
        const lowerWord = word.text.toLowerCase();
        if (DETERMINER_ZH[lowerWord] !== undefined) return DETERMINER_ZH[lowerWord];
        const next = words[index + 1];
        const role = next && !PREPS.has(next.text.toLowerCase()) && (ADJECTIVES.has(lowerWord) || Boolean(MODIFIER_ZH[lowerWord]) || /(?:ed|ing|al|ous|ive|ful|less|able|ible)$/i.test(lowerWord)) ? "adj" : "noun";
        return pickGloss(word.text, role, lookup);
      })
      .join("");
  }

  function prepMeaning(prep, objectWords, lookup) {
    const objectText = composeObject(objectWords, lookup) || "……";
    const pattern = PREP_ZH[prep] || `${prep}……`;
    if (prep === "of") return `${objectText}的`;
    if (pattern.includes("……")) return pattern.replace("……", objectText);
    return `${pattern}${objectText}`;
  }

  function verbMeaning(words, lookup) {
    const verb = [...words].reverse().find((word) => !PREPS.has(word.text.toLowerCase()) && !PARTICLES.has(word.text.toLowerCase()) && !/^(am|is|are|was|were|be|been|being|to)$/i.test(word.text));
    const prep = words.find((word) => PREPS.has(word.text.toLowerCase()) || PARTICLES.has(word.text.toLowerCase()));
    const verbText = pickGloss(verb ? verb.text : words[words.length - 1].text, "verb", lookup);
    const passive = /^(am|is|are|was|were|be|been|being)$/i.test(words[0].text);
    const infinitive = /^to$/i.test(words[0].text);
    let meaning = verbText;
    if (passive) meaning = `被${verbText}`;
    if (infinitive) meaning = verbText;
    if (prep) {
      const prepKey = prep.text.toLowerCase();
      const pattern = (PREP_ZH[prepKey] || `${prepKey}……`).replace(/……/g, "……");
      const filled = pattern.includes("……") ? pattern.replace("……", "……") : pattern;
      meaning = passive ? `${meaning}，${filled.replace("……", "某处或某物")}` : `${meaning}，${filled.replace("……", "某人或某物")}`;
    }
    return meaning;
  }

  function isBe(word) {
    return /^(am|is|are|was|were|be|been|being)$/i.test(word);
  }

  function isParticipleForm(word) {
    const lowerWord = String(word || "").toLowerCase();
    return IRREGULAR_PP.has(lowerWord) || (/ed$/.test(lowerWord) && lowerWord.length > 3);
  }

  function isTaken(taken, start, end) {
    for (let i = start; i < end; i += 1) {
      if (taken[i]) return true;
    }
    return false;
  }

  function findPhrases(sentence, lookup) {
    const lower = sentence.toLowerCase();
    const taken = new Array(sentence.length).fill(false);
    const found = [];

    const verbHeads = new Set(["appeal", "appeals", "appealed", "appealing", "turn", "turns", "turned", "turning", "hold", "holds", "held", "holding", "used"]);
    for (const [base, forms] of Object.entries(VERB_FORMS)) {
      verbHeads.add(base);
      for (const form of forms) verbHeads.add(form);
    }

    function wordKey(text) {
      return String(text || "").toLowerCase().replace(/[^a-z']/g, "");
    }

    function allowPhrase(sentence, at, phrase) {
      const lowerPhrase = phrase.toLowerCase();
      const prevWord = wordKey(sentence.slice(0, at).trim().split(/\s+/).pop() || "");
      const nextWord = wordKey(sentence.slice(at + phrase.length).trim().split(/\s+/)[0] || "");
      if (lowerPhrase === "after all" && /^(the|a|an|this|that|these|those|my|his|her|their|our|your|its)$/.test(nextWord)) return false;
      if ((lowerPhrase === "in public" || lowerPhrase === "in private") && nextWord && !/^(and|or|but|when|while|if|because|as|so|yesterday|today|now|then|too|again|here|there)$/.test(nextWord)) return false;
      if (lowerPhrase === "along with" && /^(get|gets|got|getting|go|goes|went|going|gone)$/.test(prevWord)) return false;
      if (lowerPhrase === "together with" && /^(hold|holds|held|holding|keep|keeps|kept|keeping|hang|hangs|hung|hanging|stick|sticks|stuck|sticking|bind|binds|bound|binding)$/.test(prevWord)) return false;
      if (lowerPhrase === "at once" && prevWord === "all") return false;
      if (/^(thought|thoughts) (of|about)$/.test(lowerPhrase) && /^(the|a|an|this|that|his|her|their|our|my|your|its|no|any|much|little|mere|slight|some|every)$/.test(prevWord)) return false;
      if (lowerPhrase === "appeal to" && /^(a|an|the|this|that|his|her|their|our|my|your|its|no|any|much|little|some|every)$/.test(prevWord)) return false;
      if (lowerPhrase === "calls on") {
        const prev2 = wordKey(sentence.slice(0, at).trim().split(/\s+/).slice(-2, -1)[0] || "");
        if (/^(make|makes|made|making|pay|pays|paid|paying|receive|receives|received|receiving|get|gets|got|getting)$/.test(prev2)) return false;
      }
      if (lowerPhrase === "work on" && /^(reference|book|paper|article|study|research|essay|report|volume|text)$/.test(prevWord)) return false;
      if (lowerPhrase === "work on" && /^(christmas|sunday|monday|tuesday|wednesday|thursday|friday|saturday|weekends?|holidays?)$/.test(nextWord)) return false;
      if (lowerPhrase === "threat to" && nextWord === "kill") return false;
      if (lowerPhrase === "contribution to" && nextWord === "be") return false;
      if (lowerPhrase === "go up" && nextWord && /^(mt|mount)$/.test(nextWord)) return true;
      if (lowerPhrase === "got out" && nextWord && !/^(of|from)$/.test(nextWord)) return false;
      if (lowerPhrase === "as usual" && prevWord === "business") return false;
      if (lowerPhrase === "take in" && nextWord === "the" ) {
        const after = wordKey(sentence.slice(at + phrase.length).trim().split(/\s+/).slice(1, 2)[0] || "");
        if (after === "region") return false;
      }
      const head = lowerPhrase.split(" ")[0];
      if (!verbHeads.has(head)) return true;
      if (["a", "an", "the", "my", "his", "her", "their", "our", "your", "its", "no", "some", "any", "much", "little", "more", "less", "another", "other", "every", "each", "few", "several", "wrong"].includes(prevWord)) return false;
      return true;
    }

    function usedToMeaning(sentence, item) {
      const text = item.text.toLowerCase();
      if (/^get used to$/.test(text)) return "习惯于";
      const prevWords = sentence.slice(0, item.start).trim().split(/\s+/).map(wordKey).filter(Boolean);
      const prevWord = prevWords[prevWords.length - 1] || "";
      const prev2 = prevWords[prevWords.length - 2] || "";
      const beForm = /^(am|is|are|was|were|be|been|being)$/;
      const beContext = /^(?:am|is|are|was|were|be|been|being) used to$/.test(text) || beForm.test(prevWord) || (prevWord === "not" && beForm.test(prev2));
      if (!beContext) return "过去常常";
      const rest = sentence.slice(item.end).trim().split(/\s+/);
      const nextWord = wordKey(rest[0] || "");
      const afterWord = wordKey(rest[1] || "");
      if (!nextWord || nextWord.endsWith("ing")) return "习惯于";
      if (/^(the|a|an|this|that|these|those|my|his|her|their|our|your|its|it|them|him|me|us|you|some|any|no|all|both|each|every|another|other|such|hard|much|more|less)$/.test(nextWord) || ADJECTIVES.has(nextWord)) return "习惯于";
      if (COMMON_VERBS.has(nextWord) || VERB_FORMS[nextWord]) return "被用来";
      if (/^(the|a|an|this|that|these|those|my|his|her|their|our|your|its|it|him|them|me|us|you)$/.test(afterWord) || PREPS.has(afterWord) || PARTICLES.has(afterWord)) return "被用来";
      return "习惯于";
    }

    function occupy(start, end, text, meaning) {
      for (let i = start; i < end; i += 1) {
        if (taken[i]) return false;
      }
      for (let i = start; i < end; i += 1) taken[i] = true;
      found.push({ start, end, text: sentence.slice(start, end), meaning });
      return true;
    }

    for (const [phrase, meaning] of phraseEntries()) {
      let from = 0;
      while (from < lower.length) {
        const at = lower.indexOf(phrase, from);
        if (at < 0) break;
        const before = at === 0 ? " " : lower[at - 1];
        const after = lower[at + phrase.length] || " ";
        if (!/[a-z]/.test(before) && !/[a-z]/.test(after) && allowPhrase(sentence, at, phrase)) occupy(at, at + phrase.length, phrase, meaning);
        from = at + phrase.length;
      }
    }

    for (const [phrase, meaning] of phraseEntries()) {
      const parts = phrase.split(" ");
      const forms = VERB_FORMS[parts[0]];
      if (!forms || parts.length < 2) continue;
      for (const form of forms) {
        if (form === parts[0]) continue;
        const variant = [form, ...parts.slice(1)].join(" ");
        let from = 0;
        while (from < lower.length) {
          const at = lower.indexOf(variant, from);
          if (at < 0) break;
          const before = at === 0 ? " " : lower[at - 1];
          const after = lower[at + variant.length] || " ";
          if (!/[a-z]/.test(before) && !/[a-z]/.test(after) && allowPhrase(sentence, at, variant)) occupy(at, at + variant.length, variant, meaning);
          from = at + variant.length;
        }
      }
    }

    for (const item of found) {
      if (!/\bused to$/i.test(item.text)) continue;
      item.meaning = usedToMeaning(sentence, item);
    }
    for (const item of found) {
      const text = item.text.toLowerCase();
      const nextWord = wordKey(sentence.slice(item.end).trim().split(/\s+/)[0] || "");
      const afterWord = wordKey(sentence.slice(item.end).trim().split(/\s+/)[1] || "");
      if (/^(turn|turns|turned|turning) out$/.test(text)) {
        if (nextWord === "to" && afterWord === "be") item.meaning = "结果是";
        else if (/^(the|a|an|this|that|these|those|my|his|her|their|our|your|its)$/.test(nextWord) && /^(light|lights|lamp|lamps)$/.test(afterWord)) item.meaning = "关掉";
        else if (nextWord) item.meaning = "生产出";
      }
      if (/^up to$/.test(text)) {
        const prevWord = wordKey(sentence.slice(0, item.start).trim().split(/\s+/).pop() || "");
        item.meaning = /^(is|are|was|were|be|been|being)$/.test(prevWord) ? "由……决定" : "达到，直到，多达";
      }
      if (/^(this|that|a|an|the|some|any|another|each|every|one)?\s*kind of$/.test(text) || text === "kind of") {
        const prevWord = wordKey(sentence.slice(0, item.start).trim().split(/\s+/).pop() || "");
        if (/^(a|an|the|this|that|these|those|some|any|another|each|every|one|what)$/.test(prevWord)) item.meaning = "一种，某种";
      }
      if (/^(turn|turns|turned|turning) on$/.test(text)) {
        if (/^(the|a|an|this|that|my|his|her|their|our|your|its)$/.test(nextWord) && /^(machine|machines|light|lights|lamp|lamps|computer|computers|engine|engines|radio|television|tv|tap|water|gas)$/.test(afterWord)) item.meaning = "打开";
        else if (nextWord === "the" || nextWord === "a" || nextWord === "an" || /^(him|her|them|me|us|you)$/.test(nextWord)) item.meaning = nextWord === "the" || nextWord === "a" || nextWord === "an" ? item.meaning : "攻击";
        if (/^(him|her|them|me|us|you|mailman|man|woman|boy|girl|dog)$/.test(nextWord) || /^(mailman|man|woman|boy|girl|dog|child|children|people)$/.test(afterWord)) item.meaning = "攻击";
      }
    }

    found.sort((a, b) => a.start - b.start);
    return found;
  }

  function markSentence(sentence, phrases) {
    let html = "";
    let cursor = 0;
    for (const phrase of phrases) {
      html += escapeHtml(sentence.slice(cursor, phrase.start));
      html += `<mark class="phrase">${escapeHtml(phrase.text)}</mark>`;
      cursor = phrase.end;
    }
    html += escapeHtml(sentence.slice(cursor));
    return html;
  }

  function looksLikeClause(text) {
    if (FINITE.test(text) || /\b(i|you|he|she|it|we|they)\s+[a-z]+/i.test(text)) return true;
    return (text.match(/[A-Za-z]+/g) || []).some((word) => COMMON_VERBS.has(word.toLowerCase()));
  }

  function mainClause(sentence) {
    const comma = sentence.indexOf(",");
    if (comma > 0 && comma < sentence.length - 8) {
      const left = sentence.slice(0, comma).trim();
      const right = sentence.slice(comma + 1).trim();
      const intro = /^(according to|owing to|because of|due to|in spite of|instead of|because|although|though|if|unless|when|while|since|before|after|until|in |on |at |by |for |with |from )/i.test(left);
      const leftWords = left.split(/\s+/).length;
      if (right && (intro || (leftWords <= 6 && !looksLikeClause(left)))) return right;
    }
    const lead = sentence.match(/^(because|although|though|if|unless|when|while|since|before|after|until)\b/i);
    if (!lead) return sentence;
    const words = sentence.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
    let seenVerb = false;
    for (let i = 1; i < words.length - 1; i += 1) {
      const word = words[i];
      if (!seenVerb && (isVerbish(word) || PRONOUNS.has(words[i - 1].toLowerCase()))) {
        seenVerb = true;
        continue;
      }
      if (seenVerb && (PRONOUNS.has(word.toLowerCase()) || ARTICLES.has(word.toLowerCase()))) {
        const needle = ` ${word.toLowerCase()} `;
        const at = sentence.toLowerCase().lastIndexOf(needle);
        if (at > 0) return sentence.slice(at + 1).trim();
      }
    }
    return sentence;
  }

  function guessTrunk(sentence) {
    const focus = mainClause(sentence);
    const question = focus.match(/^(am|is|are|was|were|do|does|did|have|has|had|can|could|will|would|shall|should|may|might|must)\s+(i|you|he|she|it|we|they|the|a|an|this|these|those|my|his|her|their|our)\b(.*)$/i);
    if (question && !/^(have|has|had)\s+to\b/i.test(focus)) {
      const rest = `${question[2]}${question[3]}`;
      const verbAt = rest.search(/\b(am|is|are|was|were|be|been|being|have|has|had|do|does|did|can|could|may|might|must|shall|should|will|would|supposed|[A-Za-z]+ed)\b/i);
      const subject = (verbAt > 0 ? rest.slice(0, verbAt) : rest.split(/\s+/).slice(0, 3).join(" ")).trim();
      return {
        subject: subject || "句子前部",
        predicate: `${question[1]} ${verbAt > 0 ? rest.slice(verbAt) : rest}`.trim(),
      };
    }
    const words = focus.match(/[A-Za-z]+(?:['’][A-Za-z]+)?/g) || [];
    if (words[0] && (isVerbish(words[0]) || /^(have|has|had)$/i.test(words[0]))) {
      return { subject: "（省略）", predicate: focus };
    }
    for (let i = 1; i < words.length; i += 1) {
      if (!isVerbish(words[i]) && !COMMON_VERBS.has(words[i].toLowerCase())) continue;
      const prev = words[i - 1].toLowerCase();
      if (ARTICLES.has(prev) || PREPS.has(prev) || prev === "to" || /^(that|which|who|whom|whose)$/.test(prev)) continue;
      const at = focus.search(new RegExp(`\\b${words[i].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"));
      if (at <= 0) continue;
      return {
        subject: focus.slice(0, at).trim().replace(/[,:;]$/, "") || "句子前部",
        predicate: focus.slice(at).trim(),
      };
    }
    return { subject: focus, predicate: "" };
  }

  function analyzeExample(sentence, chinese, lookup) {
    const text = String(sentence || "").trim();
    const phrases = findPhrases(text, lookup);
    const trunk = guessTrunk(text);
    const layers = [];
    const lower = text.toLowerCase();

    if (trunk.predicate) {
      layers.push(`主干可以先看成：${trunk.subject} + ${trunk.predicate.split(/[,:;]/)[0].trim()}`);
    } else {
      layers.push("这句较短，先抓住主语和谓语，再看后面的补充成分。");
    }

    for (const [marker, label] of Object.entries(CLAUSE)) {
      const re = new RegExp(`\\b${marker}\\b`, "i");
      if (!re.test(text)) continue;
      if (marker === "that" && !/\bthat\s+(i|you|he|she|it|we|they|the|a|an|this|these|those|[a-z]+ed|is|are|was|were|can|could|will|would|may|might|must|should)\b/i.test(text)) continue;
      layers.push(`句中有 ${marker}，这里多半引出${label}。`);
    }

    if (/,/.test(text)) layers.push("逗号前后往往是主句和补充说明，先读逗号切开的前半或后半，再合起来看。");
    if (/\bto\s+[a-z]+/i.test(text) && !/\b(according|owing|due)\s+to\b/i.test(text)) {
      layers.push("句中有不定式 to do，它常作目的、宾语或后置修饰。");
    }
    if (!/\b(which|who|whom|that)\b/i.test(text) && /\b[a-z]+s\s+(it|they|he|she|we)\s+[a-z]+ed\b/i.test(text)) {
      layers.push("有的定语从句省略了 that/which，阅读时要把省略的关系词补回来。");
    }
    if (/\b(not|never|no|hardly|scarcely|n't)\b/i.test(lower) || /n't\b/i.test(lower)) {
      layers.push("注意否定词的位置，否定范围可能只管谓语，也可能延伸到后面的成分。");
    }
    if (/\bsuch\b.+\b(you|he|she|they|we|it)\b/i.test(text)) {
      layers.push("such 后面常接结果或补充说明，先抓住 such 修饰的名词，再读后面的分句。");
    }
    if (phrases.length) {
      layers.push(`先把标出的短语当作一个整体：${phrases.map((item) => item.text).join("；")}。`);
    }

    const phraseLines = phrases.map((item) => `${item.text}：${item.meaning}`);
    return {
      sentence: text,
      chinese: chinese || "",
      markedHtml: markSentence(text, phrases),
      phrases,
      trunk,
      layers,
      phraseLines,
    };
  }

  root.analyzeExample = analyzeExample;
})(typeof window !== "undefined" ? window : globalThis);
