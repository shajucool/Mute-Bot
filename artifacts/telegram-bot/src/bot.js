import TelegramBot from "node-telegram-bot-api";

const BOT_TOKEN = "8643641206:AAEslddAvuVgxAItc4oGI5uqotrnyY-WdUw";
const OWNER_ID = 7109454163;
const OWNER_USERNAME = "@casperthe6ix";

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

const MUTE_COMMANDS = [
  { cmd: "shutup",      reply: "Shut Your Stinkin Mouth 🤐"          },
  { cmd: "shush",       reply: "Stop Yappin 🤫"                       },
  { cmd: "ftg",         reply: "Ferme Ta Gueule big 😤"               },
  { cmd: "bec",         reply: "Aie Bec! 🫡"                          },
  { cmd: "stopbarking", reply: "Stop Barking Bitch 🐕"                },
  { cmd: "artdejapper", reply: "Arrete d'aboyer ptit chiwawa 🐩"      },
  { cmd: "sybau",       reply: "Shut Your Bitch Ahhh Up 🤐"           },
];

const OWNER_COMMANDS = ["papa", "pere", "boss", "patron", "chef", "owner", "roi"];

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

const NTM_REPLIES = {
  fr: "Nik ta mère 🤌",
  en: "Nik ta mère 🤌",
  es: "Nik ta mère 🤌",
  de: "Nik ta mère 🤌",
  ar: "نيك أمك 🤌",
  pt: "Nik ta mère 🤌",
  it: "Nik ta mère 🤌",
  ru: "Nik ta mère 🤌",
  nl: "Nik ta mère 🤌",
  tr: "Nik ta mère 🤌",
  pl: "Nik ta mère 🤌",
  zh: "Nik ta mère 🤌",
  ja: "Nik ta mère 🤌",
  ko: "Nik ta mère 🤌",
  hi: "Nik ta mère 🤌",
  ro: "Nik ta mère 🤌",
  sv: "Nik ta mère 🤌",
  da: "Nik ta mère 🤌",
  no: "Nik ta mère 🤌",
  fi: "Nik ta mère 🤌",
  hu: "Nik ta mère 🤌",
  cs: "Nik ta mère 🤌",
  sk: "Nik ta mère 🤌",
  bg: "Nik ta mère 🤌",
  uk: "Nik ta mère 🤌",
  el: "Nik ta mère 🤌",
  he: "Nik ta mère 🤌",
  id: "Nik ta mère 🤌",
  ms: "Nik ta mère 🤌",
  th: "Nik ta mère 🤌",
  vi: "Nik ta mère 🤌",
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
  const untilDate = Math.floor(Date.now() / 1000) + muteDuration;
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

MUTE_COMMANDS.forEach(({ cmd, reply }) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;
    const senderLanguage = msg.from.language_code;

    if (msg.chat.type === "private") {
      const target = await getTargetUser(msg);
      if (!target) {
        return bot.sendMessage(chatId, "Reply to a message or mention a user to use this command.");
      }
      if (isOwner(target)) {
        return bot.sendMessage(chatId, getDadReply(senderLanguage));
      }
      return bot.sendMessage(chatId, "This mute command only works in groups.");
    }

    const isAdmin = await isBotAdmin(chatId);
    if (!isAdmin) {
      return bot.sendMessage(chatId, "I need to be an admin with permission to restrict users to mute people.");
    }

    const target = await getTargetUser(msg);

    if (!target) {
      return bot.sendMessage(chatId, "Reply to a message or mention a user to mute them.");
    }

    if (isOwner(target)) {
      return bot.sendMessage(chatId, getDadReply(senderLanguage));
    }

    if (target.id === senderId) {
      return bot.sendMessage(chatId, "You can't mute yourself!");
    }

    try {
      const me = await bot.getMe();
      if (target.id === me.id) {
        return bot.sendMessage(chatId, "I can't mute myself!");
      }
    } catch {}

    if (!target.id) {
      return bot.sendMessage(chatId, "Could not find user to mute. Make sure they have interacted in this group.");
    }

    try {
      const adminCheck = await senderIsAdmin(chatId, senderId);
      if (!adminCheck && senderId !== OWNER_ID) {
        return bot.sendMessage(chatId, "Only admins can use mute commands.");
      }

      await muteUser(chatId, target.id);
      bot.sendMessage(chatId, `🔇 ${getDisplayName(target)} — ${reply}`);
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
  const senderLanguage = msg.from.language_code;

  if (msg.chat.type === "private") {
    return bot.sendMessage(chatId, "This command only works in groups.");
  }

  const isAdmin = await isBotAdmin(chatId);
  if (!isAdmin) {
    return bot.sendMessage(chatId, "I need to be an admin to promote users.");
  }

  const adminCheck = await senderIsAdmin(chatId, senderId);
  if (!adminCheck && senderId !== OWNER_ID) {
    return bot.sendMessage(chatId, "Only admins can use /levelup.");
  }

  const target = await getTargetUser(msg);
  if (!target) {
    return bot.sendMessage(chatId, "Reply to a message or mention a user to promote them.");
  }

  if (!target.id) {
    return bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");
  }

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
      await bot.setChatAdministratorCustomTitle(chatId, target.id, "Casper's Member");
    } catch (titleErr) {
      console.log("Could not set title:", titleErr.message);
    }

    const displayName = getDisplayName(target);
    bot.sendMessage(chatId, `⬆️ ${displayName} has been promoted to admin with the title "Casper's Member" 👑`);
  } catch (err) {
    console.error("Levelup error:", err.message);
    bot.sendMessage(chatId, "Failed to promote user. Make sure I have admin promotion rights.");
  }
});

