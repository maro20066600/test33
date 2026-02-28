import { CalendarDays, MoreVertical } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Appointment {
    id: string;
    time: string;
    procedure: string;
    patient: string;
    doctor: string;
    doctorAvatar: string;
    colorClass: string;
}

const schedule: Appointment[] = [
    {
        id: '1',
        time: '09:30 ص',
        procedure: 'حشو عصب',
        patient: 'أحمد زكي',
        doctor: 'د. سارة',
        doctorAvatar: 'س',
        colorClass: 'bg-primary/10 text-primary border-primary/20'
    },
    {
        id: '2',
        time: '10:15 ص',
        procedure: 'كشف دوري',
        patient: 'هدى كريم',
        doctor: 'د. أحمد',
        doctorAvatar: 'أ',
        colorClass: 'bg-blue-100 text-blue-700 border-blue-200'
    },
    {
        id: '3',
        time: '11:00 ص',
        procedure: 'تنظيف جير',
        patient: 'ياسر محمود',
        doctor: 'د. نورهان',
        doctorAvatar: 'ن',
        colorClass: 'bg-indigo-100 text-indigo-700 border-indigo-200'
    }
];

export function TodaySchedule() {
    return (
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-slate-800">جدول اليوم</h2>
                <button className="p-2 hover:bg-slate-100 rounded-full text-muted-foreground transition-colors">
                    <CalendarDays className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-1 relative">
                {/* Vertical Line */}
                <div className="absolute right-9 top-2 bottom-4 w-px bg-slate-200"></div>

                <div className="space-y-6">
                    {schedule.map((apt) => (
                        <div key={apt.id} className="relative flex gap-4 items-start group cursor-pointer">
                            {/* Timeline Indicator */}
                            <div className={cn(
                                "w-[72px] shrink-0 p-2 rounded-xl border text-center font-bold text-sm tracking-tight transition-all",
                                apt.colorClass,
                                "group-hover:shadow-md"
                            )}>
                                {apt.time.split(' ')[0]}
                                <span className="block text-[10px] mt-0.5 opacity-80">{apt.time.split(' ')[1]}</span>
                            </div>

                            <div className="absolute right-[4.5rem] top-4 w-3 h-px bg-slate-200"></div>

                            {/* Card Content */}
                            <div className="flex-1 bg-white border border-slate-100 shadow-sm rounded-2xl p-4 group-hover:shadow-md transition-shadow group-hover:border-slate-200">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-slate-800">{apt.procedure}</h3>
                                    <button className="text-slate-400 hover:text-slate-600">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </div>

                                <p className="text-sm font-medium text-slate-500 mb-3">المريض: {apt.patient}</p>

                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                                        {apt.doctorAvatar}
                                    </div>
                                    <span className="text-xs font-semibold text-slate-600">{apt.doctor}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Current Time Line Indicator */}
                <div className="relative mt-8 flex items-center justify-center">
                    <div className="absolute w-full h-px border-t border-dashed border-primary/50"></div>
                    <div className="bg-white px-3 text-xs font-bold text-primary/70 relative z-10">
                        الوقت الحالي
                    </div>
                </div>
            </div>

            <button className="w-full mt-6 py-3 rounded-full bg-primary/5 text-primary font-bold text-sm hover:bg-primary/10 transition-colors">
                عرض الجدول الكامل
            </button>
        </div>
    );
}
