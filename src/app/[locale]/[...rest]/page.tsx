import { notFound } from 'next/navigation';

/** Encaminha caminhos desconhecidos para o 404 localizado. */
export default function CatchAllPage() {
  notFound();
}
