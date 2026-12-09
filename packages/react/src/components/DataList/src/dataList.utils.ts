export interface RowProps {
  id: number;
  date: Date;
  clientName: string;
  total: string;
  qty: string;
  status: boolean;
}

const SAMPLE_CLIENTS = [
  "Alice Johnson",
  " Bruno Silva",
  "Carla Costa",
  "Daniel Santos",
  "Elena Rocha",
  " Felipe Lima",
  "Gabriela Souza",
  "Henrique Oliveira",
  " Isabella Ferreira",
  " Lucas Almeida"
].map((name) => name.trim());

export const generateOrders = (count: number): RowProps[] => {
  const baseDate = new Date("2026-01-20T12:00:00Z");
  const orders: RowProps[] = [];
  for (let i = 1; i <= count; i += 1) {
    const orderDate = new Date(baseDate);
    orderDate.setDate(baseDate.getDate() - (i % 15));
    const amount = (((i * 1379) % 9800) + 125) / 10;
    orders.push({
      id: i,
      date: orderDate,
      clientName: SAMPLE_CLIENTS[(i - 1) % SAMPLE_CLIENTS.length],
      total: `R$${amount.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`,
      qty: String(((i * 3) % 9) + 1),
      status: false
    });
  }
  return orders.reverse();
};

export function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    year: "2-digit",
    month: "short",
    day: "numeric"
  };
  return date.toLocaleDateString("en-US", options);
}
