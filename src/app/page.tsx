import { Button } from "@/components/Button";
import styles from "./page.module.css";
import {Tag} from "@/components/Tag";

const variants = ["primary", "secondary", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

// Temporary component preview. The real home page comes next.
export default function Home() {
  return (
    <main className={styles.main}>
      <p className={styles.eyebrow}>DESIGN SYSTEM · PREVIEW</p>
      <h1 className={styles.title}>Button</h1>

      {variants.map((variant) => (
        <section key={variant} className={styles.row} aria-label={variant}>
          <span className={styles.label}>{variant}</span>
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={size}>
              Button {size}
            </Button>
          ))}
          <Button variant={variant} disabled>
            Disabled
          </Button>
        </section>
      ))}

    <h2 className={styles.title}>Tag</h2>
    <section className={styles.row} aria-label="tags">
        <Tag label="React" />
        <Tag label="TypeScript" />
        <Tag label="Coherent Gameface" />
    </section>
    </main>
  );
}
