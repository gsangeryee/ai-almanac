const modes = {
  ai: {
    title: "AI 编程",
    seal: "机 宜",
    tone: "让它先冲",
    note: "适合让 AI 打头阵。人类别当甩手掌柜，负责验收和及时刹车。",
    good: ["先让 AI 起稿", "批量补测试", "生成迁移草案", "让模型出三案"],
    bad: ["闭眼粘贴", "一口吞全仓", "把安全感外包"],
  },
  human: {
    title: "人类编程",
    seal: "人 宜",
    tone: "亲自上桌",
    note: "今天别全交给模型。复杂判断得人来，AI 可以递水，别让它开船。",
    good: ["重画边界", "读核心源码", "修暗坑状态", "写人话注释"],
    bad: ["省脑硬莽", "让工具拍板", "困了还合并"],
  },
  humanAid: {
    title: "人类辅助 AI 编程",
    seal: "人 辅",
    tone: "你定方向",
    note: "AI 负责手速，人类负责脑子。先给验收线，不然它会自信地跑偏。",
    good: ["写验收线", "喂失败用例", "分段审 patch", "先定反例"],
    bad: ["只说再好点", "边做边改命", "不看 diff 点头"],
  },
  aiAid: {
    title: "AI 辅助人类编程",
    seal: "机 辅",
    tone: "副驾在线",
    note: "你主写，AI 查漏补刀。它负责提醒你别装没看见红灯。",
    good: ["让 AI review", "追报错源头", "比较实现", "解释陌生依赖"],
    bad: ["把讨论聊飞", "被建议带跑", "无测自我感动"],
  },
  none: {
    title: "诸事不宜",
    seal: "闭 关",
    tone: "先别上头",
    note: "今天代码气压低。适合整理现场，别开大招。真要改，控制在一屏内。",
    good: ["备份配置", "清过期草稿", "整理 TODO", "写清楚记录"],
    bad: ["大版本升级", "深夜重构", "赌应该没事", "热修后开香槟"],
  },
};

const stars = ["Prompt 星", "Token 门", "Diff 宫", "Merge 位", "Cache 台", "Vector 井", "Context 房", "Lint 灯"];
const conflicts = ["冲空白需求", "冲 flaky 测试", "煞循环依赖", "煞过期文档", "冲魔法数字", "煞隐式状态"];
const blessings = ["先跑测试，少靠玄学", "commit 宜短，锅宜小", "上下文满了就开新局", "先复现，别脑补", "需求写小，福报变大"];
const luckyTimes = ["辰时 07:00-09:00", "巳时 09:00-11:00", "午时 11:00-13:00", "申时 15:00-17:00", "酉时 17:00-19:00", "亥时 21:00-23:00"];
const zodiacSigns = [
  { name: "白羊座", tone: "火力过猛", aspect: "火星冲代码洁癖", text: "适合开局，不适合硬刚。先冲可以，别把 repo 点着。" },
  { name: "金牛座", tone: "稳如老库", aspect: "土星拱老项目", text: "宜慢慢磨，别嫌笨。今天靠谱比酷更值钱。" },
  { name: "双子座", tone: "脑内开会", aspect: "水星乱入需求会", text: "想法很多，先闭环一个。别把灵感聊成事故。" },
  { name: "巨蟹座", tone: "情绪缓存", aspect: "月亮照亮旧 bug", text: "适合修旧账。别和报错谈感情，它没有心。" },
  { name: "狮子座", tone: "王者别飘", aspect: "太阳合并主分支", text: "气场很强，适合展示。不适合无测试裸奔。" },
  { name: "处女座", tone: "洁癖上线", aspect: "水星擦亮 lint", text: "宜抠细节。别重构上瘾，差不多也算福报。" },
  { name: "天秤座", tone: "选择困难", aspect: "金星摇摆架构图", text: "两案都行时，选更好删的。优雅不是拖延。" },
  { name: "天蝎座", tone: "暗坑雷达", aspect: "冥王星盯上边界值", text: "适合查隐患。别阴谋论，先复现再开麦。" },
  { name: "射手座", tone: "想去远方", aspect: "木星拉满探索欲", text: "适合试新工具。不适合顺手升级全家桶。" },
  { name: "摩羯座", tone: "工位修仙", aspect: "土星加班但清醒", text: "宜推进硬活。别苦修到深夜，CPU 和人都要散热。" },
  { name: "水瓶座", tone: "离谱灵感", aspect: "天王星打断常识", text: "有奇招，但先做小实验。别把脑洞直接上生产。" },
  { name: "双鱼座", tone: "梦里 debug", aspect: "海王星雾化需求", text: "适合写原型。不适合猜需求，猜中了也算危险。" },
];
const luckyColors = ["荧光薄荷", "赛博粉", "多巴胺橙", "电子紫", "柠檬绿", "月光银"];
const luckyMemes = ["别上头", "稳住能赢", "先别急", "这把能苟", "少点脑补", "主打清醒"];
const luckyDirections = ["面向测试", "背对热修", "靠近文档", "远离大改", "左转备份", "右转喝水"];
const taskReadings = [
  "此事可做，但别开无双。先划边界，再让键盘上班。",
  "先问三遍为什么。少一点脑补，多一点证据。",
  "可让 AI 起草，人类验骨。没测试就别装稳。",
  "旧债在暗处蹲着。先读历史，再动新念。",
  "宜小步快验，忌豪迈重写。合并前先喝水。",
  "一句话说不清，就先写文档。别让代码当情绪出口。",
];

