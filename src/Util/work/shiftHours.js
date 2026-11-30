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
