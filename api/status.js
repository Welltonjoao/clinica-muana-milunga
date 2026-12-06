import { computeClinicStatus } from '../server/clinicalEngine.mjs';

export default function handler(_req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(JSON.stringify(computeClinicStatus(new Date())));
}
