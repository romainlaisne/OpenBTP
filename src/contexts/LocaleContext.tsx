'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { bindLocale, setClientLocale, writeLocaleCookie, type AppLocale } from '@/lib/i18n/locale'
import { translateText } from '@/lib/i18n/translate'

export type { AppLocale }

export function localizeUiText(text: string | undefined, locale: AppLocale, enabled = true) {
  if (!text || !enabled || locale === 'fr') return text ?? ''
  return translateText(locale, text)
}

export function useUiText(text: string): string {
  const { locale, uiTranslationsEnabled } = useLocale()
  return localizeUiText(text, locale, uiTranslationsEnabled)
}

const messages: Record<AppLocale, Record<string, string>> = {
  fr: {
    'nav.management': 'Gestion',
    'nav.crm': 'CRM Prospects',
    'nav.clients': 'Clients',
    'nav.quotes': 'Devis',
    'nav.subcontractors': 'Sous-traitants et ouvriers',
    'nav.projects': 'Chantiers',
    'nav.projectPlanning': 'Planning chantiers',
    'nav.resourcePlanning': 'Planning ressources',
    'nav.journal': 'Journal',
    'nav.documents': 'Documents',
    'nav.administrativeDocuments': 'Administratifs',
    'nav.mediaLibrary': 'Photothèque',
    'nav.workOrders': 'Bons de régie',
    'nav.clientChoices': 'Choix client',
    'nav.afterSales': 'SAV',
    'nav.submittedMeasurements': 'Métrés soumis',
    'nav.organization': 'Organisation',
    'nav.logistics': 'Logistique',
    'nav.tools': 'Outils',
    'nav.planMeasurement': 'Métré sur plan',
    'nav.inventory': 'Inventaire',
    'nav.loadPlanning': 'Planification chargements',
    'nav.configuration': 'Configuration',
    'nav.modules': 'Modules',
    'nav.signOut': 'Déconnexion',
    'nav.signIn': 'Connexion',
    'nav.openMenu': 'Ouvrir le menu',
    'nav.closeMenu': 'Fermer le menu',
    'nav.menu': 'Menu',
    'nav.user': 'Utilisateur',
    'nav.users': 'Utilisateurs',
    'auth.checking': "Vérification de l'authentification...",
    'auth.unauthorized': 'Accès non autorisé',
    'auth.required': 'Vous devez être connecté pour accéder à cette page.',
    'auth.signIn': 'Se connecter',
    'auth.loading': 'Chargement...',
    'dashboard.title': 'Tableau de bord',
    'dashboard.welcome': 'Bonjour {name}, voici un aperçu de votre activité',
    'dashboard.today': "Aujourd'hui",
    'dashboard.quickActions': 'Actions rapides',
    'dashboard.quickActionsDescription': 'Accès direct aux fonctionnalités',
    'dashboard.workspace': 'Mon espace de travail',
    'dashboard.notes': 'Notes et mémos personnels',
    'dashboard.hide': 'Masquer',
    'dashboard.show': 'Afficher',
    'dashboard.latestAfterSales': 'Derniers tickets SAV',
    'dashboard.latestTickets': '10 derniers tickets enregistrés',
    'dashboard.progressStatistics': "Statistiques des états d'avancement",
    'dashboard.activityAnalysis': 'Analyse visuelle de votre activité',
    'dashboard.importantFollowUps': 'Suivis importants',
    'dashboard.alerts': 'Alertes et éléments nécessitant votre attention',
    'dashboard.keyIndicators': 'Indicateurs clés',
    'dashboard.overview': "Vue d'ensemble de votre activité",
    'dashboard.totalProjects': 'Nombre total de projets',
    'dashboard.activeProjects': 'Projets en cours',
    'dashboard.upcomingRevenue': 'Chiffre d’affaires prévisionnel',
    'dashboard.byProjectDetails': 'Voir le détail par projet →',
    'dashboard.previousMonthProgress': 'Avancement (mois précédent)',
    'login.welcome': 'Bienvenue !',
    'login.subtitle': 'Connectez-vous à votre espace de travail',
    'login.platform': 'La plateforme complète de gestion pour les professionnels du bâtiment et des travaux publics',
    'login.featureProjects': 'Gestion des chantiers et projets',
    'login.featureFinance': 'Suivi financier en temps réel',
    'login.featurePlanning': 'Planification et calendrier',
    'login.featureDocuments': 'Gestion documentaire',
    'login.email': 'Adresse email',
    'login.password': 'Mot de passe',
    'login.remember': 'Se souvenir de moi',
    'login.forgot': 'Mot de passe oublié ?',
    'login.signingIn': 'Connexion en cours...',
    'login.rights': 'Tous droits réservés.',
    'login.securePlatform': 'Plateforme sécurisée pour professionnels',
    'login.fillRequired': 'Veuillez remplir tous les champs',
    'login.invalid': 'Identifiants invalides. Vérifiez votre email et mot de passe.',
    'login.incorrect': 'Email ou mot de passe incorrect.',
    'login.serverError': 'Erreur de connexion au serveur. Vérifiez votre connexion internet.',
    'login.retry': 'Une erreur est survenue lors de la connexion. Veuillez réessayer.',
    'login.connectionError': 'Une erreur est survenue. Vérifiez votre connexion internet et réessayez.',
    'login.errorPrefix': 'Erreur',
    'language.switch': 'Switch language',
    'setup.checking': 'Vérification en cours...',
    'setup.completeTitle': 'Configuration terminée !',
    'setup.completeDescription': 'Votre application est maintenant configurée et prête à être utilisée.',
    'setup.redirecting': 'Redirection automatique vers la page de connexion...',
    'setup.title': 'Configuration initiale',
    'setup.intro': 'Bienvenue ! Configurez votre application en quelques étapes simples.',
    'setup.companyStep': 'Informations société',
    'setup.adminStep': 'Compte administrateur',
    'setup.companyTitle': 'Informations de votre société',
    'setup.companyDescription': 'Ces informations apparaîtront dans vos documents et factures.',
    'setup.companyName': 'Nom de la société',
    'setup.vatNumber': 'Numéro TVA',
    'setup.address': 'Adresse',
    'setup.postalCode': 'Code postal',
    'setup.city': 'Ville',
    'setup.phone': 'Téléphone',
    'setup.email': 'Email',
    'setup.iban': 'IBAN (optionnel)',
    'setup.companyNamePlaceholder': 'Ex : Mon Entreprise SPRL',
    'setup.vatPlaceholder': 'Ex : BE 0123.456.789',
    'setup.addressPlaceholder': "Ex : Rue de l'Industrie 123",
    'setup.postalCodePlaceholder': 'Ex : 1000',
    'setup.cityPlaceholder': 'Ex : Bruxelles',
    'setup.phonePlaceholder': 'Ex : +32 2 123 45 67',
    'setup.emailPlaceholder': 'Ex : contact@monentreprise.be',
    'setup.ibanPlaceholder': 'Ex : BE12 3456 7890 1234',
    'setup.continue': "Continuer vers l'étape 2",
    'setup.adminTitle': 'Créer votre compte administrateur',
    'setup.adminDescription': "Ce compte vous permettra d'accéder et de gérer l'application.",
    'setup.firstName': 'Prénom',
    'setup.lastName': 'Nom',
    'setup.firstNamePlaceholder': 'Ex : Jean',
    'setup.lastNamePlaceholder': 'Ex : Dupont',
    'setup.loginEmail': 'Email de connexion',
    'setup.loginEmailPlaceholder': 'Ex : admin@monentreprise.be',
    'setup.password': 'Mot de passe',
    'setup.confirmPassword': 'Confirmer le mot de passe',
    'setup.passwordPlaceholder': 'Au moins 8 caractères',
    'setup.confirmPasswordPlaceholder': 'Répétez le mot de passe',
    'setup.back': 'Retour',
    'setup.submitting': 'Configuration en cours...',
    'setup.finish': 'Terminer la configuration',
    'setup.passwordMismatch': 'Les mots de passe ne correspondent pas',
    'setup.passwordTooShort': 'Le mot de passe doit contenir au moins 8 caractères',
    'setup.configurationError': 'Erreur lors de la configuration',
    'setup.unexpectedError': 'Une erreur inattendue est survenue',
    'setup.alreadyConfigured': "L'application est déjà configurée",
    'setup.companyRequired': 'Les informations obligatoires de la société sont requises (nom, adresse, email et numéro de TVA).',
    'setup.adminRequired': "Toutes les informations de l'administrateur sont requises.",
    'setup.emailInUse': 'Cette adresse email est déjà utilisée',
    'setup.dataConflict': 'Des données en conflit existent déjà',
    'setup.serverError': 'Erreur interne du serveur lors de la configuration',
  },
  en: {
    'nav.management': 'Management',
    'nav.crm': 'Prospect CRM',
    'nav.clients': 'Clients',
    'nav.quotes': 'Quotes',
    'nav.subcontractors': 'Subcontractors and workers',
    'nav.projects': 'Projects',
    'nav.projectPlanning': 'Project planning',
    'nav.resourcePlanning': 'Resource planning',
    'nav.journal': 'Work log',
    'nav.documents': 'Documents',
    'nav.administrativeDocuments': 'Administrative documents',
    'nav.mediaLibrary': 'Photo library',
    'nav.workOrders': 'Work orders',
    'nav.clientChoices': 'Client selections',
    'nav.afterSales': 'Service requests',
    'nav.submittedMeasurements': 'Submitted measurements',
    'nav.organization': 'Operations',
    'nav.logistics': 'Logistics',
    'nav.tools': 'Tools',
    'nav.planMeasurement': 'Plan measurement',
    'nav.inventory': 'Inventory',
    'nav.loadPlanning': 'Load planning',
    'nav.configuration': 'Settings',
    'nav.modules': 'Modules',
    'nav.signOut': 'Sign out',
    'nav.signIn': 'Sign in',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.menu': 'Menu',
    'nav.user': 'User',
    'nav.users': 'Users',
    'auth.checking': 'Checking authentication...',
    'auth.unauthorized': 'Access denied',
    'auth.required': 'You must be signed in to access this page.',
    'auth.signIn': 'Sign in',
    'auth.loading': 'Loading...',
    'dashboard.title': 'Dashboard',
    'dashboard.welcome': 'Hello {name}, here is an overview of your activity',
    'dashboard.today': 'Today',
    'dashboard.quickActions': 'Quick actions',
    'dashboard.quickActionsDescription': 'Direct access to key features',
    'dashboard.workspace': 'My workspace',
    'dashboard.notes': 'Personal notes and memos',
    'dashboard.hide': 'Hide',
    'dashboard.show': 'Show',
    'dashboard.latestAfterSales': 'Latest service requests',
    'dashboard.latestTickets': '10 most recently recorded tickets',
    'dashboard.progressStatistics': 'Progress statistics',
    'dashboard.activityAnalysis': 'Visual overview of your activity',
    'dashboard.importantFollowUps': 'Important follow-ups',
    'dashboard.alerts': 'Alerts and items that need your attention',
    'dashboard.keyIndicators': 'Key metrics',
    'dashboard.overview': 'Overview of your activity',
    'dashboard.totalProjects': 'Total projects',
    'dashboard.activeProjects': 'Active projects',
    'dashboard.upcomingRevenue': 'Forecast revenue',
    'dashboard.byProjectDetails': 'View project breakdown →',
    'dashboard.previousMonthProgress': 'Progress (previous month)',
    'login.welcome': 'Welcome!',
    'login.subtitle': 'Sign in to your workspace',
    'login.platform': 'The complete management platform for construction and public works professionals',
    'login.featureProjects': 'Project and job-site management',
    'login.featureFinance': 'Real-time financial tracking',
    'login.featurePlanning': 'Planning and scheduling',
    'login.featureDocuments': 'Document management',
    'login.email': 'Email address',
    'login.password': 'Password',
    'login.remember': 'Remember me',
    'login.forgot': 'Forgot password?',
    'login.signingIn': 'Signing in...',
    'login.rights': 'All rights reserved.',
    'login.securePlatform': 'Secure platform for professionals',
    'login.fillRequired': 'Please complete all fields',
    'login.invalid': 'Invalid credentials. Check your email and password.',
    'login.incorrect': 'Incorrect email or password.',
    'login.serverError': 'Could not connect to the server. Check your internet connection.',
    'login.retry': 'Sign-in failed. Please try again.',
    'login.connectionError': 'An error occurred. Check your internet connection and try again.',
    'login.errorPrefix': 'Error',
    'language.switch': 'Switch language',
    'setup.checking': 'Checking setup...',
    'setup.completeTitle': 'Setup complete!',
    'setup.completeDescription': 'Your application is now configured and ready to use.',
    'setup.redirecting': 'Redirecting to the sign-in page...',
    'setup.title': 'Initial setup',
    'setup.intro': 'Welcome! Set up your application in a few simple steps.',
    'setup.companyStep': 'Company information',
    'setup.adminStep': 'Administrator account',
    'setup.companyTitle': 'Your company information',
    'setup.companyDescription': 'This information will appear on your documents and invoices.',
    'setup.companyName': 'Company name',
    'setup.vatNumber': 'VAT number',
    'setup.address': 'Address',
    'setup.postalCode': 'Postal code',
    'setup.city': 'City',
    'setup.phone': 'Phone',
    'setup.email': 'Email',
    'setup.iban': 'IBAN (optional)',
    'setup.companyNamePlaceholder': 'e.g. My Company Ltd',
    'setup.vatPlaceholder': 'e.g. BE 0123.456.789',
    'setup.addressPlaceholder': 'e.g. 123 Industry Street',
    'setup.postalCodePlaceholder': 'e.g. 1000',
    'setup.cityPlaceholder': 'e.g. Brussels',
    'setup.phonePlaceholder': 'e.g. +32 2 123 45 67',
    'setup.emailPlaceholder': 'e.g. contact@mycompany.be',
    'setup.ibanPlaceholder': 'e.g. BE12 3456 7890 1234',
    'setup.continue': 'Continue to step 2',
    'setup.adminTitle': 'Create your administrator account',
    'setup.adminDescription': 'Use this account to access and manage the application.',
    'setup.firstName': 'First name',
    'setup.lastName': 'Last name',
    'setup.firstNamePlaceholder': 'e.g. John',
    'setup.lastNamePlaceholder': 'e.g. Smith',
    'setup.loginEmail': 'Sign-in email',
    'setup.loginEmailPlaceholder': 'e.g. admin@mycompany.com',
    'setup.password': 'Password',
    'setup.confirmPassword': 'Confirm password',
    'setup.passwordPlaceholder': 'At least 8 characters',
    'setup.confirmPasswordPlaceholder': 'Enter the password again',
    'setup.back': 'Back',
    'setup.submitting': 'Setting up...',
    'setup.finish': 'Complete setup',
    'setup.passwordMismatch': 'The passwords do not match',
    'setup.passwordTooShort': 'The password must contain at least 8 characters',
    'setup.configurationError': 'Setup failed',
    'setup.unexpectedError': 'An unexpected error occurred',
    'setup.alreadyConfigured': 'The application is already configured',
    'setup.companyRequired': 'Required company information is missing (name, address, email, and VAT number).',
    'setup.adminRequired': 'All administrator information is required.',
    'setup.emailInUse': 'This email address is already in use',
    'setup.dataConflict': 'Conflicting data already exists',
    'setup.serverError': 'Internal server error during setup',
  },
}

