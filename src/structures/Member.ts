import { GuildMember as DJSMember } from 'discord.js';

export class Member {
    private _member: DJSMember;

    constructor(member: DJSMember) {
        this._member = member;
    }

    get id() { return this._member.id; }
    get name() { return this._member.displayName; }
    get username() { return this._member.user.username; }
    get tag() { return this._member.user.tag; }
    get bot() { return this._member.user.bot; }
    get nickname() { return this._member.nickname; }
    get avatar() { return this._member.displayAvatarURL(); }
    get avatarId() { return this._member.avatar; }
    get roles() { return this._member.roles; }
    get permissions() { return this._member.permissions; }
    get presence() { return this._member.presence; }
    get voice() { return this._member.voice; }
    get joinedAt() { return this._member.joinedAt; }
    get joinedTimestamp() { return this._member.joinedTimestamp; }
    get premiumSince() { return this._member.premiumSince; }
    get premiumSinceTimestamp() { return this._member.premiumSinceTimestamp; }
    get createdAt() { return this._member.user.createdAt; }
    get createdTimestamp() { return this._member.user.createdTimestamp; }
    get flags() { return this._member.flags; }
    get pending() { return this._member.pending; }
    get partial() { return this._member.partial; }
    get communicationDisabledUntil() { return this._member.communicationDisabledUntil; }
    get guild() { return this._member.guild; }
    get manageable() { return this._member.manageable; }
    get kickable() { return this._member.kickable; }
    get bannable() { return this._member.bannable; }
    get moderatable() { return this._member.moderatable; }

    async kick(reason?: string) { return this._member.kick(reason); }
    async ban(options?: Parameters<DJSMember['ban']>[0]) { return this._member.ban(options); }
    async timeout(ms: number, reason?: string) { return this._member.disableCommunicationUntil(Date.now() + ms, reason); }
    async removeTimeout() { return this._member.disableCommunicationUntil(null); }
    async setNickname(nickname: string) { return this._member.setNickname(nickname); }
    async addRole(roleId: string) { return this._member.roles.add(roleId); }
    async removeRole(roleId: string) { return this._member.roles.remove(roleId); }
    async fetch() { return new Member(await this._member.fetch()); }
    async send(content: string | object) { return this._member.send(content as any); }
    toString() { return this._member.toString(); }
}
