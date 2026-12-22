// Stand-in for a server. Each call waits briefly, then succeeds or throws an
// error with a message the screen can show. Nothing leaves the browser.
const fakeApi = (() => {
  const CODE_LIFETIME = 10 * 60 * 1000;
  const MAX_TRIES = 5;
  const sent = new Map(); // email -> { code, expires, tries }
  const wait = () => new Promise((done) => setTimeout(done, 600));

  function issue(email) {
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
    sent.set(email, { code, expires: Date.now() + CODE_LIFETIME, tries: 0 });
    return code;
  }

  return {
    async addEmail(email, existing) {
      await wait();
      if (existing.includes(email)) throw new Error("This email is already on your account.");
      if (email === TAKEN_EMAIL) throw new Error("Another Handshake account uses this email. Try a different one.");
      return issue(email);
    },
    async resend(email) {
      await wait();
      return issue(email); // replaces the old code, so only the newest one works
    },
    async verify(email, code) {
      await wait();
      const record = sent.get(email);
      if (!record || Date.now() > record.expires) throw new Error("This code has expired. Send a new one.");
      if (record.tries >= MAX_TRIES) throw new Error("Too many tries. Send a new code.");
      if (record.code !== code) {
        record.tries += 1;
        throw new Error(record.tries >= MAX_TRIES
          ? "Too many tries. Send a new code."
          : "That code doesn’t match. Check the newest email and try again.");
      }
      sent.delete(email);
    },
    expire(email) { if (sent.has(email)) sent.get(email).expires = 0; },
    reset() { sent.clear(); },
  };
})();
