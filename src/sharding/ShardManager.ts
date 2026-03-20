import { ShardingManager as DJSShardingManager } from 'discord.js';

export interface ShardManagerOptions {
    token: string;
    file: string;
    totalShards?: number | 'auto';
    shardList?: number[] | 'auto';
    mode?: 'process' | 'worker';
    respawn?: boolean;
    silent?: boolean;
}

export class ShardManager {
    private _manager: DJSShardingManager;

    constructor({ file, token, totalShards = 'auto', shardList = 'auto', mode = 'process', respawn = true, silent = false }: ShardManagerOptions) {
        this._manager = new DJSShardingManager(file, {
            token,
            totalShards,
            shardList,
            mode,
            respawn,
            silent,
        });
    }

    onShardCreate(run: (shard: any) => void): void {
        this._manager.on('shardCreate', run);
    }

    async spawn(options: { amount?: number | 'auto'; delay?: number; timeout?: number } = {}) {
        return this._manager.spawn({
            amount: options.amount ?? 'auto',
            delay: options.delay ?? 5500,
            timeout: options.timeout ?? 30000,
        });
    }

    async broadcast(message: any) {
        return this._manager.broadcastEval(message);
    }

    get shards() { return this._manager.shards; }
    get totalShards() { return this._manager.totalShards; }
}
