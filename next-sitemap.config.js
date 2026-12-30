const site = require('./src/data/site.json');

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: site.url,
  generateRobotsTxt: true
};
