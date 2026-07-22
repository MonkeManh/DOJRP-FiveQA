# FiveQA — Call Creation Guide

## 1. Creating a New Dispatch

A new dispatch can be created in several ways:

- Press `D`
- Press `N`
- Press `3`
- Click **New Dispatch** from the tab list

The Call Creation interface is designed for rapid keyboard-based operation and does **not require a mouse**. Dispatchers can navigate nearly the entire workflow using keyboard controls.

### Keyboard Navigation

- `Arrow Keys` — Navigate between fields and selections
- `Right Arrow` — Usually confirms, submits, or advances to the next input
- `Enter` — Confirm selections when applicable
- `P`, `F`, `E` — Quickly select service types
- `T`, `R`, `L` — Mark special caller types during caller number entry

The interface was intentionally designed to mirror fast-paced emergency communications workflows where speed and efficiency are critical.

---

# 2. Call Information Screen

After creating a dispatch, users will be presented with the Call Information input screen.

Each preset may contain pre-configured locations created ahead of time by system administrators or community staff.

Dispatchers may either:

## A. Search Existing Locations

Users can begin typing to search locations already stored in the system.

Selecting a saved location may automatically populate:

- Municipality
- Municipality Type
- Building information
- Cross streets
- Location notes
- Additional pre-configured data

This greatly speeds up call processing and improves location consistency.

---

## B. Enter a Location Manually

If the location does not already exist in the system, the dispatcher may manually enter all location information.

---

# 3. Call Processing Workflow
## Step 1 — Enter Location Information

The dispatcher should first obtain and enter the call location.

The following fields apply:

| Field | Description |
|---|---|
| Location | Primary street address or location |
| Municipality | City, town, district, or jurisdiction |
| Municipality Type | Type of municipality |
| Building | Building name or number |
| Floor | Floor information |
| Apt/Unit | Apartment, suite, or unit |
| Cross Streets | Nearby intersecting streets |
| Location Name | Business, landmark, or common name |
| Description | Description of the area or location |

If a saved/pre-set location is selected, notes and location information may automatically populate.

This allows dispatchers to quickly access important responder information such as:

- Fire District/Box Information
- Hydrant Access
- Zip Code
- LEO Jurisdiction and Reporting Areas
- Special warnings
- Other customizable information

> For more information on CIDS and location notes, see guide `GUIDE-02`.

## Step 2 — Enter Caller Information

After the location is entered, the dispatcher must enter caller information.

### Required Fields

- Caller Number

### Caller Number Input

The caller number field only accepts numeric input.

During caller number entry, special call types can quickly be selected:

| Key | Function |
|---|---|
| `T` | Transfer Call |
| `R` | Referral Call |
| `L` | Local/AI Call |

### Call Type Definitions

#### Transfer Call (`T`)
A call transferred from another agency or communications center.

Example:
- Another 911 center transferring a medical call

#### Referral Call (`R`)
A request initiated by another agency.

Examples:
- Police requesting Fire response
- EMS requesting law enforcement
- Utility company requesting Fire standby

#### Local Call (`L`)
A locally generated or AI-generated call scenario.

---

### Automatic Field Progression

After entering a normal phone number, the interface will automatically move the dispatcher to the Caller Name field unless the call was marked as:

- Transfer
- Referral

This reduces unnecessary keyboard input and speeds up processing.

---

# Step 3 — Select the Primary Service

After caller information is entered, the dispatcher must select the **Primary Service**.

The selected service should best match the caller’s stated emergency.

Dispatchers may determine this by asking:

> “Do you need Police, Fire, or EMS?”

In many cases, callers will naturally indicate the needed service during the initial report.

## Service Selection Methods

Dispatchers may select services by:

### Keyboard Shortcuts

| Key | Service |
|---|---|
| `P` | Police |
| `F` | Fire |
| `E` | EMS |

> These shortcuts work when the dispatcher is not actively typing in an input field.

### Mouse Selection

Dispatchers may also click:

- Police
- Fire
- EMS

---

# Selecting the Correct Service

Choosing the correct primary service is extremely important for protocol accuracy and responder safety.

## General Guidelines

### Police Priority Situations

If there is an obvious or potential safety issue, dispatching Police first is generally recommended.

Examples include:

- Violence
- Weapons
- Domestic disputes
- Suspicious persons
- Unsafe scenes
- Unknown threats

---

### Motor Vehicle Accidents

#### Unknown or Confirmed Personal Injury (PI)

Use the **EMS protocols**.

Examples:
- Injury accidents
- Unknown injuries
- Complaints of pain
- Entrapment
- Unconscious subjects

#### Confirmed No Injury

Use the **Law Enforcement (LEO) protocols**.

Examples:
- Property damage only
- Disabled vehicles
- Traffic hazards without injury

---

### Cardiac Arrests

For non-criminal cardiac arrest incidents, use the **EMS protocols**.

Police may still be dispatched as support depending on agency policy and availability.

---

# Workflow Philosophy

The Call Creation system was built around several core principles:

- Rapid keyboard-based operation
- Minimal mouse dependency
- Fast field progression
- Efficient emergency communications workflow
- Reduced dispatcher workload
- Accurate responder information

The interface is intentionally optimized for real-time emergency communications environments where every second matters.