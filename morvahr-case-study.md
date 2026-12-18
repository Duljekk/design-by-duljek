# MorvaHR: Case Study (Design)

> An internal HR tool for daily check-in/out, leave requests and attendance monitoring, focused in scope and higher in craft.

**Case study flow:** Problem → Research → Brief → User Flow → Wireframes → Visual Direction → Design System → Final UI → Key Interactions → Reflection

---

## 1. Background

MorvaHR is an internal HR tool for daily check-in and check-out, leave requests, and attendance monitoring. Products such as Mekari Talenta already cover this, but they're built for every kind of company, so a small internal team ends up with more complexity than it needs. MorvaHR keeps the essentials and puts more care into the experience, with a visual standard closer to well-crafted consumer apps like Gojek than to typical local B2B tools.

---

## 2. Problem Statement

> **Employees** need a quick, reliable way to check in, check out and request leave, but current tools make these daily tasks slower and less certain than they should be.
>
> **HR admins** need a clear view of who is present, late, or on leave, but that information is spread across screens, exports and chat messages.

### How Might We

- HMW make daily check-in fast and certain?
- HMW let employees track their leave and attendance without asking HR?
- HMW help HR understand today's attendance at a glance?
- HMW keep the tool focused while raising its craft above typical local B2B software?

---

## 3. Research

### Approach

| Method | Purpose |
|---|---|
| Desk research | How HRIS products structure attendance, leave and payslips |
| Competitive review | Find friction in the core tasks (Mekari Talenta, Gadjian, BambooHR) |
| Visual benchmark | Set the quality bar (Adobe for the dashboard, Gojek and other superapps for mobile) |
| Informal team chats *(recommended)* | Check the assumptions below with 3–5 employees and 1–2 HR people |

### Competitive Review

| Area | Typical pattern | Opportunity |
|---|---|---|
| Navigation | Many modules an internal team never uses | Only Attendance, Leave, Payslip, Profile |
| Check-in | Several steps | One tap from the dashboard |
| Leave | Unclear status after submitting | Visible status and a notification |
| HR dashboard | Tables first | Today's summary first |
| Visual quality | Functional but dated | Clean and consistent, comparable to consumer apps |

### Proto-Personas *(assumption-based)*

**Raka, Employee:** wants to check in within seconds and trust that it was recorded. Finds leave requests tedious and has to ask HR for their status.

**Dinda, HR Admin:** starts each day checking who's in. Leave approvals arrive through chat, and she fixes missed check-outs by hand.

### Key Insights *(hypotheses)*

1. **Attendance is a daily habit**, so speed matters more than features.
2. **Employees need confirmation**, not just data.
3. **HR looks for exceptions**: who's late, who's absent, what's pending.
4. **Leave involves both sides.** It isn't finished until the employee knows the outcome.
5. **Polish builds trust**, which matters when attendance affects pay.

### Design Principles

| Principle | From insight | Where it shows up |
|---|---|---|
| One tap for the daily task | 1 | Check-In CTA on the Employee Dashboard |
| Always confirm | 2 | Status card, notifications |
| Exceptions first | 3 | HR Overview, Activity Feed |
| Close the loop | 4 | Request Leave → Approve Leave → notification |
| Focused scope, high craft | 5 | Small set of features, consistent visual system |

### Success Measures

- Check-in in 3 seconds or less
- Leave request submitted in under 1 minute
- HR can see today's attendance without filtering or exporting

---

## 4. Brief

Based on these insights, MorvaHR focuses on two portals with a deliberately small scope. The employee portal is mobile-first. The HR portal is desktop-first.

### Employee Portal

| Area | MVP |
|---|---|
| **Dashboard** | Today's check-in status, hours worked (today / this week), announcements, attendance log, latest payslip |
| **Check-In / Check-Out** | One-tap action, current time, confirmation; daily log history (date, time, duration) |
| **Leave** | Request leave (type, dates, reason), track status (Pending → Approved / Rejected) |
| **Pay Slip** | Monthly payslips with breakdown (base, allowances, deductions, tax & insurance, net pay), export as PDF |
| **Profile** | Personal info, bank account (with confirmation), emergency contact, profile photo |
| **Notifications** | Payslip available, check-in reminder, leave status, HR announcements |
| **Support** | Contact HR, FAQ / policies |

