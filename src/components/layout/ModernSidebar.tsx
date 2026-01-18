import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Home,
    BarChart3,
    Users,
    Settings,
    LogOut,
    Bell,
    Search,
    MessageSquare,
    HelpCircle,
    Menu
} from 'lucide-react';

const ModernSidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    return (
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="fixed left-0 top-0 bottom-0 w-20 bg-[#483D8B] flex flex-col items-center py-6 z-50 shadow-xl rounded-r-3xl"
        >
            {/* Profile / User */}
            <div className="mb-8">
                <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition-transform">
                    <Users className="w-5 h-5" />
                </div>
            </div>

            {/* Main Navigation */}
            <div className="flex-1 flex flex-col gap-6 w-full px-2">
                <NavItem icon={Home} active={isActive('/government/dashboard')} onClick={() => navigate('/government/dashboard')} />
                <NavItem icon={MessageSquare} active={false} onClick={() => { }} />
                <NavItem icon={BarChart3} active={false} badge={2} onClick={() => { }} />
                <NavItem icon={Settings} active={false} onClick={() => { }} />
                <NavItem icon={Menu} active={false} onClick={() => { }} />
            </div>

            {/* Bottom Actions */}
            <div className="mt-auto flex flex-col gap-6 w-full px-2 pb-4">
                <NavItem icon={LogOut} active={false} onClick={() => navigate('/')} />
            </div>
        </motion.div>
    );
};

const NavItem = ({ icon: Icon, active, onClick, badge }: any) => (
    <button
        onClick={onClick}
        className={`
      relative w-12 h-12 rounded-xl flex items-center justify-center mx-auto transition-all duration-300
      ${active
                ? 'bg-white text-[#483D8B] shadow-lg scale-110'
                : 'text-white/60 hover:text-white hover:bg-white/10'
            }
    `}
    >
        <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
        {badge && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#483D8B]" />
        )}
    </button>
);

export default ModernSidebar;
