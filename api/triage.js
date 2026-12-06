import { recommendClinicalPath } from '../server/clinicalEngine.mjs';

export default function handler(req, res) {
  const src = req.method === 'POST' ? req.body || {} : req.query || {};
  const body = typeof src === 'string' ? JSON.parse(src || '{}') : src;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(
    JSON.stringify(
      recommendClinicalPath({
        focus: body.focus,
        includeEco: body.includeEco !== false && body.includeEco !== 'false',
      })
    )
  );
}
