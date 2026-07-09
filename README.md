# Age Calculator Component (NPM/Package Driven)

This repository holds my fully responsive solution to the [Age Calculator](https://roadmap.sh/projects/age-calculator) challenge on roadmap.sh.

## Project Details
The target objective of this challenge is to move past native HTML input components by implementing professional external package ecosystems. It tracks birthday values via an explicit interactive datepicker component, executing chronology evaluations cleanly via the **Luxon** engine.

## Features & Requirements Met
- **Flatpickr External Datepicker:** Replaces standard text inputs with an elegant external JavaScript calendar wrapper framework, enforcing a maximum date barrier constraint matching `"today"` to block future date selections directly in the UI.
- **Luxon Chronology Handling:** Fully leverages the `luxon.DateTime` interval engine to extract exact structural values (`['years', 'months', 'days']`) across irregular leap months without manual calculation errors.
- **Inline Descriptive Output Layout:** Renders calculation outputs as a single inline description sentence directly underneath the trigger submission button.
- **Defensive Error Scoping:** Handles empty submissions gracefully with non-shifting indicator slots below the input box.
- **Attribution Footer Baseline:** Formatted with your clean signature dashed line footer layout.

## Setup & Preview
To preview this project locally:
- Clone this repository to your local machine.
- Open index.html directly inside any modern web browser.