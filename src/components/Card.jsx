/**
 * Reusable Card container with optional header, footer, and visual variants.
 */
export function Card({
  children,
  variant = 'default',
  header = null,
  footer = null,
  as: Component = 'div',
  className = '',
  ...rest
}) {
  const classes = [
    'card',
    variant === 'interactive' ? 'card--interactive' : '',
    variant === 'featured' ? 'card--featured' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {header && <div className="card__header">{header}</div>}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </Component>
  );
}
