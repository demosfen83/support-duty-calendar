import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { MONTH_NAMES, DAY_NAMES_FULL, ENGINEER_A, ENGINEER_B } from '../constants';
import type { CalendarDay, Engineer } from '../types';
import { generateCalendarData } from '../utils/calendarUtils';

const CalendarPreview: React.FC<{ calendarData: CalendarDay[][] }> = ({ calendarData }) => {
    return (
        <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr>
                        {DAY_NAMES_FULL.map(day => (
                            <th key={day} className="p-2 border border-slate-200 bg-slate-100 text-sm font-semibold text-slate-600">
                                {day}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {calendarData.map((week, weekIndex) => (
                        <tr key={weekIndex}>
                            {week.map((day, dayIndex) => (
                                <td key={dayIndex} className={`h-28 p-2 border border-slate-200 align-top ${!day.isCurrentMonth ? 'bg-slate-50 text-slate-400' : ''} ${day.isWeekend && day.isCurrentMonth ? 'bg-slate-50/50' : ''}`}>
                                    <span className="font-bold text-slate-700">{day.dayOfMonth}</span>
                                    {day.isCurrentMonth && day.onDuty && (
                                        <div className={`mt-2 p-1 text-center text-xs rounded-md border ${day.onDuty === ENGINEER_A ? 'bg-yellow-100 border-yellow-200 text-yellow-800' : 'bg-green-100 border-green-200 text-green-800'}`}>
                                            {day.onDuty}
                                        </div>
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const generateHtmlString = (calendarData: CalendarDay[][], year: number, month: number): string => {
    const caption = `${MONTH_NAMES[month]} ${year}`;

    const styles = `
<style>
.calendar-wrapper {
    display: flex;
    justify-content: center;
    width: 100%;
    padding: 10px 0;
}
.duty-calendar {
    width: 950px;
    max-width: 100%;
    border-collapse: collapse;
    font-family: Arial, sans-serif;
    color: #333;
}
.duty-calendar caption {
    font-size: 1.5em;
    font-weight: bold;
    padding: 10px 0;
    caption-side: top;
}
.duty-calendar th {
    background-color: #f0f0f0;
    padding: 10px 5px;
    text-align: center;
    border: 1px solid #ddd;
}
.duty-calendar td {
    height: 100px;
    padding: 5px;
    vertical-align: top;
    border: 1px solid #ddd;
    background-color: #fff;
    font-size: 0.9em;
    position: relative;
}
.duty-date {
    font-weight: bold;
    font-size: 1.1em;
    color: #333;
    display: block;
    margin-bottom: 8px;
}
.duty-yegor, .duty-akhmet {
    display: block;
    padding: 3px 2px;
    margin: 2px 0;
    border-radius: 4px;
    font-size: 0.85em;
    line-height: 1.2;
    text-align: center;
    overflow: hidden;
    white-space: normal;
    word-wrap: break-word;
}
.duty-yegor {
    background-color: #fff0b3;
    color: #8a6d3b;
    border: 1px solid #ffe080;
}
.duty-akhmet {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}
.weekend {
    background-color: #f9f9f9;
}
.outside-month {
    background-color: #eee;
    color: #aaa;
    pointer-events: none;
}
</style>
`;

    const head = `
        <thead>
            <tr>
                <th>Понедельник</th>
                <th>Вторник</th>
                <th>Среда</th>
                <th>Четверг</th>
                <th>Пятница</th>
                <th>Суббота</th>
                <th class="weekend">Воскресенье</th>
            </tr>
        </thead>`;
    
    const bodyRows = calendarData.map(week => {
        const cells = week.map(day => {
            const isOutsideMonth = !day.isCurrentMonth;
            const isWeekend = day.isWeekend;
            const classes = [];
            // В самой ячейке td класс weekend не нужен, если он не влияет на что-то кроме фона,
            // который уже переопределяется для .outside-month
            if (isOutsideMonth) {
                classes.push('outside-month');
            } else if (isWeekend) {
                 classes.push('weekend');
            }
            
            const classAttr = classes.length > 0 ? ` class="${classes.join(' ')}"` : '';

            if (isOutsideMonth) {
                return `                <td class="outside-month">${day.dayOfMonth}</td>`;
            }

            let dutyDiv = '';
            if (day.onDuty === ENGINEER_A) {
                dutyDiv = `<div class="duty-yegor">${ENGINEER_A}</div>`;
            } else if (day.onDuty === ENGINEER_B) {
                dutyDiv = `<div class="duty-akhmet">${ENGINEER_B}</div>`;
            }
            
            return `                <td${classAttr}><span class="duty-date">${day.dayOfMonth}</span>${dutyDiv}</td>`;
        }).join('\n');
        return `            <tr>\n${cells}\n            </tr>`;
    }).join('\n');

    const body = `
        <tbody>
${bodyRows}
        </tbody>`;

    return `${styles}<div class="calendar-wrapper">
    <table class="duty-calendar">
        <caption>${caption}</caption>${head}${body}
    </table>
</div>`;
};

const CalendarGenerator: React.FC = () => {
    const [year, setYear] = useState<number>(new Date().getFullYear());
    const [month, setMonth] = useState<number>(new Date().getMonth());
    const [htmlOutput, setHtmlOutput] = useState<string>('');
    const [copySuccess, setCopySuccess] = useState<boolean>(false);

    const calendarData = useMemo(() => generateCalendarData(year, month), [year, month]);

    const generateAndSetHtml = useCallback(() => {
        const weeks: CalendarDay[][] = [];
        for (let i = 0; i < calendarData.length; i += 7) {
            weeks.push(calendarData.slice(i, i + 7));
        }
        const html = generateHtmlString(weeks, year, month);
        setHtmlOutput(html);
    }, [calendarData, year, month]);

    useEffect(() => {
        generateAndSetHtml();
    }, [generateAndSetHtml]);

    const handleCopy = () => {
        navigator.clipboard.writeText(htmlOutput).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    };

    const calendarWeeks: CalendarDay[][] = useMemo(() => {
         const weeks: CalendarDay[][] = [];
        for (let i = 0; i < calendarData.length; i += 7) {
            weeks.push(calendarData.slice(i, i + 7));
        }
        return weeks;
    }, [calendarData]);

    return (
        <div className="space-y-8">
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label htmlFor="month-select" className="block text-sm font-medium text-slate-700 mb-1">Месяц</label>
                        <select id="month-select" value={month} onChange={e => setMonth(parseInt(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
                            {MONTH_NAMES.map((name, index) => (
                                <option key={index} value={index}>{name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="flex-1">
                        <label htmlFor="year-input" className="block text-sm font-medium text-slate-700 mb-1">Год</label>
                        <input id="year-input" type="number" value={year} onChange={e => setYear(parseInt(e.target.value))} className="w-full p-2 border border-slate-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-semibold mb-4 text-slate-800">Предпросмотр</h2>
                <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <CalendarPreview calendarData={calendarWeeks} />
                </div>
            </div>

            <div>
                 <h2 className="text-2xl font-semibold mb-4 text-slate-800">HTML Код</h2>
                <div className="relative">
                    <textarea readOnly value={htmlOutput} className="w-full h-96 p-4 font-mono text-sm bg-slate-900 text-slate-100 rounded-md border border-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"></textarea>
                    <button onClick={handleCopy} className={`absolute top-3 right-3 px-4 py-2 text-sm font-semibold rounded-md transition-colors ${copySuccess ? 'bg-green-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                        {copySuccess ? 'Скопировано!' : 'Копировать'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CalendarGenerator;