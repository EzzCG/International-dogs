# Features

This directory contains all domain features of the application.

The project follows a feature-first architecture where each feature is isolated and self-contained.
Each feature encapsulates its own pages, components, services, utilities, and feature-specific models and constants.
This approach improves modularity, scalability, and maintainability by keeping related logic grouped together and reducing coupling between different parts of the application.

### Typical feature structure

feature-name/ :

- pages/ -> Route-level components (pages)
- components/ -> Reusable components specific to this feature
- services/ -> Feature-specific services and business logic
- utils/ -> Helper functions and utilities for the feature (optional)
- models/ -> Feature-specific models or view models (optional)
- constants/ -> Feature-specific constatns (optional)
