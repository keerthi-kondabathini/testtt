export const grapesjsCommands = (editor) => {
  // editor.Commands.add('show-entity-blocks', {
  //   getRowEl(editor) {
  //     return editor.getContainer().closest('.editor-row');
  //   },
  //   getLayersEl(row) {
  //     return row.querySelector('.entity-blocks-container');
  //   },
  //   run(editor, sender) {
  //     const lmEl = this.getLayersEl(this.getRowEl(editor));
  //     lmEl.style.display = 'block';
  //     // sender.set('active', 1);
  //   },
  //   stop(editor, sender) {
  //     const lmEl = this.getLayersEl(this.getRowEl(editor));
  //     lmEl.style.display = 'none';
  //     // sender.set('active', 0);
  //   }
  // });

  editor.Commands.add('show-blocks', {
    getRowEl(editor) {
      return editor.getContainer().closest('.editor-row');
    },
    getLayersEl(row) {
      return row.querySelector('.blocks-container');
    },

    run(editor, sender) {
      const lmEl = this.getLayersEl(this.getRowEl(editor));
      lmEl.style.display = '';
    },
    stop(editor, sender) {
      const lmEl = this.getLayersEl(this.getRowEl(editor));
      lmEl.style.display = 'none';
    }
  });

  editor.Commands.add('show-layers', {
    getRowEl(editor) {
      return editor.getContainer().closest('.editor-row');
    },
    getLayersEl(row) {
      return row.querySelector('.layers-container');
    },

    run(editor, sender) {
      const lmEl = this.getLayersEl(this.getRowEl(editor));
      lmEl.style.display = '';
    },
    stop(editor, sender) {
      const lmEl = this.getLayersEl(this.getRowEl(editor));
      lmEl.style.display = 'none';
    }
  });

  editor.Commands.add('show-styles', {
    getRowEl(editor) {
      return editor.getContainer().closest('.editor-row');
    },
    getStyleEl(row) {
      return row.querySelector('.styles-container');
    },

    run(editor, sender) {
      const smEl = this.getStyleEl(this.getRowEl(editor));
      smEl.style.display = '';
    },
    stop(editor, sender) {
      const smEl = this.getStyleEl(this.getRowEl(editor));
      smEl.style.display = 'none';
    }
  });

  editor.Commands.add('show-traits', {
    getTraitsEl(editor) {
      const row = editor.getContainer().closest('.editor-row');
      return row.querySelector('.traits-container');
    },
    run(editor, sender) {
      this.getTraitsEl(editor).style.display = '';
    },
    stop(editor, sender) {
      this.getTraitsEl(editor).style.display = 'none';
    }
  });

  editor.Commands.add('undo', {
    run: (editor) => editor.UndoManager.undo()
  });

  editor.Commands.add('redo', {
    run: (editor) => editor.UndoManager.redo()
  });

  editor.Commands.add('canvas-clear', {
    run: (editor) => {
      editor.DomComponents.clear();
      localStorage.removeItem('gjsProject');
    }
  });

  editor.Commands.add('set-device-desktop', {
    run: (editor) => editor.setDevice('Desktop')
  });

  editor.Commands.add('set-device-mobile', {
    run: (editor) => editor.setDevice('Mobile')
  });
};
