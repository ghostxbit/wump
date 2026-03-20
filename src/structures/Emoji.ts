import { GuildEmoji as DJSEmoji } from 'discord.js';

export class Emoji {
    private _emoji: DJSEmoji;

    constructor(emoji: DJSEmoji) {
        this._emoji = emoji;
    }

    get id() { return this._emoji.id; }
    get name() { return this._emoji.name; }
    get animated() { return this._emoji.animated; }
    get available() { return this._emoji.available; }
    get managed() { return this._emoji.managed; }
    get requiresColons() { return this._emoji.requiresColons; }
    get guild() { return this._emoji.guild; }
    get author() { return this._emoji.author; }
    get roles() { return this._emoji.roles; }
    get url() { return this._emoji.imageURL(); }
    get createdAt() { return this._emoji.createdAt; }
    get createdTimestamp() { return this._emoji.createdTimestamp; }
    get deletable() { return this._emoji.deletable; }

    async delete(reason?: string) { return this._emoji.delete(reason); }
    async setName(name: string) { return this._emoji.setName(name); }
    async fetchAuthor() { return this._emoji.fetchAuthor(); }
    toString() { return this._emoji.toString(); }
}
