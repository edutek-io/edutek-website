export const getLanguageCodeFromLS = () => {
    try {
        const lang = document.getElementsByTagName('html')[0].getAttribute('lang')
        if (lang) {
            return lang
        }
        if (typeof navigator !== 'undefined') {
            return navigator?.language?.substring(0, 2) ?? 'en';
        }
        return 'en';
    }catch (e) {
        // noop
        return 'en';
    }
}
