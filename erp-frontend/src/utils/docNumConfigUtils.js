import moment from 'moment';

export const replaceDatePlaceholders = (template) => {
  if (!template) {
    return '';
  }

  const currentDate = moment();

  return template.replace(/\[([^\]]*)\]/g, (match, p1) => {
    switch (p1) {
      case 'YYYY':
        return currentDate.format('YYYY'); // Full Year
      case 'MM':
        return currentDate.format('MM'); // Month
      case 'DD':
        return currentDate.format('DD'); // Day
      case 'YYYY-MM':
        return currentDate.format('YYYY-MM'); // Year and Month
      case 'YYYY-MM-DD':
        return currentDate.format('YYYY-MM-DD'); // Year, Month, and Day
      case 'YYYY-QQ':
        return `Q${Math.ceil((currentDate.month() + 1) / 3)}`; // Year and Quarter
      case 'YYYY-WW':
        return currentDate.format('YYYY-[W]WW'); // Year and Week
      case 'YYYY-DDD':
        return currentDate.format('YYYY-DDD'); // Year and Day of Year
      case 'YY':
        return currentDate.format('YY'); // Two-digit Year
      case 'MMM':
        return currentDate.format('MMM'); // Abbreviated Month Name
      case 'MMMM':
        return currentDate.format('MMMM'); // Full Month Name
      case 'dddd':
        return currentDate.format('dddd'); // Full Day Name
      case 'ddd':
        return currentDate.format('ddd'); // Abbreviated Day Name
      case 'HH':
        return currentDate.format('HH'); // Hour
      case 'mm':
        return currentDate.format('mm'); // Minutes
      case 'ss':
        return currentDate.format('ss'); // Seconds
      default:
        return match; // For unmatched placeholders, return the original match
    }
  });
};

// Function to initialize seq_starts with leading zeros
export const padWithLeadingZeros = (seq_starts, seq_length) => {
  return seq_starts.toString().padStart(seq_length, '0');
};
