# Angular Frontend - Quickstart

This folder contains sample files and step-by-step instructions to create the Angular frontend for the Car Accessories site.

Prerequisites:
- Node.js (>= 18)
- npm (or yarn)
- Angular CLI (optional: will be used in commands below)

Create a new Angular app (recommended):

```powershell
cd d:\Rabi_project
npx @angular/cli new frontend --routing --style=scss
cd frontend
npm install @angular/animations bootstrap ngx-toastr aos
ng add @angular/material  # optional
```

Add styles to `angular.json`:

```json
"styles": [
  "src/styles.scss",
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "node_modules/aos/dist/aos.css"
],
"scripts": [
  "node_modules/aos/dist/aos.js"
]
```

Set backend URL in `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000/api'
};
```

Use the example services and components in `frontend/examples/` (provided) as a reference: create `src/app/services` and `src/app/components` and copy code.

Run frontend:

```powershell
npm install
ng serve --open
```
