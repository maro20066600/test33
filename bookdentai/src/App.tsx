import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/dashboard/Dashboard';

import { ChatsPage } from './components/pages/ChatsPage';
import { AppointmentsPage } from './components/pages/AppointmentsPage';
import { DoctorsPage } from './components/pages/DoctorsPage';

function App() {
    const [activePage, setActivePage] = useState('dashboard');

    const renderPage = () => {
        switch (activePage) {
            case 'dashboard':
                return <Dashboard />;
            case 'chats':
                return <ChatsPage />;
            case 'appointments':
                return <AppointmentsPage />;
            case 'doctors':
                return <DoctorsPage />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans" dir="rtl">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
            <div className="flex-1 flex flex-col relative w-full border-r border-border/50 bg-gradient-to-br from-background to-slate-100/50">
                <Header />
                <main className="flex-1 overflow-auto p-8">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {renderPage()}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
