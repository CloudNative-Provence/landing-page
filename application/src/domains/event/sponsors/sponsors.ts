import type { ImageMetadata } from 'astro';
import apeFactory from '~/assets/images/sponsors/ape-factory.webp';
import aviatrix from '~/assets/images/sponsors/aviatrix.svg';
import blackswift from '~/assets/images/sponsors/blackswift.svg';
import castAi from '~/assets/images/sponsors/cast-ai.svg';
import chainguard from '~/assets/images/sponsors/chainguard.svg';
import cncf from '~/assets/images/sponsors/cncf.svg';
import dellTechnologies from '~/assets/images/sponsors/dell-technologies.png';
import doctolib from '~/assets/images/sponsors/doctolib.svg';
import donow from '~/assets/images/sponsors/donow.svg';
import exoscale from '~/assets/images/sponsors/exoscale.svg';
import gravitek from '~/assets/images/sponsors/gravitek.webp';
import hoverkraft from '~/assets/images/sponsors/hoverkraft.svg';
import ikkiLeague from '~/assets/images/sponsors/ikki-league.svg';
import kraftr from '~/assets/images/sponsors/kraftr.webp';
import monacoDigital from '~/assets/images/sponsors/monaco-digital.png';
import navalGroup from '~/assets/images/sponsors/naval-group.svg';
import nutanix from '~/assets/images/sponsors/nutanix.svg';
import redHat from '~/assets/images/sponsors/red-hat.svg';
import smartTribune from '~/assets/images/sponsors/smart-tribune.webp';
import teleport from '~/assets/images/sponsors/teleport.svg';
import waays from '~/assets/images/sponsors/waays.svg';
import type { AppLang } from '~/i18n/routes';

export const sponsorTiers = ['platinum', 'gold', 'silver', 'community'] as const;
export type SponsorTier = (typeof sponsorTiers)[number];

export interface Sponsor {
  id: string;
  name: string;
  url: string;
  tier: SponsorTier;
  logo: ImageMetadata;
  /** A partner sharing this sponsorship entry and tier. */
  coSponsor?: { name: string; logo: ImageMetadata; url: string; pitch: Record<AppLang, string> };
  /** Show the sponsor name alongside a logo that contains only a symbol. */
  showNameWithLogo?: boolean;
  pitch: Record<AppLang, string>;
}

