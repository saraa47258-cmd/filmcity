import { hash } from "bcryptjs";

const password = process.argv[2];

if (!password) {
  console.error("Usage: npm run admin:hash -- <password>");
  process.exit(1);
}

hash(password, 12)
  .then((hashed) => {
    console.log(hashed);
  })
  .catch((error) => {
    console.error("Failed to hash password:", error);
    process.exit(1);
  });
