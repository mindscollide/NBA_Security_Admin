import React from "react";
import { createRoot } from "react-dom/client";
import { ConfigProvider } from "antd";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
// antd v5+ global base styles (v4 shipped these inside antd.less)
import "antd/dist/reset.css";
import "./index.css";
import App from "./App";
// Open Sans served from node_modules (no external font CDN); weights used by the app (as in NBA_MAIN)
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/500.css";
import "@fontsource/open-sans/600.css";
import "@fontsource/open-sans/700.css";
// NBA_MAIN moved to BrowserRouter; this app keeps HashRouter (its URLs stay #/...)
import { HashRouter as Router } from "react-router";
import  {Provider}  from "react-redux";
import store from "./store/store";
import theme from "./theme";

// lets dayjs parse "DD-MM-YYYY"-style strings with an explicit format, as
// moment(value, format) did
dayjs.extend(customParseFormat);

// Static message/notification calls render outside the React tree; this
// makes them use the same theme.
ConfigProvider.config({
  holderRender: (children) => (
    <ConfigProvider theme={theme}>{children}</ConfigProvider>
  ),
});

// useTransitions={false}: route changes render synchronously, as they did under
// react-router-dom v5 (the login flow relies on that order: see signIn).
createRoot(document.getElementById("root")).render(
    <Router useTransitions={false}>
      <Provider store={store}>
        <ConfigProvider theme={theme}>
          <App />
        </ConfigProvider>
      </Provider>
    </Router>
);
