import { ClientEvents } from 'discord.js';

export interface EventData<K extends keyof ClientEvents> {
    name: K;
    once?: boolean;
    execute: (...args: ClientEvents[K]) => any;
}

export function Event<K extends keyof ClientEvents>(data: EventData<K>): EventData<K> {
    return data;
}
