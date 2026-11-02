import Link from "next/link";
import { notFound } from "next/navigation";
import { accountTypeLabels, getBaseUrl, type Account } from "../../lib/accounts";

async function getAccount(id: string): Promise<Account | null> {
  const response = await fetch(`${getBaseUrl()}/api/accounts/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error("Не удалось получить счёт");
  }

  return response.json();
}

// Динамический маршрут: /accounts/1, /accounts/2 …
export default async function AccountPage(props: PageProps<"/accounts/[id]">) {
  const { id } = await props.params;
  const account = await getAccount(id);

  if (!account) {
    notFound();
  }

  return (
    <main>
      <h1>Счёт {account.number}</h1>
      <dl className="details">
        <dt>Владелец</dt>
        <dd>{account.ownerName}</dd>
        <dt>Тип</dt>
        <dd>{accountTypeLabels[account.type]}</dd>
        <dt>Баланс</dt>
        <dd>{account.balance.toLocaleString("ru-RU")} BYN</dd>
        <dt>Процентная ставка</dt>
        <dd>{(account.interestRate * 100).toFixed(1)} %</dd>
        <dt>Состояние</dt>
        <dd>{account.isActive ? "Активен" : "Закрыт"}</dd>
        <dt>Описание</dt>
        <dd>{account.description}</dd>
      </dl>
      <Link href="/accounts">← Ко всем счетам</Link>
    </main>
  );
}
