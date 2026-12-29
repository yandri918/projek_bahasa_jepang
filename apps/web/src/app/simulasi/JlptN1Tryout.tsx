import { JlptOfficialTryoutPanel } from "@/components/JlptOfficialTryoutPanel";
import { JLPT_N1_TRYOUT_CONFIG } from "@/data/jlptN1TryoutData";

export default function JlptN1Tryout() {
  return <JlptOfficialTryoutPanel config={JLPT_N1_TRYOUT_CONFIG} />;
}
