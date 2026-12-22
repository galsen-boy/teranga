// Coordonnées utilisées par le formulaire. Le numéro figure aussi dans les pages HTML :
// pour le changer, rechercher 775375418 et 77 537 54 18 (espaces insécables) dans tout le dossier.
const WHATSAPP = '221775375418';
const EMAIL = 'contact@terangaproservices.com';

// Menu mobile
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
function ouvrirMenu(oui) {
  menu.classList.toggle('open', oui);
  burger.setAttribute('aria-expanded', oui);
}
burger.addEventListener('click', () => ouvrirMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { ouvrirMenu(false); burger.focus(); }
});
document.addEventListener('click', (e) => { if (!e.target.closest('.top')) ouvrirMenu(false); });

// Sur mobile, le bouton WhatsApp flottant s'efface tant que la barre des services est à l'écran
const barre = document.querySelector('.dock');
const fab = document.querySelector('.fab');
if (barre) new IntersectionObserver(([e]) => fab.classList.toggle('cache', e.isIntersecting)).observe(barre);

// Formulaire : prépare le message puis ouvre WhatsApp ou la messagerie du visiteur
const form = document.getElementById('demande');
if (form) {
  const service = form.elements.service;
  const choisirService = () => {
    const id = location.hash.slice(1);
    if ([...service.options].some((o) => o.value === id)) service.value = id;
  };
  choisirService();
  addEventListener('hashchange', choisirService);

  const verifier = (champ) => {
    const ok = champ.value.trim() !== '';
    champ.setAttribute('aria-invalid', !ok);
    champ.setAttribute('aria-describedby', 'e-' + champ.id);
    document.getElementById('e-' + champ.id).hidden = ok;
    return ok;
  };
  const requis = [...form.querySelectorAll('[required]')];
  requis.forEach((c) => c.addEventListener('input', () => { if (c.hasAttribute('aria-invalid')) verifier(c); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const faux = requis.filter((c) => !verifier(c));
    if (faux.length) { faux[0].focus(); return; }
    const nomService = service.selectedOptions[0].text;
    const texte = `Bonjour, je suis ${form.elements.nom.value.trim()}.\nService : ${nomService}\nTéléphone : ${form.elements.tel.value.trim()}\n\n${form.elements.message.value.trim()}`;
    const parMail = e.submitter && e.submitter.value === 'mail';
    const lien = document.createElement('a');
    if (parMail) {
      lien.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Demande : ' + nomService)}&body=${encodeURIComponent(texte.replace(/\n/g, '\r\n'))}`;
    } else {
      lien.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
      lien.target = '_blank';
      lien.rel = 'noopener';
    }
    document.body.append(lien);
    lien.click();
    lien.remove();
    document.getElementById('etat').textContent = parMail
      ? `Votre messagerie s’ouvre avec le message prêt : il reste à l’envoyer. Rien ne s’ouvre ? Écrivez à ${EMAIL}.`
      : 'WhatsApp s’ouvre avec le message prêt : il reste à l’envoyer.';
  });
}

// Carte Google, chargée seulement à la demande
const carte = document.querySelector('.map');
if (carte) {
  carte.querySelector('button').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = carte.dataset.src;
    f.title = 'Carte : Champs de courses, Rufisque';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    carte.replaceChildren(f);
  });
}
