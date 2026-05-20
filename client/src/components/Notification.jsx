import { Check, AlertCircle } from "lucide-react";

export default function Notification({ notif }) {
  if (!notif) return null;
  return (
    <div className={`notif notif-${notif.type}`}>
      {notif.type === "success" ? <Check size={15} /> : <AlertCircle size={15} />}
      {notif.msg}
    </div>
  );
}
