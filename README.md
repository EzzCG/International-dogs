# Fever Pets

## Project Description

Fever Pets is a frontend application that displays pets retrieved from a backend API.  
Users can browse pets, sort them by different attributes, view detailed information, and see the pet of the day.

This project is built with Angular using a feature-based architecture focused on scalability, maintainability, and performance.

---

## Tech Stack

- Angular (Standalone Components)
- TypeScript
- RxJS
- Angular Signals
- SCSS
- REST API

---

## How to Run

Install dependencies:

```bash
npm install
```

Start development server:

```bash
ng serve
```

Open: http://localhost:4200

## Code Quality & Formatting

To maintain code quality and consistency across the project, the following tools are used:

- ESLint – Static code analysis to detect errors, enforce best practices, and maintain code quality.
- Prettier – Automatic code formatter to ensure consistent code style and formatting.

Run linting:

```bash
npm run lint
```

Format code:

```bash
npm run format
```

## Project Architecture

The project follows a feature-first architecture:

    src/app/
      core/       -> API services, models, global services
      shared/     -> reusable components, pipes, utilities
      features/   -> application features (pets)

## Pets feature structure:

    features/pets/
      pages/
      components/
      services/
      utils/
      models/
      constants/

This structure improves scalability, modularity, and separation of concerns.

## Architecture Principles

- Feature-first architecture for scalability
- Core layer for shared API communication and shared models
- Shared layer for reusable UI components
- Route-level lazy loading for feature pages
- Separation between domain models, API services, and UI components
- Domain-specific logic (such as pet health) is implemented outside UI components using utility functions and strategy-based calculators to keep business logic reusable, testable, and extensible.

## Architectural Decisions

- Server-side sorting is used to support scalability with large datasets
- Sorting state is stored in URL query parameters to preserve state during navigation and refresh
- Health is handled on the client side as a derived domain value
- Pet of the day is persisted per calendar day using local storage
- RxJS is used for API communication
- Angular Signals are used for UI state management
- Standalone components and lazy-loaded routes are used to keep the application modern and modular

## Routing

- / -> Pets list page
- /pets/:id -> Pet detail page
- Query params are used for sorting
- Query parameter parsing is isolated in a dedicated method to keep route-driven state easier to maintain and extend

## Git Workflow & Naming Conventions

### Branch Naming

Branches follow this format:

- chore/project-skeleton
- feat/pets-api
- feat/pets-list
- feat/pet-detail
- feat/pet-health
- test/health-logic
- chore/final-polish

### Commit Naming

Commits follow Conventional Commits:
<type>(optional-scope): description

Examples:

- feat(pets): add pets list page
- feat(api): implement pets API service
- fix(pets): fix sorting issue
- docs(readme): update architecture documentation
- chore(app): project setup
- test(health): add health calculation tests

---

## API Layer

The application communicates with the backend using a dedicated API service layer located in `core/api`.

The pets API service supports:

- Fetching pets list
- Fetching pet details by id
- Server-side sorting
- Server-side pagination
- Server-side filtering

Query parameters are mapped to the backend API parameters:

- `_sort`
- `_order`
- `_page`
- `_limit`

This approach ensures scalability when handling large datasets.

## Pets List Page

The home page displays the list of pets retrieved from the backend API.

The page uses a feature state service (`PetsListStateService`) to manage:

- Pets list state
- Loading state
- Error state
- sorting state
- pet of the day state

The page component is responsible only for orchestration and template rendering, while data fetching and state management are handled by the feature service.

This separation improves maintainability and scalability.

## Sorting & URL State

The application uses URL query parameters as the single source of truth for list state (sorting, filtering, pagination). The pets list supports server-side sorting.

Sorting parameters are stored in the URL query parameters:

- `sort`
- `order`

Example:

```bash
/?sort=weight&order=desc
```

This approach ensures:

- Sorting state persists on refresh
- Browser back/forward navigation works correctly
- The URL can be shared with the same sorting state
- The application is scalable for pagination and filtering in the future

