<div align="center">

# Project (C) — Automated Rotary Pick-and-Place Cell
**11-Rung OpenPLC v4 Controller · Modbus TCP/IP · Factory I/O 3D Plant · Zero-App 3D WebAR**

[![Live Portal & 3D WebAR](https://img.shields.io/badge/LIVE_PORTAL-LAUNCH_3D_WEBAR-B91C1C?style=for-the-badge)](https://yousif-ebaid.github.io/project-c-webar/)
[![OpenPLC v4](https://img.shields.io/badge/OpenPLC_v4-IEC_61131--3-111111?style=for-the-badge)](https://yousif-ebaid.github.io/project-c-webar/#system)
[![Factory I/O](https://img.shields.io/badge/Factory_I%2FO-Modbus_TCP%2FIP-111111?style=for-the-badge)](https://yousif-ebaid.github.io/project-c-webar/#io-map)
[![Three.js PBR](https://img.shields.io/badge/WebAR-MindAR_%2B_Three.js-111111?style=for-the-badge)](https://yousif-ebaid.github.io/project-c-webar/)

<br />

<img src="./Factory%20IO%20PICs/Full%20Plant%20Working%20View.png" alt="Factory I/O 90-degree L-layout rotary pick-and-place workcell" width="100%" />

<p>
  <a href="https://yousif-ebaid.github.io/project-c-webar/"><strong>Open Live Portal & 3D WebAR ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="./Project_C_Technical_Report.pdf"><strong>Read Technical Report (PDF) ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://youtu.be/f2tGtGww-aY"><strong>Watch Factory I/O Run (HD) ↗</strong></a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://youtu.be/dYeQIccTY1w"><strong>Watch OpenPLC Live Ladder (HD) ↗</strong></a>
</p>
</div>

---

## Overview

An industrial 90° L-layout rotary pick-and-place automation cell transferring cartons from **Feed Conveyor A** to **Discharge Conveyor B**. Engineered for **MEN404 — Programmable Logic Control** at The Egyptian Russian University (ERU), the controller pairs deterministic scan-ordered ladder logic in **OpenPLC Editor/Runtime v4** with a live 17-point **Factory I/O** 3D plant over **Modbus TCP/IP**, plus a browser-based **Three.js PBR WebAR** digital twin that runs on any smartphone with zero app installs.

### Key Engineering Highlights
- **Scan-Ordered Safety & Homing:** Evaluates `E_light` and `Homing` *above* Master Run (`M0`) so pressing `PB2` hands off cleanly in a single PLC scan without auxiliary helper flags.
- **Dual-Layer Interlocks:** Mutual software interlocks (`SOL1`/`SOL2`) mirrored by hardwired relay NC interlocks (`R1`/`R2`), upstream 5 A fuse + NC `E_Stop` power cutoff, and `1N4007` flyback suppression.
- **Dedicated Lift-Clear Timers:** Isolates automatic transfer (`TON2`, 1.5 s) from Stop-to-Home return (`TON3`, 1.5 s) plus a 1.0 s settle delay (`TON1`) to eliminate box scraping and deadlocks.
- **Fail-Safe E-Stop Polarity:** Physically wired NC mushroom button (`%IX0.6`, `1 = Safe`, `0 = Fault`) drops all actuators within one scan and locks out `PB1` until released.

---

## System Specifications

| Subsystem | Implementation |
| :--- | :--- |
| **PLC Runtime & Logic** | OpenPLC Editor/Runtime v4 — 11 IEC 61131-3 rungs, 2 latches (`M0`, `Homing`), 3 `TON` timers |
| **Fieldbus Bridge** | Modbus TCP/IP (Port `502`, Slave ID `1`) — FC02 (7 Discrete Inputs) + FC15 (10 Coils) |
| **3D Plant Simulation** | Factory I/O 90° L-layout dual-conveyor cell with 2-axis rotary vacuum arm & switchboard |
| **Interactive WebAR** | MindAR optical image tracking (`targets.mind`) + custom Three.js PBR scene (`twin.js`) |

---

## Live Commissioning Captures

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./Factory%20IO%20PICs/Start.png" alt="Switchboard Running State" width="100%" /><br />
      <sub><strong>Running State (PB1)</strong> — Green <code>Start_Light</code> active, continuous cycling</sub>
    </td>
    <td width="50%" align="center">
      <img src="./Open%20PLC%20Editor%20PICs/Start%20(1).png" alt="OpenPLC Live Ladder Run State" width="100%" /><br />
      <sub><strong>OpenPLC Debugger (Run)</strong> — <code>E_Stop</code> healthy, <code>M0</code> sealed</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./Factory%20IO%20PICs/E%20Stop.png" alt="Switchboard Emergency Stop State" width="100%" /><br />
      <sub><strong>Emergency Stop Latched</strong> — <code>E_light</code> on, all actuators cut & <code>PB1</code> locked</sub>
    </td>
    <td width="50%" align="center">
      <img src="./Open%20PLC%20Editor%20PICs/E%20Stop%20(1).png" alt="OpenPLC Live Ladder E-Stop State" width="100%" /><br />
      <sub><strong>OpenPLC Debugger (E-Stop)</strong> — <code>%IX0.6 = 0</code> drops <code>M0</code> and <code>Homing</code></sub>
    </td>
  </tr>
</table>

<details>
<summary><strong>View Complete 17-Point Modbus TCP/IP I/O Register Map</strong></summary>

<br />

| Symbol | OpenPLC | Lab Ref | Type / Register | Function |
| :--- | :---: | :---: | :--- | :--- |
| `PB1` | `%IX0.0` | `P00` | Discrete In 0 | Start push button (NO) |
| `LS1` | `%IX0.1` | `P01` | Discrete In 1 | 90° CW position limit (Conveyor A) |
| `LS2` | `%IX0.2` | `P02` | Discrete In 2 | 0° CCW / Home limit (Conveyor B) |
| `LS3` | `%IX0.3` | `P03` | Discrete In 3 | Vacuum gripper grasp confirmation |
| `PH1` | `%IX0.4` | `P04` | Discrete In 4 | Conveyor A photoelectric sensor (3-wire PNP) |
| `PB2` | `%IX0.5` | Sim Ext. | Discrete In 5 | Stop push button (triggers Stop-to-Home) |
| `E_Stop` | `%IX0.6` | Sim Ext. | Discrete In 6 | Emergency Stop (NC hardware, `1 = Safe`) |
| `SOL1` | `%QX0.0` | `P40` | Coil 0 | Clockwise rotation solenoid (to Conveyor A) |
| `SOL2` | `%QX0.1` | `P41` | Coil 1 | Counterclockwise rotation solenoid (to Conveyor B) |
| `SOL3` | `%QX0.2` | `P42` | Coil 2 | Vacuum gripper grasp / release valve |
| `Conv_A` | `%QX0.3` | Sim Ext. | Coil 3 | Feed Conveyor A belt motor |
| `Conv_B` | `%QX0.4` | Sim Ext. | Coil 4 | Discharge Conveyor B belt motor |
| `Start_Light` | `%QX0.5` | Sim Ext. | Coil 5 | Running indicator lamp (Green 24 V) |
| `Stop_Light` | `%QX0.6` | Sim Ext. | Coil 6 | Stopped indicator lamp (Red 24 V) |
| `Z_Pick` | `%QX0.7` | Sim Ext. | Coil 7 | Z-axis downward pick extension |
| `X_Long` | `%QX1.0` | Sim Ext. | Coil 8 | X-axis horizontal belt centering |
| `E_light` | `%QX1.1` | Sim Ext. | Coil 9 | Emergency Stop active indicator lamp |

</details>

---

## Try the 3D WebAR Digital Twin

1. Open **[yousif-ebaid.github.io/project-c-webar](https://yousif-ebaid.github.io/project-c-webar/)** on your phone.
2. Tap **Launch 3D AR Camera**, allow camera permissions, and point steadily at **`target.png`** (either on a laptop screen or printed on matte paper).
3. Use the on-screen HMI dock to test **`PB1`**, **`Home`**, **`E-Stop`**, and **`90° Desk`** view—or scroll to **02 / Media** for all 17 captures and HD recordings.

---

## Repository Structure

```text
project-c-webar/
├── index.html                  # Light Swiss Industrial showcase, video deck & AR HUD
├── twin.js                     # Custom Three.js PBR 3D workcell & PLC state engine
├── targets.mind                # Compiled MindAR optical tracking descriptor
├── target.png                  # High-contrast 3D workcell AR tracking target
├── demo.mp4                    # 25-second split-screen Modbus simulation preview
├── Factory IO PICs/            # 8 plant layout & HMI switchboard state captures
└── Open PLC Editor PICs/       # 9 live ladder debugger captures (Run / Stop / E-Stop)
├── Project_C_Technical_Report.pdf  # 12-page MEN404 technical report & schematics
```

---

## Author & Academic Supervision

**Engineered by:** Yousif Mohamed Elsayed (`3baid`) — B.Sc. Mechatronics Engineering, The Egyptian Russian University (ERU)  
**Course:** MEN404 — Programmable Logic Control  
**Under Supervision Of:** Dr. Mohamed Fawzy *(Course Instructor)* · Eng. Rawda *(Teaching Assistant)* · Eng. Roida *(Teaching Assistant)* · Eng. Manar *(Teaching Assistant)*

[![GitHub](https://img.shields.io/badge/GitHub-Yousif--Ebaid-111111?style=flat-square&logo=github)](https://github.com/Yousif-Ebaid)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-yousif--ebaid-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/yousif-ebaid)
[![Email](https://img.shields.io/badge/Email-yousif.ebaid%40gmail.com-B91C1C?style=flat-square&logo=gmail&logoColor=white)](mailto:yousif.ebaid@gmail.com)
