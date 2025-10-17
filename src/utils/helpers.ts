import { PAGES } from '../constants';

export const getPageInfo = (pageKey: string) => {
    if (!pageKey) return { title: 'Dashboard', main: 'Dashboard', sub: 'Charts & Graphs' };
    const [mainKey, subKey] = pageKey.split('/');
    const mainPage = PAGES[mainKey];
    if (!mainPage) return { title: 'Page Not Found', main: null, sub: null };

    const subPageName = subKey ? mainPage.subPages?.[subKey] : null;
    return {
        title: subPageName || mainPage.name,
        main: mainPage.name,
        sub: subPageName
    };
};
