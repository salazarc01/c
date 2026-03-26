import React from 'react';
import Markdown from 'react-markdown';

interface DocumentPreviewProps {
  content: string;
  date: string;
  suscriptor: string;
  cargo: string;
  gaceta: string;
}

export const DocumentPreview = React.forwardRef<HTMLDivElement, DocumentPreviewProps>(
  ({ content, date, suscriptor, cargo, gaceta }, ref) => {
    const finalSuscriptor = suscriptor.trim() || "Alejandro Lombardin";
    const finalCargo = cargo.trim() || "CEO de CDLT.ORG";
    const signatureInitial = finalSuscriptor.split(' ').map(n => n[0]).join('.') + '.';

    return (
      <div className="flex justify-center p-4 bg-gray-100 min-h-screen">
        <div
          ref={ref}
          id="acta-document"
          className="bg-white w-[816px] min-h-[1056px] p-[80px] shadow-2xl flex flex-col font-serif text-gray-900 relative overflow-visible"
          style={{ boxSizing: 'border-box' }}
        >
          {/* Background Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
            <h1 className="text-[120px] font-black rotate-45 border-8 border-gray-900 p-10 rounded-full">CDLT.ORG</h1>
          </div>
          
          {/* Header */}
          <div className="relative text-center mb-12 border-b-2 border-gray-800 pb-6">
            {/* Top Left Seal */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gray-400 rounded-full flex flex-col items-center justify-center p-1 opacity-40">
              <div className="w-full h-full border border-gray-300 rounded-full flex flex-col items-center justify-center">
                <span className="text-[6px] font-sans font-bold uppercase text-center">República Apocalíptica<br/>Nueva Tramoya</span>
                <div className="w-6 h-6 border border-gray-400 rounded-sm my-1"></div>
                <span className="text-[5px] font-sans uppercase">Escudo Oficial</span>
              </div>
            </div>

            <h1 className="text-lg font-bold uppercase tracking-widest">República Apocalíptica de Nueva Tramoya</h1>
            <h2 className="text-sm font-bold mt-1 text-gray-700 uppercase">Ministerio del Poder Popular para la Defensa Tramoyera</h2>
            <h3 className="text-2xl font-black mt-2 text-blue-900 tracking-tighter">CDLT.ORG</h3>
            
            <div className="flex justify-between mt-6 text-[10px] font-sans uppercase text-gray-600 font-bold">
              <div className="flex flex-col items-start">
                <span className="border-b border-gray-300 pb-1">Sede Central: Nueva Tramoya</span>
                {gaceta && <span className="mt-1">Gaceta Oficial N°: {gaceta}</span>}
              </div>
              <span className="border-b border-gray-300 pb-1 self-start">Fecha de Emisión: {date}</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex-grow text-justify leading-relaxed text-sm space-y-4 markdown-body relative z-10">
            <Markdown>{content}</Markdown>
          </div>

          {/* Signature and Seals Area */}
          <div className="mt-16 pt-10 relative">
            {/* Wet Seal (Sello Húmedo) */}
            <div className="absolute -top-10 right-10 w-32 h-32 border-4 border-blue-700/40 rounded-full flex items-center justify-center rotate-12 pointer-events-none">
              <div className="w-28 h-28 border border-blue-700/30 rounded-full flex flex-col items-center justify-center p-2">
                <span className="text-[8px] font-sans font-black text-blue-800/50 uppercase text-center leading-tight">
                  CDLT.ORG<br/>
                  DIRECCIÓN GENERAL<br/>
                  <span className="text-[10px]">VALIDADO</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center relative z-20">
              {/* Stylized Cursive Signature */}
              <div className="mb-[-15px] text-4xl font-cursive text-blue-900/80 select-none">
                {finalSuscriptor}
              </div>
              
              <div className="w-72 border-b-2 border-gray-900 mb-3"></div>
              
              <p className="font-bold uppercase text-sm text-center tracking-tight">{finalSuscriptor}</p>
              <p className="text-xs text-slate-800 font-black uppercase tracking-widest mb-1">{finalCargo}</p>
              
              <div className="bg-gray-100 px-4 py-2 rounded text-center mt-2 border border-gray-200">
                <p className="text-[9px] text-gray-700 uppercase leading-tight font-bold">
                  Decretado bajo la Gaceta 0001 de la Constitución del Grupo<br/>
                  Autorizado por la Lic. Karina Torres
                </p>
              </div>
            </div>
          </div>

          {/* Security Strip */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-900 via-gray-800 to-blue-900 opacity-20"></div>
          <div className="absolute bottom-4 right-8 text-[8px] text-gray-400 font-mono uppercase tracking-widest">
            Documento ID: {Math.random().toString(36).substring(2, 15).toUpperCase()}
          </div>
        </div>
      </div>
    );
  }
);

DocumentPreview.displayName = 'DocumentPreview';
