# Data-Sharing Risk Framework (DSRF)

**A toolkit for making data-sharing decisions that are explicit, consistent and non-arbitrary, so data can be shared at pace and protected equivalently wherever it goes.**

This repository is the home of the Data-Sharing Risk Framework. It holds the framework's documentation and the website that publishes it, and is the place to start if you want to understand the DSRF, apply it to your own data-sharing decisions, or help shape its guidance.

The framework is being developed by the National Security Digital Centre (NSDC) Data Interoperability Group (DIG).

## Why the DSRF exists

The way organisations make data-sharing decisions is critical to interoperability, for two reasons:

1. Data-sharing is often delayed, or doesn't happen, because it is difficult to make effective, compliant decisions at pace.
2. Data-sharing can't be automated unless decisions are structured and expressed in a way that can be translated into a common standard with shared meaning.

The DSRF addresses both. Decisions are expressed logically, in terms of the facts of a data-sharing situation, so they are quick to repeat and have a clear meaning that can be implemented in many environments and with different technical controls.

## Key ideas

| Concept | What it means |
| ------- | ------------- |
| **DUE-P factors** | Data, User, Environment and Purpose: the combination of parameters that affect data-sharing risk. |
| **ICE risks** | The general Impact, Compliance and Equity risks that may arise for any sharing decision. |
| **Risk-Relevant Characteristics (RRCs)** | Properties of the Data, Users, Environments or Purposes that are associated with ICE risk factors. |
| **Scenario** | A combination of DUE-P RRCs, with a full ICE risk profile, that defines a data-sharing context. |
| **Mitigations and Control Objectives** | How a risk is reduced, and the outcomes that must be achieved to do so, without specifying *how* they are achieved. |
| **Decision Pattern** | The reusable logic of a decision: a Scenario, its risks, the Mitigations required and the Control Objectives that unlock sharing. |
| **Decision Record** | The organisation-specific record of a decision, such as its justification, approvals and evidence. |

See the [glossary](docs/glossary/index.md) for full definitions.

## Documentation

### Introduction

Start here if you are new to the framework.

- [A Data-Sharing Risk Framework: share and protect your data at scale](docs/introduction/index.md)
- [What is a Data-Sharing Risk Framework?](docs/introduction/2-what-and-why.md)
- [How to build a DSRF](docs/introduction/3-build.md)
- [How will this benefit me?](docs/introduction/4-benefits.md)
- [How to put a DSRF into practice](docs/introduction/5-in-practice.md)

### Data model

How decisions are structured, and the elements that make up the framework.

- [Understanding the DSRF data model](docs/data-model/index.md)
- [The DSRF data model: core elements and relationships](docs/data-model/core-elements.md)

### Reference

- [Glossary](docs/glossary/index.md)

## Get involved

The NSDC is determining Best Current Practice principles for the DSRF, which will be used to create guidance and a standardised toolkit that non-experts can use.

Data and policy practitioners in the national security community and beyond are invited to apply the DSRF to their own data-sharing challenges as early adopters, and to share feedback to help shape that guidance.

Contact the Data Interoperability Group at [NSDC@dsit.gov.uk](mailto:NSDC@dsit.gov.uk) for further resources or to give feedback.

## The website

The documentation is published at **https://uk-gov-cyber.github.io/data-sharing-risk-framework/**. The website is built with [Docusaurus](https://docusaurus.io) and styled with the [GOV.UK Design System](https://design-system.service.gov.uk/).

### Publishing and previews

The site is deployed to GitHub Pages by [GitHub Actions](.github/workflows):

- **Every push to `main`** rebuilds and publishes the live site.
- **Every pull request** gets its own preview at `https://uk-gov-cyber.github.io/data-sharing-risk-framework/pr-preview/pr-<number>/`. A comment on the pull request links to it. The preview updates on each push and is removed when the pull request is closed. If the build fails, for example because of a broken link, the pull request check fails.

Both workflows publish to the `gh-pages` branch. Don't edit that branch by hand.

### Run it locally

You need [Node.js](https://nodejs.org/) 20 or later.

```sh
npm install
npm start
```

This starts a local server that reloads as you edit. To check the production build, including for broken links, run:

```sh
npm run build
```

### Repository structure

```
docs/                            The documentation, one folder per navigation tab
blog/                            Blog posts
src/pages/                       The landing page and other standalone pages
packages/docusaurus-theme-govuk/ The GOV.UK Design System theme
docusaurus.config.js             Site configuration, including the navigation
sidebars.js                      The pages listed in each tab
```

### Edit the documentation

Each folder in `docs` is a tab in the website's navigation:

| Folder              | Tab          |
| ------------------- | ------------ |
| `docs/introduction` | Introduction |
| `docs/data-model`   | Data model   |
| `docs/glossary`     | Glossary     |

- **Add a page** by adding a Markdown file to a folder. Set `sidebar_position` in its front matter to order it, and `sidebar_label` to change its name in the side navigation.
- **Move a page** to another tab by moving its file to that folder.
- **Add a tab** by creating a folder, adding a sidebar for it in `sidebars.js`, and adding a `docSidebar` item to `navbar.items` in `docusaurus.config.js`.
- **Write a blog post** by following [`blog/_README.md`](blog/_README.md).

### The GOV.UK theme

The site's look and feel comes from [`packages/docusaurus-theme-govuk`](packages/docusaurus-theme-govuk), a self-contained Docusaurus theme that other Docusaurus sites can reuse. See its [README](packages/docusaurus-theme-govuk/README.md) for how to install and configure it.

### Dependency overrides

`package.json` uses `overrides` to force patched versions of `tinypool`, `serialize-javascript` and `uuid`, which Docusaurus 3.10.2 depends on at versions with known vulnerabilities. When you upgrade Docusaurus, remove the overrides and run `npm audit`. If the new version depends on patched versions, the overrides are no longer needed.

## Licence

All code in this repository is released under the [MIT licence](./LICENSE).

The documentation and other resources are [Copyright (c) 2026 Crown Copyright (Department of Digital, Culture, Media & Sport)](http://www.nationalarchives.gov.uk/information-management/re-using-public-sector-information/copyright-and-re-use/crown-copyright/) and available under the terms of the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
