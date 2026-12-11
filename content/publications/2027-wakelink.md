---
title: "Wake+Link: Cross-Service Account Linking on Mobile Devices via Wake-State Side Channel"
date: 2027-08-11
publishDate: 2026-12-11
authors:
  - "Roland Czerny"
  - "Simone Franza"
  - "Gabriel K. Gegenhuber"
  - "Stefan Gast"
  - "Florian Draschbacher"
  - "Xhulio Sulçe"
  - "Daniel Gruss"
  - "Johanna Ullrich"
venue: "USENIX Security 2027"
links:
  pdf: ""
  doi: ""
cite: |
  @inproceedings{Czerny2027WakeLink,
    title={{Wake+Link: Cross-Service Account Linking on Mobile Devices via Wake-State Side Channel}},
    author={Czerny, Roland and Franza, Simone and Gegenhuber, Gabriel K. and Gast, Stefan and Draschbacher, Florian and Sul{\c{c}}e, Xhulio and Gruss, Daniel and Ullrich, Johanna},
    booktitle={USENIX Security},
    year={2027},
  }
---

Billions of users rely on smartphones for daily communication. Many services let users choose different identifiers, e.g., an email address for iMessage, a username on Signal, or a secondary phone number on WhatsApp, so users assume such accounts are unlinkable. Prior work links accounts by comparing public profile attributes, content, or contact lists.

In this paper, we present Wake+Link, a message-delivery timing side-channel attack that links accounts across services without attacker-visible profile information or user content, by exploiting smartphone power-saving states. The attacker sends probe messages on one service, spaced so the device returns to a power-saving state, and measures their delivery latency. Shortly before selected probes, the attacker sends a wakeup message on the second service. If latencies repeatedly drop, both accounts are active on the same device.

On 5 Android and iOS devices, silent probes and wakeups in Signal, WhatsApp, and iMessage link accounts in 33.75 min with F1 scores of 87 % to 100 %, without the victim noticing. Visible wakeups from email, password resets, and social platforms reach 82 % to 100 % F1 on iOS, and reveal registration with a service, e.g., a dating website. On a personal iPhone in regular use, an attacker can detect whether the device is in a power-saving state and link the accounts with an F1 score of 93 % over two 24 h runs.

We conclude that disparate identifiers do not separate accounts on devices that reveal their wake state through message delivery timing, even with end-to-end encryption and the recommended security precautions.
