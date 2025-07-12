import React from 'react';
import { X } from 'lucide-react';

const changelogData = [
    {
        version: '1.0.0',
        date: '2025-07-12',
        author: '〆༯𝙎คAEED✘🫀',
        changes: [
            'Initial release of the redesigned "TSun Studio" page.',
            'Implemented a modern, glassmorphism-inspired UI with Tailwind CSS.',
            'Added a dynamic zigzag name animation.',
            'Integrated a changelog modal.',
            'Included footer with social and platform links.',
        ],
    },
    // Add more changelog entries here in the future
];


const ChangelogModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-6 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X />
        </button>
        <h2 className="text-2xl font-bold mb-4">Changelog</h2>
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
          {changelogData.map((entry, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold text-purple-400">Version {entry.version}</h3>
              <p className="text-sm text-gray-400 mb-2">{entry.date} - by {entry.author}</p>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                {entry.changes.map((change, i) => (
                  <li key={i}>{change}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChangelogModal;
