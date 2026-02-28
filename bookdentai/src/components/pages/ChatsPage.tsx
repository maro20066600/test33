import { Search, Filter } from 'lucide-react';
import { cn } from '../../lib/utils';
import { CurrentChatsTable } from '../dashboard/CurrentChatsTable'; // We can reuse styles or build a bigger version

export function ChatsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800">إدارة المحادثات</h1>
                    <p className="text-muted-foreground mt-1 font-medium">متابعة رسائل واستفسارات المرضى من جميع المنصات</p>
                </div>

                <div className="flex gap-3">
                    <div className="relative group">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="البحث في المحادثات..."
                            className="h-10 w-full md:w-64 rounded-xl border border-border bg-white pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium shadow-sm"
                        />
                    </div>
                    <button className="h-10 px-4 rounded-xl bg-white border border-border text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold shadow-sm transition-colors">
                        <Filter className="w-4 h-4" />
                        <span>تصفية</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Chat Stats/Filters Sidebar */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl p-5">
                        <h3 className="font-bold text-slate-800 mb-4">التصنيفات</h3>
                        <div className="space-y-2">
                            {['الكل (142)', 'غير مقروءة (3)', 'استفسارات (12)', 'مواعيد مؤكدة (45)'].map((label, i) => (
                                <button
                                    key={i}
                                    className={cn(
                                        "w-full text-right px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors",
                                        i === 0 ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50"
                                    )}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Main Chats Content */}
                <div className="md:col-span-3">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl min-h-[500px]">
                        {/* Extended Version of CurrentChatsTable */}
                        <CurrentChatsTable />
                    </div>
                </div>
            </div>
        </div>
    );
}
