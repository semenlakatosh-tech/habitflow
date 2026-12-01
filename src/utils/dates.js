export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(date, count) {
  const result = new Date(date);
  result.setDate(result.getDate() + count);
  return result;
}

export function getStreak(doneDates) {
  let day = new Date();

  if (!doneDates.includes(toDateKey(day))) {
    day = addDays(day, -1);
  }

  let streak = 0;
  while (doneDates.includes(toDateKey(day))) {
    streak++;
    day = addDays(day, -1);
  }

  return streak;
}

export function getLongestStreak(doneDates) {
  const sorted = [...doneDates].sort();
  let longest = 0;
  let current = 0;

  for (let i = 0; i < sorted.length; i++) {
    const previous = addDays(new Date(sorted[i]), -1);
    if (i > 0 && toDateKey(previous) === sorted[i - 1]) {
      current++;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
  }

  return longest;
}
