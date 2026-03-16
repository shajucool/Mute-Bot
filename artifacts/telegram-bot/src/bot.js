import TelegramBot from "node-telegram-bot-api";
import { keepAlive } from "./keepAlive.js";

keepAlive();

const BOT_TOKEN = "8643641206:AAEslddAvuVgxAItc4oGI5uqotrnyY-WdUw";
const OWNER_ID = 7109454163;
const OWNER_USERNAME = "@casperthe6ix";

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

const lastMessageByChatId = new Map();

bot.on("message", (msg) => {
  if (!msg.from || !msg.chat || msg.chat.type === "private") return;
  if (msg.text && msg.text.startsWith("/")) return;
  lastMessageByChatId.set(msg.chat.id, msg.from);
});

const MUTE_COMMANDS = [
  { cmd: "shutup",      reply: "Shut Your Stinkin Mouth 🤐"          },
  { cmd: "shush",       reply: "Stop Yappin 🤫"                       },
  { cmd: "ftg",         reply: "Ferme Ta Gueule big 😤"               },
  { cmd: "bec",         reply: "Aie Bec! 🫡"                          },
  { cmd: "stopbarking", reply: "Stop Barking Bitch 🐕"                },
  { cmd: "artdejapper", reply: "Arrete d'aboyer ptit chiwawa 🐩"      },
  { cmd: "sybau",       reply: "Shut Your Bitch Ahhh Up 🤐"           },
  { cmd: "goofy",       reply: "You're Gay, you can't talk faggot 🏳️‍🌈" },
  { cmd: "keh",         reply: "ferme ta jgole va shifter ptite sharmouta 🤡" },
];

const OWNER_COMMANDS = ["papa", "pere", "boss", "patron", "chef", "owner", "roi", "king"];

const DAD_REPLIES = {
  fr: "Tu ne dis pas à ton père de se taire ! 😤",
  en: "You don't tell your dad to shut up! 😤",
  es: "¡No le dices a tu papá que se calle! 😤",
  de: "Du sagst deinem Vater nicht, er soll die Klappe halten! 😤",
  ar: "لا تقول لأبيك أن يصمت! 😤",
  pt: "Você não manda seu pai calar a boca! 😤",
  it: "Non dici al tuo papà di stare zitto! 😤",
  ru: "Ты не говоришь отцу заткнуться! 😤",
  nl: "Je zegt niet tegen je vader dat hij zijn mond moet houden! 😤",
  tr: "Babanıza çeneni kapat demezsin! 😤",
  pl: "Nie mówisz ojcu, żeby się zamknął! 😤",
  zh: "你不能叫你爸爸闭嘴！😤",
  ja: "お父さんに黙れとは言えないよ！😤",
  ko: "아버지한테 입 닥치라고 하면 안 돼! 😤",
  hi: "आप अपने पिता को चुप रहने के लिए नहीं कह सकते! 😤",
  ro: "Nu îi spui tatălui tău să tacă! 😤",
  sv: "Du säger inte till din pappa att hålla käften! 😤",
  da: "Du siger ikke til din far, at han skal holde sin kæft! 😤",
  no: "Du sier ikke til faren din at han skal holde kjeft! 😤",
  fi: "Et sano isällesi, että hän pitää turpansa kiinni! 😤",
  hu: "Nem mondod apádnak, hogy fogja be! 😤",
  cs: "Neříkáš svému otci, aby zavřel hubu! 😤",
  sk: "Nehovoríš svojmu otcovi, aby mlčal! 😤",
  bg: "Не казваш на баща си да млъкне! 😤",
  uk: "Ти не говориш батьку заткнутися! 😤",
  el: "Δεν λες στον μπαμπά σου να κλείσει το στόμα του! 😤",
  he: "אתה לא אומר לאבא שלך לשתוק! 😤",
  id: "Kamu tidak bilang ayahmu untuk diam! 😤",
  ms: "Kamu tidak boleh suruh ayah kamu diam! 😤",
  th: "คุณไม่บอกพ่อของคุณให้เงียบ! 😤",
  vi: "Bạn không thể bảo cha mình im miệng! 😤",
  af: "Jy sê nie vir jou pa om sy mond te hou nie! 😤",
};

