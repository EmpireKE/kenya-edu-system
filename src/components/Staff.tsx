import React from 'react';
import { UserPlus, Search, Shield, BadgeCheck, Phone, Mail } from 'lucide-react';

const mockStaff = [
  { id: '1', name: 'Mrs. Jane Muthoni', role: 'Head Teacher', tsc: 'TSC/123456', email: 'jane.m@school.ke', phone: '0711000001' },
  { id: '2', name: 'Mr. David Omondi', role: 'Class Teacher - G4', tsc: 'TSC/789012', email: 'david.o@school.ke', phone: '0711000002' },
  { id: '3', name: 'Ms. Sarah Wanjiku', role: 'Science Specialist', tsc: 'TSC/456789', email: 'sarah.w@school.ke', phone: '0711000003' },
];

export function Staff() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-500">Overview of teaching and non-teaching staff members.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-blue-700">
          <UserPlus className="w-4 h-4" /> Add Staff Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStaff.map((person) => (
          <div key={person.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                <Shield className="w-6 h-6" />
              </div>
              <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full border border-emerald-100 uppercase tracking-wider">
                Active
              </span>
            </div>
            <h3 className="font-bold text-gray-900">{person.name}</h3>
            <p className="text-sm text-blue-600 font-medium mb-4">{person.role}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <BadgeCheck className="w-4 h-4" />
                <span>TSC No: {person.tsc}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Mail className="w-4 h-4" />
                <span>{person.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Phone className="w-4 h-4" />
                <span>{person.phone}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-50">Profile</button>
              <button className="flex-1 px-4 py-2 bg-gray-900 text-white rounded-lg text-xs font-bold hover:bg-gray-800">Message</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}