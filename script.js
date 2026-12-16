const translations = {
  en: {
    navAbout:'About',navWork:'Selected work',navContact:'Contact',availability:'Available for select opportunities',greeting:'Hello, I’m',name:'Your Name',intro:'A thoughtful introduction goes here. Share what you do, who you work with, and what you care about in a sentence or two.',downloadCv:'Download résumé',linkedin:'LinkedIn',currently:'CURRENTLY',location:'Based in Vienna, Austria<br>Working across borders',focus:'FOCUS',focusText:'Your role · Your specialty<br>A field you care about',aboutLabel:'A little about me',aboutTitle:'Good work starts with <em>curiosity.</em>',aboutText:'Use this space for a short, personal overview: the problems you enjoy solving, the experience you bring, and the kind of work you want to do next. Keep it specific and human.',downloadGerman:'Lebenslauf auf Deutsch herunterladen',workLabel:'Selected work',workTitle:'A few things I’ve <em>worked on.</em>',projectOne:'Project or initiative',projectOneMeta:'Role · Organization · 2025',projectTwo:'Another piece of work',projectTwoMeta:'Role · Organization · 2024',contactLabel:'Get in touch',contactTitle:'Let’s make something <em>meaningful.</em>',footer:'A considered little corner of the internet.',backTop:'Back to top ↑',title:'Personal — Portfolio',description:'A personal portfolio, selected work and résumé.'
  },
  de: {
    navAbout:'Über mich',navWork:'Ausgewählte Arbeit',navContact:'Kontakt',availability:'Offen für ausgewählte Möglichkeiten',greeting:'Hallo, ich bin',name:'Ihr Name',intro:'Hier steht eine kurze Vorstellung: Was Sie tun, mit wem Sie arbeiten und was Ihnen wichtig ist.',downloadCv:'Lebenslauf herunterladen',linkedin:'LinkedIn',currently:'DERZEIT',location:'In Wien, Österreich<br>International tätig',focus:'SCHWERPUNKT',focusText:'Ihre Rolle · Ihr Fachgebiet<br>Ein Bereich, der Sie interessiert',aboutLabel:'Ein wenig über mich',aboutTitle:'Gute Arbeit beginnt mit <em>Neugier.</em>',aboutText:'Nutzen Sie diesen Bereich für einen persönlichen Überblick: Welche Aufgaben lösen Sie gern, welche Erfahrung bringen Sie mit und welche Arbeit möchten Sie als Nächstes machen? Bleiben Sie konkret und persönlich.',downloadGerman:'Lebenslauf auf Deutsch herunterladen',workLabel:'Ausgewählte Arbeit',workTitle:'Einige meiner <em>Projekte.</em>',projectOne:'Projekt oder Initiative',projectOneMeta:'Rolle · Organisation · 2025',projectTwo:'Ein weiteres Projekt',projectTwoMeta:'Rolle · Organisation · 2024',contactLabel:'Kontakt',contactTitle:'Lassen Sie uns etwas <em>Bedeutungsvolles</em> schaffen.',footer:'Ein persönlicher Ort im Internet.',backTop:'Nach oben ↑',title:'Persönlich — Portfolio',description:'Persönliches Portfolio, ausgewählte Arbeit und Lebenslauf.'
  }
};

function setLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll('[data-copy]').forEach((element) => {
    const value = copy[element.dataset.copy];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  document.querySelector('.button-dark').href = language === 'de' ? 'assets/resume-de.pdf' : 'assets/resume-en.pdf';
  localStorage.setItem('portfolio-language', language);
}

document.querySelectorAll('[data-lang]').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(localStorage.getItem('portfolio-language') || 'en');
