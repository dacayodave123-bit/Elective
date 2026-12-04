# Acceptance Criteria

### Feature: Internship Finder
US1: As a college student, I want to search and filter internship listings in one place so that I can find OJT opportunities without checking many sites.
- AC1.1: Given I open the Internship Finder, when the page loads, then I see every listing with its title, company, location, category, required skills and match percentage.
- AC1.2: Given I am on the Internship Finder, when I type "Figma" in the search box or pick a category or location, then only matching internships are shown.
- AC1.3: Given I search or filter for something with no results, when the list updates, then I see "No internships match these filters. Clear the search or pick another category."

### Feature: Skill Match and Gap Analysis
US2: As a college student, I want to see how well my skills match an internship so that I know if I'm ready to apply and what I still need to learn.
- AC2.1: Given my portfolio has HTML and CSS, when I select "Frontend Developer Intern" (which requires 5 skills), then I see a 40% match with HTML and CSS under matched skills.
- AC2.2: Given I selected an internship, when the page loads, then I see my missing skills listed separately, each with how many listings require it.
- AC2.3: Given none of my skills match an internship, when I select it, then I see 0%, "None" under matched skills, and every required skill under missing skills.

### Feature: E-Portfolio Manager
US3: As a college student, I want to add and remove my skills, and add, edit and remove my projects, certificates and achievements, so that my portfolio and skill matches stay accurate.
- AC3.1: Given I am on the E-Portfolio page, when I type a name and detail and click Add, then the new entry appears in that section and is still there after I reload the page.
- AC3.2: Given I add or remove a skill, when I open the Internship Finder or Skill Match page, then the match percentages reflect my updated skills.
- AC3.3: Given I leave the name field empty or type a skill I already have, when I click Add, then nothing is added and no duplicate appears.
