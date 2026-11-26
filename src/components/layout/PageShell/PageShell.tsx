import type { ReactNode } from "react";
import { AppHeader } from "../AppHeader";
import { SiteFooter } from "../SiteFooter";
import { styles } from "./PageShell.styles";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <AppHeader />
      <main className={styles.main}>{children}</main>
      <SiteFooter />
    </div>
  );
}
