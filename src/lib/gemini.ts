import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateActaText(motivo: string, gaceta: string, suscriptor: string, cargo: string) {
  const model = "gemini-3-flash-preview";
  const finalSuscriptor = suscriptor.trim() || "Alejandro Lombardin";
  const finalCargo = cargo.trim() || "CEO de CDLT.ORG";
  
  const prompt = `
    Eres un experto en redacción legal y administrativa para la "República Apocalíptica de Nueva Tramoya".
    Redacta un acta oficial para la entidad "CDLT.ORG", bajo el "Ministerio del Poder Popular para la Defensa Tramoyera".
    
    Datos del Firmante/Suscriptor:
    - Nombre: ${finalSuscriptor}.
    - Cargo: ${finalCargo}.
    - Base Legal: Decretado bajo el artículo 0001 de la constitución de este grupo.
    - Autorización: Autorizado por la licenciada Karina Torres.
    
    Información Adicional:
    - Número de Gaceta: ${gaceta || "No especificada"}
    - Motivo del acta: ${motivo}
    
    Instrucciones de Formato:
    1. Usa negritas (**texto**) para resaltar términos clave: nombres de personas, cargos, números de Gaceta, fechas, y acciones legales importantes.
    2. Asegúrate de referirte a las normativas como "Gacetas Oficiales" y no como "Artículos" (a menos que sea el Artículo 0001 de la Constitución mencionado arriba).
    3. El acta debe empezar con la frase: "Quien suscribe, **${finalSuscriptor}**, en mi carácter de **${finalCargo}**, ..."
    
    IMPORTANTE: NO incluyas el encabezado de la República, el Ministerio, el nombre de la entidad (CDLT.ORG) ni la FECHA al inicio del texto, ya que estos ya están impresos en la papelería oficial (cabecera). Comienza directamente con el título del acta (ej: **ACTA ADMINISTRATIVA**).
    
    El acta debe seguir este formato:
    1. Título: ACTA ADMINISTRATIVA / RESOLUCIÓN [TIPO SEGÚN MOTIVO].
    2. Referencia: Mencionar la Gaceta Oficial N° ${gaceta} y el Artículo 0001 de la Constitución del Grupo.
    3. Cuerpo: Debe ser formal, profesional, bien redactado, detallando el motivo proporcionado. NO repitas la fecha al inicio del cuerpo.
    4. Cierre: Firma de ${finalSuscriptor} como CEO/Suscriptor, mencionando la autorización de la Lic. Karina Torres.
    
    Devuelve solo el contenido del acta en formato Markdown, sin comentarios adicionales.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
  });

  return response.text;
}
