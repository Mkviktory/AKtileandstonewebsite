import { createClientFromRequest } from "npm:@base44/sdk@0.8.38";

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const { accessToken } = await base44.asServiceRole.connectors.getConnection(
      "instagram"
    );

    if (!accessToken) {
      return Response.json(
        { error: "Instagram not connected" },
        { status: 400 }
      );
    }

    // Get account info
    const profileResponse = await fetch(
      `https://graph.instagram.com/me?fields=id,username&access_token=${accessToken}`
    );

    const profile = await profileResponse.json();

    if (!profile.id) {
      return Response.json(
        {
          error: "Could not get Instagram profile",
          details: profile,
        },
        { status: 400 }
      );
    }


    // Get posts
    const mediaResponse = await fetch(
      `https://graph.instagram.com/${profile.id}/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=8&access_token=${accessToken}`
    );

    const media = await mediaResponse.json();


    if (!media.data) {
      return Response.json(
        {
          error: "No Instagram posts found",
          details: media,
        },
        { status: 400 }
      );
    }


    const posts = media.data.map((post) => ({
      id: post.id,
      caption: post.caption || "",
      media_type: post.media_type,
      media_url: post.media_url,
      thumbnail_url: post.thumbnail_url,
      permalink: post.permalink,
      timestamp: post.timestamp,
    }));


    return Response.json({
      username: profile.username,
      posts,
    });


  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
});