["gay", "lesbien"].forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderLanguage = msg.from.language_code;

    const target = await getTargetUser(msg);
    if (!target) {
      return bot.sendMessage(chatId, "Reply to a message or mention a user.");
    }

    if (isOwner(target)) {
      return bot.sendMessage(chatId, getLangReply(GAY_OWNER_REPLIES, senderLanguage));
    }

    const targetLang = target.language_code || senderLanguage;
    const displayName = getDisplayName(target);
    const insult = getLangReply(GAY_REPLIES, targetLang);
    bot.sendMessage(chatId, `${displayName} — ${insult}`);
  });
});

bot.onText(/^\/ntm(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getTargetUser(msg);
  if (!target) {
    return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  }

  if (isOwner(target)) {
    return bot.sendMessage(chatId, getDadReply(senderLanguage));
  }

  const displayName = getDisplayName(target);
  bot.sendMessage(chatId, `${displayName} — Nik ta mère 🤌`);
});

bot.onText(/^\/fu(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;

  const target = await getTargetUser(msg);
  if (!target) {
    return bot.sendMessage(chatId, "Reply to a message or mention a user.");
  }

  if (isOwner(target)) {
    return bot.sendMessage(chatId, getDadReply(senderLanguage));
  }

  const targetLang = target.language_code || senderLanguage;
  const displayName = getDisplayName(target);
  const reply = getLangReply(FU_REPLIES, targetLang);
  bot.sendMessage(chatId, `${displayName} — ${reply}`);
});

bot.onText(/^\/mgd(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;
  const senderLanguage = msg.from.language_code;
  bot.sendMessage(chatId, getLangReply(MGD_REPLIES, senderLanguage));
});

const UNMUTE_COMMANDS = [
  { cmd: "talk",  reply: "You may talk but you better stay respectful 🙏" },
  { cmd: "parle", reply: "Parle en restant respectueux 🙏"                },
];

UNMUTE_COMMANDS.forEach(({ cmd, reply }) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;

    if (msg.chat.type === "private") {
      return bot.sendMessage(chatId, "This command only works in groups.");
    }

    const isAdmin = await isBotAdmin(chatId);
    if (!isAdmin) {
      return bot.sendMessage(chatId, "I need to be an admin to unmute users.");
    }

    const adminCheck = await senderIsAdmin(chatId, senderId);
    if (!adminCheck && senderId !== OWNER_ID) {
      return bot.sendMessage(chatId, "Only admins can unmute users.");
    }

    const target = await getTargetUser(msg);
    if (!target) {
      return bot.sendMessage(chatId, "Reply to a message or mention a user to unmute them.");
    }

    if (!target.id) {
      return bot.sendMessage(chatId, "Could not find user. Make sure they have interacted in this group.");
    }

    try {
      await unmuteUser(chatId, target.id);
      bot.sendMessage(chatId, `🔊 ${getDisplayName(target)} — ${reply}`);
    } catch (err) {
      console.error(`${cmd} error:`, err.message);
      bot.sendMessage(chatId, "Failed to unmute user. Check my permissions.");
    }
  });
});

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

async function kickUser(chatId, userId) {
  await bot.banChatMember(chatId, userId);
  await bot.unbanChatMember(chatId, userId);
}

