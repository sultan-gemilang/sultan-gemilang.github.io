---
title: "Running a language model on an 8 GB board"
topic: "Edge AI"
summary: "What fits in shared memory, and what to hold still while you measure."
date: 2026-12-31
sample: true
section: project
---

On a Jetson Orin Nano, the CPU and GPU share the same 8 GB. The model does not get all of it. The operating system, the runtime, the weights and the key-value cache all draw from one pool.

## Budget memory first

A 1.5-billion-parameter model needs about 3 GB for weights at 16-bit precision. The cache then grows with context length, so a model that loads fine can still fail on a long prompt.

## Watch the decode step

Generating one token at a time reads the weights again and again while doing little arithmetic per byte. Memory bandwidth, more than raw compute, often sets the speed.

## Hold the conditions still

Fix the power mode, warm up before timing, use the same prompt and output lengths, and note the temperature. Otherwise two runs are not really comparable.
