import { MessageSquare, Calendar, TrendingUp, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { cn } from '../../lib/utils';

interface KPICardProps {
    title: string;
    value: string | number;
    trend: string;
    trendUp: boolean;
    icon: React.ElementType;
    iconColorClass: string;
    iconBgClass: string;
    data: any[];
}

const KPICard = ({ title, value, trend, trendUp, icon: Icon, iconColorClass, iconBgClass, data }: KPICardProps) => {
    return (
        <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft p-5 rounded-3xl hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-x-10 -translate-y-10 group-hover:bg-primary/10 transition-colors"></div>

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={cn("p-3 rounded-2xl flex items-center justify-center", iconBgClass, iconColorClass)}>
                    <Icon className="w-5 h-5" />
                </div>

                <div className={cn(
                    "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                    trendUp ? "bg-success/10 text-success" : "bg-success/10 text-success" // using success for improved times too
                )}>
                    {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    <span dir="ltr">{trend}</span>
                </div>
            </div>

            <div className="relative z-10">
                <h3 className="text-muted-foreground font-medium text-sm mb-1">{title}</h3>
                <div className="text-3xl font-extrabold text-slate-800">{value}</div>
            </div>

            <div className="h-12 w-full mt-2 relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id={`color-${title}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={trendUp ? '#10B981' : '#0D9488'} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={trendUp ? '#10B981' : '#0D9488'} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke={trendUp ? '#10B981' : '#0D9488'}
                            fillOpacity={1}
                            fill={`url(#color-${title})`}
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export function KPICards() {
    // Generate dummy sparkline data
    const generateData = () => Array.from({ length: 7 }).map(() => ({ value: Math.floor(Math.random() * 50) + 10 }));

    const cards = [
        {
            title: 'إجمالي المحادثات',
            value: '142',
            trend: '+12%',
            trendUp: true,
            icon: MessageSquare,
            iconColorClass: 'text-blue-600',
            iconBgClass: 'bg-blue-50',
            data: generateData()
        },
        {
            title: 'مواعيد محجوزة',
            value: '28',
            trend: '+5%',
            trendUp: true,
            icon: Calendar,
            iconColorClass: 'text-primary',
            iconBgClass: 'bg-primary/10',
            data: generateData()
        },
        {
            title: 'نسبة التحويل',
            value: '22%',
            trend: '+2%',
            trendUp: true,
            icon: TrendingUp,
            iconColorClass: 'text-violet-600',
            iconBgClass: 'bg-violet-50',
            data: generateData()
        },
        {
            title: 'متوسط وقت الرد',
            value: '3 د',
            trend: '-1 د',
            trendUp: false, // In UI it could still be styled green as it's an improvement
            icon: Clock,
            iconColorClass: 'text-orange-500',
            iconBgClass: 'bg-orange-50',
            data: generateData()
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, idx) => (
                <KPICard key={idx} {...card} />
            ))}
        </div>
    );
}
