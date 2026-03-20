import {
    Client as DJSClient,
    REST,
    Routes,
    ChatInputCommandInteraction,
    Message,
    Events,
} from 'discord.js';
import { SlashCommandData, buildDJSSlashCommand } from '../builders/SlashCommand';
import { PrefixCommandData } from '../builders/PrefixCommand';
import { SlashContext } from '../context/SlashContext';
import { PrefixContext } from '../context/PrefixContext';

export class CommandManager {
    private _client: DJSClient;
    private _slashCommands: Map<string, SlashCommandData> = new Map();
    private _prefixCommands: Map<string, PrefixCommandData> = new Map();
    private _prefix: string = '!';
    private _caseInsensitive: boolean = false;
    private _mention: boolean = false;
    private _guildId?: string;
    private _token?: string;

    constructor(client: DJSClient) {
        this._client = client;
    }

    setPrefix(prefix: string, caseInsensitive = false, mention = false) {
        this._prefix = prefix;
        this._caseInsensitive = caseInsensitive;
        this._mention = mention;
    }

    setGuild(guildId?: string) {
        this._guildId = guildId;
    }

    setToken(token: string) {
        this._token = token;
    }

    async slash(data: SlashCommandData): Promise<void> {
        this._slashCommands.set(data.name, data);
        await this._deploy();
    }

    prefix(data: PrefixCommandData): void {
        this._prefixCommands.set(data.name, data);
        if (data.aliases) {
            for (const alias of data.aliases) {
                this._prefixCommands.set(alias, data);
            }
        }
    }

    remove(name: string): void {
        this._slashCommands.delete(name);
        this._prefixCommands.delete(name);
    }

    list(): { slash: SlashCommandData[]; prefix: PrefixCommandData[] } {
        const seen = new Set<string>();
        const prefix: PrefixCommandData[] = [];
        for (const [, cmd] of this._prefixCommands) {
            if (!seen.has(cmd.name)) {
                seen.add(cmd.name);
                prefix.push(cmd);
            }
        }
        return {
            slash: [...this._slashCommands.values()],
            prefix,
        };
    }

    private async _deploy(): Promise<void> {
        if (!this._token || !this._client.user) return;
        const rest = new REST().setToken(this._token);
        const body = [...this._slashCommands.values()].map(cmd =>
            buildDJSSlashCommand(cmd).toJSON()
        );

        if (this._guildId) {
            await rest.put(
                Routes.applicationGuildCommands(this._client.user.id, this._guildId),
                { body }
            );
        } else {
            await rest.put(
                Routes.applicationCommands(this._client.user.id),
                { body }
            );
        }
    }

    async handleInteraction(interaction: ChatInputCommandInteraction): Promise<void> {
        const cmd = this._slashCommands.get(interaction.commandName);
        if (!cmd) return;

        const ctx = new SlashContext(interaction);

        if (cmd.guards) {
            for (const guard of cmd.guards) {
                const passed = await guard(ctx);
                if (!passed) return;
            }
        }

        if (cmd.subcommands) {
            const group = ctx.subcommandGroup;
            const sub = ctx.subcommand;

            if (group && cmd.subcommands[group]?.subcommands?.[sub!]) {
                const execute = cmd.subcommands[group].subcommands![sub!].execute;
                if (execute) await execute(ctx);
            } else if (sub && cmd.subcommands[sub]) {
                const execute = cmd.subcommands[sub].execute;
                if (execute) await execute(ctx);
            }
            return;
        }

        if (cmd.execute) await cmd.execute(ctx);
    }

    async handleMessage(message: Message): Promise<void> {
        if (message.author.bot) return;

        let content = message.content;
        let triggered = false;

        if (this._caseInsensitive) content = content.toLowerCase();
        const prefix = this._caseInsensitive ? this._prefix.toLowerCase() : this._prefix;

        if (content.startsWith(prefix)) {
            content = content.slice(prefix.length).trim();
            triggered = true;
        } else if (this._mention && this._client.user) {
            const mentionRegex = new RegExp(`^<@!?${this._client.user.id}>\\s*`);
            if (mentionRegex.test(content)) {
                content = content.replace(mentionRegex, '').trim();
                triggered = true;
            }
        }

        if (!triggered) return;

        const [commandName, ...args] = content.split(/\s+/);
        const key = this._caseInsensitive ? commandName.toLowerCase() : commandName;
        const cmd = this._prefixCommands.get(key);
        if (!cmd) return;

        const ctx = new PrefixContext(message, args);

        if (cmd.guards) {
            for (const guard of cmd.guards) {
                const passed = await guard(ctx);
                if (!passed) return;
            }
        }

        await cmd.execute(ctx);
    }
}
