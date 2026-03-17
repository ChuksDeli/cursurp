import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TicketDetails({ ticket, updateStatus }) {
  if (!ticket) {
    return (
      <div className="">
        <h2 className="py-2 mt-3 text-white">Ticket Details</h2>
        <div
          className="text-white bg-indigo-900/5 
            bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_100%)] 
            backdrop-blur-2xl 
            border border-indigo-900/60 
            rounded-xl 
            h-75 w-80 p-4 flex justify-center items-center"
        >
          <p>Select Ticket</p>
        </div>
      </div>
    );
  }

  return (
    <div className="text-white">
      <h2 className="py-2 mt-3">Ticket Details</h2>
      <div className="flex justify-center items-center">
        <div
          className="bg-indigo-900/5 
                      bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_100%)] 
                      backdrop-blur-2xl 
                      border border-indigo-900/60 
                      rounded-xl 
                      h-75 w-80 p-4 "
        >
          <p className="text-2xl border-b border-indigo-900/60 pb-1 mb-5">
            <strong className="text-indigo-600">Title:</strong> {ticket.title}
          </p>

          <div>
            <p>
              <strong className="text-indigo-600">Customer:</strong>{" "}
              {ticket.customer}
            </p>
            <p>
              <strong className="text-indigo-600">Phone:</strong> {ticket.phone}
            </p>
            <p>
              <strong className="text-indigo-600">Priority:</strong>{" "}
              {ticket.priority}
            </p>
            <div className="flex gap-3 items-center">
              <strong className="text-indigo-600">Status: </strong>
              <Select>
                <SelectTrigger className="w-25">
                  <SelectValue placeholder={ticket.status} />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectGroup>
                    <SelectItem value="Open">{ticket.status}</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <p className="mt-4">
              {" "}
              <strong className="text-indigo-600">Description: </strong>
              {ticket.description || "No description available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
