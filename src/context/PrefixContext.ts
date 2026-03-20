import { Message, TextChannel } from 'discord.js';
import { User } from '../structures/User';
import { Guild } from '../structures/Guild';
import { Channel } from '../structures/Channel';
import { Member } from '../structures/Member';

export class PrefixContext {
    public message: Message;
    public args: string[];
    public author: User;
    public guild: Guild | null;
    public channel: Channel;
    public member: Member | null;

    constructor(message: Message, args: string[]) {
        this.message = message;
        this.args = args;
        this.author = new User(message.author);
        this.guild = message.guild ? new Guild(message.guild) : null;
        this.channel = new Channel(message.channel as any);
        this.member = message.member ? new Member(message.member) : null;
    }

    async reply(content: string | object) { return this.message.reply(content as any); }
    async send(content: string | object) { return (this.message.channel as TextChannel).send(content as any); }
    async delete() { return this.message.delete(); }
    async react(emoji: string) { return this.message.react(emoji); }
    async pin() { return this.message.pin(); }
    async unpin() { return this.message.unpin(); }
    async typing() { return (this.message.channel as TextChannel).sendTyping(); }
}
