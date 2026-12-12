import { fail, ok, type Result } from '../error/failure';

export async function postJson(
  url: string,
  body: unknown,
  headers: Record<string, string> = {},
): Promise<Result<any>> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (!res.ok) return fail('network', `Request failed (${res.status})`, text);
    return ok(JSON.parse(text));
  } catch (e) {
    return fail('network', 'Network error', e);
  }
}
