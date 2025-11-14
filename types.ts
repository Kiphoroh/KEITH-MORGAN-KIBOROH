
export interface StudentData {
  collegeLogo: string;
  studentPhoto: string;
  principalSignature: string;
  collegeName: string;
  name: string;
  class: string;
  rollNumber: string;
  dob: string;
  year: string;
  address: string;
  mobile: string;
}

export interface Message {
  text: string;
  type: 'info' | 'success' | 'error';
}

declare global {
  interface Window {
    html2canvas: any;
    jspdf: any;
  }
}