### HR Portal

| Area | MVP |
|---|---|
| **Dashboard** | Total employees, checked-in / late / absent today, activity feed with leave approvals, payroll summary |
| **Employees** | Add, edit, deactivate; view attendance and salary details |
| **Attendance** | View and filter by date / department, edit records, approve corrections |
| **Leave** | Approve or reject requests from the activity feed |
| **Payroll** | Upload payslips, edit salary components |
| **Reports** | Attendance and payroll reports, export by month or team |
| **Announcements** | Post company updates |
| **Settings** | Company profile, working hours, holiday calendar |

### Future / Nice-to-Have

- Geo-fencing, selfie or QR verification for check-in
- Offline check-in with sync
- Income trend chart on payslips
- Bulk employee upload via CSV, departments and roles
- Auto-generated payslips from attendance; accounting integration
- Scheduled announcements and push / email notifications
- Permission roles (Admin, HR, Finance)
- In-app chat or feedback form

### Technical Considerations

- Role-based access control
- Cloud storage for attendance and payslips
- Employee portal designed for one-handed use

---

## 5. User Flow

After login, the user goes to the **Employee Dashboard** or the **HR Dashboard** depending on their role.

### Employee Flow

- **Check-In / Check-Out** → confirmation
- **Request Leave** → Leave Form → Submit → status tracked until HR responds
- **Notifications** → open item / Mark all as read
- **Pay Slip** → Pay Slip Details → Export
- **Profile** → Edit Bank Account → Confirm

### HR Flow

- **Settings** → Add Holidays → Holiday Form · Edit Working Hours → Confirm
- **Employee** → Add / Edit → Employee Form · Deactivate → Confirm
- **Attendance** → Filter · Edit → Attendance Form
- **Leave** → Approve / Reject (from Activity Feed)
- **Announcements** → Add → Announcement Form
- **Payroll** → Upload Pay Slip
- **Report** → Export Report

Each flow returns to its dashboard when finished. Every Confirm step also has a Cancel path back to the previous screen.

### How the Two Portals Connect

| Action | Effect on the other side |
|---|---|
| Employee checks in / out | HR Activity Feed and Overview counts update |
| Employee requests leave | Appears in the HR Activity Feed for approval |
| HR approves / rejects leave | Employee notification; attendance marks the day as leave |
| HR edits working hours | Determines who counts as late; updates employee work hours |
| HR adds holidays | Holidays aren't counted as absences |
| HR uploads payslip | Employee notification and Latest Pay Slip card |
| HR posts announcement | Employee Announcement card and notification |
| HR deactivates employee | That account can no longer log in |

<!-- Insert flowchart image here -->

---

## 6. Wireframes

Low-fidelity versions of the key screens, each linked to a design principle:

- Employee Dashboard: *One tap for the daily task*
- Check-in confirmation: *Always confirm*
- Request Leave and leave status: *Close the loop*
- HR Dashboard: *Exceptions first*
- Approve Leave: *Close the loop*

<!-- Insert wireframes here -->

---

## 7. Visual Direction

| Reference | Used for | What we took |
|---|---|---|
| Adobe | HR dashboard (desktop) | Calm layouts that stay clear when they hold a lot of information |
| Gojek and other superapps | Employee portal (mobile) | One clear action per screen, instant feedback, thumb-friendly layout |

<!-- Insert moodboard here -->

---

## 8. Design System

- **Colour:** <!-- palette -->
- **Typography:** <!-- typeface and type scale -->
- **Spacing:** <!-- spacing scale -->
- **Core components:** buttons, cards, status badges, list items, form fields

<!-- Insert design system overview here -->

---

## 9. Final UI

The same key screens as the wireframes, so readers can see how each one evolved. Employee portal on mobile mockups; HR portal on desktop.

<!-- Insert final screens here -->

---

## 10. Key Interactions

- Check-in confirmation
- Leave status updating
- HR dashboard counts

<!-- Insert GIFs or prototype clips here -->

---

## 11. Reflection

- **Against the success measures:** <!-- what you observed -->
- **What to validate next:** the insights above are hypotheses. Short conversations with employees and HR would confirm or change them.
- **Left for later:** GPS check-in, payroll generation, offline mode, and the rest of the Future list.
