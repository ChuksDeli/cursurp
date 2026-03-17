"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar() {

    const pathname = usePathname()

    const sideBarContents = [
        {
            name: "Dashboard",
            path: "/"
        },
        {
            name: "Tickets",
            path: "/tickets"
        },
        {
            name: "Analytics",
            path: "/analytics"
        },
        {
            name: "Settings",
            path: "/settings"
        },
    ]

    return (
        <aside className="
            fixed top-2 left-2
            w-60 px-6
            rounded-2xl
            h-[96vh]

            bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.2),transparent_65%)]

            bg-neutral-900/95
            backdrop-blur-2xl
            border border-indigo-900/60
            
        ">

            
            <h1 className="pt-3 text-2xl font-bold text-white mb-10">
                Cursurp
            </h1>

            
            <nav className="flex flex-col gap-3">
                {sideBarContents.map((content) => {

                    const isActive = pathname === content.path

                    return (
                        <Link key={content.name} href={content.path}>
                            <div className={`
                                w-full
                                px-4 py-3
                                rounded-xl
                                cursor-pointer
                                transition-all duration-300

                                ${isActive
                                    ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/30"
                                    : "text-white/70 hover:bg-white/5 hover:text-white"
                                }
                            `}>
                                {content.name}
                            </div>
                        </Link>
                    )
                })}
            </nav>

        </aside>
    )
}