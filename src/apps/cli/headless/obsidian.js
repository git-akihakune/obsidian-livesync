// The little of the "obsidian" module that Hidden File Sync loads outside the app.
exports.debounce = (fn) => fn;
// The only dialogue reached headlessly merges a conflicted JSON file. Nobody can answer: skip it, unmerged.
exports.Modal = class Modal {
    open() {
        void this.callback?.();
    }
};
