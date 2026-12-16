const translations = {
  en: {
    navAbout:'About',navWork:'Selected work',navContact:'Contact',availability:'iOS developer · 8+ years',greeting:'Hello, I’m',name:'Oleh Zavhorodianskyi',intro:'I’m an iOS developer with 8+ years of experience building and maintaining mobile applications. I currently work on a large-scale retail app for a Fortune 500 company in the US.',downloadCv:'Download CV',linkedin:'LinkedIn',currently:'BASED IN',location:'Gaal, Styria, Austria',focus:'FOCUS',focusText:'Swift · SwiftUI · UIKit<br>Mobile applications',aboutLabel:'A little about me',aboutTitle:'Good work starts with <em>curiosity.</em>',aboutText:'My focus is on Swift, SwiftUI, UIKit, and writing clean, maintainable code. I enjoy solving complex technical problems, improving existing codebases, and building reliable mobile experiences.',workLabel:'Selected work',workTitle:'Explore my <em>work.</em>',workText:'Browse repositories on my GitHub profile.',githubLink:'Visit GitHub profile',projectOne:'Project or initiative',projectOneMeta:'Role · Organization · 2025',projectTwo:'Another piece of work',projectTwoMeta:'Role · Organization · 2024',contactLabel:'Get in touch',contactTitle:'Let’s make something <em>meaningful.</em>',footer:'A considered little corner of the internet.',backTop:'Back to top ↑',title:'Oleh Zavhorodianskyi — iOS Developer',description:'Oleh Zavhorodianskyi is an iOS developer with 8+ years of professional experience.'
  },
  de: {
    navAbout:'Über mich',navWork:'Ausgewählte Arbeit',navContact:'Kontakt',availability:'iOS-Entwickler · Mehr als 8 Jahre Erfahrung',greeting:'Hallo, ich bin',name:'Oleh Zavhorodianskyi',intro:'Ich bin iOS-Entwickler mit mehr als 8 Jahren Berufserfahrung in der Entwicklung und Wartung von mobilen Apps. Aktuell arbeite ich an einer großen Retail-App für ein Fortune-500-Unternehmen in den USA.',downloadCv:'Lebenslauf herunterladen',linkedin:'LinkedIn',currently:'WOHNORT',location:'Gaal, Steiermark, Österreich',focus:'SCHWERPUNKT',focusText:'Swift · SwiftUI · UIKit<br>Mobile Apps',aboutLabel:'Ein wenig über mich',aboutTitle:'Gute Arbeit beginnt mit <em>Neugier.</em>',aboutText:'Meine Schwerpunkte sind Swift, SwiftUI, UIKit und gut wartbarer Code. Ich löse gerne komplexe technische Probleme, verbessere bestehenden Code und entwickle zuverlässige mobile Apps.',workLabel:'Ausgewählte Arbeit',workTitle:'Meine Arbeit <em>entdecken.</em>',workText:'Alle Repositories finden Sie auf meinem GitHub-Profil.',githubLink:'GitHub-Profil öffnen',projectOne:'Projekt oder Initiative',projectOneMeta:'Rolle · Organisation · 2025',projectTwo:'Ein weiteres Projekt',projectTwoMeta:'Rolle · Organisation · 2024',contactLabel:'Kontakt',contactTitle:'Lassen Sie uns etwas <em>Bedeutungsvolles</em> schaffen.',footer:'Ein persönlicher Ort im Internet.',backTop:'Nach oben ↑',title:'Oleh Zavhorodianskyi — iOS-Entwickler',description:'Oleh Zavhorodianskyi ist iOS-Entwickler mit mehr als 8 Jahren Berufserfahrung.'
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
