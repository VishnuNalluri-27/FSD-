import { Outlet } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, rgba(255,153,51,0.18) 0%, rgba(255,153,51,0.28) 12%, #ffffff 35%, #ffffff 65%, rgba(19,136,8,0.28) 88%, rgba(19,136,8,0.18) 100%)', backgroundAttachment: 'fixed' }}>
            <Navbar
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            />
            <div className="flex pt-16">
                <Sidebar isOpen={sidebarOpen} mobileOpen={mobileSidebarOpen} onCloseMobile={() => setMobileSidebarOpen(false)} />
                <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'} p-4 md:p-6 lg:p-8`}>
                    <Outlet />
                </main>
            </div>

            {/* Mobile sidebar overlay */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}
        </div>
    );
}
