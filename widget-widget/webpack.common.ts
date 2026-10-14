import * as webpack from "webpack";

const config: webpack.Configuration = {
  entry: {
    "staffbase.widget-widget": "./src/index.tsx",
  },
  plugins: [
    // ✅ Rend process disponible dans le navigateur
    new webpack.ProvidePlugin({
      process: "process/browser",
    }),
  ],
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: ["babel-loader"],
        exclude: /.*\/node_modules/,
      },
      {
        test: /\.svg$/i,
        use: [{ loader: "@svgr/webpack", options: { icon: true } }],
      },
      {
        test: /widget-widget\.svg$/,
        use: [
          {
            loader: "url-loader",
          },
        ],
      },
      {
        test: /\.mjs$/,
        include: /node_modules/,
        type: "javascript/auto",
        resolve: {
          fullySpecified: false,
        },
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js", ".mjs"],
    fullySpecified: false,
  },
  output: {
    filename: "[name].js",
    path: __dirname + "/dist",
  },
};

export default config;