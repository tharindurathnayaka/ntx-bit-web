---
title: E-Scooter IoT Control Unit PoC
slug: e-scooter-iot-control-unit-poc
category: IoT Hardware
status: Prototype
tagline: A custom STM32-based IoT control unit bringing GPS positioning, cellular connectivity and remote control capabilities to electric scooters.
summary: An embedded hardware and firmware proof of concept integrating STM32, GPS, A7670 cellular connectivity, battery monitoring and remote command handling for connected e-scooters.
card_image: products/hardware_products/e-scooter-iot-control-unit-poc/Images/card_image.png
card_image_alt: Assembled STM32-based e-scooter IoT controller PCB
hero_image: products/hardware_products/e-scooter-iot-control-unit-poc/Images/card_image.png
hero_image_alt: Custom-designed IoT controller PCB developed for electric scooter integration
gallery: products/hardware_products/e-scooter-iot-control-unit-poc/Images/gallery/g_image1.jpeg|products/hardware_products/e-scooter-iot-control-unit-poc/Images/gallery/g_image2.jpeg|products/hardware_products/e-scooter-iot-control-unit-poc/Images/gallery/g_image3.jpeg|products/hardware_products/e-scooter-iot-control-unit-poc/Images/gallery/g_image4.jpeg|products/hardware_products/e-scooter-iot-control-unit-poc/Images/gallery/g_image5.jpeg
gallery_alts: Top view of the assembled IoT controller PCB|Close-up of the STM32 controller and electronic components|IoT controller prototype during hardware and firmware testing
order: 10
---

## Product overview

The E-Scooter IoT Control Unit is a custom embedded hardware and firmware proof of concept developed for integration with electric scooters.

The project focused on developing a compact STM32-based embedded platform capable of supporting GPS positioning, cellular communication, battery monitoring and remote vehicle control functionality.

The development covered the complete embedded engineering process, from electronic component selection and custom PCB design to firmware architecture, peripheral integration and prototype validation.

The objective was to establish a reliable hardware and firmware foundation for connected electric mobility applications.

## Product architecture

The system architecture is centered around an STM32 microcontroller responsible for coordinating the device peripherals, communication interfaces and application-level functionality.

The major functional blocks include:

- **STM32 Microcontroller:** Main processing and control unit.
- **GPS Module:** Positioning data acquisition through UART communication.
- **A7670 GSM Module:** Cellular communication for internet connectivity.
- **Power Management:** Battery monitoring and power-conscious operation.
- **Remote Command Handling:** Firmware functionality for remote lock/unlock operations.
- **Status Indicators:** LED-based system status indication.
- **Flash Storage:** Local data buffering to support offline resilience.

![High-level architecture of the e-scooter IoT control unit](products/hardware_products/e-scooter-iot-control-unit-poc/Images/content/arch.jpeg "System architecture")

The custom PCB integrates the required electronic components and communication interfaces into a dedicated embedded hardware platform.

## Key capabilities

### Embedded hardware design

- Custom electronic schematic design.
- Component selection and hardware architecture.
- PCB layout and design-rule verification.
- Bill of Materials (BOM) preparation.
- Component Placement List (CPL) preparation.
- PCB prototyping and assembly.

### Embedded firmware development

- STM32 firmware architecture and HAL configuration.
- System clock and peripheral initialization.
- UART, ADC and GPIO configuration.
- GPS communication and positioning-data parsing.
- A7670 GSM modem command and data handling.
- Battery monitoring.
- Remote lock/unlock command queue handling.
- LED status indication.
- Flash-based offline data buffering.
- Power management and sleep scheduling.
- Watchdog integration.

*Only retain capabilities that were actually implemented and verified on the delivered prototype.*

## Technical specifications

| Area | Specification |
|---|---|
| Microcontroller | STM32 family |
| Cellular communication | A7670 GSM module |
| GPS communication | UART |
| Peripheral interfaces | UART, ADC, GPIO |
| Firmware architecture | STM32 HAL-based embedded firmware |
| Power management | Battery monitoring and sleep scheduling |
| Data resilience | Flash-based offline buffering |
| Hardware design | Custom PCB |
| Prototype quantity | Three PCB units specified in project agreement |

Exact MCU part number, operating voltage, dimensions and other electrical specifications should be added after verification against the final hardware design.

## Prototype development and testing

The project included hardware prototyping and firmware integration.

The development activities covered:

- PCB fabrication.
- Electronic component sourcing.
- SMT assembly.
- Hardware bring-up.
- Peripheral initialization and verification.
- GPS and cellular modem integration.
- Firmware debugging.
- Functional testing of the integrated prototype.

The prototype testing process involved hardware observations, firmware execution logs and functional validation.

![Actual assembled PCB prototype](products/hardware_products/e-scooter-iot-control-unit-poc/Images/content/assmbled_p.png "Prototype hardware")

## Typical applications

The technology and engineering concepts demonstrated in this project are applicable to:

