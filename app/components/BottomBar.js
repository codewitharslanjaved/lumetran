"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Inline SVG icons (light theme, stroke currentColor)
const Icon = ({ children, className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        {children}
    </svg>
);

const icons = {
    home: {
        default: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" data-src="https://cdn.hugeicons.com/icons/home-09-stroke-rounded.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
                <path d="M22 10.5L12.8825 2.82207C12.6355 2.61407 12.3229 2.5 12 2.5C11.6771 2.5 11.3645 2.61407 11.1175 2.82207L2 10.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M20.5 9.5V16C20.5 18.3456 20.5 19.5184 19.8801 20.3263C19.7205 20.5343 19.5343 20.7205 19.3263 20.8801C18.5184 21.5 17.3456 21.5 15 21.5V17C15 15.5858 15 14.8787 14.5607 14.4393C14.1213 14 13.4142 14 12 14C10.5858 14 9.87868 14 9.43934 14.4393C9 14.8787 9 15.5858 9 17V21.5C6.65442 21.5 5.48164 21.5 4.67372 20.8801C4.46572 20.7205 4.27954 20.5343 4.11994 20.3263C3.5 19.5184 3.5 18.3456 3.5 16V9.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
        ),
        active: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 26 26" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M12.0001 1.74609C12.546 1.74609 13.0746 1.93878 13.4922 2.29004L22.4024 9.78516L22.4756 9.85352C22.8202 10.2088 22.8463 10.7746 22.5206 11.1611C22.2104 11.5287 21.6867 11.6091 21.2842 11.376V19.3174C21.2842 20.9347 19.9717 22.246 18.3526 22.2461H15.0001V14.9961C15.0001 14.4438 14.5523 13.9961 14.0001 13.9961H10.0001C9.44777 13.9961 9.00005 14.4438 9.00005 14.9961V22.2461H5.64751C4.02839 22.246 2.71587 20.9347 2.71587 19.3174V11.376C2.3134 11.6091 1.78971 11.5287 1.47954 11.1611C1.13208 10.7489 1.18522 10.1325 1.59771 9.78516L10.5088 2.29004L10.67 2.16602C11.0583 1.89384 11.5224 1.7461 12.0001 1.74609Z" fill="#ffffff"></path>
            </svg>
        )
    },
    explore: {
        default: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M15 15L16.5 16.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M16.9333 19.0252C16.3556 18.4475 16.3556 17.5109 16.9333 16.9333C17.5109 16.3556 18.4475 16.3556 19.0252 16.9333L21.0667 18.9748C21.6444 19.5525 21.6444 20.4891 21.0667 21.0667C20.4891 21.6444 19.5525 21.6444 18.9748 21.0667L16.9333 19.0252Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M16.5 9.5C16.5 5.63401 13.366 2.5 9.5 2.5C5.63401 2.5 2.5 5.63401 2.5 9.5C2.5 13.366 5.63401 16.5 9.5 16.5C13.366 16.5 16.5 13.366 16.5 9.5Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
        ),
        active: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <circle cx="11" cy="11" r="8" fill="#ffffff" opacity="0.2" />
                <path d="M15 15L16.5 16.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M16.9333 19.0252C16.3556 18.4475 16.3556 17.5109 16.9333 16.9333C17.5109 16.3556 18.4475 16.3556 19.0252 16.9333L21.0667 18.9748C21.6444 19.5525 21.6444 20.4891 21.0667 21.0667C20.4891 21.6444 19.5525 21.6444 18.9748 21.0667L16.9333 19.0252Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M16.5 9.5C16.5 5.63401 13.366 2.5 9.5 2.5C5.63401 2.5 2.5 5.63401 2.5 9.5C2.5 13.366 5.63401 16.5 9.5 16.5C13.366 16.5 16.5 13.366 16.5 9.5Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
        )
    },
    liked: {
        default: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M10.4107 19.9677C7.58942 17.858 2 13.0348 2 8.69444C2 5.82563 4.10526 3.5 7 3.5C8.5 3.5 10 4 12 6C14 4 15.5 3.5 17 3.5C19.8947 3.5 22 5.82563 22 8.69444C22 13.0348 16.4106 17.858 13.5893 19.9677C12.6399 20.6776 11.3601 20.6776 10.4107 19.9677Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
        ),
        active: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M10.4107 19.9677C7.58942 17.858 2 13.0348 2 8.69444C2 5.82563 4.10526 3.5 7 3.5C8.5 3.5 10 4 12 6C14 4 15.5 3.5 17 3.5C19.8947 3.5 22 5.82563 22 8.69444C22 13.0348 16.4106 17.858 13.5893 19.9677C12.6399 20.6776 11.3601 20.6776 10.4107 19.9677Z" fill="#ffffff"></path>
            </svg>
        )
    },
    bookmark: {
        default: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M4 17.9808V9.70753C4 6.07416 4 4.25748 5.17157 3.12874C6.34315 2 8.22876 2 12 2C15.7712 2 17.6569 2 18.8284 3.12874C20 4.25748 20 6.07416 20 9.70753V17.9808C20 20.2867 20 21.4396 19.2272 21.8523C17.7305 22.6514 14.9232 19.9852 13.59 19.1824C12.8168 18.7168 12.4302 18.484 12 18.484C11.5698 18.484 11.1832 18.7168 10.41 19.1824C9.0768 19.9852 6.26947 22.6514 4.77285 21.8523C4 21.4396 4 20.2867 4 17.9808Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M4 7H20" stroke="#ffffff" strokeWidth="2"></path>
            </svg>
        ),
        active: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                <path d="M4 17.9808V9.70753C4 6.07416 4 4.25748 5.17157 3.12874C6.34315 2 8.22876 2 12 2C15.7712 2 17.6569 2 18.8284 3.12874C20 4.25748 20 6.07416 20 9.70753V17.9808C20 20.2867 20 21.4396 19.2272 21.8523C17.7305 22.6514 14.9232 19.9852 13.59 19.1824C12.8168 18.7168 12.4302 18.484 12 18.484C11.5698 18.484 11.1832 18.7168 10.41 19.1824C9.0768 19.9852 6.26947 22.6514 4.77285 21.8523C4 21.4396 4 20.2867 4 17.9808Z" fill="#ffffff" fillOpacity="0.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M4 7H20" stroke="#ffffff" strokeWidth="2"></path>
            </svg>
        )
    },

};

