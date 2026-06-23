export function formatEventTime(startISO, endISO) {
    const start = new Date(startISO);
    const end = new Date(endISO);

    const months = ['Jan', 'Febr', 'March', 'April', 'May', 'June',
                    'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    const daysOfWeek = ["Sun", "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"]
    
    const currentYear = new Date().getFullYear();

    // Use UTC getters because parseToOwnZone baked the wall-clock time into UTC.
    const sMonth = start.getUTCMonth();
    const sDay = start.getUTCDate();
    const sYear = start.getUTCFullYear();
    const sDayOfWeek = start.getUTCDay();
    const eMonth = end.getUTCMonth();
    const eDay = end.getUTCDate();
    const eYear = end.getUTCFullYear();
    const eDayOfWeek = end.getUTCDay();

    const sameDay = sYear === eYear && sMonth === eMonth && sDay === eDay;

    function formatTime(d) {
        let h = d.getUTCHours();
        const m = d.getUTCMinutes();
        const ampm = h >= 12 ? 'pm' : 'am';
        h = h % 12;
        if (h === 0) h = 12;
        return m === 0 ? `${h}${ampm}` : `${h}:${String(m).padStart(2, '0')}${ampm}`;
    }

    // Year only shown when it isn't the current year.
    function formatDate(wday, month, day, year) {
        const base = `${daysOfWeek[wday]} ${months[month]} ${day}`;
        return year === currentYear ? base : `${base}, ${year}`;
    }

    if (sameDay) {
        // "July 12, 11am-4pm"
        return `${formatDate(sDayOfWeek, sMonth, sDay, sYear)}, ${formatTime(start)}-${formatTime(end)}`;
    } else {
        // "April 5 – June 11" (no times)
        return `${formatDate(sDayOfWeek, sMonth, sDay, sYear)} – ${formatDate(eDayOfWeek, eMonth, eDay, eYear)}`;
    }
}


export function eventCountdown(startISO, endISO) {
    const now = new Date();

    const end = new Date(endISO);
    if (now > end) return '';

    const start = new Date(startISO);

    const diffMs = start.getTime() - now.getTime();
    const diffMins  = diffMs  / 60000;
    const diffHours = diffMins  / 60;
    const diffDays  = diffHours / 24;
    const diffWeeks = diffDays  / 7;
    const diffMonths = diffDays / 30.4375;

    if (diffMs < 0)          return 'Now!';
    if (diffMins < 60)       return `${Math.floor(diffMins)}m`;
    if (diffHours < 24)      return `${Math.floor(diffHours)}h`;
    if (diffDays < 14)       return `${Math.floor(diffDays)}d`;
    if (diffWeeks < 13)      return `${Math.floor(diffWeeks)}w`;
                             return `${Math.floor(diffMonths)}mo`;
}