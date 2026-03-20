export type Method = 'cache' | 'fetch';

export interface ClientOptions {
    intents?: number[];
    partials?: number[];
}

export interface GetUserOptions { method: Method; user: string; }
export interface GetChannelOptions { method: Method; channel: string; }
export interface GetGuildOptions { method: Method; guild: string; }
export interface GetMemberOptions { method: Method; guild: string; member: string; }
export interface GetRoleOptions { method: Method; guild: string; role: string; }
export interface GetMessageOptions { method: Method; channel: string; message: string; }
export interface GetEmojiOptions { guild: string; emoji: string; }
export interface GetInviteOptions { code: string; }
export interface GetWebhookOptions { id: string; token?: string; }

export interface EventOptions<T extends (...args: any[]) => any> {
    once?: boolean;
    run: T;
}

export interface PrefixSettings {
    prefix: string;
    caseInsensitive?: boolean;
    mention?: boolean;
}

export interface GuildSettings {
    enabled: boolean;
    guildId?: string;
}

export interface HandlersSettings {
    commands?: string[];
    events?: string[];
}

export type GuardFn = (ctx: any) => boolean | Promise<boolean>;
