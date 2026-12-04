# Angular 22 template navigation

This small workspace exercises Go to Definition when the first file opened is
an external template. It also has two inline templates for comparison.
It uses the official Angular language server with strict template checking.

## Try it in Zed

1. With the Angular extension enabled, run `npm ci` in this directory using a
   Node version supported by Angular 22. Open **this directory** as the Zed
   project root so the extension can find the fixture's language server.
2. Start with all fixture tabs closed. Open `src/app.html` first, leaving
   `app.ts` closed. The fixture enables the Angular language server for HTML
   and TypeScript and leaves filename detection at its default.
3. Invoke **Go to Definition** inside each name in the table. Return to
   `app.html` between checks. Record the language shown for the HTML file and
   which targets Zed offers.
4. Open `src/app.ts`, leave its tab open, and repeat the HTML checks. Close
   that tab and repeat once more. The expected targets are the same in all
   three states.

| In `src/app.html` | Expected targets |
| --- | --- |
| `user-card` | The `UserCard` component in `card.ts`. |
| `appAccent` in `[appAccent]` | The `color` input and the `Accent` directive in `accent.ts`. The input has the public alias `appAccent`. |

For the inline comparison, open `src/controls.ts`. Inside `InlineExample`,
the bound `[appAccent]` has the same targets as the external binding. Inside
`OutsideScope`, the bare `appAccent` attribute has no Angular definition
because that component does not import the directive.

Related reports: [HTML-first navigation (#89)](https://github.com/nathansbradshaw/zed-angular/issues/89)
and [template filename detection (#86)](https://github.com/nathansbradshaw/zed-angular/issues/86).
