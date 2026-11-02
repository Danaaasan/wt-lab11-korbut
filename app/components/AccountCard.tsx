import Link from "next/link";
import { accountTypeLabels, type AccountType } from "../lib/accounts";

// Параметры компонента (props)
type AccountCardProps = {
  id: number;
  number: string;
  ownerName: string;
  type: AccountType;
  balance: number;
  interestRate: number;
  isActive: boolean;
  description: string;
};

// Карточка счёта: категория (тип), описание, признак активности и кнопка перехода
export default function AccountCard({
  id,
  number,
  ownerName,
  type,
  balance,
  interestRate,
  isActive,
  description,
}: AccountCardProps) {
  return (
    <article className="card">
      <h2>{number}</h2>
      <p className="muted">{ownerName}</p>
      <p>
        <span className="badge">{accountTypeLabels[type]}</span>{" "}
        <span className={isActive ? "badge ok" : "badge off"}>
          {isActive ? "Активен" : "Закрыт"}
        </span>
      </p>
      <p>
        Баланс: <strong>{balance.toLocaleString("ru-RU")} BYN</strong>
      </p>
      <p>Ставка: {(interestRate * 100).toFixed(1)} %</p>
      <p className="muted">{description}</p>
      <Link className="button" href={`/accounts/${id}`}>
        Подробнее
      </Link>
    </article>
  );
}
