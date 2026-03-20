import { Role as DJSRole } from 'discord.js';

export class Role {
    private _role: DJSRole;

    constructor(role: DJSRole) {
        this._role = role;
    }

    get id() { return this._role.id; }
    get name() { return this._role.name; }
    get color() { return this._role.color; }
    get hexColor() { return this._role.hexColor; }
    get hoist() { return this._role.hoist; }
    get icon() { return this._role.iconURL(); }
    get managed() { return this._role.managed; }
    get mentionable() { return this._role.mentionable; }
    get permissions() { return this._role.permissions; }
    get position() { return this._role.position; }
    get rawPosition() { return this._role.rawPosition; }
    get guild() { return this._role.guild; }
    get members() { return this._role.members; }
    get tags() { return this._role.tags; }
    get createdAt() { return this._role.createdAt; }
    get createdTimestamp() { return this._role.createdTimestamp; }
    get editable() { return this._role.editable; }
    get unicodeEmoji() { return this._role.unicodeEmoji; }

    async delete(reason?: string) { return this._role.delete(reason); }
    async setName(name: string) { return this._role.setName(name); }
    async setColor(color: Parameters<DJSRole['setColor']>[0]) { return this._role.setColor(color); }
    async setHoist(hoist: boolean) { return this._role.setHoist(hoist); }
    async setMentionable(mentionable: boolean) { return this._role.setMentionable(mentionable); }
    async setPermissions(permissions: Parameters<DJSRole['setPermissions']>[0]) { return this._role.setPermissions(permissions); }
    async setPosition(position: number) { return this._role.setPosition(position); }
    toString() { return this._role.toString(); }
}
