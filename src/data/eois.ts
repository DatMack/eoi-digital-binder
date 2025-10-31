import type { DocumentRecord } from '../types/docs';

// Markdown version of your EXTRUDER OPERATION INFORMATION template.
// Users will edit inline in the app. You can always export back to PDF later.
const md = `# EXTRUDER OPERATION INFORMATION

## General Product Information
- **Customer:** _Insert Text_
- **Product:** _Insert Text_
- **Product Code:** _Insert Text_
- **Process:** _Choose an item_
- **Kill Step Validation Required:** _No_
- **Temperature Required:** _Insert Text_

---

## Loss-In-Weight Feeder Information
- **Feeder Screw Type:** _Choose an item_
- **Dry Feed Rate (lb/hr):** _Insert Text_
- **Feeder Settings:** _Insert Text_

**Bin Refill Weight (lbs)**
- Low (Index 536): _TBD_
- High (Index 537): _TBD_

**Bin Agitators**
- Horizontal (Index 445): _Insert Text_
- Vertical (Index 446): _Insert Text_

- **Settling Time (sec):** _TBD_
- **Delay Fill Time:** _Insert Text_
- **Blend Room Screen Size:** _Insert Text_

**Notes**
- _Insert Text_

---

## Preconditioner Information
- **Preconditioner:** _IN USE_  
  If **OUT OF PROCESS**, skip to **Extruder Process Information**
- **Preconditioner Steam Addition?** _No_  
  - **Downspout discharge temperature target (°F):** _Insert Text_
  - **Rate (lb/hr or % of dry):** _Insert Text_
- **Preconditioner Water Addition?** _No_  
  - **Rate (lb/hr or % of dry):** _Insert Text_
- **Nozzles:** _Choose an item._
- **Liquid Additive?** _No_  
  - **Rate (lb/hr or % of dry):** _Insert Text_
- **Preconditioner Liquid Additive Rate (lb/hr or % of dry):** _NA_
- **Preconditioner Mixing Chamber Shaft Speed (%):** _60_
- **Preconditioner Retention Chamber Shaft Speed (%):** _50_
- **Preconditioner Additive Recipe Information:** _NA_

---

## Extruder Process Information
- **Extruder L/D Ratio:** _Choose an item_ (If Other: _Insert Text_)
- **Extruder Shaft Speed (RPM):** _Insert Text_
- **Extruder Process Steam Flow Rate (% of dry):** _Insert Text_
- **Extruder Process Water Flow Rate (% of dry):** _Insert Text_
- **Extruder Liquid Additive Rate (lb/hr or % of dry):** _Insert Text_
- **Extruder Liquid Additive Recipe Information:** _Insert Text_

**Barrel/Head Temperatures (°F)**
- Head #1 (inlet) SP: _Insert Text_
- Head #2 SP: _Insert Text_
- Head #3 SP: _Insert Text_
- Head #4 SP: _Insert Text_
- Head #5 (final) SP: _Insert Text_

- **Extrudate Melt Temperature (°F):** _Insert Text_
- **Head #5 (final) Pressure (psi):** _Insert Text_

---

## Die and Cutter Configuration
- **Die Type:** _Insert Holder_
- **Die Hole Shape & Size:** _Insert Text_
- **Quantity Open Holes:** _Insert Text_
- **Spacer Plate:** _No_ (Size: _1” Insert Text_)
- **Other:** _Insert Text_
- **Knife Style:** _Choose an item_  
  - **Quantity:** _Insert Text_
- **Knife Drive Speed (RPM):** _Insert Text_

> _Insert Die Schematic Here_

---

## Screw Profile
> _Insert Screw Configuration Here_

---

## Spreader Settings
- **Product Conveyance to Dryer:** _Pneumatic_
- **Spreader (opm/min):** _4/MIN_
- **Speed Ratio:** _15_
- **Arc Angle:** _80_

---

## Conveyor Dryer Settings
- **Dryer Conveyor Dwell Time:** _15_
- **Dryer Heat Zone 1 SP (°F):** _260_
- **Dryer Heat Zone 2 SP (°F):** _260_
- **Circulation Fan #1 Zone 1 (Hz):** _55_
- **Circulation Fan #2 Zone 1 (Hz):** _50_
- **Circulation Fan #1 Zone 2 (Hz):** _50_
- **Circulation Fan #2 Zone 2 (Hz):** _50_
- **Dryer Cooling Zone 1 Temperature:** _NA_
- **Dryer Cooler Fan (Hz):** _55_
- **Exhaust Manual Damper Zone 1 (% open):** _50_
- **Exhaust Manual Damper Zone 2 (% open):** _50_
- **Exhaust Automatic Damper (%):** _70_
- **Cooler Exhaust Automatic Damper (%):** _80_

---

## Product Safety
- **Dump Station Size (USS# Mesh):** _6_
- **Post-Dryer Top Screen Size (USS# Mesh):** _3/4 SHS_
- **Post-Dryer Bottom Screen Size (USS# Mesh):** _USS #20 Mesh_
- **Rare Earth Magnets:** ☑ Yes / ☐ No
- **Metal Detection:** ☑ Yes / ☐ No

---

_P-AR-8, 5/17/2024 — P-AR-8 EXTRUDER OPERATION INFORMATION_
`;

export const initialEOI: DocumentRecord = {
  id: 'eoi-extruder-op-info',
  title: 'Extruder Operation Information',
  contentType: 'markdown',
  markdown: md,
  currentRevisionId: 'rev-1',
  revisions: [
    { id: 'rev-1', number: 1, author: 'System', createdAt: '2025-10-10T12:00:00Z', notes: 'Imported template' },
  ],
};