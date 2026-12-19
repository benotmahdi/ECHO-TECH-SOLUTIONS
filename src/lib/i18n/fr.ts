import type { Dict } from "./en";

export const fr: Dict = {
  dir: "ltr",
  seo: {
    title: "ECHO : Caisse hors ligne pour barbiers, salons et spas",
    description:
      "ECHO est un logiciel de caisse bureau hors ligne pour barbershops, salons de beauté et spas dans le monde entier. Ventes, commissions, clients, stock et caisse.",
  },
  nav: {
    features: "Fonctions",
    setups: "Versions",
    pricing: "Tarifs",
    support: "Assistance",
    privacy: "Confidentialité",
    demo: "Réserver une démo",
    order: "Commander",
    language: "Langue",
  },
  hero: {
    title: "Caisse hors ligne pour votre comptoir.",
    sub: "Logiciel de caisse professionnel pour barbershops, salons et spas partout dans le monde. Gérez ventes, commissions par employé, clients, stock et caisse sans Internet.",
    order: "Commander ECHO",
    demo: "Réserver une démo",
    whatsapp: "WhatsApp",
    switchLabel: "Aperçu de la version",
    captionByVariant: {
      barberos: "BarberOS : thèmes sombre et clair, multi-devises",
      salonos: "SalonOS : coiffure, coloration, manucure et produits",
      spaos: "SpaOS : massages, soins visage, bien-être et commissions",
    },
  },
  explorer: {
    title: "L'application bureau en conditions réelles.",
    sub: "Chaque écran ci-dessous provient directement d'ECHO sous Windows. Changez de module, de thème, de langue ou de version.",
    tabs: {
      pos: "Caisse",
      dashboard: "Tableau de bord",
      staff: "Équipe",
      clients: "Clients",
      financials: "Finances",
    },
    editionLabel: "Version",
    themeLabel: "Thème",
    dark: "Sombre",
    light: "Clair",
    appLangLabel: "Aperçu",
    details: {
      pos: {
        title: "Encaissement rapide au comptoir",
        body: "Facturez prestations et produits en quelques secondes, affectez chaque ligne à son employé, appliquez des remises, vendez des cartes cadeaux et utilisez un lecteur de codes-barres USB ou Bluetooth.",
      },
      dashboard: {
        title: "Chiffres de journée en direct",
        body: "Consultez recettes encaissées, commissions dues aux employés, dépenses, bénéfice net et solde attendu en caisse sur un écran unifié.",
      },
      staff: {
        title: "Commissions par employé",
        body: "Suivez chiffre d'affaires, commissions gagnées, avances de caisse, versements effectués et congés pour chaque membre de l'équipe.",
      },
      clients: {
        title: "Clients, fidélité et soldes",
        body: "Centralisez coordonnées clients, points de fidélité, historique de visites, dettes et remboursements, avec export CSV et Excel.",
      },
      financials: {
        title: "Sessions de caisse et bilans",
        body: "Ouvrez et clôturez la caisse proprement, contrôlez les écarts de tiroir, consultez les journaux et générez les rapports Z visuels.",
      },
    },
  },
  setups: {
    title: "Un moteur. Trois versions.",
    sub: "ECHO est livré comme une application neutre. Votre clé d'activation hors ligne configure son nom, son catalogue de départ et sa couleur signature.",
    items: [
      {
        id: "barberos" as const,
        name: "BarberOS",
        audience: "Pour les barbershops",
        desc: "Accent or, encaissement rapide prestations et produits, commissions par employé, avances et clôture de caisse quotidienne.",
      },
      {
        id: "salonos" as const,
        name: "SalonOS",
        audience: "Pour salons de coiffure, beauté et onglerie",
        desc: "Accent rose, catalogue coupes, coiffage, coloration, manucure et pédicure, stock boutique et fidélité client.",
      },
      {
        id: "spaos" as const,
        name: "SpaOS",
        audience: "Pour spas et centres de bien-être",
        desc: "Accent sarcelle, soins du corps et du visage, suivi des commissions praticiens, cartes cadeaux et bilans financiers.",
      },
    ],
    cta: "Commander cette version",
  },
  reliability: {
    title: "Vos données restent sur votre PC.",
    sub: "Aucune dépendance au cloud, aucun loyer mensuel obligatoire, aucun arrêt si la connexion coupe.",
    points: [
      {
        title: "Base locale hors ligne",
        body: "Toutes vos ventes, fiches employés, stocks et sessions de caisse restent enregistrés dans une base locale sur votre poste Windows.",
      },
      {
        title: "Sauvegardes démarrage et fermeture",
        body: "ECHO copie automatiquement sa base à chaque ouverture et à chaque fermeture en gardant les 30 dernières copies, avec sauvegarde manuelle et exports CSV/Excel.",
      },
      {
        title: "Reçus visuels sur WhatsApp",
        body: "Générez des reçus et rapports Z en image nette, prêts à enregistrer ou envoyer sur WhatsApp Desktop sans imprimante thermique obligatoire.",
      },
      {
        title: "Rôles et licence liée au poste",
        body: "Les accès gérant et caissier protègent bilans et réglages, tandis que les clés signées lient la licence hors ligne à l'ordinateur du comptoir.",
      },
    ],
  },
  global: {
    title: "Conçu pour l'international.",
    sub: "Adapté aux salons et spas de tout pays avec interface multilingue, devise configurable et accompagnement à distance.",
    languagesTitle: "Six langues dans l'application",
    languagesBody:
      "Basculez instantanément entre français, anglais, arabe (droite à gauche complet), espagnol, italien et portugais.",
    languages: ["Français", "Anglais", "Arabe", "Espagnol", "Italien", "Portugais"],
    currenciesTitle: "Votre devise locale",
    currenciesBody:
      "Réglez le symbole monétaire et les décimales une seule fois : EUR, USD, GBP, CAD, CHF, DZD, MAD, TND, SAR, AED ou autre devise.",
    currencies: ["EUR", "USD", "GBP", "CAD", "CHF", "DZD", "MAD", "TND", "SAR", "AED"],
    deliveryTitle: "Livraison numérique mondiale et installation assistée",
    deliveryBody:
      "Recevez votre programme et votre clé d'activation hors ligne partout dans le monde avec prise en main vidéo en direct, ou installation locale sur clé USB.",
  },
  pricing: {
    title: "Tarifs clairs. Caisse acquise.",
    sub: "Tarifs dans votre devise locale pour un poste de comptoir avec équipe illimitée et zéro frais par employé.",
    editionLabel: "Édition logicielle",
    barberSalonLabel: "BarberOS / SalonOS",
    spaLabel: "SpaOS",
    byMarket: {
      dz: {
        badge: "Offre Fondateurs-10 : {live} clients actifs · {left} places restantes",
        plans: [
          {
            id: "dzSoftware" as const,
            name: "ECHO Logiciel Seul",
            period: "Fondateurs-10 à vie · Standard {softwareStd}",
            desc: "Logiciel bureau 100 % hors ligne (BarberOS, SalonOS ou SpaOS) : équipe illimitée sur 1 PC, 6 langues, reçus visuels & rapports Z sur WhatsApp, 12 mois de mises à jour et support.",
            note: "Tarif Fondateurs-10 ({softwareFounding}) pour les 10 premiers salons ({left} places restantes) avant le tarif standard ({softwareStd}). 2e poste à -50 % (+{extraPcFounding} Fondateurs). {zero}/mois à vie.",
            cta: "Commander l'offre Fondateurs",
            highlights: [
              "{zero}/mois à vie après installation unique",
              "Personnel, coiffeurs et fauteuils illimités sur 1 PC",
              "Paiement BaridiMob, CCP ou espèces à l'installation",
              "Tarif standard dès le 11e client : {softwareStd} à vie",
            ],
          },
          {
            id: "dzSynced" as const,
            name: "Système Complet Synchronisé",
            period: "Offre Phare Fondateurs-10 (valeur {syncedValue} · -{syncedSaving})",
            desc: "Associe ECHO Logiciel Seul ({softwareFounding}), un site de réservation dédié ({siteFounding}) et le moteur de synchronisation entre réservations web et caisse.",
            note: "1re année hébergement et sync gratuits ; puis {syncedRenewal}/an dès la 2e année (la caisse reste hors ligne à {zero}/mois en permanence). Paiement en 2 fois : {split} à l'installation + {split} sous 30 jours. Mise à niveau depuis Logiciel Seul : +{upgradeDelta}. Site web livré dès maintenant ; sync caisse directe prévue avec la v2.0. Standard : {syncedStd}.",
            cta: "Commander le Pack Complet",
            highlights: [
              "Paiement en 2 fois : {split} + {split} à 30 jours",
              "Caisse POS + Site de réservation + Sync planifiée",
              "Hébergement & sync An 1 gratuits ({syncedRenewal}/an ensuite)",
              "Passage depuis l'offre à {softwareFounding} pour +{upgradeDelta}",
            ],
          },
          {
            id: "dzSite" as const,
            name: "Site de Réservation Seul",
            period: "Web autonome · 1re année incluse",
            desc: "Site de prise de rendez-vous en ligne personnalisé aux couleurs de votre salon avec sous-domaine et hébergement inclus la première année.",
            note: "À partir de la 2e année : {siteRenewal}/an pour hébergement et maintenance du domaine. Tarif standard dès le 11e client : {siteStd}.",
            cta: "Commander le site seul",
            highlights: [
              "Site de réservation mobile et bureau sur mesure",
              "Sous-domaine et hébergement offerts la 1re année",
              "À partir de l'an 2 : {siteRenewal}/an",
              "Tarif standard après la phase Fondateurs : {siteStd}",
            ],
          },
        ],
        specs: [
          {
            label: "Statut Fondateurs-10",
            value:
              "{left} places restantes sur 10 ({live} clients actifs), puis tarifs locaux standards ({softwareStd} / {syncedStd}).",
          },
          {
            label: "Paiement en 2 fois (30 j)",
            value:
              "50 % à l'installation ({split}) + 50 % à 30 jours ({split}) ; clé temporaire 30 j convertie en clé permanente.",
          },
          {
            label: "Mise à niveau client",
            value:
              "Passez de Logiciel Seul ({softwareFounding}) au Pack Complet pour +{upgradeDelta} (plafonné à {syncedFounding}).",
          },
          {
            label: "Règlement local & 2e PC",
            value:
              "BaridiMob, CCP ou espèces à l'installation. 2e PC à -50 % (+{extraPcFounding} Fondateurs / +{extraPcStd} Std).",
          },
          {
            label: "Pack matériel & menu",
            value:
              "+{hardwareMin} à {hardwareMax} en option : douchette code-barres, préparation poste et saisie sur site.",
          },
          {
            label: "Prérequis Windows",
            value: "Windows 10/11 (64 bits), 4 Go RAM, 500 Mo libres, écran 1280 × 672+.",
          },
        ],
      },
      standard: {
        plans: [
          {
            id: "lifetime" as const,
            name: "Licence à vie",
            period: "Achat unique · v1.x",
            desc: "Licence hors ligne permanente pour 1 PC de comptoir avec équipe illimitée, 6 langues, reçus visuels WhatsApp et 12 mois de mises à jour v1.x et support WhatsApp.",
            noteBase:
              "Après la 1re année, ECHO v1.x continue à fonctionner indéfiniment à {zero}/mois.",
            noteCare:
              "Suivi annuel optionnel an 2+ : {care}/an (mises à jour v2.0+ et transferts de licence).",
            noteExtraPc: "2e poste à -50 % (+{extraPc}).",
            noteExtraPcGeneric: "Postes supplémentaires à 50 % du tarif de base.",
            cta: "Commander la licence à vie",
            highlights: [
              "{zero}/mois de loyer logiciel à vie sur votre PC",
              "Barbiers, coiffeurs ou praticiens illimités ({zero}/poste)",
              "BarberOS & SalonOS : {barberSalon} · SpaOS : {spa}",
              "Crédit 100 % des 2 premiers mois si passage sous 60 jours",
            ],
          },
          {
            id: "annual" as const,
            name: "Formule annuelle",
            period: "Par an · -{savePct} %",
            desc: "Accès complet au logiciel de caisse hors ligne pendant 12 mois sur votre PC avec mises à jour continues et accompagnement direct inclus.",
            note: "Inclut BarberOS, SalonOS ou SpaOS sur 1 PC avec équipe illimitée. 2e poste à 50 % du tarif de base et passage à vie possible à tout moment.",
            cta: "Commander la formule annuelle",
            highlights: [
              "Logiciel bureau complet hors ligne sur 1 PC",
              "Économie de {savePct} % face au règlement mensuel",
              "6 langues, devise locale et 30 sauvegardes auto",
              "Support WhatsApp, e-mail et installation en vidéo",
            ],
          },
          {
            id: "monthly" as const,
            name: "Formule mensuelle",
            period: "Par mois · Logiciel seul",
            desc: "Accès mensuel souple pour 1 PC avec équipe illimitée et zéro frais par siège. Passez à la licence à vie sous 60 jours avec crédit intégral.",
            monthlySyncedAddendum:
              " ({monthlySynced}/mois avec site de réservation sur mesure et sync gérée.)",
            note: "100 % de vos 2 premiers mois payés sont déduits du prix de la licence à vie en cas de passage dans les 60 premiers jours.",
            cta: "Démarrer au mois",
            highlights: [
              "Fonctionnement complet hors ligne sur Windows",
              "Équipe et fauteuils illimités sur un même poste",
              "Crédit intégral de 2 mois vers la licence à vie (60 j)",
              "Postes supplémentaires à 50 % du tarif de base",
            ],
          },
          {
            id: "bundle" as const,
            name: "Site de réservation & Pack Synchronisé",
            period: "Installation unique · Caisse + Site",
            descWithSite:
              "Site de réservation dédié pour vos clients ({siteSetup} + {siteMonthly}/mois seul) ou Pack Complet Synchronisé ({syncedRange}, 1re année d'hébergement incluse).",
            descSyncedOnly:
              "Le Pack Complet Synchronisé ({syncedRange} une fois) associe votre licence à vie à un site de réservation en ligne à votre marque.",
            noteBase:
              "Les sites sur mesure sont livrés dès maintenant ; la synchronisation directe caisse arrive avec la v2.0. Votre caisse reste utilisable à vie à {zero}/mois.",
            noteSyncHosting: "Hébergement & sync dès la 2e année (optionnel) : {syncHosting}/an.",
            noteMonthlySynced: "({monthlySynced}/mois en formule mensuelle).",
            cta: "Demander le pack sur mesure",
            highlights: [
              "Site de réservation personnalisé à votre marque",
              "Pack Complet associant licence à vie et site dédié",
              "Design mobile adapté aux réservations et tarifs",
              "Caisse hors ligne 100 % autonome à tout moment",
            ],
          },
        ],
        specs: {
          seats: {
            label: "Zéro frais par siège",
            value: "Collaborateurs, fauteuils et cabines illimités sur 1 PC ({zero}/poste).",
          },
          extraPcExact: {
            label: "2e poste (-50 %)",
            value: "Licence poste supplémentaire à moitié prix (+{extraPc} sur licence à vie).",
          },
          extraPcGeneric: {
            label: "2e poste (-50 %)",
            value: "Licences postes supplémentaires à 50 % du tarif de base.",
          },
          upgradeCredit: {
            label: "Crédit passage 60 jours",
            value:
              "Passez du mensuel à la licence à vie sous 60 jours : 2 mois remboursés à 100 %.",
          },
          careExact: {
            label: "Suivi an 2+ (optionnel)",
            value: "{care}/an pour les versions majeures v2.0+ ; v1.x reste acquis gratuitement.",
          },
          careFallback: {
            label: "Mises à jour & support an 1",
            value: "12 mois de mises à jour v1.x et support WhatsApp inclus ; v1.x reste acquis.",
          },
          syncExact: {
            label: "Hébergement & sync an 2+",
            value:
              "{syncHosting}/an pour maintenir le site de réservation et la sync après l'an 1.",
          },
          syncFallback: {
            label: "Autonomie hors ligne",
            value:
              "Votre caisse Windows fonctionne hors ligne à vie ; site web et sync disponibles sur devis.",
          },
          windows: {
            label: "Prérequis Windows",
            value:
              "Windows 10/11 (64 bits), 4 Go RAM, 500 Mo libres, 1280 × 672+ (douchette USB/BT).",
          },
        },
      },
    },
    termsTitle: "Conditions commerciales et matériel",
  },
  finalCta: {
    title: "Installez ECHO sur votre comptoir.",
    sub: "Réservez une démonstration en direct ou demandez votre offre de licence.",
    whatsapp: "Discuter sur WhatsApp",
    whatsappMessage: "Bonjour, j'aimerais en savoir plus sur ECHO.",
    emailSubject: "Demande ECHO",
  },
  theme: {
    dark: "Changer de thème clair ou sombre",
  },
  support: {
    title: "Assistance",
    description:
      "Assistance ECHO : livraison, installation, activation hors ligne, sauvegardes, devises, reçus WhatsApp, changement de PC et contact.",
    lede: "Réponses utiles pour installer, sauvegarder et utiliser ECHO chaque jour.",
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Comment ECHO est-il livré et installé ?",
        a: "ECHO est livré en téléchargement numérique dans le monde entier (ou sur clé USB localement). Copiez le dossier dans C:\\ECHO, créez un raccourci vers ECHO.exe et lancez-le. Nous pouvons vous accompagner en appel vidéo.",
      },
      {
        q: "Quelle configuration Windows est requise ?",
        a: "Windows 10 ou Windows 11 (64 bits), au moins 4 Go de mémoire vive, 500 Mo d'espace libre et un écran 1366 × 768 ou supérieur (fenêtre minimale 1280 × 672).",
      },
      {
        q: "Comment fonctionne l'activation hors ligne ?",
        a: "Au premier démarrage, entrez la clé générée pour l'identifiant machine de votre poste et confirmez votre édition (BarberOS, SalonOS ou SpaOS). Aucune connexion Internet n'est requise.",
      },
      {
        q: "Comment fonctionnent les sauvegardes et exports ?",
        a: "ECHO copie automatiquement sa base de données à chaque ouverture et fermeture dans le dossier backups (30 dernières copies conservées). Vous pouvez aussi sauvegarder manuellement ou exporter vers CSV et Excel (.xlsx).",
      },
      {
        q: "Faut-il une imprimante thermique ou un tiroir-caisse connecté ?",
        a: "Non. ECHO produit des reçus et rapports Z en image nette, enregistrables ou envoyables par WhatsApp Desktop. Les lecteurs de codes-barres USB et Bluetooth sont pris en charge.",
      },
      {
        q: "Que faire si je change d'ordinateur ?",
        a: "Copiez simplement le dossier ECHO (contenant votre base de données et vos sauvegardes) sur le nouveau PC, relevez son identifiant machine et contactez l'assistance pour recevoir gratuitement une clé de remplacement.",
      },
      {
        q: "Quelles langues et devises sont prises en charge ?",
        a: "L'application bureau existe en français, anglais, arabe (RTL), espagnol, italien et portugais. Vous configurez librement le symbole de devise et les décimales de votre établissement dans les réglages pour tous les écrans, reçus et rapports Z.",
      },
      {
        q: "Comment fonctionnent les tarifs et la devise locale ?",
        a: "Les tarifs s'affichent automatiquement dans votre devise locale selon votre région. Contactez-nous sur WhatsApp ou à contact@echosoft.online pour des licences multi-postes ou un devis d'installation sur mesure.",
      },
    ],
    formTitle: "Contacter l'assistance",
    formSub:
      "Écrivez-nous ici, par e-mail à contact@echosoft.online ou sur WhatsApp. Réponse en français, anglais ou arabe.",
    name: "Votre nom",
    email: "Adresse e-mail",
    phone: "Numéro de téléphone (facultatif)",
    message: "Votre message",
    messageHint:
      "Ajoutez si possible la version d'ECHO et l'identifiant machine (Aide > À propos).",
    submit: "Envoyer à l'assistance",
    successTitle: "Message reçu.",
    successBody: "Nous vous répondrons rapidement par e-mail ou téléphone.",
  },
  privacy: {
    supportLink: "Ouvrir l'assistance",
    whatsapp: "Écrire sur WhatsApp",
    title: "Confidentialité",
    description:
      "Ce que le site echosoft.online recueille via ses formulaires, pourquoi, où vont les données et vos droits.",
    lede: "Explication claire des données collectées sur ce site et de leur traitement.",
    updated: "Dernière mise à jour : 18 décembre 2026",
    sections: [
      {
        title: "Données collectées",
        paragraphs: [
          "Commandes : nom de l'établissement, adresse e-mail, téléphone et édition choisie (BarberOS, SalonOS ou SpaOS).",
          "Demandes de démo : adresse e-mail et numéro de téléphone.",
          "Assistance : nom, adresse e-mail, téléphone facultatif et message (ainsi que version d'ECHO et identifiant machine si fournis).",
          "Aucun compte utilisateur ni donnée bancaire n'est collecté sur ce site.",
        ],
      },
      {
        title: "Finalité",
        paragraphs: [
          "Vos informations servent uniquement à préparer votre offre de licence, planifier votre démo et assurer le support technique. Elles ne sont jamais vendues ni cédées.",
        ],
      },
      {
        title: "Prestataires et hébergement",
        paragraphs: [
          "Les formulaires transitent par Formspree (formspree.io, États-Unis) pour acheminer votre message vers notre équipe.",
          "Les échanges via WhatsApp relèvent des services WhatsApp (Meta) selon sa politique de confidentialité.",
          "Le site est hébergé sur Vercel, qui conserve de brefs journaux techniques (adresses IP) pour la disponibilité et la sécurité.",
          "Aucun traceur publicitaire, aucune mesure d'audience tierce et aucun chargement externe de polices ou scripts.",
        ],
      },
      {
        title: "Stockage navigateur",
        paragraphs: [
          "Seuls le cookie echo_lang (langue choisie) et la clé locale echo.theme (thème clair ou sombre) sont enregistrés sur votre appareil. L'affichage des tarifs dans votre devise locale s'effectue côté serveur à partir des en-têtes standards de région du CDN, sans cookie de suivi ni traceur tiers.",
        ],
      },
      {
        title: "Conservation et droits",
        paragraphs: [
          "Les demandes sans suite sont conservées 12 mois au maximum après le dernier échange. Les dossiers clients sont conservés pendant la durée du support et des obligations comptables.",
          "Conformément à la loi algérienne n° 18-07 et aux principes applicables de protection des données, vous pouvez demander l'accès, la rectification ou la suppression de vos coordonnées par e-mail à contact@echosoft.online, via l'assistance ou sur WhatsApp.",
        ],
      },
    ],
  },
  notFound: {
    title: "Page introuvable",
    body: "Cette page n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    help: "Obtenir de l'aide",
  },
  error: {
    title: "Cette page ne s'est pas chargée",
    body: "Un incident s'est produit. Réessayez ou revenez à l'accueil.",
    retry: "Réessayer",
    home: "Accueil",
  },
  footer: {
    tagline: "Logiciel de caisse bureau hors ligne pour barbiers, salons de beauté et spas.",
    rights: "Tous droits réservés.",
  },
  v3: {
    hero: {
      title: "Caisse hors ligne pour votre comptoir.",
      order: "Commander ECHO",
      demo: "Réserver une démo",
    },
    order: {
      title: "Commander ECHO",
      sub: "Indiquez votre établissement pour recevoir le tarif et les modalités d'installation.",
      shop: "Nom de l'établissement",
      phone: "Numéro de téléphone",
      email: "Adresse e-mail",
      os: "Quelle édition souhaitez-vous ?",
      submit: "Demander une offre",
    },
    demo: {
      title: "Réserver une démo",
      sub: "Laissez vos coordonnées pour découvrir ECHO en direct en appel vidéo ou sur place.",
      email: "Adresse e-mail",
      phone: "Numéro de téléphone",
      submit: "Réserver ma démo",
    },
    form: {
      sending: "Envoi…",
      required: "Ce champ est obligatoire",
      invalidEmail: "Saisissez une adresse e-mail valide",
      invalidPhone: "Saisissez un numéro de téléphone valide",
      successTitle: "Demande reçue.",
      successBody: "Notre équipe vous recontactera très vite.",
      error: "Impossible d'envoyer le message. Vérifiez votre connexion ou écrivez sur WhatsApp.",
      tooLong: "{n} caractères maximum",
      tooFast: "Envoi trop rapide. Vérifiez vos informations et réessayez.",
      privacyNote: "Utilisé uniquement pour répondre à votre demande.",
      privacyLink: "Confidentialité",
      close: "Fermer",
    },
  },
};
