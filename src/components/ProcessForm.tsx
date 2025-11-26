import React, { useState } from 'react';
import { processPersonInfo } from '../lib/api';
import type { SearchCandidate } from '../lib/api';

interface ProcessFormProps {
    selectedPerson: SearchCandidate | null;
    onProcessComplete: (data: any) => void;
}

const ProcessForm: React.FC<ProcessFormProps> = ({ selectedPerson, onProcessComplete }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [lang, setLang] = useState('vi');

    const handleProcess = async () => {
        if (!selectedPerson) return;

        setLoading(true);
        setError('');
        try {
            const response = await processPersonInfo(
                selectedPerson.name,
                lang,
                selectedPerson.short_info
            );
            onProcessComplete(response);
        } catch (err: any) {
            setError(err.message || 'Có lỗi xảy ra khi xử lý thông tin');
        } finally {
            setLoading(false);
        }
    };

    if (!selectedPerson) {
        return (
            <div className="card p-8 text-center">
                <div className="text-slate-400 mb-4">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <p className="text-lg text-slate-600">
                    Vui lòng chọn một người từ kết quả tìm kiếm để xử lý thông tin chi tiết
                </p>
            </div>
        );
    }

    return (
        <div className="card p-8">
            <h2 className="section-title">⚙️ Xử lý thông tin chi tiết</h2>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6 border border-blue-100">
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                    Người được chọn: {selectedPerson.name}
                </h3>
                <p className="text-sm text-slate-600">
                    <span className="font-semibold">Thông tin:</span> {selectedPerson.short_info}
                </p>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Ngôn ngữ xử lý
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

            <button
                onClick={handleProcess}
                disabled={loading}
                className="btn-primary w-full"
            >
                {loading ? (
                    <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Đang xử lý thông tin...
                    </span>
                ) : (
                    '⚙️ Xử lý và tạo Memorial'
                )}
            </button>

            {error && (
                <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                    <p className="font-semibold">Lỗi:</p>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default ProcessForm;
