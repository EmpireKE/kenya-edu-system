import React, { useRef } from 'react';
import { FileText, Download, Printer, Share2 } from 'lucide-react';
import { CBC_LABELS, CBC_COLORS, cn } from '../lib/utils';
import { toast } from 'sonner';

const mockReportData = {
  schoolName: 'ST. PETERS ACADEMY',
  motto: 'Knowledge is Power',
  studentName: 'James Kimani',
  admNo: '2023/001',
  grade: 'Grade 4',
  term: 'Term 1',
  year: 2024,
  assessments: [
    { area: 'Mathematics', score: 'EE', remarks: 'Shows exceptional ability in handling numeric operations.' },
    { area: 'English Language', score: 'ME', remarks: 'Consistently meets communication requirements.' },
    { area: 'Kiswahili Language', score: 'ME', remarks: 'Lugha imekomaa kwa kiwango kizuri.' },
    { area: 'Science & Technology', score: 'AE', remarks: 'Working on experimental procedures.' },
    { area: 'Creative Arts', score: 'EE', remarks: 'Outstanding artistic talent.' },
    { area: 'Social Studies', score: 'ME', remarks: 'Good understanding of environment.' },
  ],
  attendance: { total: 65, present: 62 },
  classTeacherRemark: 'James is a disciplined student with great potential in STEM subjects.',
  headTeacherRemark: 'Excellent performance. Keep it up.',
};

export function Reports() {
  const reportRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CBC Report Forms</h1>
          <p className="text-gray-500">Generate and print competency-based curriculum reports.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button 
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"
          >
            <Printer className="w-4 h-4" /> Print Report
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div ref={reportRef} className="bg-white p-12 shadow-xl border border-gray-100 rounded-sm print:shadow-none print:border-none">
          {/* Header */}
          <div className="text-center border-b-2 border-blue-600 pb-6 mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight uppercase">{mockReportData.schoolName}</h1>
            <p className="text-sm text-gray-500 font-medium italic mb-2">"{mockReportData.motto}"</p>
            <div className="bg-blue-50 py-2 px-6 rounded-full inline-block border border-blue-100">
              <span className="text-blue-700 font-bold">CBC ASSESSMENT REPORT FORM</span>
            </div>
          </div>

          {/* Student Info */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-12 mb-8 bg-gray-50 p-6 rounded-2xl">
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <span className="text-sm text-gray-500">Student Name:</span>
              <span className="text-sm font-bold text-gray-900 uppercase">{mockReportData.studentName}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <span className="text-sm text-gray-500">Adm No:</span>
              <span className="text-sm font-bold text-gray-900">{mockReportData.admNo}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <span className="text-sm text-gray-500">Grade:</span>
              <span className="text-sm font-bold text-gray-900">{mockReportData.grade}</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-1">
              <span className="text-sm text-gray-500">Term/Year:</span>
              <span className="text-sm font-bold text-gray-900">{mockReportData.term}, {mockReportData.year}</span>
            </div>
          </div>

          {/* Assessment Table */}
          <table className="w-full mb-8 border-collapse">
            <thead>
              <tr className="bg-gray-900 text-white">
                <th className="px-4 py-3 text-left text-sm font-bold border border-gray-900">LEARNING AREA</th>
                <th className="px-4 py-3 text-center text-sm font-bold border border-gray-900">LEVEL</th>
                <th className="px-4 py-3 text-left text-sm font-bold border border-gray-900">COMPETENCY REMARKS</th>
              </tr>
            </thead>
            <tbody>
              {mockReportData.assessments.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-3 text-sm font-bold text-gray-800 border border-gray-200">{item.area}</td>
                  <td className="px-4 py-3 border border-gray-200 text-center">
                    <span className={cn(
                      "px-2 py-1 text-[10px] font-black rounded border",
                      CBC_COLORS[item.score]
                    )}>
                      {item.score}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600 border border-gray-200">{item.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Keys */}
          <div className="grid grid-cols-4 gap-2 mb-8 p-3 bg-gray-50 rounded-lg border border-gray-200">
            {Object.entries(CBC_LABELS).map(([key, val]) => (
              <div key={key} className="text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase">{key}</p>
                <p className="text-[10px] text-gray-600 leading-tight">{val}</p>
              </div>
            ))}
          </div>

          {/* Final Remarks */}
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-4">
              <p className="text-xs font-bold text-blue-600 uppercase mb-1">Class Teacher's Remarks</p>
              <p className="text-sm text-gray-700 italic">"{mockReportData.classTeacherRemark}"</p>
            </div>
            <div className="border-l-4 border-emerald-600 pl-4">
              <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Head Teacher's Remarks</p>
              <p className="text-sm text-gray-700 italic">"{mockReportData.headTeacherRemark}"</p>
            </div>
          </div>

          {/* Signatures */}
          <div className="mt-12 pt-8 grid grid-cols-2 gap-12">
            <div className="text-center space-y-2">
              <div className="border-b border-gray-300 pb-2">
                <span className="text-sm font-medium text-gray-400">Signature</span>
              </div>
              <p className="text-xs font-bold text-gray-900 uppercase">Class Teacher</p>
            </div>
            <div className="text-center space-y-2">
              <div className="border-b border-gray-300 pb-2">
                <img src="https://api.dicebear.com/7.x/initials/svg?seed=SchoolStamp" className="h-12 mx-auto opacity-20" alt="stamp" />
              </div>
              <p className="text-xs font-bold text-gray-900 uppercase">Head Teacher & Stamp</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}