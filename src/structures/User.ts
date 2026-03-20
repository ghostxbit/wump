import { User as DJSUser } from 'discord.js';

export class User {
    private _user: DJSUser;

    constructor(user: DJSUser) {
        this._user = user;
    }

    get id() { return this._user.id; }
    get name() { return this._user.username; }
    get displayName() { return this._user.displayName; }
    get globalName() { return this._user.globalName; }
    get discriminator() { return this._user.discriminator; }
    get tag() { return this._user.tag; }
    get bot() { return this._user.bot; }
    get system() { return this._user.system; }
    get avatar() { return this._user.displayAvatarURL(); }
    get avatarId() { return this._user.avatar; }
    get banner() { return this._user.bannerURL(); }
    get accentColor() { return this._user.accentColor; }
    get flags() { return this._user.flags; }
    get createdAt() { return this._user.createdAt; }
    get createdTimestamp() { return this._user.createdTimestamp; }
    get defaultAvatar() { return this._user.defaultAvatarURL; }
    get dmChannel() { return this._user.dmChannel; }
    get partial() { return this._user.partial; }

    async send(content: string) { return this._user.send(content); }
    async createDM() { return this._user.createDM(); }
    async deleteDM() { return this._user.deleteDM(); }
    async fetch() { return new User(await this._user.fetch()); }
    toString() { return this._user.toString(); }
}
