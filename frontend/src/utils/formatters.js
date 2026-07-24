/**
 * Formats a timestamp (in milliseconds or Date object) into a localized readable date string.
 * Example: "Oct 24, 2026, 06:15 PM"
 */
export const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  const date = new Date(timestamp);
  
  // Return 'Invalid Date' if parsing failed
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};
