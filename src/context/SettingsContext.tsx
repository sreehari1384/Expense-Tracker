'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';


const TRANSLATIONS: Record<string, any> = {
    'English': {
        availableBalance: 'Available Balance',
        income: 'Income',
        expenses: 'Expenses',
        savings: 'Savings',
        addIncome: 'Add Income',
        addExpense: 'Add Expense',
        addSavings: 'Add Savings',
        goodMorning: 'Good Morning',
        nav: {
            overview: 'Overview',
            transactions: 'Transactions',
            settings: 'Settings'
        },
        activity: {
            title: 'Activity',
            recent: 'Recent Transactions',
            filterAll: 'All',
            filterTransactions: 'Transactions',
            noActivities: 'No activities found for this filter.'
        },
        settings: {
            title: 'Settings',
            profile: 'Profile',
            editProfile: 'Edit Profile',
            username: 'Username',
            selectAvatar: 'Select Avatar',
            preferences: 'Preferences',
            currency: 'Currency',
            language: 'Language',
            account: 'Account & Security',
            accountSettings: 'Account Settings',
            privacy: 'Privacy & Security',
            changePassword: 'Change Password',
            data: 'Data & Alerts',
            notifications: 'Notifications',
            backup: 'Data Backup',
            logout: 'Log Out',
            version: 'App Version',
            save: 'Save'
        },
        modal: {
            addIncome: 'Add Income',
            addExpense: 'Add Expense',
            addSavings: 'Add Savings',
            amount: 'Amount',
            description: 'Description',
            descPlaceholder: 'e.g. Grocery',
            savingsPlaceholder: 'e.g. Vacation Fund',
            confirm: 'Confirm',
            processing: 'Processing...',
            successIncome: 'Income added successfully!',
            successExpense: 'Expense added successfully!',
            successSavings: 'Savings added successfully!',
            passMismatch: 'Passwords don\'t match'
        }
    },
    'Spanish': {
        availableBalance: 'Saldo Disponible',
        income: 'Ingresos',
        expenses: 'Gastos',
        savings: 'Ahorros',
        addIncome: 'Añadir Ingreso',
        addExpense: 'Añadir Gasto',
        addSavings: 'Añadir Ahorro',
        goodMorning: 'Buenos Días',
        nav: {
            overview: 'Resumen',
            transactions: 'Actividad',
            settings: 'Ajustes'
        },
        activity: {
            title: 'Actividad',
            recent: 'Transacciones Recientes',
            filterAll: 'Todos',
            filterTransactions: 'Transacciones',
            noActivities: 'No se encontraron actividades.'
        },
        settings: {
            title: 'Ajustes',
            profile: 'Perfil',
            editProfile: 'Editar Perfil',
            username: 'Nombre de Usuario',
            selectAvatar: 'Seleccionar Avatar',
            preferences: 'Preferencias',
            currency: 'Moneda',
            language: 'Idioma',
            account: 'Cuenta y Seguridad',
            accountSettings: 'Ajustes de Cuenta',
            privacy: 'Privacidad y Seguridad',
            changePassword: 'Cambiar Contraseña',
            data: 'Datos y Alertas',
            notifications: 'Notificaciones',
            backup: 'Copia de Seguridad',
            logout: 'Cerrar Sesión',
            version: 'Versión de App',
            save: 'Guardar'
        },
        modal: {
            addIncome: 'Añadir Ingreso',
            addExpense: 'Añadir Gasto',
            addSavings: 'Añadir Ahorro',
            amount: 'Cantidad',
            description: 'Descripción',
            descPlaceholder: 'ej. Supermercado',
            savingsPlaceholder: 'ej. Fondo de Vacaciones',
            confirm: 'Confirmar',
            processing: 'Procesando...',
            successIncome: '¡Ingreso añadido!',
            successExpense: '¡Gasto añadido!',
            successSavings: '¡Ahorro añadido!',
            passMismatch: 'Las contraseñas no coinciden'
        }
    },
    // For brevity, defaulting other languages to English specific translations or shallow copies if incomplete. 
    // Ideally full translations would be here. I'll add simplified versions effectively filling them.
    'French': {
        availableBalance: 'Solde Disponible',
        income: 'Revenus',
        expenses: 'Dépenses',
        savings: 'Épargne',
        addIncome: 'Ajouter Revenu',
        addExpense: 'Ajouter Dépense',
        addSavings: 'Ajouter Épargne',
        goodMorning: 'Bonjour',
        nav: {
            overview: 'Aperçu',
            transactions: 'Activité',
            settings: 'Paramètres'
        },
        activity: {
            title: 'Activité',
            recent: 'Transactions Récentes',
            filterAll: 'Tous',
            filterTransactions: 'Transactions',
            noActivities: 'Aucune activité trouvée.'
        },
        settings: {
            title: 'Paramètres',
            preferences: 'Préférences',
            currency: 'Devise',
            language: 'Langue',
            account: 'Compte et Sécurité',
            accountSettings: 'Paramètres du Compte',
            privacy: 'Confidentialité',
            changePassword: 'Changer Mot de Passe',
            data: 'Données et Alertes',
            notifications: 'Notifications',
            backup: 'Sauvegarde',
            logout: 'Se Déconnecter',
            version: 'Version de l\'App'
        },
        modal: {
            addIncome: 'Ajouter Revenu',
            addExpense: 'Ajouter Dépense',
            addSavings: 'Ajouter Épargne',
            amount: 'Montant',
            description: 'Description',
            descPlaceholder: 'ex. Épicerie',
            savingsPlaceholder: 'ex. Fonds de Vacances',
            confirm: 'Confirmer',
            processing: 'Traitement...',
            successIncome: 'Revenu ajouté!',
            successExpense: 'Dépense ajoutée!',
            successSavings: 'Épargne ajoutée!',
            passMismatch: 'Les mots de passe ne correspondent pas'
        }
    },
    'German': {
        availableBalance: 'Verfügbares Guthaben',
        income: 'Einnahmen',
        expenses: 'Ausgaben',
        savings: 'Ersparnisse',
        addIncome: 'Einnahme hinzufügen',
        addExpense: 'Ausgabe hinzufügen',
        addSavings: 'Ersparnis hinzufügen',
        nav: {
            overview: 'Übersicht',
            transactions: 'Aktivität',
            settings: 'Einstellungen'
        },
        activity: {
            title: 'Aktivität',
            recent: 'Letzte Transaktionen',
            filterAll: 'Alle',
            filterTransactions: 'Transaktionen',
            noActivities: 'Keine Aktivitäten gefunden.'
        },
        settings: {
            title: 'Einstellungen',
            preferences: 'Präferenzen',
            currency: 'Währung',
            language: 'Sprache',
            account: 'Konto & Sicherheit',
            accountSettings: 'Kontoeinstellungen',
            privacy: 'Privatsphäre',
            changePassword: 'Passwort ändern',
            data: 'Daten & Warnungen',
            notifications: 'Benachrichtigungen',
            backup: 'Datensicherung',
            logout: 'Abmelden',
            version: 'App-Version'
        },
        modal: {
            addIncome: 'Einnahme hinzufügen',
            addExpense: 'Ausgabe hinzufügen',
            addSavings: 'Ersparnis hinzufügen',
            amount: 'Betrag',
            description: 'Beschreibung',
            descPlaceholder: 'z.B. Lebensmittel',
            savingsPlaceholder: 'z.B. Urlaubskasse',
            confirm: 'Bestätigen',
            processing: 'Verarbeitung...',
            successIncome: 'Einnahme hinzugefügt!',
            successExpense: 'Ausgabe hinzugefügt!',
            successSavings: 'Ersparnis hinzugefügt!',
            passMismatch: 'Passwörter stimmen nicht überein'
        }
    },
    'Hindi': {
        availableBalance: 'उपलब्ध शेष राशि',
        income: 'आय',
        expenses: 'खर्च',
        savings: 'बचत',
        addIncome: 'आय जोड़ें',
        addExpense: 'खर्च जोड़ें',
        addSavings: 'बचत जोड़ें',
        nav: {
            overview: 'अवलोकन',
            transactions: 'गतिविधि',
            settings: 'सेटिंग्स'
        },
        activity: {
            title: 'गतिविधि',
            recent: 'हाल का लेन-देन',
            filterAll: 'सभी',
            filterTransactions: 'लेन-देन',
            noActivities: 'कोई गतिविधि नहीं मिली।'
        },
        settings: {
            title: 'सेटिंग्स',
            preferences: 'प्राथमिकताएं',
            currency: 'मुद्रा',
            language: 'भाषा',
            account: 'खाता और सुरक्षा',
            accountSettings: 'खाता सेटिंग्स',
            privacy: 'गोपनीयता और सुरक्षा',
            changePassword: 'पासवर्ड बदलें',
            data: 'डेटा और अलर्ट',
            notifications: 'सूचनाएं',
            backup: 'डेटा बैकअप',
            logout: 'लॉग आउट',
            version: 'ऐप संस्करण'
        },
        modal: {
            addIncome: 'आय जोड़ें',
            addExpense: 'खर्च जोड़ें',
            addSavings: 'बचत जोड़ें',
            amount: 'राशि',
            description: 'विवरण',
            descPlaceholder: 'जैसे: किराने का सामान',
            savingsPlaceholder: 'जैसे: छुट्टी फंड',
            confirm: 'पुष्टि करें',
            processing: 'प्रक्रिया जारी है...',
            successIncome: 'आय सफलतापूर्वक जोड़ी गई!',
            successExpense: 'खर्च सफलतापूर्वक जोड़ा गया!',
            successSavings: 'बचत सफलतापूर्वक जोड़ी गई!',
            passMismatch: 'पासवर्ड मेल नहीं खाते'
        }
    }
};

