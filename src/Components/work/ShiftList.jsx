import ShiftCard from "./ShiftCard.jsx"

export default function ShiftList({shift, payRate}){
    return (
    <div className="flex flex-col gap-3">
        {shift.map((shift) => (
            <ShiftCard key={shift.id} shift={shift} payRate={payRate} />
        ))}
    </div>
    )
}