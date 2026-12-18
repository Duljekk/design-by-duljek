---
title: Designing GetHired, an AI career prep app for Gen Z job seekers
date: 2026-12-15
description: An all-in-one career assistant for students and fresh graduates, designed with Design Thinking and awarded 2nd place out of 40+ teams at the USU CodeFest UI/UX competition.
tags: ['Case study', 'UX research']
draft: false
---

**Client:** USU CodeFest · **Year:** 2025 · **Services:** UI/UX Design (Competition)

An all-in-one career assistant designed for students and fresh graduates. GetHired blends AI-powered insights, interactive learning paths, and gamification to guide users from resume-building to job offers, wrapped in a sleek, minimalist and modern interface.

## Method: Using Design Thinking to shape meaningful experiences

Design Thinking was chosen to ensure the solution stays human-centered, solving real user needs through iterative problem-solving. This method helped us empathize with job seekers, define clear pain points, ideate meaningful features, and test solutions effectively. By focusing on user perspectives at every stage, we aimed to build a product that is not only functional but truly impactful.

![The five Design Thinking phases, Empathize, Define, Ideate, Prototype and Test, with arrows looping back between them](../../assets/blog/gethired-design-thinking.webp "The Design Thinking framework")

## The process: Empathize

In the empathize phase, we focused on uncovering real pain points behind the high unemployment rate among Gen Z. We chose this problem due to its urgency and personal relevance to many fresh graduates navigating the early stages of their careers. To build a user-centered foundation, we conducted interviews with individuals who matched the target demographic.

One of the key interviews was conducted with Wisnuyasha, a recent graduate actively seeking job opportunities. Despite having strong technical skills, he faced several challenges that many Gen Z job seekers also experience. From applying through countless platforms to not receiving any feedback from recruiters, his journey highlighted a deeper frustration and uncertainty in the job search process.

![Video call interview with Wisnuyasha, a recent graduate looking for work](../../assets/blog/gethired-interview.webp "Interview session with Wisnuyasha")

The interview revealed specific pain points, including the need to constantly check multiple job platforms, which felt overwhelming and inefficient. He also struggled with a lack of personalized interview training, relied on a single CV for all applications, and felt unconfident during interviews. Interestingly, he mentioned frequently using tools like ChatGPT to refine his CV, draft interview scripts, and guide his overall job search, underscoring a growing trend among Gen Z to lean on AI for career support. These insights became crucial for shaping GetHired's core features.

![Eleven sticky notes in Indonesian listing pain points from the interview, such as using one CV for every opening, checking LinkedIn daily, and never getting feedback from HR](../../assets/blog/gethired-pain-points.webp "Key pain points mapped for deeper insight")

## Next steps: Define

### User Persona

