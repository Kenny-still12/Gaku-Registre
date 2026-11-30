import { useState } from "react";
import { RiAddLine } from "react-icons/ri";

export default function ShiftForm({ setShift }) {

    const initialFormData = {
        id: "",
        shiftDate: "",
        shiftStartHour: "",
        shiftEndTime: "",
        shiftBreak: "",
        status: "",
    }

    const fieldLabels = {
        shiftDate: "Shift date",
        shiftStartHour: "Start time",
        shiftEndTime: "End time",
        shiftBreak: "Break",
    }

    const [formData, setFormData] = useState(initialFormData)
    const [errors, setErrors] = useState({})

    function addShift(e) {
        e.preventDefault();

        const newErrors = getEmptyFieldErrors(formData);
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});

        setShift(prev => [
            ...prev,
            {
                ...formData,
                id: crypto.randomUUID(),
            },
        ])

        setFormData(initialFormData);
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData(prevData => ({
            ...prevData,
            [name]: value,
            status: "completed",
        }))

        if (errors[name]) {
            setErrors(prevErrors => {
                const { [name]: _, ...rest } = prevErrors;
                return rest;
            })
        }
    }

    function getEmptyFieldErrors(formData) {
        const newErrors = {};

        Object.entries(fieldLabels).forEach(([key, label]) => {
            const value = formData[key];
            if (value == null || String(value).trim() === "") {
                newErrors[key] = label;
            }
        })

        return newErrors;
    }

    function inputClassName(name) {
        const borderClass = errors[name]
            ? "border-red-500 focus:border-red-500 focus:ring-red-500"
            : "border-neutral-600 focus:border-green-500 focus:ring-green-500";

        return `w-full rounded-xl border-2 bg-neutral-900 text-sm text-white outline-none focus:ring-1 py-1.5 px-2.5 ${borderClass}`;
    }

    const missingLabels = Object.values(errors);
    const errorSummary = missingLabels.length > 0
        ? `${missingLabels.join(", ")} ${missingLabels.length === 1 ? "is" : "are"} required`
        : "";

    return (
        <form
            className="rounded-xl border border-neutral-600 bg-neutral-800 p-4"
            action=""
            onSubmit={(e) => addShift(e)}
        >
            <h2 className="text-sm font-semibold mb-3">Add Shift</h2>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] lg:items-end">
                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="shiftDate"
                        className="text-xs font-medium text-neutral-400"
                    >Shift Date</label>
                    <input
                        type="date"
                        name="shiftDate"
                        id="shiftDate"
                        className={inputClassName("shiftDate")}
                        value={formData.shiftDate}
                        onChange={(e) => handleChange(e)}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="shiftStartHour"
                        className="text-xs font-medium text-neutral-400"
                    >Start Time</label>
                    <input
                        type="time"
                        name="shiftStartHour"
                        id="shiftStartHour"
                        className={inputClassName("shiftStartHour")}
                        value={formData.shiftStartHour}
                        onChange={(e) => handleChange(e)}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="shiftEndTime"
                        className="text-xs font-medium text-neutral-400"
                    >End Time</label>
                    <input
                        type="time"
                        name="shiftEndTime"
                        id="shiftEndTime"
                        className={inputClassName("shiftEndTime")}
                        value={formData.shiftEndTime}
                        onChange={(e) => handleChange(e)}
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label
                        htmlFor="shiftBreak"
                        className="text-xs font-medium text-neutral-400"
                    >Break (min)</label>
                    <input
                        type="number"
                        name="shiftBreak"
                        id="shiftBreak"
                        min="0"
                        className={inputClassName("shiftBreak")}
                        value={formData.shiftBreak}
                        onChange={(e) => handleChange(e)}
                    />
                </div>

                <button
                    type="submit"
                    className="col-span-2 lg:col-span-1 inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-transparent py-1.5 px-5 bg-green-600 text-sm font-medium text-white transition-colors hover:bg-green-500"
                >
                    <RiAddLine className="size-4" />
                    Add
                </button>
            </div>

            {errorSummary && <p className="mt-2 text-sm text-red-400">{errorSummary}</p>}
        </form>
    )
}
