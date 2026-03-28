import React, { useState } from 'react';
import { BookOpen, CheckCircle2, User, ChevronRight, Save } from 'lucide-react';
import { cn, CBC_LABELS, CBC_COLORS } from '../lib/utils';
import { toast } from 'sonner';

const learningAreas = [
  'Mathematics',
  'English Language',
  'Kiswahili Language',
  'Science and Technology',
  'Social Studies',
  'Christian Religious Education',
  'Creative Arts',
  'Physical and Health Education'
];

const students = [
  { id: '1', name: 'James Kimani', grade: 'Grade 4' },
  { id: '2', name: 'Faith Wambui', grade: 'Grade 4' },
  { id: '3', name: 'Otieno Brian', grade: 'Grade 4' },
];

export function Assessments() {
  const [selectedGrade, setSelectedGrade] = useState('Grade 4');
  const [selectedArea, setSelectedArea] = useState(learningAreas[0]);
  const [assessmentData, setAssessmentData] = useState<Record<string, string>>({});

  const handleGradeChange = (studentId: string, grade: string) => {
    setAssessmentData(prev => ({ ...prev, [studentId]: grade }));
  };

  const handleSave = () => {
    toast.success(`Assessments for ${selectedArea} saved successfully!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">CBC Assessments</h1>
          <p className="text-gray-500">Input student competency levels for various learning areas.</p>
        </div>
        <button 
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700"
        >
          <Save className="w-4 h-4" /> Save All Grades
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" /> Learning Areas
            </h3>
            <div className="space-y-1">
              {learningAreas.map((area) => (
                <button
                  key={area}
                  onClick={() => setSelectedArea(area)}
                  className={cn(
                    "w-full text-left px-3 py-2 text-sm rounded-lg transition-all flex items-center justify-between group",
                    selectedArea === area 
                      ? "bg-blue-50 text-blue-700 font-medium" 
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  <span className="truncate">{area}</span>
                  {selectedArea === area && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg shadow-blue-100 relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Grading Guide</h3>
              <ul className="space-y-2 text-xs opacity-90">
                <li><span className="font-bold">EE:</span> Exceeding Expectation</li>
                <li><span className="font-bold">ME:</span> Meeting Expectation</li>
                <li><span className="font-bold">AE:</span> Approaching Expectation</li>
                <li><span className="font-bold">BE:</span> Below Expectation</li>
              </ul>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <GraduationCap className="w-32 h-32" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-500">Current Area:</span>
                <span className="text-sm font-bold text-gray-900">{selectedArea}</span>
              </div>
              <select 
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Grade 4</option>
                <option>Grade 5</option>
                <option>Grade 6</option>
              </select>
            </div>

            <div className="divide-y divide-gray-100">
              {students.map((student) => (
                <div key={student.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.grade} • Term 1, 2024</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {['EE', 'ME', 'AE', 'BE'].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => handleGradeChange(student.id, lvl)}
                          className={cn(
                            "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                            assessmentData[student.id] === lvl
                              ? CBC_COLORS[lvl]
                              : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                          )}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <textarea 
                      placeholder="Enter qualitative remarks for the student..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      rows={2}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { GraduationCap } from 'lucide-react';