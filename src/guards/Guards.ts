import { PermissionsBitField } from 'discord.js';

export class Guards {
    static InGuild(ctx: any): boolean {
        const id = ctx.interaction?.guildId ?? ctx.message?.guildId;
        return !!id;
    }

    static IsDM(ctx: any): boolean {
        return !Guards.InGuild(ctx);
    }

    static IsNSFW(ctx: any): boolean {
        const channel = ctx.channel?._channel ?? ctx.interaction?.channel ?? ctx.message?.channel;
        return !!channel?.nsfw;
    }

    static InVoiceChannel(ctx: any): boolean {
        const member = ctx.interaction?.member ?? ctx.message?.member;
        return !!member?.voice?.channelId;
    }

    static HaveAdmin(ctx: any): boolean {
        const member = ctx.interaction?.member ?? ctx.message?.member;
        if (!member) return false;
        return (member.permissions as PermissionsBitField).has('Administrator');
    }

    static HavePermission(...permissions: string[]) {
        return (ctx: any): boolean => {
            const member = ctx.interaction?.member ?? ctx.message?.member;
            if (!member) return false;
            return permissions.every(p =>
                (member.permissions as PermissionsBitField).has(p as any)
            );
        };
    }

    static BotHavePermission(...permissions: string[]) {
        return (ctx: any): boolean => {
            const guild = ctx.interaction?.guild ?? ctx.message?.guild;
            if (!guild) return false;
            const bot = guild.members.me;
            if (!bot) return false;
            return permissions.every(p =>
                (bot.permissions as PermissionsBitField).has(p as any)
            );
        };
    }

    static IsOwner(ownerId: string) {
        return (ctx: any): boolean => {
            const userId = ctx.interaction?.user?.id ?? ctx.message?.author?.id;
            return userId === ownerId;
        };
    }

    static IsBot(ctx: any): boolean {
        const user = ctx.interaction?.user ?? ctx.message?.author;
        return !!user?.bot;
    }

    static IsNotBot(ctx: any): boolean {
        return !Guards.IsBot(ctx);
    }

    static Cooldown(ms: number) {
        const cooldowns = new Map<string, number>();
        return (ctx: any): boolean => {
            const userId = ctx.interaction?.user?.id ?? ctx.message?.author?.id;
            if (!userId) return false;
            const now = Date.now();
            const expires = cooldowns.get(userId) ?? 0;
            if (now < expires) return false;
            cooldowns.set(userId, now + ms);
            return true;
        };
    }
}
