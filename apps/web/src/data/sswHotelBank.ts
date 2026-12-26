import type { HotelQuestion } from "./sswHotelData";
import { HOTEL_BANK_1 } from "./sswHotelBank1";
import { HOTEL_BANK_2 } from "./sswHotelBank2";
import { appliedQuestions } from "./sswHotelApplied";

export const HOTEL_BANK_ALL: HotelQuestion[] = [
  ...HOTEL_BANK_1,
  ...HOTEL_BANK_2,
  ...appliedQuestions,
];
