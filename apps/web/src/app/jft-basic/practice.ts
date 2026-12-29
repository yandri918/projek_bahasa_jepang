import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { buildJftPracticePacks } from "@/lib/jftPracticePacks";

export { JFT_SECTION_GUIDES } from "@/data/jftBasicData";
export { JFT_COUPON_TABLE_ITEMS } from "@/data/jftPdfPackKaiwaDokkai";
export { byId, recordAttempt } from "@/lib/jftAdaptive";
export const packs = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25);
export const questionCount = JFT_PRACTICE_QUESTIONS.length;
