import { JlptOfficialTryoutPanel } from "@/components/JlptOfficialTryoutPanel";
import { JLPT_N3_TRYOUT_CONFIG } from "@/data/jlptN3TryoutData";

export default function JlptN3Tryout() {
  return <JlptOfficialTryoutPanel config={JLPT_N3_TRYOUT_CONFIG} />;
}
