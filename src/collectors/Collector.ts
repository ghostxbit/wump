import {
    TextChannel,
    DMChannel,
    NewsChannel,
    ThreadChannel,
    Message as DJSMessage,
    MessageReaction,
    ButtonInteraction,
    StringSelectMenuInteraction,
    ModalSubmitInteraction,
    Collection,
} from 'discord.js';
import { Message } from '../structures/Message';

export type CollectorType = 'message' | 'reaction' | 'component';

type CollectorRunType<T extends CollectorType> =
    T extends 'message' ? Message :
    T extends 'reaction' ? MessageReaction :
    T extends 'component' ? ButtonInteraction | StringSelectMenuInteraction :
    never;

type CollectorEndType<T extends CollectorType> =
    T extends 'message' ? Collection<string, DJSMessage> :
    T extends 'reaction' ? Collection<string, MessageReaction> :
    T extends 'component' ? Collection<string, ButtonInteraction | StringSelectMenuInteraction> :
    never;

export interface CollectorOptions<T extends CollectorType> {
    type: T;
    filter?: (item: CollectorRunType<T>) => boolean;
    time?: number;
    max?: number;
    collect?: {
        once?: boolean;
        run: (item: CollectorRunType<T>) => any;
    };
    end?: {
        run: (collected: CollectorEndType<T>) => any;
    };
}

export interface AwaitMessageOptions {
    filter?: (message: Message) => boolean;
    time?: number;
}

export interface AwaitReactionOptions {
    filter?: (reaction: MessageReaction) => boolean;
    time?: number;
}

export interface AwaitComponentOptions {
    filter?: (interaction: ButtonInteraction | StringSelectMenuInteraction) => boolean;
    time?: number;
}

export interface AwaitModalOptions {
    time?: number;
}

type TextBasedChannel = TextChannel | DMChannel | NewsChannel | ThreadChannel;

export function createChannelCollectors(channel: TextBasedChannel) {
    return {
        collector<T extends CollectorType>(options: CollectorOptions<T>): void {
            if (options.type === 'message') {
                const col = (channel as TextChannel).createMessageCollector({
                    filter: options.filter as any,
                    time: options.time,
                    max: options.max,
                });
                if (options.collect) {
                    const method = options.collect.once ? 'once' : 'on';
                    col[method]('collect', (msg: DJSMessage) => {
                        options.collect!.run(new Message(msg) as any);
                    });
                }
                if (options.end) {
                    col.on('end', (collected) => options.end!.run(collected as any));
                }
            }

            if (options.type === 'component') {
                const col = (channel as TextChannel).createMessageComponentCollector({
                    filter: options.filter as any,
                    time: options.time,
                    max: options.max,
                });
                if (options.collect) {
                    const method = options.collect.once ? 'once' : 'on';
                    col[method]('collect', (i: any) => options.collect!.run(i));
                }
                if (options.end) {
                    col.on('end', (collected) => options.end!.run(collected as any));
                }
            }
        },

        async awaitMessage(options: AwaitMessageOptions = {}): Promise<Message | null> {
            try {
                const collected = await (channel as TextChannel).awaitMessages({
                    filter: options.filter ? (m: DJSMessage) => options.filter!(new Message(m)) : undefined,
                    time: options.time ?? 15000,
                    max: 1,
                    errors: ['time'],
                });
                const msg = collected.first();
                return msg ? new Message(msg) : null;
            } catch { return null; }
        },

        async awaitComponent(options: AwaitComponentOptions = {}): Promise<ButtonInteraction | StringSelectMenuInteraction | null> {
            try {
                return await (channel as TextChannel).awaitMessageComponent({
                    filter: options.filter as any,
                    time: options.time ?? 15000,
                }) as any;
            } catch { return null; }
        },
    };
}

export function createMessageCollectors(message: DJSMessage) {
    return {
        collector<T extends CollectorType>(options: CollectorOptions<T>): void {
            if (options.type === 'reaction') {
                const col = message.createReactionCollector({
                    filter: options.filter as any,
                    time: options.time,
                    max: options.max,
                });
                if (options.collect) {
                    const method = options.collect.once ? 'once' : 'on';
                    col[method]('collect', (r: MessageReaction) => options.collect!.run(r as any));
                }
                if (options.end) {
                    col.on('end', (collected) => options.end!.run(collected as any));
                }
            }

            if (options.type === 'component') {
                const col = message.createMessageComponentCollector({
                    filter: options.filter as any,
                    time: options.time,
                    max: options.max,
                });
                if (options.collect) {
                    const method = options.collect.once ? 'once' : 'on';
                    col[method]('collect', (i: any) => options.collect!.run(i));
                }
                if (options.end) {
                    col.on('end', (collected) => options.end!.run(collected as any));
                }
            }
        },

        async awaitReaction(options: AwaitReactionOptions = {}): Promise<MessageReaction | null> {
            try {
                const collected = await message.awaitReactions({
                    filter: options.filter as any,
                    time: options.time ?? 15000,
                    max: 1,
                    errors: ['time'],
                });
                return collected.first() ?? null;
            } catch { return null; }
        },

        async awaitComponent(options: AwaitComponentOptions = {}): Promise<ButtonInteraction | StringSelectMenuInteraction | null> {
            try {
                return await message.awaitMessageComponent({
                    filter: options.filter as any,
                    time: options.time ?? 15000,
                }) as any;
            } catch { return null; }
        },

        async awaitModal(options: AwaitModalOptions = {}): Promise<ModalSubmitInteraction | null> {
            try {
                return await (message as any).awaitModalSubmit?.({ time: options.time ?? 15000 }) ?? null;
            } catch { return null; }
        },
    };
}
