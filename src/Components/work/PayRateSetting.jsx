import { useState } from "react";


export default function PayRateSetting({payRate,setPayRate}){

    const initialPayRate = {
        weekday: 0,
        saturday: 0,
        sunday: 0
    }

    const [payRatedata, setPayRateData] = useState(payRate ?? initialPayRate);
    
    function handleChange(e){
        const value = Number(e.target.value);

        if(Number.isNaN(value) || value < 0){
            return
        }

        setPayRateData({
            weekday: value,
            saturday: (value * 1.5),
            sunday: (value * 2)
    })
    }

    function addPayRate(e){
        e.preventDefault();

        setPayRate(payRatedata)

    }

    const inputClassName = "w-full rounded-xl border-2 border-neutral-600 bg-neutral-900 text-white outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 py-2 px-3";



    return(
        <form 
            onSubmit={(e) => addPayRate(e)}
            action=""
            className="flex gap-4 rounded-xl border border-neutral-600 bg-neutral-800 p-5 sm:p-6 "
        >
            <h2 className="text-lg wrap-normal">Pay Rate</h2>
            <input 
            className={inputClassName}
            type="number" 
            name="payRate" 
            id="payRate"
            onChange={(e) => handleChange(e)}
            />
            <input 
            type="submit" 
            value="save" 
             className="rounded-xl py-1.5 px-6.5 bg-green-600 font-medium text-white transition-colors hover:bg-green-500"
            />
        </form>
    )
}