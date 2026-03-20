import { Client as DJSClient, ClientEvents } from 'discord.js';
import { EventOptions } from '../types';

export class EventManager {
    private _client: DJSClient;

    constructor(client: DJSClient) {
        this._client = client;
    }

    private _register<K extends keyof ClientEvents>(
        event: K,
        options: EventOptions<(...args: ClientEvents[K]) => any>
    ): void {
        const method = options.once ? 'once' : 'on';
        this._client[method](event, options.run as (...args: any[]) => void);
    }

    // ─── Ready ───────────────────────────────────────────
    clientReady(o: EventOptions<(...args: ClientEvents['ready']) => any>) { this._register('ready', o); }
    ClientReady = this.clientReady.bind(this);

    // ─── Messages ────────────────────────────────────────
    messageCreate(o: EventOptions<(...args: ClientEvents['messageCreate']) => any>) { this._register('messageCreate', o); }
    MessageCreate = this.messageCreate.bind(this);

    messageUpdate(o: EventOptions<(...args: ClientEvents['messageUpdate']) => any>) { this._register('messageUpdate', o); }
    MessageUpdate = this.messageUpdate.bind(this);

    messageDelete(o: EventOptions<(...args: ClientEvents['messageDelete']) => any>) { this._register('messageDelete', o); }
    MessageDelete = this.messageDelete.bind(this);

    messageDeleteBulk(o: EventOptions<(...args: ClientEvents['messageDeleteBulk']) => any>) { this._register('messageDeleteBulk', o); }
    MessageDeleteBulk = this.messageDeleteBulk.bind(this);

    messageReactionAdd(o: EventOptions<(...args: ClientEvents['messageReactionAdd']) => any>) { this._register('messageReactionAdd', o); }
    MessageReactionAdd = this.messageReactionAdd.bind(this);

    messageReactionRemove(o: EventOptions<(...args: ClientEvents['messageReactionRemove']) => any>) { this._register('messageReactionRemove', o); }
    MessageReactionRemove = this.messageReactionRemove.bind(this);

    messageReactionRemoveAll(o: EventOptions<(...args: ClientEvents['messageReactionRemoveAll']) => any>) { this._register('messageReactionRemoveAll', o); }
    MessageReactionRemoveAll = this.messageReactionRemoveAll.bind(this);

    // ─── Interactions ─────────────────────────────────────
    interactionCreate(o: EventOptions<(...args: ClientEvents['interactionCreate']) => any>) { this._register('interactionCreate', o); }
    InteractionCreate = this.interactionCreate.bind(this);

    // ─── Guild ────────────────────────────────────────────
    guildCreate(o: EventOptions<(...args: ClientEvents['guildCreate']) => any>) { this._register('guildCreate', o); }
    GuildCreate = this.guildCreate.bind(this);

    guildDelete(o: EventOptions<(...args: ClientEvents['guildDelete']) => any>) { this._register('guildDelete', o); }
    GuildDelete = this.guildDelete.bind(this);

    guildUpdate(o: EventOptions<(...args: ClientEvents['guildUpdate']) => any>) { this._register('guildUpdate', o); }
    GuildUpdate = this.guildUpdate.bind(this);

    guildUnavailable(o: EventOptions<(...args: ClientEvents['guildUnavailable']) => any>) { this._register('guildUnavailable', o); }
    GuildUnavailable = this.guildUnavailable.bind(this);

    guildIntegrationsUpdate(o: EventOptions<(...args: ClientEvents['guildIntegrationsUpdate']) => any>) { this._register('guildIntegrationsUpdate', o); }
    GuildIntegrationsUpdate = this.guildIntegrationsUpdate.bind(this);

    // ─── Members ──────────────────────────────────────────
    guildMemberAdd(o: EventOptions<(...args: ClientEvents['guildMemberAdd']) => any>) { this._register('guildMemberAdd', o); }
    GuildMemberAdd = this.guildMemberAdd.bind(this);

    guildMemberRemove(o: EventOptions<(...args: ClientEvents['guildMemberRemove']) => any>) { this._register('guildMemberRemove', o); }
    GuildMemberRemove = this.guildMemberRemove.bind(this);

    guildMemberUpdate(o: EventOptions<(...args: ClientEvents['guildMemberUpdate']) => any>) { this._register('guildMemberUpdate', o); }
    GuildMemberUpdate = this.guildMemberUpdate.bind(this);

    guildMembersChunk(o: EventOptions<(...args: ClientEvents['guildMembersChunk']) => any>) { this._register('guildMembersChunk', o); }
    GuildMembersChunk = this.guildMembersChunk.bind(this);

    // ─── Roles ────────────────────────────────────────────
    roleCreate(o: EventOptions<(...args: ClientEvents['roleCreate']) => any>) { this._register('roleCreate', o); }
    RoleCreate = this.roleCreate.bind(this);

