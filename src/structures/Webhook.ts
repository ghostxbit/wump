import { Webhook as DJSWebhook } from 'discord.js';

export class Webhook {
    private _webhook: DJSWebhook;

    constructor(webhook: DJSWebhook) {
        this._webhook = webhook;
    }

    get id() { return this._webhook.id; }
    get name() { return this._webhook.name; }
    get token() { return this._webhook.token; }
    get type() { return this._webhook.type; }
    get url() { return this._webhook.url; }
    get avatar() { return this._webhook.avatarURL(); }
    get channelId() { return this._webhook.channelId; }
    get guildId() { return this._webhook.guildId; }
    get owner() { return this._webhook.owner; }
    get sourceGuild() { return this._webhook.sourceGuild; }
    get sourceChannel() { return this._webhook.sourceChannel; }
    get createdAt() { return this._webhook.createdAt; }
    get createdTimestamp() { return this._webhook.createdTimestamp; }

    async send(content: string | object) { return this._webhook.send(content as any); }
    async edit(options: Parameters<DJSWebhook['edit']>[0]) { return this._webhook.edit(options); }
    async delete(reason?: string) { return this._webhook.delete(reason); }
    toString() { return this._webhook.toString(); }
}
