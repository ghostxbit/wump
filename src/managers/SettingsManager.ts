import path from 'path';
import fs from 'fs';
import { Client as DJSClient } from 'discord.js';
import { CommandManager } from './CommandManager';
import { PrefixSettings, GuildSettings, HandlersSettings } from '../types';

export class SettingsManager {
    private _client: DJSClient;
    private _commandManager: CommandManager;

    constructor(client: DJSClient, commandManager: CommandManager) {
        this._client = client;
        this._commandManager = commandManager;
    }

    prefix({ prefix, caseInsensitive = false, mention = false }: PrefixSettings): void {
        this._commandManager.setPrefix(prefix, caseInsensitive, mention);
    }

    guild({ enabled, guildId }: GuildSettings): void {
        if (!enabled) return;
        this._commandManager.setGuild(guildId);
    }

    async handlers({ commands = [], events = [] }: HandlersSettings): Promise<void> {
        for (const dir of commands) {
            await this._loadCommands(path.resolve(dir));
        }
        for (const dir of events) {
            await this._loadEvents(path.resolve(dir));
        }
    }

    private async _loadCommands(dir: string): Promise<void> {
        if (!fs.existsSync(dir)) return;
        const files = this._getFiles(dir);

        for (const file of files) {
            try {
                const mod = await import(file);
                const cmd = mod.default;
                if (!cmd) continue;

                if ('description' in cmd && 'name' in cmd) {
                    await this._commandManager.slash(cmd);
                } else if ('name' in cmd && 'execute' in cmd) {
                    this._commandManager.prefix(cmd);
                }
            } catch (err) {
                console.error(`Failed to load command: ${file}`, err);
            }
        }
    }

    private async _loadEvents(dir: string): Promise<void> {
        if (!fs.existsSync(dir)) return;
        const files = this._getFiles(dir);

        for (const file of files) {
            try {
                const mod = await import(file);
                const event = mod.default;
                if (!event?.name || !event?.execute) continue;

                if (event.once) {
                    this._client.once(event.name, event.execute);
                } else {
                    this._client.on(event.name, event.execute);
                }
            } catch (err) {
                console.error(`Failed to load event: ${file}`, err);
            }
        }
    }

    private _getFiles(dir: string): string[] {
        const results: string[] = [];
        const entries = fs.readdirSync(dir, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                results.push(...this._getFiles(fullPath));
            } else if (entry.isFile() && /\.(ts|js)$/.test(entry.name)) {
                results.push(fullPath);
            }
        }

        return results;
    }
}