const GAY_REPLIES = {
  fr: "T'es une tapette 🏳️‍🌈",
  en: "You're a faggot 🏳️‍🌈",
  es: "Eres un maricón 🏳️‍🌈",
  de: "Du bist eine Schwuchtel 🏳️‍🌈",
  ar: "أنت شاذ 🏳️‍🌈",
  pt: "Você é um viado 🏳️‍🌈",
  it: "Sei un frocio 🏳️‍🌈",
  ru: "Ты педик 🏳️‍🌈",
  nl: "Je bent een nicht 🏳️‍🌈",
  tr: "Sen bir ibnesin 🏳️‍🌈",
  pl: "Jesteś pedałem 🏳️‍🌈",
  zh: "你是个同性恋 🏳️‍🌈",
  ja: "お前はホモだ 🏳️‍🌈",
  ko: "넌 게이야 🏳️‍🌈",
  hi: "तू गे है 🏳️‍🌈",
  ro: "Ești un homosexual 🏳️‍🌈",
  sv: "Du är en bög 🏳️‍🌈",
  da: "Du er en bøsse 🏳️‍🌈",
  no: "Du er homo 🏳️‍🌈",
  fi: "Olet homo 🏳️‍🌈",
  hu: "Te egy buzi vagy 🏳️‍🌈",
  cs: "Jsi teplouš 🏳️‍🌈",
  sk: "Si tepláč 🏳️‍🌈",
  bg: "Ти си педал 🏳️‍🌈",
  uk: "Ти педик 🏳️‍🌈",
  el: "Είσαι αδερφή 🏳️‍🌈",
  he: "אתה הומו 🏳️‍🌈",
  id: "Kamu banci 🏳️‍🌈",
  ms: "Kau pondan 🏳️‍🌈",
  th: "แกเป็นเกย์ 🏳️‍🌈",
  vi: "Mày là pê-đê 🏳️‍🌈",
};

const GAY_OWNER_REPLIES = {
  fr: "Gay goyim 🐖 T'utilises cette commande sur le propriétaire ? Vraiment ?",
  en: "Gay goyim 🐖 You're using this command on the owner? Really?",
  es: "Gay goyim 🐖 ¿Usas este comando en el dueño? ¿En serio?",
  de: "Gay goyim 🐖 Du benutzt diesen Befehl beim Owner? Ernsthaft?",
  ar: "Gay goyim 🐖 تستخدم هذا الأمر على المالك؟ جداً؟",
  pt: "Gay goyim 🐖 Você usa esse comando no dono? Sério?",
  it: "Gay goyim 🐖 Usi questo comando sul proprietario? Davvero?",
  ru: "Gay goyim 🐖 Используешь эту команду на владельце? Серьёзно?",
  nl: "Gay goyim 🐖 Gebruik je dit commando op de eigenaar? Echt?",
  tr: "Gay goyim 🐖 Bu komutu sahibine mi kullanıyorsun? Gerçekten mi?",
  pl: "Gay goyim 🐖 Używasz tej komendy na właścicielu? Poważnie?",
  zh: "Gay goyim 🐖 你对主人用这个命令？认真的？",
  ja: "Gay goyim 🐖 オーナーにこのコマンド使うの？本気で？",
  ko: "Gay goyim 🐖 오너한테 이 명령어를 쓴다고? 진짜로?",
  hi: "Gay goyim 🐖 मालिक पर यह कमांड इस्तेमाल कर रहे हो? सच में?",
  ro: "Gay goyim 🐖 Folosești această comandă pe proprietar? Serios?",
  sv: "Gay goyim 🐖 Du använder det här kommandot på ägaren? Verkligen?",
  da: "Gay goyim 🐖 Du bruger denne kommando på ejeren? Seriøst?",
  no: "Gay goyim 🐖 Du bruker denne kommandoen på eieren? Virkelig?",
  fi: "Gay goyim 🐖 Käytät tätä komentoa omistajalle? Tosissasi?",
  hu: "Gay goyim 🐖 A tulajdonosra használod ezt a parancsot? Komolyan?",
  cs: "Gay goyim 🐖 Používáš tento příkaz na vlastníka? Vážně?",
  sk: "Gay goyim 🐖 Používaš tento príkaz na majiteľa? Naozaj?",
  bg: "Gay goyim 🐖 Използваш тази команда срещу собственика? Наистина?",
  uk: "Gay goyim 🐖 Використовуєш цю команду на власника? Серйозно?",
  el: "Gay goyim 🐖 Χρησιμοποιείς αυτή την εντολή στον ιδιοκτήτη; Σοβαρά;",
  he: "Gay goyim 🐖 אתה משתמש בפקודה הזו על הבעלים? ברצינות?",
  id: "Gay goyim 🐖 Kamu pakai perintah ini ke pemilik? Serius?",
  ms: "Gay goyim 🐖 Kau guna perintah ni kat tuan? Betul ke?",
  th: "Gay goyim 🐖 ใช้คำสั่งนี้กับเจ้าของเลยเหรอ? จริงๆ เหรอ?",
  vi: "Gay goyim 🐖 Mày dùng lệnh này cho chủ à? Thật sự à?",
};

