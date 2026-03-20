import { Client as DJSClient } from 'discord.js';
import { User } from '../structures/User';
import { Guild } from '../structures/Guild';
import { Channel } from '../structures/Channel';
import { Member } from '../structures/Member';
import { Role } from '../structures/Role';
import { Message } from '../structures/Message';
import { Emoji } from '../structures/Emoji';
import { Invite } from '../structures/Invite';
import { Webhook } from '../structures/Webhook';
import {
    GetUserOptions,
    GetGuildOptions,
    GetChannelOptions,
    GetMemberOptions,
    GetRoleOptions,
    GetMessageOptions,
    GetEmojiOptions,
    GetInviteOptions,
    GetWebhookOptions,
} from '../types';

export class GetManager {
    private _client: DJSClient;

    constructor(client: DJSClient) {
        this._client = client;
    }

    async user({ method, user }: GetUserOptions): Promise<User | null> {
        if (method === 'cache') {
            const u = this._client.users.cache.get(user)
                ?? this._client.users.cache.find(u => u.username === user)
                ?? null;
            return u ? new User(u) : null;
        }
        try { return new User(await this._client.users.fetch(user)); }
        catch { return null; }
    }

    async guild({ method, guild }: GetGuildOptions): Promise<Guild | null> {
        if (method === 'cache') {
            const g = this._client.guilds.cache.get(guild) ?? null;
            return g ? new Guild(g) : null;
        }
        try { return new Guild(await this._client.guilds.fetch(guild)); }
        catch { return null; }
    }

    async channel({ method, channel }: GetChannelOptions): Promise<Channel | null> {
        if (method === 'cache') {
            const c = this._client.channels.cache.get(channel) ?? null;
            return c ? new Channel(c) : null;
        }
        try { return new Channel(await this._client.channels.fetch(channel) as any); }
        catch { return null; }
    }

    async member({ method, guild, member }: GetMemberOptions): Promise<Member | null> {
        const g = this._client.guilds.cache.get(guild);
        if (!g) return null;
        if (method === 'cache') {
            const m = g.members.cache.get(member) ?? null;
            return m ? new Member(m) : null;
        }
        try { return new Member(await g.members.fetch(member)); }
        catch { return null; }
    }

    async role({ method, guild, role }: GetRoleOptions): Promise<Role | null> {
        const g = this._client.guilds.cache.get(guild);
        if (!g) return null;
        if (method === 'cache') {
            const r = g.roles.cache.get(role) ?? null;
            return r ? new Role(r) : null;
        }
        try { return new Role(await g.roles.fetch(role) as any); }
        catch { return null; }
    }

    async message({ method, channel, message }: GetMessageOptions): Promise<Message | null> {
        const c = this._client.channels.cache.get(channel);
        if (!c?.isTextBased()) return null;
        if (method === 'cache') {
            const m = (c as any).messages?.cache.get(message) ?? null;
            return m ? new Message(m) : null;
        }
        try { return new Message(await (c as any).messages.fetch(message)); }
        catch { return null; }
    }

    async emoji({ guild, emoji }: GetEmojiOptions): Promise<Emoji | null> {
        const g = this._client.guilds.cache.get(guild);
        if (!g) return null;
        const e = g.emojis.cache.get(emoji)
            ?? g.emojis.cache.find(e => e.name === emoji)
            ?? null;
        return e ? new Emoji(e) : null;
    }

    async invite({ code }: GetInviteOptions): Promise<Invite | null> {
        try { return new Invite(await this._client.fetchInvite(code)); }
        catch { return null; }
    }

    async webhook({ id, token }: GetWebhookOptions): Promise<Webhook | null> {
        try { return new Webhook(await this._client.fetchWebhook(id, token)); }
        catch { return null; }
    }
}
