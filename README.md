# Aize List Component Assignment

This repository implements a simple list component as requested by spec, with design tokens provided.

## Project Setup

To install packages:

```
npm i
```

To run:

```
npm run dev
```

## Assumptions

- Light AI usage is okay, but the code should be human-readable and maintainable.
- Dark mode styling only as light styling was not provided
- The list component is designed to fit inside a container, and expand to the full width of said container
- A data driven component approach is applicable, assuming the components are only used in their AizeList context

## Approach

The git history is the easiest way to see my approach, but I tackled the project in this order:

1. I scaffolded out a project with Vite with the `react-ts` template project
2. I deleted unneeded assets and introduced the design tokens and svg icons
3. Installed `svgr` for adding better SVG support to React
4. Added a `reset.css` file to ensure the design would look similar across browsers
5. Provided a skeleton of the relevant components, AizeList, AizeListItem, AizeButton, AizeIcon and so on
6. Set each component up with the relevant props, thinking of the data first before implementing the design
7. Adding required functionality and hooking up individual components
8. Updating the layout of each component
9. Adding in the design tokens to each component and adjusting for any unprovided tokens (such as border radius)
10. Added a presentation component, AizeCard, for showcasing the AizeList component
11. Improved the accessibility with relevant aria attributes and semantic HTML tags
12. Started up this report :)

## Improvements

Given time, I would improve the following:

- Add a light/dark mode variant of each component
- Consider if the components should be composable rather than data driven, this was an assumption that may backfire if other components wanted to reuse the icons, title, description or button components
- Add some subtle and quick animations for items being added or removed
- Utilise a tool like Storybook for showing different states of individual components
- Use an Atomic design system approach

## Known Limitations or Unfinished Parts

- Only the AizeButton component is interactive, the AizeListItem itself doesn't have any click handlers
- No keyboard navigation support, doesn't utilise things like `role="listbox"`, tabbing only reaches the end-action buttons
- No runtime validation that AizeList takes only AizeListItem children, anything with a similar shape would pass `tsc`
- No tests
- `.title` and `description` are global classes, I could scope this purely to `AizeListItem.css`
