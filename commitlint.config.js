// https://www.conventionalcommits.org/en/v1.0.0/
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // The spec sets no casing, and subjects often start with a proper noun ("Word Float v6").
    'subject-case': [0],
  },
}
