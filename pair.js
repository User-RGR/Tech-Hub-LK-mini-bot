const express = require('express');
const fs = require('fs-extra');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');
const router = express.Router();
const pino = require('pino');
const moment = require('moment-timezone');
const Jimp = require('jimp');
const crypto = require('crypto');
const axios = require('axios');
const FileType = require('file-type');
const fetch = require('node-fetch');
const { MongoClient } = require('mongodb');

const {
  default: makeWASocket,
  useMultiFileAuthState,
  delay,
  getContentType,
  makeCacheableSignalKeyStore,
  Browsers,
  jidNormalizedUser,
  downloadContentFromMessage,
  DisconnectReason
} = require('baileys');

// ---------------- CONFIG ----------------

const BOT_NAME_FANCY = '𝐓𝙴𝙲𝙷 𝐇𝚄𝙱 𝐌𝐢𝐧𝐢';

const config = {
  AUTO_VIEW_STATUS: 'true',
  AUTO_LIKE_STATUS: 'true',
  AUTO_RECORDING: 'false',
  AUTO_LIKE_EMOJI: ['🔥','😀','👍','😃','😄','😁','😎','🥳','🌞','🌈','❤️'],
  PREFIX: '.',
  MAX_RETRIES: 3,
  GROUP_INVITE_LINK: 'https://chat.whatsapp.com/EMgtu0FERbiC7cMm3ft8KY',
  RCD_IMAGE_PATH: 'https://i.ibb.co/FqNystr9/a05d44fba795.jpg',
  NEWSLETTER_JID: '120363421928314589@newsletter',
  OTP_EXPIRY: 300000,
  OWNER_NUMBER: process.env.OWNER_NUMBER || '94741336039',
  CHANNEL_LINK: 'https://whatsapp.com/channel/0029VbCA46JFsn0dhGEvvW3C',
  BOT_NAME: '𝐓𝙴𝙲𝙷 𝐇𝚄𝙱 𝐋𝐊 𝐌𝙸𝙽𝙸 𝐕1',
  BOT_VERSION: '1.0.0V',
  OWNER_NAME: '𝐑𝙴𝙷𝙰𝙽',
  IMAGE_PATH: 'https://i.ibb.co/FqNystr9/a05d44fba795.jpg',
  BOT_FOOTER: '𝗖reated 𝗕y 𝗥ehan',
  BUTTON_IMAGES: { ALIVE: 'https://i.ibb.co/JwrCDbGc/7513f67a0837.jpg' }
};

