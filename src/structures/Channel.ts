import { Channel as DJSChannel, TextChannel } from 'discord.js';
import {
    createChannelCollectors,
    CollectorOptions,
    AwaitMessageOptions,
    AwaitComponentOptions,
    CollectorType,
} from '../collectors/Collector';

export class Channel {
    private _channel: DJSChannel;

    constructor(channel: DJSChannel) {
        this._channel = channel;
    }

    get id() { return this._channel.id; }
    get type() { return this._channel.type; }
    get url() { return this._channel.url; }
    get partial() { return this._channel.partial; }
    get createdAt() { return this._channel.createdAt; }
    get createdTimestamp() { return this._channel.createdTimestamp; }
    get isText() { return this._channel.isTextBased(); }
    get isVoice() { return this._channel.isVoiceBased(); }
    get isThread() { return this._channel.isThread(); }
    get isDM() { return this._channel.isDMBased(); }
    get isCategory() { return this._channel.type === 4; }

    get name() { return 'name' in this._channel ? (this._channel as TextChannel).name : null; }
    get topic() { return 'topic' in this._channel ? (this._channel as TextChannel).topic : null; }
    get nsfw() { return 'nsfw' in this._channel ? (this._channel as TextChannel).nsfw : null; }
    get lastMessageId() { return 'lastMessageId' in this._channel ? (this._channel as TextChannel).lastMessageId : null; }
    get rateLimitPerUser() { return 'rateLimitPerUser' in this._channel ? (this._channel as TextChannel).rateLimitPerUser : null; }
    get guild() { return 'guild' in this._channel ? (this._channel as TextChannel).guild : null; }
    get parentId() { return 'parentId' in this._channel ? (this._channel as TextChannel).parentId : null; }
    get members() { return 'members' in this._channel ? (this._channel as TextChannel).members : null; }
    get messages() { return 'messages' in this._channel ? (this._channel as TextChannel).messages : null; }

    async send(content: string | object) {
        if (!this._channel.isTextBased()) throw new Error('Channel is not text based');
        return (this._channel as TextChannel).send(content as any);
    }
    async fetch() { return new Channel(await this._channel.fetch()); }
    async delete() { return 'delete' in this._channel ? (this._channel as TextChannel).delete() : null; }
    async setName(name: string) { return 'setName' in this._channel ? (this._channel as TextChannel).setName(name) : null; }
    async setTopic(topic: string) { return 'setTopic' in this._channel ? (this._channel as TextChannel).setTopic(topic) : null; }
    async typing() { return 'sendTyping' in this._channel ? (this._channel as TextChannel).sendTyping() : null; }
    toString() { return this._channel.toString(); }

    // ─── Collectors ───────────────────────────────────────
    collector<T extends CollectorType>(options: CollectorOptions<T>): void {
        if (!this._channel.isTextBased()) throw new Error('Channel is not text based');
        createChannelCollectors(this._channel as TextChannel).collector(options);
    }

    async awaitMessage(options: AwaitMessageOptions = {}) {
        if (!this._channel.isTextBased()) throw new Error('Channel is not text based');
        return createChannelCollectors(this._channel as TextChannel).awaitMessage(options);
    }

    async awaitComponent(options: AwaitComponentOptions = {}) {
        if (!this._channel.isTextBased()) throw new Error('Channel is not text based');
        return createChannelCollectors(this._channel as TextChannel).awaitComponent(options);
    }
}
