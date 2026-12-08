/* =====================================================================
   ANNOUNCEMENTS  (edit this file only - no need to touch index_Agent.html)

   To add one:
     1. PICTURE announcement: save the picture in the "announcements" folder next to
        index_Agent.html (JPG or PNG, ideally under 1 MB).
        TEXT announcement: no picture needed - just leave "image" out (or '').
     2. Add a block like the ones below at the TOP of the list (newest first).
     3. Upload announcements.js (and the picture, if any) to your site.

   image   : picture path, e.g. 'announcements/anton-level2.jpg'
             OPTIONAL - leave it out for a text-only announcement (shown as a card with
             a blue edge, title + message only)
   title   : headline shown on the card
   message : text shown on the card ('' for none). For several lines use backticks `like this`
             and press Enter between lines - the line breaks are kept.
   posted  : the day it was posted, YYYY-MM-DD. The red "NEW" alert (top of Agent
             Summary + the pill on the Announcements menu) shows for 3 days from
             this date. If left out, the alert uses "start" instead. If both are
             blank, the announcement still shows in the Announcements tab but
             there is no NEW alert.
   start   : first day it shows, YYYY-MM-DD   ('' = right away)
   end     : last day it shows,  YYYY-MM-DD   ('' = never expires)
   ===================================================================== */
const PICTURE_ANNOUNCEMENTS = [
  {
    /* TEXT announcement - no picture */
    title:   'Dispute Deadline: 2 Weeks After Month-End',
    message: `📢 Hi Team,

Just a heads-up! ⏰

Starting today, all disputes in the Agent Portal must be submitted within 2 weeks after the end of the month in which the incident occurred. After the deadline, the Dispute button will be disabled and will show 🔒 Dispute Closed.

This applies to:

🕒 Log-in / Log-out Disputes
⏱️ Lost Hours (Short Hours) Disputes
🔄 Misroute Disputes

Examples:

📅 November incidents can be disputed until December 14
📅 December incidents can be disputed until January 14

✅ Please review your schedules, hours, and misroutes regularly and submit any disputes as soon as possible.

⚠️ Once the deadline has passed, disputes can no longer be submitted through the Agent Portal.

ℹ️ Disputes that have already been submitted and are currently Pending, Approved, or Rejected will not be affected.

Thank you! 🙌`,
    posted:  '2026-12-08',
    start:   '2026-12-08',
    end:     ''
  },
  {
    image:   'announcements/BackgroundNoise.jpg',
    title:   'WFH Expectations!',
    message: 'Background Noise and Audio Quality',
    posted:  '',
    start:   '',
    end:     ''
  },
  {
    image:   'announcements/NewL2Specialist.png',
    title:   'Congratulations to our New L2 Specialist!',
    message: 'Celebrating your advancement to Level 2.',
    posted:  '',
    start:   '',
    end:     ''
  },
  {
    image:   'announcements/CWDNov30.png',
    title:   '📢 Attendance Advisory: Critical Working Day',
    message: 'Please be advised that Monday, November 30, 2026 (Bonifacio Day) has been designated as a Critical Working Day due to the holiday falling immediately after a weekend.',
    posted:  '2026-11-27',
    start:   '2026-11-27',
    end:     '2026-12-01'
  }
];
