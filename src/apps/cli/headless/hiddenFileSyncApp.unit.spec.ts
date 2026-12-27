import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fs, os, path } from "@vrtmrz/livesync-commonlib/node";
import { hiddenFileSyncApp } from "./hiddenFileSyncApp";

describe("hiddenFileSyncApp", () => {
    let vault: string;

    beforeEach(() => {
        vault = fs.mkdtempSync(path.join(os.tmpdir(), "livesync-hidden-"));
        for (const file of [".claude/settings.json", ".livesync/settings.json", "note.md"]) {
            fs.mkdirSync(path.dirname(path.join(vault, file)), { recursive: true });
            fs.writeFileSync(path.join(vault, file), "x");
        }
    });
    afterEach(() => fs.rmSync(vault, { recursive: true, force: true }));

    it("lists Vault-relative paths and never the client's own .livesync folder", async () => {
        const { adapter, getRoot } = hiddenFileSyncApp(vault).vault;
        expect(await adapter.list(getRoot().path)).toEqual({ files: ["note.md"], folders: [".claude"] });
        expect(await adapter.list(".claude")).toEqual({ files: [".claude/settings.json"], folders: [] });
    });
});
