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

async function fromJikan() {
  const page = Math.floor(Math.random() * 50) + 1
  const res = await fetch(`https://api.jikan.moe/v4/top/anime?page=${page}&limit=25`)
  const json = await res.json()
  const list = json.data?.filter(a => a.score >= 7)
  if (!list?.length) throw new Error('sin resultados')
  const anime = list[Math.floor(Math.random() * list.length)]
  return {
    title: anime.title,
    titleEn: anime.title_english || anime.title,
    score: anime.score,
    episodes: anime.episodes || '?',
    status: anime.status,
    genres: anime.genres?.map(g => g.name).join(', ') || 'N/A',
    synopsis: anime.synopsis?.slice(0, 200) + '...' || 'Sin sinopsis.',
    image: anime.images?.jpg?.large_image_url,
    url: anime.url,
    source: 'MyAnimeList'
  }
}

async function fromAnilist() {
  const query = `{
    Page(page: ${Math.floor(Math.random() * 50) + 1}, perPage: 25) {
      media(type: ANIME, sort: SCORE_DESC, averageScore_greater: 70) {
        title { romaji english }
        averageScore episodes status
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
  const anime = list[Math.floor(Math.random() * list.length)]
  return {
    title: anime.title.romaji,
    titleEn: anime.title.english || anime.title.romaji,
    score: (anime.averageScore / 10).toFixed(1),
    episodes: anime.episodes || '?',
    status: anime.status,
    genres: anime.genres?.join(', ') || 'N/A',
    synopsis: anime.description?.replace(/<[^>]*>/g, '').slice(0, 200) + '...' || 'Sin sinopsis.',
    image: anime.coverImage?.large,
    url: anime.siteUrl,
    source: 'AniList'
  }
}

async function getAnimeRec() {
  const apis = [fromJikan, fromAnilist]
  for (const api of apis.sort(() => Math.random() - 0.5)) {
    try { return await api() } catch {}
  }
  throw new Error('Todas las APIs fallaron')
}

export default {
  command: ['animerec', 'recanime', 'anime'],
  category: 'anime',
  run: async (client, m, args, usedPrefix, command) => {
    try {
      await m.react('🕒')
      const a = await getAnimeRec()
      const text =
        `ꕥ *Recomendación de Anime* ${getRandom()}\n\n` +
        `✿り *Título ›* ${a.title}\n` +
        `✿り *En inglés ›* ${a.titleEn}\n` +
        `✿り *Puntuación ›* ⭐ ${a.score}/10\n` +
        `✿り *Episodios ›* ${a.episodes}\n` +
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
