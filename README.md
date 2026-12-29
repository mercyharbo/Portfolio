# Afolabi Ridwan Damilare · Frontend engineering portfolio

[Live portfolio](https://www.codewithmercy.codes) · [Selected work](https://www.codewithmercy.codes/work) · [LinkedIn](https://www.linkedin.com/in/codewithmercy1/)

My portfolio pairs product screenshots with engineering decisions. The [SwiftLink case study](https://www.codewithmercy.codes/work/swiftlink) covers payment reconciliation, while [Leban Street](https://www.codewithmercy.codes/work/leban-street) follows an order from checkout to the kitchen.

Built with Next.js App Router, React, TypeScript, Tailwind CSS and GSAP. Project content lives in the repository, so you can browse the work locally without a CMS account.

## How the work pages fit together

| To change | Start here |
| --- | --- |
| Project descriptions, links, technologies and images | [Project data](src/data/projects.json) |
| Engineering decisions and project narratives | [Project stories](src/data/project-stories.ts) |
| Which projects appear first | [Project selection](src/lib/projects.ts) |
| Individual case study layouts | [Work routes](src/app/work) |

## Run locally

Use Node.js 22.18 or later. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For email delivery, set `RESEND_API_KEY` and `CONTACT_EMAIL` in `.env.local`. Set `RESEND_FROM_EMAIL` to override the default sender. Restart the server after changing configuration.

## Test the contact form without sending email

The [request helper](src/lib/contact-request.ts) accepts a replacement for `fetch`. The [tests](tests/contact-request.test.mjs) use this to check the POST payload, a server rejection, a non-JSON error and a retry with the original message after a network failure. No Resend credentials are needed for these tests.

```sh
node --test tests/contact-request.test.mjs
npm run lint
npm run build
```

The [server route](src/app/api/send/route.ts) handles delivery separately. The tests exercise the client request and response handling only.

## License

This project is licensed under the MIT License.
