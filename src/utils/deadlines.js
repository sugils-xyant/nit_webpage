function parseDeadlineDate(dateStr) {
  const rangeMatch = dateStr.match(/^(\d+)[–—-](\d+)\s+(.+)$/);
  if (rangeMatch) {
    const [, startDay, , rest] = rangeMatch;
    const parsed = Date.parse(`${startDay} ${rest}`);
    return Number.isNaN(parsed) ? null : new Date(parsed);
  }

  const parsed = Date.parse(dateStr.replace(/[–—]/g, "-"));
  return Number.isNaN(parsed) ? null : new Date(parsed);
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function getDaysUntilDeadline(deadlineDate) {
  if (!deadlineDate) return null;

  const diffMs = startOfDay(deadlineDate) - startOfDay(new Date());
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDaysRemaining(days) {
  if (days === null || days === undefined) return "";

  if (days > 1) return `${days} days remaining`;
  if (days === 1) return "1 day remaining";
  if (days === 0) return "Due today";
  return "In progress";
}

export function getUpcomingMilestone(dates) {
  const index = getNextDeadlineIndex(dates);
  const item = dates[index];
  const parsed = parseDeadlineDate(item.date);
  const daysRemaining = getDaysUntilDeadline(parsed);

  return {
    index,
    item,
    parsed,
    daysRemaining,
  };
}

export function getNextDeadlineIndex(dates) {
  const now = new Date();
  let nextIndex = dates.length - 1;

  for (let i = 0; i < dates.length; i += 1) {
    const parsed = parseDeadlineDate(dates[i].date);
    if (parsed && parsed >= now) {
      nextIndex = i;
      break;
    }
  }

  return nextIndex;
}
