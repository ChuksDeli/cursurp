"use client";

import { useState } from "react";
import Cards from "../../components/main/Cards";
import Filter from "../../components/main/filter";
import Header from "../../components/main/Header";
import Table from "../../components/main/Table";
import TicketDetails from "../../components/main/TicketDetails";
import Sidebar from "../../components/SideBar";
import "./globals.css";

export default function App() {

    const updateTicketStatus = (id, newStatus) => {
        setTickets(prevTickets =>
            prevTickets.map(ticket =>
            ticket.id === id
                ? { ...ticket, status: newStatus }
                : ticket
            )
        )
    }

    const [ tickets, setTickets ] = useState([
        { id: 1, title: "Login issue", customer: "Deli Chuks", phone: "07048530039", status: "Open", priority: "High", description: "User cannot login despite having the correct details" },
        { id: 2, title: "Payment failed", customer: "kenny C", phone: "07048530039", status: "Pending", priority: "Medium", description: "Payment failed after going through the process correctly" },
        { id: 3, title: "No receipt", customer: "Ben izu", phone: "07048530039", status: "Open", priority: "Medium", description: "No receipt was sent after the transaction was made" },
        { id: 4, title: "Payment failed", customer: "convenant B", phone: "07048530039", status: "Closed", priority: "High", description: "Payment failed after following payment procedures correctly" },
        { id: 5, title: "Login issue", customer: "Chisom chuks", phone: "07048530039", status: "Pending", priority: "Low", description: "User cannot access account despite having the correct details" },
        { id: 6, title: "No receipt", customer: "Desmond dello", phone: "07048530039", status: "Closed", priority: "Low", description: "No receipt wasd received after the transaction" },
        { id: 7, title: "Payment failed", customer: "Success chi", phone: "07048530039", status: "Open", priority: "High", description: "Payment failed after following payment procedures correctly" },
        { id: 8, title: "Login issue", customer: "Abundiko D", phone: "07048530039", status: "Pending", priority: "Medium", description: "User cannot login to account despite inputing the correct details" },
    ]);

     const [selectedTicket, setSelectedTicket] = useState(null)


    return (
     <section className="h-screen bg-[radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.15),transparent_50%)] bg-neutral-900 grid-bg">
        <Sidebar />

        <div className="ml-65 pt-2 mr-2">
        <Header />
        <Cards />
      <div className="flex items-center justify-between">
         <div className="w-170">
        <Filter />
        <Table tickets={tickets} onSelect={setSelectedTicket} />
       </div>
       <TicketDetails ticket={selectedTicket}  updateStatus={updateTicketStatus} />
      </div>
        </div>
     </section>
    );
}