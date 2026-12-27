import { HiddenFileSync } from "@/features/HiddenFileSync/CmdHiddenFileSync";
import type { LiveSyncCore } from "@/main.ts";
import { isHiddenSyncPath, type CLIPathFilterOptions } from "@/apps/cli/cliPathFilter";

/**
 * Hidden File Sync as the headless client runs it. The module decides every scan, read and write through this one
 * pattern check, so the client's own settings and database stay out of reach of other devices.
 */
export class HeadlessHiddenFileSync extends HiddenFileSync {
    private readonly pathFilterOptions: CLIPathFilterOptions;

    constructor(core: LiveSyncCore, pathFilterOptions: CLIPathFilterOptions) {
        super(core);
        this.pathFilterOptions = pathFilterOptions;
    }

    override isTargetFileInPatterns(path: string): boolean {
        return isHiddenSyncPath(path, this.pathFilterOptions) && super.isTargetFileInPatterns(path);
    }
}
