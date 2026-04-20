# React Styling Approaches

An exercise from IT Academy exploring the three main strategies for styling React components.

## Exercise Goal

Understand how different styling strategies work in React by implementing the same `Button` component three times — once with each approach — and comparing the results.

## Stack

- React + TypeScript
- Vite

## Approaches Implemented

### 1. Inline Styles

Styles are written as a JavaScript object and passed directly to the `style` prop.

```tsx
const buttonStyle = {
  backgroundColor: 'black',
  color: 'white',
}

<button style={buttonStyle}>Click</button>
```

### 2. Traditional CSS

Styles live in a separate `.css` file and are applied via `className`.

```tsx
import './Button.css'

<button className="button">Click</button>
```

### 3. CSS Modules

Styles live in a `.module.css` file. The build tool generates unique class names automatically, scoping styles to the component.

```tsx
import styles from './Button.module.css'

<button className={styles.button}>Click</button>
```

## Comparison

### Ease of Use

| | Inline | Traditional CSS | CSS Modules |
|---|---|---|---|
| Setup | None | Simple import | Import + `styles.x` syntax |
| Dynamic styles | Easy (it's JS) | Requires extra logic | Requires extra logic |
| Co-location | Styles inside the component | Separate file | Separate file |

Inline wins for quick one-offs. CSS Modules has the most verbose setup but pays off at scale.

### Encapsulation

- **Inline** — full encapsulation; styles only exist on that element
- **Traditional CSS** — none; `.button` affects every element with that class across the entire app
- **CSS Modules** — full encapsulation; the build generates unique class names automatically

### Pseudo-class Support (`:hover`, `:focus`, etc.)

- **Inline** — not supported; this is its biggest limitation
- **Traditional CSS** — full support
- **CSS Modules** — full support (it's plain CSS under the hood)

## Conclusion

**CSS Modules offers the best of both worlds:** you write standard CSS (with pseudo-classes, media queries, animations) and get automatic encapsulation for free.

Inline styles remain useful for **truly dynamic styles** — for example, a color or size that comes from a prop or component state at runtime.