    roleDelete(o: EventOptions<(...args: ClientEvents['roleDelete']) => any>) { this._register('roleDelete', o); }
    RoleDelete = this.roleDelete.bind(this);

    roleUpdate(o: EventOptions<(...args: ClientEvents['roleUpdate']) => any>) { this._register('roleUpdate', o); }
    RoleUpdate = this.roleUpdate.bind(this);

    // ─── Channels ─────────────────────────────────────────
    channelCreate(o: EventOptions<(...args: ClientEvents['channelCreate']) => any>) { this._register('channelCreate', o); }
    ChannelCreate = this.channelCreate.bind(this);

    channelDelete(o: EventOptions<(...args: ClientEvents['channelDelete']) => any>) { this._register('channelDelete', o); }
    ChannelDelete = this.channelDelete.bind(this);

    channelUpdate(o: EventOptions<(...args: ClientEvents['channelUpdate']) => any>) { this._register('channelUpdate', o); }
    ChannelUpdate = this.channelUpdate.bind(this);

    channelPinsUpdate(o: EventOptions<(...args: ClientEvents['channelPinsUpdate']) => any>) { this._register('channelPinsUpdate', o); }
    ChannelPinsUpdate = this.channelPinsUpdate.bind(this);

    // ─── Voice ────────────────────────────────────────────
    voiceStateUpdate(o: EventOptions<(...args: ClientEvents['voiceStateUpdate']) => any>) { this._register('voiceStateUpdate', o); }
    VoiceStateUpdate = this.voiceStateUpdate.bind(this);

    // ─── Presence / Typing ────────────────────────────────
    presenceUpdate(o: EventOptions<(...args: ClientEvents['presenceUpdate']) => any>) { this._register('presenceUpdate', o); }
    PresenceUpdate = this.presenceUpdate.bind(this);

    typingStart(o: EventOptions<(...args: ClientEvents['typingStart']) => any>) { this._register('typingStart', o); }
    TypingStart = this.typingStart.bind(this);

    // ─── Bans ─────────────────────────────────────────────
    guildBanAdd(o: EventOptions<(...args: ClientEvents['guildBanAdd']) => any>) { this._register('guildBanAdd', o); }
    GuildBanAdd = this.guildBanAdd.bind(this);

    guildBanRemove(o: EventOptions<(...args: ClientEvents['guildBanRemove']) => any>) { this._register('guildBanRemove', o); }
    GuildBanRemove = this.guildBanRemove.bind(this);

    // ─── Emojis & Stickers ────────────────────────────────
    emojiCreate(o: EventOptions<(...args: ClientEvents['emojiCreate']) => any>) { this._register('emojiCreate', o); }
    EmojiCreate = this.emojiCreate.bind(this);

    emojiDelete(o: EventOptions<(...args: ClientEvents['emojiDelete']) => any>) { this._register('emojiDelete', o); }
    EmojiDelete = this.emojiDelete.bind(this);

    emojiUpdate(o: EventOptions<(...args: ClientEvents['emojiUpdate']) => any>) { this._register('emojiUpdate', o); }
    EmojiUpdate = this.emojiUpdate.bind(this);

    stickerCreate(o: EventOptions<(...args: ClientEvents['stickerCreate']) => any>) { this._register('stickerCreate', o); }
    StickerCreate = this.stickerCreate.bind(this);

    stickerDelete(o: EventOptions<(...args: ClientEvents['stickerDelete']) => any>) { this._register('stickerDelete', o); }
    StickerDelete = this.stickerDelete.bind(this);

    stickerUpdate(o: EventOptions<(...args: ClientEvents['stickerUpdate']) => any>) { this._register('stickerUpdate', o); }
    StickerUpdate = this.stickerUpdate.bind(this);

    // ─── Invites ──────────────────────────────────────────
    inviteCreate(o: EventOptions<(...args: ClientEvents['inviteCreate']) => any>) { this._register('inviteCreate', o); }
    InviteCreate = this.inviteCreate.bind(this);

    inviteDelete(o: EventOptions<(...args: ClientEvents['inviteDelete']) => any>) { this._register('inviteDelete', o); }
    InviteDelete = this.inviteDelete.bind(this);

    // ─── Webhooks ─────────────────────────────────────────
    webhooksUpdate(o: EventOptions<(...args: ClientEvents['webhooksUpdate']) => any>) { this._register('webhooksUpdate', o); }
    WebhooksUpdate = this.webhooksUpdate.bind(this);

    // ─── Threads ──────────────────────────────────────────
    threadCreate(o: EventOptions<(...args: ClientEvents['threadCreate']) => any>) { this._register('threadCreate', o); }
    ThreadCreate = this.threadCreate.bind(this);

    threadDelete(o: EventOptions<(...args: ClientEvents['threadDelete']) => any>) { this._register('threadDelete', o); }
    ThreadDelete = this.threadDelete.bind(this);