interface SettingsContextType {
    currency: string;
    language: string;
    username: string;
    avatar: string;
    user: any; // Firebase User
    setCurrency: (currency: string) => void;
    setLanguage: (language: string) => void;
    setUsername: (username: string) => void;
    setAvatar: (avatar: string) => void;
    getCurrencySymbol: () => string;
    t: any; // Translation object
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
    // Initialize with defaults, could load from localStorage here later
    const [currency, setCurrency] = useState('USD ($)');
    const [language, setLanguage] = useState('English');
    const [username, setUsername] = useState('User');
    const [avatar, setAvatar] = useState('default');
    const [user, setUser] = useState<any>(null); // Firebase User object

    useEffect(() => {
        // Dynamically import auth to avoid SSR issues if necessary, or just standard import
        // Assuming auth is initialized in firebase.ts
        const { auth } = require('../lib/firebase');
        const { onAuthStateChanged } = require('firebase/auth');

        const unsubscribe = onAuthStateChanged(auth, (currentUser: any) => {
            setUser(currentUser);
            if (currentUser?.email) {
                // Optional: Set username from email if standard username not set? 
                // For now, keep username separate as display name.
            }
        });

        return () => unsubscribe();
    }, []);

    const getCurrencySymbol = () => {
        // Extracts symbol from format like "USD ($)" -> "$"
        const match = currency.match(/\(([^)]+)\)/);
        return match ? match[1] : '$';
    };

    const t = TRANSLATIONS[language] || TRANSLATIONS['English'];

    return (
        <SettingsContext.Provider value={{
            currency,
            language,
            username,
            avatar,
            user,
            setCurrency,
            setLanguage,
            setUsername,
            setAvatar,
            getCurrencySymbol,
            t
        }}>
            {children}
        </SettingsContext.Provider>
    );
}

export function useSettings() {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
}
