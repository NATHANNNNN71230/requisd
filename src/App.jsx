import { useEffect } from 'react';
import ImageCarousel3D from './components/ImageCarousel3D';
import AnimatedTextReveal from './components/AnimatedTextReveal.jsx';

const faceSetLaser = [
  { src: '/assets/face-2.png', alt: 'Portrait patient 1' },
  { src: '/assets/face-3.png', alt: 'Portrait patient 2' },
  { src: '/assets/face-6.png', alt: 'Portrait patient 3' },
];

const faceSetBody = [
  { src: '/assets/face-2.png', alt: 'Visuel corps gauche' },
  { src: '/assets/face-5.png', alt: 'Visuel corps centre' },
  { src: '/assets/face-4.png', alt: 'Visuel corps droite' },
];

const faceSetPlasma = [
  { src: '/assets/femmeg.jpg', alt: 'Patiente plasma 1' },
  { src: '/assets/milieu-corps.jpg', alt: 'Patiente plasma 2' },
  { src: '/assets/gauche-corps.jpg', alt: 'Patiente plasma 3' },
];

const carouselItems = [
  { src: '/assets/face-1.png', alt: 'Laser visage' },
  { src: '/assets/face-4.png', alt: 'Laser corps' },
  { src: '/assets/face-5.png', alt: 'Radiofréquence' },
  { src: '/assets/femmeg.jpg', alt: 'Plasma médical' },
  { src: '/assets/milieu-corps.jpg', alt: 'Bien-être corps' },
];

