import { RiPencilLine, RiDeleteBinLine } from "react-icons/ri"
import { getShiftHours,getWeekDay } from "../../Util/work/shiftHours"
import { Key } from "lucide-react"


export default function ShiftCard({ shift, setShift, payRate }) {

    const { id,shiftDate, shiftStartHour, shiftEndTime, shiftBreak, status } = shift

    const monthConvert = {
        1: "JAN",
        2: "FEB",
        3: "MAR",
        4: "APR",
        5: "MAY",
        6: "JUN",
        7: "JUL",
        8: "AUG",
        9: "SEP",
        10: "OCT",
        11: "NOV",
        12: "DEC",
    }

    const [, monthNum, day] = shiftDate.split("-")

    const weekday = new Date(`${shiftDate}T00:00`).toLocaleDateString("en-AU", { weekday: "long" })

    // "HH:MM" (24-hour) -> "h:MM AM/PM"
    const to12Hour = (time) => {
        const [hourStr, min] = time.split(":")
        const hour = Number(hourStr)
        const period = hour >= 12 ? "PM" : "AM"
        const hour12 = hour % 12 || 12
        return `${hour12}:${min} ${period}`
    }

    function renderWorkHour(shift) {
        const display = Number(getShiftHours(shift).toFixed(1))

        return (
            <span className="font-semibold text-green-300">{display} {display === 1 ? "hr" : "hrs"}</span>
        )
    }
    

    // TODO: calculate earnings from payRate (weekday / saturday / sunday)
    function renderEarning() {
        

        const pay = payRate[getWeekDay(shiftDate)]

        const totalPay = pay * Number(getShiftHours(shift).toFixed(1))

        return <span className="font-semibold text-neutral-200">${totalPay}</span>
    }


    function editShift(){

    }

    function deleteShift(id){
        setShift(prevShift => prevShift.filter(shift => shift.id !== id))
    }


    return (
        <section className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-neutral-600 bg-neutral-800 p-4">
            {/* date badge */}
            <div className="w-14 shrink-0 rounded-lg border border-neutral-600 bg-neutral-900 py-1.5 text-center">
                <p className="text-xs font-medium text-neutral-500">{monthConvert[Number(monthNum)]}</p>
                <p className="text-xl font-semibold">{Number(day)}</p>
            </div>

            {/* shift info */}
            <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium">{weekday} Shift</h3>
                    {status && (
                        <span className="shrink-0 rounded-md bg-green-700 px-2 py-0.5 text-xs font-semibold text-green-300">{status}</span>
                    )}
                </div>
                <p className="text-sm text-neutral-400">
                    {to12Hour(shiftStartHour)} - {to12Hour(shiftEndTime)} · {shiftBreak} min break
                </p>
            </div>

            {/* stats */}
            <div className="flex w-full items-center gap-6 sm:w-auto">
                <div className="flex flex-col">
                    {renderWorkHour(shift)}
                    <span className="text-xs text-neutral-500">Hours</span>
                </div>
                <div className="flex flex-col">
                    {renderEarning(shift)}
                    <span className="text-xs text-neutral-500">Earned</span>
                </div>

                {/* actions */}
                <div className="ml-auto flex gap-2 sm:ml-0">
                    <button
                        type="button"
                        aria-label="Edit shift"
                        title="Edit shift"
                        className="grid size-8 place-items-center rounded-lg border border-neutral-500 text-neutral-300 transition-colors hover:border-neutral-700"
                    >
                        <RiPencilLine className="size-4" />
                    </button>
                    <button
                        type="button"
                        aria-label="Delete shift"
                        title="Delete shift"
                        onClick={() => deleteShift(id)}
                        className="grid size-8 place-items-center rounded-lg border border-red-800 text-red-500 transition-colors hover:border-red-900 hover:text-red-700"
                    >
                        <RiDeleteBinLine className="size-4" />
                    </button>
                </div>
            </div>
        </section>
    )
}
