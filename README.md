# Confirm a personal email with a code

A prototype of one change to Handshake's student Settings. **It uses made-up data and is not made by or connected to Handshake.**

Live link: https://thomaskofi2.github.io/handshake-email-code/

## The problem

I'm graduating soon, and Handshake keeps asking me to add a second email so I can keep my account. When I click the confirmation link, it sends me to my school login. I log in, and the email still isn't confirmed.

## Why I picked this one

I also get recruiter messages that have nothing to do with my role. Part of that may be on me, since I could curate my profile better. The email problem is more pressing, because without a confirmed personal email I could lose access to my account after I graduate.

## What it does

After you add a personal email, Handshake sends a 6-digit code instead of a link. You type the code on the page you're already logged in to, so there's no second login to get stuck in.

Use the switch at the top to compare **Today** with **My version**. The Demo inbox stands in for the student's personal email.

To see the error states:

- Enter a wrong code.
- Choose "Demo: make this code expire", then enter the code.
- Add `taken@mail.example`, which is already in use.

## How to run it

Open `index.html` in a browser. There is nothing to install.

## How I used AI

I used Claude to research how Handshake handles this today, suggest the code approach, write the code and test it. The problem comes from my own account.

My rules for working with an agent:

- I review whether it followed my instructions.
- I check that it used my data well.
- I test the result myself. That helps me decide what to keep and what to throw away.

One AI output I kept, changed or threw out, and why:

- I kept the 6-digit code that Claude suggested in place of the confirmation link. After trying the prototype, I kept it because it solves the problem I ran into myself.

## One choice in the code

Everything on screen comes from one `state` object in `app.js`, and one `render()` function draws the page from it. An email's status shows up in several places, so keeping it in one spot stops them from disagreeing. The pretend server is separate, in `api.js`, so a real one could replace it without rewriting the screens.

## Assumptions

- The student is still logged in when they add the email.
- I don't know the cause inside Handshake. My guess is that the link needs a logged-in browser, so it fails when the email opens somewhere else. A Sacred Heart University support article for staff accounts describes a similar problem.
- A code that lasts 10 minutes and allows 5 tries is reasonable. A real version would enforce this on a server.
- The server is faked. No email is sent, and nothing typed leaves the browser. Refreshing starts over.
- The Settings pages are based on my own account page and screenshots in public university guides. The password boxes are drawn, so nobody can type into them. The font is a close match, not Handshake's own.

## How I'd tell if it works

Compare the share of students who add a personal email and confirm it within a day, with the link and with the code. I'd also watch support requests about lost access after graduation.
