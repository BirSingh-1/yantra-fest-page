# Yantra '27

Landing page for Yantra '27, the annual tech fest of the CSE department
(12-13 March 2027). It is a static site: plain HTML, one stylesheet and a
small JS file. No frameworks, no build step.

The source is on GitHub: https://github.com/BirSingh-1/yantra-fest-page.

## Running it locally

Just open `index.html`, or serve the folder if you want a proper URL:

    python -m http.server 8000

Then visit http://localhost:8000.

## Sections

The page has six sections: hero, events, schedule, registration, sponsors and footer.

## Folder layout

    assets/   logo, favicon and sponsor logos (SVG)
    css/      style.css, the only stylesheet
    js/       main.js, nav toggle + countdown

## Notes

- The countdown target is `FEST_START` in `js/main.js`. Change it if the
  dates move.
- Since there is nothing to build, the folder can go on GitHub Pages as it is.
- Event times are made up until the council confirms the final schedule.
- The signup form validates the fields and saves entries in localStorage;
  nothing is sent to a server yet.

## FAQ

**Do I need to register for every event?**
Yes, but one form is enough. Mention the event and we will add you to the list.

**Is food included?**
Lunch is included for registered participants on both days.

**Can first years take part?**
Yes. The Code Sprint has a separate first year leaderboard.

## Credits

Written by Bir Mahinder Singh for the UCS745 (Cloud and DevOps) lab assignment.
The logos are placeholders drawn as SVG, so there are no licensing issues.
