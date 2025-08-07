export default {
  emojiCategories: {
    "Smileys": ["😀", "😁", "😂", "🤣", "😍", "😎", "🤔", "🙄", "😢", "😭", "🥳", "🤯"],
    "Animals": ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🦁", "🐮", "🐷"],
    "Food": ["🍎", "🍕", "🍔", "🍟", "🍦", "🍩", "🍪", "🍫", "🍿", "🥤", "🍺"],
    "Symbols": ["❤️", "✨", "🔥", "💯", "👍", "👎", "🎉", "💻", "📱", "🧠", "👑"],
    "Nature": ["🌞", "🌚", "🌍", "🌱", "🌹", "🌵", "🍁", "🌊", "⚡", "🌈", "❄️"]
  },

  init() {
    this.setupUI();
    acode.setPluginInit(this, "Emoji Picker");
    acode.addIcon("😀", "Open Emoji Picker", () => this.showPicker());
  },

  setupUI() {
    this.style = document.createElement('style');
    this.style.textContent = `
      .emoji-picker {
        width: 280px;
        max-height: 350px;
        overflow-y: auto;
        padding: 10px;
      }
      .emoji-tabs {
        display: flex;
        border-bottom: 1px solid var(--acode-primary-border);
        margin-bottom: 10px;
      }
      .emoji-tab {
        padding: 8px 12px;
        cursor: pointer;
        border-bottom: 2px solid transparent;
      }
      .emoji-tab.active {
        border-color: var(--acode-primary);
      }
      .emoji-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 8px;
      }
      .emoji-item {
        font-size: 24px;
        text-align: center;
        cursor: pointer;
        padding: 5px;
        border-radius: 4px;
      }
      .emoji-item:hover {
        background: var(--acode-primary-light);
      }
      .emoji-search {
        width: 100%;
        padding: 8px;
        margin-bottom: 10px;
        border: 1px solid var(--acode-primary-border);
        border-radius: 4px;
      }
    `;
    document.head.appendChild(this.style);
  },

  showPicker() {
    const dialog = acode.require('dialogs').createModal('Emoji Picker');
    dialog.$main.className = 'emoji-picker';
    
    // Search input
    const searchInput = document.createElement('input');
    searchInput.placeholder = 'Search emojis...';
    searchInput.className = 'emoji-search';
    searchInput.oninput = (e) => this.filterEmojis(e.target.value);
    dialog.append(searchInput);
    
    // Tabs
    const tabs = document.createElement('div');
    tabs.className = 'emoji-tabs';
    Object.keys(this.emojiCategories).forEach(category => {
      const tab = document.createElement('div');
      tab.className = 'emoji-tab';
      tab.textContent = category;
      tab.onclick = () => this.showCategory(category);
      tabs.appendChild(tab);
    });
    dialog.append(tabs);
    
    // Emoji grid container
    this.emojiGrid = document.createElement('div');
    this.emojiGrid.className = 'emoji-grid';
    dialog.append(this.emojiGrid);
    
    // Show first category by default
    this.showCategory(Object.keys(this.emojiCategories)[0]);
    
    dialog.show();
  },

  showCategory(category) {
    // Update active tab
    document.querySelectorAll('.emoji-tab').forEach(tab => {
      tab.classList.toggle('active', tab.textContent === category);
    });
    
    // Clear and repopulate grid
    this.emojiGrid.innerHTML = '';
    this.emojiCategories[category].forEach(emoji => {
      const emojiEl = document.createElement('div');
      emojiEl.className = 'emoji-item';
      emojiEl.textContent = emoji;
      emojiEl.onclick = () => this.insertEmoji(emoji);
      this.emojiGrid.appendChild(emojiEl);
    });
  },

  filterEmojis(searchTerm) {
    const term = searchTerm.toLowerCase();
    if (!term) {
      this.showCategory(Object.keys(this.emojiCategories)[0]);
      return;
    }
    
    this.emojiGrid.innerHTML = '';
    Object.values(this.emojiCategories).flat().forEach(emoji => {
      if (emoji.toLowerCase().includes(term)) {
        const emojiEl = document.createElement('div');
        emojiEl.className = 'emoji-item';
        emojiEl.textContent = emoji;
        emojiEl.onclick = () => this.insertEmoji(emoji);
        this.emojiGrid.appendChild(emojiEl);
      }
    });
  },

  insertEmoji(emoji) {
    const editor = editorManager.editor;
    editor.session.insert(editor.getCursorPosition(), emoji);
    acode.require('dialogs').hideAll();
  },

  destroy() {
    document.head.removeChild(this.style);
    acode.toast("Emoji Picker Plugin Unloaded 😢");
  }
};