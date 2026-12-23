
const bcrypt = require("bcryptjs");

const password = "Sajeeva1700*";

bcrypt.hash(password, 12).then((hash) => {
  console.log("Your password hash:");
  console.log(hash);
});