const statusText = {
  algorithm: "算法版",
  ready: "已记住密钥",
  loading: "模型加持中",
  enhanced: "模型版",
  fallback: "模型不可用，已回退",
  missing: "缺少配置",
};

const providers = {
  deepseek: {
    endpoint: "https://api.deepseek.com/chat/completions",
    model: "deepseek-v4-flash",
  },
  custom: {
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4.1-mini",
  },
};

const providerNames = {
  deepseek: "DeepSeek V4 Flash",
  custom: "自定义模型",
};

const els = {
  datePicker: document.querySelector("#datePicker"),
  taskInput: document.querySelector("#taskInput"),
  todayButton: document.querySelector("#todayButton"),
  rerollButton: document.querySelector("#rerollButton"),
  settingsButton: document.querySelector("#settingsButton"),
  settingsPanel: document.querySelector("#settingsPanel"),
  providerSelect: document.querySelector("#providerSelect"),
  endpointInput: document.querySelector("#endpointInput"),
  modelInput: document.querySelector("#modelInput"),
  apiKeyInput: document.querySelector("#apiKeyInput"),
  clearKeyButton: document.querySelector("#clearKeyButton"),
  generateButton: document.querySelector("#generateButton"),
  llmStatus: document.querySelector("#llmStatus"),
  modelHint: document.querySelector("#modelHint"),
  dateLine: document.querySelector("#dateLine"),
  sealText: document.querySelector("#sealText"),
  verdictTitle: document.querySelector("#verdictTitle"),
  oracleText: document.querySelector("#oracleText"),
  clarityScore: document.querySelector("#clarityScore"),
  contextScore: document.querySelector("#contextScore"),
  mergeScore: document.querySelector("#mergeScore"),
  astroTone: document.querySelector("#astroTone"),
  astroSign: document.querySelector("#astroSign"),
  astroAspect: document.querySelector("#astroAspect"),
  astroText: document.querySelector("#astroText"),
  luckyColor: document.querySelector("#luckyColor"),
  luckyMeme: document.querySelector("#luckyMeme"),
  luckyDirection: document.querySelector("#luckyDirection"),
  goodCount: document.querySelector("#goodCount"),
  badCount: document.querySelector("#badCount"),
  goodList: document.querySelector("#goodList"),
  badList: document.querySelector("#badList"),
  luckyTime: document.querySelector("#luckyTime"),
  starHost: document.querySelector("#starHost"),
  conflict: document.querySelector("#conflict"),
  blessing: document.querySelector("#blessing"),
  taskTitle: document.querySelector("#taskTitle"),
  taskReading: document.querySelector("#taskReading"),
};

