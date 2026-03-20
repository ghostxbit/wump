import {
    joinVoiceChannel as DJSJoinVoiceChannel,
    createAudioPlayer as DJSCreateAudioPlayer,
    createAudioResource as DJSCreateAudioResource,
    AudioPlayerStatus,
    VoiceConnectionStatus,
    entersState,
    NoSubscriberBehavior,
} from '@discordjs/voice';

export interface JoinOptions {
    channelId: string;
    guildId: string;
    adapterCreator: any;
    selfDeaf?: boolean;
    selfMute?: boolean;
}

export interface PlayOptions {
    input: string | any;
    volume?: number;
    onStart?: () => void;
    onFinish?: () => void;
    onError?: (error: Error) => void;
    onIdle?: () => void;
}

export class VoiceManager {
    static join({ channelId, guildId, adapterCreator, selfDeaf = true, selfMute = false }: JoinOptions) {
        const connection = DJSJoinVoiceChannel({
            channelId,
            guildId,
            adapterCreator,
            selfDeaf,
            selfMute,
        });
        return new VoiceConnection(connection);
    }
}

export class VoiceConnection {
    private _connection: any;
    private _player: any;

    constructor(connection: any) {
        this._connection = connection;
        this._player = DJSCreateAudioPlayer({
            behaviors: { noSubscriber: NoSubscriberBehavior.Pause }
        });
        this._connection.subscribe(this._player);
    }

    async play({ input, volume, onStart, onFinish, onError, onIdle }: PlayOptions) {
        const resource = DJSCreateAudioResource(input, {
            inlineVolume: volume !== undefined,
        });

        if (volume !== undefined && resource.volume) {
            resource.volume.setVolume(volume);
        }

        this._player.play(resource);

        if (onStart) this._player.once(AudioPlayerStatus.Playing, onStart);
        if (onFinish) this._player.once(AudioPlayerStatus.Idle, onFinish);
        if (onIdle) this._player.on(AudioPlayerStatus.Idle, onIdle);
        if (onError) this._player.on('error', onError);
    }

    pause() { this._player.pause(); }
    resume() { this._player.unpause(); }
    stop() { this._player.stop(); }
    disconnect() { this._connection.destroy(); }

    async waitUntilReady(timeout = 30000) {
        await entersState(this._connection, VoiceConnectionStatus.Ready, timeout);
    }

    get status() { return this._connection.state.status; }
    get playerStatus() { return this._player.state.status; }
}
