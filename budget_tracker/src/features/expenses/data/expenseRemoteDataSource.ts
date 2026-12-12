import { fail, type Result } from '@/core/error/failure';
import { postJson } from '@/core/network/apiService';
import { CATEGORY_KEYS } from '../domain/expense';
import { parseReceiptReply, type ScannedReceipt } from './receiptParser';

// Same provider and vision model as the Flutter app's FoodRemoteDataSource.
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct';

export async function scanReceipt(base64Jpeg: string): Promise<Result<ScannedReceipt>> {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY ?? '';
  if (!apiKey || apiKey === 'your_api_key_here') {
    return fail('network', 'Missing EXPO_PUBLIC_GROQ_API_KEY — add it to .env.local');
  }

  const response = await postJson(
    GROQ_URL,
    {
      model: MODEL,
      max_tokens: 250,
      messages: [
        {
          role: 'user',
          content: [
            { type: 'image_url', image_url: { url: `data:image/jpeg;base64,${base64Jpeg}` } },
            {
              type: 'text',
              text:
                'This is a photo of a receipt or bill. Read the store or merchant name and the final total paid. ' +
                `Pick the best category from: ${CATEGORY_KEYS.join(', ')}. ` +
                'Summarise the main items in a few words. Return JSON only, no markdown, no explanation, in this exact format: ' +
                '{"name": "merchant", "amount": 12.5, "category": "groceries", "items": "milk, bread"}',
            },
          ],
        },
      ],
    },
    { Authorization: `Bearer ${apiKey}` },
  );

  if (!response.ok) return response;
  return parseReceiptReply(response.value?.choices?.[0]?.message?.content);
}