let currentAlmanac = null;
let drawSalt = Number(localStorage.getItem("ai-almanac-draw-salt") || "0");
let autoTimer = null;
let modelRequestId = 0;

function hashText(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pick(items, seed, offset = 0) {
  return items[(seed + offset) % items.length];
}

function score(seed, offset) {
  return 42 + ((seed >>> offset) % 57);
}

function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(dateValue) {
  const date = new Date(`${dateValue}T12:00:00`);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(date);
}

function renderList(target, items, seed) {
  target.innerHTML = "";
  const shuffled = [...items].sort((a, b) => hashText(`${seed}:${a}`) - hashText(`${seed}:${b}`));
  shuffled.slice(0, 3).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.append(li);
  });
}

function createAlgorithmAlmanac() {
  const dateValue = els.datePicker.value || todayString();
  const task = els.taskInput.value.trim();
  const seed = hashText(`${dateValue}:${task || "openclaw"}:${drawSalt}`);
  const modeKeys = Object.keys(modes);
  const modeKey = modeKeys[seed % modeKeys.length];
  const mode = modes[modeKey];
  const clarity = score(seed, 3);
  const context = score(seed, 9);
  const merge = score(seed, 15);
  const total = clarity + context + merge;

  return {
    source: "algorithm",
    dateLine: `${formatDate(dateValue)} · 第 ${seed % 64 || 64} 签`,
    modeKey,
    seal: mode.seal,
    verdictTitle: mode.title,
    oracle: makeOracle(modeKey, total, task),
    scores: { clarity, context, merge },
    modeTone: mode.tone,
    modeNote: mode.note,
    astro: createAstrology(seed),
    good: shuffleItems(mode.good, seed).slice(0, 3),
    bad: shuffleItems(mode.bad, seed + 17).slice(0, 3),
    luckyTime: pick(luckyTimes, seed, 1),
    starHost: pick(stars, seed, 2),
    conflict: pick(conflicts, seed, 3),
    blessing: pick(blessings, seed, 4),
    taskTitle: task ? `“${task}”签` : "今日事项签",
    taskReading: pick(taskReadings, seed, 5),
  };
}

function shuffleItems(items, seed) {
  return [...items].sort((a, b) => hashText(`${seed}:${a}`) - hashText(`${seed}:${b}`));
}

function renderListItems(target, items) {
  target.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    target.append(li);
  });
}

function applyAlmanac(almanac) {
  currentAlmanac = almanac;
  els.dateLine.textContent = almanac.dateLine;
  els.sealText.textContent = almanac.seal;
  els.verdictTitle.textContent = almanac.verdictTitle;
  els.oracleText.textContent = almanac.oracle;
  els.clarityScore.textContent = almanac.scores.clarity;
  els.contextScore.textContent = almanac.scores.context;
  els.mergeScore.textContent = almanac.scores.merge;
  els.astroTone.textContent = almanac.astro.tone;
  els.astroSign.textContent = almanac.astro.sign;
  els.astroAspect.textContent = almanac.astro.aspect;
  els.astroText.textContent = almanac.astro.text;
  els.luckyColor.textContent = `幸运色 ${almanac.astro.color}`;
  els.luckyMeme.textContent = `幸运梗 ${almanac.astro.meme}`;
  els.luckyDirection.textContent = `方位 ${almanac.astro.direction}`;
  els.goodCount.textContent = `${almanac.good.length} 事可行`;
  els.badCount.textContent = `${almanac.bad.length} 事当避`;
  els.luckyTime.textContent = almanac.luckyTime;
  els.starHost.textContent = almanac.starHost;
  els.conflict.textContent = almanac.conflict;
  els.blessing.textContent = almanac.blessing;
  els.taskTitle.textContent = almanac.taskTitle;
  els.taskReading.textContent = almanac.taskReading;

  renderListItems(els.goodList, almanac.good);
  renderListItems(els.badList, almanac.bad);

}

