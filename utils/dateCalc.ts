/**
 * TECHNICAL LEARNING FOR USER:
 * 
 * 1. Strict Typing (TypeScript Interfaces):
 *    - `DateDiff` interface defines the exact shape of our data object.
 *    - This prevents spelling mistakes (e.g. typing `year` instead of `years`) elsewhere in the app.
 * 
 * 2. Pure Functions:
 *    - `calculateExperience` is a "Pure Function". given the same input, it ALWAYS returns the same output.
 *    - It doesn't rely on global state (like current time) unless passed in.
 * 
 * 3. Date Object manipulation:
 *    - Dates in JS are tricky (0-indexed Months!). We manually parse strings to avoid subtle Timezone bugs.
 */

export interface DateDiff {

  years: number;
  months: number;
  days: number;
}

/**
 * Calculates the difference between two dates in Years, Months, and Days.
 * Treated as exclusive of the exact time, but since inputs are dates, it represents the span.
 * Note: Often for work experience, people count inclusive. 
 * e.g. Jan 1 to Jan 31.
 * Standard subtraction: Jan 31 - Jan 1 = 30 days.
 * If inclusive is true, we add 1 day to the result.
 */
// Normalizes days >= 30 into months, and months >= 12 into years.
export const normalizeDateDiff = (diff: DateDiff): DateDiff => {
  let { years, months, days } = diff;

  // Approximate normalization: 30 days = 1 month
  // This is standard for "Experience" approximations (like LinkedIn).
  if (days >= 30) {
    months += Math.floor(days / 30);
    days = days % 30;
  }

  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  return { years, months, days };
};

export const calculateExperience = (startStr: string, endStr: string, inclusive: boolean = false): DateDiff => {
  // Parse manually to avoid timezone issues with new Date("YYYY-MM-DD") which works in UTC
  // We want to treat the date literally as entered by the user.
  const parseDate = (str: string) => {
      const [y, m, d] = str.split('-').map(Number);
      return new Date(y, m - 1, d); // Month is 0-indexed in JS Date
  };

  const start = parseDate(startStr);
  const end = parseDate(endStr);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { years: 0, months: 0, days: 0 };
  }

  // Basic validation
  if (start > end) {
    return { years: 0, months: 0, days: 0 };
  }

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  // Adjust for inclusive (add 1 day)
  if (inclusive) {
    days++;
  }

  if (days < 0) {
    months--;
    // Days in previous month of the end date
    // new Date(year, month, 0) gives the last day of the previous month
    const copyEnd = new Date(end.getFullYear(), end.getMonth(), 0);
    days += copyEnd.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Initial result is strict (e.g. 0 months 30 days). 
  // We return it strict for Age calculation.
  return { years, months, days };
};

export const addExperiences = (diffs: DateDiff[]): DateDiff => {
  let years = 0;
  let months = 0;
  let days = 0;

  diffs.forEach(d => {
    years += d.years;
    months += d.months;
    days += d.days;
  });

  return normalizeDateDiff({ years, months, days });
};

// Formatter for strict usage (Age)
export const formatDateDiffStrict = (diff: DateDiff): string => {
  const parts = [];
  if (diff.years > 0) parts.push(`${diff.years} Year${diff.years > 1 ? 's' : ''}`);
  if (diff.months > 0) parts.push(`${diff.months} Month${diff.months > 1 ? 's' : ''}`);
  if (diff.days > 0) parts.push(`${diff.days} Day${diff.days > 1 ? 's' : ''}`);
  
  if (parts.length === 0) return "0 Days";
  return parts.join(', ');
};

// Formatter for Professional Experience (LinkedIn style)
// Rounds up days > 15 to a month, hides days.
export const formatDateDiffProfessional = (originalDiff: DateDiff): string => {
  // First normalize (30 days -> 1 month)
  let { years, months, days } = normalizeDateDiff(originalDiff);

  // LinkedIn-style rounding:
  // If we have substantial days (e.g. > 15), treat it as another month of experience.
  if (days > 15) {
     months++;
     days = 0;
     // Renormalize in case months became 12
     if (months >= 12) {
        years++;
        months = 0;
     }
  }

  const parts = [];
  if (years > 0) parts.push(`${years} Year${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} Month${months > 1 ? 's' : ''}`);
  
  // If strict 0, but we had days < 15, maybe show "Less than a month" or just "1 Month" if inclusive?
  // Let's stick to standard. If 0 Y 0 M, return days or "1 Month".
  if (parts.length === 0) {
      if (days > 0) return "1 Month"; // Minimum experience unit
      return "0 Months";
  }
  
  return parts.join(' '); // LinkedIn uses space, not comma (e.g. "2 Years 1 Month")
};

// Default export for backward compatibility if needed, but we prefer specific ones now.
export const formatDateDiff = formatDateDiffStrict;
