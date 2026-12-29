import { JlptOfficialTryoutPanel } from "@/components/JlptOfficialTryoutPanel";
import { JLPT_N5_TRYOUT_CONFIG } from "@/data/jlptN5TryoutData";

export default function JlptN5Tryout() {
  return <JlptOfficialTryoutPanel config={JLPT_N5_TRYOUT_CONFIG} />;
}