function render() {
  applyAlmanac(createAlgorithmAlmanac());
  if (els.apiKeyInput.value.trim()) {
    els.llmStatus.textContent = statusText.ready;
    els.modelHint.textContent = `本签由 ${getModelMasterName()} 大师加持中。失败就算法兜底，不丢人。`;
    scheduleAutoModel();
  } else {
    els.llmStatus.textContent = statusText.algorithm;
    els.modelHint.textContent = "未请大师，算法小童先值班。设置藏起来了，眼不见心不烦。";
  }
}

function createAstrology(seed) {
  const sign = pick(zodiacSigns, seed, 6);
  return {
    sign: sign.name,
    tone: sign.tone,
    aspect: sign.aspect,
    text: sign.text,
    color: pick(luckyColors, seed, 7),
    meme: pick(luckyMemes, seed, 8),
    direction: pick(luckyDirections, seed, 9),
  };
}

function buildPrompt(baseAlmanac) {
  const dateValue = els.datePicker.value || todayString();
  const task = els.taskInput.value.trim() || "今日 AI 编程安排";
  const seed = hashText(`${dateValue}:${task}:${drawSalt}`);

  return [
    "你是一个会写“AI 编程黄历”的产品文案模型。请把算法初稿改写成科技玄学小组件文案。",
    "风格：短、毒舌、可爱、有梗，但不油腻。像黄历，本质是工程建议。不要长篇解释，不要说教。",
    "可少量使用当下中文互联网语气，比如：别上头、稳住、开大、离谱、先别急、这把、打工人，但不要堆梗。",
    "你必须只输出 JSON，不要 Markdown，不要代码块。",
    "JSON 字段必须完全如下：",
    '{"modeKey":"ai|human|humanAid|aiAid|none","seal":"2到4个汉字","verdictTitle":"8字以内","oracle":"22到42字，总判，必须像签文且好笑","modeTone":"6字以内","modeNote":"24到46字","astro":{"sign":"星座名","tone":"6字以内","aspect":"12字以内","text":"24到42字","color":"6字以内","meme":"6字以内","direction":"8字以内"},"good":["每项8字以内","共3项"],"bad":["每项8字以内","共3项"],"luckyTime":"时段","starHost":"6字以内","conflict":"8字以内","blessing":"12字以内","taskReading":"24到48字"}',
    "modeKey 只能从 ai, human, humanAid, aiAid, none 中选择。",
    "不要输出迷信承诺，不要解释为什么，不要超过字段限制。",
    "",
    `日期：${formatDate(dateValue)}`,
    `事项：${task}`,
    `稳定随机种子：${seed}`,
    `算法初稿：${JSON.stringify(baseAlmanac)}`,
  ].join("\n");
}

function saveProviderConfig() {
  localStorage.setItem(
    "ai-almanac-provider",
    JSON.stringify({
      provider: els.providerSelect.value,
      endpoint: els.endpointInput.value.trim(),
      model: els.modelInput.value.trim(),
      apiKey: els.apiKeyInput.value,
    }),
  );
}

function getModelMasterName() {
  const provider = els.providerSelect.value;
  const model = els.modelInput.value.trim();
  if (provider === "deepseek" && model === providers.deepseek.model) return providerNames.deepseek;
  if (provider === "deepseek") return `DeepSeek ${model || "大师"}`;
  return model || providerNames.custom;
}

function loadProviderConfig() {
  const stored = JSON.parse(localStorage.getItem("ai-almanac-provider") || "{}");
  const provider = stored.provider || "deepseek";
  els.providerSelect.value = provider;
  els.endpointInput.value = stored.endpoint || providers[provider].endpoint;
  els.modelInput.value = stored.model || providers[provider].model;
  els.apiKeyInput.value = stored.apiKey || "";
  els.llmStatus.textContent = els.apiKeyInput.value ? statusText.ready : statusText.algorithm;
}

