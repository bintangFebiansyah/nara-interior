# Application Flow — NARA Living & Space

Dokumen ini menjelaskan alur pengunjung, struktur navigasi, interaksi inti, dan deployment untuk website MVP NARA.

## 1. Sitemap

```mermaid
flowchart TD
    HOME[Home /] --> ABOUT[About /about/]
    HOME --> SERVICES[Services /services/]
    HOME --> PROJECTS[Projects /projects/]
    PROJECTS --> DETAIL[Project Detail /projects/slug/]
    HOME --> PROCESS[Our Process /process/]
    HOME --> CONTACT[Contact /contact/]
    ABOUT --> CONTACT
    SERVICES --> CONTACT
    DETAIL --> CONTACT
    PROCESS --> CONTACT
    HOME -. switch language .-> ENHOME[English Home /en/]
    ENHOME --> ENABOUT[English About]
    ENHOME --> ENSERVICES[English Services]
    ENHOME --> ENPROJECTS[English Projects]
    ENPROJECTS --> ENDETAIL[English Project Detail]
    ENHOME --> ENPROCESS[English Process]
    ENHOME --> ENCONTACT[English Contact]
```

## 2. Pengunjung dari homepage

```mermaid
flowchart TD
    A[Visitor opens website] --> B[Homepage]
    B --> C{Visitor intent}
    C -->|Learn about NARA| D[About page]
    C -->|Find a service| E[Services page]
    C -->|See examples| F[Projects listing]
    C -->|Understand workflow| G[Our Process page]
    C -->|Ready to talk| H[Contact page / WhatsApp]
    F --> I[Choose Residential or Commercial]
    I --> J[Open project detail]
    J --> K[Explore project information and gallery]
    K --> H
    D --> H
    E --> H
    G --> H
```

## 3. Primary navigation

Desktop header:

- Wordmark NARA Living & Space.
- Home.
- About.
- Services.
- Projects.
- Process.
- Contact.
- Language switcher `ID | EN`.
- Primary CTA `Konsultasikan Proyek`.

Mobile header:

- Wordmark.
- Menu toggle with accessible label.
- Language switcher remains easy to reach (inside menu is acceptable if clear).
- Contact CTA remains visible in menu or as a clear mobile action.

Footer repeats key routes, core services, and configured contact methods.

## 4. Language flow

1. First visit defaults to Indonesian (`/`).
2. Selecting EN navigates to the equivalent English route (`/en/`).
3. Selecting ID from an English page returns to the equivalent Indonesian route.
4. If an equivalent page is unavailable, navigate to the relevant language homepage or show a clear fallback; do not leave a dead link.
5. Use localized navigation labels, metadata, form labels, validation messages, buttons, and project descriptions.
6. Optionally remember the manually selected language in browser storage, but do not force a redirect that prevents users or search engines from accessing either language.

## 5. Portfolio browsing flow

```mermaid
flowchart TD
    A[Open Projects page] --> B[Show all projects by default]
    B --> C{Choose category}
    C -->|All| D[Show all projects]
    C -->|Residential| E[Show residential projects]
    C -->|Commercial| F[Show commercial projects]
    D --> G[Select project card]
    E --> G
    F --> G
    G --> H[Project detail]
    H --> I[View concept brief and image gallery]
    I --> J[CTA: Discuss a similar project]
    J --> K[Contact page or WhatsApp]
```

Filter behavior:

- Filters are client-side for MVP.
- The active filter must be visually and programmatically identifiable.
- Provide a clear reset (`All`).
- Each project card has a descriptive title, category, short description, and accessible link.
- Every project detail page shows a visible Concept Project / Concept Visualization label.

## 6. Contact and consultation flow

### 6.1 Direct WhatsApp

```mermaid
flowchart TD
    A[Visitor clicks WhatsApp CTA] --> B[Read configured NARA WhatsApp number]
    B --> C{Number configured?}
    C -->|Yes| D[Build wa.me URL with encoded greeting]
    D --> E[Open WhatsApp]
    C -->|No| F[Show setup / demo notice]
```

### 6.2 Consultation form

```mermaid
flowchart TD
    A[Open Contact / Consultation form] --> B[Enter name and WhatsApp]
    B --> C[Choose Residential or Commercial]
    C --> D[Choose service and enter project location]
    D --> E[Add optional room, budget, timeline]
    E --> F[Describe needs]
    F --> G[Submit]
    G --> H{Client-side validation passes?}
    H -->|No| I[Show field-level errors]
    I --> B
    H -->|Yes| J{NARA WhatsApp configured?}
    J -->|No| K[Show clear demo/configuration message]
    J -->|Yes| L[Format and URL-encode inquiry message]
    L --> M[Open WhatsApp with prefilled message]
    M --> N[Visitor reviews and sends message in WhatsApp]
```

Suggested WhatsApp message structure:

```text
Halo NARA Living & Space, saya ingin berkonsultasi mengenai proyek interior.

Nama: [name]
Nomor WhatsApp: [phone]
Jenis proyek: [Residential / Commercial]
Layanan: [service]
Jenis ruang: [room type]
Lokasi proyek: [location]
Estimasi anggaran: [budget, optional]
Kebutuhan: [description]

Mohon informasi mengenai langkah konsultasi selanjutnya. Terima kasih.
```

The website does not store submissions. The visitor must review and send the prepared message inside WhatsApp.

## 7. Service discovery flow

```mermaid
flowchart LR
    A[Services page] --> B[Residential Interior]
    A --> C[Commercial / Office Interior]
    A --> D[Design & Build]
    A --> E[Renovation]
    A --> F[Custom Furniture]
    B --> G[Consultation]
    C --> G
    D --> G
    E --> G
    F --> G
```

Each service description should explain:

- Who it is for.
- What problem or need it addresses.
- What the service includes.
- What the next step is.

Do not publish binding prices or unsupported guarantees in MVP.

## 8. Build and deployment flow

```mermaid
flowchart TD
    A[Developer works locally] --> B[Run typecheck / lint]
    B --> C[Run npm run build]
    C --> D{Build succeeds?}
    D -->|No| E[Fix errors]
    E --> B
    D -->|Yes| F[Push branch to Git provider]
    F --> G[Vercel Preview Deployment]
    G --> H[Check desktop, mobile, routes, forms, metadata]
    H --> I{Ready for production?}
    I -->|No| E
    I -->|Yes| J[Merge to production branch]
    J --> K[Vercel Production Deployment]
```

MVP is static. For Vercel deployment, use `npm run build` and publish `dist/`. No Vercel adapter is required unless the project later adopts server-side rendering or optional Vercel-specific server features.
