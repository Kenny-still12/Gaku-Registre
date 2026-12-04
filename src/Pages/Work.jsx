import { useState, useEffect } from "react"
import { RiAddLine, RiCalendarScheduleFill } from "react-icons/ri"
import ShiftList from "../Components/work/ShiftList.jsx"
import ShiftForm from "../Components/work/ShiftForm"
import PayRateSetting from "../Components/work/PayRateSetting.jsx"
import { saveData, loadData } from "../Util/work/localStorageHelper.js"
import { getTotalHours } from "../Util/work/shiftHours.js"

export default function Work() {

    const [shift, setShift] = useState(() => loadData("shifts"))
    const [payRate, setPayRate] = useState(() => loadData("payRate", { weekday: 0, saturday: 0, sunday: 0 }))

    function focusShiftForm() {
        const dateInput = document.getElementById("shiftDate")
        dateInput.scrollIntoView({ behavior: "smooth", block: "center" })
        dateInput.focus({ preventScroll: true })
    }

    useEffect(() => {
        saveData("shifts", shift)
    }, [shift])

    useEffect(() => {
        saveData("payRate", payRate)
    }, [payRate])

    const totalHours = getTotalHours(shift)

    function renderCard() {
        if (shift.length === 0) {
            return (
                <div className="flex flex-col items-center rounded-xl border-2 border-dashed border-neutral-700 px-6 py-12 text-center">
                    <div className="grid size-14 place-items-center rounded-full bg-green-500/10 text-green-500">
                        <RiCalendarScheduleFill className="size-7" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">No shifts yet</h3>
                    <p className="mt-1 max-w-sm text-sm text-neutral-400">
                        Log your first shift to start tracking your hours and see what you've earned.
                    </p>
                    <button
                        type="button"
                        onClick={focusShiftForm}
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2 font-medium text-white transition-colors hover:bg-green-500"
                    >
                        <RiAddLine className="size-5" />
                        Add your first shift
                    </button>
                </div>
            )
        }
        return <ShiftList shift={shift} setShift={setShift} payRate={payRate}/>
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <h2 className="font-semibold text-xl">Welcome back</h2>
                <p className="text-sm text-neutral-500">Manage your working hours in the blink of an eye.</p>
            </div>

            <ShiftForm setShift={setShift} />

            <section className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <h2 className="text-lg font-semibold">Your Shifts</h2>
                        <span className="rounded-lg bg-neutral-700 px-2 py-0.5 text-sm text-neutral-300">
                            {shift.length}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <PayRateSetting
                            payRate={payRate}
                            setPayRate={setPayRate}
                        />
                        {shift.length > 0 && (
                            <span className="font-semibold text-green-300">
                                {totalHours.toFixed(1)} hrs
                            </span>
                        )}
                    </div>
                </div>

                {renderCard()}
            </section>
        </div>
    )
}
