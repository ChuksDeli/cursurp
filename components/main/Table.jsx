"use client";

import { useState } from "react"

export default function Table({ tickets, onSelect }) {


    const statusStyles = {
        Open: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
        Pending: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
        Closed: "bg-green-500/20 text-green-400 border border-green-500/30",
    }

    return (
        <section className="">
            <div className="bg-indigo-900/5 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_100%)] backdrop-blur-2xl border border-indigo-900/60 rounded-xl overflow-scroll [&::-webkit-scrollbar]:hidden h-75 w-167 px-4">
                <table className="[&_td]:py-3 [&_th]:py-3 text-white">
                    <tbody>
                        <tr className="border-b border-indigo-900/60">
                            <th className="w-10 text-start">ID</th>
                            <th className="w-50 text-start">Title</th>
                            <th className="w-50 text-start">Customer</th>
                            <th className="w-30 text-start">Status</th>
                            <th className="w-20 text-start">Priority</th>
                        </tr>

                        {tickets?.map((ticket) => (
                            <tr key={ticket.id} 
                                onClick={() => onSelect(ticket)} className="hover:bg-white/5 active:bg-red-300 cursor-pointer transition-all">
                                <td className="w-10">{ticket.id}</td>
                                <td className="w-50">{ticket.title}</td>
                                <td className="w-50">{ticket.customer}</td>
                                <td className="w-30">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[ticket.status]}`}>
                                        {ticket.status}
                                    </span>
                                </td>
                                <td className="w-20">{ticket.priority}</td>
                            </tr>
                          
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )

}