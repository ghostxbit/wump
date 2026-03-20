import { Presence as DJSPresence } from 'discord.js';

export class Presence {
    private _presence: DJSPresence;

    constructor(presence: DJSPresence) {
        this._presence = presence;
    }

    get userId() { return this._presence.userId; }
    get guild() { return this._presence.guild; }
    get member() { return this._presence.member; }
    get status() { return this._presence.status; }
    get activities() { return this._presence.activities; }
    get clientStatus() { return this._presence.clientStatus; }
}