interface LocaleContextValue {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
  t: (key: string, values?: Record<string, string>) => string
  uiTranslationsEnabled: boolean
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children, initialLocale = 'en', uiTranslationsEnabled = true }: { children: ReactNode; initialLocale?: AppLocale; uiTranslationsEnabled?: boolean }) {
  const [locale, setLocaleState] = useState<AppLocale>(initialLocale)
  bindLocale(locale)
  setClientLocale(locale)

  const setLocale = useCallback((nextLocale: AppLocale) => {
    setLocaleState(nextLocale)
    bindLocale(nextLocale)
    setClientLocale(nextLocale)
    writeLocaleCookie(nextLocale)
    try {
      window.localStorage.setItem('openbtp-locale', nextLocale)
    } catch {
      // The current page still switches language without persistent storage.
    }
  }, [])

  useEffect(() => {
    try {
      const hasCookie = document.cookie.split('; ').some((part) => part.startsWith('openbtp-locale='))
      const savedLocale = window.localStorage.getItem('openbtp-locale')
      if (!hasCookie && (savedLocale === 'fr' || savedLocale === 'en') && savedLocale !== locale) {
        setLocale(savedLocale)
        return
      }
      window.localStorage.setItem('openbtp-locale', locale)
      writeLocaleCookie(locale)
    } catch {
      // Keep the server-provided locale when browser storage is unavailable.
    }
  }, [locale, setLocale])

  const t = useCallback((key: string, values?: Record<string, string>) => {
    const raw = messages[locale][key] ?? messages.fr[key] ?? key
    const template = locale === 'en' && !messages.en[key] ? translateText('en', raw) : raw
    return Object.entries(values ?? {}).reduce(
      (message, [name, value]) => message.replaceAll(`{${name}}`, value),
      template,
    )
  }, [locale])

  const value = useMemo(() => ({ locale, setLocale, t, uiTranslationsEnabled }), [locale, setLocale, t, uiTranslationsEnabled])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function UiText({ children }: { children: string }) {
  const { locale, uiTranslationsEnabled } = useLocale()
  return <>{localizeUiText(children, locale, uiTranslationsEnabled)}</>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used within LocaleProvider')
  return context
}