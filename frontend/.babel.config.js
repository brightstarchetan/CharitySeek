module.exports = {
    presets: ["@babel/preset-env", "@babel/preset-react"],
    plugins: [
      [
        "module-resolver",
        {
          alias: {
            "\\.(css|less|scss|sass)$": "identity-obj-proxy",
            "\\.(gif|ttf|eot|svg|jpg|jpeg|png)$": "./__mocks__/fileMock.js"
          }
        }
      ]
    ]
  };
  