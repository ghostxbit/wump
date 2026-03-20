import { Invite as DJSInvite } from 'discord.js';

export class Invite {
    private _invite: DJSInvite;

    constructor(invite: DJSInvite) {
        this._invite = invite;
    }

    get code() { return this._invite.code; }
    get url() { return this._invite.url; }
    get guild() { return this._invite.guild; }
    get channel() { return this._invite.channel; }
    get inviter() { return this._invite.inviter; }
    get uses() { return this._invite.uses; }
    get maxUses() { return this._invite.maxUses; }
    get maxAge() { return this._invite.maxAge; }
    get temporary() { return this._invite.temporary; }
    get createdAt() { return this._invite.createdAt; }
    get createdTimestamp() { return this._invite.createdTimestamp; }
    get expiresAt() { return this._invite.expiresAt; }
    get expiresTimestamp() { return this._invite.expiresTimestamp; }
    get memberCount() { return this._invite.memberCount; }
    get presenceCount() { return this._invite.presenceCount; }

    async delete(reason?: string) { return this._invite.delete(reason); }
    toString() { return this._invite.toString(); }
}
