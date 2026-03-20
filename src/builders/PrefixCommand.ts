import { PrefixContext } from '../context/PrefixContext';
import { GuardFn } from '../types';

export interface PrefixCommandData {
    name: string;
    aliases?: string[];
    description?: string;
    guards?: GuardFn[];
    execute: (ctx: PrefixContext) => any;
}

export function PrefixCommand(data: PrefixCommandData): PrefixCommandData {
    return data;
}
