export default function payRateSetting({setPayRate}){
    
    function handleChange(e){
        const{value} =e.target;

        setPayRate(prevData =>({
            weekday: value,
            saturday: (value * 1.5),
            sunday: (value * 2)
    }))
    }

    const inputClassName = "w-full rounded-xl border-2 border-neutral-600 bg-neutral-900 text-white outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 py-2 px-3";



    return(
        <form 
            action=""
            className="rounded-xl border border-neutral-600 bg-neutral-800 p-5 sm:p-6"
        >
            <h2>Pay Rate</h2>
            <input 
            className={inputClassName}
            type="number" 
            name="payRate" 
            id="payRate"
            onChange={(e) => handleChange(e)}
            />
        </form>
    )
}