
import React, { forwardRef } from 'react';
import type { StudentData } from '../types';

interface IdCardPreviewProps {
  data: StudentData;
}

const IdCardPreview = forwardRef<HTMLDivElement, IdCardPreviewProps>(({ data }, ref) => {
  const defaultImageOnError = (e: React.SyntheticEvent<HTMLImageElement, Event>, placeholder: string) => {
    e.currentTarget.onerror = null; // prevents looping
    e.currentTarget.src = `https://placehold.co/${placeholder}`;
  };

  return (
    <div ref={ref} id="idCardPreview" className="id-card-container bg-white rounded-lg shadow-lg text-black">
      {/* Top Section: Logo and College Name */}
      <div className="flex items-center w-full mb-1">
        <img
          src={data.collegeLogo}
          alt="College Logo"
          className="h-12 w-12 rounded-full object-cover mr-3 border-2 border-gray-200 flex-shrink-0"
          onError={(e) => defaultImageOnError(e, '50x50/E0E7FF/4F46E5?text=Logo')}
        />
        <h1 className="text-sm font-extrabold text-center flex-grow leading-tight">{data.collegeName}</h1>
      </div>

      {/* Tricolor Divider Line */}
      <div className="flex w-full h-[2px] my-1">
        <div className="flex-1 h-full bg-[#FF9933]"></div>
        <div className="flex-1 h-full bg-white border-y border-gray-200"></div>
        <div className="flex-1 h-full bg-[#138808]"></div>
      </div>

      {/* Main Content Area: Photo on Left, Details on Right */}
      <div className="flex w-full flex-grow items-start pt-1 pb-4"> {/* pb-4 to make space for bottom bar */}
        
        {/* Left Column: Student Photo */}
        <div className="flex flex-col items-center flex-shrink-0 w-[1.1in] px-2">
          <div className="w-[1in] h-[1.2in] bg-blue-100 rounded-md flex items-center justify-center overflow-hidden border border-gray-400">
            <img
              src={data.studentPhoto}
              alt="Student Photo"
              className="w-full h-full object-cover"
              onError={(e) => defaultImageOnError(e, '100x120/E0E7FF/4F46E5?text=Photo')}
            />
          </div>
        </div>
        
        {/* Right Column: Details & Signature */}
        <div className="flex flex-col flex-grow h-full pl-1 pr-2">
          {/* Student Details */}
          <div className="text-[0.6rem] space-y-0.5">
            <p><span className="font-semibold w-14 inline-block">Name</span>: {data.name}</p>
            <p><span className="font-semibold w-14 inline-block">Class</span>: {data.class}</p>
            <p><span className="font-semibold w-14 inline-block">Roll No.</span>: {data.rollNumber}</p>
            <p><span className="font-semibold w-14 inline-block">D.O.B</span>: {data.dob}</p>
            <p><span className="font-semibold w-14 inline-block">Year</span>: {data.year}</p>
            <p><span className="font-semibold w-14 inline-block">Mobile</span>: {data.mobile}</p>
          </div>

          {/* Signature */}
          <div className="text-center mt-auto self-end w-full">
            <img
              src={data.principalSignature}
              alt="Principal Signature"
              className="h-[0.35in] w-auto max-w-[1.2in] object-contain inline-block"
              onError={(e) => defaultImageOnError(e, '100x40/E0E7FF/4F46E5?text=Signature')}
            />
            <p className="text-[0.5rem] font-bold border-t border-gray-600 mt-1">Principal Signature</p>
          </div>
        </div>
      </div>

      {/* Bottom Navy-Blue Strip */}
      <div className="absolute bottom-0 left-0 w-full bg-blue-900 text-white text-[0.5rem] py-1 px-2 font-medium flex justify-center items-center text-center">
        <span>{data.address}</span>
      </div>
    </div>
  );
});

export default IdCardPreview;