async function msgHandler(sock, msg) {
  try {
    const from = msg.key.remoteJid;
    const isGroup = from.endsWith('@g.us');
    const sender = isGroup ? msg.key.participant : from;
    const body = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
    const command = body.trim().toLowerCase();

    // ===== COMMAND HANDLER =====
    switch (command) {
      case '.menu':
        await sock.sendMessage(from, {
          text: ````
Hello ${pushname} welcome to Tech Hub Mini 👋

────◉◉◉────៚
⏰ Bot Uptime: ${hours}h ${minutes}m ${seconds}s
🟢 Active session: ${activeSockets.size}
────◉◉◉────៚

🔢 Your Number: ${number}

╭───『 𝐓𝐄𝐂𝐇 𝐇𝐔𝐁 𝐋𝐊 𝐌𝐈𝐍𝐈 』───╮
│  🌐 Available Commands 🌐  │
╰───────────────────────────╯

┏━━━━━━━━━━━ ⚡ ━━━━━━━━━━━┓
┃ 🤖 𝐁𝐎𝐓 𝐈𝐍𝐅𝐎
┣ • ${config.PREFIX}alive
┗ ➤ Check bot status & ping

┃ 🎵 𝐌𝐄𝐃𝐈𝐀 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃𝐄𝐑
┣ • ${config.PREFIX}song <name>
┗ ➤ Download songs 320kbps

┣ • ${config.PREFIX}tiktok <link>
┣ • ${config.PREFIX}fb <link>
┣ • ${config.PREFIX}ig <link>
┗ ➤ Video download no watermark

┣ • ${config.PREFIX}ts <query>
┗ ➤ Search TikTok videos

┃ 🎨 𝐀𝐈 & 𝐂𝐑𝐄𝐀𝐓𝐈𝐕𝐄
┣ • ${config.PREFIX}ai <text>
┗ ➤ Chat with AI assistant

┣ • ${config.PREFIX}aiimg <prompt>
┗ ➤ Generate AI images 4K

┣ • ${config.PREFIX}fancy <text>
┗ ➤ 50+ Fancy font styles

┃ 📰 𝐍𝐄𝐖𝐒 & 𝐔𝐏𝐃𝐀𝐓𝐄𝐒
┣ • ${config.PREFIX}news
┣ • ${config.PREFIX}gossip
┣ • ${config.PREFIX}nasa
┣ • ${config.PREFIX}cricket
┗ ➤ 24/7 Latest updates

┃ 🛠️ 𝐔𝐓𝐈𝐋𝐒
┣ • ${config.PREFIX}winfo @user
┗ ➤ Get HD profile picture

┣ • ${config.PREFIX}deleteme
┗ ➤ Delete your session

┣ • ${config.PREFIX}bomb @user <count> (Max 20)
┗ ➤ Message bomb attack 💣
┗━━━━━━━━━━━ ⚡ ━━━━━━━━━━━┛

💖 Tip: Use ${config.PREFIX}help <command> for usage
> 𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 🇱🇰
````
        }, { quoted: msg });
        break;
		

  case '.alive':
    await sock.sendMessage(from, {
      text: `const start = new Date().getTime();
const uptime = process.uptime();
const hours = Math.floor(uptime / 3600);
const minutes = Math.floor((uptime % 3600) / 60);
const seconds = Math.floor(uptime % 60);
const end = new Date().getTime();
const latency = end - start;

const aliveText = `╭───────────────────────╮
│   💎 𝐓𝐄𝐂𝐇 𝐇𝐔𝐁 𝐋𝐊 𝐌𝐈𝐍𝐈 💎   │
│      🟢 𝐈'𝐌 𝐀𝐋𝐈𝐕𝐄 🟢      │
╰───────────────────────╯

Hello ${pushname} 👋
I'm online and ready to assist you!

┏━━━━━━━━━⚡𝐒𝐓𝐀𝐓𝐔𝐒⚡━━━━━━━━┓
┃
┃ 🤖 𝐁𝐨𝐭: Tech Hub LK Mini  💫
┃ 💗 𝐕𝐞𝐫𝐬𝐢𝐨𝐧 : V1 Premium 💎
┃ 👑 𝐎𝐰𝐧𝐞𝐫: Rehan (Tech Hub Lk) 🇱🇰
┃ ⏰ 𝐔𝐩𝐭𝐢𝐦𝐞: ${hours}h ${minutes}m ${seconds}s
┃ 📊 𝐑𝐀𝐌 𝐔𝐬𝐚𝐠𝐞: ${(process.memoryUsage().heapUsed / 1024).toFixed(2)} MB
┃ 📡 𝐏𝐢𝐧𝐠: ${latency}ms
┃ 👥 𝐀𝐜𝐭𝐢𝐯𝐞 𝐔𝐬𝐞𝐫𝐬: ${activeSockets.size}
┃ 🌐 𝐌𝐨𝐝𝐞: Error 404 : Mode not found
┃ 🟢 𝐒𝐭𝐚𝐭𝐮𝐬: Fully Operational ✅
┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

✨ How can I help you today?
💖 Type ${config.PREFIX}menu to see all commands

```• Channel Link```

`https://whatsapp.com/channel/0029VbCA46JFsn0dhGEvvW3C`

> 𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 🇱🇰
> "Fast, Smart, Reliable" ⚡`

await sock.sendMessage(m.chat, { text: aliveText }, { quoted: m })`
    }, { quoted: msg });
    break;

case '.ping':
  const timestamp = new Date().getTime();
  await sock.sendMessage(from, { text: '🏓 Pinging...' }, { quoted: msg });
  const latency = new Date().getTime() - timestamp;
  await sock.sendMessage(from, {
    text: `🏓 *PONG!*
⏱️ *Response Time:* ${latency} ms`
  }, { quoted: msg });
  break;


  } catch (err) {
    console.error('Error in msgHandler:', err);
  }
}

module.exports = { msgHandler };


js
case '.emoji':
  const emojiText = args.join(" ");
  if (!emojiText) {
    await sock.sendMessage(from, { text: '🔤 *Please provide text to convert to emoji!*' }, { quoted: msg });
    break;
  }

  // Simple text to emoji mapping (A-Z only, for example)
  const mapToEmoji = (ch) => {
    const base = ch.toLowerCase();
    const alpha = 'abcdefghijklmnopqrstuvwxyz';
    if (alpha.includes(base)) {
      return `:regional_indicator_${base}:`;
    } else {
      return ch;
    }
  };

  const emojiResult = [...emojiText].map(mapToEmoji).join(" ");
  await sock.sendMessage(from, { text: emojiResult }, { quoted: msg });
  break;

case '.jid':
  let targetJid;

  if (msg.quoted) {
    targetJid = msg.quoted.sender;
  } else if (mentionedJid && mentionedJid.length > 0) {
    targetJid = mentionedJid[0];
  } else {
    targetJid = from; // default to current chat
  }

  await sock.sendMessage(from, {
    text: `📍 *JID:* ${targetJid}`
  }, { quoted: msg });

  break;


case '.setting':
  if (!isGroup) return reply('⚠️ This command only works in groups.');

  let argsText = args.join(' ');
  if (!argsText) {
    return reply(
      `⚙️ *Group Settings*\n\n` +
      `🔹 Anti-Link: groupSettings.antilink ? 'ON' : 'OFF'` +
      `🔹 Welcome:{groupSettings.welcome ? 'ON' : 'OFF'}\n\n` +
      `Use: .setting antilink on/off\n` +
      `Use: .setting welcome on/off`
    );
  }

  let [setting, value] = argsText.toLowerCase().split(' ');
  if (!['antilink', 'welcome'].includes(setting) || !['on', 'off'].includes(value)) {
    return reply('❌ Invalid setting or value. Use `.setting antilink on`');
  }

  // Update setting
  groupSettings[setting] = value === 'on';
  reply(`✅ setting.charAt(0).toUpperCase() + setting.slice(1) set to{value.toUpperCase()}`);
  break;

case '.react':
  if (!isGroup) return reply('⚠️ This command only works in groups.');

  if (!args[0] || !['on', 'off'].includes(args[0].toLowerCase())) {
    return reply('🛠️ Use: `.react on` or `.react off`');
  }

  let status = args[0].toLowerCase() === 'on';
  if (!botSettings[m.chat]) botSettings[m.chat] = {};
  botSettings[m.chat].autoreact = status;

  reply(`✅ Auto React turned *${status ? 'ON' : 'OFF'}*`);

  break;
       }
	      case 'ts': {
    const axios = require('axios');

    const q = msg.message?.conversation ||
              msg.message?.extendedTextMessage?.text ||
              msg.message?.imageMessage?.caption ||
              msg.message?.videoMessage?.caption || '';

    const query = q.replace(/^[.\/!]ts\s*/i, '').trim();

    if (!query) {
        return await socket.sendMessage(sender, {
            text: '[❗] TikTok එකේ මොකද්ද බලන්න ඕනෙ කියපං! 🔍'
        }, { quoted: msg });
    }

    async function tiktokSearch(query) {
        try {
            const searchParams = new URLSearchParams({
                keywords: query,
                count: '10',
                cursor: '0',
                HD: '1'
            });

            const response = await axios.post("https://tikwm.com/api/feed/search", searchParams, {
                headers: {
                    'Content-Type': "application/x-www-form-urlencoded; charset=UTF-8",
                    'Cookie': "current_language=en",
                    'User-Agent': "Mozilla/5.0"
                }
            });

            const videos = response.data?.data?.videos;
            if (!videos || videos.length === 0) {
                return { status: false, result: "No videos found." };
            }

            return {
                status: true,
                result: videos.map(video => ({
                    description: video.title || "No description",
                    videoUrl: video.play || ""
                }))
            };
        } catch (err) {
            return { status: false, result: err.message };
        }
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    try {
        const searchResults = await tiktokSearch(query);
        if (!searchResults.status) throw new Error(searchResults.result);

        const results = searchResults.result;
        shuffleArray(results);

        const selected = results.slice(0, 6);

        const cards = await Promise.all(selected.map(async (vid) => {
            const videoBuffer = await axios.get(vid.videoUrl, { responseType: "arraybuffer" });

            const media = await prepareWAMessageMedia({ video: videoBuffer.data }, {
                upload: socket.waUploadToServer
            });

            return {
                body: proto.Message.InteractiveMessage.Body.fromObject({ text: '' }),
                footer: proto.Message.InteractiveMessage.Footer.fromObject({ text: "HASHAN-𝐌𝙳 𝐅𝚁𝙴𝙴 𝐁𝙾𝚃" }),
                header: proto.Message.InteractiveMessage.Header.fromObject({
                    title: vid.description,
                    hasMediaAttachment: true,
                    videoMessage: media.videoMessage // 🎥 Real video preview
                }),
                nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                    buttons: [] // ❌ No buttons
                })
            };
        }));

        const msgContent = generateWAMessageFromContent(sender, {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        deviceListMetadata: {},
                        deviceListMetadataVersion: 2
                    },
                    interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                        body: { text: `🔎 *TikTok Search:* ${query}` },
                        footer: { text: "> 𝐏𝙾𝚆𝙴𝚁𝙳 𝐁𝚈 𝐓𝙴𝙲𝙷 𝐇𝚄𝙱-𝐌𝙳" },
                        header: { hasMediaAttachment: false },
                        carouselMessage: { cards }
                    })
                }
            }
        }, { quoted: msg });

        await socket.relayMessage(sender, msgContent.message, { messageId: msgContent.key.id });

    } catch (err) {
        await socket.sendMessage(sender, {
            text: `❌ Error: ${err.message}`
        }, { quoted: msg });
    }

    break;
}
case 'hack':
case 'prankhack': {
  let target = m.mentionedJid && m.mentionedJid[0]? m.mentionedJid[0] : m.quoted? m.quoted.sender : m.sender
  let targetName = await conn.getName(target)
  let targetNum = target.split('@')[0]

  // Ownerව hack කරන්න බෑ 😂
  if (targetNum === config.OWNER_NUMBER) return m.reply('❌ Error: Cannot hack the system creator! Access Denied 🔒')

  let hackMsg = await m.reply(`🎯 *Initializing Hack Protocol...*\n\nTarget: @${targetNum}\n\n⚠️ *THIS IS A PRANK SIMULATION* ⚠️`, null, { mentions: [target] })

  const steps = [
    '🔍 Scanning target device...',
    '📡 Bypassing firewall... 25%',
    '🔓 Decrypting WhatsApp database... 48%',
    '💉 Injecting payload... 67%',
    '📂 Accessing gallery... 82%',
    '💾 Downloading contacts... 94%',
    '✅ Access Granted! 100%'
  ]

  // Step by step edit කරනවා
  for (let i = 0; i < steps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 1500)) // 1.5s delay
    await conn.sendMessage(m.chat, {
      text: `🎯 *HACKING IN PROGRESS* 🎯\n\nTarget: @${targetNum}\n\n${steps[i]}\n\n⚠️ *SIMULATION ONLY* ⚠️`,
      edit: hackMsg.key,
      mentions: [target]
    })
  }

  await new Promise(resolve => setTimeout(resolve, 1000))

  // Final fake result
  let fakeData = `🎭 *HACK COMPLETE - PRANK MODE* 🎭\n\n` +
                 `👤 *Target:* @${targetNum}\n` +
                 `📛 *Name:* ${targetName}\n\n` +
                 `📊 *Extracted Data:*\n` +
                 `┣ 📱 Phone: ${targetNum}\n` +
                 `┣ 🔋 Battery: ${Math.floor(Math.random() * 100)}%\n` +
                 `┣ 📶 Network: ${['4G', '5G', 'WiFi'][Math.floor(Math.random() * 3)]}\n` +
                 `┣ 🧠 IQ Level: ${Math.floor(Math.random() * 50) + 50}\n` +
                 `┣ 🎮 Games: ${Math.floor(Math.random() * 20)} installed\n` +
                 `┣ 📸 Selfies: ${Math.floor(Math.random() * 500)} found\n` +
                 `┣ 🍕 Last Food: ${['Pizza', 'Kottu', 'Rice', 'Burger'][Math.floor(Math.random() * 4)]}\n` +
                 `┗ 😂 Crush: Access Denied [TOP SECRET]\n\n` +
                 `⚠️ *DISCLAIMER: THIS IS 100% FAKE*\n` +
                 `This is a prank simulation for fun only.\n` +
                 `No real data was accessed.\n\n` +
                 `> 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 𝐌𝐢𝐧𝐢 - Just For Fun 🎮`

  await conn.sendMessage(m.chat, {
    text: fakeData,
    edit: hackMsg.key,
    mentions: [target]
  })

  await conn.sendMessage(m.chat, { react: { text: '😂', key: m.key } })
  break;
}
              case 'bomb': {
    const q = msg.message?.conversation ||
              msg.message?.extendedTextMessage?.text || '';
    const [target, text, countRaw] = q.split(',').map(x => x?.trim());

    const count = parseInt(countRaw) || 5;

    if (!target || !text || !count) {
        return await socket.sendMessage(sender, {
            text: '📌 *Usage:* .bomb <number>,<message>,<count>\n\nExample:\n.bomb 9470XXXXXXX,Hello 👋,5'
        }, { quoted: msg });
    }

    const jid = `${target.replace(/[^0-9]/g, '')}@s.whatsapp.net`;

    if (count > 20) {
        return await socket.sendMessage(sender, {
            text: '❌ *Limit is 20 messages per bomb.*'
        }, { quoted: msg });
    }

    for (let i = 0; i < count; i++) {
        await socket.sendMessage(jid, { text });
        await delay(700); // small delay to prevent block
    }

    await socket.sendMessage(sender, {
        text: `✅ Bomb sent to ${target} — ${count}x`
    }, { quoted: msg });

  break;

case '.video':
  if (!args[0]) return reply('🎥 Send a YouTube link.\n\nUsage: `.video <url>`');

  try {
    const ytdl = require('ytdl-core');
    const info = await ytdl.getInfo(args[0]);
    const title = info.videoDetails.title;

    const stream = ytdl(args[0], {
      quality: '18' // medium quality
    });

    conn.sendMessage(m.chat, {
      video: stream,
      fileName: `title.mp4`,
      caption: `🎬 Title:{title}`,
      mimetype: 'video/mp4'
    }, { quoted: m });

  } catch (err) {
    console.error(err);
    reply('❌ Error downloading the video. Make sure the link is correct.');
  }
  break;
  
  case 'song': {
  const yts = require('yt-search');
  const axios = require('axios');
const apikey = "dew_uC8L60kMO6GvgqMzZrELKvBjXJe3GlGK8J2u7gtr"; // Paste Your Api Key Form https://bots.srihub.store
  const apibase = "https://api.srihub.store"

  // Extract message text safely
  const q =
  msg.message?.conversation ||
  msg.message?.extendedTextMessage?.text ||
  msg.message?.imageMessage?.caption ||
  msg.message?.videoMessage?.caption ||
  "";

  if (!q.trim()) {
    return await socket.sendMessage(sender, { 
      text: 'Need YouTube URL or Title.' 
    }, { quoted: msg });
  }

  // YouTube ID extractor
  const extractYouTubeId = (url) => {
    const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const normalizeYouTubeLink = (str) => {
    const id = extractYouTubeId(str);
    return id ? https://www.youtube.com/watch?v=${id} : null;
  };

  try {
    await socket.sendMessage(sender, { 
      react: { text: "🔍", key: msg.key } 
    }
  );

  let videoUrl = normalizeYouTubeLink(q.trim());

  // Search if not a link
  if (!videoUrl) {
    const search = await yts(q.trim());
    const found = search?.videos?.[0];

    if (!found) {
      return await socket.sendMessage(sender, {
        text: "No results found."
      }, { quoted: msg });
    }

    videoUrl = found.url;
  }

  // --- API CALL ---
  const api = ${apibase}/download/ytmp3?apikey=${apikey}&url=${encodeURIComponent(videoUrl)};
  const get = await axios.get(api).then(r => r.data).catch(() => null);

  if (!get?.result) {
    return await socket.sendMessage(sender, {
      text: "API Error. Try again later."
    }, { quoted: msg });
  }

  const { download_url, title, thumbnail, duration, quality } = get.result;

  const caption = `╔═══════════════════════╗
║ 𝐓𝐄𝐂𝐇 𝐇𝐔𝐁 𝐋𝐊 𝐌𝐈𝐍𝐈 🇱🇰 ║
╚═══════════════════════╝

[𝐀𝐔𝐃𝐈𝐎 𝐃𝐄𝐓𝐄𝐂𝐓𝐄𝐃]
> Name: ${title}
> Length: ${duration}
> Bitrate: ${quality}
> Status: Ready ✓

[𝐒𝐄𝐋𝐄𝐂𝐓 𝐌𝐎𝐃𝐄]
[1] FILE.DOC [MP3]
[2] AUDIO.MP3 [MP3]
[3] VOICE.PTT [OGG]

>> Reply 1-3 to download

💖 Drop a react if you love it!
━━━━━━━━━━━━━━━━━━━━━━━━
   𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐌𝐢𝐧𝐢`;

// Send main message
const resMsg = await socket.sendMessage(sender, {
  image: { url: thumbnail },
  caption: caption
}, { quoted: msg });

const handler = async (msgUpdate) => {
  try {
    const received = msgUpdate.messages && msgUpdate.messages[0];
    if (!received) return;

    const fromId = received.key.remoteJid || received.key.participant || (received.key.fromMe && sender);
    if (fromId !== sender) return;

    const text = received.message?.conversation || received.message?.extendedTextMessage?.text;
    if (!text) return;

    // ensure they quoted our card
    const quotedId = received.message?.extendedTextMessage?.contextInfo?.stanzaId ||
    received.message?.extendedTextMessage?.contextInfo?.quotedMessage?.key?.id;
    if (!quotedId || quotedId !== resMsg.key.id) return;

    const choice = text.toString().trim().split(/\s+/)[0];

    await socket.sendMessage(sender, { react: { text: "📥", key: received.key } });

    switch (choice) {
      case "1":
      await socket.sendMessage(sender, {
        document: { url: download_url },
        mimetype: "audio/mpeg",
        fileName: ${title}.mp3
      }, { quoted: received });
      break;
      case "2":
      await socket.sendMessage(sender, {
        audio: { url: download_url },
        mimetype: "audio/mpeg"
      }, { quoted: received });
      break;
      case "3":
      await socket.sendMessage(sender, {
        audio: { url: download_url },
        mimetype: "audio/mpeg",
        ptt: true
      }, { quoted: received });
      break;
      default:
      await socket.sendMessage(sender, { text: "Invalid option. Reply with 1, 2 or 3 (quote the card)." }, { quoted: received });
      return;
    }

    // cleanup listener after successful send
    socket.ev.off('messages.upsert', handler);
  } catch (err) {
    console.error("Song handler error:", err);
    try { socket.ev.off('messages.upsert', handler); } catch (e) {}
  }
};

socket.ev.on('messages.upsert', handler);

// auto-remove handler after 60s
setTimeout(() => {
  try { socket.ev.off('messages.upsert', handler); } catch (e) {}
}, 60 * 1000);

// react to original command
await socket.sendMessage(sender, { react: { text: '🔎', key: msg.key } });

} catch (err) {
  console.error('Song case error:', err);
  await socket.sendMessage(sender, { text: "Error occurred while processing song request" }, { quoted: msg });
}
break;
}

case '.logo':
case '.LOGO':
    // Simple text reply
    // m.reply('Your Logo Here');
    
    // හෝ image එකක් reply කරන්න
    conn.sendMessage(m.chat, {
        image: { url: 'https://i.ibb.co/FqNystr9/a05d44fba795.jpg' }, // ඔබේ ලෝගෝ image url එක මෙතන දාන්න
        caption: '*`Tech Hub Mini V1 Premium 💎`*'
    }, { quoted: m });
    break;

js
case '.download':
case '.downloadapi':
    if (!args || args.length === 0) {
        return m.reply('Download API key link එක දාන්න. Example: .download NOT SD ERORE');
    }
    let apiUrl = args[0]; // user දීපු url එක
    // Download process එක API call එකක් හැටියට හෝ response එකට අදාළ logic එකට modify කරන්න.
    
    // Example: Download url එක මගින් file download link එක return කරන API call එකක් නම්
    // මේකෙන් reply එකක් දෙන්න පුළුවන්.
    
    m.reply(`Downloading from API key URL:\n${apiUrl}\n*Please wait...*`);
    
    // ඔබගේ bot logic එකට අනුව API call එක, file download, save, send, etc කරන්න.
    break;

case '.ai':
    m.reply('Here is your AI link:\nhttps://chatgpt.com/link/whatsapp/');
    break;
	
case 'sticker':
  if (m.message.imageMessage || m.quoted && m.quoted.imageMessage) {
    // Image message or quoted image capture කරලා
    let media = m.message.imageMessage ? m : m.quoted;

    // Media download කරලා sticker හැඩට send කරන්න
    const stream = await downloadMediaMessage(media, 'buffer');

    await conn.sendMessage(m.chat, { sticker: stream }, { quoted: m });
  } else {
    m.reply('Please send or quote an image to make sticker.');
  }
  break;

case 'broadcast':
case 'bc': {
  // Owner only check
  if (!m.sender.includes(config.OWNER_NUMBER)) return m.reply('❌ This command is for owner only!')

  if (!text) return m.reply(`📢 *Broadcast Command*\n\nUsage:\n${config.PREFIX}bc <message>\n${config.PREFIX}bc image <message>\n\nExample:\n${config.PREFIX}bc Hello everyone!`)

  await m.reply('📡 *Broadcasting Started...* Please wait')

  // Get all chats
  let chats = Object.entries(await conn.chats.all()).filter(([id, data]) => id && data.conversationTimestamp)
  let groups = Object.keys(await conn.groupFetchAllParticipating())
  let users = chats.map(([id]) => id).filter(id => id.endsWith('@s.whatsapp.net'))

  let success = 0
  let failed = 0
  let total = groups.length + users.length

  // Broadcast Message
  let bcMessage = `📢 *𝐁𝐑𝐎𝐀𝐃𝐂𝐀𝐒𝐓 𝐌𝐄𝐒𝐀𝐆𝐄* 📢\n\n${text}\n\n` +
                  `───────────────────\n` +
                  `👑 *From:* Tech Hub LK Mini\n` +
                  `📅 *Date:* ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' })}\n\n` +
                  `> 𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 🇱🇰`

  // Send to Groups
  for (let id of groups) {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)) // 2s delay anti-ban
      await conn.sendMessage(id, { text: bcMessage })
      success++
    } catch {
      failed++
    }
  }

  // Send to Users
  for (let id of users) {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000)) // 2s delay
      await conn.sendMessage(id, { text: bcMessage })
      success++
    } catch {
      failed++
    }
  }

  // Report
  m.reply(`✅ *Broadcast Complete!*\n\n` +
          `📊 *Statistics:*\n` +
          `┣ 📱 Total Chats: ${total}\n` +
          `┣ ✅ Success: ${success}\n` +
          `┣ ❌ Failed: ${failed}\n` +
          `┗ ⏱️ Time: ${Math.floor((total * 2) / 60)} minutes`)
  break;

