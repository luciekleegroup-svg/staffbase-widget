import * as path from "path";
import * as webpack from "webpack";
import common from "./webpack.common";
import { merge } from "webpack-merge";
import "webpack-dev-server";
import Dotenv from "dotenv-webpack"; // ✅ Ajout

const config: webpack.Configuration = merge(common, {
  entry: {
    "staffbase.widget-widget": "./src/dev.ts",
    config: "./dev/config.tsx",
    bootstrap: "./dev/bootstrap.ts",
  },
  plugins: [
    new Dotenv(), // ✅ Ajout
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "resources"),
    },
    compress: true,
    port: 9000,    
    server: {
      type: "http",
    },
    client: {
      overlay: true,
    },
    allowedHosts: "all",
  },
  mode: "development",
  devtool: "inline-source-map",
});

export default config;