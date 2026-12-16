import { profileService, DEFAULT_PROFILE } from '../services/profileService.js';
import { createAdminSidebar } from './sidebar.js';
import { toast } from '../components/toast.js';

export function createProfileManager() {
  const wrapper = document.createElement('div');
  wrapper.className = 'admin-layout';
  wrapper.id = 'admin-profile-manager';

  const sidebar = createAdminSidebar('profile');
  wrapper.appendChild(sidebar);

  const main = document.createElement('main');
  main.className = 'admin-main';
  main.innerHTML = `
    <div class="admin-header">
      <div>
        <h1 class="admin-header__title">Profile &amp; Resume</h1>
        <p class="admin-header__sub">Update your profile photo, resume PDF, descriptions, and contact details</p>
      </div>
      <div style="display:flex;gap:var(--space-3);flex-wrap:wrap;">
        <button type="button" class="btn btn-outline btn-sm" id="pm-go-skills">⚡ Manage Skills</button>
        <button type="submit" form="pm-form" class="btn btn-primary" id="pm-save-top">Save Changes</button>
      </div>
    </div>

    <form id="pm-form" class="pm-grid">
      <!-- Profile Photo -->
      <section class="admin-section pm-card">
        <div class="pm-card-head">
          <h2 class="admin-section__title">Profile Photo</h2>
          <button type="button" class="btn btn-ghost btn-sm" id="pm-reset-photo">Reset Default</button>
        </div>
        <div class="pm-photo-row">
          <div class="pm-photo-preview-wrap">
            <img id="pm-photo-preview" src="/profile.jpg" alt="Profile preview" class="pm-photo-preview"
                 onerror="this.style.opacity='0.25';" />
          </div>
          <div class="pm-photo-controls">
            <label class="btn btn-outline btn-sm pm-upload-label" for="pm-photo-file">
              Upload Photo (JPG / PNG / WebP)
              <input type="file" id="pm-photo-file" accept="image/*" hidden />
            </label>
            <div class="form-group" style="margin-top:var(--space-2);">
              <label class="form-label" for="pm-photo-url">Or Image URL</label>
              <input class="form-input" id="pm-photo-url" type="text" placeholder="/profile.jpg or https://..." />
            </div>
            <span class="pm-hint" id="pm-photo-status"></span>
          </div>
        </div>
      </section>

      <!-- Resume Upload -->
      <section class="admin-section pm-card">
        <div class="pm-card-head">
          <h2 class="admin-section__title">Resume (PDF)</h2>
          <button type="button" class="btn btn-ghost btn-sm" id="pm-reset-resume">Reset Default</button>
        </div>
        <div class="pm-resume-controls">
          <div style="display:flex;gap:var(--space-3);align-items:center;flex-wrap:wrap;">
            <label class="btn btn-outline btn-sm pm-upload-label" for="pm-resume-file">
              Upload Resume PDF
              <input type="file" id="pm-resume-file" accept=".pdf,application/pdf" hidden />
            </label>
            <a id="pm-resume-preview-link" href="/jayanth-resume.pdf" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
              Preview / Download Current
            </a>
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-resume-url">Or Resume URL</label>
            <input class="form-input" id="pm-resume-url" type="text" placeholder="/jayanth-resume.pdf or https://..." />
          </div>
          <span class="pm-hint" id="pm-resume-status"></span>
        </div>
      </section>

      <!-- Descriptions -->
      <section class="admin-section pm-card pm-card--full">
        <h2 class="admin-section__title" style="margin-bottom:var(--space-4);">Profile Descriptions</h2>
        <div class="pm-fields">
          <div class="form-group">
            <label class="form-label" for="pm-hero-subtitle">Hero Description</label>
            <textarea class="form-textarea" id="pm-hero-subtitle" rows="2"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-about-quote">Hero Approach Quote</label>
            <textarea class="form-textarea" id="pm-about-quote" rows="2"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-about-meta-quote">Hero Approach Sub-line</label>
            <input class="form-input" id="pm-about-meta-quote" type="text" />
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-about-bio1">About Bio — Paragraph 1</label>
            <textarea class="form-textarea" id="pm-about-bio1" rows="3"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-about-bio2">About Bio — Paragraph 2</label>
            <textarea class="form-textarea" id="pm-about-bio2" rows="3"></textarea>
          </div>
        </div>
      </section>

      <!-- Contact & Meta -->
      <section class="admin-section pm-card pm-card--full">
        <h2 class="admin-section__title" style="margin-bottom:var(--space-4);">Profile Metadata</h2>
        <div class="pm-meta-grid">
          <div class="form-group">
            <label class="form-label" for="pm-role">Role</label>
            <input class="form-input" id="pm-role" type="text" />
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-location">Location</label>
            <input class="form-input" id="pm-location" type="text" />
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-experience">Experience</label>
            <input class="form-input" id="pm-experience" type="text" />
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-email">Email</label>
            <input class="form-input" id="pm-email" type="email" />
          </div>
          <div class="form-group">
            <label class="form-label" for="pm-phone">Phone</label>
            <input class="form-input" id="pm-phone" type="text" />
          </div>
        </div>
      </section>

      <div class="pm-actions">
        <button type="submit" class="btn btn-primary" id="pm-save-bottom">Save Profile Changes</button>
      </div>
    </form>
  `;

  wrapper.appendChild(main);

  const style = document.createElement('style');
  style.textContent = `
    .pm-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--space-6);
    }

    .pm-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-xl);
      padding: var(--space-6);
      margin-bottom: 0;
    }

    .pm-card--full {
      grid-column: 1 / -1;
    }

    .pm-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-4);
    }

    .pm-photo-row {
      display: flex;
      gap: var(--space-5);
      align-items: center;
    }

    .pm-photo-preview-wrap {
      width: 96px;
      height: 108px;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-color);
      background: var(--bg-secondary);
      flex-shrink: 0;
    }

    .pm-photo-preview {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .pm-photo-controls,
    .pm-resume-controls {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      min-width: 0;
    }

    .pm-upload-label {
      width: fit-content;
      cursor: pointer;
    }

    .pm-hint {
      font-size: var(--fs-xs);
      color: var(--text-muted);
    }

    .pm-fields {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .pm-meta-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-4);
    }

    .pm-actions {
      grid-column: 1 / -1;
      display: flex;
      justify-content: flex-end;
    }

    @media (max-width: 900px) {
      .pm-grid { grid-template-columns: 1fr; }
      .pm-meta-grid { grid-template-columns: 1fr; }
      .pm-photo-row { flex-direction: column; align-items: flex-start; }
    }
  `;
  document.head.appendChild(style);

  return wrapper;
}

