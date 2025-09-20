import yaml from 'js-yaml';

export const loadYaml = (yamlString) => {
  try {
    const config = yaml.load(yamlString);
    return config;
  } catch (e) {
    console.error(e);
    return null;
  }
};
