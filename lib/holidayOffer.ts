// Holiday campaign settings for /promo-quote (BookingForm theme="holiday").
// spotsLeft: set a real number as spots get booked to show the "Only X of Y spots left" bar;
// leave it null and the bar is hidden (only the countdown shows), so the counter is never made up.
export const HOLIDAY_OFFER: {
  discount: string;
  totalSpots: number;
  spotsLeft: number | null;
  endsAt: string;
  timings: { label: string; dates: string; note: string }[];
} = {
  discount: '20%',
  totalSpots: 20,
  spotsLeft: null,
  // Offer closes at the end of New Year's Eve, Eastern Time
  endsAt: '2026-12-31T23:59:00-05:00',
  // Step 3 choices; the label is sent to the webhook as `preferredTiming`
  timings: [
    { label: 'Before Christmas', dates: 'Dec 15 - 23', note: 'Guest-ready' },
    { label: "Before New Year's", dates: 'Dec 26 - 31', note: 'Most popular' },
    { label: 'New Year Reset', dates: 'From Jan 2', note: 'Fresh start' },
  ],
};
