const fs = require('fs');
const yaml = require('js-yaml');

hexo.extend.helper.register('get_links_data', function() {
  const dataPath = hexo.base_dir + 'source/_data/links.yaml';
  try {
    const content = fs.readFileSync(dataPath, 'utf8');
    return yaml.load(content);
  } catch (e) {
    return {};
  }
});