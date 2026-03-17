import { useState } from 'react';
import { FiUpload, FiDownload, FiFolder, FiBook } from 'react-icons/fi';

const Resources = () => {
  const [files, setFiles] = useState([
    {
      id: 1,
      name: 'Data Structures Notes.pdf',
      subject: 'Computer Science',
      size: '2.4 MB',
      uploaded: '2024-11-20',
      downloads: 45
    },
    {
      id: 2,
      name: 'Calculus Formulas.pdf',
      subject: 'Mathematics',
      size: '1.2 MB',
      uploaded: '2024-11-18',
      downloads: 23
    },
    {
      id: 3,
      name: 'Machine Learning Slides.pptx',
      subject: 'AI/ML',
      size: '8.5 MB',
      uploaded: '2024-12-01',
      downloads: 67
    },
    {
      id: 4,
      name: 'Physics Lab Manual.pdf',
      subject: 'Physics',
      size: '3.1 MB',
      uploaded: '2024-11-25',
      downloads: 12
    }
  ]);

  const subjects = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'AI/ML', 'Electronics'];

  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFiles = files.filter(file => {
    const matchesSubject = selectedSubject === 'All' || file.subject === selectedSubject;
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newFile = {
        id: Date.now(),
        name: file.name,
        subject: 'Computer Science', // Default
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        uploaded: new Date().toISOString().split('T')[0],
        downloads: 0
      };
      setFiles(prev => [newFile, ...prev]);
      e.target.value = '';
    }
  };

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 mb-4">
              Study Resources
            </h1>
            <p className="text-xl text-gray-600">
              Access notes, textbooks, and study materials uploaded by students and faculty.
            </p>
          </div>
          
          <label className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:from-emerald-600 hover:to-green-700 transform hover:-translate-y-1 transition-all cursor-pointer flex items-center gap-3">
            <FiUpload />
            Upload File
            <input type="file" onChange={handleUpload} className="hidden" accept=".pdf,.pptx,.docx" />
          </label>
        </div>

        {/* Filters */}
        <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/50 mb-12">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <FiFolder size={20} className="text-emerald-600" />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="flex-1 p-4 bg-transparent border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all appearance-none"
              >
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 max-w-md p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Files Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFiles.length > 0 ? (
            filteredFiles.map((file) => (
              <div key={file.id} className="group bg-white/80 backdrop-blur-md rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-8 border border-white/50 animate-fade-in">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <FiBook size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-gray-800 line-clamp-1 group-hover:text-emerald-600">
                        {file.name}
                      </h3>
                      <p className="text-sm text-gray-500">{file.subject}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl font-bold text-emerald-600">{file.downloads}</p>
                    <p className="text-xs text-gray-500">downloads</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FiDownload size={14} />
                    {file.size}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    📅 {file.uploaded}
                  </div>
                </div>
                
                <button className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 px-6 rounded-2xl font-semibold hover:from-emerald-600 hover:to-green-700 transform hover:scale-[1.02] transition-all shadow-lg hover:shadow-xl group-hover:translate-x-1">
                  Download
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-24">
              <FiFolder size={64} className="mx-auto mb-8 text-gray-300" />
              <h3 className="text-2xl font-bold text-gray-800 mb-4">No resources found</h3>
              <p className="text-gray-600 mb-8">Upload the first study material or adjust your search.</p>
              <label className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl cursor-pointer">
                <FiUpload className="inline mr-2" />
                Upload File
                <input type="file" onChange={handleUpload} className="hidden" accept=".pdf,.pptx,.docx" />
              </label>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Resources;