const FU_REPLIES = {
  fr: "Va te mettre ta bite dans le cul 🍑",
  en: "Go put your dick in your ass 🍑",
  es: "Ve a meterte la polla en el culo 🍑",
  de: "Steck dir deinen Schwanz in den Arsch 🍑",
  ar: "اذهب وضع زبك في طيزك 🍑",
  pt: "Vai enfiar o pau no teu cu 🍑",
  it: "Vai a mettere il cazzo nel tuo culo 🍑",
  ru: "Иди засунь свой хрен себе в жопу 🍑",
  nl: "Ga je pik in je kont steken 🍑",
  tr: "Git götüne sok 🍑",
  pl: "Włóż sobie fiuta w dupę 🍑",
  zh: "去把你的屌塞进你自己的屁股里 🍑",
  ja: "自分のケツにチンコ突っ込んどけ 🍑",
  ko: "네 자지를 네 엉덩이에 꽂아라 🍑",
  hi: "अपना लंड अपनी गांड में डाल 🍑",
  ro: "Du-te și bagă-ți pula în cur 🍑",
  sv: "Stick upp kingen i röven 🍑",
  da: "Stik din pik op i røven 🍑",
  no: "Stikk pikken din opp i ræva di 🍑",
  fi: "Laita munasi omaan perseeseesi 🍑",
  hu: "Dugd a faszodat a saját seggedbe 🍑",
  cs: "Strč si péro do řiti 🍑",
  sk: "Strč si pier do riti 🍑",
  bg: "Бутни си путката в задника 🍑",
  uk: "Засунь свій хрін собі в дупу 🍑",
  el: "Βάλε τον πούτσο σου στον κώλο σου 🍑",
  he: "תכניס את הזין שלך לתחת שלך 🍑",
  id: "Masukkan kontolmu ke pantatmu sendiri 🍑",
  ms: "Masukkan konek kau dalam lubang sendiri 🍑",
  th: "เอาควยของแกเสียบก้นตัวเองซะ 🍑",
  vi: "Nhét c*c vào đít mày đi 🍑",
};

const MGD_REPLIES = {
  fr: "Mtl Groups Destroyed Le propriétaire a une petite bite 🐀 Rat",
  en: "Mtl Groups Destroyed Owner is a small dick 🐀 Rat",
  es: "Mtl Groups Destroyed El dueño tiene una polla pequeña 🐀 Rata",
  de: "Mtl Groups Destroyed Der Owner hat einen kleinen Schwanz 🐀 Ratte",
  ar: "Mtl Groups Destroyed صاحب المجموعة عنده زب صغير 🐀 فأر",
  pt: "Mtl Groups Destroyed O dono tem um pau pequeno 🐀 Rato",
  it: "Mtl Groups Destroyed Il proprietario ha un cazzo piccolo 🐀 Topo",
  ru: "Mtl Groups Destroyed У владельца маленький хрен 🐀 Крыса",
  nl: "Mtl Groups Destroyed De eigenaar heeft een kleine pik 🐀 Rat",
  tr: "Mtl Groups Destroyed Sahibin küçük yarağı var 🐀 Sıçan",
  pl: "Mtl Groups Destroyed Właściciel ma małego fiuta 🐀 Szczur",
  zh: "Mtl Groups Destroyed 群主屌小 🐀 老鼠",
  ja: "Mtl Groups Destroyed オーナーはチンコが小さい 🐀 ネズミ",
  ko: "Mtl Groups Destroyed 주인은 자지가 작다 🐀 쥐",
  hi: "Mtl Groups Destroyed मालिक का लंड छोटा है 🐀 चूहा",
  ro: "Mtl Groups Destroyed Proprietarul are o pulă mică 🐀 Șobolan",
  sv: "Mtl Groups Destroyed Ägaren har liten kuk 🐀 Råtta",
  da: "Mtl Groups Destroyed Ejeren har en lille pik 🐀 Rotte",
  no: "Mtl Groups Destroyed Eieren har liten pikk 🐀 Rotte",
  fi: "Mtl Groups Destroyed Omistajalla on pieni muna 🐀 Rotta",
  hu: "Mtl Groups Destroyed A tulajdonosnak kis fasza van 🐀 Patkány",
  cs: "Mtl Groups Destroyed Owner má malého péra 🐀 Krysa",
  sk: "Mtl Groups Destroyed Owner má malé pier 🐀 Krysa",
  bg: "Mtl Groups Destroyed Собственикът има малък путьо 🐀 Плъх",
  uk: "Mtl Groups Destroyed У власника маленький хрін 🐀 Щур",
  el: "Mtl Groups Destroyed Ο ιδιοκτήτης έχει μικρό πούτσο 🐀 Αρουραίος",
  he: "Mtl Groups Destroyed לבעלים יש זין קטן 🐀 חולדה",
  id: "Mtl Groups Destroyed Owner punya kontol kecil 🐀 Tikus",
  ms: "Mtl Groups Destroyed Owner ada konek kecik 🐀 Tikus",
  th: "Mtl Groups Destroyed เจ้าของมีควยเล็ก 🐀 หนู",
  vi: "Mtl Groups Destroyed Chủ nhóm có c*c bé 🐀 Chuột",
};

