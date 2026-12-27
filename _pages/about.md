---
permalink: /
title: "Bohan Zhang"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

I'm Bohan Zhang (baihuaDaDa), a senior studying computer science in the [ACM Honor Class](https://acm.sjtu.edu.cn) at [Zhiyuan College](https://zhiyuan.sjtu.edu.cn), [Shanghai Jiao Tong University](https://www.sjtu.edu.cn) (SJTU). I expect to graduate in June 2027.

I am currently working as a research intern at [HAN-Lab](https://hanlab.mit.edu/) of [MIT](https://mit.edu/), supervised by Dr. [Yukang Chen](https://yukangchen.com/) and Prof. [Song Han](https://hanlab.mit.edu/songhan), focusing on inference infrastructure of physical AI.

I am also working at SJTU System Wisdom Lab ([SysdomLab](https://chenc10.github.io/team/)), mentored by Prof. [Chen Chen](https://chenc10.github.io/), associate professor in [John Hopcroft Center for Computer Science](https://jhc.sjtu.edu.cn) at SJTU, focusing on agent for machine learning systems.

My research interests lie in **efficient systems for AI**, especially real-time inference for long-horizon video and physical AI, as well as storage and caching for AI. I currently focus on **agents for systems**, exploring how they can automatically build efficient, verifiable kernels, pipelines, and even entire systems.

## News

<dl class="timeline news">
  <dt>Latest</dt>
  <dd>Our paper <a href="#long-wam">Long-WAM</a> has been accepted at <strong>ICLR 2027</strong>.</dd>
  <dt>Dec 2026</dt>
  <dd>We released <a href="https://nvlabs.github.io/nanolize/">Nanolize</a>, a tool that simplifies codebases for coding agents.</dd>
  <dt>Nov 2026</dt>
  <dd>We posted our <a href="https://arxiv.org/abs/2611.06179">Chiron preprint</a> on cache management for AI workloads.</dd>
  <dt>Oct 2026</dt>
  <dd>We released <a href="https://nvlabs.github.io/LongLive/Long-WAM/">Long-WAM</a> for real-time robotic manipulation.</dd>
  <dt>May 2026</dt>
  <dd>We released <a href="https://github.com/NVlabs/LongLive">LongLive-2.0</a> for real-time long video generation.</dd>
  <dt>Aug 2023</dt>
  <dd>I joined the ACM Honor Class at SJTU.</dd>
</dl>

## Publications

{% include home-publications.html %}

## Personal Projects

### [Mini-SGLang](https://github.com/baihuaDaDa/Mini-SGLang)

A mini version of SGLang, which strips away numerous redundant complex features while retaining only the fundamental core algorithms like RadixAttention and a limited number of model supports such as Qwen3. It is currently undergoing further refinement and testing.

### [Mx Compiler](https://github.com/baihuaDaDa/Compiler-2024)

A Compiler from Mx language (which is a C++ & Java like language but simplified) to RV32I Assembly via LLVM-IR. Several optimizations have been implemented: Mem2Reg, Linear Scan Register Allocation, Global2Local, Function Inlining, Global Code Motion, Aggressive Dead Code Elimination.

### [RISC-V_32 CPU](https://github.com/baihuaDaDa/RISC-V_CPU_Arch-2024)

A Tomasulo RISC-V CPU with iCache and branch predictor with 2-bit saturating counter. The architecture design can be successfully implemented on FPGA board.

### [Distributed Hash Table](https://github.com/baihuaDaDa/DHT-2024)

Two distinct distributed hash table protocols are implemented in this project: Chord and Kademlia. Both protocols aim to provide efficient, scalable, and fault-tolerant systems for storing and retrieving (key, value) pairs across a distributed network of nodes.

## Internships & Teaching Services

### Research internships

<dl class="timeline">
  <dt>Nov 2025 <em>to</em> present</dt>
  <dd>Research Intern, <a href="https://hanlab.mit.edu/">HAN-Lab</a>, MIT</dd>
  <dt>Jun 2025 <em>to</em> present</dt>
  <dd>Undergraduate Research Intern, <a href="https://chenc10.github.io/team/">SysdomLab</a>, SJTU</dd>
</dl>

### Teaching assistant at SJTU

<dl class="timeline">
  <dt>Jul 2025 <em>to</em> Jan 2026</dt>
  <dd>Compiler Design Practice (CS2966)</dd>
  <dt>Feb 2025 <em>to</em> Jun 2025</dt>
  <dd>Data Structures (CS1951)</dd>
  <dt>Sep 2024 <em>to</em> Jan 2025</dt>
  <dd>Programming (CS1953)</dd>
</dl>

## Honors

<dl class="timeline">
  <dt>2026</dt>
  <dd>Zhiyuan Overseas Research Scholarship (full scholarship)</dd>
  <dt>2023 <em>to</em> 2026</dt>
  <dd>Zhiyuan Honors Scholarship (top 2% at SJTU)</dd>
</dl>
