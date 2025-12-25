// login.js

function login(username, password) {
  const USER = "Yaison";
  const PASS = "123456";

  return username === USER && password === PASS;
}

module.exports = { login };