function scheduleAutoModel() {
  window.clearTimeout(autoTimer);
  autoTimer = window.setTimeout(() => {
    generateWithModel({ silent: true });
  }, 650);
}

async function generateWithModel(options = {}) {
  const apiKey = els.apiKeyInput.value.trim();
  const endpoint = els.endpointInput.value.trim();
  const model = els.modelInput.value.trim();

  if (!apiKey || !endpoint || !model) {
    els.llmStatus.textContent = statusText.missing;
    els.modelHint.textContent = "配置不完整，已继续显示算法版。填好密钥后会记住，下次不用重输。";
    applyAlmanac(createAlgorithmAlmanac());
    return;
  }

  saveProviderConfig();
  const requestId = ++modelRequestId;
  els.generateButton.disabled = true;
  els.generateButton.textContent = "加持中";
  els.llmStatus.textContent = statusText.loading;
  els.modelHint.textContent = options.silent ? "自动加持中，别眨眼。" : "模型正在把黄历压短，废话已打包丢弃。";
  const baseAlmanac = createAlgorithmAlmanac();
  applyAlmanac(baseAlmanac);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: "你只输出严格 JSON。内容是创意工程建议，不是事实预测。语言短、有趣、具体。",
          },
          {
            role: "user",
            content: buildPrompt(baseAlmanac),
          },
        ],
        temperature: 0.95,
        max_tokens: 700,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `HTTP ${response.status}`);
    }

    const data = await response.json();
    if (requestId !== modelRequestId) return;
    const content = data?.choices?.[0]?.message?.content?.trim();
    if (!content) throw new Error("模型返回为空");
    const enhanced = normalizeModelAlmanac(JSON.parse(extractJson(content)), baseAlmanac);
    applyAlmanac(enhanced);
    els.llmStatus.textContent = statusText.enhanced;
    els.modelHint.textContent = `本签由 ${getModelMasterName()} 大师加持。短一点，毒一点，今天就这么办。`;
  } catch (error) {
    if (requestId !== modelRequestId) return;
    applyAlmanac(baseAlmanac);
    els.llmStatus.textContent = statusText.fallback;
    els.modelHint.textContent = `模型没接上，算法先顶班。${String(error.message || error).slice(0, 72)}`;
  } finally {
    if (requestId === modelRequestId) {
      els.generateButton.disabled = false;
      els.generateButton.textContent = "加持";
    }
  }
}

function extractJson(content) {
  const trimmed = content.trim();
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed;
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) return fenced[1].trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start !== -1 && end > start) return trimmed.slice(start, end + 1);
  return trimmed;
}

function normalizeModelAlmanac(raw, fallback) {
  const modeKey = modes[raw.modeKey] ? raw.modeKey : fallback.modeKey;
  return {
    ...fallback,
    source: "model",
    modeKey,
    seal: shortText(raw.seal, fallback.seal, 4),
    verdictTitle: shortText(raw.verdictTitle, modes[modeKey].title, 10),
    oracle: shortText(raw.oracle, fallback.oracle, 52),
    modeTone: shortText(raw.modeTone, modes[modeKey].tone, 8),
    modeNote: shortText(raw.modeNote, modes[modeKey].note, 58),
    astro: normalizeAstrology(raw.astro, fallback.astro),
    good: normalizeList(raw.good, fallback.good, 3, 10),
    bad: normalizeList(raw.bad, fallback.bad, 3, 10),
    luckyTime: shortText(raw.luckyTime, fallback.luckyTime, 16),
    starHost: shortText(raw.starHost, fallback.starHost, 12),
    conflict: shortText(raw.conflict, fallback.conflict, 16),
    blessing: shortText(raw.blessing, fallback.blessing, 14),
    taskReading: shortText(raw.taskReading, fallback.taskReading, 58),
  };
}

