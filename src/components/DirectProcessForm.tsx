import React, { useState } from 'react';
import { processPersonInfo } from '../lib/api';

interface DirectProcessFormProps {
    onProcessComplete: (data: any) => void;
}

const DirectProcessForm: React.FC<DirectProcessFormProps> = ({ onProcessComplete }) => {
    const [name, setName] = useState('');
    const [shortInfo, setShortInfo] = useState('');
    const [lang, setLang] = useState('vi');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            setError('Vui lòng nhập tên người cần tìm');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await processPersonInfo(name, lang, shortInfo || undefined);
            onProcessComplete(response);

            // Reset form
            setName('');
            setShortInfo('');
        } catch (err: any) {
            setError(err.message || 'Có lỗi xảy ra khi xử lý thông tin');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card p-8 mb-8">
            <h2 className="section-title">✍️ Nhập thông tin trực tiếp</h2>
            <p className="text-slate-600 mb-6">
                Nhập thông tin người cần tạo memorial để gọi trực tiếp API /process
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Tên người cần tìm <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="input-field"
                            placeholder="Ví dụ: Hồ Chí Minh, Albert Einstein..."
                            required
                        />
                    </div>

                    {/* Short Info Input */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Thông tin ngắn gọn (tùy chọn)
                        </label>
                        <textarea
                            value={shortInfo}
                            onChange={(e) => setShortInfo(e.target.value)}
                            className="input-field min-h-[100px] resize-y"
                            placeholder="Ví dụ: Chủ tịch nước Việt Nam, nhà cách mạng..."
                            rows={3}
                        />
                        <p className="text-xs text-slate-500 mt-1">
                            Thông tin về nghề nghiệp, lĩnh vực hoạt động để tìm kiếm chính xác hơn
                        </p>
                    </div>

                    {/* Language Select */}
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
                </div>

                {/* Submit Button */}
                <div className="flex gap-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary flex-1 md:flex-none"
                    >
                        {loading ? (
                            <span className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang xử lý...
                            </span>
                        ) : (
                            '🚀 Tạo Memorial'
                        )}
                    </button>

                    {name && (
                        <button
                            type="button"
                            onClick={() => {
                                setName('');
                                setShortInfo('');
                                setError('');
                            }}
                            className="btn-secondary"
                        >
                            🔄 Xóa form
                        </button>
                    )}
                </div>

                {/* Error Message */}
                {error && (
                    <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded">
                        <p className="font-semibold">Lỗi:</p>
                        <p>{error}</p>
                    </div>
                )}

                {/* Info Box */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                    <div className="flex items-start">
                        <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <div className="text-sm text-blue-700">
                            <p className="font-semibold mb-1">Thông tin API:</p>
                            <ul className="list-disc list-inside space-y-1 text-xs">
                                <li>Endpoint: <code className="bg-blue-100 px-1 rounded">/process</code></li>
                                <li>Method: POST</li>
                                <li>API Key: Tự động thêm vào header</li>
                                <li>Dữ liệu sẽ được lưu vào Supabase sau khi xử lý</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default DirectProcessForm;
