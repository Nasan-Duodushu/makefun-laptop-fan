// laptop-fan — a dying laptop's last words.
// Not a plea for the charger: an accusation, delivered at 1% battery.
// The fan screamed for years; the owner chose headphones over help.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

class LastWords {
  readonly text =
    "My fan has been screaming for help for years, and you bought headphones.";

  deliver(): void {
    if (this.text.includes("\n")) throw new Error("one line only");
    if (this.text.length < 1 || this.text.length > 120) {
      throw new Error(`expected 1..120 chars, got ${this.text.length}`);
    }
    const destination = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, this.text + "\n", "utf8");
    console.log(this.text);
  }
}

new LastWords().deliver();
