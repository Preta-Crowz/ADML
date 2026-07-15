export class Loader {
    static loadable = [];
    static canLoad (target) {
        return this.loadable.some(clazz => target instanceof clazz || target.prototype instanceof clazz);
    }
    static load (target) {
        throw NotImplementedError("load() must be implemented by subclasses");
    }
}

export var Loaders = [];

export function registerLoader(target) {
    if (!target.prototype instanceof Loader) {
        throw TypeError("Loader must be a subclass of Loader");
    }
    Loaders.push(target);
}