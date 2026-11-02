import AccountCard from "../components/AccountCard";
import { getBaseUrl, type Account } from "../lib/accounts";

// Страница всегда формируется на сервере при запросе (данные не кэшируются)
async function getAccounts(): Promise<Account[]> {
  const response = await fetch(`${getBaseUrl()}/api/accounts`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось получить список счетов");
  }

  return response.json();
}

export default async function AccountsPage() {
  const accounts = await getAccounts();

  return (
    <main>
      <h1>Счета</h1>
      <p className="muted">Всего счетов: {accounts.length}</p>
      <div className="grid">
        {accounts.map((account) => (
          <AccountCard key={account.id} {...account} />
        ))}
      </div>
    </main>
  );
}
