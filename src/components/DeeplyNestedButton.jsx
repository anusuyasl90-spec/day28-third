import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function DeeplyNestedButton() {
  const { addNotification } = useContext(NotificationContext);

  return (
    <button
      onClick={() => addNotification("Item added to cart!", "success")}
    >
      Add Item
    </button>
  );
}
