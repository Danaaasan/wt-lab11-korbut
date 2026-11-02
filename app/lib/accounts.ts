// Данные предметной области «Банк»: те же пять счетов, что в лабораторных работах WT-5…WT-12

export type AccountType = "Savings" | "Checking" | "Deposit";

export type Account = {
  id: number;
  number: string;
  ownerName: string;
  type: AccountType;
  balance: number;
  interestRate: number;
  isActive: boolean;
  description: string;
};

export const accountTypeLabels: Record<AccountType, string> = {
  Savings: "Сберегательный",
  Checking: "Текущий",
  Deposit: "Срочный вклад",
};

export const accounts: Account[] = [
  { id: 1, number: "BY01-0001", ownerName: "Моргенштерн И.И.", type: "Savings", balance: 1400, interestRate: 0.05, isActive: true, description: "Накопительный счёт" },
  { id: 2, number: "BY02-0002", ownerName: "Искусственный Интеллект А.С.", type: "Checking", balance: 450, interestRate: 0.005, isActive: true, description: "Расчётный счёт" },
  { id: 3, number: "BY03-0003", ownerName: "Кишиба Рохан", type: "Deposit", balance: 7000, interestRate: 0.12, isActive: true, description: "Срочный вклад на 12 месяцев" },
  { id: 4, number: "BY01-0004", ownerName: "Искусственный Интеллект А.С.", type: "Savings", balance: 300, interestRate: 0.05, isActive: true, description: "Резервный счёт" },
  { id: 5, number: "BY02-0005", ownerName: "Моргенштерн И.И.", type: "Checking", balance: 2500, interestRate: 0.005, isActive: false, description: "Закрыт по заявлению клиента" },
];

// Адрес собственного API для серверных компонентов (серверный fetch требует абсолютный URL)
export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_BASE_URL ?? `http://localhost:${process.env.PORT ?? 3000}`;
}