function normalizeAstrology(raw, fallback) {
  const source = raw && typeof raw === "object" ? raw : {};
  return {
    sign: shortText(source.sign, fallback.sign, 8),
    tone: shortText(source.tone, fallback.tone, 8),
    aspect: shortText(source.aspect, fallback.aspect, 14),
    text: shortText(source.text, fallback.text, 52),
    color: shortText(source.color, fallback.color, 8),
    meme: shortText(source.meme, fallback.meme, 8),
    direction: shortText(source.direction, fallback.direction, 10),
  };
}

function normalizeList(value, fallback, count, maxLength) {
  const source = Array.isArray(value) ? value : fallback;
  const cleaned = source.map((item) => shortText(item, "", maxLength)).filter(Boolean);
  return [...cleaned, ...fallback].slice(0, count);
}

function shortText(value, fallback, maxLength) {
  const text = String(value || fallback || "").replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function makeOracle(modeKey, total, task) {
  const energy = total > 238 ? "大吉" : total > 205 ? "小吉" : total > 165 ? "平" : "先苟";
  const subject = task ? `「${task}」` : "今日代码";
  const tails = {
    ai: `${subject}让 AI 先冲。你别装睡，验收线要站岗。`,
    human: `${subject}今天人脑值班。模型可旁听，别让它拍板。`,
    humanAid: `${subject}你定规矩，AI 打工。先验收，后开跑。`,
    aiAid: `${subject}你主写，AI 补刀。别把建议当圣旨。`,
    none: `${subject}先别开大。整理现场，比硬莽有用。`,
  };
  return `${energy}。${tails[modeKey]}`;
}

els.datePicker.value = todayString();
loadProviderConfig();
els.datePicker.addEventListener("input", render);
els.taskInput.addEventListener("input", render);
els.settingsButton.addEventListener("click", () => {
  const willOpen = els.settingsPanel.hidden;
  els.settingsPanel.hidden = !willOpen;
  els.settingsButton.setAttribute("aria-expanded", String(willOpen));
  els.settingsButton.textContent = willOpen ? "收起" : "换大师";
});
els.providerSelect.addEventListener("change", () => {
  const config = providers[els.providerSelect.value];
  els.endpointInput.value = config.endpoint;
  els.modelInput.value = config.model;
  saveProviderConfig();
  if (els.apiKeyInput.value) {
    els.modelHint.textContent = `本签将由 ${getModelMasterName()} 大师加持。`;
    scheduleAutoModel();
  }
});
els.endpointInput.addEventListener("change", saveProviderConfig);
els.modelInput.addEventListener("change", () => {
  saveProviderConfig();
  if (els.apiKeyInput.value) els.modelHint.textContent = `本签将由 ${getModelMasterName()} 大师加持。`;
});
function handleApiKeyUpdate() {
  saveProviderConfig();
  els.llmStatus.textContent = els.apiKeyInput.value ? statusText.ready : statusText.algorithm;
  els.modelHint.textContent = els.apiKeyInput.value
    ? `密钥已记住，本签将由 ${getModelMasterName()} 大师加持。`
    : "密钥为空，算法小童继续营业。";
}

els.apiKeyInput.addEventListener("input", handleApiKeyUpdate);
els.apiKeyInput.addEventListener("change", () => {
  handleApiKeyUpdate();
  if (els.apiKeyInput.value) scheduleAutoModel();
});
els.clearKeyButton.addEventListener("click", () => {
  els.apiKeyInput.value = "";
  saveProviderConfig();
  els.llmStatus.textContent = statusText.algorithm;
  els.modelHint.textContent = "本机密钥已清除，算法版继续营业。";
});
els.generateButton.addEventListener("click", generateWithModel);
els.todayButton.addEventListener("click", () => {
  els.datePicker.value = todayString();
  drawSalt = 0;
  localStorage.setItem("ai-almanac-draw-salt", String(drawSalt));
  render();
});
els.rerollButton.addEventListener("click", () => {
  drawSalt += 1;
  localStorage.setItem("ai-almanac-draw-salt", String(drawSalt));
  render();
});
render();
