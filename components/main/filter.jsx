export default function Filter() {

    const filterButtons = [
        {
            btn: "All",
        },
        {
            btn: "Open",
        },
        {
            btn: "Pending",
        },
        {
            btn: "Closed",
        },
    ]

    return (
      <div className="flex gap-5 items-center py-3 mt-3">
        <h2 className="text-white">Filter Tickets</h2>

       <div className="flex gap-2"> 
        {filterButtons.map((button) => {
          return (
            <div key={button.btn} >
                <button className="cursor-pointer bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-3  rounded-xl">{button.btn}</button>
            </div>
          )
       })}
       </div>
      </div>
    );
}