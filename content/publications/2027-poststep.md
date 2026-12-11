---
title: "Post-Step: Reviving TDX Single-Stepping using Posted Interrupts"
date: 2027-03-22
publishDate: 2026-12-11
authors:
  - "Roland Czerny"
  - "Fabian Rauscher"
  - "Daniel Gruss"
venue: "NDSS 2027"
links:
  pdf: ""
  doi: ""
cite: |
  @inproceedings{Czerny2027PostStep,
    title={{Post-Step: Reviving TDX Single-Stepping using Posted Interrupts}},
    author={Czerny, Roland and Rauscher, Fabian and Gruss, Daniel},
    booktitle={NDSS},
    year={2027},
  }
---

The ability to single-step trusted execution environments (TEEs) is extremely powerful for building attacks, as it provides an attacker with precise control over the execution speed of a victim. While TEEs do not directly support it for security reasons, prior work demonstrated that external interrupts can be abused to implement reliable single-stepping. This led to currently working primitives for Intel SGX, AMD SEV-SNP, and ARM TrustZone-M. Consequently, Intel includes a mitigation against single-stepping in TDX. While there have been bypasses in the past with TDXdown and TDXploit, they have both been mitigated upon publication. Currently, there exists no primitive that allows a malicious host to single-step TDX.

In this paper, we present Post-Step, a novel single-stepping technique that completely bypasses the TDX single-stepping mitigation, reviving single-stepping on TDX with an accuracy of >99.95 %. Unlike prior work, Post-Step does not rely on forced VM exits from external interrupts. Instead, it delays a posted interrupt until the target application has executed a single instruction, forcing the TD to handle it and consequently causing a VM exit. Unlike all previous bypasses, Post-Step is likely to remain unmitigated, as it falls outside the scope of the existing mitigation, making it a powerful technique as a base for future attacks. Post-Step also reveals which instruction types a TD executes by observing the single-step latency. With Post-Step we are able to extract 97.0 % of TOTP secrets from a single trace, an OpenSSL ECDSA private key from 300&nbsp;000 signatures, and ML-KEM session keys from a single decapsulation with a 99.55 % success rate. To demonstrate how Post-Step can be used to make existing techniques significantly more powerful, we combine it with Flush+Flush. We recover the full encryption keys of the AES-128 T-table, Camellia, ARIA, and SM4 implementations in OpenSSL, each from less than 24 encryptions. We discuss potential mitigations and the difficulty of fast attack detection and mitigation when running normal user-space applications in the TD. Finally, we propose a software mitigation that users can deploy right now, by masking interrupts during application execution and automatically inserting software interrupts at selected locations to create controlled interrupt delivery points. Due to the additional switch to kernel mode required at every interrupt window, this increases the runtime of SPEC CPU 2017 by a factor of 139. We conclude that further mitigations against single-stepping on Intel TDX are necessary.
