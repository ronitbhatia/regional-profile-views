import type { ReactNode } from "react";
import { PROFILES, REGION_LABELS } from "../data/profiles";

function DiffCell({
  children,
  differs,
}: {
  children: ReactNode;
  differs: boolean;
}) {
  return (
    <td className={`diff-table__cell ${differs ? "diff-table__cell--diff" : ""}`}>{children}</td>
  );
}

export function ProfileDiff() {
  const us = PROFILES.US;
  const uk = PROFILES.UK;

  const skillsDiff =
    us.skills.length !== uk.skills.length ||
    us.skills.some((s, i) => s !== uk.skills[i]);

  const headlineDiff = us.headline !== uk.headline;
  const locationDiff = us.location !== uk.location;
  const openToDiff = us.openTo !== uk.openTo;
  const emphasisDiff =
    us.marketEmphasis.length !== uk.marketEmphasis.length ||
    us.marketEmphasis.some((x, i) => x !== uk.marketEmphasis[i]);
  const aboutDiff = us.about !== uk.about;

  return (
    <div className="diff-wrap">
      <p className="diff-intro">
        Yellow highlights show where copy differs for localization. The same person and employment
        timeline are assumed; bullets and company labels reflect regional emphasis (for example entity
        name or regulatory angle), not invented jobs. A real product would tie this to a single verified
        experience record.
      </p>
      <div className="diff-table-scroll">
        <table className="diff-table">
          <thead>
            <tr>
              <th className="diff-table__th diff-table__th--field">Field</th>
              <th className="diff-table__th">
                <span className="diff-table__th-flag" aria-hidden>
                  🇺🇸
                </span>{" "}
                {REGION_LABELS.US}
              </th>
              <th className="diff-table__th">
                <span className="diff-table__th-flag" aria-hidden>
                  🇬🇧
                </span>{" "}
                {REGION_LABELS.UK}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="diff-table__field">Headline</td>
              <DiffCell differs={headlineDiff}>{us.headline}</DiffCell>
              <DiffCell differs={headlineDiff}>{uk.headline}</DiffCell>
            </tr>
            <tr>
              <td className="diff-table__field">Location</td>
              <DiffCell differs={locationDiff}>{us.location}</DiffCell>
              <DiffCell differs={locationDiff}>{uk.location}</DiffCell>
            </tr>
            <tr>
              <td className="diff-table__field">Open to</td>
              <DiffCell differs={openToDiff}>{us.openTo}</DiffCell>
              <DiffCell differs={openToDiff}>{uk.openTo}</DiffCell>
            </tr>
            <tr>
              <td className="diff-table__field">Market emphasis</td>
              <DiffCell differs={emphasisDiff}>
                <ul className="diff-table__ul">
                  {us.marketEmphasis.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </DiffCell>
              <DiffCell differs={emphasisDiff}>
                <ul className="diff-table__ul">
                  {uk.marketEmphasis.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </DiffCell>
            </tr>
            <tr>
              <td className="diff-table__field">About</td>
              <DiffCell differs={aboutDiff}>{us.about}</DiffCell>
              <DiffCell differs={aboutDiff}>{uk.about}</DiffCell>
            </tr>
            {us.experiences.map((ex, i) => {
              const exUk = uk.experiences[i];
              const rowDiff =
                ex.title !== exUk?.title ||
                ex.company !== exUk?.company ||
                ex.description !== exUk?.description;
              return (
                <tr key={`exp-${i}`}>
                  <td className="diff-table__field">Experience {i + 1}</td>
                  <DiffCell differs={!!rowDiff}>
                    <strong>{ex.title}</strong>
                    <br />
                    <span className="diff-table__sub">{ex.company}</span>
                    <br />
                    <span className="diff-table__body">{ex.description}</span>
                  </DiffCell>
                  <DiffCell differs={!!rowDiff}>
                    <strong>{exUk?.title}</strong>
                    <br />
                    <span className="diff-table__sub">{exUk?.company}</span>
                    <br />
                    <span className="diff-table__body">{exUk?.description}</span>
                  </DiffCell>
                </tr>
              );
            })}
            <tr>
              <td className="diff-table__field">Skills</td>
              <DiffCell differs={skillsDiff}>
                <div className="diff-table__skills">
                  {us.skills.map((s) => (
                    <span key={s} className="profile-card__skill">
                      {s}
                    </span>
                  ))}
                </div>
              </DiffCell>
              <DiffCell differs={skillsDiff}>
                <div className="diff-table__skills">
                  {uk.skills.map((s) => (
                    <span key={s} className="profile-card__skill">
                      {s}
                    </span>
                  ))}
                </div>
              </DiffCell>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
