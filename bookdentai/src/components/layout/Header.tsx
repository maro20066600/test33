import { useState } from 'react';
import { Bell, Plus, Search, CheckCircle2, MessageSquare, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Header() {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const currentDate = new Date().toLocaleDateString('ar-EG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const notifications = [
        { id: 1, title: 'موعد جديد', desc: 'قام المريض خالد عمر بحجز موعد جديد', time: 'منذ 5 دقائق', icon: CalendarIcon, color: 'text-primary bg-primary/10' },
        { id: 2, title: 'رسالة جديدة', desc: 'لديك رسالة جديدة من سارة عبر واتساب', time: 'منذ 15 دقيقة', icon: MessageSquare, color: 'text-blue-500 bg-blue-50' },
        { id: 3, title: 'تأكيد حجز', desc: 'تم تأكيد موعد المريض أحمد زكي', time: 'منذ ساعة', icon: CheckCircle2, color: 'text-success bg-success/10' },
    ];

    return (
        <header className="h-24 bg-background flex items-center justify-between px-8 border-b border-border/50 sticky top-0 z-40">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-800">
                    مرحباً د. أحمد 👋
                </h1>
                <p className="text-muted-foreground text-sm font-medium">نظرة عامة على أداء العيادة اليوم • {currentDate}</p>
            </div>

            <div className="flex items-center gap-4 relative">
                <div className="relative group hidden md:block">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="البحث عن مريض..."
                        className="h-10 w-64 rounded-full border border-border bg-white pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                    />
                </div>

                {/* Notifications Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className="relative w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-slate-600 hover:text-primary hover:bg-primary/5 transition-colors shadow-sm focus:ring-2 focus:ring-primary/20 focus:outline-none"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-danger rounded-full border-2 border-white"></span>
                    </button>

                    {isNotificationsOpen && (
                        <div className="absolute left-0 top-14 w-80 bg-white/90 backdrop-blur-2xl border border-slate-100 shadow-2xl rounded-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="font-bold text-slate-800">الإشعارات</h3>
                                <button className="text-xs font-semibold text-primary hover:underline">تحديد كـ مقروءة</button>
                            </div>
                            <div className="max-h-[350px] overflow-y-auto">
                                {notifications.map(note => (
                                    <div key={note.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-4 items-start">
                                        <div className={cn("w-10 h-10 rounded-full flex shrink-0 items-center justify-center", note.color)}>
                                            <note.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm text-slate-800">{note.title}</h4>
                                            <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-2">{note.desc}</p>
                                            <span className="text-[10px] font-bold text-slate-400 mt-2 block">{note.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                                <button className="text-sm font-bold text-slate-600 hover:text-primary transition-colors">عرض كل الإشعارات</button>
                            </div>
                        </div>
                    )}
                </div>

                <button className="h-10 px-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/95 flex items-center gap-2 font-bold text-sm shadow-lg shadow-primary/20 transition-all hover:shadow-primary/30 active:scale-95">
                    <Plus className="w-4 h-4" />
                    <span>إضافة موعد</span>
                </button>
            </div>
        </header>
    );
}