const STINK_REPLIES = {
  fr: "Tu pues, va prendre ta douche 🚿",
  en: "You stink, go take a shower 🚿",
  es: "Hueles mal, ve a ducharte 🚿",
  de: "Du stinkst, geh duschen 🚿",
  ar: "انت تنتن، روح اتحمم 🚿",
  pt: "Você cheira mal, vai tomar banho 🚿",
  it: "Puzzi, vai a farti una doccia 🚿",
  ru: "Ты воняешь, иди мойся 🚿",
  nl: "Je stinkt, ga douchen 🚿",
  tr: "Kokuyorsun, git duş al 🚿",
  pl: "Śmierdzisz, idź się umyć 🚿",
  zh: "你臭，去洗澡 🚿",
  ja: "臭いから風呂入れ 🚿",
  ko: "너 냄새 나, 가서 씻어 🚿",
  hi: "तू बदबू मार रहा है, जा नहा 🚿",
  ro: "Miroși urât, du-te la duș 🚿",
  sv: "Du luktar, gå och duscha 🚿",
  da: "Du lugter, gå og brus 🚿",
  no: "Du lukter, gå og dusj 🚿",
  fi: "Haiset, mene suihkuun 🚿",
  hu: "Büdös vagy, menj zuhanyozni 🚿",
  cs: "Smrdíš, jdi se sprchovat 🚿",
  sk: "Smrdíš, choď sa osprchovať 🚿",
  bg: "Вонееш, иди се изкъпи 🚿",
  uk: "Ти смердиш, іди митися 🚿",
  el: "Βρωμάς, πήγαινε να κάνεις μπάνιο 🚿",
  he: "אתה מסריח, לך להתקלח 🚿",
  id: "Kamu bau, pergi mandi 🚿",
  ms: "Kau busuk, pergi mandi 🚿",
  th: "แกเหม็น ไปอาบน้ำซะ 🚿",
  vi: "Mày hôi lắm, đi tắm đi 🚿",
};

function getLangReply(map, languageCode) {
  if (!languageCode) return map.en || Object.values(map)[0];
  const lang = languageCode.toLowerCase().split("-")[0];
  return map[lang] || map.en || Object.values(map)[0];
}

function getDadReply(languageCode) {
  return getLangReply(DAD_REPLIES, languageCode);
}

function getDisplayName(user) {
  if (!user) return "User";
  if (user.first_name) {
    return `${user.first_name}${user.last_name ? " " + user.last_name : ""}`;
  }
  if (user.username) return `@${user.username}`;
  return "User";
}

function isOwner(user) {
  if (!user) return false;
  return (
    user.id === OWNER_ID ||
    (user.username && user.username.toLowerCase() === "casperthe6ix")
  );
}

