"use strict";

var obsidian = require("obsidian");

const DEFAULT_APPS = [
    { name: "Suche", url: "https://www.google.com", icon: "🔍", color: "#4285F4" },
    { name: "Kalender", url: "https://calendar.google.com", icon: "📅", color: "#34A853" },
    { name: "Mail", url: "https://mail.google.com", icon: "✉️", color: "#EA4335" },
    { name: "Notizen", url: "https://keep.google.com", icon: "💡", color: "#FBBC05" }
];

const APP_STORE_ITEMS = [
    { name: "Bitwarden", url: "https://vault.bitwarden.com", icon: "https://cdn.iconscout.com/icon/free/png-512/bitwarden-2752230-2285047.png", color: "#175DDC" },
    { name: "Super Productivity", url: "https://app.super-productivity.com/", icon: "https://play-lh.googleusercontent.com/ckQzrUqHuBBhK3pL8xNkJYVA1-SFyJofju6GZ6J1YIaYBPEdIxORctpAvJBHjLMrKIE", color: "#0B77D2" },
    { name: "QR-Generator", url: "https://qr1.at/", icon: "https://firmenbild.com/wp-content/uploads/qr1-300x300.png", color: "#101641" },
    { name: "Taschenrechner", url: "https://www.desmos.com/scientific", icon: "https://play-lh.googleusercontent.com/qOsTQjKRBsiEAANYQUnxm-vDuPlo8p3spDAzOgQ8xcDJqyqdVZxFVEhCWL5QpMRPXA=w600-h300-pc0xffffff-pd", color: "#106D1F" },
    { name: "Le Chat", url: "https://chat.mistral.ai/chat", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Mistral_AI_logo_%282025%E2%80%93%29.svg/1280px-Mistral_AI_logo_%282025%E2%80%93%29.svg.png", color: "#FFFFFF" },
    { name: "Gemini", url: "https://gemini.google.com/app", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Google_Gemini_icon_2025.svg/250px-Google_Gemini_icon_2025.svg.png", color: "#FFFFFF" },
    { name: "ChatGPT", url: "https://chatgpt.com/", icon: "https://static.vecteezy.com/system/resources/previews/021/059/825/non_2x/chatgpt-logo-chat-gpt-icon-on-green-background-free-vector.jpg", color: "#14B38B" },
    { name: "Perplexity", url: "https://www.perplexity.ai/", icon: "https://framerusercontent.com/images/gcMkPKyj2RX8EOEja8A1GWvCb7E.jpg?width=2000&height=2000", color: "#000000" },
    { name: "Mixboard", url: "https://labs.google.com/mixboard", icon: "https://play-lh.googleusercontent.com/zuMPsZBu1q4pZLjteoQQlnYk9nwRW8uOSd9hSJdrYrQpyffTaYIZwanvIkuWBNFYXC3vCkBPFYR2kzXYE50G-Q=w240-h480-rw", color: "#FFFFFF" },
    { name: "Classroomscreen", url: "https://classroomscreen.com/app/", icon: "https://cdn.asp.events/CLIENT_Ascentia_4E961A52_5056_B739_54289B84DF34E888/companyProfiles/70d75943-8b5c-11ef-b52106bd0f937899-logo.png", color: "#FFFFFF" },
    { name: "Ground News", url: "https://ground.news/", icon: "https://play-lh.googleusercontent.com/61Y1REKFBgC1C6YxQwZA56516gR1zCw-HIaNyP_WV_MnR6Fuofzd8-uWBHzKxZP7mwM", color: "#262626" },
    { name: "Maps", url: "https://osmand.net/map/", icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/Osmand_logo.svg", color: "#FF8D0A" },
    { name: "NotebookLM", url: "https://notebooklm.google.com/", icon: "https://static.vecteezy.com/system/resources/previews/072/969/377/non_2x/google-notebook-lm-logo-icon-high-resolution-free-vector.jpg", color: "#FFFFFF" },
    { name: "Reading Coach", url: "https://coach.microsoft.com/webapp", icon: "https://store-images.s-microsoft.com/image/apps.51743.13927439358983804.253b6542-3250-4b63-aead-81dcd5979ad8.d07033ce-ba8c-44e4-8bf9-a69c1289f66c", color: "#36CDEF" },
    { name: "Pastebin", url: "https://kpaste.infomaniak.com/", icon: "https://cdn-1.webcatalog.io/catalog/kpaste/kpaste-icon-filled-256.png?v=1714774910842", color: "#FCA000" },
    { name: "File Transfer", url: "https://www.swisstransfer.com/de", icon: "https://play-lh.googleusercontent.com/QSNrEcnn4znoOzVTN52seBAs86_zokHXu8e3gMTj6aCZHEayvi7yARuv_bcx5xEeVek", color: "#5AB176" },
    { name: "Paint", url: "https://paint.adminforge.de/?lang=de", icon: "https://static.vecteezy.com/system/resources/previews/060/587/646/large_2x/paint-icon-logo-symbol-free-png.png", color: "#53B2E7" },
    { name: "EtherPad", url: "https://pad.adminforge.de/", icon: "https://cdn-1.webcatalog.io/catalog/etherpad/etherpad-icon-filled-256.png?v=1714774285699", color: "#50B690" },
    { name: "EtherCalc", url: "https://calc.adminforge.de/", icon: "https://cdn-1.webcatalog.io/catalog/ethercalc/ethercalc-icon-filled-256.png?v=1714774284501", color: "#003161" },
    { name: "Browser", url: "https://www.ecosia.org/", icon: "https://discuss.haiku-os.org/uploads/default/original/2X/9/918332cb46d6d24aeb4269a8cf797088edf85e11.png", color: "#63B9B0" }
];

class LaunchpadModal extends obsidian.Modal {
    constructor(app, plugin) {
        super(app);
        this.plugin = plugin;
        this.isEditing = false;
        this.isStoreOpen = false;
    }

    onOpen() {
        this.render();
    }

    render() {
        const { contentEl } = this;
        contentEl.empty();
        this.applyStyles();

        const header = contentEl.createDiv({ cls: "launchpad-header" });
        header.createEl("h2", { text: this.isStoreOpen ? "App Store" : "Launchpad", cls: "launchpad-title" });

        const btnContainer = header.createDiv({ cls: "launchpad-header-btns" });

        if (!this.isStoreOpen) {
            const editBtn = btnContainer.createEl("button", { 
                cls: "launchpad-icon-btn " + (this.isEditing ? "is-active" : ""),
            });
            obsidian.setIcon(editBtn, this.isEditing ? "check" : "pencil");
            editBtn.onclick = () => {
                this.isEditing = !this.isEditing;
                this.render();
            };
        }

        const storeBtn = btnContainer.createEl("button", { 
            cls: "launchpad-icon-btn " + (this.isStoreOpen ? "is-active" : ""),
        });
        obsidian.setIcon(storeBtn, this.isStoreOpen ? "arrow-left" : "shopping-bag");
        storeBtn.onclick = () => {
            this.isStoreOpen = !this.isStoreOpen;
            this.isEditing = false;
            this.render();
        };

        if (this.isStoreOpen) {
            this.renderStore();
        } else {
            this.renderGrid();
        }
    }

    renderGrid() {
        const gridContainer = this.contentEl.createDiv({ 
            cls: "launchpad-grid" + (this.isEditing ? " is-wiggling" : "") 
        });

        this.plugin.settings.apps.forEach((app, index) => {
            const appBox = gridContainer.createDiv({ cls: "launchpad-item" });
            
            if (this.isEditing) {
                const deleteBtn = appBox.createDiv({ cls: "launchpad-delete-btn" });
                obsidian.setIcon(deleteBtn, "minus-with-circle");
                deleteBtn.onclick = async (e) => {
                    e.stopPropagation();
                    this.plugin.settings.apps.splice(index, 1);
                    await this.plugin.saveSettings();
                    this.render();
                };

                appBox.onclick = () => this.showEditForm(app, index);
            } else {
                appBox.onclick = () => this.openLink(app);
            }

            this.renderIcon(appBox, app);
            appBox.createDiv({ cls: "launchpad-item-name", text: app.name });
        });

        if (this.isEditing) {
            const addBox = gridContainer.createDiv({ cls: "launchpad-item launchpad-add-item" });
            const addIcon = addBox.createDiv({ cls: "launchpad-icon-circle add-circle" });
            obsidian.setIcon(addIcon, "plus");
            addBox.createDiv({ cls: "launchpad-item-name", text: "Neu" });
            addBox.onclick = () => this.showEditForm();
        }
    }

    renderStore() {
        const scrollContainer = this.contentEl.createDiv({ cls: "launchpad-store-scroll" });
        const gridContainer = scrollContainer.createDiv({ cls: "launchpad-grid" });

        APP_STORE_ITEMS.forEach((app) => {
            const appBox = gridContainer.createDiv({ cls: "launchpad-item" });
            
            this.renderIcon(appBox, app);
            appBox.createDiv({ cls: "launchpad-item-name", text: app.name });

            const installOverlay = appBox.createDiv({ cls: "launchpad-store-install" });
            obsidian.setIcon(installOverlay, "plus-with-circle");

            appBox.onclick = async () => {
                this.plugin.settings.apps.push({...app});
                await this.plugin.saveSettings();
                new obsidian.Notice(`${app.name} zum Launchpad hinzugefügt`);
                this.isStoreOpen = false;
                this.render();
            };
        });
    }

    renderIcon(parent, app) {
        const iconCircle = parent.createDiv({ cls: "launchpad-icon-circle" });
        
        if (app.icon && app.icon.startsWith("http")) {
            const img = iconCircle.createEl("img", {
                attr: { src: app.icon, width: "32", height: "32" },
                cls: "launchpad-custom-icon"
            });
            img.onerror = () => {
                iconCircle.empty();
                iconCircle.setText("🌐");
            };
        } else {
            iconCircle.setText(app.icon || "🔗");
        }

        const baseColor = app.color || "#444444";
        iconCircle.style.backgroundColor = `${baseColor}40`;
        
        // Schwarzer Rahmen fuer weiße oder sehr helle Icons (gleiche Dicke wie farbige)
        const isWhite = baseColor.toUpperCase() === "#FFFFFF" || baseColor.toUpperCase() === "#F2F2F2";
        if (isWhite) {
            iconCircle.style.border = `2px solid rgba(0, 0, 0, 0.4)`;
        } else {
            iconCircle.style.border = `2px solid ${baseColor}`;
        }
    }

    openLink(app) {
        window.open(app.url);
        this.close();
    }

    showEditForm(appToEdit = null, index = -1) {
        const { contentEl } = this;
        contentEl.empty();
        contentEl.createEl("h2", { 
            text: appToEdit ? "Verknüpfung bearbeiten" : "Neue Verknüpfung", 
            cls: "launchpad-title" 
        });

        const form = contentEl.createDiv({ cls: "launchpad-form" });
        
        const nameInput = new obsidian.TextComponent(form).setPlaceholder("Name").setValue(appToEdit ? appToEdit.name : "");
        const urlInput = new obsidian.TextComponent(form).setPlaceholder("URL (https://...)").setValue(appToEdit ? appToEdit.url : "");
        const iconInput = new obsidian.TextComponent(form).setPlaceholder("Emoji oder Bild-URL").setValue(appToEdit ? appToEdit.icon : "");
        const colorInput = new obsidian.TextComponent(form).setPlaceholder("Farbe (Hex-Code)").setValue(appToEdit ? appToEdit.color : "#888888");

        const btnRow = form.createDiv({ cls: "launchpad-btn-row" });
        const saveBtn = btnRow.createEl("button", { text: "Speichern", cls: "mod-cta" });
        const cancelBtn = btnRow.createEl("button", { text: "Abbrechen" });

        saveBtn.onclick = async () => {
            const appData = {
                name: nameInput.getValue(),
                url: urlInput.getValue(),
                icon: iconInput.getValue(),
                color: colorInput.getValue() || "#888888"
            };
            
            if (appData.name && appData.url) {
                if (index > -1) {
                    this.plugin.settings.apps[index] = appData;
                } else {
                    this.plugin.settings.apps.push(appData);
                }
                await this.plugin.saveSettings();
                this.render();
            }
        };

        cancelBtn.onclick = () => this.render();
    }

    applyStyles() {
        const styleId = "launchpad-styles";
        if (!document.getElementById(styleId)) {
            const style = document.createElement("style");
            style.id = styleId;
            style.textContent = `
                .launchpad-header { display: flex; align-items: center; justify-content: center; position: relative; margin-bottom: 20px; }
                .launchpad-header-btns { position: absolute; left: 0; display: flex; gap: 8px; }
                .launchpad-icon-btn { background: transparent; border: none; box-shadow: none; cursor: pointer; color: var(--text-muted); padding: 4px; display: flex; align-items: center; justify-content: center; }
                .launchpad-icon-btn:hover, .launchpad-icon-btn.is-active { color: var(--text-accent); }
                
                .launchpad-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; justify-items: center; padding: 10px 0; }
                .launchpad-store-scroll { max-height: 400px; overflow-y: auto; padding-right: 10px; }
                
                @keyframes wiggling {
                    0% { transform: rotate(-1.2deg); }
                    50% { transform: rotate(1.8deg); }
                    100% { transform: rotate(-1.2deg); }
                }
                .is-wiggling .launchpad-item:not(.launchpad-add-item) {
                    animation: wiggling 0.25s infinite ease-in-out;
                }

                .launchpad-item { position: relative; display: flex; flex-direction: column; align-items: center; width: 80px; text-align: center; cursor: pointer; margin-bottom: 10px; }
                
                .launchpad-delete-btn { 
                    position: absolute; top: -6px; left: 4px; color: var(--text-error); 
                    background: var(--background-primary); border-radius: 50%;
                    width: 24px; height: 24px; display: flex; align-items: center; 
                    justify-content: center; z-index: 20;
                }

                .launchpad-store-install {
                    position: absolute; top: 0; right: 0; color: var(--text-accent);
                    background: var(--background-primary); border-radius: 50%;
                    width: 20px; height: 20px; display: flex; align-items: center; justify-content: center;
                    opacity: 0; transition: opacity 0.2s;
                }
                .launchpad-item:hover .launchpad-store-install { opacity: 1; }

                .launchpad-icon-circle { 
                    width: 54px; height: 54px; border-radius: 14px; display: flex; align-items: center; 
                    justify-content: center; font-size: 26px; margin-bottom: 8px; transition: transform 0.1s;
                    overflow: hidden; 
                }
                .launchpad-custom-icon { object-fit: contain; pointer-events: none; width: 32px; height: 32px; }
                .add-circle { border: 2px dashed var(--text-muted) !important; background: transparent !important; }
                
                .launchpad-form { display: flex; flex-direction: column; gap: 12px; max-width: 320px; margin: 0 auto; }
                .launchpad-btn-row { display: flex; gap: 10px; justify-content: center; margin-top: 15px; }
                .launchpad-item-name { font-size: 11px; line-height: 1.2; max-height: 2.4em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; width: 100%; color: var(--text-normal); }
            `;
            document.head.appendChild(style);
        }
    }

    onClose() {
        this.contentEl.empty();
    }
}

class LaunchpadPlugin extends obsidian.Plugin {
    async onload() {
        await this.loadSettings();
        this.addRibbonIcon("layout-grid", "Launchpad", () => {
            new LaunchpadModal(this.app, this).open();
        });
    }

    async loadSettings() {
        const data = await this.loadData();
        this.settings = Object.assign({ apps: JSON.parse(JSON.stringify(DEFAULT_APPS)) }, data);
    }

    async saveSettings() {
        await this.saveData(this.settings);
    }
}

module.exports = LaunchpadPlugin;