import {
    Client as DJSClient,
    ClientUser,
    ClientApplication,
    ChatInputCommandInteraction,
    Events,
} from 'discord.js';
import { ClientOptions } from '../types';
import { GetManager } from './GetManager';
import { EventManager } from './EventManager';
import { CommandManager } from '../managers/CommandManager';
import { SettingsManager } from '../managers/SettingsManager';

export class Client {
    private _client: DJSClient;
    public get: GetManager;
    public event: EventManager;
    public commands: CommandManager;
    public settings: SettingsManager;

    constructor(options: ClientOptions = {}) {
        this._client = new DJSClient({
            intents: options.intents ?? [],
            partials: options.partials ?? [],
        });

        this.get = new GetManager(this._client);
        this.event = new EventManager(this._client);
        this.commands = new CommandManager(this._client);
        this.settings = new SettingsManager(this._client, this.commands);

        this._client.on(Events.InteractionCreate, async (interaction) => {
            if (!interaction.isChatInputCommand()) return;
            await this.commands.handleInteraction(interaction as ChatInputCommandInteraction);
        });

        this._client.on(Events.MessageCreate, async (message) => {
            await this.commands.handleMessage(message);
        });
    }

    get user(): ClientUser {
        if (!this._client.user) throw new Error('Client is not logged in yet. Use await client.connect() before accessing client.user');
        return this._client.user;
    }

    get application(): ClientApplication {
        if (!this._client.application) throw new Error('Client is not logged in yet. Use await client.connect() before accessing client.application');
        return this._client.application;
    }

    connect(token: string): Promise<void> {
        this.commands.setToken(token);
        return this._client.login(token).then(() => void 0);
    }
}
