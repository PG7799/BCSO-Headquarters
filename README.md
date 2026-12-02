# BCSO Headquarters

A standalone headquarters portal for the Blaine County Sheriff's Office.

## Portal sections
- Overview dashboard and quick navigation
- Department roster with local add, edit, remove, and search
- Reports landing page, report creation, personal report list, search, and status updates
- Supervisor General Report form
- Weapon Discharge Report form
- Subdivision applications and application status review
- Suggestions and complaints intake and review
- Reported Deputies view
- Warnings, strikes, suspensions, and termination register
- Subdivision roster views
- Statistics dashboard calculated from local prototype records
- Purged Deputies archive view
- Uniform catalog editor
- SOP and Code of Ethics local draft editors
- Rank and permissions planning matrix

## Current state: front-end prototype, no database
The site is a static front-end prototype. Forms and management screens work with browser localStorage so the interface can be tested without a backend.

**Important limitations**
- Local records exist only in the current browser profile on the current device.
- Records do not synchronize between users or devices and may be cleared by browser data cleanup.
- There is no authentication or secure identity verification.
- Rank and permission switches are planning-only UI and do not enforce access control.
- Do not enter real sensitive personnel, disciplinary, complaint, or operational information.
- Report and application submissions are not transmitted to command staff.

A database and server-side authentication/authorization layer must be implemented before this is used operationally. Static GitHub Pages alone cannot securely protect privileged data or enforce roles.

## Run locally
Open index.html in a browser, or serve the repository folder with any static web server.

## GitHub Pages
In repository settings, open **Pages**, set the source to **Deploy from a branch**, choose main and /(root), then save.

## Next phase
1. Confirm final roster fields, rank order, and subdivision structure.
2. Confirm official report types, required fields, and approval workflow.
3. Supply approved SOP, Code of Ethics, and uniform references.
4. Confirm exact rank-to-permission assignments.
5. Add database, authentication, server-side role enforcement, audit history, and shared records.

The front-end intentionally avoids inventing official policy wording or publishing fabricated personnel records.