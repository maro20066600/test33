
import { LayoutDashboard, MessageSquare, Calendar, Users } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
    activePage: string;
    setActivePage: (page: string) => void;
}

const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'لوحة التحكم' },
    { id: 'chats', icon: MessageSquare, label: 'المحادثات', count: 3 },
    { id: 'appointments', icon: Calendar, label: 'المواعيد' },
    { id: 'doctors', icon: Users, label: 'الأطباء' },
];

export function Sidebar({ activePage, setActivePage }: SidebarProps) {
    return (
        <aside className="w-64 bg-sidebar text-sidebar-foreground min-h-screen flex flex-col py-6 px-4 shrink-0 transition-all duration-300">
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-2xl shadow-lg shadow-primary/20">
                    B
                </div>
                <span className="text-2xl font-bold tracking-tight">BookDentAI</span>
            </div>

            <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActivePage(item.id)}
                            className={cn(
                                "w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group text-sm font-semibold",
                                isActive
                                    ? "bg-primary/20 text-primary shadow-sm"
                                    : "text-sidebar-foreground/70 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "group-hover:text-white")} />
                                <span>{item.label}</span>
                            </div>
                            {item.count && (
                                <span className="bg-red-500/20 text-red-500 text-xs font-bold px-2 py-0.5 rounded-full drop-shadow-sm">
                                    {item.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}
