
import { ENGINEER_A, ENGINEER_B } from './constants';

export type Engineer = typeof ENGINEER_A | typeof ENGINEER_B;

export interface CalendarDay {
  date: Date;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isWeekend: boolean;
  onDuty: Engineer | null;
}
