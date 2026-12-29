import JftWorkspace from "./JftWorkspace";
import { packs, questionCount } from "./practice";

export default function JftBasicPage() {
  return <JftWorkspace packCount={packs.length} questionCount={questionCount} />;
}
