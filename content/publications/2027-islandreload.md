---
title: "Island+Reload: Cache Attacks across Core Types on Hybrid Intel Processors"
date: 2027-01-25
publishDate: 2026-12-11
authors:
  - "Roland Czerny"
  - "Josef Lanzinger"
  - "Fabian Rauscher"
  - "Daniel Gruss"
venue: "uASC 2027"
links:
  pdf: ""
  doi: ""
cite: |
  @inproceedings{Czerny2027IslandReload,
    title={{Island+Reload: Cache Attacks across Core Types on Hybrid Intel Processors}},
    author={Czerny, Roland and Lanzinger, Josef and Rauscher, Fabian and Gruss, Daniel},
    booktitle={uASC},
    year={2027},
  }
---

Modern Intel CPUs combine a few powerful P-cores with many small E-cores to offer high single-core performance for some workloads while still providing a large core count for applications that need them. With the recent Meteor Lake architecture, Intel introduced a “Low Power Island” of LP E-cores, which do not share a last-level cache with the other cores and run background tasks while the other cores stay powered down, improving battery life in mobile systems. Without a shared cache, coherence between cores becomes significantly more complex, potentially introducing new timing variations that an attacker can exploit.

In this paper, we introduce Island+Reload, a cross-core cache side-channel attack on recent Intel mobile CPUs that does not require a shared cache. Even in a highly restricted environment such as from a browser running in a VM on a CPU core that shares no cache with the victim, Island+Reload can perform a first-round attack on an AES T-table implementation, recovering the upper nibble of each encryption key byte after only 652&nbsp;325 encryptions. Island+Reload exploits what is likely an extremely inefficient edge case in the coherency protocol of these new Intel CPUs. Memory fetched by an LP E-core after it has been cached on another core significantly slows down future memory accesses, making them even slower than DRAM. This effect allows an attacker to monitor the victim’s memory accesses to shared memory, e.g., shared libraries or deduplicated pages. A native covert channel using Island+Reload achieves a true capacity of up to 613.7 kbit/s. Even from a browser, where clflush is not available (i.e., no Flush+Reload) and sender and receiver share no cache (i.e., no Prime+Probe), Island+Reload can leak at up to 1&nbsp;209 bit/s. Finally, we show that Island+Reload can not only be used to transmit data, but also to extend the speculation window of Spectre-PHT attacks by up to 2.68 times compared to a flushed branch operand.
