import type { VercelRequest, VercelResponse } from '@vercel/node';
import * as cheerio from 'cheerio';

const AVAMET_URL = 'https://www.avamet.org/mxo_i.php?id=c02m111e02';

function extractNumber(text: string): string {
  const match = text.replace(/\s+/g, ' ').match(/-?\d+(?:[.,]\d+)?/);
  return match ? match[0] : 'N/D';
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const response = await fetch(AVAMET_URL, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
        Referer: 'https://www.avamet.org/',
      },
    });

    if (!response.ok) {
      return res.status(502).json({
        error: 'Error al consultar AVAMET',
        status: response.status,
        statusText: response.statusText,
      });
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    const currentTemp = extractNumber($('.temp, .temperatura, #temp, .t_act').first().text() || $('#valor_temp').text());
    const humidity = extractNumber($('.hum, .humitat, #hum').first().text());
    const windSpeed = extractNumber($('.vent, .viento, #vent').first().text());
    const rain = extractNumber($('.prec, .lluvia, #prec').first().text());
    const pressure = extractNumber($('.press, .presion, #press').first().text());

    return res.status(200).json({
      station: 'Tírig',
      code: 'c02m111e02',
      temperature: currentTemp,
      humidity,
      windSpeed,
      rain,
      pressure,
      updatedAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return res.status(500).json({
      error: 'Error interno en la API de AVAMET',
      details: error.message,
    });
  }
}
