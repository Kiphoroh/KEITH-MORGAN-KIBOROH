
import React from 'react';
import type { StudentData } from '../types';

interface EditorPanelProps {
  data: StudentData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>, field: keyof StudentData) => void;
}

const InputField: React.FC<{ label: string; id: keyof StudentData; value: string; placeholder: string; type?: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, id, value, placeholder, type = 'text', onChange }) => (
  <div className="space-y-2">
    <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}:</label>
    <input
      type={type}
      id={id}
      name={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    />
  </div>
);

const FileUpload: React.FC<{ label: string; id: keyof StudentData; onChange: (e: React.ChangeEvent<HTMLInputElement>, field: keyof StudentData) => void; }> = ({ label, id, onChange }) => (
  <div className="space-y-2">
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <label htmlFor={id} className="modern-button">Choose File</label>
    <input 
      type="file" 
      id={id} 
      name={id}
      accept="image/*" 
      className="hidden" 
      onChange={(e) => onChange(e, id)}
    />
  </div>
);

const EditorPanel: React.FC<EditorPanelProps> = ({ data, onInputChange, onImageUpload }) => {
  return (
    <div className="w-full lg:w-1/2 p-6 md:p-8 space-y-6 border-r border-gray-200 overflow-y-auto" style={{ maxHeight: '90vh' }}>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">ID Card Editor</h2>

      <FileUpload label="Upload College Logo" id="collegeLogo" onChange={onImageUpload} />
      <FileUpload label="Upload Student Photo" id="studentPhoto" onChange={onImageUpload} />
      <FileUpload label="Upload Principal Signature" id="principalSignature" onChange={onImageUpload} />
      
      <div className="space-y-4">
        <InputField label="College Name" id="collegeName" value={data.collegeName} placeholder="N. C. College (Karimganj, Assam)" onChange={onInputChange} />
        <InputField label="Name" id="name" value={data.name} placeholder="Anil Kumar" onChange={onInputChange} />
        <InputField label="Class" id="class" value={data.class} placeholder="12" onChange={onInputChange} />
        <InputField label="Roll Number" id="rollNumber" value={data.rollNumber} placeholder="55" onChange={onInputChange} />
        <InputField label="Date of Birth" id="dob" value={data.dob} placeholder="" type="date" onChange={onInputChange} />
        <InputField label="Year" id="year" value={data.year} placeholder="2025" onChange={onInputChange} />
        <InputField label="Address (for bottom bar)" id="address" value={data.address} placeholder="N. C. College (Karimganj, Assam)" onChange={onInputChange} />
        <InputField label="Mobile Number" id="mobile" value={data.mobile} placeholder="9162830269" type="tel" onChange={onInputChange} />
      </div>
    </div>
  );
};

export default EditorPanel;