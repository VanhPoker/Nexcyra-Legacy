import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const USER_ID = import.meta.env.VITE_USER_ID;

interface Memorial {
    id: string;
    slug: string;
    full_name: string;
    portrait_url: string;
    birth_date: string;
    death_date: string;
    quote: string;
    created_at: string;
    is_public: boolean;
}

const MemorialList: React.FC = () => {
    const [memorials, setMemorials] = useState<Memorial[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedMemorial, setSelectedMemorial] = useState<string | null>(null);
    const [memorialDetails, setMemorialDetails] = useState<any>(null);

    useEffect(() => {
        fetchMemorials();
    }, []);

    const fetchMemorials = async () => {
        try {
            const { data, error } = await supabase
                .from('memorials')
                .select('*')
                .eq('created_by_id', USER_ID)
                .eq('is_deleted', false)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setMemorials(data || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchMemorialDetails = async (memorialId: string) => {
        setSelectedMemorial(memorialId);
        try {
            // Fetch all related data
            const [profiles, bioSections, lifeEvents, mediaItems, stories, tributes] = await Promise.all([
                supabase.from('profiles').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
                supabase.from('bio_sections').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
                supabase.from('life_events').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
                supabase.from('media_items').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
                supabase.from('stories').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
                supabase.from('memorial_tributes').select('*').eq('memorial_id', memorialId).eq('is_deleted', false),
            ]);

            setMemorialDetails({
                profiles: profiles.data || [],
                bioSections: bioSections.data || [],
                lifeEvents: lifeEvents.data || [],
                mediaItems: mediaItems.data || [],
                stories: stories.data || [],
                tributes: tributes.data || [],
            });
        } catch (err: any) {
            console.error('Error fetching memorial details:', err);
        }
    };

    if (loading) {
        return (
            <div className="card p-8 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                <p className="mt-4 text-slate-600">Đang tải danh sách memorial...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card p-8">
                <div className="text-red-600">
                    <p className="font-semibold">Lỗi khi tải dữ liệu:</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="card p-8">
            <h2 className="section-title">📚 Danh sách Memorial</h2>

            {memorials.length === 0 ? (
                <div className="text-center py-12">
                    <svg className="w-16 h-16 mx-auto mb-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-lg text-slate-600">Chưa có memorial nào</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {memorials.map((memorial) => (
                        <div
                            key={memorial.id}
                            className="card p-6 hover:scale-[1.02] transition-transform cursor-pointer"
                            onClick={() => fetchMemorialDetails(memorial.id)}
                        >
                            <div className="flex gap-4">
                                {memorial.portrait_url && (
                                    <img
                                        src={memorial.portrait_url}
                                        alt={memorial.full_name}
                                        className="w-24 h-24 rounded-lg object-cover border-2 border-slate-200"
                                    />
                                )}
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-slate-800 mb-2">
                                        {memorial.full_name}
                                    </h3>
                                    <p className="text-sm text-slate-600 mb-2">
                                        {memorial.birth_date && memorial.death_date && (
                                            <>
                                                {new Date(memorial.birth_date).getFullYear()} - {new Date(memorial.death_date).getFullYear()}
                                            </>
                                        )}
                                    </p>
                                    {memorial.quote && (
                                        <p className="text-sm text-slate-500 line-clamp-2 mb-3">
                                            {memorial.quote}
                                        </p>
                                    )}
                                    <div className="flex gap-2 items-center">
                                        <a
                                            href={`https://www.nexcyra.com/vi/legacy/${memorial.slug}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-600 hover:text-blue-800 text-sm font-semibold underline"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            Xem trang memorial →
                                        </a>
                                        <span className={`px-2 py-1 rounded text-xs font-semibold ${memorial.is_public ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {memorial.is_public ? 'Công khai' : 'Riêng tư'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedMemorial && memorialDetails && (
                <div className="mt-8 border-t pt-8">
                    <h3 className="text-2xl font-bold text-slate-800 mb-6">Chi tiết Memorial</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                            <h4 className="font-bold text-blue-900 mb-2">📝 Bio Sections</h4>
                            <p className="text-2xl font-bold text-blue-700">{memorialDetails.bioSections.length}</p>
                        </div>

                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                            <h4 className="font-bold text-purple-900 mb-2">🎭 Life Events</h4>
                            <p className="text-2xl font-bold text-purple-700">{memorialDetails.lifeEvents.length}</p>
                        </div>

                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                            <h4 className="font-bold text-green-900 mb-2">🖼️ Media Items</h4>
                            <p className="text-2xl font-bold text-green-700">{memorialDetails.mediaItems.length}</p>
                        </div>

                        <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                            <h4 className="font-bold text-orange-900 mb-2">📖 Stories</h4>
                            <p className="text-2xl font-bold text-orange-700">{memorialDetails.stories.length}</p>
                        </div>

                        <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                            <h4 className="font-bold text-pink-900 mb-2">💐 Tributes</h4>
                            <p className="text-2xl font-bold text-pink-700">{memorialDetails.tributes.length}</p>
                        </div>

                        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                            <h4 className="font-bold text-indigo-900 mb-2">👤 Profiles</h4>
                            <p className="text-2xl font-bold text-indigo-700">{memorialDetails.profiles.length}</p>
                        </div>
                    </div>

                    {/* Media Items Preview */}
                    {memorialDetails.mediaItems.length > 0 && (
                        <div className="mt-6">
                            <h4 className="text-lg font-bold text-slate-800 mb-4">🖼️ Media Gallery</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {memorialDetails.mediaItems.slice(0, 8).map((media: any) => (
                                    <div key={media.id} className="relative group">
                                        <img
                                            src={media.url || media.thumbnail_url}
                                            alt={media.title}
                                            className="w-full h-32 object-cover rounded-lg border-2 border-slate-200 group-hover:border-blue-500 transition-colors"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center">
                                            <p className="text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity text-center px-2">
                                                {media.title}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tributes Preview */}
                    {memorialDetails.tributes.length > 0 && (
                        <div className="mt-6">
                            <h4 className="text-lg font-bold text-slate-800 mb-4">💐 Lời tri ân gần đây</h4>
                            <div className="space-y-4">
                                {memorialDetails.tributes.slice(0, 3).map((tribute: any) => (
                                    <div key={tribute.id} className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg border border-pink-200">
                                        <p className="font-semibold text-slate-800">{tribute.author_name}</p>
                                        <p className="text-sm text-slate-600 mt-2">{tribute.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default MemorialList;
