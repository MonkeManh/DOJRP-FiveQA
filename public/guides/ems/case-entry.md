# FiveQA EMS — Case Entry Guide

# Overview

EMS Case Entry is the initial stage of an EMS incident within FiveQA. This process is designed to rapidly collect critical information, determine protocol eligibility, identify life-threatening conditions, and direct the call taker toward the appropriate line of questioning.

The Case Entry workflow is heavily optimized for keyboard-based navigation and rapid emergency call processing.

---

## Caller Problem Description

This is a free-text input field used to document the caller’s initial description of the emergency.

Examples:

- “He’s not breathing.”
- “She fell down the stairs.”
- “There’s a man having chest pain.”
- “Someone overdosed.”
- “The baby is choking.”

The caller problem description is one of the most important pieces of information gathered during initial call intake and is used to:

- Assist protocol recommendation
- Trigger Fast Tracks
- Determine life threats
- Provide responder information
- Guide the call taker toward the proper Chief Complaint

---


## Fast Tracks Section

Fast Tracks are designed for incidents where the caller has already provided information indicating a high-priority or immediately life-threatening condition.

Selecting a Fast Track will automatically:

- Complete the remaining Case Entry fields where applicable
- Select the appropriate protocol pathway
- Advance the call taker directly to Key Questions

This allows for faster interrogation and quicker dispatch processing during critical incidents.


The following EMS Fast Tracks are currently available:

- Obviously NOT BREATHING and Unconscious (non-traumatic)
- Verified Choking - COMPLETE obstruction
- Narcotic/Opioid arrest (obvious)
- 1st Party OBVIOUS EXTREME RESPIRATORY DISTRESS
- Hanging
- Strangulation (no assailant present)
- Suffocation
- Underwater (non-SPECIALIZED rescue)
- Underwater (SPECIALIZED rescue)
- Person on fire

---

## Field: With Caller Now

### Available Answers

| Value | Description |
|---|---|
| Yes | Caller is physically with the patient |
| No (3rd party) | Caller is not with the patient |
| First (1st) party | Patient themselves is calling |
| First (1st) party alone | Patient themselves is calling and alone |
| Fourth (4th) party | Information relayed through multiple parties |
| Alarm company | Alarm monitoring company |

---

## Keybinds

| Key | Action |
|---|---|
| `Y` | Yes |
| `N` or `3` | No (3rd party) |
| `F` | First (1st) party |
| `A` | First (1st) party alone |
| `4` | Fourth (4th) party |
| `C` | Alarm company |

> Depending on context, some keybinds may dynamically adapt to available options.

---

## Field: How many people are sick?

This field is used to document the total number of patients involved in the incident.

### Input Type

- Numeric input


## Keybinds

| Key | Action |
|---|---|
| `U` | Unknown |
| `M` | More than one patient, exact number unknown |

Examples:

- `1`
- `2`
- `5`
- `Unknown`
- `Multiple`

---


## Field: Patient Age

This field documents the patient’s age.

### Input Type

- Numeric input

The call taker may either:

- Enter a numeric age
- Enter a date of birth
- Mark the age as unknown

If a date is entered, FiveQA will automatically calculate the patient’s age.

## Keybinds

| Key | Action |
|---|---|
| `U` | Unknown |

---

## Field: Patient Age Unit

This field identifies the unit associated with the patient’s age.

### Available Values

| Value |
|---|
| Year |
| Month |
| Day |

## Keybinds

| Key | Action |
|---|---|
| `Y` | Year |
| `M` | Month |
| `D` | Day |

> This field will not appear if the patient age is marked as unknown.

---

## Field: Patient Gender

This field records the patient’s biological gender for protocol and medical reference purposes.

### Available Values

| Value |
|---|
| Male |
| Female |
| Unknown |


## Keybinds

| Key | Action |
|---|---|
| `M` | Male |
| `F` | Female |
| `U` | Unknown |

---

## Field: Patient Consciousness

This field determines whether the patient is conscious.

### Available Values

| Value |
|---|
| Yes |
| No |
| Unknown |

## Keybinds

| Key | Action |
|---|---|
| `Y` | Yes |
| `N` | No |
| `U` | Unknown |

---

## Field: Patient Breathing

This field determines the patient’s breathing status.

### Available Values

| Value | Description |
|---|---|
| Yes | Patient is breathing normally |
| No | Patient is not breathing |
| Unknown (3rd/4th party) | Caller cannot verify breathing |
| Uncertain (2nd party) | Caller is unsure if breathing is occurring |
| INEFFECTIVE/AGONAL | Abnormal or gasping respirations |

## Keybinds

| Key | Action |
|---|---|
| `Y` | Yes |
| `N` | No |
| `U` | Unknown or Uncertain depending on caller relationship |
| `I` or `A` | INEFFECTIVE/AGONAL |

---

## Field: Chief Complaint

The Chief Complaint field determines which EMS protocol will be used for interrogation.

### Input Type

- Searchable combobox
- Supports keyboard navigation
- Supports direct selection

# Protocol Searching

Protocols may be searched by:

- Complaint name
- Protocol code
- Sub chief-complaint

Examples:

- “Chest Pain”
- “6”
- “Cardiac”
- “Overdose”
- “Breathing Problems”

# Protocol Display

By default:

- Standard chief complaints display using the default interface color
- Sub chief-complaints display highlighted in blue

Sub chief-complaints identify specialized situations that may require:

- Different Key Questions
- Modified interrogation
- Alternative protocol pathways
- Specialized instructions

---

# Dynamic Protocol Recommendations

FiveQA dynamically recommends protocols based on information entered during Case Entry.

Examples include:

- Unconscious patients
- Not breathing patients
- Agonal breathing
- Choking
- Overdose-related incidents

When life-threatening indicators are detected, FiveQA may:

- Highlight recommended protocols
- Reorder likely complaints
- Suggest Fast Tracks
- Automatically prioritize critical pathways

This helps reduce protocol selection time and improves consistency during high-acuity incidents.

---

# Workflow Philosophy

EMS Case Entry is designed around several core operational principles:

- Rapid life threat recognition
- Minimal keyboard movement
- Reduced dispatcher workload
- Fast protocol selection
- Consistent call processing
- Accurate patient classification
- Immediate escalation of critical incidents

The Case Entry system is intentionally optimized for high-speed emergency communications environments where rapid information gathering and protocol initiation are critical.