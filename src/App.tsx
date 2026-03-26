/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { FileText, Download, Send, Loader2, ShieldCheck, Printer } from 'lucide-react';
import { generateActaText } from './lib/gemini';
import { DocumentPreview } from './components/DocumentPreview';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export default function App() {
  const [motivo, setMotivo] = useState('');
  const [gaceta, setGaceta] = useState('');
  const [suscriptor, setSuscriptor] = useState('');
  const [cargo, setCargo] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [actaContent, setActaContent] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloadingPNG, setIsDownloadingPNG] = useState(false);
  const documentRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!motivo.trim()) return;
    setIsGenerating(true);
    try {
      const text = await generateActaText(motivo, gaceta, suscriptor, cargo);
      setActaContent(text || '');
    } catch (error) {
      console.error('Error generating acta:', error);
      alert('Error al generar el acta. Por favor intente de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPDF = async () => {
    if (!documentRef.current) return;
    setIsDownloading(true);
    try {
      // Small delay to ensure rendering is complete
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(documentRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: true,
        backgroundColor: '#ffffff',
        width: 816, // Fixed width to match DocumentPreview
        onclone: (clonedDoc) => {
          const element = clonedDoc.getElementById('acta-document');
          if (element) {
            element.style.boxShadow = 'none';
            element.style.margin = '0';
          }
        }
      });
      
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'letter',
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      // If content is longer than standard letter height, adjust page height
      const standardHeight = 279.4;
      if (pdfHeight > standardHeight) {
        const customPdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: [pdfWidth, pdfHeight],
        });
        customPdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        customPdf.save(`Acta_CDLT_${new Date().toISOString().split('T')[0]}.pdf`);
      } else {
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Acta_CDLT_${new Date().toISOString().split('T')[0]}.pdf`);
      }
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Error al descargar el PDF. Por favor, intente de nuevo.');
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadPNG = async () => {
    if (!documentRef.current) return;
    setIsDownloadingPNG(true);
    try {
      // Small delay to ensure rendering is complete
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const canvas = await html2canvas(documentRef.current, {
        scale: 3, // Slightly lower than 4 for better compatibility
        useCORS: true,
        allowTaint: true,
        logging: true,
        backgroundColor: '#ffffff',
        width: 816, // Fixed width to match DocumentPreview
        onclone: (clonedDoc) => {
          const element = clonedDoc.getElementById('acta-document');
          if (element) {
            element.style.boxShadow = 'none';
            element.style.margin = '0';
          }
        }
      });
      
      const imgData = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.href = imgData;
      link.download = `Acta_CDLT_${new Date().toISOString().split('T')[0]}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading PNG:', error);
      alert('Error al descargar la imagen PNG. Por favor, intente de nuevo.');
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('es-VE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar / Controls */}
      <div className="w-full lg:w-96 bg-white border-r border-slate-200 p-6 flex flex-col shadow-lg z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-900 p-2 rounded-lg">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-slate-900 leading-tight">CDLT.ORG</h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Sistema de Actas</p>
          </div>
        </div>

        <div className="space-y-6 flex-grow">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Nombre del Suscriptor
            </label>
            <input
              type="text"
              value={suscriptor}
              onChange={(e) => setSuscriptor(e.target.value)}
              placeholder="Por defecto: Alejandro Lombardin"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm mb-4"
            />

            {suscriptor.trim() !== "" && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Cargo del Suscriptor
                </label>
                <input
                  type="text"
                  value={cargo}
                  onChange={(e) => setCargo(e.target.value)}
                  placeholder="Ej: Director General, Gerente..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm mb-4"
                />
              </div>
            )}

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Número de Gaceta
            </label>
            <input
              type="text"
              value={gaceta}
              onChange={(e) => setGaceta(e.target.value)}
              placeholder="Ej: 42.123"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm mb-4"
            />
            
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Motivo o Descripción del Acta
            </label>
            <textarea
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              placeholder="Ej: Prohibición de acceso a personal no autorizado, acta de asamblea, reporte de incidente..."
              className="w-full h-48 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-sm"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !motivo.trim()}
            className="w-full bg-blue-900 hover:bg-blue-800 disabled:bg-slate-300 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
          >
            {isGenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
            {isGenerating ? 'Redactando...' : 'Generar Acta'}
          </button>

          {actaContent && (
            <div className="space-y-3">
              <button
                onClick={downloadPDF}
                disabled={isDownloading || isDownloadingPNG}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                {isDownloading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
                {isDownloading ? 'Procesando PDF...' : 'Descargar PDF'}
              </button>

              <button
                onClick={downloadPNG}
                disabled={isDownloading || isDownloadingPNG}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                {isDownloadingPNG ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <FileText className="w-5 h-5" />
                )}
                {isDownloadingPNG ? 'Procesando Imagen...' : 'Descargar PNG (Alta Calidad)'}
              </button>

              <button
                onClick={handlePrint}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                <Printer className="w-5 h-5" />
                Imprimir Documento
              </button>
            </div>
          )}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-400 text-xs">
            <FileText className="w-4 h-4" />
            <span>Alejandro Lombardin - Director</span>
          </div>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-grow overflow-auto bg-slate-200 p-4 lg:p-8 flex justify-center items-start">
        {actaContent ? (
          <div className="max-w-full">
            <div className="mb-4 flex justify-between items-center px-2">
              <span className="text-slate-500 text-sm font-medium flex items-center gap-2">
                <Printer className="w-4 h-4" /> Vista Previa del Documento
              </span>
              <button 
                onClick={handlePrint}
                className="text-xs bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-sm font-bold"
              >
                <Printer className="w-3.5 h-3.5" /> Imprimir
              </button>
            </div>
            <DocumentPreview 
              ref={documentRef} 
              content={actaContent} 
              date={today} 
              suscriptor={suscriptor} 
              cargo={cargo}
              gaceta={gaceta}
            />
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 max-w-md text-center space-y-4 mt-20">
            <div className="bg-white p-8 rounded-full shadow-inner">
              <FileText className="w-16 h-16 opacity-20" />
            </div>
            <h2 className="text-xl font-bold text-slate-500">Sin documento generado</h2>
            <p className="text-sm">Escribe el motivo del acta en el panel lateral y presiona "Generar Acta" para comenzar la redacción profesional.</p>
          </div>
        )}
      </div>
    </div>
  );
}

