import { RpcHelper } from "@mercuryworkshop/rpc";
import { type ProxyTransport } from "@mercuryworkshop/proxy-transports";
import { rhodiumPXFetchHandler, type CookieSyncOptions, type FetchHooks, type rhodiumPXConfig, type rhodiumPXContext, Plugin } from "@mercuryworkshop/rhodiumPX";
import type { FrameInitHooks, SerializedCookieSyncEntry, Controllerbound, SWbound, FrameErrorHooks } from "./types";
export { VERSION } from "./version";
export { assertRuntimerhodiumPXVersion } from "./version";
export type Config = {
    prefix: string;
    rhodiumPXPath: string;
    injectPath: string;
    wasmPath: string;
    virtualWasmPath: string;
    codec: Record<"encode" | "decode", (input: string) => string>;
};
export declare const config: Config;
export declare class ManagedPlugin extends Plugin {
    frame: Frame;
    dependencies: string[];
    constructor(name: string, dependencies: string[]);
    install(frame: Frame): void;
}
type ControllerInit = {
    serviceworker: ServiceWorker;
    transport: ProxyTransport;
    config?: Partial<Config>;
    rhodiumPXConfig?: Partial<rhodiumPXConfig>;
};
type FrameOptions = {
    plugins: ManagedPlugin[];
};
export declare class Controller {
    init: ControllerInit;
    id: string;
    config: Config;
    rhodiumPXConfig: rhodiumPXConfig;
    prefix: string;
    cookieJar: any;
    frames: Frame[];
    serviceWorkerController: ServiceWorker;
    guardServiceWorkerRevive: boolean;
    private ready;
    private readyResolve;
    isReady: boolean;
    rpc: RpcHelper<Controllerbound, SWbound>;
    private port;
    transport: ProxyTransport;
    private cookieUpdatedAt;
    private cookieSyncPromise;
    private cookieSyncDirty;
    private cookieSyncChannel;
    private wasmAlreadyFetched;
    private wasmPayload;
    private onTabChannelMessage;
    private onCookieSyncMessage;
    private loadrhodiumPXWasm;
    private methods;
    constructor(init: ControllerInit);
    private setupMessagePort;
    private applyCookieSyncEntries;
    propagateCookieSync(cookies: SerializedCookieSyncEntry[], options?: CookieSyncOptions): Promise<void>;
    private loadSavedCookies;
    persistCookies(): Promise<void>;
    setRhTransport(transport: ProxyTransport): void;
    createFrame(element?: HTMLIFrameElement, options?: FrameOptions): Frame;
    wait(): Promise<void>;
}
export declare class Frame {
    controller: Controller;
    element: HTMLIFrameElement;
    options: FrameOptions;
    id: string;
    prefix: string;
    fetchHandler: rhodiumPXFetchHandler;
    hooks: {
        fetch: FetchHooks;
        init: FrameInitHooks;
        error: FrameErrorHooks;
    };
    get context(): rhodiumPXContext;
    plugins: ManagedPlugin[];
    constructor(controller: Controller, element: HTMLIFrameElement, options?: FrameOptions);
    getPlugin<T extends ManagedPlugin>(name: string): T;
    back(): void;
    forward(): void;
    reload(): void;
    go(url: string): void;
}
