import { ApplicationCommandOptionType } from 'discord.js';

export class CommandOptions {
    static readonly String = ApplicationCommandOptionType.String;
    static readonly Integer = ApplicationCommandOptionType.Integer;
    static readonly Boolean = ApplicationCommandOptionType.Boolean;
    static readonly User = ApplicationCommandOptionType.User;
    static readonly Channel = ApplicationCommandOptionType.Channel;
    static readonly Role = ApplicationCommandOptionType.Role;
    static readonly Attachment = ApplicationCommandOptionType.Attachment;
    static readonly Number = ApplicationCommandOptionType.Number;
    static readonly Mentionable = ApplicationCommandOptionType.Mentionable;
}

export interface CommandOptionData {
    type: number;
    description?: string;
    required?: boolean;
    choices?: { name: string; value: string | number }[];
}

export interface OptionsMap {
    [name: string]: CommandOptionData;
}

export interface SubcommandData {
    description: string;
    options?: OptionsMap;
    subcommands?: SubcommandMap;
    execute?: (interaction: any) => any;
}

export interface SubcommandMap {
    [name: string]: SubcommandData;
}
