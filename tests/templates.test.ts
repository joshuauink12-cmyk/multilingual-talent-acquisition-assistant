import { test, expect } from "vitest";
import { generate, initial, types, languages, tones } from "../src/templates";
const indexes = [0, 1, 2] as const;
const details = {
  candidate: "Zoë D’Ávila",
  company: "A&B <Studio>",
  job: "I+D $&",
  recruiter: "李",
  extra: "  14:30 UTC\nSão Paulo  ",
};
for (const type of types)
  for (const language of indexes)
    for (const tone of indexes) {
      test([type, languages[language], tones[tone]].join(" / "), () => {
        const { subject, body } = generate({ type, language, tone, details });
        for (const field of [details.company, details.job]) {
          expect(subject).toContain(field);
          expect(body).toContain(field);
        }
        expect(body.split("\n")[0]).toContain(details.candidate);
        expect(body).toContain(details.extra.trim());
        expect(body.endsWith(details.recruiter)).toBe(true);
        expect(body).not.toMatch(/undefined|null|\[|\]|\n\n\n/);
        expect(body).toContain(
          [
            ["Kind regards,", "Best regards,", "All the best,"],
            [
              "Atentamente,",
              "Un saludo,",
              type === "Rejection email" ? "Saludos," : "¡Saludos!",
            ],
            ["Atenciosamente,", "Um abraço,", "Abraços,"],
          ][language][tone],
        );
      });
    }
test("distinct content across all languages, tones and stages", () => {
  const bodies = types.flatMap((type) =>
    indexes.flatMap((language) =>
      indexes.map((tone) =>
        generate({ ...initial, language, tone, type })
          .body.split("\n\n")
          .slice(1, -1)
          .join(" "),
      ),
    ),
  );
  expect(new Set(bodies).size).toBe(54);
});
test("localized blanks and optional details", () => {
  for (const language of indexes) {
    const { subject, body } = generate({
      ...initial,
      language,
      details: {
        candidate: " ",
        job: "",
        company: "",
        extra: " ",
        recruiter: "",
      },
    });
    expect(subject).toContain(["[Job title]", "[Puesto]", "[Cargo]"][language]);
    expect(body.match(/\[/g)).toHaveLength(4);
    expect(body).not.toContain("\n\n\n");
  }
});
test("rejections avoid enthusiastic greetings and exclamation marks", () => {
  for (const language of indexes)
    for (const tone of indexes) {
      const { body } = generate({
        ...initial,
        language,
        tone,
        type: "Rejection email",
      });
      expect(body).not.toMatch(/[!¡]|Tudo bem|Hey /);
    }
});