After mapping out the pain points gathered during the interview phase, we moved forward by creating a [User Persona](https://drive.google.com/drive/folders/1gz4oVCpUk5-5Fe2DdN6j9zEMOKeHTNNF?usp=sharing) to represent our target audience more clearly and empathetically. This helped us humanize the data and keep user needs at the center of every design decision.

![User persona for Wisnuyasha, a 22-year-old IT fresh graduate, with his bio, core needs, frustrations, and behavior and insights](../../assets/blog/gethired-persona.webp "One of the two user personas created to represent our target users")

The persona above is built on Wisnuyasha: a 22-year-old Information Technology fresh graduate looking for an internship or job. He takes courses and practices coding regularly, and he already uses AI in his search. Each part of the persona later pointed us toward a feature:

- **Core needs:** land a tech job or internship through an efficient process, raise his chances of passing technical and HR interviews, and build knowledge, a portfolio and certifications as added value.
- **Frustrations:** manually checking several platforms every day, sending the same CV everywhere, getting ghosted with no feedback from HR, and too little interview practice.
- **Behavior and insights:** uses ChatGPT to write interview scripts, wants job openings tracked automatically across platforms and social media, and is drawn to gamification that analyzes his skills and keeps him motivated.

### Affinity Diagram

To organize and make sense of the pain points, we developed an [Affinity Diagram](https://drive.google.com/file/d/1JdR5-Pnkk9fzygd1YyGUtf_P2saiGJ0q/view?usp=sharing), grouping similar challenges and uncovering key themes. This step clarified which issues were most pressing and revealed potential areas of opportunity. The notes settled into six themes:

- **Job information and platform access:** openings scattered across LinkedIn, Glints and other platforms, with listings that don't always match the user's field.
- **CV and document preparation:** one CV sent to every opening, and constant revisions based on other people's feedback.
- **Interview preparation and experience:** nerves, little practice, and no feedback from HR to learn from.
- **Skill building and learning:** wanting help to find weak spots and get recommended courses or exercises.
- **Gamification and skill analysis:** interest in game mechanics and strength and weakness analysis to stay consistent.
- **Mindset, confidence and expectations:** confidence that swings with preparation, and fear of failure as the biggest challenge.

![Affinity diagram in Indonesian grouping interview notes into six themes, from job information and platform access to mindset, confidence and expectations](../../assets/blog/gethired-affinity-diagram.webp "Affinity diagram grouping pain points into six themes")

### How Might We questions

With clearer patterns in hand, we crafted a focused problem statement to guide the next stages. We then translated this into several How Might We (HMW) questions, setting the stage for ideation by opening up possibilities for a broad range of creative, user-centered solutions:

1. How might students and fresh graduates who are planning their careers get guidance and validation of their career direction through AI-based mentoring and guidance?
2. How might students and fresh graduates who are not yet used to recruitment processes improve their interview skills through interactive practice and simulations?
3. How might students and fresh graduates who actively use many platforms access trusted, relevant job openings through one integrated app?
4. How might students and fresh graduates build CVs that fit what each opening needs, with templates, smart AI guidance, and CV analysis and optimization?
5. How might job and internship seekers stay motivated and consistent in their career preparation, with a system that analyzes their skills, shows their progress and keeps them motivated?

Each question traces back to the research: the persona's frustrations with scattered platforms, generic CVs and too little interview practice, and the affinity themes around learning, skill analysis and staying motivated.

## Developing solutions: Ideate

In the ideation phase, we began answering the How Might We questions by proposing six key features aimed at solving the identified user pain points:

1. AI Career Coach (Virtual Career Chatbot Assistant)
2. Mock Interview AI with real-time Feedback
3. AI-powered CV Analysis & Optimization
4. Career Roadmap & Quiz
5. Challenges & Achievements with Gamification
6. Integrated Job Board & Internship Finder

Each feature was crafted to support Gen Z users through every step of their job-seeking journey.

Once the core features were defined, we moved on to mapping out the [User Flow](https://drive.google.com/file/d/1YaZtoHpnNjUsW7j3bggR9bWRzUlqubUb/view?usp=sharing), ensuring a seamless journey from onboarding to goal completion. This was followed by creating an [Information Architecture](https://drive.google.com/file/d/1ueGbz4hcjo0WHO3vVZE1KWwwhhxTWVqy/view?usp=sharing) to organize the app's structure and content in a logical and intuitive way.

### User Flow

Every journey starts with one check: does the user already have an account? New users go through registration and a short onboarding, while returning users log in. Both paths land on the Homepage, which works as a hub that branches into the six features:

- **AI Career Coach:** get action recommendations or chat directly with the coach.
- **Job Board:** browse the job list, save jobs for later, apply, and see every job already applied to.
- **CV Analysis & Optimizer:** upload a CV and receive analysis results and feedback, then jump back into the job list.
- **Mock Interview:** run a simulated interview with an HR or user interviewer, then review the results and feedback.
- **Career Roadmap:** first-time users take a pre-test quiz, while others go straight to the regular quizzes. Both lead to a score, feedback and a personalized career roadmap.
- **Challenges & Achievements:** complete challenges, then exchange the points earned for a reward.

Every branch ends at the same finish point, so users always know when a task is done.

![User flow from start through an account check, registration or login, to the homepage and the six feature branches that all end at a single finish point](../../assets/blog/gethired-user-flow.webp "GetHired user flow")

### Information Architecture

The architecture is split into a public layer and the app itself. The public layer holds the landing page (hero banner with a sign-up CTA, GetHired's advantages, and a short feature overview) alongside the login and register forms. Everything after sign-in lives under the Dashboard, which groups the six features into their own sections:

- **AI CV Review:** CV upload, target position input, analysis results, and a CTA to search for jobs based on the personalized CV.
- **Job Board & Tracker:** available positions, saved jobs with a short description, and applied jobs. Each job's detail page shows the position, description, platform, salary range, location, company, job preference and job type, followed by an apply CTA.
- **AI Career Coach:** question recommendations and the chatbox.
- **Mock Interview:** setup (interview type, target company, position and position type), the interview itself with face and body detection plus an answer recap, then scoring, analysis and feedback.
- **Career Roadmap with Smart Gamification:** a quiz section (a pre-test on first use, then regular quizzes) and a results section showing the score, an analysis of weak areas, and the career roadmap.
- **Challenges & Achievements:** a progress page with weekly challenges, achievements, streaks and point claims, plus My Coupons and a point exchange where users pick their reward.

![Information architecture tree for GetHired, with the landing page, login and register leading into a dashboard of six feature sections](../../assets/blog/gethired-information-architecture.webp "GetHired information architecture")

Keeping each feature as a self-contained section under one dashboard meant users never had to leave GetHired to move from preparing a CV to practicing an interview to applying for a job.

### Gamification with Octalysis

To keep users consistent over weeks of job hunting, we built the Challenges & Achievements feature on the [Octalysis framework](https://yukaichou.com/gamification-examples/octalysis-gamification-framework/) by Yu-kai Chou. Octalysis sorts what motivates people into eight core drives, so each mechanic we designed targets a specific one.

![The Octalysis framework: eight core drives arranged around an octagon, from Epic Meaning & Calling to Loss & Avoidance](../../assets/blog/gethired-octalysis.webp "The eight core drives of the Octalysis framework by Yu-kai Chou")

Four of those drives shaped GetHired's mechanics:

- **Streak:** apply to at least one job a day or the streak breaks. This uses *Loss & Avoidance*.
- **Weekly Challenges:** rotating tasks such as improving a CV or taking a mock interview. This uses *Scarcity & Impatience*, because the week runs out.
- **Achievements:** long-term goals that mark how far a user has come. This uses *Development & Accomplishment*.
- **Points and rewards:** points earned can be exchanged for rewards, such as a mock interview with an HR professional or a manual CV review. This uses *Ownership & Possession*.

Rewards that help with the job search itself keep the game from feeling like decoration.

### Crazy 8 sketches

To conclude the ideation phase, we translated our concepts into quick wireframe sketches using the [Crazy 8](https://drive.google.com/drive/folders/1b96IrQxPlQRkW5GZOiOwwcpeEpxyc4Wh?usp=sharing) method, in a session with my teammates Arfan and Harwinda. Each sketch was then analyzed and broken down to identify strengths, usability, and alignment with user needs. After thorough evaluation, we selected the most effective ideas to bring forward into the prototyping phase.

![Three teammates on a video call, each holding up a page of Crazy 8 wireframe sketches](../../assets/blog/gethired-crazy-8.webp "Post-Crazy 8 session with my team (Arfan and Harwinda)")

## The outcome: From ideas to interactive prototype

### Wireframe

After completing the ideation phase, we transformed the selected wireframe sketches into a cohesive [Low-Fidelity](https://drive.google.com/drive/folders/1ySqBg5c_E2xIDtQeRhR4PFeFHnY9eXhq?usp=sharing) mockup, serving as the foundation for the app's structure and flow. This let us settle the layout, hierarchy and navigation of each feature, following the user flow and information architecture, before moving on to visuals.

### High-Fidelity

To ensure consistency and visual clarity, we also developed a Design System and defined a clear Brand Identity for the GetHired app. In Figma, we built the screens with auto layout and reusable components, so a change to one button or card carried across every page.

With the groundwork in place, the Low-Fidelity mockups were elevated into a polished High-Fidelity design, visually aligned with the brand and enhanced with refined UI components. These screens were then fully connected, resulting in an Interactive Prototype that showcases the intended experience and functionality of the app. To make the prototype feel closer to a real product, we also used Figma variables to add small pieces of logic to it. You can explore the [GetHired Prototype here](https://www.figma.com/proto/1q0QCtYkpqP4O4NpZGXH6q/Design-Codefest-Tim-Bismillah-Naik-Haji?page-id=1%3A7&node-id=249-6741&starting-point-node-id=249%3A6741&t=BQCUEMuePApyVrcJ-1).

## The final: From finalist to 2nd place

CodeFest 001 was organized by BEM Fasilkom-TI of Universitas Sumatera Utara (USU), and its UI/UX track drew more than 40 teams from across Indonesia, including teams from UI, UB and ITB. The competition ran in two stages: a proposal round, then a final round for the shortlisted teams to design and present their prototype.

Our proposal made the cut, and we were the only team from ITS in the final. From there we had to turn the proposal into a working prototype before the deadline, then present GetHired to the judges over Zoom. We were the last team to present, and we got the fewest questions of any team.

When the results came in, GetHired took 2nd place. We finished just 1.8 points ahead of an ITB team with a former Gemastik gold medalist among its members.

<!--
## Behind the scenes

A few things that didn't make it into the proposal:

- **The team name is a prayer.** We called ourselves *Bismillah Naik Haji*, roughly "In the name of God, off to Hajj", hoping every member gets to make the pilgrimage soon.
- **It started over the holidays.** Brainstorming began in early January during the semester break. We had several ideas worth developing, and in the end we all agreed to build on Arfan's.
- **Praying from the Holy Land.** While Arfan and I mapped the user flow, Harwinda was away on umrah and spent it praying for our entry, knowing that winning a competition before graduating was on my wishlist.
- **Thesis by day, Figma by night.** Arfan and I were in our final semester, so the competition shared our time with our theses, and late nights became normal.
- **A laptop casualty.** Midway through the design phase, Harwinda's touchscreen laptop broke. The repair shop wouldn't touch it and the service center needed a month, so a new laptop it was.
- **Six hours for one page.** Harwinda spent six hours straight, from midnight to 6 a.m., working out the variable logic for a single page of the prototype. It worked.
- **A cafe for an office.** When we needed to work side by side, we took over a table at Kirei, a cafe, and designed there together.
- **A last-minute extension.** We pushed to finish before the deadline, and in its final moments the deadline was extended. We used the extra time to fix bugs in a prototype whose connections had grown into a spider web.
- **The interviewee fit the brief.** Wisnuyasha, our key interviewee, was himself a fresh IT graduate, and his answers gave us much of the research the rest of the project stood on.

Looking back, the biggest lesson is that a UI/UX competition is won in the research, not just the visuals: is the idea needed, is it urgent, is it unique, and does it actually solve the user's problem?
-->
