import { Plus, Search, Mail, Phone, Star, TrendingUp } from 'lucide-react';

const doctors = [
    {
        id: 1,
        name: 'د. أحمد محمود',
        specialty: 'جراحة الوجه والفكين',
        email: 'ahmed@bookdent.ai',
        phone: '+20 100 123 4567',
        rating: 4.9,
        patients: 1250,
        avatar: 'أ',
        color: 'bg-primary/10 text-primary'
    },
    {
        id: 2,
        name: 'د. سارة كمال',
        specialty: 'تقويم الأسنان',
        email: 'sara@bookdent.ai',
        phone: '+20 111 987 6543',
        rating: 4.8,
        patients: 980,
        avatar: 'س',
        color: 'bg-purple-100 text-purple-700'
    },
    {
        id: 3,
        name: 'د. نورهان حسن',
        specialty: 'تجميل وزراعة الأسنان',
        email: 'nourhan@bookdent.ai',
        phone: '+20 122 345 6789',
        rating: 5.0,
        patients: 856,
        avatar: 'ن',
        color: 'bg-indigo-100 text-indigo-700'
    },
    {
        id: 4,
        name: 'د. ياسر علي',
        specialty: 'طب أسنان الأطفال',
        email: 'yasser@bookdent.ai',
        phone: '+20 109 876 5432',
        rating: 4.7,
        patients: 1540,
        avatar: 'ي',
        color: 'bg-orange-100 text-orange-600'
    }
];

export function DoctorsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-800">طاقم الأطباء</h1>
                    <p className="text-muted-foreground mt-1 font-medium">إدارة ملفات وتقييمات أطباء العيادة</p>
                </div>

                <div className="flex gap-3">
                    <div className="relative group">
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="البحث عن طبيب..."
                            className="h-10 w-full md:w-64 rounded-xl border border-border bg-white pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium shadow-sm"
                        />
                    </div>
                    <button className="h-10 px-5 rounded-xl bg-sidebar text-sidebar-foreground hover:bg-slate-800 flex items-center gap-2 font-bold shadow-lg transition-all active:scale-95">
                        <Plus className="w-4 h-4" />
                        <span>إضافة طبيب</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {doctors.map((doc) => (
                    <div key={doc.id} className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-soft rounded-3xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black ${doc.color}`}>
                                {doc.avatar}
                            </div>
                            <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2 py-1 rounded-lg text-xs font-bold">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                {doc.rating}
                            </div>
                        </div>

                        <h3 className="font-extrabold text-xl text-slate-800 group-hover:text-primary transition-colors">{doc.name}</h3>
                        <p className="text-primary font-semibold text-sm mt-1">{doc.specialty}</p>

                        <div className="mt-6 space-y-3">
                            <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4 text-slate-400" />
                                </div>
                                <span className="truncate" dir="ltr">{doc.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-slate-400" />
                                </div>
                                <span dir="ltr">{doc.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center shrink-0">
                                    <TrendingUp className="w-4 h-4 text-slate-400" />
                                </div>
                                <span>{doc.patients} مريض تمت معالجتهم</span>
                            </div>
                        </div>

                        <button className="w-full mt-6 py-2.5 rounded-xl border border-border bg-white text-slate-700 font-bold hover:bg-slate-50 hover:text-primary transition-colors">
                            عرض الملف
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
