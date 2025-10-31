import { useState, useEffect } from "react";

export default function EventModal({ open,onClose,onSave,editEvent,onDelete}) {
  const [startTime, setStartTime] = useState("00:00");
  const [endTime, setEndTime] = useState("00:00");
  const [teamName, setTeamName] = useState("");
  const [matchType, setMatchType] = useState("");
  const [selectColor, setSelectColor] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editEvent) {
      setTeamName(editEvent.title);
      setStartTime(editEvent.start.split("T")[1].substring(0, 5));
      setEndTime(editEvent.end.split("T")[1].substring(0, 5));
      setMatchType(editEvent.extendedProps.matchType);
      setSelectColor(editEvent.color);
    }
  }, [editEvent, open]);

  if (!open) return null;

  const colors = [

    { name:"sky", bg:"bg-sky-400", hover: "hover:bg-sky-500" },
    { name:"red", bg:"bg-red-400", hover:"hover:bg-red-500"},
    { name:"green", bg:"bg-green-400", hover:"hover:bg-green-500"},
    { name:"yellow", bg:"bg-yellow-400", hover:"hover:bg-yellow-500"},

  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Start time: ", startTime);
    console.log("End time: ", endTime);

    if (teamName && matchType) {
        // Reset form
    resetForm();

    //Data to Parent
     onSave({
      teamName,
      startTime,
      endTime,
      matchType,
      color: selectColor
    });

    } else {
      setError("Please fill out all remaining fields.")
      return
    }

    // Reset form
    resetForm();
  }

  //Helper Function
  const resetForm = () => {
    setTeamName("");
    setStartTime("00:00");
    setEndTime("00:00");
    setMatchType("");
    setSelectColor("");
    setError("");
  }

  const handleCancel = () => {
    resetForm()
    onClose();
  }

  const handleMatchType = (e) => {
    setMatchType(e.target.value);
  }

  const handleDeleteClick = () => {
    onDelete();
  }

  return(
    <div data-dialog-backdrop="modal" onClick={handleCancel} data-dialog-backdrop-close="true" className="fixed inset-0 z-999 grid h-screen w-screen place-items-center bg-black/50 backdrop-blur-sm transition-opacity duration-300">
      <div data-dialog="modal" onClick={(e) => e.stopPropagation()} className="relative m-4 p-4 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-sm">
      <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
        <label htmlFor="default-input" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white px-2">Team:</label>
        <input type="text" id="default-input" value={teamName} onChange={(e) => setTeamName(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"></input>
      </div>
      <div className="relative border-t boder-slate-200 py-4 leading-normal text-slate-600 font-light">
        
        <form onSubmit={handleSubmit} className="max-w-[16rem] mx-auto grid grid-cols-2 gap-4">
          <div>
              <label htmlFor="start-time" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Start time:</label>
              <div className="relative">
                  <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
                      </svg>
          </div>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} id="start-time" className="bg-gray-50 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" min="09:00" max="18:00" required />
        </div>
    </div>
    <div>
          <label htmlFor="end-time" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">End time:</label>
          <div className="relative">
              <div className="absolute inset-y-0 end-0 top-0 flex items-center pe-3.5 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z" clipRule="evenodd"/>
                  </svg>
              </div>
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} id="end-time" className="bg-gray-50 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" min="09:00" max="18:00" required />
            </div>
    </div>
        </form>

      <div className="flex items-center justify-center overflow-auto gap-4 mt-4">
        Scrim: <input type="radio" name="matchType" value="Scrim" checked={matchType === "Scrim"} onChange={handleMatchType}/>
        Tournament: <input type="radio" name="matchType" value="Tourney" checked={matchType === "Tourney"} onChange={handleMatchType}/>
      </div>

      <div className="flex items-center justify-center overflow-auto gap-3 mt-3">
        Color:
        {colors.map((color) => (
          <button key={color.name} onClick={() => setSelectColor(color.name)} className={`rounded-full w-5 h-5 shadow-md cursor-pointer ${color.bg} ${color.hover} ${selectColor === color.name ? "border-2 border-black" : ""}`}></button>
        ))}
      </div>

      {error && 
        <div className="text-red-400 text-center justify-center duration-300 ease-in-out">
          {error}
        </div>
        }

      </div>
      <div className="flex flex-wrap items-center pt-4 justify-end">
        {editEvent && (
          <button data-dialog-close="true" onClick={handleDeleteClick} className="cursor-pointer rounded-md bg-red-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-700 focus:shadow-none active:bg-red-700 hover:bg-red-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button"> 
          Delete 
          </button>
        )}
        <button onClick={handleCancel} data-dialog-close="true" className="cursor-pointer rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none" type="button">
          Cancel
        </button>
        <button data-dialog-close="true" onClick={handleSubmit} className="cursor-pointer rounded-md bg-green-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-green-700 focus:shadow-none active:bg-green-700 hover:bg-green-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2" type="button">
          Confirm
        </button>
      </div>
      </div>
    </div>
  )
}