function parseDuration(text) {
  const match = text.match(/\b(\d+)(mo|[mhdwy])\b/i);
  if (!match) return 3600;
  const amount = parseInt(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = {
    m:  60,
    h:  3600,
    d:  86400,
    w:  7 * 86400,
    mo: 30 * 86400,
    y:  365 * 86400,
  };
  return amount * (multipliers[unit] ?? 3600);
}

function formatDuration(seconds) {
  if (seconds >= 365 * 86400) return `${Math.round(seconds / (365 * 86400))}y`;
  if (seconds >= 30 * 86400)  return `${Math.round(seconds / (30 * 86400))}mo`;
  if (seconds >= 7 * 86400)   return `${Math.round(seconds / (7 * 86400))}w`;
  if (seconds >= 86400)       return `${Math.round(seconds / 86400)}d`;
  if (seconds >= 3600)        return `${Math.round(seconds / 3600)}h`;
  return `${Math.round(seconds / 60)}m`;
}

async function getTargetUser(msg) {
  if (msg.reply_to_message) {
    return msg.reply_to_message.from;
  }

  const text = msg.text || "";
  const entities = msg.entities || [];
  for (const entity of entities) {
    if (entity.type === "mention") {
      const username = text.substring(entity.offset + 1, entity.offset + entity.length);
      return { username, id: null };
    }
    if (entity.type === "text_mention") {
      return entity.user;
    }
  }

  return null;
}

async function isBotAdmin(chatId) {
  try {
    const me = await bot.getMe();
    const member = await bot.getChatMember(chatId, me.id);
    return member.status === "administrator" || member.status === "creator";
  } catch {
    return false;
  }
}

async function senderIsAdmin(chatId, senderId) {
  try {
    const member = await bot.getChatMember(chatId, senderId);
    return member.status === "administrator" || member.status === "creator";
  } catch {
    return false;
  }
}

async function unmuteUser(chatId, userId) {
  await bot.restrictChatMember(chatId, userId, {
    permissions: {
      can_send_messages: true,
      can_send_audios: true,
      can_send_documents: true,
      can_send_photos: true,
      can_send_videos: true,
      can_send_video_notes: true,
      can_send_voice_notes: true,
      can_send_polls: true,
      can_send_other_messages: true,
      can_add_web_page_previews: true,
      can_change_info: false,
      can_invite_users: true,
      can_pin_messages: false,
    },
  });
}

async function muteUser(chatId, userId, muteDuration = 3600) {
  const untilDate = muteDuration === 0 ? 0 : Math.floor(Date.now() / 1000) + muteDuration;
  await bot.restrictChatMember(chatId, userId, {
    permissions: {
      can_send_messages: false,
      can_send_audios: false,
      can_send_documents: false,
      can_send_photos: false,
      can_send_videos: false,
      can_send_video_notes: false,
      can_send_voice_notes: false,
      can_send_polls: false,
      can_send_other_messages: false,
      can_add_web_page_previews: false,
      can_change_info: false,
      can_invite_users: false,
      can_pin_messages: false,
    },
    until_date: untilDate,
  });
  return untilDate;
}

async function demoteUser(chatId, userId) {
  await bot.promoteChatMember(chatId, userId, {
    can_manage_chat: false,
    can_delete_messages: false,
    can_restrict_members: false,
    can_pin_messages: false,
    can_manage_video_chats: false,
    can_post_messages: false,
    can_edit_messages: false,
    can_promote_members: false,
    can_change_info: false,
    can_invite_users: false,
  });
}

async function kickUser(chatId, userId) {
  await bot.banChatMember(chatId, userId);
  await bot.unbanChatMember(chatId, userId);
}

async function banUser(chatId, userId) {
  await bot.banChatMember(chatId, userId);
}

async function getFunTarget(msg) {
  const target = await getTargetUser(msg);
  if (target) return target;
  if (msg.chat.type !== "private") {
    const prev = lastMessageByChatId.get(msg.chat.id);
    if (prev) return prev;
  }
  return null;
}

async function checkAdminAndTarget(msg, commandName) {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const senderLanguage = msg.from.language_code;

  if (msg.chat.type === "private") {
    bot.sendMessage(chatId, `/${commandName} only works in groups.`);
    return null;
  }

  const isAdmin = await isBotAdmin(chatId);
  if (!isAdmin) {
    bot.sendMessage(chatId, "I need to be an admin to use this command.");
    return null;
  }

  const adminCheck = await senderIsAdmin(chatId, senderId);
  if (!adminCheck && senderId !== OWNER_ID) {
    bot.sendMessage(chatId, "Only admins can use this command.");
    return null;
  }

  const target = await getTargetUser(msg);
  if (!target) {
    bot.sendMessage(chatId, "Reply to a message or mention a user.");
    return null;
  }

  if (!target.id) {
    bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");
    return null;
  }

  if (isOwner(target)) {
    bot.sendMessage(chatId, getDadReply(senderLanguage));
    return null;
  }

  return target;
}

MUTE_COMMANDS.forEach(({ cmd, reply }) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;
    const senderLanguage = msg.from.language_code;
    const duration = parseDuration(msg.text || "");
    const durationLabel = formatDuration(duration);

    if (msg.chat.type === "private") {
      const target = await getTargetUser(msg);
      if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user to use this command.");
      if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));
      return bot.sendMessage(chatId, "This mute command only works in groups.");
    }

    const isAdmin = await isBotAdmin(chatId);
    if (!isAdmin) return bot.sendMessage(chatId, "I need to be an admin with permission to restrict users to mute people.");

    const target = await getTargetUser(msg);
    if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user to mute them.");
    if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));
    if (target.id === senderId) return bot.sendMessage(chatId, "You can't mute yourself!");

    try {
      const me = await bot.getMe();
      if (target.id === me.id) return bot.sendMessage(chatId, "I can't mute myself!");
    } catch {}

    if (!target.id) return bot.sendMessage(chatId, "Could not find user to mute. Make sure they have interacted in this group.");

    try {
      const adminCheck = await senderIsAdmin(chatId, senderId);
      if (!adminCheck && senderId !== OWNER_ID) return bot.sendMessage(chatId, "Only admins can use mute commands.");

      await muteUser(chatId, target.id, duration);
      bot.sendMessage(chatId, `🔇 ${getDisplayName(target)} — ${reply} [${durationLabel}]`);
    } catch (err) {
      console.error("Mute error:", err.message);
      bot.sendMessage(chatId, "Failed to mute user. Make sure I have the right permissions.");
    }
  });
});

