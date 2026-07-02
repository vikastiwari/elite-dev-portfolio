import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const text = await request.text();
    const body = text ? JSON.parse(text) : {};
    const topic = body.topic || '';

    if (!topic.trim()) {
      return new Response(JSON.stringify({ reply: 'Error: Empty research topic.' }), { status: 200 });
    }

    // Proxy directly to the Researcher Agent microservice
    try {
      const swarmRes = await fetch('http://localhost:8003/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: topic })
      });

      if (swarmRes.ok) {
        const swarmData = await swarmRes.json();
        return new Response(JSON.stringify({ reply: `[DEEP RESEARCHER]: ${swarmData.summary}` }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    } catch (swarmErr) {
      return new Response(JSON.stringify({ reply: 'SYSTEM WARNING: Deep Researcher agent is offline. Ensure Antigravity Nexus is running.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ reply: 'SYSTEM ERROR: Unknown researcher failure.' }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ reply: `SYSTEM ERROR: ${err.message}` }), { status: 200 });
  }
};
