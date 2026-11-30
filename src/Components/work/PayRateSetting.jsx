import { useState } from "react";


export default function PayRateSetting({ payRate, setPayRate }) {

    const [rateInput, setRateInput] = useState(payRate?.weekday ? String(payRate.weekday) : "");
    const [error, setError] = useState("");

    const weekdayRate = Number(rateInput) || 0;

    function handleChange(e) {
        setRateInput(e.target.value);
        if (error) setError("");
    }

    function addPayRate(e) {
        e.preventDefault();

        const value = Number(rateInput);
        if (rateInput.trim() === "" || Number.isNaN(value) || value <= 0) {
            setError("Enter a pay rate greater than 0");
            return;
        }

        setPayRate({
            weekday: value,
            saturday: value * 1.5,
            sunday: value * 2,
        });
    }

    const borderClass = error
        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
        : "border-neutral-600 focus:border-green-500 focus:ring-green-500";

    const inputClassName = `w-full rounded-xl border-2 bg-neutral-900 text-white outline-none focus:ring-1 py-2 px-3 ${borderClass}`;


    return (
        <form
            onSubmit={(e) => addPayRate(e)}
            action=""
            className="rounded-xl border border-neutral-600 bg-neutral-800 p-5 sm:p-6"
        >
            <h2 className="text-lg font-semibold mb-5">Pay Rate</h2>

            <div className="flex flex-col gap-2">
                <label
                    htmlFor="payRate"
                    className="text-sm font-medium text-neutral-200"
                >Weekday Hourly Rate</label>
                <input
                    type="number"
                    name="payRate"
                    id="payRate"
                    min="0"
                    step="0.01"
                    className={inputClassName}
                    value={rateInput}
                    onChange={(e) => handleChange(e)}
                />
                {error && <p className="text-sm text-red-400">{error}</p>}
                <p className="text-sm text-neutral-500">
                    Saturday ${(weekdayRate * 1.5).toFixed(2)} · Sunday ${(weekdayRate * 2).toFixed(2)}
                </p>
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    type="submit"
                    className="rounded-xl py-1.5 px-6.5 bg-green-600 font-medium text-white transition-colors hover:bg-green-500"
                >Save</button>
            </div>
        </form>
    )
}
