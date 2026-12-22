import hasPackage from '@cityssm/has-package';
let areBrowsersLoaded = false;
let chromeBrowserPath = '';
let firefoxBrowserPath = '';
async function loadUserBrowsers() {
    if (areBrowsersLoaded || !(await hasPackage('@agent-infra/browser-finder'))) {
        return;
    }
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { BrowserFinder } = await import('@agent-infra/browser-finder');
    const finder = new BrowserFinder();
    /*
     * Load Chrome first
     */
    try {
        const chromeBrowser = finder.findBrowser('chrome');
        chromeBrowserPath = chromeBrowser.path;
    }
    catch {
        // Ignore errors if Chrome is not found
    }
    /*
     * Load Firefox
     */
    try {
        const firefoxBrowser = finder.findBrowser('firefox');
        firefoxBrowserPath = firefoxBrowser.path;
    }
    catch {
        // Ignore errors if Firefox is not found
    }
    areBrowsersLoaded = true;
}
/**
 * Gets the path to the user's Chrome browser.
 * @returns The path to the user's Chrome browser, or undefined if not found.
 */
export async function getUserChromePath() {
    await loadUserBrowsers();
    return chromeBrowserPath;
}
/**
 * Gets the path to the user's Firefox browser.
 * @returns The path to the user's Firefox browser, or undefined if not found.
 */
export async function getUserFirefoxPath() {
    await loadUserBrowsers();
    return firefoxBrowserPath;
}
