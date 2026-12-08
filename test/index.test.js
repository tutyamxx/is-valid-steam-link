const isValidSteamLink = require('../index.js');

const validSteamLink = [
    'https://partner.steamgames.com/doc/api/ISteamApps',
    'https://images.steamusercontent.com/ugc/123/',
    'https://cache1-lhr1.steamcontent.com/depot/480/',
    'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/480/header.jpg',
    'https://store.steamchina.com/',
    'https://www.steamdeck.com/en/',
    'https://steam.tv/yulelog',
    'https://steamcdn-a.akamaihd.net/steam/apps/480/header.jpg',
    'https://steamcommunity-a.akamaihd.net/public/images/',
    'https://steamuserimages-a.akamaihd.net/ugc/123/',
    'https://store.steampowered.com?l=english',
    'steamcommunity.com#home',
    '//store.steampowered.com:443/app/480/',
    'https://steamcommunity.com/market/listings/730/Example%20Item',
    'steam://run/480//-windowed/',
    'STEAM://RUNGAMEID/730',
    'steam://connect/127.0.0.1:27015',
    'steam://friends',
    'steam://joinlobby/730/123/456',
    'steam://openurl/https://store.steampowered.com/',
    'steamcommunity.com',
    'steampowered.com',
    's.team',
    'HTTPS://STORE.STEAMPOWERED.COM/app/480?utm_source=homepage&utm_campaign=summer_sale&utm_medium=web',
    'https://store.steampowered.com/bundle/123/',
    'https://steamcommunity.com/tradeoffer/new/?partner=123&token=abc',
    'https://steamcommunity.com/sharedfiles/filedetails/?id=123',
    'https://steamcommunity.com/groups/example#announcements',
    'https://api.steampowered.com/ISteamWebAPIUtil/GetSupportedAPIList/v1/',
    'https://steamcommunity.com/market/',
    'https://steamcommunity.com/discussions/',
    'https://steamcommunity.com/?subsection=broadcasts',
    'https://store.steampowered.com/',
    'https://steamcommunity.com/profiles/76561198009610232/',
    'https://steamcommunity.com/id/tutyakafutux/',
    'https://help.steampowered.com/en/',
    'http://steamcommunity.com/market/',
    'http://steamcommunity.com/discussions/',
    'http://steamcommunity.com/?subsection=broadcasts',
    'http://store.steampowered.com/',
    'http://steamcommunity.com/profiles/76561198009610232/',
    'http://steamcommunity.com/id/tutyakafutux/',
    'http://help.steampowered.com/en/',
    'steamcommunity.com/id/tutyakafutux/',
    'https://s.team/p/cgmc-vgbp',
    'http://s.team/p/qwr-nmty',
    's.team/a/123456',
    'S.TEAM/P/ABC-DEFG'
];

const invalidSteamLink = [
    'steam://',
    'steam:///run/480',
    'steam://example.org/',
    'steam://run@evil.org/480',
    'steam://run/48 0',
    'https://-bad.steampowered.com/',
    'https://bad-.steamcommunity.com/',
    'https://a..steamstatic.com/',
    'https://steamcommunity.com/a b',
    'https://steamcommunity.com/\n',
    'https://steamcommunity.com\\@example.org/',
    'https://user@steamcommunity.com/',
    'https://steamcommunity.com:65536/',
    'https://steamcommunity.com:abc/',
    'https://evil.akamaihd.net/',
    'https://evil.steamcdn-a.akamaihd.net/',
    'https://partner.steamgames.com.example.org/',
    'https://notsteamstatic.com/',
    'https://' + 'a'.repeat(64) + '.steamcommunity.com/',
    'https://' + 'abc.'.repeat(64) + 's.team/',
    '',
    '   ',
    'https://steamcommunity.com.example.org/id/123',
    'https://store.steampowered.com@example.org/',
    'https://example.org/?next=https://steamcommunity.com/',
    'https://steamcommunlty.com/',
    'https://notsteampowered.com/',
    'https://s.team.example.org/',
    'ftp://steamcommunity.com/',
    'www.github.com',
    'www.youtube.com',
    'www.discord.gg',
    'https://discordapp.com/api/oauth2/authorize?client_id=412067927333011470&permissions=8&scope=bot',
    'https://www.npmjs.com/package/is-discord-invite',
    'https://not-really-s.team/p/123'
];

test.each(validSteamLink)('Accepts %s', (url) => expect(isValidSteamLink(url)).toBe(true));
test.each(invalidSteamLink)('Rejects %s', (url) => expect(isValidSteamLink(url)).toBe(false));
test('Default export matches the CommonJS export', () => expect(isValidSteamLink.default).toBe(isValidSteamLink));
test('Should return false if not a string', () => {
    expect(isValidSteamLink(null)).toBe(false);
    expect(isValidSteamLink(true)).toBe(false);
    expect(isValidSteamLink(12345)).toBe(false);
    expect(isValidSteamLink([12345])).toBe(false);
    expect(isValidSteamLink({})).toBe(false);
    expect(isValidSteamLink([[1], [2]])).toBe(false);
    expect(isValidSteamLink(Infinity)).toBe(false);
});
test('Should return false if parameter is empty', () => expect(isValidSteamLink()).toBe(false));
