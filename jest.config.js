module.exports = {
  testEnvironment: "node",

  roots: ["<rootDir>/src/js"],

  testMatch: ["**/__tests__/**/*.test.js"],

  transform: {
    "^.+\\.js$": "babel-jest",
  },

  collectCoverageFrom: [
    "src/js/app.js",
  ],

  coverageThreshold: {
    global: {
      statements: 100,
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },

  clearMocks: true,
};