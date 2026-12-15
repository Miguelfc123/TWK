import { timingSafeEqual } from 'node:crypto';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const expectedCode = process.env.TWK_ACCESS_CODE;
  if (!expectedCode) {
    console.error('TWK_ACCESS_CODE is not configured.');
    return res.status(500).json({ error: 'Access verification is unavailable.' });
  }

  const providedCode = typeof req.body?.code === 'string' ? req.body.code : '';
  const expectedBuffer = Buffer.from(expectedCode);
  const providedBuffer = Buffer.from(providedCode);
  const isValid = providedBuffer.length === expectedBuffer.length
    && timingSafeEqual(providedBuffer, expectedBuffer);

  if (!isValid) {
    return res.status(401).json({ valid: false });
  }

  return res.status(200).json({ valid: true });
}