    threadUpdate(o: EventOptions<(...args: ClientEvents['threadUpdate']) => any>) { this._register('threadUpdate', o); }
    ThreadUpdate = this.threadUpdate.bind(this);

    threadListSync(o: EventOptions<(...args: ClientEvents['threadListSync']) => any>) { this._register('threadListSync', o); }
    ThreadListSync = this.threadListSync.bind(this);

    threadMemberUpdate(o: EventOptions<(...args: ClientEvents['threadMemberUpdate']) => any>) { this._register('threadMemberUpdate', o); }
    ThreadMemberUpdate = this.threadMemberUpdate.bind(this);

    threadMembersUpdate(o: EventOptions<(...args: ClientEvents['threadMembersUpdate']) => any>) { this._register('threadMembersUpdate', o); }
    ThreadMembersUpdate = this.threadMembersUpdate.bind(this);

    // ─── Scheduled Events ─────────────────────────────────
    guildScheduledEventCreate(o: EventOptions<(...args: ClientEvents['guildScheduledEventCreate']) => any>) { this._register('guildScheduledEventCreate', o); }
    GuildScheduledEventCreate = this.guildScheduledEventCreate.bind(this);

    guildScheduledEventDelete(o: EventOptions<(...args: ClientEvents['guildScheduledEventDelete']) => any>) { this._register('guildScheduledEventDelete', o); }
    GuildScheduledEventDelete = this.guildScheduledEventDelete.bind(this);

    guildScheduledEventUpdate(o: EventOptions<(...args: ClientEvents['guildScheduledEventUpdate']) => any>) { this._register('guildScheduledEventUpdate', o); }
    GuildScheduledEventUpdate = this.guildScheduledEventUpdate.bind(this);

    guildScheduledEventUserAdd(o: EventOptions<(...args: ClientEvents['guildScheduledEventUserAdd']) => any>) { this._register('guildScheduledEventUserAdd', o); }
    GuildScheduledEventUserAdd = this.guildScheduledEventUserAdd.bind(this);

    guildScheduledEventUserRemove(o: EventOptions<(...args: ClientEvents['guildScheduledEventUserRemove']) => any>) { this._register('guildScheduledEventUserRemove', o); }
    GuildScheduledEventUserRemove = this.guildScheduledEventUserRemove.bind(this);

    // ─── Auto Moderation ──────────────────────────────────
    autoModerationRuleCreate(o: EventOptions<(...args: ClientEvents['autoModerationRuleCreate']) => any>) { this._register('autoModerationRuleCreate', o); }
    AutoModerationRuleCreate = this.autoModerationRuleCreate.bind(this);

    autoModerationRuleDelete(o: EventOptions<(...args: ClientEvents['autoModerationRuleDelete']) => any>) { this._register('autoModerationRuleDelete', o); }
    AutoModerationRuleDelete = this.autoModerationRuleDelete.bind(this);

    autoModerationRuleUpdate(o: EventOptions<(...args: ClientEvents['autoModerationRuleUpdate']) => any>) { this._register('autoModerationRuleUpdate', o); }
    AutoModerationRuleUpdate = this.autoModerationRuleUpdate.bind(this);

    autoModerationActionExecution(o: EventOptions<(...args: ClientEvents['autoModerationActionExecution']) => any>) { this._register('autoModerationActionExecution', o); }
    AutoModerationActionExecution = this.autoModerationActionExecution.bind(this);

    // ─── Client ───────────────────────────────────────────
    warn(o: EventOptions<(...args: ClientEvents['warn']) => any>) { this._register('warn', o); }
    Warn = this.warn.bind(this);

    error(o: EventOptions<(...args: ClientEvents['error']) => any>) { this._register('error', o); }
    Error = this.error.bind(this);

    debug(o: EventOptions<(...args: ClientEvents['debug']) => any>) { this._register('debug', o); }
    Debug = this.debug.bind(this);

    invalidated(o: EventOptions<(...args: ClientEvents['invalidated']) => any>) { this._register('invalidated', o); }
    Invalidated = this.invalidated.bind(this);

    shardReady(o: EventOptions<(...args: ClientEvents['shardReady']) => any>) { this._register('shardReady', o); }
    ShardReady = this.shardReady.bind(this);

    shardDisconnect(o: EventOptions<(...args: ClientEvents['shardDisconnect']) => any>) { this._register('shardDisconnect', o); }
    ShardDisconnect = this.shardDisconnect.bind(this);

    shardError(o: EventOptions<(...args: ClientEvents['shardError']) => any>) { this._register('shardError', o); }
    ShardError = this.shardError.bind(this);

    shardReconnecting(o: EventOptions<(...args: ClientEvents['shardReconnecting']) => any>) { this._register('shardReconnecting', o); }
    ShardReconnecting = this.shardReconnecting.bind(this);

    shardResume(o: EventOptions<(...args: ClientEvents['shardResume']) => any>) { this._register('shardResume', o); }
    ShardResume = this.shardResume.bind(this);
}