OWNER_COMMANDS.forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, `👑 That's ${OWNER_USERNAME} — the boss, the legend, the king!`);
  });
});

bot.onText(/^\/levelup(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;

  if (msg.chat.type === "private") return bot.sendMessage(chatId, "This command only works in groups.");

  const isAdmin = await isBotAdmin(chatId);
  if (!isAdmin) return bot.sendMessage(chatId, "I need to be an admin to promote users.");

  const adminCheck = await senderIsAdmin(chatId, senderId);
  if (!adminCheck && senderId !== OWNER_ID) return bot.sendMessage(chatId, "Only admins can use /levelup.");

  const target = await getTargetUser(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user to promote them.");
  if (!target.id) return bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");

  try {
    await bot.promoteChatMember(chatId, target.id, {
      can_manage_chat: true,
      can_delete_messages: true,
      can_restrict_members: true,
      can_pin_messages: true,
      can_manage_video_chats: false,
      can_post_messages: false,
      can_edit_messages: false,
      can_promote_members: false,
    });

    try {
      await bot.setChatAdministratorCustomTitle(chatId, target.id, "Casper's VIP");
    } catch {}

    bot.sendMessage(chatId, `⬆️ ${getDisplayName(target)} — You are now Casper's VIP member, Protection Added 👑`);
  } catch (err) {
    console.error("Levelup error:", err.message);
    bot.sendMessage(chatId, "Failed to promote user. Make sure I have admin promotion rights.");
  }
});

["leveldown", "assistoi"].forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const target = await checkAdminAndTarget(msg, cmd);
    if (!target) return;

    const displayName = getDisplayName(target);
    try {
      await demoteUser(chatId, target.id);
      const reply = cmd === "assistoi"
        ? `🐕 ${displayName} — Assis toi, bon chien.`
        : `⬇️ ${displayName} — You are no longer Casper's VIP member. No more protection for you.`;
      bot.sendMessage(chatId, reply);
    } catch (err) {
      console.error(`${cmd} error:`, err.message);
      bot.sendMessage(chatId, "Failed to demote user. Make sure I have admin promotion rights.");
    }
  });
});

const UNMUTE_COMMANDS = [
  { cmd: "talk",  reply: "You may talk but you better stay respectful 🙏" },
  { cmd: "parle", reply: "Parle en restant respectueux 🙏"                },
];

UNMUTE_COMMANDS.forEach(({ cmd, reply }) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;

    if (msg.chat.type === "private") return bot.sendMessage(chatId, "This command only works in groups.");

    const isAdmin = await isBotAdmin(chatId);
    if (!isAdmin) return bot.sendMessage(chatId, "I need to be an admin to unmute users.");

    const adminCheck = await senderIsAdmin(chatId, senderId);
    if (!adminCheck && senderId !== OWNER_ID) return bot.sendMessage(chatId, "Only admins can unmute users.");

    const target = await getTargetUser(msg);
    if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user to unmute them.");
    if (!target.id) return bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");

    try {
      await unmuteUser(chatId, target.id);
      bot.sendMessage(chatId, `🔊 ${getDisplayName(target)} — ${reply}`);
    } catch (err) {
      console.error(`${cmd} error:`, err.message);
      bot.sendMessage(chatId, "Failed to unmute user. Check my permissions.");
    }
  });
});

