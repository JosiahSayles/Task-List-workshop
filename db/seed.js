import db from "./client.js";
import { createUser } from "./queries/users.js";
import { createTask } from "./queries/tasks.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user1 = await createUser("userNumberOne", "password1234");
  const user2 = await createUser("userNumberTwo", "password5678");
  const isDone = false;

  for (let i = 1; i < 8; i++) {
    await createTask(user1.id, "Task" + i, isDone);
  }
  for (let i = 1; i < 8; i++) {
    await createTask(user2.id, "Task" + i, isDone);
  }
}
