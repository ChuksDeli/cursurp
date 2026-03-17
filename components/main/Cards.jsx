import { IoTicketSharp } from "react-icons/io5";
import { IoMailOpenSharp } from "react-icons/io5";
import { MdTimer } from "react-icons/md";
import { ImCheckmark } from "react-icons/im";
import { FaArrowTrendUp } from "react-icons/fa6";


export default function Cards() {

    const openTickets = 112;
    const pendingTickets = 38;
    const closedTickets = 102
    const totalTickets = openTickets + pendingTickets + closedTickets;

    const cardContents = [
       {
        category: totalTickets,
        title: "total Tickets",
        status: "All",
        percent: "35%",
        icon: <IoTicketSharp />,
        percentIcon: <FaArrowTrendUp />,
       },

       {
        category: openTickets,
        title: "Open Tickets",
        status: "Open",
        percent: "25%",
        icon: <IoMailOpenSharp />,
        percentIcon: <FaArrowTrendUp />,
       },
       {
        category: pendingTickets,
        title: "pending Tickets",
        status: "Pending",
        percent: "25%",
        icon: <MdTimer />,
        percentIcon: <FaArrowTrendUp />,
       },

       {
        category: closedTickets,
        title: "Closed Tickets",
        status: "Closed",
        percent: "25%",
        icon: <ImCheckmark />,
        percentIcon: <FaArrowTrendUp />,
       },
    ];

   return (
    <section className="flex justify-between items-center mt-6">
        {cardContents.map((cardContent) => {
            return (
               <div key={cardContent.category} className="bg-indigo-900/5 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_100%)] backdrop-blur-2xl border border-indigo-900/60 hover:translate-y-1 duration-300 w-60 px-4 py-7 rounded-xl text-white">
                 <div  className="flex gap-3">
                    <div className="w-13 h-13 bg-indigo-600/20 rounded-full flex justify-center items-center">
                        <p className="text-2xl text-indigo-600">{cardContent.icon}</p>
                    </div>
                  <div>
                      <h2 className="text-[14px]">{cardContent.title}</h2>
                   <h2 className="text-indigo-600 text-2xl font-semibold">{cardContent.category}</h2>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-7">
                    <p className="text-[13px]">in Last Month</p>
                    <div className="flex items-center gap-2 bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3 rounded-xl">
                    <p className="text-[13px]">{cardContent.percent}</p>
                    <p className="text-indigo-400">{cardContent.percentIcon}</p>
                    </div>
                </div>
               </div>
            )
        })}
    </section>
   )
}