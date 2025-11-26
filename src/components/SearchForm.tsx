import React, { useState } from 'react';
import { findHotObituaries, findAnniversaries } from '../lib/api';
import type { SearchCandidate } from '../lib/api';

interface SearchFormProps {
    onSelectPerson: (person: SearchCandidate) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSelectPerson }) => {
    const [searchType, setSearchType] = useState<'hot' | 'anniversary'>('hot');
    const [lang, setLang] = useState('vi');
    const [days, setDays] = useState(1);
    const [date, setDate] = useState('');
    const [results, setResults] = useState<SearchCandidate[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async () => {
        setLoading(true);
        setError('');
        try {
            let response;
            if (searchType === 'hot') {
                response = await findHotObituaries(lang, days);
            } else {
                response = await findAnniversaries(lang, date);
            }
            setResults(response.candidates || []);
        } catch (err: any) {
            setError(err.message || 'Có lỗi xảy ra khi tìm kiếm');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card p-8 mb-8">
            <h2 className="section-title">🔍 Tìm kiếm người</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Loại tìm kiếm
                    </label>
                    <select
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value as 'hot' | 'anniversary')}
                        className="input-field"
                    >
                        <option value="hot">Người vừa qua đời</option>
                        <option value="anniversary">Ngày kỷ niệm</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Ngôn ngữ
                    </label>
                    <select
                        value={lang}
                        onChange={(e) => setLang(e.target.value)}
                        className="input-field"
                    >
                        <option value="vi">Tiếng Việt</option>
                        <option value="en">English</option>
                    </select>
                </div>

                {searchType === 'hot' ? (
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Số ngày gần nhất
                        </label>
                        <input
                            type="number"
                            value={days}
                            onChange={(e) => setDays(parseInt(e.target.value))}
                            min="1"
                            className="input-field"
                            placeholder="Ví dụ: 1 (24h qua)"
                        />
                    </div>
                ) : (
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Ngày (tùy chọn)
                        </label>
                        <input
                            type="text"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="input-field"
                            placeholder={lang === 'vi' ? 'dd/mm' : 'mm/dd'}
                        />
                    </div>
                )}
            </div>

            <button
                onClick={handleSearch}
                disabled={loading}
                className="btn-primary w-full md:w-auto"
            >
                {loading ? (
                    <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Đang tìm kiếm...
                    </span>
                ) : (
                    '🔍 Tìm kiếm'
                )}
            </button>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                    <p className="font-semibold">Lỗi:</p>
                    <p>{error}</p>
                </div>
            )}

            {results.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Kết quả tìm kiếm ({results.length})
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                        {results.map((person, index) => (
                            <div
                                key={index}
                                className="card p-6 hover:scale-[1.02] transition-transform cursor-pointer"
                                onClick={() => onSelectPerson(person)}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-bold text-slate-800 mb-2">
                                            {person.name}
                                        </h4>
                                        <p className="text-sm text-slate-600 mb-2">
                                            <span className="font-semibold">Thông tin:</span> {person.short_info}
                                        </p>
                                        <p className="text-sm text-slate-500 mb-3">
                                            {person.reason}
                                        </p>
                                        {person.link && (
                                            <a
                                                href={person.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-blue-600 hover:text-blue-800 text-sm underline"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Xem nguồn →
                                            </a>
                                        )}
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onSelectPerson(person);
                                        }}
                                        className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold"
                                    >
                                        Chọn
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchForm;
