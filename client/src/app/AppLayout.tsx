import Header from "@/widgets/Header/Header";
import { AlertContainer } from "@/features/alerts";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AlertContainer />
      <Header />
      {children}
      <footer>Footer</footer>
    </>
  );
}
