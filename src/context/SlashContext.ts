import { ChatInputCommandInteraction } from 'discord.js';
import { User } from '../structures/User';
import { Guild } from '../structures/Guild';
import { Channel } from '../structures/Channel';
import { Member } from '../structures/Member';

export class SlashContext {
    public interaction: ChatInputCommandInteraction;
    public user: User;
    public guild: Guild | null;
    public channel: Channel | null;
    public member: Member | null;
    public options: SlashOptionsHelper;

    constructor(interaction: ChatInputCommandInteraction) {
        this.interaction = interaction;
        this.user = new User(interaction.user);
        this.guild = interaction.guild ? new Guild(interaction.guild) : null;
        this.channel = interaction.channel ? new Channel(interaction.channel as any) : null;
        this.member = interaction.member ? new Member(interaction.member as any) : null;
        this.options = new SlashOptionsHelper(interaction);
    }

    async reply(content: string | object, options?: { ephemeral?: boolean }) {
        if (typeof content === 'string' && options?.ephemeral) {
            return this.interaction.reply({ content, ephemeral: true });
        }
        return this.interaction.reply(content as any);
    }

    async defer(ephemeral?: boolean) { return this.interaction.deferReply({ ephemeral }); }
    async editReply(content: string | object) { return this.interaction.editReply(content as any); }
    async followUp(content: string | object) { return this.interaction.followUp(content as any); }
    async deleteReply() { return this.interaction.deleteReply(); }

    get subcommand() {
        try { return this.interaction.options.getSubcommand(); }
        catch { return null; }
    }

    get subcommandGroup() {
        try { return this.interaction.options.getSubcommandGroup(); }
        catch { return null; }
    }
}

class SlashOptionsHelper {
    private _interaction: ChatInputCommandInteraction;

    constructor(interaction: ChatInputCommandInteraction) {
        this._interaction = interaction;
    }

    get(name: string) { return this._interaction.options.get(name)?.value ?? null; }
    getString(name: string) { return this._interaction.options.getString(name); }
    getInteger(name: string) { return this._interaction.options.getInteger(name); }
    getBoolean(name: string) { return this._interaction.options.getBoolean(name); }
    getUser(name: string) { return this._interaction.options.getUser(name); }
    getChannel(name: string) { return this._interaction.options.getChannel(name); }
    getRole(name: string) { return this._interaction.options.getRole(name); }
    getAttachment(name: string) { return this._interaction.options.getAttachment(name); }
    getNumber(name: string) { return this._interaction.options.getNumber(name); }
    getMentionable(name: string) { return this._interaction.options.getMentionable(name); }
}
