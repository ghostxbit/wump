import { Guild as DJSGuild } from 'discord.js';

export class Guild {
    private _guild: DJSGuild;

    constructor(guild: DJSGuild) {
        this._guild = guild;
    }

    get id() { return this._guild.id; }
    get name() { return this._guild.name; }
    get description() { return this._guild.description; }
    get ownerId() { return this._guild.ownerId; }
    get icon() { return this._guild.iconURL(); }
    get banner() { return this._guild.bannerURL(); }
    get splash() { return this._guild.splashURL(); }
    get discoverySplash() { return this._guild.discoverySplashURL(); }
    get memberCount() { return this._guild.memberCount; }
    get large() { return this._guild.large; }
    get verified() { return this._guild.verified; }
    get partnered() { return this._guild.partnered; }
    get premiumTier() { return this._guild.premiumTier; }
    get premiumSubscriptionCount() { return this._guild.premiumSubscriptionCount; }
    get preferredLocale() { return this._guild.preferredLocale; }
    get explicitContentFilter() { return this._guild.explicitContentFilter; }
    get verificationLevel() { return this._guild.verificationLevel; }
    get defaultMessageNotifications() { return this._guild.defaultMessageNotifications; }
    get mfaLevel() { return this._guild.mfaLevel; }
    get nsfwLevel() { return this._guild.nsfwLevel; }
    get vanityURLCode() { return this._guild.vanityURLCode; }
    get channels() { return this._guild.channels; }
    get roles() { return this._guild.roles; }
    get emojis() { return this._guild.emojis; }
    get stickers() { return this._guild.stickers; }
    get members() { return this._guild.members; }
    get bans() { return this._guild.bans; }
    get invites() { return this._guild.invites; }
    get presences() { return this._guild.presences; }
    get voiceStates() { return this._guild.voiceStates; }
    get scheduledEvents() { return this._guild.scheduledEvents; }
    get createdAt() { return this._guild.createdAt; }
    get createdTimestamp() { return this._guild.createdTimestamp; }
    get joinedAt() { return this._guild.joinedAt; }
    get joinedTimestamp() { return this._guild.joinedTimestamp; }
    get afkChannel() { return this._guild.afkChannel; }
    get afkTimeout() { return this._guild.afkTimeout; }
    get systemChannel() { return this._guild.systemChannel; }
    get rulesChannel() { return this._guild.rulesChannel; }
    get publicUpdatesChannel() { return this._guild.publicUpdatesChannel; }
    get widgetChannel() { return this._guild.widgetChannel; }
    get widgetEnabled() { return this._guild.widgetEnabled; }

    async fetch() { return new Guild(await this._guild.fetch()); }
    async fetchOwner() { return this._guild.fetchOwner(); }
    async leave() { return this._guild.leave(); }
    async delete() { return this._guild.delete(); }
    async setName(name: string) { return this._guild.setName(name); }
    async setIcon(icon: string) { return this._guild.setIcon(icon); }
    async fetchAuditLogs(options?: Parameters<DJSGuild['fetchAuditLogs']>[0]) { return this._guild.fetchAuditLogs(options); }
    async ban(userId: string, options?: Parameters<DJSGuild['members']['ban']>[1]) { return this._guild.members.ban(userId, options); }
    async unban(userId: string) { return this._guild.members.unban(userId); }
    toString() { return this._guild.toString(); }
}
