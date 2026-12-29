import React from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { ColorModeProvider } from "../components/color-mode";
import store from "../redux/combineStore";

export function RenderWithRouterMatch({ children }) {
  return (
    <Provider store={store}>
      <ColorModeProvider>
        <MemoryRouter initialEntries={["/test"]}>
          <Routes>
            <Route path="/:id?/*" element={children} />
          </Routes>
        </MemoryRouter>
      </ColorModeProvider>
    </Provider>
  );
}
