import fetch from 'node-fetch'
import Jimp from 'jimp'

const IMG_W = 480
const IMG_H = 680

async function resizeImage(url) {
  const buf = Buffer.from(await (await fetch(url)).arrayBuffer())
  const img = await Jimp.read(buf)
  img.cover(IMG_W, IMG_H)
  return await img.getBufferAsync(Jimp.MIME_JPEG)
}

const symbols = ['(⁠◠⁠‿⁠◕⁠)', '˃͈◡˂͈', '૮(˶ᵔᵕᵔ˶)ა', '(✿◡‿◡)', '(*≧ω≦)', '(✧ω◕)', '(✯◕‿◕✯)', '(•̀ᴗ•́)و ̑̑']
const getRandom = () => symbols[Math.floor(Math.random() * symbols.length)]

async function fromAnilist() {
  const query = `{
    Page(page: ${Math.floor(Math.random() * 30) + 1}, perPage: 25) {
      media(type: MANGA, countryOfOrigin: "KR", sort: SCORE_DESC, averageScore_greater: 70) {
        title { romaji english }
        averageScore chapters status
        genres
        description(asHtml: false)
        coverImage { large }
        siteUrl
      }
    }
  }`
  const res = await fetch('https://graphql.anilist.co', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  })
  const json = await res.json()
  const list = json.data?.Page?.media
  if (!list?.length) throw new Error('sin resultados')
  const m = list[Math.floor(Math.random() * list.length)]
  return {
    title: m.title.romaji,
    titleEn: m.title.english || m.title.romaji,
    score: (m.averageScore / 10).toFixed(1),
    chapters: m.chapters || '?',
    status: m.status,
    genres: m.genres?.join(', ') || 'N/A',
    synopsis: m.description?.replace(/<[^>]*>/g, '').slice(0, 200) + '...' || 'Sin sinopsis.',
    image: m.coverImage?.large,
    url: m.siteUrl,
    source: 'AniList'
  }
}

async function fromJikan() {
  const page = Math.floor(Math.random() * 30) + 1
  const res = await fetch(`https://api.jikan.moe/v4/top/manga?page=${page}&limit=25`)
  const json = await res.json()
  // Jikan no filtra por país, filtramos manhwa por demografía/géneros conocidos
  const list = json.data?.filter(m => m.score >= 7 && (
    m.demographics?.some(d => ['Manhwa', 'Manhua'].includes(d.name)) ||
    m.genres?.some(g => g.name === 'Manhwa')
  ))
  if (!list?.length) throw new Error('sin resultados manhwa en jikan')
  const manga = list[Math.floor(Math.random() * list.length)]
  return {
    title: manga.title,
    titleEn: manga.title_english || manga.title,
    score: manga.score,
    chapters: manga.chapters || '?',
    status: manga.status,
    genres: manga.genres?.map(g => g.name).join(', ') || 'N/A',
    synopsis: manga.synopsis?.slice(0, 200) + '...' || 'Sin sinopsis.',
    image: manga.images?.jpg?.large_image_url,
    url: manga.url,
    source: 'MyAnimeList'
  }
}

async function getManhwaRec() {
  const apis = [fromAnilist, fromJikan]
  for (const api of apis.sort(() => Math.random() - 0.5)) {
    try { return await api() } catch {}
  }
  throw new Error('Todas las APIs fallaron')
}

export default {
  command: ['manhwarec', 'recmanhwa', 'manhwa'],
  category: 'anime',
  run: async (client, m, args, usedPrefix, command) => {
    try {
      await m.react('🕒')
      const a = await getManhwaRec()
      const text =
        `ꕥ *Recomendación de Manhwa* ${getRandom()}\n\n` +
        `✿り *Título ›* ${a.title}\n` +
        `✿り *En inglés ›* ${a.titleEn}\n` +
        `✿り *Puntuación ›* ⭐ ${a.score}/10\n` +
        `✿り *Capítulos ›* ${a.chapters}\n` +
        `✿り *Estado ›* ${a.status}\n` +
        `✿り *Géneros ›* ${a.genres}\n\n` +
        `✿り *Sinopsis ›*\n${a.synopsis}\n\n` +
        `✿り *Fuente ›* ${a.source}\n` +
        `> ${a.url}`

      if (a.image) {
        const imgBuf = await resizeImage(a.image)
        await client.sendMessage(m.chat, { image: imgBuf, caption: text }, { quoted: m })
      } else {
        await m.reply(text)
      }
      await m.react('✔️')
    } catch (e) {
      await m.react('✖️')
      await m.reply(`> An unexpected error occurred while executing command *${usedPrefix + command}*. Please try again or contact support if the issue persists.\n> [Error: *${e.message}*]`)
    }
  }
}
