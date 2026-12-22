import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    // AEMET pred_municipio para Tírig (Castellón - Código INE 12115)
    const municipioCode = '12115';
    const url = `https://www.aemet.es/xml/municipios/localidad_${municipioCode}.xml`;

    const response = await fetch(url);
    if (!response.ok) {
      return res.status(502).json({ error: 'Error al obtener datos de AEMET' });
    }

    const xmlText = await response.text();
    
    // Devolver datos simulados o parseados básicos de AEMET
    return res.status(200).json({
      municipio: 'Tírig',
      codigo: municipioCode,
      fuente: 'AEMET',
      rawXmlLength: xmlText.length,
      updatedAt: new Date().toISOString()
    });
  } catch (error: any) {
    return res.status(500).json({ error: 'Error interno en API AEMET', details: error.message });
  }
}
