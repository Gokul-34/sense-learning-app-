import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { AVATAR_GRADIENTS, DEFAULT_PROFILE } from "../data/courses";

export default function ProfileModal() {
  const {
    profile,
    saveProfile,
    logActivity,
    showToast,
    profileModalOpen,
    setProfileModalOpen
  } = useApp();

  const [name, setName] = useState(profile.name);
  const [role, setRole] = useState(profile.role);
  const [email, setEmail] = useState(profile.email);
  const [avatarGradient, setAvatarGradient] = useState(profile.avatarGradient);

  useEffect(() => {
    if (profileModalOpen) {
      setName(profile.name);
      setRole(profile.role);
      setEmail(profile.email);
      setAvatarGradient(profile.avatarGradient);
    }
  }, [profileModalOpen, profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextName = name.trim() || DEFAULT_PROFILE.name;
    const nextRole = role.trim() || DEFAULT_PROFILE.role;
    const nextEmail = email.trim() || DEFAULT_PROFILE.email;
    saveProfile({
      name: nextName,
      role: nextRole,
      email: nextEmail,
      avatarGradient,
      signedIn: true
    });
    logActivity(`Updated profile settings (${nextName})`);
    showToast("Profile updated successfully!", "success");
    setProfileModalOpen(false);
  };

  return (
    <div
      id="sense-profile-modal"
      className={`sense-modal-backdrop ${profileModalOpen ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sense-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setProfileModalOpen(false);
      }}
    >
      <div className="sense-modal-card">
        <div className="sense-modal-header">
          <h3 id="sense-modal-title" className="h5 mb-0 fw-bold">
            Learner Profile
          </h3>
          <button
            type="button"
            className="sense-modal-close"
            id="sense-modal-close"
            aria-label="Close modal"
            onClick={() => setProfileModalOpen(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form id="sense-profile-form" onSubmit={handleSubmit}>
          <div className="p-4 d-flex flex-column gap-3">
            <div>
              <label htmlFor="profile-name-input" className="form-label fw-semibold small">
                Full Name
              </label>
              <input
                id="profile-name-input"
                className="form-control"
                type="text"
                required
                maxLength={40}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="profile-role-input" className="form-label fw-semibold small">
                Learning Title / Role
              </label>
              <input
                id="profile-role-input"
                className="form-control"
                type="text"
                required
                maxLength={40}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="profile-email-input" className="form-label fw-semibold small">
                Email
              </label>
              <input
                id="profile-email-input"
                className="form-control"
                type="email"
                required
                maxLength={60}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="form-label fw-semibold small d-block">Avatar Accent</label>
              <div className="color-swatches" id="profile-color-swatches">
                {AVATAR_GRADIENTS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`color-swatch ${avatarGradient === g.value ? "active" : ""}`}
                    style={{ background: g.value }}
                    title={g.label}
                    aria-label={g.label}
                    onClick={() => setAvatarGradient(g.value)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="px-4 pb-4 d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-outline"
              id="sense-modal-cancel"
              onClick={() => setProfileModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
