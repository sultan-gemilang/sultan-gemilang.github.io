---
title: "Teaching a microphone to hear an ambulance"
topic: "Sound"
summary: "A plan for siren recognition: features first, then noise, then direction."
date: 2026-12-30
sample: true
---

A siren is a friendly target: loud, repetitive and designed to be noticed. A road is not friendly. Engines, horns, wind and music all compete with it.

## Turn audio into pictures

A log-mel spectrogram shows a siren as a repeating shape, which a small convolutional network can learn to spot.

## Train on the mess

Mix clean siren clips with street noise at different volumes, and shift their pitch slightly to imitate the Doppler effect.

## Then ask where it came from

With two or more microphones, the difference in arrival time gives a direction. Two alone cannot tell front from back, so the array's layout matters.
