import styles from "./Tag.module.css";
import type { HTMLAttributes } from "react"

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
    label: string;
}

/**
 * Mirrors the Figma "Tag" component.
 */
export function Tag({
                        label,
                        className,
                           ...rest
                       }: TagProps) {
    const classes = [styles.tag, className]
        .filter(Boolean)
        .join(" ");

    return (
        <span className={classes} {...rest}>
            {label}
        </span>
    );
}
