/**
 *  is-valid-steam-link - λ Checks if the url provided is a valid λ Steam url/link
 *  @version: v1.1.3
 *  @link: https://github.com/tutyamxx/is-valid-steam-link
 *  @license: MIT
 **/

const steamDomains = new Set([
    'steamcommunity.com',
    'steampowered.com',
    'steamgames.com',
    'steamusercontent.com',
    'steamcontent.com',
    'steamstatic.com',
    'steamchina.com',
    'steamdeck.com',
    'steam.tv',
    's.team'
]);

const steamCdnHosts = new Set([
    'steamcdn-a.akamaihd.net',
    'steamcommunity-a.akamaihd.net',
    'steamuserimages-a.akamaihd.net'
]);

/**
 * Checks whether a given URL is a valid Steam link.
 *
 * Checks Steam web hosts and steam:// syntax without verifying destinations or commands.
 *
 * @param {string} url - The URL string to validate.
 * @returns {boolean} Whether the input matches a supported Steam link format.
 *
 */
const isValidSteamLink = (url) => {
    if (typeof url !== 'string' || /[\s\x00-\x1f\x7f\\]/.test(url)) {
        return false;
    }

    if (/^steam:\/\/[a-z][a-z0-9_-]*(?:[/?#]|$)/i.test(url)) {
        return true;
    }

    const match = /^(?:(?:https?:)?\/\/)?([a-z0-9.-]+)(?::(\d{1,5}))?(?:[/?#]|$)/i.exec(url);

    if (!match || Number(match[2] ?? 0) > 65535) {
        return false;
    }

    const hostname = match[1].toLowerCase();

    if (hostname.length > 253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9]+$/.test(hostname)) {
        return false;
    }

    const domain = hostname.split('.').slice(-2).join('.');
    return steamDomains.has(domain) || steamCdnHosts.has(hostname);
};

// --| CommonJS export
module.exports = isValidSteamLink;

// --| ESM default export for `import` statements
module.exports.default = isValidSteamLink;
