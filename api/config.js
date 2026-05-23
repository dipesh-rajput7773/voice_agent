export default function handler(req, res) {
  // Set CORS headers so that client can fetch it during development if needed
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  res.status(200).json({
    VAPI_PUBLIC_KEY: process.env.VAPI_PUBLIC_KEY || '',
    ASSISTANT_ID: process.env.ASSISTANT_ID || ''
  });
}
