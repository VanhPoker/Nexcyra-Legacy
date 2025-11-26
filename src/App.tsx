import { useState } from 'react';
import SearchForm from './components/SearchForm';
import ProcessForm from './components/ProcessForm';
import DirectProcessForm from './components/DirectProcessForm';
import MemorialList from './components/MemorialList';
import type { SearchCandidate } from './lib/api';

function App() {
  const [selectedPerson, setSelectedPerson] = useState<SearchCandidate | null>(null);
  const [activeTab, setActiveTab] = useState<'search' | 'direct' | 'memorials'>('direct');
  const [processResult, setProcessResult] = useState<any>(null);

  const handleSelectPerson = (person: SearchCandidate) => {
    setSelectedPerson(person);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProcessComplete = (data: any) => {
    setProcessResult(data);
    // Show success message
    alert('✅ Memorial đã được tạo thành công! Chuyển sang tab "Quản lý Memorial" để xem.');
    setActiveTab('memorials');
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src="/logo.png" alt="Memorial Logo" className="w-16 h-16 object-contain" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Memorial Management System
            </h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hệ thống quản lý và tạo memorial cho những người đã khuất, lưu giữ kỷ niệm và di sản
          </p>
        </header>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border-2 border-slate-200 bg-white p-1 shadow-md flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('direct')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'direct'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'text-slate-600 hover:text-blue-600'
                }`}
            >
              ✍️ Nhập trực tiếp
            </button>
            <button
              onClick={() => setActiveTab('search')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'search'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'text-slate-600 hover:text-blue-600'
                }`}
            >
              🔍 Tìm kiếm
            </button>
            <button
              onClick={() => setActiveTab('memorials')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${activeTab === 'memorials'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'text-slate-600 hover:text-blue-600'
                }`}
            >
              📚 Quản lý Memorial
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'direct' ? (
          <div className="space-y-8">
            {/* Direct Process Form */}
            <DirectProcessForm onProcessComplete={handleProcessComplete} />

            {/* Process Result Display */}
            {processResult && (
              <div className="card p-8">
                <h2 className="section-title">✅ Kết quả xử lý</h2>
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                  <p className="text-green-800 font-semibold mb-2">
                    Memorial đã được tạo thành công!
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Memorials</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {processResult.supabase_output?.memorials?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Bio Sections</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {processResult.supabase_output?.bio_sections?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Media Items</p>
                      <p className="text-2xl font-bold text-green-600">
                        {processResult.supabase_output?.media_items?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Stories</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {processResult.supabase_output?.stories?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Tributes</p>
                      <p className="text-2xl font-bold text-pink-600">
                        {processResult.supabase_output?.memorial_tributes?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Profiles</p>
                      <p className="text-2xl font-bold text-indigo-600">
                        {processResult.supabase_output?.profiles?.length || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'search' ? (
          <div className="space-y-8">
            {/* Search Section */}
            <SearchForm onSelectPerson={handleSelectPerson} />

            {/* Process Section */}
            <ProcessForm
              selectedPerson={selectedPerson}
              onProcessComplete={handleProcessComplete}
            />

            {/* Process Result Display */}
            {processResult && (
              <div className="card p-8">
                <h2 className="section-title">✅ Kết quả xử lý</h2>
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                  <p className="text-green-800 font-semibold mb-2">
                    Memorial đã được tạo thành công!
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Memorials</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {processResult.supabase_output?.memorials?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Bio Sections</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {processResult.supabase_output?.bio_sections?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Media Items</p>
                      <p className="text-2xl font-bold text-green-600">
                        {processResult.supabase_output?.media_items?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Stories</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {processResult.supabase_output?.stories?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Tributes</p>
                      <p className="text-2xl font-bold text-pink-600">
                        {processResult.supabase_output?.memorial_tributes?.length || 0}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded-lg">
                      <p className="text-sm text-slate-600">Profiles</p>
                      <p className="text-2xl font-bold text-indigo-600">
                        {processResult.supabase_output?.profiles?.length || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <MemorialList />
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>© 2025 Memorial Management System - Lưu giữ kỷ niệm, tôn vinh di sản</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