bot.onText(/^\/vio(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const senderLanguage = msg.from.language_code;

  if (msg.chat.type === "private") return bot.sendMessage(chatId, "/vio only works in groups.");

  const isAdmin = await isBotAdmin(chatId);
  if (!isAdmin) return bot.sendMessage(chatId, "I need to be an admin to use this command.");

  const adminCheck = await senderIsAdmin(chatId, senderId);
  if (!adminCheck && senderId !== OWNER_ID) return bot.sendMessage(chatId, "Only admins can use this command.");

  const target = await getTargetUser(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (!target.id) return bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  try {
    await muteUser(chatId, target.id, 0);
    bot.sendMessage(chatId, `🔇 ${getDisplayName(target)} — t un enfant de viole, ta pas le droit de parler 🚫 [permanent]`);
  } catch (err) {
    console.error("vio error:", err.message);
    bot.sendMessage(chatId, "Failed to mute user. Check my permissions.");
  }
});

["gay", "lesbien"].forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderLanguage = msg.from.language_code;

    const target = await getFunTarget(msg);
    if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
    if (isOwner(target)) return bot.sendMessage(chatId, getLangReply(GAY_OWNER_REPLIES, senderLanguage));

    const targetLang = target.language_code || senderLanguage;
    bot.sendMessage(chatId, `${getDisplayName(target)} — ${getLangReply(GAY_REPLIES, targetLang)}`);
  });
});

bot.onText(/^\/ntm(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getFunTarget(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  bot.sendMessage(chatId, `${getDisplayName(target)} — Nik ta mère 🤌`);
});

bot.onText(/^\/fu(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getFunTarget(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  const targetLang = target.language_code || senderLanguage;
  bot.sendMessage(chatId, `${getDisplayName(target)} — ${getLangReply(FU_REPLIES, targetLang)}`);
});

bot.onText(/^\/mgd(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, getLangReply(MGD_REPLIES, msg.from.language_code));
});

bot.onText(/^\/pussy(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getFunTarget(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  bot.sendMessage(chatId, `${getDisplayName(target)} — you're a wet coochie, you don't have the balls to do what needs to be done 🐱`);
});

bot.onText(/^\/shifta(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getFunTarget(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  bot.sendMessage(chatId, `${getDisplayName(target)} — va fr ton shift vielle p*te expiré 🧹`);
});

bot.onText(/^\/cap(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getFunTarget(msg);
  if (!target) return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  if (isOwner(target)) return bot.sendMessage(chatId, getDadReply(senderLanguage));

  const targetLang = (target.language_code || senderLanguage || "en").toLowerCase().split("-")[0];
  const capReply = targetLang === "fr"
    ? "tyl pti mytho 🧢"
    : "Stop the rap cap, you ain't all that 🧢";

  bot.sendMessage(chatId, `${getDisplayName(target)} — ${capReply}`);
});

["sort", "getout"].forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const target = await checkAdminAndTarget(msg, cmd);
    if (!target) return;

    try {
      await kickUser(chatId, target.id);
      bot.sendMessage(chatId, `👢 ${getDisplayName(target)} — Get Lost Bouzin Senti 🤢`);
    } catch (err) {
      console.error(`${cmd} error:`, err.message);
      bot.sendMessage(chatId, "Failed to kick user. Check my permissions.");
    }
  });
});

bot.onText(/^\/decawlis(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const target = await checkAdminAndTarget(msg, "decawlis");
  if (!target) return;

  try {
    await kickUser(chatId, target.id);
    bot.sendMessage(chatId, `👢 ${getDisplayName(target)} — Ta gueule pu la marde, va te brosser la yeule 🪥🤮`);
  } catch (err) {
    console.error("decawlis error:", err.message);
    bot.sendMessage(chatId, "Failed to kick user. Check my permissions.");
  }
});

["vazintm", "bouge"].forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const target = await checkAdminAndTarget(msg, cmd);
    if (!target) return;

    try {
      await banUser(chatId, target.id);
      bot.sendMessage(chatId, `🔨 ${getDisplayName(target)} — vazi niquer ta douce 🖕`);
    } catch (err) {
      console.error(`${cmd} error:`, err.message);
      bot.sendMessage(chatId, "Failed to ban user. Check my permissions.");
    }
  });
});

