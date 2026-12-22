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
  },
  {
    image:   'announcements/Elijah.png',
    title:   '🌟 Recognition Spotlight: Way to Go, Elijah! 👏',
    message: `Team, let's give a big round of applause to Elijah! 🎉👏

Elijah recently received a special recognition from a Cast Member for his outstanding service. His patience, professionalism, and willingness to go the extra mile turned a frustrating experience into a truly #RemarkableCX moment! 🌟

This recognition was also highlighted by our Global Service Desk Director, J. Angelo Isaac.

Congratulations, Elijah! 🎉 Your dedication and excellent service truly deserve to be recognized. Keep up the amazing work!

Let's continue making every interaction count, team! 💙✨`,
    posted:  '2026-12-15',
    start:   '2026-12-15',
    end:     '2026-12-31'
  },
   {
    image:   'announcements/WFH Holiday.jpeg',
    title:   '📢 Important Update: Holiday Work-From-Home (WFH) Arrangement (Dec 21 – Jan 4)',
    message: `Hi Team,

In light of the holiday season, we will be transitioning to a temporary Work-From-Home (WFH) arrangement starting Monday, December 21, with everyone expected to return to the office on Monday, January 4.

As we transition to remote work for this period, please keep these essential operational requirements in mind:

Strict SOP Adherence: All established standard operating procedures must be strictly followed.
Zero Background Noise: Maintain a quiet, professional remote workspace to uphold our quality of service.
Full Availability: Stay responsive, punctual, and fully accountable during your scheduled shifts.
Service Standards: Our commitment to our customers and operational metrics remains unchanged.

Thank you all for your hard work and dedication throughout the year. Have a wonderful, safe, and restful festive season!

Happy Holidays! 🎄✨`,
    posted:  '2026-12-19',
    start:   '2026-12-19',
    end:     '2027-01-04'
  },
  {
    image:   'announcements/Holiday CWD Notice.jpeg',
    title:   '🎄 CRITICAL WORKING DAYS 🎄',
    message: 'Let's Keep the Service Desk Running This Holiday Season! 💙
📅 December 24, 25, 30 & 31, 2026
📅 January 1, 2027
 
⚠️ A Few Friendly Reminders
✅ Attendance matters! Let's make sure we have enough people to support our users during the holidays.
📋 Plan ahead! Please do your best to avoid unexpected absences or being late.
🩺 Not feeling well or have an emergency? We understand that unexpected things happen. If you're able to work, please consider using your WFH privilege to help avoid unnecessary absences.
📝 Just a heads-up! Absences without a valid reason or supporting documents may need to be reviewed and documented based on our attendance guidelines.
🤝 Let's help each other out! Every person counts, especially during these critical days.
 
💙 A Little Thank You!
We know everyone wants to enjoy the holidays with family and friends, and we really appreciate your effort and commitment to keeping things running smoothly.
 
🎄 And on a lighter note... "Let's just say holiday shifts aren't all that bad, especially when payday comes around. 😄💰"
 
Thank you for showing up and doing your part, Team! Let's finish the year strong and welcome the new year together! 💪
 
🎉 Happy Holidays, everyone! 🎄✨',
    posted:  '2026-12-22',
    start:   '2026-12-22',
    end:     '2027-01-01'
  }
];
