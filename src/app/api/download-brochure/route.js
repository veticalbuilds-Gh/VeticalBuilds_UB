import { NextResponse } from 'next/server';

/**
 * GET /api/download-brochure?url=<encoded_url>&name=<filename>
 *
 * Server-side proxy that fetches a cross-origin PDF/file (e.g. from Sanity CDN)
 * and streams it back to the browser with Content-Disposition: attachment,
 * forcing a true file download instead of opening in a new tab.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const fileUrl = searchParams.get('url');
  const fileName = searchParams.get('name') || 'Brochure.pdf';

  if (!fileUrl) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  // Only allow Sanity CDN and known trusted domains
  const allowedHosts = ['cdn.sanity.io', 'assets.sanity.io'];
  let parsedUrl;
  try {
    parsedUrl = new URL(fileUrl);
  } catch {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  if (!allowedHosts.some((host) => parsedUrl.hostname === host)) {
    return NextResponse.json({ error: 'URL not allowed' }, { status: 403 });
  }

  try {
    const upstream = await fetch(fileUrl, {
      headers: {
        'User-Agent': 'VeticalBuilds-BrochureProxy/1.0',
      },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Upstream fetch failed: ${upstream.status}` },
        { status: 502 }
      );
    }

    const contentType = upstream.headers.get('content-type') || 'application/pdf';
    const body = await upstream.arrayBuffer();

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        // This is what forces the browser to DOWNLOAD instead of open in a tab
        'Content-Disposition': `attachment; filename="${encodeURIComponent(fileName)}"`,
        'Content-Length': body.byteLength.toString(),
        'Cache-Control': 'private, max-age=300',
      },
    });
  } catch (err) {
    console.error('Brochure proxy error:', err);
    return NextResponse.json({ error: 'Failed to fetch brochure' }, { status: 500 });
  }
}