- Electric scooter tracking systems.
- Connected electric mobility devices.
- Remote vehicle lock/unlock systems.
- GPS-enabled asset tracking.
- IoT-based fleet management systems.
- Cellular-connected embedded devices.

## Integration support

This project demonstrates engineering capabilities across the complete embedded product development lifecycle.

Available engineering capabilities include:

- Embedded system architecture design.
- STM32 firmware development.
- Custom PCB schematic and layout design.
- GPS and cellular modem integration.
- Hardware bring-up and debugging.
- Embedded communication interface development.
- Hardware and firmware integration.
- Prototype development and functional testing.

---

# Facebook project showcase

## From concept to prototype: E-Scooter IoT Control Unit

We recently worked on a custom embedded IoT development project focused on electric scooter integration.

The project brought together **custom PCB design and STM32-based firmware development** to create a compact platform for connected mobility applications.

### What went into the development?

**Hardware Engineering**
- Custom electronic schematic design.
- PCB layout and component selection.
- BOM and component placement preparation.
- PCB prototyping and assembly.

**Embedded Firmware Engineering**
- STM32 firmware architecture.
- GPS communication and data parsing.
- A7670 cellular modem integration.
- Battery monitoring and power management.
- Remote lock/unlock command handling.
- LED status indication.
- Offline data buffering.

From hardware design to firmware integration and prototype testing, this project demonstrates our approach to developing complete embedded IoT solutions.

We enjoy turning engineering concepts into real hardware.

**Have an embedded or IoT product idea? Let's build it.**

#IoT #EmbeddedSystems #STM32 #PCBDesign #FirmwareDevelopment #HardwareEngineering #ElectricScooter #GPS #GSM #ConnectedMobility #Prototyping

---

# Media assets and photography checklist

## Recommended directory structure

products/hardware_products/e-scooter-iot-control-unit/
- product.md
- images/
  - card-image.jpg
  - hero-image.jpg
  - gallery/
    - pcb-top.jpg
    - pcb-detail.jpg
    - pcb-bottom.jpg
    - prototype-testing.jpg
  - content/
    - architecture.svg
    - firmware-log.jpg

## Website photographs

| Photo | What to capture | Priority |
|---|---|---|
| Catalog image | Full PCB from top, clean background | Essential |
| Hero image | Best high-resolution PCB photograph | Essential |
| PCB top view | Entire assembled board | Essential |
| Component close-up | STM32 and major components | High |
| PCB bottom view | Reverse side of the PCB | High |
| Prototype setup | PCB connected to actual testing setup | High |
| Architecture diagram | High-level system block diagram | High |
| Firmware logs | Redacted firmware execution screenshot | Medium |

## Videos to prepare

| Video | Content |
|---|---|
| PCB showcase | Slow camera movement around the assembled PCB |
| Power-on demonstration | Board powering up and firmware initialization |
| GPS demonstration | Actual GPS data reception and parsing |
| GSM demonstration | A7670 initialization and communication |
| Firmware demonstration | Firmware logs showing actual device operations |
| Complete prototype demo | Full hardware setup and functional demonstration |

## Recommended photography sequence

1. Photograph the complete PCB from directly above.
2. Capture close-up shots of the STM32 and communication components.
3. Photograph the PCB reverse side.
4. Capture the PCB connected to the actual test setup.
5. Record the board powering up.
6. Record GPS and GSM functionality where verified.
7. Capture firmware logs during the demonstration.

## Suggested image dimensions

| Usage | Dimensions |
|---|---|
| Website card | 1200 × 900 px |
| Website hero | 1600 × 1000 px |
| Website gallery | 1200 × 900 px |
| Facebook landscape | 1200 × 630 px |
| Facebook square | 1080 × 1080 px |
| Facebook Reels | 1080 × 1920 px |

## Suggested Facebook carousel sequence

1. **The Hardware** – Full PCB photograph.
2. **The Engineering** – Close-up of the STM32 and components.
3. **The Integration** – Actual powered prototype.
4. **The Firmware** – Firmware execution log screenshot.
5. **The Demonstration** – Short prototype demonstration video.

## Publication checklist

- [ ] Obtain client approval before public disclosure.
- [ ] Confirm the exact STM32 part number.
- [ ] Verify which firmware features were implemented and tested.
- [ ] Confirm actual fabricated and assembled prototype quantities.
- [ ] Use original PCB photographs.
- [ ] Remove credentials, IMEI numbers, SIM identifiers and device IDs.
- [ ] Remove confidential schematics and PCB design details.
- [ ] Verify all website image paths.
- [ ] Confirm the product status accurately reflects the development stage.
- [ ] Obtain approval before using the client's name or branding.

## Confidentiality and intellectual property

This project was undertaken under a development agreement containing confidentiality and intellectual-property provisions.

The public-facing description intentionally focuses on high-level engineering activities and capabilities.

Written client approval should be obtained before publishing identifiable project details, PCB photographs, videos, firmware logs or other materials that may contain confidential information.