## Pet Detail Page

The application includes a detail page for each pet at `/pets/:id`.

The detail page:

- Fetches the selected pet by id
- Displays full pet information
- Supports navigation back to the pets list
- Preserves list query parameters during navigation

## Pet Health

Pet health is not stored in the backend and is calculated on the client side as a derived domain value.

The health calculation uses a calculator strategy pattern:

- default health calculator
- cat-specific health calculator
- calculator map by pet kind

This makes the health logic extensible for future pet types with different health rules.

## Pet of the Day

The home page includes a "Pet of the day" action.

The feature uses a dedicated `PetOfTheDayService` and stores the selected pet id together with the current day in local storage.

Key design decisions:

- the selected pet id is persisted, not the array index
- the value is reused for the whole day
- the calculation is triggered only when the user clicks the button
- the same local storage key is overwritten daily
- visibility state is kept separate from persisted pet data to avoid unnecessary local storage reads

This keeps the implementation simple, readable, and stable even if the pets list changes.

## Testing Strategy

The project does not aim for exhaustive test coverage.

Instead, tests focus on the most important areas of the application:

- domain logic (`pet-health.util`)
- persistence and daily selection logic (`PetOfTheDayService`)
- backend communication (`PetsApiService`)
- feature state services (`PetsListStateService`, `PetDetailStateService`)
- page integration behavior (`PetsListPage`)
- routing integration for query-param-based sorting
- basic standalone component setup for presentational components

Testing approach:

- pure services are tested in isolation
- dependencies are mocked when testing state services and pages
- HTTP requests are tested with Angular HTTP testing utilities
- one real router integration test is used for navigation/query param behavior
- presentational components are kept lightweight and tested with the minimum required setup

This approach prioritizes core logic, edge cases, and engineering maturity over superficial coverage.

## Shared UI State Handling

The application uses a reusable `PageStateComponent` to standardize loading and error rendering across pages.

This avoids duplicated page-state template logic and keeps page templates focused on their success content.

## Styling Approach

Styling is split into two layers:

- global styles for shared design tokens and common UI elements
- component styles for layout and feature-specific composition

This keeps visual consistency high while avoiding duplicated styling rules.

## Continuous Integration

A basic Continuous Integration (CI) pipeline is included using GitHub Actions.

The pipeline runs automatically on push and pull requests and performs the following steps:

- Install dependencies
- Run linting
- Run unit tests
- Build the production bundle
- Upload the build artifact

### Purpose of CI

The goal of the CI pipeline is to maintain code quality and prevent regressions by ensuring that:

- The code compiles successfully
- Linting rules are respected
- Tests pass
- The application can be built for production

This improves both **developer experience** and **user experience**, since broken builds, lint errors, or failing tests are detected early before code is merged.

### Future CI Improvements

In a real production environment, the CI pipeline could be extended to:

- Enforce required checks before merging into the main branch
- Automatically deploy the application after successful builds
- Build and publish Docker images
- Run end-to-end tests
- Perform bundle size and performance checks

The uploaded build artifact can already be used as a base for future deployment workflows.

## Future Improvements

The current architecture was designed with scalability in mind.  
Several features could be added in the future without major architectural changes:

### Data & Performance

- Pagination UI for large datasets
- Filtering UI
- API response caching
- Loading skeletons
- Virtual scrolling for very large lists
- Bundle size monitoring and performance checks

### Internationalization & Localization

Since the application may be used in different countries, the following improvements could be added:

- Internationalization (i18n) for multiple languages
- Unit conversion (metric / imperial)
- Locale-based date, number, and formatting support
- Translatable labels and UI text
- Currency and measurement localization if required

### UI & UX

- Enhanced error handling UI
- Fallback images for broken thumbnails
- Further responsive and visual polish
- Accessibility improvements (ARIA, keyboard navigation)

### Architecture & Infrastructure

- Global state management if feature complexity grows (e.g. NgRx)
- Docker container for production builds
- Extended CI/CD pipeline with automatic deployment