export async function initProfileManager(navigate) {
  const form = document.getElementById('pm-form');
  if (!form) return;

  const photoPreview = document.getElementById('pm-photo-preview');
  const photoUrlInput = document.getElementById('pm-photo-url');
  const photoFileInput = document.getElementById('pm-photo-file');
  const photoStatus = document.getElementById('pm-photo-status');
  const resetPhotoBtn = document.getElementById('pm-reset-photo');

  const resumeUrlInput = document.getElementById('pm-resume-url');
  const resumeFileInput = document.getElementById('pm-resume-file');
  const resumePreviewLink = document.getElementById('pm-resume-preview-link');
  const resumeStatus = document.getElementById('pm-resume-status');
  const resetResumeBtn = document.getElementById('pm-reset-resume');

  const heroSubtitleEl = document.getElementById('pm-hero-subtitle');
  const aboutQuoteEl = document.getElementById('pm-about-quote');
  const aboutMetaQuoteEl = document.getElementById('pm-about-meta-quote');
  const aboutBio1El = document.getElementById('pm-about-bio1');
  const aboutBio2El = document.getElementById('pm-about-bio2');

  const roleEl = document.getElementById('pm-role');
  const locationEl = document.getElementById('pm-location');
  const experienceEl = document.getElementById('pm-experience');
  const emailEl = document.getElementById('pm-email');
  const phoneEl = document.getElementById('pm-phone');

  const goSkillsBtn = document.getElementById('pm-go-skills');
  if (goSkillsBtn && navigate) {
    goSkillsBtn.addEventListener('click', () => navigate('skills'));
  }

  function applyValues(profile) {
    photoUrlInput.value = profile.profilePhoto || '';
    photoPreview.src = profile.profilePhoto || DEFAULT_PROFILE.profilePhoto;
    photoPreview.style.opacity = '1';

    resumeUrlInput.value = profile.resumeUrl || '';
    resumePreviewLink.href = profile.resumeUrl || DEFAULT_PROFILE.resumeUrl;

    heroSubtitleEl.value = profile.heroSubtitle || '';
    aboutQuoteEl.value = profile.aboutQuote || '';
    aboutMetaQuoteEl.value = profile.aboutMetaQuote || '';
    aboutBio1El.value = profile.aboutBio1 || '';
    aboutBio2El.value = profile.aboutBio2 || '';

    roleEl.value = profile.role || '';
    locationEl.value = profile.location || '';
    experienceEl.value = profile.experience || '';
    emailEl.value = profile.email || '';
    phoneEl.value = profile.phone || '';
  }

  const profile = await profileService.getProfile();
  applyValues(profile);

  photoUrlInput.addEventListener('input', () => {
    photoPreview.src = photoUrlInput.value.trim() || DEFAULT_PROFILE.profilePhoto;
    photoPreview.style.opacity = '1';
  });

  resumeUrlInput.addEventListener('input', () => {
    resumePreviewLink.href = resumeUrlInput.value.trim() || DEFAULT_PROFILE.resumeUrl;
  });

  photoFileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    photoStatus.textContent = 'Uploading photo...';
    try {
      const url = await profileService.uploadPhoto(file);
      if (url) {
        photoUrlInput.value = url;
        photoPreview.src = url;
        photoPreview.style.opacity = '1';
        photoStatus.textContent = `Uploaded: ${file.name}`;
        toast.success('Photo uploaded! Click Save Changes to apply.');
      }
    } catch {
      photoStatus.textContent = 'Upload failed.';
      toast.error('Failed to upload photo');
    }
  });

  resumeFileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    resumeStatus.textContent = 'Uploading resume...';
    try {
      const url = await profileService.uploadResume(file);
      if (url) {
        resumeUrlInput.value = url;
        resumePreviewLink.href = url;
        resumeStatus.textContent = `Uploaded: ${file.name}`;
        toast.success('Resume uploaded! Click Save Changes to apply.');
      }
    } catch {
      resumeStatus.textContent = 'Upload failed.';
      toast.error('Failed to upload resume');
    }
  });

  resetPhotoBtn.addEventListener('click', () => {
    photoUrlInput.value = DEFAULT_PROFILE.profilePhoto;
    photoPreview.src = DEFAULT_PROFILE.profilePhoto;
    photoPreview.style.opacity = '1';
    photoStatus.textContent = 'Reset to default photo (save to apply).';
  });

  resetResumeBtn.addEventListener('click', () => {
    resumeUrlInput.value = DEFAULT_PROFILE.resumeUrl;
    resumePreviewLink.href = DEFAULT_PROFILE.resumeUrl;
    resumeStatus.textContent = 'Reset to default resume (save to apply).';
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveBtns = [document.getElementById('pm-save-top'), document.getElementById('pm-save-bottom')];
    saveBtns.forEach(b => { if (b) b.disabled = true; });

    try {
      await profileService.saveProfile({
        profilePhoto: photoUrlInput.value.trim() || DEFAULT_PROFILE.profilePhoto,
        resumeUrl: resumeUrlInput.value.trim() || DEFAULT_PROFILE.resumeUrl,
        heroSubtitle: heroSubtitleEl.value.trim() || DEFAULT_PROFILE.heroSubtitle,
        aboutQuote: aboutQuoteEl.value.trim() || DEFAULT_PROFILE.aboutQuote,
        aboutMetaQuote: aboutMetaQuoteEl.value.trim() || DEFAULT_PROFILE.aboutMetaQuote,
        aboutBio1: aboutBio1El.value.trim() || DEFAULT_PROFILE.aboutBio1,
        aboutBio2: aboutBio2El.value.trim() || DEFAULT_PROFILE.aboutBio2,
        role: roleEl.value.trim() || DEFAULT_PROFILE.role,
        location: locationEl.value.trim() || DEFAULT_PROFILE.location,
        experience: experienceEl.value.trim() || DEFAULT_PROFILE.experience,
        email: emailEl.value.trim() || DEFAULT_PROFILE.email,
        phone: phoneEl.value.trim() || DEFAULT_PROFILE.phone,
      });
      toast.success('Profile settings saved!');
    } catch {
      toast.error('Failed to save profile settings');
    } finally {
      saveBtns.forEach(b => { if (b) b.disabled = false; });
    }
  });
}
