const { Redis } = require('@upstash/redis');

const redis = Redis.fromEnv();

const KEY = 'liga-hebraica-categoria-b-v1';

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    try {
      const data = await redis.get(KEY);
      res.status(200).json({ data: data || null });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'No se pudo leer el estado' });
    }
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = req.body;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'Body inválido' });
        return;
      }
      await redis.set(KEY, body);
      res.status(200).json({ ok: true });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'No se pudo guardar el estado' });
    }
    return;
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} not allowed`);
};
