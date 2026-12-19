---
title: "Introducing QuantumOps: CI/CD for quantum code, with post-quantum crypto checks for your AWS Terraform"
description: "QuantumOps is an open-source CLI, GitHub Actions gate and Claude plugin. It tests Qiskit circuits, catches circuit-cost regressions in pull requests, and flags quantum-vulnerable crypto in code and Terraform."
date: 2026-12-15
kind: Project notes
project: quantumops
tags: [Quantum, DevOps, Post-quantum cryptography, AWS, Claude]
---

I’ve just released **QuantumOps**, now live on the Claude plugin marketplace (plugin version 0.2.5). It’s an open-source tool that brings the DevOps habits we take for granted (tests on every push, a gate on every pull request, a baseline that only moves when someone reviews it) to two places that usually don’t have them:

1. **Quantum code.** Qiskit circuits get edited like any other code, but nobody notices when a change quietly doubles the number of two-qubit gates.
2. **Post-quantum readiness.** Most teams know RSA and elliptic-curve crypto will have to go eventually. Few know *where* it sits in their code and infrastructure today.

You can use it three ways: as a Python CLI (`qops`), as a GitHub Actions gate on pull requests, or as a Claude plugin that explains the results.

## Why circuits need a CI gate

On real quantum hardware, every gate adds noise, and **two-qubit gates are the noisiest**. A refactor that looks harmless in a diff can make a circuit deeper and less reliable once it’s compiled for a device.

QuantumOps compiles (“transpiles”) each circuit for a fixed, simulated 5-qubit backend with fixed seeds, so the numbers only change when the circuit (or Qiskit) changes. For each circuit it records:

- **depth**: the longest chain of operations
- **two_qubit_gates**: the expensive, noisy ones
- **size**: the total number of gates
- **width**: the number of qubits actually used

It also runs each circuit on a seeded simulator and checks the results against the distribution you expect, measured as total variation distance against a tolerance.

## How the gate decides

| Result | When |
|---|---|
| **fail** | a simulator test misses its expected distribution, or a metric grows more than 25% |
| **warn** | a metric grows more than 10%, a regression was accepted, or there are high or medium crypto findings |
| **pass** | none of the above |

Both thresholds can be changed in `qops.yaml`. If a regression is deliberate, add the `accept-regression` label to the PR: metric failures become warnings, but failing simulator tests still fail.

The workflow runs like a normal release pipeline:

- **Every push:** run the simulator tests, measure the circuits and scan for vulnerable crypto.
- **Every pull request:** compare against `main`’s baseline, post one PR comment (updated on each push) and set a pass / warn / fail check.
- **Every merge to `main`:** the reviewed numbers become the new baseline, and a line is added to a history file for trend data. Both live on a separate `qops-data` branch, so the bot never pushes to a protected `main`.

## Post-quantum crypto checks, for any repo

The second half works even if you have never written a quantum circuit. `qops pqc-scan` looks for crypto that a future quantum computer could break, in both application code and AWS Terraform:

- **Code:** RSA and EC key generation, RSA/ECDSA signing, committed private keys, TLS 1.0/1.1, RSA SSH keys, RS/ES-signed JWTs.
- **AWS Terraform:** KMS keys with RSA or ECC specs (signing keys are high priority, and `ML_DSA_*` keys pass), load balancer TLS policies that allow TLS 1.0/1.1 or lack TLS 1.3, CloudFront and API Gateway minimum TLS versions, ACM certificate key types and `tls_private_key`.

Every finding comes with a suggested fix and a priority. **Long-lived signatures** come first: release artifacts or documents signed with RSA today may still need to be trusted in ten years. **Short-lived tokens** are low priority. For example, on the repo’s deliberately vulnerable demo files:

| Severity | Finding | Suggested fix |
|---|---|---|
| high | KMS signing key uses RSA or ECC | Create an ML-DSA key (`ML_DSA_65`) for new long-lived signatures |
| high | Load balancer TLS policy allows TLS 1.0/1.1 | Switch to a TLS 1.3 policy |
| medium | RSA key generation | ML-KEM for key establishment (hybrid with X25519 during migration), ML-DSA for signatures |
| info | JWT signed with RSA or ECDSA | Track for migration once your identity provider supports PQC signatures |

