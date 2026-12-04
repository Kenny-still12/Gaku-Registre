import ShiftCard from "./ShiftCard.jsx"

export default function ShiftList({shift, setShift, payRate}){
    return (
    <div className="flex flex-col gap-3">
        {shift.map((shift) => (
            <ShiftCard key={shift.id} shift={shift} setShift={setShift} payRate={payRate} />
        ))}
    </div>
    )
}