/**
 * Checks whether a given URL is a valid Steam link.
 *
 * Checks Steam web hosts and steam:// syntax without verifying destinations or commands.
 *
 * @param {string} url - The URL string to validate.
 * @returns {boolean} Whether the input matches a supported Steam link format.
 *
 */
declare function isValidSteamLink(url: string | undefined | null): boolean;

export = isValidSteamLink;
