function toMinutes(time) {
    if (!time) return 0;
    const [hourStr, minStr] = time.split(":");
    return Number(hourStr) * 60 + Number(minStr);
}

export function getShiftHours(shift) {
    const start = toMinutes(shift.shiftStartHour);
    let end = toMinutes(shift.shiftEndTime);
    if (end < start) {
        end += 1440;
    }

    const breakMinutes = Number(shift.shiftBreak) || 0;
    const netMinutes = Math.max(0, end - start - breakMinutes);
    return netMinutes / 60;
}

export function getTotalHours(shifts) {
    return shifts.reduce((sum, shift) => sum + getShiftHours(shift), 0);
}




/// for getting the week days

const dayConvert = {
    0:"Sunday",
    1: "Monday",
    2:"Tuesday",
    3: "Wednesday",
    4:"Thursday",
    5: "Friday",
    6:"Saturday",
}

export function getWeekDay(days){
    const day =  new Date(days)

    const result = day.getDay();
    
    if( result === 0 ){
        return "sunday"
    } else if(result === 6){
        return "saturday"
    } else {
        return "weekday"
    }
}