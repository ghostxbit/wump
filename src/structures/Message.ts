import { Message as DJSMessage } from 'discord.js';
import { User } from './User';
import { Member } from './Member';
import { Guild } from './Guild';
import { Channel } from './Channel';
import {
    createMessageCollectors,
    CollectorOptions,
    AwaitReactionOptions,
    AwaitComponentOptions,
    AwaitModalOptions,
    CollectorType,
} from '../collectors/Collector';

export class Message {
    private _message: DJSMessage;
    public author: User;
    public member: Member | null;
    public guild: Guild | null;
    public channel: Channel;

    constructor(message: DJSMessage) {
        this._message = message;
        this.author = new User(message.author);
        this.member = message.member ? new Member(message.member) : null;
        this.guild = message.guild ? new Guild(message.guild) : null;
        this.channel = new Channel(message.channel as any);
    }

    get id() { return this._message.id; }
    get content() { return this._message.content; }
    get cleanContent() { return this._message.cleanContent; }
    get createdAt() { return this._message.createdAt; }
    get createdTimestamp() { return this._message.createdTimestamp; }
    get editedAt() { return this._message.editedAt; }
    get editedTimestamp() { return this._message.editedTimestamp; }
    get attachments() { return this._message.attachments; }
    get embeds() { return this._message.embeds; }
    get mentions() { return this._message.mentions; }
    get reactions() { return this._message.reactions; }
    get pinned() { return this._message.pinned; }
    get tts() { return this._message.tts; }
    get type() { return this._message.type; }
    get url() { return this._message.url; }
    get webhookId() { return this._message.webhookId; }
    get system() { return this._message.system; }
    get partial() { return this._message.partial; }
    get components() { return this._message.components; }
    get stickers() { return this._message.stickers; }
    get reference() { return this._message.reference; }
    get interaction() { return this._message.interaction; }

    async reply(content: string | object) { return this._message.reply(content as any); }
    async edit(content: string | object) { return this._message.edit(content as any); }
    async delete() { return this._message.delete(); }
    async pin() { return this._message.pin(); }
    async unpin() { return this._message.unpin(); }
    async react(emoji: string) { return this._message.react(emoji); }
    async fetch() { return new Message(await this._message.fetch()); }
    async crosspost() { return this._message.crosspost(); }
    async fetchReference() { return this._message.fetchReference(); }
    toString() { return this._message.toString(); }

    // ─── Collectors ───────────────────────────────────────
    collector<T extends CollectorType>(options: CollectorOptions<T>): void {
        createMessageCollectors(this._message).collector(options);
    }

    async awaitReaction(options: AwaitReactionOptions = {}) {
        return createMessageCollectors(this._message).awaitReaction(options);
    }

    async awaitComponent(options: AwaitComponentOptions = {}) {
        return createMessageCollectors(this._message).awaitComponent(options);
    }

    async awaitModal(options: AwaitModalOptions = {}) {
        return createMessageCollectors(this._message).awaitModal(options);
    }
}
