import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Mood {
    name: string;
    emoji: string;
}
export interface Song {
    title: string;
    artist: string;
    youtubeUrl: string;
}
export interface backendInterface {
    getAllMoods(): Promise<Array<Mood>>;
    getSongsByMood(emoji: string): Promise<Array<Song>>;
}
