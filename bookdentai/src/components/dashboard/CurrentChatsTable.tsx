import { CheckCircle2, Clock, HelpCircle, MoreHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';

type Status = 'scheduled' | 'pending' | 'inquiry';

interface Chat {
    id: string;
    patientName: string;
    source: string;
    avatarInitials: string;
    avatarBg: string;
    lastMessage: string;
    status: Status;
    time: string;
}

const chats: Chat[] = [
    {
        id: '1',
        patientName: 'محمد علي',
        source: 'واتساب',
        avatarInitials: 'م.ع',
        avatarBg: 'bg-blue-100 text-blue-700',
        lastMessage: 'يا دكتور متاح كشف بكره؟',
        status: 'scheduled',
        time: 'منذ 5 د'
    },
    {
        id: '2',
        patientName: 'سارة حسن',
        source: 'ماسنجر',
        avatarInitials: 'س.ح',
        avatarBg: 'bg-purple-100 text-purple-700',
        lastMessage: 'أريد تغيير موعد الحشو العصب...',
        status: 'pending',
        time: 'منذ 15 د'
    },
    {
        id: '3',
        patientName: 'منى زكي',
        source: 'واتساب',
        avatarInitials: 'م.ز',
        avatarBg: 'bg-pink-100 text-pink-700',
        lastMessage: 'كم سعر تبييض الأسنان بالليزر؟',
        status: 'inquiry',
        time: 'منذ ساعتين'
    },
    {
        id: '4',
        patientName: 'خالد عمر',
        source: 'ويب سايت',
        avatarInitials: 'خ.ع',
        avatarBg: 'bg-gray-100 text-gray-700',
        lastMessage: 'شكراً يا دكتور، الموعد مناسب.',
        status: 'scheduled',
        time: 'منذ 3 ساعات'
    }
];

const StatusBadge = ({ status }: { status: Status }) => {
    const configs = {
        scheduled: {
            label: 'تم تحديد الموعد',
            className: 'bg-success/10 text-success border-success/20',
            icon: CheckCircle2
        },
        pending: {
            label: 'قيد الانتظار',
            className: 'bg-orange-50 text-orange-600 border-orange-200',
            icon: Clock
        },
        inquiry: {
            label: 'استفسار جديد',
            className: 'bg-blue-50 text-blue-600 border-blue-200',
            icon: HelpCircle
        }
    };

    const config = configs[status];
    const Icon = config.icon;

    return (
        <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border", config.className)}>
            <Icon className="w-3.5 h-3.5" />
            {config.label}
        </span>
    );
};

export function CurrentChatsTable() {
    return (
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-800">نشاط المحادثات الحالية</h2>
                <button className="text-primary text-sm font-bold hover:underline">عرض الكل</button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-border/50 bg-slate-50/50">
                            <th className="px-6 py-4 text-sm font-semibold text-muted-foreground w-1/3">المريض</th>
                            <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">الرسالة الأخيرة</th>
                            <th className="px-6 py-4 text-sm font-semibold text-muted-foreground w-1/4">الحالة</th>
                            <th className="px-6 py-4 text-sm font-semibold text-muted-foreground w-24">الوقت</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {chats.map((chat) => (
                            <tr key={chat.id} className="hover:bg-slate-50/80 transition-colors group cursor-pointer">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0", chat.avatarBg)}>
                                            {chat.avatarInitials}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-800 group-hover:text-primary transition-colors">{chat.patientName}</div>
                                            <div className="text-xs text-muted-foreground">{chat.source}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <p className="text-sm font-medium text-slate-600 truncate max-w-[250px]">{chat.lastMessage}</p>
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={chat.status} />
                                </td>
                                <td className="px-6 py-4 text-sm font-semibold text-muted-foreground">
                                    <div className="flex items-center justify-between">
                                        {chat.time}
                                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-200 rounded-md text-slate-400 hover:text-slate-600">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
