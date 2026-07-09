import type { Lang } from '../i18n';

/**
 * Legal copy kept out of the marketing content JSON on purpose.
 * The Impressum legal data lives in site.ts (IMPRESSUM) and stays in German by
 * convention; only labels/headings are localized here.
 *
 * NOTE FOR THE OPERATOR: the Datenschutzerklärung below is a solid, honest,
 * cookie-free draft — please have it (and the Impressum) reviewed against your
 * actual data processing and by legal counsel before publishing.
 */

export type LegalSection = { h: string; p: string[]; links?: { label: string; href: string }[] };

type LegalCopy = {
  impressum: {
    title: string;
    lead: string;
    labProvider: string;
    labPost: string;
    labRep: string;
    labRegister: string;
    labAuthority: string;
    labContact: string;
    labResponsible: string;
    labDispute: string;
    backHome: string;
  };
  datenschutz: {
    title: string;
    lead: string;
    updated: string;
    labController: string;
    sections: LegalSection[];
  };
};

const OSM_PRIVACY = 'https://wiki.osmfoundation.org/wiki/Privacy_Policy';
const KIGAROO_PRIVACY = 'https://www.kigaroo.de/datenschutz';

export const LEGAL: Record<Lang, LegalCopy> = {
  de: {
    impressum: {
      title: 'Impressum',
      lead: 'Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).',
      labProvider: 'Diensteanbieter',
      labPost: 'Postanschrift',
      labRep: 'Vertretungsberechtigt',
      labRegister: 'Registereintrag',
      labAuthority: 'Aufsichtsbehörde',
      labContact: 'Kontakt',
      labResponsible: 'Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)',
      labDispute: 'Verbraucherstreitbeilegung',
      backHome: 'Zurück zur Startseite',
    },
    datenschutz: {
      title: 'Datenschutz',
      lead: 'Diese Website ist bewusst datensparsam und cookie-frei gestaltet.',
      updated: 'Stand',
      labController: 'Verantwortlicher',
      sections: [
        {
          h: 'Keine Cookies, keine Tracking-Dienste',
          p: [
            'Diese Website setzt keine Cookies und bindet keine Analyse-, Werbe- oder Social-Media-Dienste ein. Es findet kein Tracking und keine Reichweitenmessung statt.',
          ],
        },
        {
          h: 'Server-Logfiles',
          p: [
            'Beim Aufruf der Website verarbeitet unser Hosting-Anbieter automatisch technische Zugriffsdaten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp). Diese Daten sind für den sicheren Betrieb erforderlich (Art. 6 Abs. 1 lit. f DSGVO) und werden nur kurzzeitig gespeichert.',
          ],
        },
        {
          h: 'Schriftarten',
          p: [
            'Alle Schriften werden von unserem eigenen Server ausgeliefert. Es besteht keine Verbindung zu Google Fonts oder anderen externen Anbietern.',
          ],
        },
        {
          h: 'Karten (OpenStreetMap)',
          p: [
            'Die Standort-Karten werden erst geladen, wenn sie in den sichtbaren Bereich gelangen. Erst dann werden Kartenkacheln von der OpenStreetMap Foundation (Vereinigtes Königreich) geladen; dabei wird Ihre IP-Adresse an deren Server übermittelt. Es werden keine Google-Maps-Dienste verwendet.',
          ],
          links: [{ label: 'Datenschutzerklärung der OpenStreetMap Foundation', href: OSM_PRIVACY }],
        },
        {
          h: 'Anmeldung über Kigaroo',
          p: [
            'Für die Platzanfrage verlinken wir auf das externe Portal Kigaroo. Sobald Sie diesem Link folgen, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.',
          ],
          links: [{ label: 'Datenschutz bei Kigaroo', href: KIGAROO_PRIVACY }],
        },
        {
          h: 'Kontaktaufnahme',
          p: [
            'Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben ausschließlich zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO).',
          ],
        },
        {
          h: 'Ihre Rechte',
          p: [
            'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten sowie ein Beschwerderecht bei einer Aufsichtsbehörde (in Berlin: Berliner Beauftragte für Datenschutz und Informationsfreiheit).',
          ],
        },
      ],
    },
  },

  es: {
    impressum: {
      title: 'Aviso legal',
      lead: 'Información conforme al § 5 DDG (ley alemana de servicios digitales).',
      labProvider: 'Prestador del servicio',
      labPost: 'Dirección postal',
      labRep: 'Representación',
      labRegister: 'Registro mercantil',
      labAuthority: 'Autoridad de supervisión',
      labContact: 'Contacto',
      labResponsible: 'Responsable del contenido (§ 18, ap. 2 MStV)',
      labDispute: 'Resolución de litigios de consumo',
      backHome: 'Volver al inicio',
    },
    datenschutz: {
      title: 'Protección de datos',
      lead: 'Esta web está diseñada de forma minimalista y sin cookies.',
      updated: 'Última actualización',
      labController: 'Responsable',
      sections: [
        {
          h: 'Sin cookies ni servicios de seguimiento',
          p: [
            'Esta web no utiliza cookies ni integra servicios de análisis, publicidad o redes sociales. No se realiza ningún seguimiento ni medición de audiencia.',
          ],
        },
        {
          h: 'Archivos de registro del servidor',
          p: [
            'Al acceder a la web, nuestro proveedor de alojamiento procesa automáticamente datos técnicos de acceso (p. ej. dirección IP, fecha y hora, página solicitada, tipo de navegador). Estos datos son necesarios para un funcionamiento seguro (art. 6.1.f RGPD) y se conservan solo brevemente.',
          ],
        },
        {
          h: 'Tipografías',
          p: [
            'Todas las tipografías se sirven desde nuestro propio servidor. No existe conexión con Google Fonts ni con otros proveedores externos.',
          ],
        },
        {
          h: 'Mapas (OpenStreetMap)',
          p: [
            'Los mapas de ubicación solo se cargan cuando entran en el área visible. Solo entonces se cargan las teselas de la OpenStreetMap Foundation (Reino Unido) y se transmite su dirección IP a sus servidores. No se utilizan servicios de Google Maps.',
          ],
          links: [{ label: 'Política de privacidad de la OpenStreetMap Foundation', href: OSM_PRIVACY }],
        },
        {
          h: 'Inscripción a través de Kigaroo',
          p: [
            'Para la solicitud de plaza enlazamos con el portal externo Kigaroo. En cuanto sigue ese enlace, se aplica la política de privacidad del proveedor correspondiente.',
          ],
          links: [{ label: 'Protección de datos en Kigaroo', href: KIGAROO_PRIVACY }],
        },
        {
          h: 'Contacto',
          p: [
            'Si nos contacta por correo electrónico o por teléfono, tratamos sus datos exclusivamente para gestionar su solicitud (art. 6.1.b y f RGPD).',
          ],
        },
        {
          h: 'Sus derechos',
          p: [
            'Tiene derecho de acceso, rectificación, supresión y limitación del tratamiento de sus datos personales, así como a presentar una reclamación ante una autoridad de control (en Berlín: la Autoridad de Protección de Datos de Berlín).',
          ],
        },
      ],
    },
  },

  en: {
    impressum: {
      title: 'Legal notice',
      lead: 'Information pursuant to § 5 DDG (German Digital Services Act).',
      labProvider: 'Service provider',
      labPost: 'Postal address',
      labRep: 'Represented by',
      labRegister: 'Register entry',
      labAuthority: 'Supervisory authority',
      labContact: 'Contact',
      labResponsible: 'Responsible for content (§ 18 (2) MStV)',
      labDispute: 'Consumer dispute resolution',
      backHome: 'Back to home',
    },
    datenschutz: {
      title: 'Privacy',
      lead: 'This website is intentionally data-minimal and cookie-free.',
      updated: 'Last updated',
      labController: 'Controller',
      sections: [
        {
          h: 'No cookies, no tracking services',
          p: [
            'This website sets no cookies and embeds no analytics, advertising or social-media services. No tracking or audience measurement takes place.',
          ],
        },
        {
          h: 'Server log files',
          p: [
            'When you visit the site, our hosting provider automatically processes technical access data (e.g. IP address, date and time, page requested, browser type). This data is required for secure operation (Art. 6(1)(f) GDPR) and is stored only briefly.',
          ],
        },
        {
          h: 'Fonts',
          p: [
            'All fonts are served from our own server. There is no connection to Google Fonts or any other external provider.',
          ],
        },
        {
          h: 'Maps (OpenStreetMap)',
          p: [
            'The location maps are only loaded once they scroll into view. Only then are map tiles loaded from the OpenStreetMap Foundation (United Kingdom), which transmits your IP address to their servers. No Google Maps services are used.',
          ],
          links: [{ label: 'OpenStreetMap Foundation privacy policy', href: OSM_PRIVACY }],
        },
        {
          h: 'Enrolment via Kigaroo',
          p: [
            'For enrolment enquiries we link to the external Kigaroo portal. As soon as you follow that link, the privacy policy of the respective provider applies.',
          ],
          links: [{ label: 'Privacy at Kigaroo', href: KIGAROO_PRIVACY }],
        },
        {
          h: 'Contacting us',
          p: [
            'If you contact us by email or phone, we process your details solely to handle your enquiry (Art. 6(1)(b) and (f) GDPR).',
          ],
        },
        {
          h: 'Your rights',
          p: [
            'You have the right to access, rectification, erasure and restriction of the processing of your personal data, as well as the right to lodge a complaint with a supervisory authority (in Berlin: the Berlin Commissioner for Data Protection and Freedom of Information).',
          ],
        },
      ],
    },
  },
};