export default function App() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="top" className="hero">
        <nav className="hero-navbar" aria-label="Navigation principale">
          <a href="#top" className="nav-link nav-left" aria-label="Cabinet Epione">
            <img src="/assets/logo-cabinet.png" alt="Logo Cabinet Epione" className="nav-logo" />
          </a>
          <a
            className="nav-link nav-center"
            href="https://www.doctolib.fr/medecin-generaliste/marmande/elodie-martle"
            target="_blank"
            rel="noopener"
            aria-label="Prendre rendez-vous sur Doctolib"
          >
            <img src="/assets/doctolib-logo.png" alt="" role="presentation" />
          </a>
          <a
            className="nav-link nav-right"
            href="https://maps.google.com/?q=Cabinet+Dr+Elodie+Martle"
            target="_blank"
            rel="noopener"
            aria-label="Localiser le cabinet"
          >
            <img src="/assets/google-maps-pin.png" alt="" role="presentation" />
          </a>
        </nav>
      </section>

      <main>
        <p className="bio-intro">Qui Suis-Je ?</p>
        <section className="bio" aria-label="Biographie d'Élodie Martlé" data-reveal>
          <div className="bio-media" aria-label="Portrait de Dr Élodie Martlé">
            <img src="/assets/doctor-net.png" alt="Dr Élodie Martlé" />
          </div>
          <div className="bio-panel">
            <div className="bio-panel-skin">
              <img src="/assets/bloc-texte.png" alt="Motif bloc texte" aria-hidden="true" />
            </div>
            <div className="bio-panel-content">
              <p className="bio-heading">Dr Élodie Martlé</p>
              <ul>
                <li>Diplôme de la Faculté de Médecine d’Amiens</li>
                <li>Diplôme Universitaire d’Anatomie et de Morphologie — Amiens</li>
                <li>Formée aux techniques de Mésothérapie — Pitié-Salpêtrière</li>
                <li>Diplôme Universitaire Laser — Paris Descartes</li>
                <li>Diplôme Universitaire Gynécologie Esthétique & Injections — Henri Mondor</li>
                <li>Diplôme Universitaire Techniques d’Injection et de Comblement — Henri Mondor</li>
                <li>Diplôme Inter-Universitaire de Médecine Esthétique</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="fibonacci-mark" aria-hidden="true" data-reveal>
          <img src="/assets/courbe-fi.png" alt="Courbe de Fibonacci" />
        </div>

        <FacesRow faces={faceSetLaser} dataReveal />
        <ServiceCopy
          title="LASER VASCULAIRE"
          paragraphs={[
            "Le laser vasculaire est une lumière ayant pour cible l’hémoglobine des vaisseaux. La chaleur produite par la lumière laser permet une coagulation (fermeture) du vaisseau qui sera éliminé naturellement par le corps.",
            "Il faut en moyenne 3 séances pour éliminer plus de 50 % de la vascularisation que ce soit sur le visage (rosacée) ou sur les membres inférieurs (varicosités).",
            'Hommes et femmes sont concernés de 30 à 70 ans.',
            'Selon les zones traitées, les prix varient et seront définis lors d’une première consultation.',
            'De 80 € à 150 € par séance.',
          ]}
        />

        <FacesRow faces={faceSetBody} modifier="body" dataReveal />
        <ServiceCopy
          title="RADIOFRÉQUENCE & MICRO-AIGUILLES"
          modifier="orange"
          paragraphs={[
            'La radiofréquence est une méthode de remise en tension cutanée. Elle utilise un courant électrique générant de la chaleur lorsqu’il traverse la résistance de la peau.',
            'La chaleur produite (39 à 42 °C) et sa profondeur de pénétration stimulent les fibroblastes. Les tissus se retendent, le collagène et l’élastine sont relancés.',
            'Peau raffermie, pores et ridules atténués. S’utilise sur le visage et le corps.',
            'Hommes et femmes de 40 à 60 ans sont concernés.',
            'Les tarifs varient selon la zone et sont définis lors d’une première consultation.',
          ]}
        />

        <FacesRow faces={faceSetPlasma} modifier="plasma" dataReveal />
        <ServiceCopy
          title="PLASMA MÉDICAL"
          paragraphs={[
            'Le plasma médical est une technique de microchirurgie non invasive permettant une rétraction cutanée précise sans contact direct ni carbonisation. Agissant exclusivement sur l’épiderme, il favorise une cicatrisation rapide et traite efficacement cicatrices, rides localisées et relâchement des paupières.',
            'Résultats : peau raffermie, traits lissés, imperfections estompées.',
            'Hommes et femmes de 40 à 70 ans sont concernés.',
            'Les tarifs varient selon la zone et sont définis lors d’une première consultation.',
            'De 60 € à 300 € par séance.',
          ]}
        />

        <section className="carousel-wrapper" aria-label="Galerie des services" data-reveal>
          <h2>Galerie des Services</h2>
          <ImageCarousel3D items={carouselItems} />
        </section>

        <footer className="site-footer" data-reveal>
          <div className="footer-grid">
            <div>
              <p className="footer-brand">Cabinet Epione</p>
              <p>Dr Élodie Martlé</p>
              <p>17 rue des Lys · 47200 Marmande</p>
            </div>
            <div>
              <p className="footer-heading">Contact</p>
              <a href="tel:+33000000000">+33 0 00 00 00 00</a>
              <a href="mailto:contact@cabinet-epione.fr">contact@cabinet-epione.fr</a>
              <p>Du lundi au samedi — sur rendez-vous</p>
            </div>
            <div>
              <p className="footer-heading">Liens rapides</p>
              <a href="#services">Services</a>
              <a href="#top">Biographie</a>
              <a href="https://www.doctolib.fr/medecin-generaliste/marmande/elodie-martle" target="_blank" rel="noopener">
                Réserver sur Doctolib
              </a>
            </div>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} Dr Élodie Martlé — Tous droits réservés.</p>
        </footer>
      </main>
    </>
  );
}

function FacesRow({ faces, modifier, dataReveal }) {
  return (
    <div
      className={`service-faces ${modifier ? `service-faces--${modifier}` : ''}`}
      aria-hidden="true"
      data-reveal={dataReveal ? true : undefined}
    >
      {faces.map((face, index) => (
        <div className="service-face" key={`${face.src}-${index}`}>
          <img src={face.src} alt={face.alt} />
        </div>
      ))}
    </div>
  );
}

function ServiceCopy({ title, paragraphs, modifier }) {
  const headingId = title.toLowerCase().replace(/[^a-z0-9]+/gi, '-');
  return (
    <section className={`service-copy ${modifier ? `service-copy--${modifier}` : ''}`} aria-labelledby={headingId} data-reveal>
      <div className="service-copy-text">
        <p id={headingId} className="service-copy-title">
          <AnimatedTextReveal text={title} />
        </p>
        {paragraphs.map((text, i) => (
          <AnimatedTextReveal key={i} text={text} className="service-paragraph" />
        ))}
      </div>
    </section>
  );
}
