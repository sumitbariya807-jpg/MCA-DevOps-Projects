/* ==================================================================
   Satchel — demo data. Edit freely: every view is rendered from here.
   ================================================================== */
window.SATCHEL_DATA = (function () {
  'use strict';

  var school = { name: 'Willowmere Academy', short: 'Willowmere', term: 'Autumn term', week: 4, weekLetter: 'A', email: 'help@willowmere.example', phone: '555-0177' };

  // The demo is set in this week. "Today" is Thursday.
  var demo = { todayIndex: 3, dateLong: 'Thursday 24 September', weekLabel: '21–25 September', days: [
    { short: 'MON', long: 'Monday', date: 21 }, { short: 'TUE', long: 'Tuesday', date: 22 }, { short: 'WED', long: 'Wednesday', date: 23 },
    { short: 'THU', long: 'Thursday', date: 24 }, { short: 'FRI', long: 'Friday', date: 25 }
  ] };

  var subjects = {
    eng:   { name: 'English Literature', short: 'English', c: 'var(--s-eng)' },
    maths: { name: 'Mathematics', short: 'Maths', c: 'var(--s-maths)' },
    sci:   { name: 'Science', short: 'Science', c: 'var(--s-sci)' },
    bio:   { name: 'Biology', short: 'Science', c: 'var(--s-sci)' },
    chem:  { name: 'Chemistry', short: 'Science', c: 'var(--s-sci)' },
    phys:  { name: 'Physics', short: 'Science', c: 'var(--s-sci)' },
    hist:  { name: 'History', short: 'History', c: 'var(--s-hist)' },
    geo:   { name: 'Geography', short: 'Geography', c: 'var(--s-geo)' },
    span:  { name: 'Spanish', short: 'Spanish', c: 'var(--s-span)' },
    art:   { name: 'Art & Design', short: 'Art', c: 'var(--s-art)' },
    comp:  { name: 'Computer Science', short: 'Computing', c: 'var(--s-comp)' },
    pe:    { name: 'PE', short: 'PE', c: 'var(--s-pe)' },
    music: { name: 'Music', short: 'Music', c: 'var(--s-music)' },
    tutor: { name: 'Tutor time', short: 'Tutor time', c: 'var(--s-tutor)' },
    reg:   { name: 'Registration', short: 'Registration', c: 'var(--s-tutor)' }
  };

  var teachers = {
    eng: 'Ms. Whitmore', maths: 'Mr. Okoye', sci: 'Dr. Moreno', bio: 'Dr. Moreno', chem: 'Dr. Moreno', phys: 'Mr. Hale',
    hist: 'Mr. Gallagher', geo: 'Ms. Duarte', span: 'Sra. Vega', art: 'Ms. Nilsson', comp: 'Mr. Mehta',
    pe: 'Coach Dunmore', music: 'Mr. Mensah', tutor: 'Mrs. Ashby', reg: 'Mrs. Ashby'
  };

  var student = { first: 'Zara', last: 'Malik', initials: 'ZM', year: 'Year 10', form: '10W', merits: 127, meritsNext: 150, meritsTier: 'Silver', streak: 12, badgeAt: 14, badge: 'Steady Hand' };
  var parent = { first: 'Imran', last: 'Malik', initials: 'IM' };

  // Demo sign-in accounts. Sign in with the username or the email.
  // (A real portal checks passwords on a server, never in the browser.)
  var demoPassword = 'satchel123';
  var accounts = {
    'zara.malik':  { role: 'student', name: 'Zara Malik',  first: 'Zara',  initials: 'ZM', email: 'zara.malik@willowmere.example' },
    'imran.malik': { role: 'parent',  name: 'Imran Malik', first: 'Imran', initials: 'IM', email: 'imran.malik@example.com' }
  };

  /* ---------------- Timetable (Week A) ---------------- */
  function L(s, start, end, room, extra) { var o = { s: s, start: start, end: end, room: room, teacher: teachers[s] }; for (var k in extra) o[k] = extra[k]; return o; }
  var timetable = [
    [L('reg','08:40','09:00','B12'), L('eng','09:00','10:00','E7'), L('maths','10:00','11:00','M4'), L('hist','11:20','12:20','H2'), L('chem','13:05','14:05','S4'), L('pe','14:05','15:05','Sports hall')],
    [L('reg','08:40','09:00','B12'), L('phys','09:00','10:00','S1'), L('span','10:00','11:00','L3'), L('maths','11:20','12:20','M4'), L('geo','13:05','14:05','G1'), L('comp','14:05','15:05','C2'), L('comp','15:20','16:30','C2',{ club: true, title: 'Robotics club' })],
    [L('reg','08:40','09:00','B12'), L('eng','09:00','10:00','E7'), L('art','10:00','11:00','A1'), L('bio','11:20','12:20','S2'), L('hist','13:05','14:05','H2'), L('music','14:05','15:05','MU1')],
    [L('reg','08:40','09:00','B12'), L('maths','09:00','10:00','M4',{ topic: 'Factorising quadratics: the grouping method' }), L('eng','10:00','11:00','E7',{ topic: 'Macbeth, Act 1 scene 3: the witches’ prophecy' }), L('bio','11:20','12:20','S2',{ topic: 'Osmosis practical in potato cylinders' }), L('span','13:05','14:05','L3',{ topic: 'Daily routine: reflexive verbs' }), L('art','14:05','15:05','A1',{ topic: 'Coastal sketchbook: ink washes' }), L('pe','15:20','16:30','Sports hall',{ club: true, title: 'Netball squad' })],
    [L('reg','08:40','09:00','B12'), L('comp','09:00','10:00','C2'), L('chem','10:00','11:00','S1'), L('maths','11:20','12:20','M4'), L('tutor','13:05','14:05','B12'), L('pe','14:05','15:05','Sports hall'), L('pe','15:30','16:40','Home courts',{ club: true, title: 'Netball vs Thornbury' })]
  ];
  var breaks = [{ label: 'Break', start: '11:00', end: '11:20' }, { label: 'Lunch', start: '12:20', end: '13:05' }];

  /* ---------------- Assignments ---------------- */
  var assignments = [
    { id: 'span-rutina', s: 'span', title: 'Mi rutina diaria: vocabulary quiz prep', points: 10, due: '2026-09-24T15:00', dueLabel: 'Today, 15:00', status: 'todo', progress: 0,
      brief: 'Learn the 30 daily-routine words on the vocabulary sheet, then practise them with the self-test. The quiz opens in Friday’s lesson.',
      bullets: ['Reflexive verbs: despertarse, levantarse, ducharse, vestirse', 'Time phrases: por la mañana, después, luego', 'Write five sentences about your own school morning'],
      resources: [['rutina-diaria-vocab.pdf', 'PDF', 184000], ['self-test-cards.pdf', 'PDF', 92000]],
      rubric: [['Vocabulary', 'All 30 words spelled correctly with accents', 6], ['Sentences', 'Five accurate sentences using reflexive verbs', 4]] },
    { id: 'maths-quad', s: 'maths', title: 'Quadratics practice set 3', points: 20, due: '2026-09-25T09:00', dueLabel: 'Fri 25 Sep', status: 'todo', progress: 60,
      brief: 'Solve questions 1 to 18 on factorising and the quadratic formula. Show every step of your working: a correct answer with no working earns one mark at most.',
      bullets: ['Questions 1–8: factorise and solve', 'Questions 9–14: use the quadratic formula, leaving answers in surd form', 'Questions 15–18: form and solve a quadratic from a word problem'],
      resources: [['quadratics-set-3.pdf', 'PDF', 319000], ['formula-sheet-year-10.pdf', 'PDF', 98000]],
      rubric: [['Method', 'Every step shown and clearly set out', 8], ['Accuracy', 'Correct answers, surds fully simplified', 8], ['Problem solving', 'Word problems turned into equations, answered in a sentence', 4]] },
    { id: 'comp-loops', s: 'comp', title: 'Python loops challenge', points: 25, due: '2026-09-25T15:00', dueLabel: 'Fri 25 Sep', status: 'todo', progress: 25,
      brief: 'Write three short Python programs using for and while loops. Comment your code so someone new could follow it.',
      bullets: ['FizzBuzz from 1 to 100', 'A times-table quiz that keeps score', 'A number-guessing game with a limited number of tries'],
      resources: [['loops-challenge-brief.pdf', 'PDF', 143000], ['starter-code.py', 'PY', 2300]],
      rubric: [['Correctness', 'All three programs run and give the right output', 12], ['Code quality', 'Clear names, comments and no repeated code', 8], ['Extension', 'An extra feature of your own design', 5]] },
    { id: 'geo-coast', s: 'geo', title: 'Coastal erosion annotated diagram', points: 15, due: '2026-09-25T15:00', dueLabel: 'Fri 25 Sep', status: 'todo', progress: 0,
      brief: 'Draw and annotate a diagram showing how a headland becomes a cave, arch, stack and stump. Label at least four processes.',
      bullets: ['Use the photos from our Holderness lesson as reference', 'Name hydraulic action, abrasion, attrition and solution', 'Add a short paragraph on timescales'],
      resources: [['headland-sequence-photos.pdf', 'PDF', 2240000]],
      rubric: [['Diagram', 'Clear, labelled stages in the right order', 6], ['Processes', 'Four processes named and explained', 6], ['Presentation', 'Neat, titled and easy to read', 3]] },
    { id: 'eng-macbeth', s: 'eng', title: 'Macbeth Act 1 reading log', points: 20, due: '2026-09-28T09:00', dueLabel: 'Mon 28 Sep', status: 'todo', progress: 0,
      brief: 'Keep a reading log for each scene of Act 1: a one-line summary, a key quotation and what it shows about character.',
      bullets: ['Seven scenes, seven entries', 'Pick quotations of no more than eight words', 'End with a prediction for Act 2'],
      resources: [['reading-log-template.docx', 'DOCX', 41000]],
      rubric: [['Summary', 'Accurate and concise for every scene', 6], ['Quotations', 'Well chosen, short and correctly copied', 8], ['Analysis', 'Insightful comments about character', 6]] },
    { id: 'hist-versailles', s: 'hist', title: 'Source analysis: the Treaty of Versailles', points: 30, due: '2026-09-29T09:00', dueLabel: 'Tue 29 Sep', status: 'todo', progress: 0,
      brief: 'Analyse sources A to C and answer: how useful are they for understanding German reactions to the Treaty?',
      bullets: ['Consider content, provenance and purpose', 'Use your own knowledge to test each source', 'Reach a clear judgement in the opening paragraph'],
      resources: [['versailles-sources.pdf', 'PDF', 1020000]],
      rubric: [['Content', 'Each source examined in detail', 10], ['Provenance', 'Author, date and purpose evaluated', 10], ['Judgement', 'Clear, supported overall judgement', 10]] },
    { id: 'bio-fair', s: 'bio', title: 'Science fair proposal', points: 40, due: '2026-10-02T15:00', dueLabel: 'Fri 2 Oct', status: 'todo', progress: 40,
      brief: 'Submit a one-page proposal for your science fair project: question, hypothesis, method and the variables you will control.',
      bullets: ['Teams of up to three', 'Include a risk assessment', 'List the equipment you need from the prep room'],
      resources: [['proposal-template.docx', 'DOCX', 38000], ['risk-assessment-guide.pdf', 'PDF', 210000]],
      rubric: [['Question', 'Focused and testable', 10], ['Method', 'Repeatable, with controlled variables', 15], ['Safety', 'Risks identified with sensible controls', 10], ['Presentation', 'Clear and well organised', 5]] },
    // submitted
    { id: 'music-comp', s: 'music', title: 'Eight-bar melody composition', points: 20, due: '2026-09-22T15:00', dueLabel: 'Tue 22 Sep', status: 'submitted', submittedOn: 'Mon 21 Sep, 19:12', submittedFiles: [['melody-zara.mp3', 'MP3', 1640000]],
      brief: 'Compose an eight-bar melody in C major using the rhythms we practised.', bullets: [], resources: [['manuscript-paper.pdf', 'PDF', 64000]], rubric: [['Melody', 'Shaped phrases with a clear ending', 10], ['Notation', 'Accurate rhythm and pitch', 10]] },
    { id: 'phys-forces', s: 'phys', title: 'Forces and motion worksheet', points: 15, due: '2026-09-23T09:00', dueLabel: 'Wed 23 Sep', status: 'submitted', submittedOn: 'Tue 22 Sep, 20:41', submittedFiles: [['forces-worksheet.pdf', 'PDF', 452000]],
      brief: 'Complete the worksheet on resultant forces and Newton’s second law.', bullets: [], resources: [['forces-worksheet.pdf', 'PDF', 210000]], rubric: [['Accuracy', 'Correct answers with units', 10], ['Working', 'Clear working throughout', 5]] },
    { id: 'pe-fitness', s: 'pe', title: 'Personal fitness plan', points: 10, due: '2026-09-23T15:00', dueLabel: 'Wed 23 Sep', status: 'submitted', submittedOn: 'Wed 23 Sep, 12:30', submittedFiles: [['fitness-plan.docx', 'DOCX', 51000]],
      brief: 'Design a six-week fitness plan using the FITT principles.', bullets: [], resources: [], rubric: [['FITT', 'All four principles applied', 6], ['Progression', 'Realistic weekly progression', 4]] },
    // graded
    { id: 'art-sketch', s: 'art', title: 'Coastal sketchbook review', points: 25, due: '2026-09-22T15:00', dueLabel: 'Tue 22 Sep', status: 'graded', score: 94, grade: 'A', delta: 4, gradedOn: '22 Sep',
      feedback: 'Your ink washes have real atmosphere. Push the final piece in scale — work on A2 next time.', brief: 'Hand in your sketchbook for the half-term review.', bullets: [], resources: [], rubric: [['Development', 'Ideas explored and refined', 10], ['Technique', 'Confident use of media', 10], ['Annotation', 'Thoughtful reflection', 5]] },
    { id: 'eng-inspector', s: 'eng', title: '“An Inspector Calls” essay', points: 30, due: '2026-09-21T09:00', dueLabel: 'Mon 21 Sep', status: 'graded', score: 88, grade: 'A−', delta: 3, gradedOn: '23 Sep',
      feedback: 'A perceptive argument about dramatic irony. Next step: embed shorter quotations — a single word can carry a paragraph.', brief: 'How does Priestley use the Inspector to criticise society?', bullets: [], resources: [], rubric: [['Argument', 'Clear, sustained line of argument', 12], ['Evidence', 'Precise, embedded quotations', 10], ['Context', 'Relevant social and historical context', 8]] },
    { id: 'bio-enzymes', s: 'bio', title: 'Enzymes practical write-up', points: 25, due: '2026-09-17T15:00', dueLabel: 'Thu 17 Sep', status: 'graded', score: 92, grade: 'A', delta: 4, gradedOn: '18 Sep',
      feedback: 'Outstanding analysis of your results. One of the best write-ups in the year group.', brief: 'Write up the amylase and temperature practical.', bullets: [], resources: [], rubric: [['Method', 'Clear and repeatable', 8], ['Results', 'Accurate table and graph', 9], ['Evaluation', 'Sources of error discussed', 8]] },
    { id: 'maths-simul', s: 'maths', title: 'Simultaneous equations test', points: 40, due: '2026-09-16T10:00', dueLabel: 'Wed 16 Sep', status: 'graded', score: 82, grade: 'B+', delta: 6, gradedOn: '16 Sep',
      feedback: 'A big improvement. Watch your signs when subtracting equations — that cost you four marks.', brief: 'In-class test on elimination and substitution.', bullets: [], resources: [], rubric: [['Elimination', 'Correct method and answers', 20], ['Substitution', 'Correct method and answers', 20]] }
  ];

  /* ---------------- Grades ---------------- */
  var checkpoints = [['Aut 1', 'Year 9'], ['Aut 2', ''], ['Spr 1', ''], ['Spr 2', ''], ['Sum 1', ''], ['Sum 2', ''], ['Aut 1', 'Year 10']];
  var trend = {
    overall: [76, 77.5, 78.5, 79.5, 80.5, 82, 85.5],
    eng: [80, 81, 82, 83, 84, 85, 88], maths: [69, 70, 71, 72, 74, 76, 81], sci: [82, 83, 85, 86, 87, 88, 91],
    hist: [74, 75, 76, 78, 79, 80, 83], geo: [72, 72, 73, 74, 76, 77, 78], span: [70, 72, 73, 75, 77, 79, 86],
    art: [84, 85, 86, 88, 89, 90, 93], comp: [75, 76, 78, 79, 80, 81, 84]
  };
  var reportTerms = [
    { id: 'aut10', label: 'Autumn · Y10', title: 'Autumn term, Year 10', avg: 85.5, grade: 'A−', change: '+3.5', att: '96.5%', merits: 127, note: 'In progress: week 4 of 14', rows: [
      ['eng', 'A−', 88, 3, 'Zara’s essay on “An Inspector Calls” showed real insight into dramatic irony. Next step: embed shorter quotations.'],
      ['maths', 'B+', 81, 5, 'A big improvement in algebra this half-term. Keep practising geometric proof, where marks still slip.'],
      ['sci', 'A', 91, 3, 'Outstanding practical work. Her enzymes write-up was one of the best in the year group.'],
      ['hist', 'B+', 83, 3, 'Sharp source analysis. Aim to reach a clear judgement earlier in extended answers.'],
      ['geo', 'B', 78, 1, 'Secure case-study knowledge. Quote precise figures when describing trends in data.'],
      ['span', 'A−', 86, 7, 'Speaking confidence has grown hugely. ¡Muy bien! Keep working on the preterite and imperfect.'],
      ['art', 'A', 93, 3, 'Her coastal sketchbook is beautifully developed. Push the final piece in scale.'],
      ['comp', 'B+', 84, 3, 'Clean, well-commented Python. Plan larger problems in pseudocode before coding.']] },
    { id: 'sum9', label: 'Summer · Y9', title: 'Summer term, Year 9', avg: 82, grade: 'B+', change: '+2.5', att: '95.8%', merits: 98, note: 'Final report', rows: [
      ['eng', 'A−', 85, 2, 'Confident analysis of poetry. Develop comparisons across texts.'],
      ['maths', 'B', 76, 4, 'Steady progress. Revise algebraic fractions over the summer.'],
      ['sci', 'A', 88, 1, 'Thorough and accurate. A pleasure to teach.'],
      ['hist', 'B+', 80, 2, 'Good knowledge; structure essays around a clear argument.'],
      ['geo', 'B', 77, 3, 'Fieldwork data was well presented.'],
      ['span', 'B+', 79, 4, 'Good written work. Speak up more in class!'],
      ['art', 'A', 90, 1, 'A strong, personal portfolio.'],
      ['comp', 'B+', 81, 1, 'Logical thinker. Test code more thoroughly.']] },
    { id: 'spr9', label: 'Spring · Y9', title: 'Spring term, Year 9', avg: 79.5, grade: 'B+', change: '+1.0', att: '97.1%', merits: 71, note: 'Final report', rows: [
      ['eng', 'B+', 83, 1, 'Thoughtful creative writing with a strong voice.'],
      ['maths', 'B−', 72, 1, 'Keep practising number skills without a calculator.'],
      ['sci', 'A−', 86, 1, 'Excellent practical skills.'],
      ['hist', 'B', 78, 2, 'Good use of sources.'],
      ['geo', 'B−', 74, 1, 'Learn key case-study figures.'],
      ['span', 'B', 75, 2, 'Vocabulary is growing well.'],
      ['art', 'A', 88, 2, 'Lovely observational drawing.'],
      ['comp', 'B', 79, 1, 'Good grasp of selection and iteration.']] }
  ];

  /* ---------------- Home extras ---------------- */
  var attendance = { pct: 96.5, present: 82, late: 1, missed: 3, target: 95 };
  var announcements = [
    { tag: 'Library', when: 'Yesterday', title: 'Longer library hours from Monday', body: 'The library now opens at 08:00 and stays open until 17:00, Monday to Thursday. Quiet study room B can be booked at the front desk for groups of up to four.' },
    { tag: 'Dr. Moreno', when: '2 hours ago', title: 'Science fair sign-ups close Friday', body: 'Teams of up to three. Pick up a proposal template from Lab S2 or find it in the Science fair assignment.', isNew: true },
    { tag: 'Student council', when: 'Today', title: 'Harvest food drive starts today', body: 'Bring tins and dry goods to your form room before 3 October. The form with the most donations wins a pizza lunch.', isNew: true }
  ];
  var events = [
    { m: 'SEP', d: 25, title: 'Netball: Willowmere vs Thornbury', when: '15:45', where: 'Home courts', tag: 'Sport', cls: 'b-coral' },
    { m: 'OCT', d: 1, title: 'Year 10 parents’ evening', when: '16:30–19:30', where: 'Main hall', tag: 'Family', cls: 'b-primary' },
    { m: 'OCT', d: 2, title: 'Science fair proposals due', when: 'By 15:00', where: 'Lab S2', tag: 'Deadline', cls: 'b-danger' },
    { m: 'OCT', d: 9, title: 'Geography field trip: Holderness coast', when: 'Coach leaves 08:15', where: 'back 17:00', tag: 'Trip', cls: 'b-teal' },
    { m: 'OCT', d: 21, title: 'Autumn concert', when: '18:30', where: 'Willow Hall', tag: 'Music', cls: 'b-warning' }
  ];
  var notifications = [
    { id: 'n1', icon: 'award', title: 'Ms. Whitmore returned your essay', body: '“An Inspector Calls” · 88%, A−', when: '1h', href: '#grades' },
    { id: 'n2', icon: 'clock', title: 'Spanish quiz prep is due today', body: 'Hand in by 15:00', when: '3h', href: '#assignments' },
    { id: 'n3', icon: 'msg', title: 'New message from Coach Dunmore', body: 'Netball squad list', when: '07:51', href: '#messages' }
  ];

  /* ---------------- Messages ---------------- */
  var threads = [
    { id: 't-whitmore', name: 'Ms. Clara Whitmore', ini: 'CW', role: 'English Literature', kind: 'teacher', subject: 'Your “Inspector Calls” essay', time: '08:15', unread: false, av: '', link: '#assignments', msgs: [
      { day: 'Yesterday' },
      { from: 'them', text: 'Hi Zara, I’ve marked your essay on “An Inspector Calls”: an A− and a really perceptive argument about dramatic irony. Well done.', at: '16:05' },
      { from: 'them', text: 'One thing to work on: embed shorter quotations. Pick a single word and zoom in on it. There’s an example on page 2 of my feedback.', at: '16:06', file: ['essay-feedback-zara.pdf', 'PDF', 212000] },
      { from: 'me', text: 'Thank you, Ms. Whitmore. Could I bring my plan for the Macbeth log to your Friday clinic?', at: '19:40' },
      { day: 'Today' },
      { from: 'them', text: 'Of course. Friday lunchtime in E7. Bring Act 1 and a highlighter.', at: '08:15' }] },
    { id: 't-dunmore', name: 'Coach Rachel Dunmore', ini: 'RD', role: 'PE · Netball', kind: 'teacher', subject: 'Netball squad list', time: '07:51', unread: true, av: 'c1', link: '#timetable', msgs: [
      { day: 'Today' },
      { from: 'them', text: 'Great news, Zara — you’re in the squad for Friday’s match against Thornbury, playing wing attack.', at: '07:50' },
      { from: 'them', text: 'Kit check at 15:30 in the sports hall. Bring a water bottle and your mouthguard.', at: '07:51' }] },
    { id: 't-office', name: 'School Office', ini: 'SO', role: 'Willowmere Academy', kind: 'school', subject: 'Holderness field trip letter', time: 'Wed', unread: true, av: 'c2', link: '#parent', msgs: [
      { day: 'Wednesday' },
      { from: 'them', text: 'The Year 10 Geography field trip to the Holderness coast is on Friday 9 October. A parent or carer needs to sign the permission slip in the parent view by 2 October.', at: '10:12', file: ['holderness-trip-letter.pdf', 'PDF', 188000] }] },
    { id: 't-moreno', name: 'Dr. Lucia Moreno', ini: 'LM', role: 'Science', kind: 'teacher', subject: 'Science fair teams', time: 'Tue', unread: false, av: 'c2', link: '#assignments', msgs: [
      { day: 'Tuesday' },
      { from: 'me', text: 'Hi Dr. Moreno, Priya, Tom and I want to test whether music affects how fast cress grows. Is that okay as a team project?', at: '12:40' },
      { from: 'them', text: 'Lovely idea. Think about how you’ll keep light and temperature the same.', at: '15:02' }] },
    { id: 't-okoye', name: 'Mr. Daniel Okoye', ini: 'DO', role: 'Mathematics', kind: 'teacher', subject: 'Quadratics set 3, question 12', time: 'Tue', unread: false, av: 'c3', link: '#assignments', msgs: [
      { day: 'Tuesday' },
      { from: 'me', text: 'For question 12, do we leave the answer as a surd?', at: '17:20' },
      { from: 'them', text: 'Yes — simplify it fully, so 2√3 rather than √12.', at: '18:05' },
      { from: 'me', text: 'That makes sense now, thank you.', at: '18:09' }] },
    { id: 't-ashby', name: 'Mrs. Helen Ashby', ini: 'HA', role: 'Form tutor, 10W', kind: 'teacher', subject: 'Merit milestone', time: '18 Sep', unread: false, av: '', link: '#home', msgs: [
      { day: '18 September' },
      { from: 'them', text: 'Congratulations on passing 100 merit points! 23 more and you reach Silver.', at: '09:10' },
      { from: 'me', text: 'Thank you, Mrs. Ashby!', at: '12:02' }] },
    { id: 't-library', name: 'Willowmere Library', ini: 'WL', role: 'Library', kind: 'school', subject: 'Book due back Monday', time: '17 Sep', unread: false, av: 'c1', link: '#home', msgs: [
      { day: '17 September' },
      { from: 'them', text: 'Reminder: your library book “The Curious Incident of the Dog in the Night-Time” is due back on Monday 28 September.', at: '08:30' }] }
  ];
  var autoReplies = [
    'Thanks, Zara — got it. I’ll get back to you properly after this lesson.',
    'Great question. Let’s go through it together at the start of the next lesson.',
    'Received, thank you! I’ll take a look this evening.'
  ];

  /* ---------------- Parent view ---------------- */
  var children = [
    { id: 'zara', name: 'Zara Malik', first: 'Zara', ini: 'ZM', year: 'Year 10', form: 'Form 10W',
      att: 96.5, attNote: '82 of 85 lessons this term', avg: 85.5, grade: 'A−', avgNote: 'Up 3.5 on last term', merits: 127, meritNote: 'Highest in form 10W', due: 4, dueNote: '12 handed in on time in a row',
      lunch: 8.4,
      fees: [
        { id: 'f1', icon: 'bus', title: 'Geography field trip: Holderness coast', meta: 'Due 2 Oct · coach, entry and insurance', amount: 24, tag: 'Due 2 Oct', cls: '' },
        { id: 'f2', icon: 'music', title: 'Violin lessons, autumn term', meta: 'Due 30 Sep · 10 lessons with Ms. Varga', amount: 96, tag: 'Due in 6 days', cls: 'b-warning' },
        { id: 'f3', icon: 'flask', title: 'Science fair materials', meta: 'Due 2 Oct · seeds, pots and display board', amount: 6.5, tag: 'Due 2 Oct', cls: '' }],
      alerts: [
        { icon: 'checkCircle', cls: 'b-success', title: 'Above the attendance target', body: '96.5% this term against a school target of 95%. Thank you for your support.' },
        { icon: 'clock', cls: 'b-warning', title: 'Late arrival · Mon 22 Sep', body: 'Arrived at 08:52; registration closes at 08:40. Reason given: bus delay on the 42.', badge: ['Explained', 'b-success'] },
        { icon: 'info', cls: 'b-primary', title: 'Missed periods 4 and 5 · Tue 16 Sep', body: 'Orthodontist appointment, authorised by the attendance office.', badge: ['Authorised', 'b-success'] }],
      slips: [
        { id: 's1', dept: 'Geography · Ms. Duarte', title: 'Geography field trip: Holderness coast', body: 'Year 10 geographers will measure beach profiles and longshore drift between Hornsea and Mappleton. Students need a packed lunch, waterproofs and sturdy shoes.', facts: ['Fri 9 Oct', 'Coach 08:15–17:00', '£24 (see fees)'], by: 'Sign by 2 Oct', signed: null },
        { id: 's2', dept: 'Science · Dr. Moreno', title: 'Science fair: photos on the school website', body: 'The science department would like to share photos of projects and teams on the school website and in the newsletter. First names only; surnames are never published.', facts: ['Science fair, Fri 16 Oct', 'Website and newsletter'], by: 'Sign by 9 Oct', signed: null },
        { id: 's3', dept: 'Careers · Mrs. Ashby', title: 'Year 10 careers fair at Willowmere College', body: 'A morning visit to the college careers fair with talks from local employers.', facts: ['Thu 8 Oct', '09:30–12:30'], by: '', signed: 'Signed by Imran Malik on 15 Sep' }],
      teachers: [['Mrs. Helen Ashby', 'HA', 'Form tutor, 10W', ''], ['Ms. Clara Whitmore', 'CW', 'English Literature', 'c1'], ['Mr. Daniel Okoye', 'DO', 'Mathematics', 'c3'], ['Dr. Lucia Moreno', 'LM', 'Science', 'c2']] },
    { id: 'kabir', name: 'Kabir Malik', first: 'Kabir', ini: 'KM', year: 'Year 7', form: 'Form 7R',
      att: 98.2, attNote: '55 of 56 lessons this term', avg: 79, grade: 'B+', avgNote: 'First term at Willowmere', merits: 64, meritNote: 'Settling in brilliantly', due: 3, dueNote: '5 handed in on time in a row',
      lunch: 15.2,
      fees: [
        { id: 'k1', icon: 'shirt', title: 'PE kit: hoodie and shorts', meta: 'Due 1 Oct · school shop order', amount: 32, tag: 'Due 1 Oct', cls: '' },
        { id: 'k2', icon: 'bus', title: 'Year 7 bonding day: Kielder', meta: 'Due 5 Oct · coach and activities', amount: 18, tag: 'Due 5 Oct', cls: '' }],
      alerts: [
        { icon: 'checkCircle', cls: 'b-success', title: 'Above the attendance target', body: '98.2% this term against a school target of 95%. A great start to secondary school.' }],
      slips: [
        { id: 'ks1', dept: 'Pastoral · Mr. Hale', title: 'Year 7 bonding day at Kielder', body: 'A day of team challenges, orienteering and a lakeside walk to help the new Year 7s get to know each other.', facts: ['Mon 12 Oct', 'Coach 08:30–16:30', '£18 (see fees)'], by: 'Sign by 5 Oct', signed: null }],
      teachers: [['Mr. Petr Hale', 'PH', 'Form tutor, 7R', ''], ['Ms. Clara Whitmore', 'CW', 'English', 'c1'], ['Mr. Kofi Mensah', 'KM', 'Music', 'c3'], ['Mr. Arjun Mehta', 'AM', 'Computing', 'c2']] }
  ];

  return { accounts: accounts, demoPassword: demoPassword, school: school, demo: demo, subjects: subjects, teachers: teachers, student: student, parent: parent,
    timetable: timetable, breaks: breaks, assignments: assignments, checkpoints: checkpoints, trend: trend, reportTerms: reportTerms,
    attendance: attendance, announcements: announcements, events: events, notifications: notifications,
    threads: threads, autoReplies: autoReplies, children: children };
})();
