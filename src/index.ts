// Client
export { Client } from './client/Client';

// Intents / Partials / Permissions
export { Intents } from './Intents';
export { Partials } from './Partials';
export { Permissions } from './Permissions';

// Structures
export { User } from './structures/User';
export { Guild } from './structures/Guild';
export { Channel } from './structures/Channel';
export { Member } from './structures/Member';
export { Role } from './structures/Role';
export { Message } from './structures/Message';
export { Emoji } from './structures/Emoji';
export { Invite } from './structures/Invite';
export { Webhook } from './structures/Webhook';
export { VoiceState } from './structures/VoiceState';
export { Presence } from './structures/Presence';

// Builders
export { SlashCommand } from './builders/SlashCommand';
export { PrefixCommand } from './builders/PrefixCommand';
export { Event } from './builders/Event';
export { CommandOptions } from './builders/CommandOptions';

// Guards
export { Guards } from './guards/Guards';

// Collectors
export { createChannelCollectors, createMessageCollectors } from './collectors/Collector';
export type {
    CollectorOptions,
    CollectorType,
    AwaitMessageOptions,
    AwaitReactionOptions,
    AwaitComponentOptions,
    AwaitModalOptions,
} from './collectors/Collector';

// Sharding
export { ShardManager } from './sharding/ShardManager';
export type { ShardManagerOptions } from './sharding/ShardManager';

// Voice
export { VoiceManager, VoiceConnection } from './voice/Voice';
export type { JoinOptions, PlayOptions } from './voice/Voice';

// Context
export { SlashContext } from './context/SlashContext';
export { PrefixContext } from './context/PrefixContext';

// Components, Colors, Events, Flags, ButtonStyle, SeparatorSpacingSize
export * from './components';

// Types
export type {
    ClientOptions,
    GetUserOptions,
    GetGuildOptions,
    GetChannelOptions,
    GetMemberOptions,
    GetRoleOptions,
    GetMessageOptions,
    GetEmojiOptions,
    GetInviteOptions,
    GetWebhookOptions,
    EventOptions,
    Method,
    PrefixSettings,
    GuildSettings,
    HandlersSettings,
    GuardFn,
} from './types';
