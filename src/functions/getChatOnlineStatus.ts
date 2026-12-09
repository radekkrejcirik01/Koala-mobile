import moment from 'moment/moment';

// The exact time, dated like the chat separators
function getLastSeenTime(time: number): string {
  const local = moment.unix(time);
  const localHour = local.format('HH:mm');

  // Just went offline, the time would read as if still online
  if (moment().diff(local, 'seconds') < 45) {
    return 'a few seconds ago';
  }
  if (local.isSame(moment(), 'day')) {
    return `today at ${localHour}`;
  }
  if (local.isSame(moment().subtract(1, 'days'), 'day')) {
    return `yesterday at ${localHour}`;
  }
  if (local.isAfter(moment().subtract(6, 'days').startOf('day'))) {
    return `${local.format('ddd')} at ${localHour}`;
  }
  if (local.isSame(moment(), 'year')) {
    return `${local.format('D. M.')} at ${localHour}`;
  }
  return `${local.format('D. M. YYYY')} at ${localHour}`;
}

// Empty when the friend was never seen online
export function getChatOnlineStatus(online: boolean, time?: number): string {
  if (online) {
    return 'Online';
  }

  return time ? `Last seen ${getLastSeenTime(time)}` : '';
}
