import BucketElevatorGame from "./games/bucket-elevator/App";
import Portal from "./components/Portal";

export default function App() {
  const isBucketElevatorEmbed =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("embed") === "bucket-elevator";

  if (isBucketElevatorEmbed) {
    return <BucketElevatorGame />;
  }

  return <Portal />;
}
