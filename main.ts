import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One kilo, 170 grams of protein, and not a gram of it is hiding. " +
  "The dough is 250g bread flour kneaded with 150g Greek yogurt; " +
  "the top is 250g chicken breast, 150g mozzarella, 100g cottage cheese " +
  "whipped into the sauce, and 20g parmesan. " +
  "Every number adds up on the packet: 25 + 15 + 78 + 33 + 11 + 7. " +
  "Twenty-five minutes at 230°C and it comes out blistered, " +
  "the cheese pulling in strings, the crust crunching under the knife. " +
  "It feeds two lifters straight after leg day, and the second slice " +
  "tastes better than the first because you know exactly what is in it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
