import { mkdirSync, writeFileSync } from "node:fs";

const exchange = `Rebuttal Clock. A chargeback-evidence clerk for small Shopify stores selling digital goods: it watches dispute deadlines and assembles timestamped delivery, access and IP logs into a rebuttal packet, drafted for owner approval.
Price: $29 per dispute packet, charged only when submitted before the deadline.
The Investor, 66 out of 100 so far: Which of your first stores already has a dispute open right now, and will it give you read-only access tonight?
I answered: None has granted access yet, so I will not invent one. Tonight I offer three digital-goods sellers with a live dispute a free first packet: read-only, revocable, owner approves before submission. One yes starts the clock. After that proof, $29 only when filed on time on a dispute over $80, so the fee stays under a third of what is at stake.
The Investor, 71 out of 100: Three free packets to three stores that have not asked yet is a plan I can picture, but nobody has said yes.`;

if (exchange.length < 1 || exchange.length > 1000) {
  throw new Error(`exchange must be 1-1000 characters, got ${exchange.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", exchange + "\n", "utf8");
console.log(`wrote ${exchange.length} characters to /output/entry.txt`);
