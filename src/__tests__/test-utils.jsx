import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { ColorModeProvider } from "../components/color-mode";
import store from "../redux/combineStore";

export function RenderWithRouterMatch({ path = "/test", children }) {
  return (
    <Provider store={store}>
      <ColorModeProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/:id?/*" element={children} />
          </Routes>
        </MemoryRouter>
      </ColorModeProvider>
    </Provider>
  );
}
