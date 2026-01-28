import React, { useState } from 'react';

interface SlotModalProps {
  slots: { date: string; times: string[] }[];
  onSelect: (date: string, time: string) => void;
  onClose: () => void;
}

const SlotModal: React.FC<SlotModalProps> = ({ slots, onSelect, onClose }) => {
  const [selectedDate, setSelectedDate] = useState<string>(slots[0]?.date || '');
  const times = slots.find(s => s.date === selectedDate)?.times || [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8">
      <div className="bg-gray-900 rounded-2xl max-w-md w-full shadow-2xl border border-gray-800 p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Select Date & Time</h2>
        <div className="mb-6">
          <label className="block text-gray-300 mb-2">Date</label>
          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 mb-4"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
          >
            {slots.map((slot, idx) => (
              <option key={idx} value={slot.date}>{slot.date}</option>
            ))}
          </select>
        </div>
        <div className="space-y-4 mb-6">
          {times.map((time, idx) => (
            <button
              key={idx}
              onClick={() => onSelect(selectedDate, time)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
            >
              {time}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default SlotModal;
