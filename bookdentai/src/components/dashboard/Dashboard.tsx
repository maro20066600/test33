import { KPICards } from './KPICards';
import { CurrentChatsTable } from './CurrentChatsTable';
import { TodaySchedule } from './TodaySchedule';

export function Dashboard() {
    return (
        <div className="flex flex-col gap-8 pb-10">
            <KPICards />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 space-y-8">
                    <CurrentChatsTable />
                </div>
                <div className="lg:col-span-1 h-full">
                    <TodaySchedule />
                </div>
            </div>
        </div>
    );
}
