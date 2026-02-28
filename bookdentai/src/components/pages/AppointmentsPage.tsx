import { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Filter, Clock, CheckCircle2, Phone, User, Edit3, XCircle, FileText, X } from 'lucide-react';
import { TodaySchedule } from '../dashboard/TodaySchedule';

export function AppointmentsPage() {
    const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
    const [isEditBookingOpen, setIsEditBookingOpen] = useState<{ isOpen: boolean, id: number | null }>({ isOpen: false, id: null });

    const appointments = [
        { id: 1, patient: 'ياسين محمد', phone: '01012345678', procedure: 'حشو عصب وتلميع', status: 'مؤكد', duration: '45 دقيقة', time: '11:00', period: 'ص' },
        { id: 2, patient: 'سارة عبدالرحمن', phone: '01198765432', procedure: 'كشف دوري', status: 'بالانتظار', duration: '15 دقيقة', time: '11:45', period: 'ص' },
        { id: 3, patient: 'أحمد زكي', phone: '01234567890', procedure: 'خلع ضرس العقل', status: 'مؤكد', duration: '60 دقيقة', time: '01:00', period: 'م' },
        { id: 4, patient: 'هدى كريم', phone: '01598765432', procedure: 'تبييض أسنان', status: 'ملغي', duration: '30 دقيقة', time: '02:30', period: 'م' },
        { id: 5, patient: 'محمود السيد', phone: '01011122233', procedure: 'تركيب تقويم', status: 'مؤكد', duration: '90 دقيقة', time: '03:15', period: 'م' },
    ];

    const Modal = ({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) => (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
                    <h2 className="text-xl font-extrabold text-slate-800">{title}</h2>
                    <button onClick={onClose} className="p-2 -mr-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col gap-6 relative">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800">جدول المواعيد</h1>
                    <p className="text-muted-foreground mt-1 font-medium">إدارة حجوزات العيادة والأطباء</p>
                </div>

                <div className="flex gap-3">
                    <button className="h-10 px-4 rounded-xl bg-white border border-border text-slate-700 hover:bg-slate-50 flex items-center gap-2 font-semibold shadow-sm transition-colors">
                        <CalendarIcon className="w-4 h-4" />
                        <span>تحديد التاريخ</span>
                    </button>
                    <button
                        onClick={() => setIsNewBookingOpen(true)}
                        className="h-10 px-5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2 font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
                    >
                        <Plus className="w-4 h-4" />
                        <span>حجز جديد</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl p-6 h-full">
                        <div className="flex items-center justify-between mb-6 border-b border-border/50 pb-4">
                            <h2 className="text-xl font-bold text-slate-800">جميع المواعيد (اليوم)</h2>
                            <button className="text-sm font-semibold text-slate-500 hover:text-primary transition-colors flex items-center gap-1">
                                <Filter className="w-4 h-4" /> تصفية
                            </button>
                        </div>

                        <div className="space-y-4">
                            {appointments.map((item) => (
                                <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border border-slate-100 bg-white hover:shadow-md hover:border-slate-200 transition-all group gap-4">
                                    <div className="flex items-start sm:items-center gap-4">
                                        <div className={`w-14 h-14 rounded-full flex flex-col items-center justify-center shrink-0 ${item.status === 'ملغي' ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-600'}`}>
                                            <span className="text-lg font-extrabold leading-none">{item.time.split(':')[0]}</span>
                                            <span className="text-[10px] font-bold">{item.period}</span>
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-lg transition-colors ${item.status === 'ملغي' ? 'text-slate-400 line-through' : 'text-slate-800 group-hover:text-primary'}`}>{item.procedure}</h4>
                                            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-1">
                                                <span className="flex items-center gap-1 font-medium text-slate-700"><User className="w-3.5 h-3.5" /> {item.patient}</span>
                                                <span className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block"></span>
                                                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> <span dir="ltr">{item.phone}</span></span>
                                                <span className="w-1 h-1 bg-slate-300 rounded-full hidden sm:block"></span>
                                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {item.duration}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 self-end sm:self-auto">
                                        {item.status === 'مؤكد' && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-success/20 bg-success/10 text-success">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> مؤكد
                                            </span>
                                        )}
                                        {item.status === 'ملغي' && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-danger/20 bg-danger/10 text-danger">
                                                <XCircle className="w-3.5 h-3.5" /> ملغي
                                            </span>
                                        )}
                                        {item.status === 'بالانتظار' && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-orange-200 bg-orange-50 text-orange-600">
                                                <Clock className="w-3.5 h-3.5" /> بالانتظار
                                            </span>
                                        )}
                                        <button
                                            onClick={() => setIsEditBookingOpen({ isOpen: true, id: item.id })}
                                            className="ml-2 p-2 rounded-lg bg-slate-50 text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors focus:outline-none"
                                        >
                                            <Edit3 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1 border-r md:border-r-0 md:pr-0 lg:border-r border-border/50 lg:pr-8">
                    <TodaySchedule />
                </div>
            </div>

            {/* New Booking Modal */}
            {isNewBookingOpen && (
                <Modal title="حجز موعد جديد" onClose={() => setIsNewBookingOpen(false)}>
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsNewBookingOpen(false); }}>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">اسم المريض</label>
                            <div className="relative">
                                <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input type="text" placeholder="أدخل اسم المريض بالكامل" className="w-full h-11 pr-10 pl-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium" required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">رقم الهاتف</label>
                            <div className="relative">
                                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input type="tel" placeholder="01012345678" dir="ltr" className="w-full h-11 pr-10 pl-4 text-right rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium" required />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">التاريخ</label>
                                <div className="relative">
                                    <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input type="date" className="w-full h-11 pr-10 pl-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-slate-700" required />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">الوقت</label>
                                <div className="relative">
                                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input type="time" className="w-full h-11 pr-10 pl-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-slate-700" required />
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700">نوع الإجراء الطبي</label>
                            <div className="relative">
                                <FileText className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select className="w-full h-11 pr-10 pl-4 appearance-none rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-slate-700 bg-white" required>
                                    <option value="" disabled selected>اختر الإجراء الطبي</option>
                                    <option value="1">كشف دوري</option>
                                    <option value="2">حشو عصب</option>
                                    <option value="3">تبييض أسنان</option>
                                    <option value="4">خلع ضرس</option>
                                    <option value="5">تركيب تقويم</option>
                                </select>
                            </div>
                        </div>
                        <div className="pt-4 flex gap-3">
                            <button type="submit" className="flex-1 h-11 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all">تأكيد الحجز</button>
                            <button type="button" onClick={() => setIsNewBookingOpen(false)} className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-all">إلغاء</button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* Edit Booking Modal */}
            {isEditBookingOpen.isOpen && (
                <Modal title="تعديل الموعد" onClose={() => setIsEditBookingOpen({ isOpen: false, id: null })}>
                    <div className="space-y-6">
                        <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between border border-slate-100">
                            <div>
                                <span className="text-xs font-bold text-slate-500">حالة الموعد الحالية</span>
                                <div className="font-extrabold text-slate-800 mt-0.5 mt-1">
                                    مؤكد
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="h-8 px-3 rounded-lg bg-danger/10 text-danger font-bold text-xs hover:bg-danger hover:text-white transition-colors">إلغاء الموعد</button>
                            </div>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsEditBookingOpen({ isOpen: false, id: null }); }}>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">تعديل التاريخ</label>
                                    <div className="relative">
                                        <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input type="date" className="w-full h-11 pr-10 pl-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-slate-700" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">تعديل الوقت</label>
                                    <div className="relative">
                                        <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input type="time" className="w-full h-11 pr-10 pl-4 rounded-xl border border-slate-200 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-medium text-slate-700" />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button type="submit" className="flex-1 h-11 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all">حفظ التغييرات</button>
                                <button type="button" onClick={() => setIsEditBookingOpen({ isOpen: false, id: null })} className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-all">الرجوع</button>
                            </div>
                        </form>
                    </div>
                </Modal>
            )}
        </div>
    );
}
