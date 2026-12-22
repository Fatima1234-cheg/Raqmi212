import { Container, Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { MoroccanPattern } from "@/components/ui/MoroccanPattern";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFoundPage() {
  const { t } = useI18n();
  useDocumentTitle("404 — Raqmi212");

  return (
    <Section className="relative flex min-h-[80svh] items-center overflow-hidden">
      <MoroccanPattern className="pointer-events-none absolute inset-0 opacity-[0.05]" />
      <Container className="relative text-center">
        <p className="font-display text-[clamp(5rem,18vw,12rem)] font-extrabold leading-none text-stroke">
          404
        </p>
        <h1 className="mt-4 display-md">{t.notFound.title}</h1>
        <p className="lead mx-auto mt-4 max-w-md">{t.notFound.text}</p>
        <div className="mt-9 flex justify-center">
          <Button to="/" variant="primary">
            {t.common.backHome}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