case 'bcimage':
case 'bcimg': {
  if (!m.sender.includes(config.OWNER_NUMBER)) return m.reply('❌ Owner only!')
  if (!/image/.test(mime)) return m.reply(`📸 Reply to an image with caption\n\nExample:\n${config.PREFIX}bcimg Coming Soon!`)

  let message = m.quoted.text || text || ''
  await m.reply('📡 *Image Broadcasting Started...*')

  let groups = Object.keys(await conn.groupFetchAllParticipating())
  let media = await m.quoted.download()

  let bcCaption = `📢 *𝐀𝐍𝐎𝐔𝐍𝐂𝐄𝐌𝐄𝐍𝐓* 📢\n\n${message}\n\n` +
                  `───────────────────\n` +
                  `> 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 𝐌𝐢𝐧𝐢 • 🇱🇰`

  let success = 0
  for (let id of groups) {
    try {
      await new Promise(resolve => setTimeout(resolve, 3000)) // 3s delay for media
      await conn.sendMessage(id, {
        image: media,
        caption: bcCaption
      })
      success++
    } catch (e) {
      console.log(`Failed to send to ${id}`)
    }
  }

  m.reply(`✅ *Image Broadcast Done!*\n\n📊 Sent to ${success}/${groups.length} groups`)
  break;

case 'bcgroup':
case 'bcgc': {
  if (!m.sender.includes(config.OWNER_NUMBER)) return m.reply('❌ Owner only!')
  if (!text) return m.reply(`Usage: ${config.PREFIX}bcgc <message>`)

  let groups = Object.keys(await conn.groupFetchAllParticipating())
  await m.reply(`📡 Broadcasting to ${groups.length} groups...`)

  let success = 0
  for (let id of groups) {
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      await conn.sendMessage(id, {
        text: `📢 *Group Announcement*\n\n${text}\n\n> Tech Hub LK Mini 🇱🇰`
      })
      success++
    } catch {}
  }

  m.reply(`✅ Sent to ${success}/${groups.length} groups`)
  break;

  case 'help':
case 'menu':
  let helpMessage = `*ආයුබෝවන්!*

ඔබට පහත command වලින් පහසුකම් ලබා ගත හැකිය:

*.help* - මේ උදව් පණිවිඩය බලන්න  
*.sticker* - Image එකක් Sticker එකක් කරන්න  
*.ping* - Bot status බලන්න  
*.alive* - Bot සජීවී තත්ත්වය බලන්න  

තවත් command අවශ්‍ය නම් අපෙන් ඉල්ලන්න!`;

  m.reply(helpMessage);
  break;

case 'info': {
  const os = require('os') // file එකේ උඩම දාලා නැත්නම් මේක case එක ඇතුලෙ දාන්න

  let user = m.sender.split('@')[0]
  let userName = m.pushName || 'User'
  let botName = conn.user.name || 'Tech Hub LK Mini'
  let totalUsers = Object.keys(global.db.data.users).length

  const uptime = process.uptime()
  const hours = Math.floor(uptime / 3600)
  const minutes = Math.floor((uptime % 3600) / 60)
  const seconds = Math.floor(uptime % 60)

  let infoMessage = `╭───────────────────────╮
│ 📊 𝐁𝐎𝐓 𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐓𝐈𝐎𝐍 📊 │
╰───────────────────────╯

Hello ${userName} 👋

┏━━━━━━━━━🤖 𝐁𝐎𝐓 𝐃𝐄𝐓𝐀𝐈𝐋𝐒 ━━━━━━━━━┓
┃
┃ 🏷️ 𝐍𝐚𝐦𝐞: 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 𝐌𝐢𝐧𝐢
┃ ⚡ 𝐕𝐞𝐫𝐬𝐢𝐨𝐧: 1.0.0 Premium 💎
┃ 👑 𝐎𝐰𝐧𝐞𝐫: Rehan (Owner of Tech Hub LK)
┃ 📱 𝐏𝐥𝐚𝐭𝐟𝐨𝐫𝐦: WhatsApp Bot
┃ 🔧 𝐋𝐢𝐛𝐫𝐚𝐫𝐲: Baileys MD
┃ 🌐 𝐌𝐨𝐝𝐞: Public
┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━💻 𝐒𝐘𝐒𝐓𝐄𝐌 𝐒𝐓𝐀𝐓𝐒 ━━━━━━━━━┓
┃
┃ ⏰ 𝐔𝐩𝐭𝐢𝐦𝐞: ${hours}h ${minutes}m ${seconds}s
┃ 📊 𝐑𝐀𝐌 𝐔𝐬𝐚𝐠𝐞: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB
┃ 💾 𝐓𝐨𝐭𝐚𝐥 𝐑𝐀𝐌: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB
┃ 🖥️ 𝐏𝐥𝐚𝐭𝐟𝐨𝐫𝐦: ${os.platform()}
┃ 👥 𝐓𝐨𝐭𝐚𝐥 𝐔𝐬𝐞𝐫𝐬: ${totalUsers}
┃ 📡 𝐏𝐫𝐞𝐟𝐢𝐱: ${config.PREFIX}
┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

┏━━━━━━━━━👤 𝐘𝐎𝐔𝐑 𝐈𝐍𝐅𝐎 ━━━━━━━━━━┓
┃
┃ 📛 𝐍𝐚𝐦𝐞: ${pushname}
┃ 📱 𝐍𝐮𝐦𝐛𝐞𝐫: ${number}
┃ 💬 𝐂𝐡𝐚𝐭 𝐓𝐲𝐩𝐞: ${m.isGroup? 'Group Chat' : 'Private Chat'}
┃ 🆔 𝐂𝐡𝐚𝐭 𝐈𝐃: ${m.chat.split('@')[0]}
┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

💖 Type ${config.PREFIX}menu for all commands
📢 Channel: https://whatsapp.com/channel/0029VbCA46JFsn0dhGEvvW3C
> 𝐏𝐨𝐰𝐞𝐫𝐞𝐝 𝐁𝐲 𝐓𝐞𝐜𝐡 𝐇𝐮𝐛 𝐋𝐊 🇱🇰`

  await conn.sendMessage(m.chat, { react: { text: '📊', key: m.key } })
  await m.reply(infoMessage)
  break;

case 'translate':
  if (!args[0] || !args.slice(1).join(' ')) {
    return m.reply('Usage: *.translate <language_code> <text>*\nExample: *.translate si Hello*');
  }
  const lang = args[0].toLowerCase();
  const textToTranslate = args.slice(1).join(' ');

  try {
    // Use a translation library or API here, example with google-translate-api (if installed)
    const translate = require('@vitalets/google-translate-api');

    const res = await translate(textToTranslate, { to: lang });
    await m.reply(`🌐 Translated (lang):{res.text}`);
  } catch (error) {
    await m.reply('Translation failed. Please check the language code or try again later.');
  }
  break;

case 'owner':
case 'creator':
  // Owner contact info
  const ownerNumber = '94758313392'; // country code + number without '+'
  const ownerName = '𝐑𝙴𝙷𝙰𝙽 💫';

  conn.sendMessage(m.chat, {
    contacts: {
      displayName: ownerName,
      contacts: [{ 
        vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:ownerName;type=CELL;type=VOICE;waid={ownerNumber}:${ownerNumber}\nEND:VCARD`
      }]
    }
  }, { quoted: m });
  break;

case 'pair':
    if (!m.isGroup) return m.reply('This command can only be used in groups.');

    let mentioned = m.mentionedJid && m.mentionedJid.length >= 2;
    if (!mentioned) return m.reply('Please tag two users to pair.');

    let user1 = m.mentionedJid[0];
    let user2 = m.mentionedJid[1];

    m.reply(`💞 Paired Users:\n1️⃣ @user1.split('@')[0]2️⃣ @{user2.split('@')[0]}`, null, { mentions: [user1, user2] });
    break;
	
case 'online':
    if (!m.isGroup) return m.reply('This command works only in groups.');

    let onlineMembers = [...m.chatPresences ? Object.keys(m.chatPresences).filter(jid => m.chatPresences[jid].lastKnownPresence === 'available' || m.chatPresences[jid].presence === 'online') : []];

    if (onlineMembers.length === 0) {
        m.reply('Currently no members are online.');
    } else {
        let mentionList = onlineMembers.map(jid => '@' + jid.split('@')[0]);
        m.reply(`🟢 Online Members (${onlineMembers.length}):\n` + mentionList.join('\n'), null, { mentions: onlineMembers });
    }
    break;
	
case 'kick': {
    if (!m.isGroup) return m.reply('මෙම command එක group එකක පමණයි භාවිතා කල හැක්කෙ.');
    if (!isBotAdmins) return m.reply('මට admin අයිතිය නැහැ, ඉවත් කරන්න බැහැ.');
    if (!isAdmins) return m.reply('ඔබට admin අයිතියක් තිබිලා තියෙන්නෙ.');

    let users = m.mentionedJid.length > 0 ? m.mentionedJid : [m.quoted.sender];
    if (users.length === 0) return m.reply('ඉවත් කරන්න ඕන user එක mention කරන්න.');

    for (let user of users) {
        if (user === botNumber) return m.reply('මාවම ඉවත් කරන්න බෑ!');
        await conn.groupParticipantsUpdate(m.chat, [user], 'remove');
    }
    m.reply(`User${users.length > 1 ? 's' : ''} ඉවත් කරලා!`);
}
break;

case 'broadcast': {
    if (!args.length) return m.reply('කරුණාකර broadcast කරන්න message එකක් ටයිප් කරන්න.');

    let message = args.join(' ');
    let chats = [...conn.chats.values()].filter(chat => !chat.jid.endsWith('@g.us')); // group නොවන chats

    for (let chat of chats) {
        await conn.sendMessage(chat.jid, { text: message });
    }
    m.reply(`Broadcast message එක ${chats.length} දෙනාට යවලා.`);
}
break;

ase 'demote': {
    if (!m.isGroup) return m.reply('මෙම command එක group එකක පමණක් භාවිතා කළ හැක.');
    if (!isBotAdmins) return m.reply('මට admin status එක අවශ්‍යයි මේක කරන්න.');
    if (!isAdmins) return m.reply('ඔබ admin නොවන නිසා මේක කරන්න බැහැ.');

    let mentioned = m.mentionedJid && m.mentionedJid[0];
    if (!mentioned) return m.reply('කරුණාකර demote කරන්න user එක mention කරන්න.');

    if (!groupAdmins.includes(mentioned)) return m.reply('ඒ user අමුතුවෙන් admin status එකක් නැහැ.');

    await conn.groupDemoteAdmin(m.chat, [mentioned]);
    m.reply(`Successfully demoted @${mentioned.split('@')[0]} from admin.`);
}
break;

case 'setwelcome': {
    if (!m.isGroup) return m.reply('This command can only be used in groups.');
    if (!isBotAdmins) return m.reply('Bot must be admin to set welcome messages.');
    if (!isAdmins) return m.reply('You must be admin to set welcome messages.');

    let welcomeMessage = text.trim();
    if (!welcomeMessage) return m.reply('Please provide a welcome message.');

    // Save welcome message to database or memory
    // For example, assuming a global object 'welcomeMessages' stores messages per group
    welcomeMessages[m.chat] = welcomeMessage;

    m.reply(`Welcome message has been set to:\n\n${welcomeMessage}`);
}
break;

case 'join':
    if (!text) return m.reply('Group invite link එකක් දාන්න');
    try {
        const res = await conn.groupAcceptInvite(text.split('invite/')[1].split('?')[0]);
        m.reply(`Group එකට එකතු වුණා: ${res}`);
    } catch (e) {
        m.reply('Group එකට එකතු වීමට අපොහොසත් වුනා, invite link එක හරියට බලන්න.');
    }
    break;

case 'leave':
    if (!m.isGroup) return m.reply('මෙම command එක group වලින් පමණක් භාවිතා කළ හැක.');
    try {
        await conn.groupLeave(m.chat);
        // ඔබට අවශ්‍ය නම් මෙහි message එකක් යැවිය හැක.
    } catch (e) {
        m.reply('Group එකෙන් ඉවත් වීමට අපොහොසත් වුනා.');
    }
    break;

case 'qr': {
    if (!args.length) return m.reply('QR code එකක් සාදන එකට text එකක් දෙන්න.');
    const QRCode = require('qrcode');

    const text = args.join(' ');
    QRCode.toDataURL(text, { errorCorrectionLevel: 'H' }, (err, url) => {
        if (err) return m.reply('QR code generate කරගන්න බැරිවුණා.');
        // url එක Base64 image data URL එකක්
        // WhatsApp bot එකට image ලෙස send කරන්න
        const buffer = Buffer.from(url.split(',')[1], 'base64');
        client.sendMessage(m.chat, { image: buffer, caption: `QR code for: ${text}` }, { quoted: m });
    });
}
break;

case 'removewatermark': {
  if (!m.quoted) return reply('Watermark ඉවත් කරන්න image එක reply කරන්න.');
  if (!m.quoted.image) return reply('කරුණාකර image එක reply කරන්න.');

  let media = await client.downloadAndSaveMediaMessage(m.quoted);
  // watermark ඉවත් කිරීමේ basic example - sharp library භාවිතා කරලා crop කරන්න (watermark ඉවත් කිරීමට simple method)
  const sharp = require('sharp');
  const output = './output-no-watermark.jpg';

  // crop bottom right corner (where watermark usually තියෙනවා කියලා assume කරලා)
  await sharp(media)
    .extract({ left: 0, top: 0, width: 500, height: 500 }) // image size එකට adjust කරන්න
    .toFile(output);

  // send the processed image back
  await client.sendMessage(m.chat, { image: { url: output }, caption: 'Watermark ඉවත් කරන ලදි (basic crop method)' }, { quoted: m });
}
break;

case 'feedback': {
  if (!args.length) return reply('කරුණාකර feedback එකක් ලියන්න.');

  let feedbackMsg = args.join(' ');
  let ownerNumber = '94710632039@s.whatsapp.net';  // Bot owner WhatsApp JID එක

  // Owner ට feedback message එක යවන්න
  client.sendMessage(ownerNumber, { text: `*New Feedback Received*\n\nfeedbackMsg: @{m.sender.split('@')[0]}` }, { mentions: [m.sender] });

  reply('ඔබේ feedback එක සාර්ථකව යවා ඇත. ඔබට ස්තුතියි!');
}
break;

case 'boost':
  if (!isGroup) return m.reply('This command is only for groups!');
  let boostMessage = `
*🚀 Social Media Boost Service 🚀*

Hello everyone! If you want to increase your followers, likes, or views on platforms like Instagram, TikTok, or Facebook, contact our trusted boost service.

🌟 Fast and Reliable  
🌟 100% Safe  
🌟 Affordable Prices  

Contact us now to get started!

*Owner:* +94 74 133 6839
  `;
  conn.sendMessage(from, { text: boostMessage }, { quoted: m });
  break;

js
case 'update':
  let updateMessage = `
*🔄 Bot Update Notification 🔄*

Hello! This bot has been updated with new features and improvements.

✨ New commands added  
✨ Performance enhancements  
✨ Bug fixes  

Thank you for using our bot! For any feedback or issues, contact the owner.

*Owner:* +94 75 831 33 92
  `;
  conn.sendMessage(from, { text: updateMessage }, { quoted: m });
  break;

case 'ban':
  if (!isGroup) return m.reply('This command can only be used in groups!');
  if (!isBotAdmin) return m.reply('I need to be an admin to ban users!');
  if (!isGroupAdmins) return m.reply('You need to be an admin to use this command!');
  
  let userToBan = m.mentionedJid[0];
  if (!userToBan) return m.reply('Please tag a user to ban!');
  if (userToBan === m.sender) return m.reply('You cannot ban yourself!');
  if (userToBan === conn.user.jid) return m.reply('You cannot ban the bot!');
  
  try {
    await conn.groupParticipantsUpdate(m.chat, [userToBan], 'remove'); // Remove user (ban)
    m.reply(`User has been banned from the group.`);
  } catch (err) {
    m.reply('Failed to ban user. Make sure I am admin and the user is in the group.');
  }
  break;

switch(command) {
  case 'ping':
    m.reply('Pong!');
    break;

  case 'alive':
    m.reply('Bot is online!');
    break;

  // තවත් commands...

  default:
    m.reply('මේ command එක support කරන එකක් නොවේ! *.help* ට යොමු වෙන්න.');
}

try {
  // command processing code
} catch (err) {
  console.error(err);
  m.reply('දෝෂයක් ඇතිවිය, කරුණාකර නැවත උත්සාහ කරන්න.');
}





---
