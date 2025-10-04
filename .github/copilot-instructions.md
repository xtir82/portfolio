# GitHub Copilot Instructions
These instructions are intended to guide GitHub Copilot in generating code that adheres to the project's coding standards and conventions.

# Stack
- React + React Router
- TypeScript
- Tailwind CSS

## Code Standards
1. Follow the Airbnb TypeScript Style Guide.
2. Follow React best practices.
3. Follow tailwindcss best practices for styling.
4. Use ESLint and Prettier for code formatting and linting.
5. Write clear and concise comments on each function and complex logic.

## Repository Structure
1. Follow a consistent folder structure for components, assets, and utilities.
2. Use clear and descriptive names for files and folders.

Folder Structure:
```
src
├── assets
│   ├── images
│   └── fonts
├── components
│   ├── Button
│   │   ├── button.tsx
├── features
│   ├── FeatureA
│   │   ├── featureA.tsx
├── hooks
├── pages
├── routes
├── layouts
├── schemas
├── config
└── utils
    └── helpers.ts
```

Naming Conventions:
Folder Names: Use kebab-case (e.g., `my-component`)
File Names: Use PascalCase (e.g., `MyComponent.tsx`)

Page Names: Use Title Case (e.g., `MyPage`)
Component Names: Use PascalCase (e.g., `MyComponent`)
Function Names: Use camelCase (e.g., `myFunction`)
Utility Functions: Use camelCase (e.g., `myUtilityFunction`)
Hook Names: Use camelCase starting with "use" (e.g., `useMyHook`)

Constants: Use UPPER_SNAKE_CASE (e.g., `MY_CONSTANT`)
Variable Names: Use camelCase (e.g., `myVariable`)

Tailwind Class Order:
1. Layout (e.g., container, box-sizing)
2. Flexbox (e.g., flex, flex-col)
3. Spacing (e.g., p-4, m-2)
4. Typography (e.g., text-lg, font-bold)
5. Colors (e.g., bg-blue-500, text-white)



## Key Guidelines
1. Use functional components for React components.
2. Keep components small and focused on a single task.
3. Use descriptive names for components and props.
4. Write unit tests for all components.