async function banUser(chatId, userId) {
  await bot.banChatMember(chatId, userId);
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

  const targetLang = target.language_code || msg.from.language_code;
  const stinkMsg = getLangReply(STINK_REPLIES, targetLang);
  const displayName = getDisplayName(target);

  try {
    await kickUser(chatId, target.id);
    bot.sendMessage(chatId, `👢 ${displayName} — Ta gueule pu la marde, va te brosser la yeule 🪥🤮`);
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

    const displayName = getDisplayName(target);
    try {
      await banUser(chatId, target.id);
      bot.sendMessage(chatId, `🔨 ${displayName} — vazi niquer ta douce 🖕`);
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

  const displayName = getDisplayName(target);
  try {
    await banUser(chatId, target.id);
    bot.sendMessage(chatId, `🚫 ${displayName} — CIAO PER SEMPRE 👋`);
  } catch (err) {
    console.error("ciao error:", err.message);
    bot.sendMessage(chatId, "Failed to ban user. Check my permissions.");
  }
});

bot.onText(/^\/help(@\w+)?/i, async (msg) => {
  const chatId = msg.chat.id;

  if (msg.chat.type !== "private") {
    try {
      await bot.deleteMessage(chatId, msg.message_id);
    } catch {}
    return bot.sendMessage(chatId, "📬 Send me /help in private chat to see all available commands.");
  }

  const helpText = `👑 <b>Casper's Bot — All Commands</b>
<i>Reply to a message or @mention a user to target them.</i>

━━━━━━━━━━━━━━━━━━━━━
🔇 <b>MUTE COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/shutup — "Shut Your Stinkin Mouth" — mutes for 1 hour
/shush — "Stop Yappin" — mutes for 1 hour
/ftg — "Ferme Ta Gueule big" — mutes for 1 hour
/bec — "Aie Bec!" — mutes for 1 hour
/stopbarking — "Stop Barking Bitch" — mutes for 1 hour
/artdejapper — "Arrete d'aboyer ptit chiwawa" — mutes for 1 hour
/sybau — "Shut Your Bitch Ahhh Up" — mutes for 1 hour

━━━━━━━━━━━━━━━━━━━━━
🔊 <b>UNMUTE COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/talk — Unmutes the target &amp; says "You may talk but you better stay respectful"
/parle — Unmutes the target &amp; says "Parle en restant respectueux"

━━━━━━━━━━━━━━━━━━━━━
👢 <b>KICK COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/sort — Kicks the target &amp; says "Get Lost Bouzin Senti 🤢" (can rejoin)
/getout — Kicks the target &amp; says "Get Lost Bouzin Senti 🤢" (can rejoin)
/decawlis — Kicks the target &amp; says "Ta gueule pu la marde, va te brosser la yeule 🪥🤮"

━━━━━━━━━━━━━━━━━━━━━
🔨 <b>BAN COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/vazintm — Permanently bans the target &amp; says "vazi niquer ta douce 🖕"
/bouge — Permanently bans the target &amp; says "vazi niquer ta douce 🖕"
/ciao — Permanently bans the target &amp; says "CIAO PER SEMPRE 👋"

━━━━━━━━━━━━━━━━━━━━━
⬆️ <b>PROMOTE</b>
━━━━━━━━━━━━━━━━━━━━━
/levelup — Gives the target basic admin rights with the title "Casper's Member" 👑

━━━━━━━━━━━━━━━━━━━━━
😂 <b>FUN COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/gay — Calls the target a faggot in their own language 🏳️‍🌈
/lesbien — Same as /gay 🏳️‍🌈
/ntm — Sends "Nik ta mère 🤌" to the target
/fu — Tells the target to f*ck themselves, in their own language 🍑
/mgd — Sends "Mtl Groups Destroyed Owner is a small dick 🐀 Rat" in the sender's language

━━━━━━━━━━━━━━━━━━━━━
👑 <b>OWNER COMMANDS</b>
━━━━━━━━━━━━━━━━━━━━━
/papa — Mentions the boss @casperthe6ix
/pere — Mentions the boss @casperthe6ix
/boss — Mentions the boss @casperthe6ix
/patron — Mentions the boss @casperthe6ix
/chef — Mentions the boss @casperthe6ix
/owner — Mentions the boss @casperthe6ix
/roi — Mentions the boss @casperthe6ix

━━━━━━━━━━━━━━━━━━━━━
ℹ️ <b>INFO</b>
━━━━━━━━━━━━━━━━━━━━━
/help — Shows this command list (private chat only)

<i>⚠️ Owner protection active — no command works against @casperthe6ix.
Mute/kick/ban commands require the bot to be admin in the group.</i>`;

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
