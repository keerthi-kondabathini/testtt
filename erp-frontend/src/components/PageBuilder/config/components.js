export const myNewComponentTypes = (editor) => {
  const comps = editor.Components;

  comps.addType('TypographyComponent', {
    model: {
      defaults: {
        tagName: 'p',
        content: 'Custom Typography Text',
        droppable: true,
        editable: true,
        selectable: true,
        value: 'wrt',
        style: {},
        attributes: {
          class: 'text-base text-red-500',
          name: '',
          value: ''
        },
        traits: [
          {
            type: 'select',
            name: 'variant',
            label: 'Variant',
            options: [
              { value: 'text-xs', name: 'XS' },
              { value: 'text-sm', name: 'SM' },
              { value: 'text-base', name: 'Base' },
              { value: 'text-lg', name: 'LG' },
              { value: 'text-xl', name: 'XL' },
              { value: 'text-2xl', name: '2XL' },
              { value: 'text-3xl', name: '3XL' },
              { value: 'text-4xl', name: '4XL' },
              { value: 'text-5xl', name: '5XL' },
              { value: 'text-6xl', name: '6XL' }
            ]
          },
          {
            type: 'color',
            name: 'color',
            label: 'Color'
          }
        ]
      },

      init() {
        this.on('change:attributes', this.handleChange);
      },

      handleChange() {
        console.log(this.get('attributes'));
        const variant = this.get('attributes').variant;
        const color = this.get('attributes').color;

        const traits = this.get('traits');
        const trait = this.getTrait('variant').props();

        console.log(traits, trait);

        console.log('Handle Change Called', { variant, color });
        const colorClass = color ? `text-[${color}]` : 'text-black';
        // this.set('attributes', { class: colorClass });
        // this.render();
        // this.addStyle({
        //   class: `${variant} ${colorClass}`
        // });
      }
    },

    view: {
      onRender() {
        //   const el = this.el;
        //   const { variant, color, content } = this.model.attributes;
        //   console.log(this.model.attributes);
        //   const colorClass = color ? `text-[${color}]` : 'text-black';
        //   el.className = `${variant} ${colorClass}`;
        //   el.innerHTML = content;
      }
    }
  });

  // TwoColumnLayout definition
  comps.addType('TwoColumnLayout', {
    model: {
      defaults: {
        tagName: 'div',
        content: 'Two Column Layout',
        editable: true,
        droppable: true,
        selectable: true,
        attributes: {
          class: 'grid grid-cols-2 gap-2',
          name: '',
          value: ''
        },
        styles: {
          width: '100%',
          height: '100px',
          background: 'red'
        },
        traits: [
          {
            type: 'number',
            name: 'gap',
            label: 'Gap (rem)'
          }
        ]
        // components: [
        //   {
        //     tagName: 'div',
        //     editable: true,
        //     droppable: true,
        //     selectable: true,
        //     attributes: { class: 'col-span-1', contenteditable: true },
        //     content: 'Column 1'
        //   },
        //   {
        //     tagName: 'div',
        //     attributes: { class: 'col-span-1', contenteditable: true },
        //     content: 'Column 2'
        //   }
        // ]
      },

      init() {
        this.on('change:gap', this.handleGapChange);
      },

      handleGapChange() {
        console.log('handleGapChange');
        const gap = this.get('gap') || 4;
        this.addStyle({
          class: `grid grid-cols-2 gap-${gap}`
        });
      }
    },

    view: {
      onRender() {
        const el = this.el;
        const gap = this.model.get('gap') || 4;
        el.className = `grid grid-cols-2 gap-${gap}`;
      }
    }
  });

  // Stack component definition
  comps.addType('StackComponent', {
    model: {
      defaults: {
        tagName: 'div',
        content: 'Stack Layout',
        droppable: true,
        editable: true,
        selectable: true,
        attributes: {
          class: 'flex flex-col'
        },
        traits: [
          {
            type: 'select',
            name: 'direction',
            label: 'Direction',
            options: [
              { value: 'flex-col', name: 'Vertical' },
              { value: 'flex-row', name: 'Horizontal' }
            ]
          },
          {
            type: 'number',
            name: 'gap',
            label: 'Gap (rem)'
          }
        ]
      },

      init() {
        this.on('change:direction change:gap', this.handleStyleChange);
      },

      handleStyleChange() {
        console.log('handleStyleChange');
        const direction = this.get('direction') || 'flex-col';
        const gap = this.get('gap') || 4;
        this.addStyle({
          class: `flex ${direction} gap-${gap}`
        });
      }
    },

    view: {
      onRender() {
        const el = this.el;
        const direction = this.model.get('direction') || 'flex-col';
        const gap = this.model.get('gap') || 4;
        el.className = `flex ${direction} gap-${gap}`;
      }
    }
  });
};
