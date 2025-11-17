import NotificationProvider from "./context/NotificationProvider";
import NotificationPortal from "./components/NotificationPortal";
import DeeplyNestedButton from "./components/DeeplyNestedButton";

export default function App() {
  return (
    <NotificationProvider>
      <NotificationPortal />
      <DeeplyNestedButton />
    </NotificationProvider>
  );
}
