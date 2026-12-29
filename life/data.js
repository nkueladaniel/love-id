// Israella Life : données de départ (2027). Elle peut tout modifier dans l'app.
window.LIFE_DATA = {
  day: [ // lundi à vendredi
    {t: '06:00', e: '06:30', h: 'God first', d: 'Prière, Bible et méditation', ic: '🙏'},
    {t: '07:15', e: '08:00', h: 'Morning preparation', d: '', ic: '☀️'},
    {t: '08:00', e: '12:00', h: 'University', d: 'Cours', ic: '🎓'},
    {t: '12:00', e: '13:00', h: 'Lunch', d: 'Repas équilibré et petite pause', ic: '🥗'},
    {t: '13:00', e: '17:00', h: 'Academic responsibilities', d: 'Cours, devoirs, bibliothèque et révisions', ic: '📚'},
    {t: '17:00', e: '17:45', h: 'Workout', d: '', ic: '💪'},
    {t: '18:00', e: '20:30', h: 'Dinner & shower', d: '', ic: '🍽️'},
    {t: '20:30', e: '22:00', h: 'Lecture', d: "Atomic Habits ou étude du sujet culturel de la semaine", ic: '📖'},
    {t: '22:00', e: '23:00', h: 'Free time', d: 'Talk to my bae 💗', ic: '📞'},
    {t: '23:30', e: '00:30', h: 'Prayer', d: '', ic: '🕯️'},
  ],
  focus: {
    0: ['Mon programme de prière', 'Le sport', 'Les révisions de mes classes', 'La lecture pour apprendre une nouvelle chose'],
  },
  months: [
    {m: 'Janvier', th: 'Mois de prière', I: ['Prière', 'Classes', 'Permit', 'Check up'], D: ['Prière', 'Classes']},
    {m: 'Février', th: 'Mois de contemplation', I: ['Conferences', 'Wedding talk', 'Classes', 'Business talk'], D: ['Conferences', 'Wedding talk', 'Classes', 'Business talk']},
    {m: 'Mars', th: 'Mois de transition', I: ['Classes', 'Prière', 'Spring break'], D: ['Déménagement', 'Classes', 'Prière', 'Spring break']},
    {m: 'Avril', th: "Mois de l'action", I: ['Small business', 'Classes'], D: ['Connect with Boston', 'Classes']},
    {m: 'Mai', th: "Mois de l'adoration", I: ['Classes', 'Prière'], D: ['Classes', 'Prière']},
    {m: 'Juin', th: 'Mois de repos', both: ['Peace de tout côté', 'Peace eleki kimia na paix :)', 'Travel ✈️']},
    {m: 'Juillet', th: 'Mois de célébration', both: ['Mise au point', 'Classes', 'Projection']},
    {m: 'Août', th: 'Mois du nouveau départ', both: ['Classes', 'Parents (Eyinda !!! Kitoko !!! Elengi !!! Libala !!! Feti !!! Ngolu !!! Bolingo !!!)']},
    {m: 'Septembre', th: 'Nouveau départ II', both: ['Planning', 'Classes']},
    {m: 'Octobre', th: 'Mois du bilan', both: ['Bilan', 'Classes']},
    {m: 'Novembre', th: 'Mois du sacerdoce et de la royauté', both: ['Vivre la royauté', 'Classes']},
    {m: 'Décembre', th: 'Sacerdoce et royauté II', both: ['Installation (rendre 2028 facile)', 'Classes']},
  ],
  extras: ['Travel : juin', 'Certificate : singing', 'Certificate : AI', 'Certificate : career wise', 'Certificate : finances', 'Free time'],
  ps: ['Classes are important', 'Saving is the future', 'Praying is the life', 'Not without ESP'],
  money: [{k: 'save', h: 'Épargne', amt: 200}, {k: 'offer', h: 'Offrande', amt: 100}],
  dates: [
    {d: '2027-02-14', h: 'Saint-Valentin 💝'},
    {d: '2027-02-25', h: 'King Birthday 👑'},
    {d: '2027-12-17', h: 'Mine 🎂'},
    {d: '2027-02-01', h: 'Your dresses (février) 👗'},
  ],
  verse: {ref: 'Proverbes 21:31', x: "Le cheval est équipé pour le jour de la bataille, mais la délivrance appartient à l'Éternel."},
  prayer: ['Nionso pona yo !', 'Soki otiki biso, mawa !', 'Booster ba petits na yo', 'Makila mpate ekulusu', 'Merci', 'Amen'],
};
// Espace partagé avec Daniel Life. Laisser vide : tout reste sur ce téléphone.
// Quand Supabase est branché, mettre l'URL et la clé publique (anon) ici.
window.LIFE_CLOUD = {url: 'https://vgcmurrdbjzunqaylkij.supabase.co', key: 'sb_publishable_0f08FAWXzPCDaBfbG5e-GA_iCj1uG6A', space: 'israella-daniel'};
