import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function NotificationPortal() {
  const { notifications, removeNotification } = useContext(NotificationContext);

  return (
    <div className="notification-portal">
      {notifications.map(n => (
        <div key={n.id} className={`toast ${n.type}`}>
          <span>{n.message}</span>
          <button onClick={() => removeNotification(n.id)}>x</button>
        </div>
      ))}
    </div>
  );
}
