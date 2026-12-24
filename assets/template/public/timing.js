// Shared by the itinerary audit and the browser. Durations are in minutes.
export function minutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  return Number(value.slice(0,2))*60 + Number(value.slice(-2));
}
export function timeOf(value) {
  const m = ((value % 1440) + 1440) % 1440;
  return [Math.floor(m/60), m%60].map(v => String(v).padStart(2,'0')).join(':');
}
export function budget(leg, mode) {
  const route = leg.estimates?.[mode];
  if (!route?.checkedAt || !Number.isFinite(route.minutes) || route.minutes < 0 ||
      !Number.isInteger(leg.bufferMinutes) || leg.bufferMinutes < 0) return null;
  const ride = Math.ceil(route.minutes), buffer = leg.bufferMinutes;
  return {ride, buffer, required:ride + buffer};
}
export function compare(leg, departure, mode) {
  const costs = budget(leg, mode), start = minutes(departure), target = minutes(leg.arriveBy);
  if (!costs || start === null || target === null) return null;
  const arrival = start + costs.ride, margin = target - arrival;
  return {...costs, mode, arrival, margin, spare:margin-costs.buffer, latest:target-costs.required};
}
export function outcome({margin, spare}) {
  if (margin < 0) return '预计晚到 ' + -margin + ' 分钟';
  if (spare < 0) return '缓冲差 ' + -spare + ' 分钟';
  return spare ? '缓冲外余 ' + spare + ' 分钟' : '刚好留足缓冲';
}
export function arrivalText(result) {
  return (result.arrival >= 1440 ? '次日 ' : '') + timeOf(result.arrival);
}