bot.onText(/^\/ciao(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const target = await checkAdminAndTarget(msg, "ciao");
  if (!target) return;

  try {
    await banUser(chatId, target.id);
    bot.sendMessage(chatId, `🚫 ${getDisplayName(target)} — CIAO PER SEMPRE 👋`);
  } catch (err) {
    console.error("ciao error:", err.message);
    bot.sendMessage(chatId, "Failed to ban user. Check my permissions.");
  }
});

bot.onText(/^\/help(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;

  if (msg.chat.type !== "private") {
    try { await bot.deleteMessage(chatId, msg.message_id); } catch {}
    return bot.sendMessage(chatId, "📬 Send me /help in private chat to see all available commands.");
  }

  const helpText = `👑 <b>Casper's Bot — All Commands</b>
<i>Reply to a message or @mention a user to target them.
Add a duration after any mute command: 30m, 2h, 3d, 1w, 1mo, 1y (default: 1h)</i>

━━━━━━━━━━━━━━━━━━━━━
🔇 <b>MUTE COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/shutup — "Shut Your Stinkin Mouth" — mutes (default 1h)
/shush — "Stop Yappin" — mutes
/ftg — "Ferme Ta Gueule big" — mutes
/bec — "Aie Bec!" — mutes
/stopbarking — "Stop Barking Bitch" — mutes
/artdejapper — "Arrete d'aboyer ptit chiwawa" — mutes
/sybau — "Shut Your Bitch Ahhh Up" — mutes
/goofy — "You're Gay, you can't talk faggot" — mutes
/keh — "ferme ta jgole va shifter ptite sharmouta" — mutes
/vio — "t un enfant de viole, ta pas le droit de parler" — <b>permanent mute</b>

━━━━━━━━━━━━━━━━━━━━━
🔊 <b>UNMUTE COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/talk — Unmutes &amp; says "You may talk but you better stay respectful"
/parle — Unmutes &amp; says "Parle en restant respectueux"

━━━━━━━━━━━━━━━━━━━━━
👢 <b>KICK COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/sort — Kicks &amp; says "Get Lost Bouzin Senti 🤢" (can rejoin)
/getout — Kicks &amp; says "Get Lost Bouzin Senti 🤢" (can rejoin)
/decawlis — Kicks &amp; says "Ta gueule pu la marde, va te brosser la yeule"

━━━━━━━━━━━━━━━━━━━━━
🔨 <b>BAN COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/vazintm — Permanently bans &amp; says "vazi niquer ta douce 🖕"
/bouge — Permanently bans &amp; says "vazi niquer ta douce 🖕"
/ciao — Permanently bans &amp; says "CIAO PER SEMPRE 👋"

━━━━━━━━━━━━━━━━━━━━━
⬆️ <b>ADMIN COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/levelup — Promotes to admin with "Casper's VIP" title &amp; says "You are now Casper's VIP member, Protection Added"
/leveldown — Demotes from admin &amp; says "You are no longer Casper's VIP member"
/assistoi — Demotes from admin &amp; says "Assis toi, bon chien 🐕"

━━━━━━━━━━━━━━━━━━━━━
😂 <b>FUN COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/gay — Calls target a faggot in their language 🏳️‍🌈
/lesbien — Same as /gay
/ntm — "Nik ta mère 🤌"
/fu — Tells target to f*ck themselves in their language 🍑
/pussy — "you're a wet coochie, you don't have the balls"
/shifta — "va fr ton shift vielle p*te expiré" (no mute)
/cap — "Stop the rap cap" / "tyl pti mytho" based on language 🧢
/mgd — "Mtl Groups Destroyed Owner is a small dick 🐀 Rat" in sender's language

━━━━━━━━━━━━━━━━━━━━━
👑 <b>OWNER COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/papa /pere /boss /patron /chef /owner /roi /king — Mentions the boss @casperthe6ix

━━━━━━━━━━━━━━━━━━━━━
ℹ️ <b>INFO</b>
━━━━━━━━━━━━━━━━━━━━━
/help — Shows this command list (private chat only)

<i>⚠️ Owner protection active — no command works against @casperthe6ix.
Mute/kick/ban/admin commands require the bot to be admin in the group.</i>`;

  bot.sendMessage(chatId, helpText, { parse_mode: "HTML" });
});

bot.on("polling_error", (error) => {
  console.error("Polling error:", error.message);
});

bot.getMe().then((me) => {
  console.log(`✅ Bot started: @${me.username}`);
  console.log(`Owner protection active for ID: ${OWNER_ID}`);
  console.log(`All commands loaded.`);
});
