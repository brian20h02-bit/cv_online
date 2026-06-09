import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="mb-2 text-sm font-medium tracking-wider text-primary uppercase">
        404
      </p>
      <h1 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
        Página no encontrada
      </h1>
      <p className="mb-8 max-w-md text-base text-muted">
        La página que buscás no existe o fue movida.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
        Volver al inicio
      </Link>
    </div>
  );
}
