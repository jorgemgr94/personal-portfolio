import { DateTime } from 'luxon';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const getToday = () => DateTime.now().toISODate();
const getBuildDate = () => process.env.NEXT_PUBLIC_BUILD_DATE!;

/**
 * Today's date in ISO format, in the visitor's time zone.
 * The pages are static, so React first needs the date they were built with;
 * right after loading it switches to the current one.
 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, getToday, getBuildDate);
}