These are pattern matches, so a human confirms each one. In this first version they only warn. Set `pqc.fail_on: high` to make high findings block merges.

## What a run looks like

Here is `qops check` on the QuantumOps repo itself:

```text
QuantumOps: WARN
- PQC findings: 4 high, 3 medium

Simulator tests        bell  ghz  grover2  qft_roundtrip   all pass
Circuit metrics        no change against baseline (qft_roundtrip: depth 30, 12 two-qubit gates)
Post-quantum readiness 4 high, 3 medium, 2 info (from the deliberate demo files)
```

The same report is posted as a Markdown comment on the pull request.

## Where Claude fits in

QuantumOps is live on the Claude plugin marketplace, at version 0.2.5. The plugin has four commands:

- `/qops-init` sets up QuantumOps and the GitHub Actions gate in the current repo. It never overwrites files.
- `/qops-check` runs everything locally and explains the result in plain English.
- `/pqc-scan` runs the crypto and Terraform scan only, and lists fixes by priority.
- `/qops-summary` drafts a summary of the findings and trends for you to review.

I drew one hard line: **Python decides pass or fail; Claude only explains and writes.** The verdict comes from deterministic code with fixed seeds, so it’s reproducible and auditable. The plugin is told that every number it mentions must come from the report file. It never installs anything, and nothing leaves your machine. That’s the same principle I used in Zero Incident: let the model reason and explain, and keep the actions deterministic and scoped.

## Try it

```bash
pip install https://github.com/nimit708/quantumops/archive/refs/tags/v0.2.0.tar.gz

qops pqc-scan   # crypto + AWS Terraform scan, works on any repo
qops init       # adds qops.yaml, an example circuit and the GitHub Actions gate
qops check      # simulator tests + circuit metrics vs baseline + PQC scan
```

For the Claude plugin, find **QuantumOps** in Claude’s plugin marketplace, or add it straight from GitHub in Claude Code:

```text
/plugin marketplace add nimit708/quantumops
/plugin install quantumops@quantumops
```

## Set it up on your repo

`qops init` adds the config, an example circuit and the workflows, but the gate only works once GitHub is set up too. In order:

1. **Install the package first.** Run the `pip install` line above. The Claude plugin uses the `quantumops` package but never installs anything itself, so do this even if you only plan to use the plugin.
2. **Run `qops init`** in your repo root. It adds `qops.yaml`, an example circuit and the GitHub Actions workflows, and never overwrites existing files.
3. **Push to GitHub** and create a label named `accept-regression` (Issues → Labels → New label).
4. **Let the baseline workflow write.** Go to Settings → Actions → General → Workflow permissions and choose **Read and write permissions**, so merges can update the `qops-data` branch.
5. **Make the check required.** Protect your default branch (Settings → Branches, or Rules) and require the status check named **`check`** from QuantumOps CI. It runs on every pull request, so docs-only PRs can still merge.

### Add your own circuits

Put a file in `circuits/` that defines:

```python
NAME = "my_circuit"
EXPECTED = {"00": 0.5, "11": 0.5}   # outcome -> probability
TOLERANCE = 0.05                    # max total variation distance

def build() -> QuantumCircuit: ...
```

If there’s no `circuits/` folder, QuantumOps looks across the whole repo for any `.py` file that imports qiskit and defines `build()`, skipping `test_*` files. A circuit without `EXPECTED` is still measured, but its simulator test is skipped.

### Two more tips

- **Custom crypto rules:** add your own YAML rules and point `pqc.extra_rules_dir` in `qops.yaml` at their folder.
- **Delete `examples/`** if you copied the QuantumOps repo itself. Those files are deliberately vulnerable, so the demo always has findings.

## What’s next

On the roadmap for v2:

- a nightly, read-only scan of live AWS accounts, with drift against Terraform
- runs on real quantum hardware, behind an approval step and a budget
- Azure rules (Bicep and azurerm Terraform)
- a crypto inventory (CBOM) export

QuantumOps is MIT-licensed, and the code is on [GitHub](https://github.com/nimit708/quantumops). If you try it, or have rules you’d like added, I’d love to hear from you.
