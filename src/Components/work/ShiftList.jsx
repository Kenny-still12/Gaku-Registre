import ShiftCard from "./ShiftCard.jsx"

export default function ShiftList({shift}){
    return (
    <div className="flex flex-col gap-4">
        {shift.map((shift) => (
            <ShiftCard key={shift.id} shift={shift} />
        ))}
    </div>
    )
}