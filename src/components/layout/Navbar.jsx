import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import Logo from "./Logo";
import UserProfile from "./UserProfile";

import { navigation } from "@/data/mock/navigation";


export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Logo />

        <nav className="flex items-center gap-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink key={item.href} to={item.href}>
                {({ isActive }) => (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition ${
                      isActive
                        ? "bg-cyan-500 text-white"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.title}
                  </motion.div>
                )}
              </NavLink>
            );
          })}
        </nav>

        <UserProfile />

      </div>
    </header>
  );
}