import { SlashCommandBuilder as DJSSlashBuilder } from 'discord.js';
import { OptionsMap, SubcommandMap, SubcommandData } from './CommandOptions';
import { SlashContext } from '../context/SlashContext';
import { GuardFn } from '../types';

type WithSubcommands = {
    name: string;
    description: string;
    options?: OptionsMap;
    subcommands: SubcommandMap;
    guards?: GuardFn[];
    execute?: never;
};

type WithoutSubcommands = {
    name: string;
    description: string;
    options?: OptionsMap;
    subcommands?: never;
    guards?: GuardFn[];
    execute: (interaction: SlashContext) => any;
};

export type SlashCommandData = WithSubcommands | WithoutSubcommands;

export function SlashCommand(data: SlashCommandData): SlashCommandData {
    return data;
}

export function buildDJSSlashCommand(data: SlashCommandData): DJSSlashBuilder {
    const builder = new DJSSlashBuilder()
        .setName(data.name)
        .setDescription(data.description);

    if (data.options) {
        for (const [name, opt] of Object.entries(data.options)) {
            addOption(builder, name, opt);
        }
    }

    if (data.subcommands) {
        for (const [name, sub] of Object.entries(data.subcommands)) {
            if (sub.subcommands) {
                builder.addSubcommandGroup(group => {
                    group.setName(name).setDescription(sub.description);
                    for (const [subName, subSub] of Object.entries(sub.subcommands!)) {
                        group.addSubcommand(s => buildSubcommand(s, subName, subSub));
                    }
                    return group;
                });
            } else {
                builder.addSubcommand(s => buildSubcommand(s, name, sub));
            }
        }
    }

    return builder;
}

function buildSubcommand(s: any, name: string, data: SubcommandData) {
    s.setName(name).setDescription(data.description);
    if (data.options) {
        for (const [optName, opt] of Object.entries(data.options)) {
            addOption(s, optName, opt);
        }
    }
    return s;
}

function addOption(builder: any, name: string, opt: any) {
    const map: Record<number, string> = {
        3: 'addStringOption',
        4: 'addIntegerOption',
        5: 'addBooleanOption',
        6: 'addUserOption',
        7: 'addChannelOption',
        8: 'addRoleOption',
        10: 'addNumberOption',
        11: 'addAttachmentOption',
        9: 'addMentionableOption',
    };
    const method = map[opt.type];
    if (!method) return;
    builder[method]((o: any) => {
        o.setName(name).setDescription(opt.description ?? name);
        if (opt.required) o.setRequired(true);
        if (opt.choices) o.addChoices(...opt.choices);
        return o;
    });
}
