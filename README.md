# Project (C) — Automated Rotary Pick-and-Place Cell (3D WebAR Digital Twin)

**MEN404 Programmable Logic Control** · **The Egyptian Russian University (ERU)** · **Mechatronics & Robotics Engineering**

[![Live 3D WebAR Portal](https://img.shields.io/badge/Live_Portal-3D_WebAR_Demo-B91C1C?style=flat-square)](https://yousif-ebaid.github.io/project-c-webar/)
[![PLC](https://img.shields.io/badge/PLC-OpenPLC_v4_(IEC_61131--3)-111111?style=flat-square)](#system-architecture)
[![Plant](https://img.shields.io/badge/3D_Plant-Factory_I%2FO_(Modbus_TCP)-111111?style=flat-square)](#modbus-tcpip-io-summary)
[![WebAR](https://img.shields.io/badge/WebAR-MindAR_%2B_Three.js_PBR-15803D?style=flat-square)](#try-the-3d-webar-digital-twin)

An 11-rung **OpenPLC v4** control system synchronized live with a 90° L-layout **Factory I/O** rotary pick-and-place workcell over **Modbus TCP/IP** (Port `502`, Slave ID `1`), deployed here as a zero-app **Three.js PBR WebAR** digital twin with HD simulation recordings and 17 categorized plant/debugger captures.

👉 **Live Interactive Portal:** [https://yousif-ebaid.github.io/project-c-webar/](https://yousif-ebaid.github.io/project-c-webar/)

---

## Try the 3D WebAR Digital Twin

No app download or laptop is required—everything runs directly in your mobile browser:

1. Open **[yousif-ebaid.github.io/project-c-webar](https://yousif-ebaid.github.io/project-c-webar/)**.
2. Tap **Launch 3D AR Camera**, allow camera access, and point your phone at `./target.png` (printed on the project handout or displayed flat on a screen).
3. Use the on-screen HMI dock to test **`PB1` (Start)**, **`Home` (`PB2` Stop-to-Home)**, **`E-Stop` (Fail-Safe Lockout)**, and **`90° Desk`** viewing angle.
4. Scroll to **02 / Media** on the same page to stream both HD simulation videos (Factory I/O 3D plant & OpenPLC live ladder) and inspect all 17 captures.

---

## System Architecture

| Layer | Implementation | Key Specifications |
| :--- | :--- | :--- |
| **PLC Controller** | OpenPLC Editor / Runtime v4 | 11 deterministic IEC 61131-3 rungs, 2 internal latches (`M0`, `Homing`), 3 dedicated timers (`TON1` 1.0 s, `TON2`/`TON3` 1.5 s) |
| **Fieldbus Bridge** | Modbus TCP/IP | Port `502`, Slave ID `1` · FC02 Read Discrete Inputs (7 bits) + FC15 Write Multiple Coils (10 bits) |
| **3D Virtual Plant** | Factory I/O | 90° L-layout dual-conveyor cell, 2-axis rotary vacuum arm (`X_Long`, `Z_Pick`), `PH1` PNP optical sensor, `LS1`–`LS3`, control switchboard |
| **Safety & Interlocks** | Software + Hardware | Scan-ordered `PB2` Stop-to-Home above `M0`, NC hardware `E_Stop` (`%IX0.6`), mutual CW/CCW interlocks (`SOL1`/`SOL2`) |
| **WebAR Frontend** | MindAR + A-Frame + Three.js PBR | Optical image tracking (`targets.mind`), custom PBR workcell model (`twin.js`), click-to-load YouTube facade, responsive Swiss UI |

---

## Modbus TCP/IP I/O Summary

| Scope | Inputs (`%IX0.0`–`%IX0.6`) | Outputs (`%QX0.0`–`%QX1.1`) |
| :--- | :--- | :--- |
| **Core Lab Spec (8 pts)** | `PB1` (`%IX0.0`), `LS1` (`%IX0.1`), `LS2` (`%IX0.2`), `LS3` (`%IX0.3`), `PH1` (`%IX0.4`) | `SOL1` (`%QX0.0`), `SOL2` (`%QX0.1`), `SOL3` (`%QX0.2`) |
| **Simulation & Safety Ext. (9 pts)** | `PB2` (`%IX0.5`), `E_Stop` NC (`%IX0.6`) | `Conv_A` (`%QX0.3`), `Conv_B` (`%QX0.4`), `Start_Light` (`%QX0.5`), `Stop_Light` (`%QX0.6`), `Z_Pick` (`%QX0.7`), `X_Long` (`%QX1.0`), `E_light` (`%QX1.1`) |

---

## Repository Structure

```text
project-c-webar/
├── index.html                  # Light Swiss Industrial showcase, video deck, 17-photo gallery & AR HUD
├── twin.js                     # Three.js PBR 3D pick-and-place workcell & PLC state machine mirror
├── target.png                  # MindAR optical tracking image (90° L-layout workcell)
├── targets.mind                # Compiled MindAR feature target
├── demo.mp4                    # 25-second split-screen hero hook (Factory I/O + OpenPLC v4)
├── Profile Pic.jpeg            # Engineer portrait
├── Factory IO PICs/            # 8 plant & switchboard captures (Workcell, Start, Stop, E-Stop)
└── Open PLC Editor PICs/       # 9 live ladder debugger captures (Start, Stop, E-Stop states)
```

> **Note on Technical Documentation:** The complete 12-page technical report (including electrical control/power schematics, rung-by-rung scan analysis, and commissioning logs) will be archived to `docs/` following course evaluation.

---

## Credits & Academic Supervision

* **Engineered by:** Yousif Mohamed Elsayed (`3baid`) — Fourth-Year Mechatronics Engineering, ERU (ID: `231141`)
* **Course:** MEN404 — Programmable Logic Control
* **Under Supervision Of:**
  * **Dr. Mohamed Fawzy** — Course Instructor
  * **Eng. Roida** — Teaching Assistant
  * **Eng. Manar** — Teaching Assistant
* **Contact:** [yousif.ebaid@gmail.com](mailto:yousif.ebaid@gmail.com) · [LinkedIn](https://www.linkedin.com/in/yousif-ebaid) · [GitHub](https://github.com/Yousif-Ebaid)