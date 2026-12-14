# Playwright E-commerce Automation Framework

A production-style test automation framework designed to validate critical e-commerce business workflows using Playwright and TypeScript.

## Business Objective

Reduce manual regression effort, identify critical functional defects early and provide reliable automated feedback for software releases.

## Key Features

- Reusable Page Object Model architecture
- Custom Playwright fixtures
- Environment-based configuration
- Cross-browser execution
- Smoke and regression test tagging
- Parallel execution
- Failure screenshots, videos and traces
- HTML execution reporting

## Technology Stack

Playwright | TypeScript | Node.js | GitHub Actions

## Getting Started

1. Clone the repository.
2. Install dependencies using `npm ci`.
3. Install browsers using `npx playwright install`.
4. Copy `.env.example` to `.env`.
5. Execute tests using `npm test`.

## Execution Commands

| Command | Purpose |
|---|---|
| npm test | Execute all tests |
| npm run test:smoke | Execute smoke tests |
| npm run test:regression | Execute regression tests |
| npm run test:chromium | Execute Chromium tests |
| npm run report | View execution report |
| npm run typecheck | Validate TypeScript |

## Current Test Coverage

- Successful customer authentication
- Locked account authentication validation

## Upcoming Enhancements

- Shopping cart and checkout workflows
- API automation
- Test data management
- Network interception and mocking
- CI/CD validation
- Comprehensive test documentation

## About This Project

This independent portfolio project demonstrates a maintainable automation solution suitable for e-commerce applications and small to medium-sized software development teams.

The application under test is SauceDemo, a publicly available demonstration application. This project is not affiliated with its owners.