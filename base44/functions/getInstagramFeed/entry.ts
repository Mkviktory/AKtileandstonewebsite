import { createClientFromRequest } from 'npm:@base44/sdk@0.8.38';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const { accessToken } =
      await base44.asServiceRole.connectors.getConnection('instagram');

    const profileResponse = await fetch(
      `https://graph.instagram.com/me?fields=id,username&access_token=${accessToken}`
    );

    if (!profileResponse.ok) {
      const error = await profileResponse.text();
      return Response.json(
        { error: error },
        { status: 400 }
      );
    }

    const profile = await profileResponse.json();

    const postsResponse = await fetch(
      `https://graph.instagram.com/${profile.id}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=6&access_token=${accessToken}`
    );

    if (!postsResponse.ok) {
      const error = await postsResponse.text();
      return Response.json(
        { error: error },
        { status: 400 }
      );
    }

    const posts = await postsResponse.json();

    return Response.json({
      username: profile.username,
      posts: posts.data || []
    });

  } catch (error) {
    return Response.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );
  }
});