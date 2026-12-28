import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    return <Outlet />;
  }

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-[#f5f7fa] dark:bg-[#0b0e14] text-slate-900 dark:text-slate-100">
      {/* Desktop persistent left sidebar */}
      <aside className="hidden lg:flex lg:w-64 xl:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-dvh">
        <Footer variant="sidebar" />
      </aside>

      {/* Main viewport column */}
      <div className="flex-1 flex flex-col min-w-0 min-h-dvh">
        {/* Mobile & tablet sticky top app bar */}
        <div className="lg:hidden sticky top-0 z-40">
          <Header />
        </div>

        {/* Scrollable main content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-24 lg:py-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile & tablet fixed bottom tab navigation */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40">
        <Footer variant="bottom" />
      </div>
    </div>
  );
}