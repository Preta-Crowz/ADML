import { Loaders } from "./loader";
import { ModLoader } from "./loader/mod";
import * as _LOADER_INIT_ from "./loader/init";
import * as Vanilla from "./vanilla";

window.LoadedMods = [];
window.Mods = {};

export function load(mod) {
    ModLoader.load(mod.default);
    for (let content of Object.getOwnPropertyNames(mod.content)) {
        if (content === "__esModule") continue;
        let isLoaded = false;
        loadLoop: for (let loader of Loaders) {
            if (loader.canLoad(mod.content[content])) {
                loader.load(mod.content[content]);
                isLoaded = true;
                break loadLoop;
            }
        }
        if (!isLoaded) {
            console.error(mod.content[content]);
            throw TypeError(`No loader found for ${content}, type with ${typeof mod.content[content]}`);
        }
    }
}

function sortMods(a, b) {
    if (a.default.requirements.length === 0) return -1;
    if (b.default.requirements.length === 0) return 1;
    if (a.default.requirements.includes(b.default.name)) return 1;
    if (b.default.requirements.includes(a.default.name)) return -1;
    return a.default.name.localeCompare(b.default.name) || -1; // no 0!!
}

export function adml_temporary_load_vanilla_mods() {
    let vanillaMods = [];
    for (let mod of Object.getOwnPropertyNames(Vanilla)) {
        if (mod === "__esModule") continue;
        vanillaMods.push(Vanilla[mod]);
    }
    vanillaMods.sort(sortMods);
    vanillaMods.forEach(mod => load(mod));
    window.vanillaMods = vanillaMods;
}