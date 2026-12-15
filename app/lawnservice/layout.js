// /lawnservice only: the same flyer heading font and the same lawn- styles as /lawn (green and tan).
// Every class in lawn.css starts with "lawn-", so no other page or the shared theme changes.
import '@fontsource/space-grotesk/latin-700.css';
import '../lawn/lawn.css';

export default function LawnServiceLayout({ children }) {
  return children;
}
