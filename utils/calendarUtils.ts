
import { ENGINEER_A, ENGINEER_B } from '../constants';
import type { CalendarDay, Engineer } from '../types';

// Новая точка отсчета, основанная на предоставленных данных. 
// 4 ноября 2025 года - первый из двух рабочих дней Егора.
const REFERENCE_DATE = new Date('2025-11-04T00:00:00Z');

const getOnDutyPerson = (date: Date): Engineer => {
    const checkDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const diffTime = checkDate.getTime() - REFERENCE_DATE.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // Используем ((... % 4) + 4) % 4 для корректной обработки отрицательных diffDays (даты до точки отсчета)
    const scheduleIndex = ((diffDays % 4) + 4) % 4;

    if (scheduleIndex === 0 || scheduleIndex === 1) {
        return ENGINEER_A; // Смена Егора (2 дня)
    } else {
        return ENGINEER_B; // Смена Ахмета (2 дня)
    }
};

export const generateCalendarData = (year: number, month: number): CalendarDay[] => {
    const calendarDays: CalendarDay[] = [];
    
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    const startDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7; // Monday is 0
    const endDayOfMonth = lastDayOfMonth.getDate();

    // Days from previous month
    const prevMonthLastDay = new Date(year, month, 0);
    const prevMonthDays = prevMonthLastDay.getDate();
    for (let i = startDayOfWeek; i > 0; i--) {
        const day = prevMonthDays - i + 1;
        const date = new Date(year, month - 1, day);
        calendarDays.push({
            date,
            dayOfMonth: day,
            isCurrentMonth: false,
            isWeekend: false,
            onDuty: null,
        });
    }

    // Days of current month
    for (let i = 1; i <= endDayOfMonth; i++) {
        const date = new Date(year, month, i);
        const dayOfWeek = (date.getDay() + 6) % 7;
        const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
        calendarDays.push({
            date,
            dayOfMonth: i,
            isCurrentMonth: true,
            isWeekend: isWeekend,
            onDuty: getOnDutyPerson(date),
        });
    }

    // Days from next month
    const totalDays = calendarDays.length;
    const nextMonthDays = (7 - (totalDays % 7)) % 7;
    for (let i = 1; i <= nextMonthDays; i++) {
        const date = new Date(year, month + 1, i);
        calendarDays.push({
            date,
            dayOfMonth: i,
            isCurrentMonth: false,
            isWeekend: false,
            onDuty: null,
        });
    }

    return calendarDays;
};
