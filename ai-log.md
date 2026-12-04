# AI Log

## Entry 1: Dec 1, 2026
- **User story:** All (US1 Internship Finder, US2 Skill Match and Gap Analysis, US3 E-Portfolio Manager)
- **What I asked:** I gave Claude my SkillMap project description (problem, solution, features, pages) and asked it to build the app.
- **What the AI suggested:** A single `skillmap.html` file with six pages: Login, Dashboard, Internship Finder, Skill Match, E-Portfolio and Profile. It uses 10 sample internships, calculates the match as matched skills divided by required skills, and saves data in localStorage.
- **What I changed or rejected, and why:** I kept the single-file design because it needs no setup and is easy to put on GitHub Pages. I accepted the sample internships and starter profile as placeholder data, since the app has no backend.
- **How I tested it:** I opened the published page and checked that the pages load and the Internship Finder shows listings with match percentages (AC1.1).
- **What I learned:** The match percentage is the number of matched skills divided by the number of required skills, times 100.

## Entry 2: Dec 1, 2026
- **User story:** Project documentation (README)
- **What I asked:** I asked Claude to turn my project description into a README.md, then to fill in my class README template.
- **What the AI suggested:** A README with Problem, Target Users, Solution, Main Feature, Pages, Team and Live Link. It used five pages and dropped the Cart or Subscription page because SkillMap has no purchases.
- **What I changed or rejected, and why:** I accepted dropping the Cart page because the app has no buying or subscribing. I left Team and Live Link as placeholders until I add my teammates and my GitHub Pages link.
- **How I tested it:** I compared the Pages list in the README with the pages in the app, and all five exist.
- **What I learned:** A README should list only the pages and features the app really has.

## Entry 3: Dec 1, 2026
- **User story:** US1, US2, US3 (acceptance criteria)
- **What I asked:** I asked Claude to write acceptance criteria for three user stories, first in a simple format, then in my instructor's Given/When/Then template.
- **What the AI suggested:** Three features with three criteria each, including a "what if it goes wrong" case for each story: no search results, a 0% match, and an empty or duplicate skill.
- **What I changed or rejected, and why:** I rejected the saved `.md` files because I only wanted text to copy and paste. I kept the three-criteria-per-story version because each story needs a failure case.
- **How I tested it:** I read each criterion and checked it against what the app does. AC1.1 to AC1.3 and AC2.1 to AC2.3 match the code. AC2.1 gives 40% with the starter skills HTML and CSS.
- **What I learned:** A good acceptance criterion can be tested by a classmate and marked pass or fail.

## Entry 4: Dec 1, 2026
- **User story:** US3: E-Portfolio Manager
- **What I asked:** I asked Claude for the true answer, meaning to check the acceptance criteria against the code.
- **What the AI suggested:** It found that my criteria said skills can be edited, but the app only lets you add and remove skills. Projects, certificates and achievements can be added, edited and removed.
- **What I changed or rejected, and why:** I changed the US3 wording and the README E-Portfolio line to match the real app. I did not add skill editing to the code, because add and remove is enough for this version.
- **How I tested it:** I checked AC3.1 to AC3.3 against the code: entries are saved in the browser, match percentages update when skills change, and an empty or duplicate skill is ignored.
- **What I learned:** Documentation can claim more than the app does, so I should check every criterion against the real app.

## Entry 5: Dec 1, 2026
- **User story:** Project documentation (project summary)
- **What I asked:** I asked Claude to fill in my Problem, Target Users, Solution, Main Feature, Pages, Team and Live Link template for SkillMap.
- **What the AI suggested:** A project summary that matches the README. It marked the Cart page "Not applicable" and used the published page as the live link, with a warning that the link is private until shared.
- **What I changed or rejected, and why:** I will replace the Claude link with my GitHub Pages link because the Claude link is private until shared. I left the Team names blank until I add them.
- **How I tested it:** I checked that the problem, solution and pages in the summary are the same as in the README.
- **What I learned:** A live link only works for others after the page is published or shared.
