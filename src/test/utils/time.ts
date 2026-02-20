import { format } from 'date-fns';

export function humanTimestamp(d = new Date()): string {
  return format(d, 'MM/dd/yyyy_h:mma');
}
