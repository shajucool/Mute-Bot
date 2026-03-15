import TelegramBot from "node-telegram-bot-api";

const BOT_TOKEN = "8643641206:AAEslddAvuVgxAItc4oGI5uqotrnyY-WdUw";
const OWNER_ID = 7109454163;
const OWNER_USERNAME = "@casperthe6ix";

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

const MUTE_COMMANDS = [
  "shutup",
  "shush",
  "ftg",
  "bec",
  "stopbarking",
  "artdejapper",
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

function getDadReply(languageCode) {
  if (!languageCode) return DAD_REPLIES.en;
  const lang = languageCode.toLowerCase().split("-")[0];
  return DAD_REPLIES[lang] || DAD_REPLIES.en;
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

MUTE_COMMANDS.forEach((cmd) => {
  bot.onText(new RegExp(`^/${cmd}(@\\w+)?`, "i"), async (msg) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;
    const senderLanguage = msg.from.language_code;

    if (msg.chat.type === "private") {
      const target = await getTargetUser(msg);
      if (!target) {
        return bot.sendMessage(chatId, "Reply to a message or mention a user to use this command.");
      }
      if (target.id === OWNER_ID || (target.username && target.username.toLowerCase() === "casperthe6ix")) {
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

    const targetId = target.id;
    const targetUsername = target.username;

    if (targetId === OWNER_ID || (targetUsername && targetUsername.toLowerCase() === "casperthe6ix")) {
      return bot.sendMessage(chatId, getDadReply(senderLanguage));
    }

    if (targetId === senderId) {
      return bot.sendMessage(chatId, "You can't mute yourself!");
    }

    try {
      const me = await bot.getMe();
      if (targetId === me.id) {
        return bot.sendMessage(chatId, "I can't mute myself!");
      }
    } catch {}

    if (!targetId) {
      return bot.sendMessage(chatId, `Could not find user to mute. Make sure they have interacted in this group.`);
    }

    try {
      const senderMember = await bot.getChatMember(chatId, senderId);
      const senderIsAdmin = senderMember.status === "administrator" || senderMember.status === "creator";

      if (!senderIsAdmin && senderId !== OWNER_ID) {
        return bot.sendMessage(chatId, "Only admins can use mute commands.");
      }

      await muteUser(chatId, targetId);

      const displayName = target.first_name
        ? `${target.first_name}${target.last_name ? " " + target.last_name : ""}`
        : targetUsername
        ? `@${targetUsername}`
        : "User";

      bot.sendMessage(chatId, `🔇 ${displayName} has been muted for 1 hour.`);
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

bot.on("polling_error", (error) => {
  console.error("Polling error:", error.message);
});

bot.getMe().then((me) => {
  console.log(`✅ Bot started: @${me.username}`);
  console.log(`Owner protection active for ID: ${OWNER_ID}`);
  console.log(`Mute commands: ${MUTE_COMMANDS.map(c => "/" + c).join(", ")}`);
  console.log(`Owner commands: ${OWNER_COMMANDS.map(c => "/" + c).join(", ")}`);
});
