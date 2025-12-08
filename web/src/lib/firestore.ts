import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { getFirebaseClients } from "./firebase";
import { CashDeposit, PortfolioInput, RebalanceAction, Transaction } from "./types";

const { db } = getFirebaseClients();

export async function savePortfolio(userId: string, portfolio: PortfolioInput) {
  const ref = doc(db, "portfolios", userId);
  await setDoc(ref, { ...portfolio, updatedAt: Timestamp.now() }, { merge: true });
}

export async function fetchPortfolio(userId: string) {
  const snap = await getDoc(doc(db, "portfolios", userId));
  if (!snap.exists()) return null;
  return snap.data() as PortfolioInput & { updatedAt?: Timestamp };
}

export async function saveRebalanceActions(userId: string, actions: RebalanceAction[]) {
  const col = collection(db, "portfolios", userId, "rebalancing_history");
  const id = crypto.randomUUID();
  await setDoc(doc(col, id), {
    id,
    actions,
    createdAt: Timestamp.now(),
  });
}

export async function listRebalanceActions(userId: string) {
  const col = collection(db, "portfolios", userId, "rebalancing_history");
  const snaps = await getDocs(col);
  return snaps.docs.map((d) => d.data()) as Array<{
    id: string;
    actions: RebalanceAction[];
    createdAt: Timestamp;
  }>;
}

export async function saveTransaction(userId: string, tx: Transaction) {
  const col = collection(db, "transactions", userId, "records");
  await setDoc(doc(col, tx.id), {
    ...tx,
    executedAt: Timestamp.fromDate(tx.executedAt),
  });
}

export async function saveCashDeposit(userId: string, dep: CashDeposit) {
  const col = collection(db, "cash_deposits", userId, "records");
  await setDoc(doc(col, dep.id), {
    ...dep,
    executedAt: Timestamp.fromDate(dep.executedAt),
  });
}

export async function listTransactions(userId: string) {
  const snaps = await getDocs(collection(db, "transactions", userId, "records"));
  return snaps.docs.map((d) => d.data()) as Transaction[];
}

export async function listCashDeposits(userId: string) {
  const snaps = await getDocs(collection(db, "cash_deposits", userId, "records"));
  return snaps.docs.map((d) => d.data()) as CashDeposit[];
}

