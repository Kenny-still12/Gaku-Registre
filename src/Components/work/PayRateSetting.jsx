import { useState } from "react";
import { RiPencilLine } from "react-icons/ri";

export default function PayRateSetting({ payRate, setPayRate }) {

    const [isEditing, setIsEditing] = useState(false);
    const [rateInput, setRateInput] = useState("");
    const [error, setError] = useState("");

    const savedRate = Number(payRate?.weekday) || 0;
    const previewRate = Number(rateInput) > 0 ? Number(rateInput) : 0;

    function openEdit() {
        setRateInput(savedRate > 0 ? String(savedRate) : "");
        setError("");
        setIsEditing(true);
    }

    function cancelEdit() {
        setError("");
        setIsEditing(false);
    }

    function handleChange(e) {
        setRateInput(e.target.value);
        if (error) setError("");
    }

    function handleKeyDown(e) {
        if (e.key === "Escape") {
            e.preventDefault();
            cancelEdit();
        }
    }

    function savePayRate(e) {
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
        setError("");
        setIsEditing(false);
    }

    if (!isEditing) {
        return (
            <button
                type="button"
                onClick={openEdit}
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-600 bg-neutral-800 px-2.5 py-1 text-sm text-neutral-300 transition-colors hover:border-green-500"
            >
                {savedRate > 0 ? (
                    <>
                        <span>Pay rate ${savedRate.toFixed(2)}/hr</span>
                        <RiPencilLine className="size-3.5 text-neutral-400" />
                    </>
                ) : (
                    <>
                        <span className="font-medium text-green-400">Set pay rate</span>
                        <RiPencilLine className="size-3.5 text-green-400" />
                    </>
                )}
            </button>
        );
    }

    const borderClass = error
        ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-500"
        : "border-neutral-600 focus-within:border-green-500 focus-within:ring-green-500";

    return (
        <div className="flex flex-col items-end gap-1">
            <form
                onSubmit={savePayRate}
                className="inline-flex flex-wrap items-center gap-2"
            >
                <label className="sr-only" htmlFor="payRate">Weekday hourly rate</label>
                <div className={`inline-flex items-center rounded-lg border-2 bg-neutral-900 px-2 py-0.5 text-sm text-white focus-within:ring-1 ${borderClass}`}>
                    <span className="text-neutral-400">$</span>
                    <input
                        type="number"
                        name="payRate"
                        id="payRate"
                        min="0"
                        step="0.01"
                        autoFocus
                        title={error || undefined}
                        value={rateInput}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        className="w-24 bg-transparent px-1 text-white outline-none"
                    />
                </div>
                <span className="text-xs text-neutral-500">
                    Sat ${(previewRate * 1.5).toFixed(2)} · Sun ${(previewRate * 2).toFixed(2)}
                </span>
                <button
                    type="submit"
                    className="rounded-lg bg-green-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-green-500"
                >Save</button>
                <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-1.5 py-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white"
                >Cancel</button>
            </form>
            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    );
}
