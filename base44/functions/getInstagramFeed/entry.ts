import { createClientFromRequest } from 'npm:@base44/sdk@0.8.38';

const WORK_FILTER_PROMPT = `You are filtering Instagram posts for a tile & stone installation business (AK Tile & Stone).
Given a list of posts with captions, return ONLY the post IDs whose captions contain at least one work-related hashtag OR a work-related emoji.
Work-related hashtags: #aktileandstone, #tile, #stone, #marble, #granite, #quartz, #porcelain, #kitchen, #bathroom, #shower, #backsplash, #flooring, #countertop, #fireplace, #slab, #remodel, #tilework, #tileinstaller, #stonework, #customtile, #renovation, #construction.
Work-related emojis: 🛁 🚿 🛁 🚽 🧱 🏠 🏗️ 🔨 🪚 🪛 🧹 ✨ 💎 🪨 🛠️ ⚒️ 🏡 🧰 🪨 🏆 etc. (construction, home, bath, kitchen, tools, sparkle/glow-up).
EXCLUDE posts that contain neither a work-related hashtag nor a work-related emoji (e.g. purely personal posts with no work signal).
Respond as a JSON object: {"keep": ["id1", "id2", ...]}`;

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const { accessToken } = await base44.asServiceRole.connectors.getConnection('instagram');

    const meRes = await fetch(`https://graph.instagram.com/me?fields=id,username&access_token=${accessToken}`);
    if (!meRes.ok) {
      const detail = await meRes.text();
      return Response.json({ error: 'Failed to fetch Instagram profile', detail }, { status: 502 });
    }
    const me = await meRes.json();

    const mediaRes = await fetch(
      `https://graph.instagram.com/${me.id}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=12&access_token=${accessToken}`
    );
    if (!mediaRes.ok) {
      const detail = await mediaRes.text();
      return Response.json({ error: 'Failed to fetch Instagram media', detail }, { status: 502 });
    }
    const mediaData = await mediaRes.json();

    const posts = (mediaData.data || []).map((p) => ({
      id: p.id,
      caption: p.caption || '',
      media_type: p.media_type,
      media_url: p.media_url || null,
      thumbnail_url: p.thumbnail_url || null,
      permalink: p.permalink,
      timestamp: p.timestamp,
    })).filter((p) => p.media_url || p.thumbnail_url);

    // Filter out non-work content via LLM classification on captions
    let keepIds = null;
    if (posts.length > 0) {
      try {
        const llmRes = await base44.integrations.Core.InvokeLLM({
          prompt: `${WORK_FILTER_PROMPT}\n\nPosts:\n${JSON.stringify(posts.map((p) => ({ id: p.id, caption: p.caption.slice(0, 300) })))}`,
          response_json_schema: {
            type: 'object',
            properties: { keep: { type: 'array', items: { type: 'string' } } },
          },
        });
        keepIds = new Set(Array.isArray(llmRes.keep) ? llmRes.keep : []);
      } catch {
        // If classification fails, fall back to showing all posts
        keepIds = null;
      }
    }

    const filtered = keepIds ? posts.filter((p) => keepIds.has(p.id)) : posts;

    return Response.json({ username: me.username, posts: filtered });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});