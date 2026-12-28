/**
 * Latest videos of the channel. Sources, in order: the public RSS feed (needs
 * YOUTUBE_CHANNEL_ID), the channel's videos page (handle), YOUTUBE_VIDEO_IDS.
 * No API key or quota. Never throws.
 */

const MAX_VIDEOS = 6
const TIMEOUT_MS = 5000
const REVALIDATE_SECONDS = 3600

const XML_ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

function decodeXml(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, entity) => {
    if (entity[0] !== '#') return XML_ENTITIES[entity.toLowerCase()]
    const hex = entity[1].toLowerCase() === 'x'
    const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10)
    return code <= 0x10ffff ? String.fromCodePoint(code) : match
  })
}

const defaultThumbnail = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`

// YouTube also serves thumbnails from i1-i9.ytimg.com; next/image does not allow all of them
const toImageHost = (url) =>
  url.replace(/^https:\/\/i\d\.ytimg\.com\//, 'https://i.ytimg.com/')

// The timeout also covers reading the body
async function fetchText(url) {
  const response = await fetch(url, {
    // Spanish, so titles are not auto-translated and relative dates match the site
    headers: { 'Accept-Language': 'es' },
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`${url} responded ${response.status}`)
  return response.text()
}

async function fromFeed(channelId) {
  const xml = await fetchText(
    `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`
  )

  const videos = []
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const pick = (regex) => entry.match(regex)?.[1] ?? ''
    const id = pick(/<yt:videoId>(.*?)<\/yt:videoId>/)
    if (!id) continue

    videos.push({
      id,
      title: decodeXml(pick(/<title>([\s\S]*?)<\/title>/)),
      thumbnail: toImageHost(decodeXml(pick(/<media:thumbnail url="(.*?)"/))),
      publishedAt: pick(/<published>(.*?)<\/published>/),
    })
    if (videos.length >= MAX_VIDEOS) break
  }
  return videos
}

async function fromChannelPage(handle) {
  const html = await fetchText(
    `https://www.youtube.com/${handle.replace('@', '')}/videos`
  )

  // window["ytInitialData"] = {...}; or var ytInitialData = {...};
  const match =
    html.match(/ytInitialData"\]\s*=\s*(\{.*?\});<\/script>/s) ||
    html.match(/ytInitialData\s*=\s*(\{.*?\});<\/script>/s)
  if (!match) throw new Error('ytInitialData not found in YouTube HTML')

  const tabs = JSON.parse(match[1]).contents?.twoColumnBrowseResultsRenderer?.tabs
  const contents =
    tabs?.[1]?.tabRenderer?.content?.richGridRenderer?.contents || []

  const videos = []
  for (const item of contents) {
    const video = parseItem(item.richItemRenderer?.content)
    if (!video?.id) continue

    videos.push({ ...video, thumbnail: toImageHost(video.thumbnail) })
    if (videos.length >= MAX_VIDEOS) break
  }
  return videos
}

// YouTube serves lockupViewModel today; the renderers are the older shape
function parseItem(content) {
  const lockup = content?.lockupViewModel
  if (lockup) {
    if (lockup.contentType !== 'LOCKUP_CONTENT_TYPE_VIDEO') return null
    const metadata = lockup.metadata?.lockupMetadataViewModel
    // The first row is [views, date]
    const date =
      metadata?.metadata?.contentMetadataViewModel?.metadataRows?.[0]
        ?.metadataParts?.[1]
    return {
      id: lockup.contentId,
      title: metadata?.title?.content || '',
      thumbnail:
        lockup.contentImage?.thumbnailViewModel?.image?.sources?.at(-1)?.url || '',
      publishedAt: date?.accessibilityLabel || date?.text?.content || '',
    }
  }

  const video = content?.videoRenderer || content?.gridVideoRenderer
  if (!video) return null
  return {
    id: video.videoId,
    title: video.title?.runs?.[0]?.text || video.headline?.simpleText || '',
    thumbnail: video.thumbnail?.thumbnails?.at(-1)?.url || '',
    publishedAt:
      video.publishedTimeText?.simpleText ||
      video.publishedTimeText?.runs?.[0]?.text ||
      '',
  }
}

// Last resort, so the page does not end up without videos
function fromEnvIds() {
  return (process.env.YOUTUBE_VIDEO_IDS || '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, MAX_VIDEOS)
    .map((id) => ({
      id,
      title: '',
      thumbnail: defaultThumbnail(id),
      publishedAt: '',
    }))
}

export async function getYouTubeData() {
  const channelId = process.env.YOUTUBE_CHANNEL_ID
  const channelHandle = process.env.YOUTUBE_CHANNEL_HANDLE || '@AprendiendoAndo'
  const estimate = parseInt(process.env.YOUTUBE_SUBSCRIBERS_ESTIMATE ?? '', 10)
  const subscriberCount = Number.isNaN(estimate) ? null : estimate

  const sources = [
    channelId && (() => fromFeed(channelId)),
    () => fromChannelPage(channelHandle),
    fromEnvIds,
  ].filter(Boolean)

  for (const source of sources) {
    try {
      const videos = await source()
      if (videos.length > 0) return { subscriberCount, videos }
    } catch (error) {
      console.error('YouTube source failed:', error.message)
    }
  }

  return { subscriberCount, videos: [] }
}
