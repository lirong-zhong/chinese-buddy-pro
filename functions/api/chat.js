/**
 * Cloudflare Pages Function: /api/chat
 * Proxies requests to DeepSeek API.
 * DEEPSEEK_API_KEY stored as Cloudflare Pages environment variable (secret).
 *
 * Request body:
 *   { system: string, messages: [{role,content}], maxTokens?: number }
 *
 * Returns:
 *   { text: string }
 */

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const MODEL = 'deepseek-chat';

export async function onRequestPost(context) {
  const { request, env } = context;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  try {
    const apiKey = env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'DEEPSEEK_API_KEY not set' }),
        { status: 500, headers: corsHeaders }
      );
    }

    const body = await request.json();
    const { system, messages = [], user, maxTokens = 1200 } = body;

    // Build messages array
    const chatMessages = [];
    if (system) {
      chatMessages.push({ role: 'system', content: system });
    }
    // Support both multi-turn (messages[]) and single-turn (user)
    if (messages.length > 0) {
      chatMessages.push(...messages);
    } else if (user) {
      chatMessages.push({ role: 'user', content: user });
    }

    if (chatMessages.length === 0 || (chatMessages.length === 1 && chatMessages[0].role === 'system')) {
      return new Response(
        JSON.stringify({ error: 'No user message provided' }),
        { status: 400, headers: corsHeaders }
      );
    }

    const dsResp = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: maxTokens,
        temperature: 0.6,
        messages: chatMessages,
      }),
    });

    if (!dsResp.ok) {
      const errText = await dsResp.text();
      return new Response(
        JSON.stringify({ error: `DeepSeek API error ${dsResp.status}: ${errText}` }),
        { status: dsResp.status, headers: corsHeaders }
      );
    }

    const data = await dsResp.json();
    const text = data?.choices?.[0]?.message?.content || '';

    return new Response(
      JSON.stringify({ text }),
      { status: 200, headers: corsHeaders }
    );

  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message || 'Internal server error' }),
      { status: 500, headers: corsHeaders }
    );
  }
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
