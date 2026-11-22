---
title: NxtCore-SRT
slug: nxtcore-srt
category: Open-source RTOS
status: Active development · v0.1.0
tagline: A lightweight, modular and security-aware real-time operating system for embedded systems.
summary: An open-source embedded RTOS focused on deterministic scheduling, configurable kernel services, portability, observability and maintainable C code.
card_image: products/software_products/nxtcore_srt/images/nxtcore-srt.svg
hero_image: products/software_products/nxtcore_srt/images/nxtcore-srt.svg
card_image_alt: NxtCore-SRT open-source real-time operating system thumbnail
hero_image_alt: NxtCore-SRT embedded operating system shown as layered software components
gallery: products/software_products/nxtcore_srt/images/gallery/nxtcore-architecture.svg|products/software_products/nxtcore_srt/images/gallery/nxtcore-kernel-services.svg
gallery_alts: NxtCore-SRT architecture from application API to hardware|NxtCore-SRT kernel services including scheduling synchronization IPC timers and tracing
order: 3
---
## Product overview

NxtCore-SRT is a lightweight, modular real-time operating system designed for embedded systems. The project focuses on deterministic scheduling, kernel isolation, configurable services, hardware portability, system-call interfaces, synchronization, inter-task communication, tracing and embedded-system security.

> Version 0.1.0 is under active development. APIs, configuration options, internal interfaces and kernel behavior may change between releases.

## Architecture at a glance

The portable kernel is separated from public application interfaces and architecture-specific hardware support.

![NxtCore-SRT layered architecture showing the application API kernel port layer and target hardware](products/software_products/nxtcore_srt/images/content/nxtcore-layer-model.svg "NxtCore-SRT layered architecture")

## Core capabilities

- Task management and context switching
- Fixed-priority and round-robin scheduling policies
- Mutexes, semaphores and event flags
- Queues, mailboxes, message buffers and stream buffers
- Timers, kernel statistics and panic handling
- System-call based interfaces and kernel isolation
- Kconfig-based feature configuration
- Trace, channel and testing infrastructure

## Modular architecture

| Layer | Responsibility |
| --- | --- |
| Public API | Interfaces exposed to applications and software components |
| System calls | Controlled application-to-kernel interaction |
| Kernel | Scheduling, tasks, IPC, synchronization, timers and memory |
| Port layer | Architecture-specific and processor-specific behavior |
| Hardware | Target MCU and platform |

## Design goals

- Deterministic real-time behavior
- Small, understandable kernel components
- Clear separation between kernel and application interfaces
- Hardware and architecture portability
- Configurable functionality
- Traceability, observability and testability
- Maintainable embedded C code
- Security-aware kernel design
