# SecureCredit — Federated Credit Scoring System

> A privacy-preserving credit scoring system powered by Federated Learning, enabling collaborative model training across financial institutions without sharing sensitive data.

**Live Demo**: [sec-credit-37yk.vercel.app](https://sec-credit-37yk.vercel.app/)

## Project Overview

SecureCredit explores how **Federated Learning (FL)** can solve a critical challenge in the financial industry: building accurate credit scoring models while keeping customer data private and compliant with regulations like GDPR and China's PIPL.

Traditional credit scoring requires centralizing sensitive financial data from multiple banks into one location — a major privacy and regulatory risk. SecureCredit takes a different approach: each institution trains models locally, and only encrypted model parameters are shared for aggregation. The result is a collaborative model that performs competitively with centralized approaches, while data never leaves institutional boundaries.

### Key Highlights

- **Privacy-First Architecture**: Raw financial data stays local. Only model gradients/parameters are communicated, with differential privacy (DP-SGD) providing formal privacy guarantees.
- **Federated Learning Pipeline**: Built on the Flower framework, supporting horizontal FL with FedAvg aggregation across simulated multi-bank environments.
- **Production-Oriented Design**: From research prototype to deployment — covering model versioning, fairness auditing (SHAP-based explainability), and regulatory compliance documentation.
- **Competitive Performance**: Federated models achieve within 3–5% of centralized baselines on AUC, KS, and F1 metrics, demonstrating a viable privacy-utility trade-off.

## Research Context

This project is part of an ongoing research effort at the intersection of **Federated Learning** and **Financial AI**, conducted under the supervision of Prof. Shen Fanfan at Nanjing Audit University. The research focuses on:

- Horizontal and vertical federated learning for cross-institutional credit assessment
- Privacy-preserving computation (differential privacy, secure aggregation)
- Non-IID data handling in heterogeneous financial data distributions
- Model fairness and explainability in automated credit decisions

## Roadmap

| Version | Status | Description |
|---------|--------|-------------|
| v0.1 | Completed | Literature review + centralized baselines (Logistic Regression, XGBoost) |
| v0.5 | Completed | Horizontal FL prototype with Flower (FedAvg, 3-client setup) |
| v1.0 | Planned | Vertical FL with FATE framework + SecureBoost |
| v1.5 | Planned | Differential privacy integration + privacy budget analysis |
| v2.0 | **Current** | Non-IID handling (FedProx) + personalization layers |
| v2.5 | Planned | Fairness auditing + SHAP-based explainability |
| v3.0 | Planned | Full production pipeline with compliance documentation |

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Federated Learning | Flower, PySyft, DP-SGD |
| Machine Learning | PyTorch, XGBoost, scikit-learn, SHAP |
| Backend | FastAPI, PostgreSQL, Docker |
| Showcase Website | Next.js 15, TypeScript, Tailwind CSS 4 |

## Showcase Website

This repository contains the project showcase website, built to document research progress and present the project to potential collaborators and employers.

**Features**: Dark glassmorphism UI, scroll-triggered animations (zero JS animation libraries), MDX-powered research notes, responsive design, dark/light theme toggle.

### Local Development

```bash
npm install
npm run dev
```

### Adding Content

- **Research notes**: Add `.mdx` files to `content/research/`
- **Timeline milestones**: Edit `content/timeline.json`
- **Tech stack**: Edit `content/techstack.json`
- **Experiment data**: Edit `content/experiments.json`

No code changes needed — just add data files and redeploy.

## Contact

- GitHub: [Zhongrui-CHEN-0830](https://github.com/Zhongrui-CHEN-0830)

## License

MIT