export default function BottomBar() {
    const pathname = usePathname();

    const menuItems = [
        { iconKey: "home", label: "Home", href: "/" },
        { iconKey: "explore", label: "Explore", href: "/explore" },
        { iconKey: "liked", label: "Liked Posts", href: "/liked" },
        { iconKey: "bookmark", label: "Bookmarks", href: "/bookmarks" },
    ];

    return (
        <aside className="fixed bottom-0 hidden max-[768px]:flex items-center justify-center w-full z-50">
            <div className="h-full w-full backdrop-blur-lg bg-white/10 border border-white/40 rounded-4xl shadow-2xl p-2 flex items-center justify-center gap-4">

                {/* Navigation Menu */}
                <nav className="flex-1 flex items-center justify-between">
                    {menuItems.map((item) => {
                        const isActive = pathname === item.href;
                        const icon = isActive ? icons[item.iconKey].active : icons[item.iconKey].default;

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={`w-14 h-14 rounded-4xl flex items-center justify-center transition-all ${isActive
                                        ? 'bg-white/20 backdrop-blur-lg shadow-lg scale-105'
                                        : 'hover:bg-white/20 hover:scale-105'
                                    }`}
                                title={item.label}
                            >
                                <span className="text-white">{icon}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* User Profile Section */}
                <Link href={'/profile'} className="">
                    <div className="w-12 h-12 rounded-4xl overflow-hidden border border-white/40 hover:opacity-90 transition-all cursor-pointer">
                        <img
                            src="/User.jpeg"
                            alt="Arslan Javed"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </Link>

            </div>
        </aside>
    );
}
