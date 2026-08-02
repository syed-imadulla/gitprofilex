# GitProfileX v0.1.0-beta Public Release Checklist

Before officially announcing the open-source repository on GitHub and Twitter, please ensure the following repository settings and community guidelines are established.

## 1. Repository Settings ⚙️
- [ ] **Visibility**: Ensure the repository is set to Public.
- [ ] **Features**: Enable Issues, Discussions, and Projects.
- [ ] **Wiki**: Disable Wiki (Use `docs/` or `README.md` instead).
- [ ] **Merge Button**: Allow Squash Merging only.
- [ ] **Automatically delete head branches**: Enable.

## 2. Branch Protection Rules 🛡️
- [ ] **Branch**: `main`
- [ ] **Require a pull request before merging**: Enable.
- [ ] **Require approvals**: Set to at least 1.
- [ ] **Require status checks to pass before merging**:
    - `build`
    - `test`
    - `lint`
    - `analyze (javascript)` (CodeQL)
- [ ] **Do not allow bypassing the above settings**: Enable.

## 3. Community Standards 👥
- [ ] **Code of Conduct**: Add a `CODE_OF_CONDUCT.md`. (Recommended: Contributor Covenant)
- [ ] **License**: Ensure `LICENSE` file is present (e.g., MIT).
- [ ] **Contributing Guide**: Verify `CONTRIBUTING.md` is up to date.
- [ ] **Security Policy**: Add a `SECURITY.md` detailing how to report vulnerabilities.
- [ ] **Funding**: Add a `FUNDING.yml` in `.github/` to accept sponsorships.

## 4. Issue and PR Templates 📝
- [ ] **Bug Report**: Create `.github/ISSUE_TEMPLATE/bug_report.md`
- [ ] **Feature Request**: Create `.github/ISSUE_TEMPLATE/feature_request.md`
- [ ] **Plugin Idea**: Create `.github/ISSUE_TEMPLATE/plugin_idea.md`
- [ ] **PR Template**: Create `.github/pull_request_template.md`

## 5. Discoverability 🔍
- [ ] **Topics**: Add relevant topics (e.g., `github-profile`, `svg`, `stats`, `react`, `typescript`, `monorepo`).
- [ ] **Description**: Add a catchy, concise description and website link (to the Vercel Playground or docs).
- [ ] **Social Preview**: Upload a high-quality `social-preview.png` via Settings -> Options.

## 6. Final Launch Checks 🚀
- [ ] Vercel deployment is active and linked to a custom domain.
- [ ] GitHub Actions are passing on `main`.
- [ ] Write the v0.1.0-beta GitHub Release notes.