export const sponsors: readonly Sponsor[] = [
  {
    id: 'monaco-digital',
    name: 'Monaco Digital',
    url: 'https://monacodigital.mc/',
    tier: 'platinum',
    logo: monacoDigital,
    coSponsor: {
      name: 'Dell Technologies',
      logo: dellTechnologies,
      url: 'https://www.dell.com/',
      pitch: {
        fr: `Dell Technologies accompagne les organisations dans la modernisation de leurs infrastructures IT et de leurs applications. Son offre associe serveurs, stockage et réseau à des solutions de cloud hybride, d'intelligence artificielle et de sécurité.

Pour les équipes cloud native, Dell propose des infrastructures pour Kubernetes et Red Hat OpenShift, des outils de stockage avec Dell Container Storage Modules et des solutions de protection des données avec PowerProtect Data Manager. Ces technologies aident les équipes à déployer, exploiter et protéger leurs applications conteneurisées.`,
        en: `Dell Technologies helps organizations modernize their IT infrastructure and applications. Its portfolio combines servers, storage and networking with solutions for hybrid cloud, artificial intelligence and security.

For cloud native teams, Dell provides infrastructure for Kubernetes and Red Hat OpenShift, storage tools through Dell Container Storage Modules, and data protection with PowerProtect Data Manager. These technologies help teams deploy, operate and protect their containerized applications.`,
      },
    },
    pitch: {
      fr: `Depuis 2013, Monaco Digital aide les organisations à relever leurs défis de transformation numérique en conjuguant expertise technologique, excellence opérationnelle et culture du résultat.

Avec 350 experts et un chiffre d'affaires de 73 M€ en 2025, en croissance de 92 % depuis 2020, le groupe intervient autour de trois domaines stratégiques :

Intelligence artificielle pour accélérer la performance et transformer les usages ;

Hybrid Cloud pour bâtir des infrastructures flexibles, résilientes et évolutives ;

Cybersécurité pour sécuriser les systèmes d'information et préserver la confiance.

Cette expertise est complétée par des activités d'infogérance, d'ingénierie logicielle, de conseil et d'accompagnement à la transformation, permettant à Monaco Digital d'intervenir comme partenaire de confiance sur l'ensemble du cycle de vie des projets numériques.`,
      en: `Since 2013, Monaco Digital has helped organizations tackle their digital transformation challenges by combining technological expertise, operational excellence and a results-driven culture.

With 350 experts and revenue of €73 million in 2025, up 92% since 2020, the group focuses on three strategic areas:

Artificial intelligence to accelerate performance and transform how people work;

Hybrid Cloud to build flexible, resilient and scalable infrastructure;

Cybersecurity to secure information systems and preserve trust.

This expertise is complemented by managed IT services, software engineering, consulting and transformation support, enabling Monaco Digital to act as a trusted partner throughout the digital project lifecycle.`,
    },
  },
  {
    id: 'naval-group',
    name: 'Naval Group',
    url: 'https://www.naval-group.com/',
    tier: 'platinum',
    logo: navalGroup,
    pitch: {
      fr: 'Naval Group conçoit, construit et maintient des sous-marins et des navires de surface, ainsi que leurs systèmes et équipements. Le groupe accompagne les marines tout au long du cycle de vie de leurs flottes. Ses activités couvrent notamment les systèmes numériques embarqués, les systèmes de mission et de combat, et la cybersécurité.',
      en: 'Naval Group designs, builds and maintains submarines and surface ships, together with their systems and equipment. The group supports navies throughout the lifecycle of their fleets. Its activities include embedded digital systems, mission and combat systems, and cybersecurity.',
    },
  },
  {
    id: 'ape-factory',
    name: 'APE factory',
    url: 'https://www.apefactory.com',
    tier: 'gold',
    logo: apeFactory,
    pitch: {
      fr: `ape factory est une société d'ingénierie qui aide les organisations à passer de l'infrastructure à l'intelligence. Nous concevons, construisons et exploitons des plateformes cloud native, modernisons la livraison logicielle et transformons les initiatives en IA et en données en solutions prêtes pour la production.

Nous aimons l'open source et croyons au pouvoir de la communauté. Forts d'une expertise approfondie de Kubernetes et des technologies cloud native, nous nous engageons à partager nos connaissances, à collaborer et à contribuer à l'écosystème qui rend notre travail possible.`,
      en: `ape factory is an engineering company helping organizations move from infrastructure to intelligence. We design, build and operate cloud-native platforms, modernize software delivery, and turn AI and data initiatives into production-ready solutions.

We love open source and believe in the power of community. With deep expertise in Kubernetes and cloud-native technologies, we’re committed to sharing knowledge, collaborating and contributing to the ecosystem that makes our work possible.`,
    },
  },
  {
    id: 'aviatrix',
    name: 'Aviatrix',
    url: 'https://aviatrix.ai/',
    tier: 'gold',
    logo: aviatrix,
    pitch: {
      fr: 'Aviatrix propose une solution de sécurité basée sur le réseau plus simple, plus sûre, plus rapide : insertion sans agent dans le réseau existant, chaque workload atteint uniquement les ressources nécessaires, la politique de sécurité est appliquée en une seconde dans chaque cloud.',
      en: 'Aviatrix provides simpler, safer and faster network-based security: agentless integration into existing networks, each workload can access only the resources it needs, and security policy is enforced within one second in every cloud.',
    },
  },
  {
    id: 'cast-ai',
    name: 'cast ai',
    url: 'https://cast.ai/',
    tier: 'gold',
    logo: castAi,
    pitch: {
      fr: `Cast AI accompagne les équipes plateforme, SRE et FinOps dans l'optimisation de leurs environnements Kubernetes. La plateforme analyse les besoins des applications et automatise l'ajustement des ressources CPU et mémoire, la mise à l'échelle des nœuds et l'utilisation des instances Spot.

En associant visibilité sur les coûts et automatisation, Cast AI aide les équipes à réduire le surdimensionnement et les opérations manuelles tout en répondant aux besoins de performance et de fiabilité de leurs applications cloud native.`,
      en: `Cast AI helps platform, SRE and FinOps teams optimize their Kubernetes environments. The platform analyzes application requirements and automates CPU and memory rightsizing, node scaling and the use of Spot instances.

By combining cost visibility with automation, Cast AI helps teams reduce overprovisioning and manual operations while meeting the performance and reliability needs of their cloud native applications.`,
    },
  },
  {
    id: 'chainguard',
    name: 'Chainguard',
    url: 'https://www.chainguard.dev/',
    tier: 'gold',
    logo: chainguard,
    pitch: {
      fr: 'Moins de CVE, plus de code : Chainguard fournit des images de conteneurs minimales et sécurisées pour que les équipes DevOps et plateforme passent moins de temps à corriger des vulnérabilités et plus de temps à livrer.',
      en: 'Fewer CVEs, more code: Chainguard provides minimal, secure container images so DevOps and platform teams spend less time fixing vulnerabilities and more time shipping.',
    },
  },
  {
    id: 'doctolib',
    name: 'Doctolib',
    url: 'https://about.doctolib.fr/',
    tier: 'gold',
    logo: doctolib,
    pitch: {
      fr: "Doctolib développe des outils numériques et des assistants d'intelligence artificielle pour les professionnels de santé et les patients. Ses solutions visent à simplifier les tâches administratives et la documentation clinique, à libérer du temps pour les soins et à faciliter l'accès aux soins et le suivi des patients tout au long de leur parcours de santé.",
      en: 'Doctolib develops digital tools and artificial intelligence assistants for healthcare professionals and patients. Its solutions aim to simplify administrative tasks and clinical documentation, free up time for care, and help patients access care and receive support throughout their healthcare journey.',
    },
  },
  {
    id: 'exoscale',
    name: 'Exoscale',
    url: 'https://www.exoscale.com/',
    tier: 'gold',
    logo: exoscale,
    pitch: {
      fr: `Exoscale est un fournisseur de cloud européen qui accompagne les équipes dans le déploiement de leurs applications. Machines virtuelles, stockage, réseau, bases de données et Kubernetes managé : nous réunissons les services essentiels pour construire et exploiter vos plateformes cloud native.

Notre infrastructure repose sur des standards ouverts, avec des données hébergées en Europe et des outils pensés pour l'automatisation. API, Terraform et intégrations Kubernetes vous permettent de garder la main sur vos déploiements. Nos ingénieurs vous accompagnent pour faire évoluer vos projets avec simplicité, maîtrise et liberté de choix.`,
      en: `Exoscale is a European cloud provider helping teams deploy their applications. Virtual machines, storage, networking, databases and managed Kubernetes: we bring together the essential services to build and operate your cloud native platforms.

Our infrastructure is built on open standards, with data hosted in Europe and tools designed for automation. APIs, Terraform and Kubernetes integrations keep you in control of your deployments. Our engineers help you grow your projects with simplicity, control and freedom of choice.`,
    },
  },
  {
    id: 'nutanix',
    name: 'Nutanix',
    url: 'https://www.nutanix.com/',
    tier: 'gold',
    logo: nutanix,
    pitch: {
      fr: "Nutanix Kubernetes Platform (NKP) aide les équipes à déployer et à gérer Kubernetes dans leurs environnements hybrides et multicloud. La plateforme vise à simplifier les opérations et à harmoniser la gestion des clusters, pour accompagner les équipes de Platform Engineering dans l'exploitation de leurs applications cloud native.",
      en: 'Nutanix Kubernetes Platform (NKP) helps teams deploy and manage Kubernetes across hybrid and multicloud environments. The platform simplifies operations and provides consistent cluster management, supporting platform engineering teams as they run their cloud native applications.',
    },
  },
  {
    id: 'red-hat',
    name: 'Red Hat',
    url: 'https://www.redhat.com/',
    tier: 'gold',
    logo: redHat,
    pitch: {
      fr: "Red Hat développe des solutions open source pour les entreprises, du système d'exploitation à la plateforme applicative et à l'automatisation. Avec Red Hat Enterprise Linux, OpenShift et Ansible Automation Platform, les équipes peuvent moderniser leurs applications et exploiter leurs infrastructures dans des environnements de cloud hybride. Cette approche s'appuie sur la collaboration avec les communautés open source, les clients et les partenaires.",
      en: 'Red Hat develops open source solutions for businesses, from operating systems to application platforms and automation. With Red Hat Enterprise Linux, OpenShift and Ansible Automation Platform, teams can modernize their applications and run their infrastructure across hybrid cloud environments. This approach builds on collaboration with open source communities, customers and partners.',
    },
  },
  {
    id: 'blackswift',
    name: 'BlackSwift',
    url: 'https://www.blackswift.fr/',
    tier: 'silver',
    logo: blackswift,
    pitch: {
      fr: `Plateforme Kubernetes Simplifiée

Chez BlackSwift, nous révolutionnons la gestion des infrastructures IT avec notre service de namespaces Kubernetes as a Service. Notre offre est conçue pour apporter les meilleures pratiques de Kubernetes à votre entreprise, simplifiant la complexité de la gestion des conteneurs. Profitez d'une solution Kubernetes efficace et fiable, sans les tracas de configuration et de gestion.`,
      en: `Simplified Kubernetes Platform

At BlackSwift, we are revolutionizing IT infrastructure management with our Kubernetes namespaces as a Service offering. Our service is designed to bring Kubernetes best practices to your business, simplifying the complexity of container management. Enjoy an efficient and reliable Kubernetes solution without the hassle of configuration and management.`,
    },
  },
  {
    id: 'cncf',
    name: 'CNCF',
    url: 'https://www.cncf.io/',
    tier: 'silver',
    logo: cncf,
    pitch: {
      fr: `La Cloud Native Computing Foundation (CNCF), au sein de la Linux Foundation, fait grandir l'écosystème open source du cloud native. Elle accueille des projets comme Kubernetes, Prometheus et Envoy, et réunit développeurs, entreprises utilisatrices et fournisseurs autour de technologies ouvertes et indépendantes des éditeurs.

Sa mission : rendre ces technologies accessibles au plus grand nombre. En soutenant les communautés, la formation et les rencontres entre praticiens, la CNCF crée les conditions pour apprendre, contribuer et partager des retours d'expérience. Un engagement qui fait écho à l'esprit de KCD Provence.`,
      en: `The Cloud Native Computing Foundation (CNCF), part of the Linux Foundation, helps the cloud native open source ecosystem grow. It hosts projects such as Kubernetes, Prometheus and Envoy, bringing developers, end-user organizations and vendors together around open, vendor-neutral technologies.

Its mission is to make these technologies accessible to everyone. By supporting communities, training and gatherings of practitioners, CNCF creates opportunities to learn, contribute and share real-world experience. This commitment reflects the spirit of KCD Provence.`,
    },
  },
  {
    id: 'teleport',
    name: 'Teleport',
    url: 'https://goteleport.com/',
    tier: 'silver',
    logo: teleport,
    pitch: {
      fr: `Teleport est une plateforme d'accès aux infrastructures conçue pour les équipes Platform Engineering et DevOps. Un seul plan de contrôle pour Kubernetes, les serveurs Linux et Windows, les bases de données, les pipelines CI/CD et les applications internes, avec une politique d'accès commune, définie en YAML et versionnée avec le reste de votre infrastructure as code.

Teleport élimine les secrets à longue durée de vie. Plus de clés SSH partagées, de kubeconfigs statiques ni de mots de passe de bases de données dispersés dans votre environnement. À leur place, des certificats à courte durée de vie délivrés à une identité vérifiée : un développeur, un pipeline, une charge de travail ou, de plus en plus, un agent IA.

Pour les équipes plateforme, cela se traduit par un parcours d'accès simplifié : les développeurs obtiennent les accès nécessaires en quelques secondes, les demandes d'élévation de privilèges sont effectuées juste à temps et approuvées par leurs pairs, et chaque session est enregistrée et peut être rejouée pour l'audit et la conformité.`,
      en: `Teleport is the infrastructure access platform built for platform engineering and DevOps teams. One control plane for Kubernetes, Linux and Windows servers, databases, CI/CD pipelines, and internal apps — with the same access policy everywhere, defined as YAML and versioned alongside the rest of your infrastructure as code.

Teleport removes long-lived secrets from the equation. No more shared SSH keys, static kubeconfigs, or database passwords floating through your stack. Instead, short-lived certificates issued to a verified identity — a developer, a pipeline, a workload, or, increasingly, an AI agent.

For platform teams, that means a real golden path: developers get the access they need in seconds, elevated access is requested just-in-time and approved by peers, and every session is recorded and replayable for audit and compliance.`,
    },
  },
  {
    id: 'waays',
    name: 'Waays',
    url: 'https://waays.fr/',
    tier: 'silver',
    logo: waays,
    pitch: {
      fr: "Waays accompagne les équipes dans l'exploitation et l'amélioration de leurs plateformes web à fort trafic. Ses ingénieurs SRE et DevOps travaillent aux côtés des développeurs sur la performance, la fiabilité, la supervision et l'astreinte 24/7. Leur approche part des mesures et de l'analyse pour améliorer les plateformes en continu.",
      en: 'Waays helps teams operate and improve high-traffic web platforms. Its SRE and DevOps engineers work alongside developers on performance, reliability, monitoring and 24/7 on-call support. Their approach uses measurement and analysis to continuously improve platforms.',
    },
  },
  {
    id: 'donow',
    name: 'DoNow',
    url: 'https://do-now.io/',
    tier: 'community',
    logo: donow,
    pitch: {
      fr: `Magiciens du Cloud, chasseurs de coûts, architectes de plateforme, DoNow est un cabinet de conseil à fort ADN DevOps. Nous aidons nos clients à construire des plateformes sécurisées & intelligentes qui portent leurs produits tech, (re)donnent aux devs de l’autonomie et livrent aux IAs un terrain où elles peuvent exceller.

DoNow rassemble des experts aux compétences complémentaires - sécurité, infra, produit, IA - qui partagent le même état d'esprit : optimisation, transparence et curiosité.

Contributeurs open source dans l'âme, sponsoriser la KCD Provence est pour DoNow l'occasion de soutenir l'écosystème et de participer aux conversations qui dessinent le visage des futures plateformes.`,
      en: `Cloud wizards, cost hunters, platform architects: DoNow is a consultancy with strong DevOps DNA. We help our clients build secure & intelligent platforms that support their tech products, give developers their autonomy back and provide AI with an environment where it can excel.

DoNow brings together experts with complementary skills - security, infrastructure, product, AI - who share the same mindset: optimization, transparency and curiosity.

Open source contributors at heart, sponsoring KCD Provence gives DoNow the opportunity to support the ecosystem and take part in the conversations shaping the platforms of the future.`,
    },
  },
  {
    id: 'gravitek',
    name: 'Gravitek',
    url: 'https://www.gravitek.io/',
    tier: 'community',
    logo: gravitek,
    showNameWithLogo: true,
    pitch: {
      fr: `Gravitek est une société à taille humaine, basée en Provence, spécialisée en Platform Engineering et Cloud Native. Plateformes internes, GitOps, Observabilité, DevSecOps : on conçoit, on développe, on déploie, et on opère sur des infrastructures souveraines. Ce qu'on construit tient dans la durée, bien au-delà de nos engagements.

Une équipe pluridisciplinaire - infra, sécurité, développement, IA - qui construit avec les équipes, pas à côté d'elles. Conseil, expertise et transmission vont ensemble : nos clients restent maîtres de leur plateforme, qu'on l'exploite avec eux ou qu'on leur en passe les clés.

Grâce à l'écosystème CNCF, on fait tourner ces plateformes tous les jours. Soutenir KCD Provence, c'est rendre un peu de ce qu'on prend le reste de l'année - et cette fois, ça se passe près de chez nous !`,
      en: `Gravitek is a people-focused company based in Provence, specializing in Platform Engineering and Cloud Native. Internal platforms, GitOps, Observability, DevSecOps: we design, develop, deploy and operate on sovereign infrastructure. What we build lasts, well beyond our commitments.

A multidisciplinary team - infrastructure, security, development, AI - that builds with teams, not separately from them. Consulting, expertise and knowledge transfer go hand in hand: our clients stay in control of their platform, whether we operate it with them or hand over the keys.

Thanks to the CNCF ecosystem, we run these platforms every day. Supporting KCD Provence means giving back a little of what we benefit from the rest of the year - and this time, it is happening close to home!`,
    },
  },
  {
    id: 'hoverkraft',
    name: 'Hoverkraft',
    url: 'https://hoverkraft.cloud/',
    tier: 'community',
    logo: hoverkraft,
    pitch: {
      fr: `Hoverkraft accompagne les équipes dans la construction de plateformes qui simplifient le quotidien des développeurs. Kubernetes, CI/CD, observabilité, sécurité : nous relions vos outils existants pour créer un environnement cohérent, adapté à vos besoins et dont vous gardez la maîtrise.

Notre approche associe l'expérience des Kraft Builders aux composants open source d'OpenKraft. De l'audit à la mise en production, nous construisons avec vos équipes et transmettons les compétences pour les rendre autonomes. Souveraineté, réversibilité et partage des savoir-faire sont au cœur de notre pratique du Platform Engineering.`,
      en: `Hoverkraft helps teams build platforms that simplify developers' day-to-day work. Kubernetes, CI/CD, observability, security: we connect your existing tools to create a cohesive environment that meets your needs and remains under your control.

Our approach combines the experience of Kraft Builders with OpenKraft's open source components. From the initial audit to production, we build with your teams and transfer the skills they need to become autonomous. Sovereignty, reversibility and sharing expertise are at the heart of our Platform Engineering practice.`,
    },
  },
  {
    id: 'ikki-league',
    name: 'IKKI League',
    url: 'https://www.ikki-league.com/',
    tier: 'community',
    logo: ikkiLeague,
    pitch: {
      fr: `IKKI League rassemble des expertises produit, techniques et organisationnelles pour accompagner les entreprises de la conception à l'exploitation de leurs services numériques. Nous intervenons en équipe pour construire des produits utiles, éclairer les choix technologiques et améliorer les façons de travailler.

Notre conviction : la réussite technique se construit avec les personnes. Mentorat, transmission de compétences et amélioration continue font partie de notre quotidien pour rendre les équipes autonomes. Nous adaptons nos méthodes à chaque contexte, avec une même ambition : allier qualité technique, coopération et impact concret pour les utilisateurs.`,
      en: `IKKI League brings together product, technical and organizational expertise to support businesses from the design to the operation of their digital services. We work as a team to build useful products, inform technology choices and improve ways of working.

We believe technical success is built with people. Mentoring, knowledge transfer and continuous improvement are part of our daily work to empower teams. We adapt our methods to each context, with a shared ambition: combining technical quality, collaboration and tangible impact for users.`,
    },
  },
  {
    id: 'kraftr',
    name: 'Kraftr',
    url: 'https://kraftr.tech/',
    tier: 'community',
    logo: kraftr,
    pitch: {
      fr: "Kraftr, c'est Cédric, consultant cloud indépendant, Golden Kubestronaut et praticien Kubernetes au quotidien. Il sponsorise cet événement parce qu'il en est aussi un membre : convaincu que le partage fait avancer la communauté.",
      en: 'Kraftr is Cédric, an independent cloud consultant, Golden Kubestronaut and daily Kubernetes practitioner. He sponsors this event because he is also part of its community: convinced that sharing helps the community move forward.',
    },
  },
  {
    id: 'smart-tribune',
    name: 'Smart Tribune',
    url: 'https://fr.smart-tribune.com/',
    tier: 'community',
    logo: smartTribune,
    pitch: {
      fr: "Smart Tribune est l'éditeur SaaS français spécialisé dans le selfcare et la gestion de la connaissance pour les grandes marques. Nos solutions de base de connaissance, chatbots et agents IA aident les directions de la relation client à automatiser les réponses, désengorger les services support et offrir une expérience client fluide sur tous les canaux. Plus de 170 grands comptes nous font confiance pour transformer leur relation client à l'ère de l'IA.",
      en: 'Smart Tribune is a French SaaS publisher specializing in self-service and knowledge management for major brands. Our knowledge base, chatbot and AI agent solutions help customer service departments automate responses, reduce the workload of support teams and deliver a seamless customer experience across all channels. More than 170 major companies trust us to transform their customer relationships in the age of AI.',
    },
  },
];
