import type { RestaurantQuestion } from "./sswRestaurantData";
import { RESTAURANT_BANK_1 } from "./sswRestaurantBank1";
import { RESTAURANT_BANK_2 } from "./sswRestaurantBank2";

export const RESTAURANT_BANK_ALL: RestaurantQuestion[] = [
  ...RESTAURANT_BANK_1,
  ...RESTAURANT_BANK_2,
];
