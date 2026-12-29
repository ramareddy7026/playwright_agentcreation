module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: ["src/**/*.ts"],
    paths: ["features/**/*.feature"],
    format: ["progress", "html:reports/cucumber-report.html"],
    formatOptions: {
      snippetInterface: "async-await"
    },
    publishQuiet: true,
    failFast: false,
    parallel: 1
  }
};
