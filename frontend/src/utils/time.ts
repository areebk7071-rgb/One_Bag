export interface RelativeTimeResult {
  label: string;
  exactDate: string;
  isStale: boolean;
}

export function formatRelativeConfirmation(isoTimestamp: string): RelativeTimeResult {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) {
    return {
      label: 'Confirmation unavailable',
      exactDate: '',
      isStale: true,
    };
  }

  const diffMs = Math.max(0, Date.now() - parsed.getTime());
  const diffMins = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  let label: string;
  if (diffMins < 1) {
    label = 'Confirmed just now';
  } else if (diffMins === 1) {
    label = 'Confirmed 1 min ago';
  } else if (diffMins < 60) {
    label = `Confirmed ${diffMins} mins ago`;
  } else if (diffHours === 1) {
    label = 'Confirmed 1 hour ago';
  } else if (diffHours < 24) {
    label = `Confirmed ${diffHours} hours ago`;
  } else if (diffDays === 1) {
    label = 'Confirmed 1 day ago';
  } else if (diffDays < 30) {
    label = `Confirmed ${diffDays} days ago`;
  } else {
    const months = Math.floor(diffDays / 30);
    label = months === 1 ? 'Confirmed 1 month ago' : `Confirmed ${months} months ago`;
  }

  const exactDate = parsed.toLocaleString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return {
    label,
    exactDate,
    isStale: diffDays >= 7,
  };
}
