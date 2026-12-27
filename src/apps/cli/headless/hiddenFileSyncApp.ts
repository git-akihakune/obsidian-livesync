import { fsPromises as fs, path } from "@vrtmrz/livesync-commonlib/node";

/** The only two Obsidian `app` calls Hidden File Sync makes: the Vault root and a folder listing. */
export function hiddenFileSyncApp(vaultPath: string) {
    const list = async (dir: string) => {
        const entries = await fs.readdir(path.join(vaultPath, dir), { withFileTypes: true });
        const inDir = (name: string) => (dir ? `${dir}/${name}` : name);
        return {
            files: entries.filter((entry) => entry.isFile()).map((entry) => inDir(entry.name)),
            folders: entries.filter((entry) => entry.isDirectory()).map((entry) => inDir(entry.name)),
        };
    };
    return { vault: { getRoot: () => ({ path: "" }), adapter: { list } } };
}
