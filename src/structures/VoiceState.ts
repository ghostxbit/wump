import { VoiceState as DJSVoiceState } from 'discord.js';

export class VoiceState {
    private _voiceState: DJSVoiceState;

    constructor(voiceState: DJSVoiceState) {
        this._voiceState = voiceState;
    }

    get id() { return this._voiceState.id; }
    get guild() { return this._voiceState.guild; }
    get member() { return this._voiceState.member; }
    get channel() { return this._voiceState.channel; }
    get channelId() { return this._voiceState.channelId; }
    get deaf() { return this._voiceState.deaf; }
    get mute() { return this._voiceState.mute; }
    get selfDeaf() { return this._voiceState.selfDeaf; }
    get selfMute() { return this._voiceState.selfMute; }
    get selfVideo() { return this._voiceState.selfVideo; }
    get streaming() { return this._voiceState.streaming; }
    get serverDeaf() { return this._voiceState.serverDeaf; }
    get serverMute() { return this._voiceState.serverMute; }
    get suppress() { return this._voiceState.suppress; }
    get sessionId() { return this._voiceState.sessionId; }
    get requestToSpeakTimestamp() { return this._voiceState.requestToSpeakTimestamp; }

    async setDeaf(deaf: boolean, reason?: string) { return this._voiceState.setDeaf(deaf, reason); }
    async setMute(mute: boolean, reason?: string) { return this._voiceState.setMute(mute, reason); }
    async disconnect(reason?: string) { return this._voiceState.disconnect(reason); }
    async setChannel(channel: Parameters<DJSVoiceState['setChannel']>[0]) { return this._voiceState.setChannel(channel); }
}
