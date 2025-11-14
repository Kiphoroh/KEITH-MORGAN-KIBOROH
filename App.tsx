
import React, { useState, useRef, useCallback, useEffect } from 'react';
import type { StudentData, Message } from './types';
import EditorPanel from './components/EditorPanel';
import IdCardPreview from './components/IdCardPreview';
import MessageModal from './components/MessageModal';

const App: React.FC = () => {
  const [studentData, setStudentData] = useState<StudentData>({
    collegeLogo: 'https://placehold.co/50x50/E0E7FF/4F46E5?text=Logo',
    studentPhoto: 'https://placehold.co/80x80/E0E7FF/4F46E5?text=Photo',
    principalSignature: 'https://placehold.co/100x40/E0E7FF/4F46E5?text=Signature',
    collegeName: 'N. C. College (Karimganj, Assam)',
    name: 'Anil Kumar',
    class: '12',
    rollNumber: '55',
    dob: '2000-05-09',
    year: '2025',
    address: 'N. C. College (Karimganj, Assam)',
    mobile: '9162830269',
  });

  const [message, setMessage] = useState<Message | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const showMessage = (text: string, type: Message['type']) => {
    setMessage({ text, type });
  };

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setStudentData(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>, field: keyof StudentData) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setStudentData(prev => ({ ...prev, [field]: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    showMessage("Generating your card...", "info");

    try {
      const scaleFactor = 4;
      const canvas = await window.html2canvas(card, {
          scale: scaleFactor,
          useCORS: true,
          logging: false,
          width: card.offsetWidth,
          height: card.offsetHeight,
          scrollX: -window.scrollX,
          scrollY: -window.scrollY,
          windowWidth: document.documentElement.offsetWidth,
          windowHeight: document.documentElement.offsetHeight
      });

      const studentName = studentData.name.replace(/ /g, '_') || 'student';

      // PNG Download
      const pngUrl = canvas.toDataURL('image/png');
      const pngLink = document.createElement('a');
      pngLink.href = pngUrl;
      pngLink.download = `${studentName}_id_card.png`;
      document.body.appendChild(pngLink);
      pngLink.click();
      document.body.removeChild(pngLink);

      // PDF Download
      const { jsPDF } = window.jspdf;
      const pdfWidth = 53.34; // 2.1 inches in mm
      const pdfHeight = 86.36; // 3.4 inches in mm
      const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: [pdfWidth, pdfHeight]
      });

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${studentName}_id_card.pdf`);

      setTimeout(() => {
        showMessage("Card downloaded as PNG and PDF!", "success");
      }, 500);

    } catch (error) {
      console.error("Error generating card:", error);
      showMessage("Failed to generate card. Check console for errors.", "error");
    }
  };

  return (
    <div className="font-sans bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="flex flex-col lg:flex-row bg-white rounded-lg shadow-xl overflow-hidden w-full max-w-6xl">
        <EditorPanel 
          data={studentData}
          onInputChange={handleInputChange}
          onImageUpload={handleImageUpload}
        />
        <div className="w-full lg:w-1/2 p-6 md:p-8 flex flex-col items-center justify-center bg-gray-50 relative">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Live ID Card Preview</h2>
          <IdCardPreview ref={cardRef} data={studentData} />
          <button onClick={handleDownload} className="modern-button mt-8">
            Download Card
          </button>
        </div>
      </div>
      {message && <MessageModal message={message.text} type={message.type} />}
    </div>
  );
};

export default App;
