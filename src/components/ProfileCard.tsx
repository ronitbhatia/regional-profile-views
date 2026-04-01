import type { ProfileVersion } from "../data/profiles";
import { REGION_LABELS, type RegionCode } from "../data/profiles";

type Props = {
  profile: ProfileVersion;
  active?: boolean;
  compact?: boolean;
};

export function ProfileCard({ profile, active, compact }: Props) {
  const code = profile.region as RegionCode;
  const label = REGION_LABELS[code];

  return (
    <article
      className={`profile-card profile-card--${code} ${active ? "profile-card--active" : ""} ${compact ? "profile-card--compact" : ""}`}
      data-region={code}
    >
      <div className="profile-card__banner" />
      <div className="profile-card__body">
        <div className="profile-card__avatar" aria-hidden>
          JD
        </div>
        <div className="profile-card__badge" title={`Profile version: ${label}`}>
          <span className="profile-card__badge-flag" aria-hidden>
            {code === "US" ? "🇺🇸" : "🇬🇧"}
          </span>
          {label} version
        </div>
        <h2 className="profile-card__name">Jordan Doe</h2>
        <p className="profile-card__headline">{profile.headline}</p>
        <p className="profile-card__location">{profile.location}</p>
        <p className="profile-card__open-to">{profile.openTo}</p>

        <div className="profile-card__emphasis" aria-label="Market emphasis for this version">
          <span className="profile-card__emphasis-label">This version emphasizes</span>
          <ul className="profile-card__emphasis-list">
            {profile.marketEmphasis.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <hr className="profile-card__rule" />
        <h3 className="profile-card__section-title">About</h3>
        <p className="profile-card__muted">{profile.about}</p>
        <h3 className="profile-card__section-title">Experience</h3>
        <ul className="profile-card__exp-list">
          {profile.experiences.map((ex) => (
            <li key={ex.title + ex.company} className="profile-card__exp-item">
              <strong className="profile-card__exp-title">{ex.title}</strong>
              <span className="profile-card__exp-meta">
                {ex.company} · {ex.period}
              </span>
              <p className="profile-card__exp-desc">{ex.description}</p>
            </li>
          ))}
        </ul>
        <h3 className="profile-card__section-title">Skills</h3>
        <div className="profile-card__skills">
          {profile.skills.map((s) => (
            <span key={s} className="profile-card__skill">
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
