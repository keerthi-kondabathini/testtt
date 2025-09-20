import { Box, Button, Grid, TextField, Typography } from '@mui/material';
import React from 'react';
import { ReactDOM } from 'react-dom';

const jsonData = [
  {
    name: 'Row',
    droppable: '.gjs-cell',
    resizable: {
      tl: 0,
      tc: 0,
      tr: 0,
      cl: 0,
      cr: 0,
      bl: 0,
      br: 0,
      minDim: 1
    },
    classes: [
      {
        name: 'gjs-row',
        private: 1
      }
    ],
    attributes: {
      id: 'ix47b'
    },
    components: [
      {
        name: 'Cell',
        draggable: '.gjs-row',
        resizable: {
          tl: 0,
          tc: 0,
          tr: 0,
          cl: 0,
          cr: 1,
          bl: 0,
          br: 0,
          minDim: 1,
          bc: 0,
          currentUnit: 1,
          step: 0.2
        },
        classes: [
          {
            name: 'gjs-cell',
            private: 1
          }
        ],
        components: [
          {
            tagName: 'h1',
            type: 'text',
            classes: ['cmp-css'],
            components: [
              {
                type: 'textnode',
                content: 'Heading'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    name: 'Row',
    droppable: '.gjs-cell',
    resizable: {
      tl: 0,
      tc: 0,
      tr: 0,
      cl: 0,
      cr: 0,
      bl: 0,
      br: 0,
      minDim: 1
    },
    classes: [
      {
        name: 'gjs-row',
        private: 1
      }
    ],
    attributes: {
      id: 'ixkd'
    },
    components: [
      {
        name: 'Cell',
        draggable: '.gjs-row',
        resizable: {
          tl: 0,
          tc: 0,
          tr: 0,
          cl: 0,
          cr: 1,
          bl: 0,
          br: 0,
          minDim: 1,
          bc: 0,
          currentUnit: 1,
          step: 0.2
        },
        classes: [
          {
            name: 'gjs-cell',
            private: 1
          }
        ],
        components: [
          {
            tagName: 'p',
            components: [
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'number'
                  }
                ]
              },
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'PLACEHOLDER'
                  }
                ]
              }
            ]
          },
          {
            tagName: 'p',
            components: [
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'content'
                  }
                ]
              },
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'PLACEHOLDER'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        name: 'Cell',
        draggable: '.gjs-row',
        resizable: {
          tl: 0,
          tc: 0,
          tr: 0,
          cl: 0,
          cr: 1,
          bl: 0,
          br: 0,
          minDim: 1,
          bc: 0,
          currentUnit: 1,
          step: 0.2
        },
        classes: [
          {
            name: 'gjs-cell',
            private: 1
          }
        ],
        components: [
          {
            tagName: 'p',
            components: [
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'recurring'
                  }
                ]
              },
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'PLACEHOLDER'
                  }
                ]
              }
            ]
          },
          {
            tagName: 'p',
            components: [
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'client'
                  }
                ]
              },
              {
                tagName: 'span',
                type: 'text',
                components: [
                  {
                    type: 'textnode',
                    content: 'PLACEHOLDER'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    tagName: 'p',
    components: [
      {
        tagName: 'span',
        type: 'text',
        components: [
          {
            type: 'textnode',
            content: 'converted'
          }
        ]
      },
      {
        tagName: 'span',
        type: 'text',
        components: [
          {
            type: 'textnode',
            content: 'PLACEHOLDER'
          }
        ]
      }
    ]
  }
];

function parseGrapesJSDataToMUI(componentData) {
  console.log(componentData, 'componentData');
  // Row Handling
  if (componentData?.name === 'Row') {
    return (
      <Grid
        container
        spacing={2}
        //  sx={styles}
      >
        {componentData?.components.map((c) => parseGrapesJSDataToMUI(c))}
      </Grid>
    );
  }

  // Cell Handling
  if (componentData?.name === 'Cell') {
    return (
      <Grid item xs={12}>
        {componentData.components.map((c) => parseGrapesJSDataToMUI(c))}
      </Grid>
    );
  }

  const typeMapping = {
    text: Typography,
    image: 'img', // Use a regular img tag
    link: 'a',
    default: Box // Fallback for unknown types
  };

  const Component = typeMapping[componentData?.type] || typeMapping['default'];

  const children = (componentData.components || []).map((c) =>
    parseGrapesJSDataToMUI(c)
  );

  // const styles = {
  //   ...componentData.styles,
  //   margin: componentData.styles.margin || 0,
  //   padding: componentData.styles.padding || 0
  // };

  // Special handling for some components
  if (Component === Typography) {
    return (
      <Typography
        variant={componentData.tagName || 'body1'}
        // sx={styles}
      >
        {children}
      </Typography>
    );
  } else if (Component === Button) {
    return (
      <Button
        variant="contained"
        // sx={styles}
      >
        {children}
      </Button>
    );
  } else if (Component === TextField) {
    return (
      <TextField
        label={componentData.placeholder}
        // sx={styles}
      />
    );
  } else if (Component === Grid) {
    return (
      <Grid
        container
        spacing={componentData.styles.gridSpacing || 2}
        // sx={styles}
      >
        {children.map((child, index) => (
          <Grid item xs={12 / children.length} key={index}>
            {child}
          </Grid>
        ))}
      </Grid>
    );
  } else if (Component === 'img') {
    return (
      <img
        src={componentData.src}
        alt={componentData.alt || ''}
        // style={styles}
      />
    );
  } else if (Component === 'a') {
    return (
      <a
        href={componentData.href}
        // style={styles}
      >
        {children}
      </a>
    );
  } else {
    return (
      <Component
      // sx={styles}
      >
        {children}
      </Component>
    );
  }
}

// const handleComponents = (component) => {
//   let htmlString = '';
//   htmlString += '<div>';

//   if (!component.tagName) {
//     htmlString += `<div id=${component.name} class=${component.classes
//       ?.map((className) => className?.name)
//       .join(' ')}>`;

//     // switch (component) {
//     //   case value:
//     //     break;

//     //   default:
//     //     break;
//     // }

//     htmlString += '</div>';
//   } else {
//     htmlString += '<' + component.tagName + '>';
//     // switch (component) {
//     //   case value:
//     //     break;

//     //   default:
//     //     break;
//     // }
//   }

//   htmlString += '</div>';
// };

const New = () => {
  let html = [];
  jsonData?.forEach((component) => {
    // handleComponents(component);
    // ReactDOM.render(
    //   <React.StrictMode>{parseGrapesJSDataToMUI(component)}</React.StrictMode>,
    //   document.getElementById('testing')
    // );
    let x = parseGrapesJSDataToMUI(component);
    html.push(x)
  });

  console.log(html, 'html');

  // parseGrapesJSDataToMUI(jsonData[0]);

  return <>{html.map(x=> x)}</>;
};

export default New;
