import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import routes from "./routes/Routes.tsx";
import { Provider } from "react-redux";
import { store, persistor } from "./redux/store.ts";
import { PersistGate } from "redux-persist/integration/react";
import { DashboardToaster } from "./components/ui/Toaster.tsx";
import { SocketProvider } from "./context/SocketContext.tsx";
import NotificationSocketListener from "./context/NotificationSocketListener.tsx";
import { NotificationSocketProvider } from "./context/NotificationSocketContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SocketProvider>
          <NotificationSocketProvider>
            <NotificationSocketListener />
            <RouterProvider router={routes} />
          </NotificationSocketProvider>
        </SocketProvider>
        <DashboardToaster />
      </PersistGate>
    </Provider>
  </StrictMode>
);
