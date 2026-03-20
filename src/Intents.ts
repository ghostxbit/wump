import { GatewayIntentBits } from 'discord.js';

export class Intents {
    static readonly Guilds = GatewayIntentBits.Guilds;
    static readonly GuildMembers = GatewayIntentBits.GuildMembers;
    static readonly GuildBans = GatewayIntentBits.GuildBans;
    static readonly GuildEmojisAndStickers = GatewayIntentBits.GuildEmojisAndStickers;
    static readonly GuildIntegrations = GatewayIntentBits.GuildIntegrations;
    static readonly GuildWebhooks = GatewayIntentBits.GuildWebhooks;
    static readonly GuildInvites = GatewayIntentBits.GuildInvites;
    static readonly GuildVoiceStates = GatewayIntentBits.GuildVoiceStates;
    static readonly GuildPresences = GatewayIntentBits.GuildPresences;
    static readonly GuildMessages = GatewayIntentBits.GuildMessages;
    static readonly GuildMessageReactions = GatewayIntentBits.GuildMessageReactions;
    static readonly GuildMessageTyping = GatewayIntentBits.GuildMessageTyping;
    static readonly DirectMessages = GatewayIntentBits.DirectMessages;
    static readonly DirectMessageReactions = GatewayIntentBits.DirectMessageReactions;
    static readonly DirectMessageTyping = GatewayIntentBits.DirectMessageTyping;
    static readonly MessageContent = GatewayIntentBits.MessageContent;
    static readonly GuildScheduledEvents = GatewayIntentBits.GuildScheduledEvents;
    static readonly AutoModerationConfiguration = GatewayIntentBits.AutoModerationConfiguration;
    static readonly AutoModerationExecution = GatewayIntentBits.AutoModerationExecution;
}
