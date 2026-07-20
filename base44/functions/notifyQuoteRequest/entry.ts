import { createClientFromRequest } from 'npm:@base44/sdk@0.8.38';

const b64 = (bytes) => btoa(String.fromCharCode(...bytes));
const b64url = (bytes) => b64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const q = await req.json();

    const { accessToken } = await base44.asServiceRole.connectors.getConnection('gmail');
    const authHeader = { Authorization: `Bearer ${accessToken}` };

    // Resolve the connected Gmail address (sends to yourself)
    const infoRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', { headers: authHeader });
    const info = await infoRes.json();
    if (!infoRes.ok) return Response.json({ error: 'Could not resolve Gmail address', status: infoRes.status, detail: info }, { status: 500 });
    const ownerEmail = info.email;
    if (!ownerEmail) return Response.json({ error: 'No email address returned for the connected Google account', info }, { status: 500 });

    const subject = `New Quote Request — ${q.project_type || 'Website'} — ${q.name || 'Unknown'}`;
    const photoList = Array.isArray(q.photo_urls) && q.photo_urls.length
      ? `Photos:\n${q.photo_urls.join('\n')}`
      : 'Photos: none';
    const textBody = [
      'A new estimate request was submitted on your website.',
      '',
      `Name: ${q.name || '—'}`,
      `Phone: ${q.phone || '—'}`,
      `Email: ${q.email || '—'}`,
      `Project Address: ${q.project_address || '—'}`,
      `Project Type: ${q.project_type || '—'}`,
      `Budget: ${q.budget || '—'}`,
      `Timeline: ${q.timeline || '—'}`,
      '',
      'Message:',
      q.message || '—',
      '',
      photoList,
    ].join('\n');

    const subjectEncoded = `=?UTF-8?B?${b64(new TextEncoder().encode(subject))}?=`;
    const bodyB64 = b64(new TextEncoder().encode(textBody));
    const mime = [
      `From: ${ownerEmail}`,
      `To: ${ownerEmail}`,
      `Reply-To: ${q.email || ownerEmail}`,
      `Subject: ${subjectEncoded}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      bodyB64,
    ].join('\r\n');

    const raw = b64url(new TextEncoder().encode(mime));

    const sendRes = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { ...authHeader, 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw }),
    });
    const sendData = await sendRes.json();
    if (!sendRes.ok) {
      return Response.json({ error: sendData.error?.message || 'Gmail send failed' }, { status: 500 });
    }

    return Response.json({ ok: true, messageId: sendData.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});