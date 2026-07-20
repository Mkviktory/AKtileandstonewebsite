import { createClientFromRequest } from "npm:@base44/sdk@0.8.38";

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);

    const connection =
      await base44.asServiceRole.connectors.getConnection("instagram");

    return Response.json({
      success: true,
      hasToken: !!connection.accessToken,
    });

  } catch (error) {
    return Response.json({
      error: error.message,
    });
  }
});