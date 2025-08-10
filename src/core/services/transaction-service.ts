import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
  Unsubscribe,
  where,
} from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { DateFilter } from '../hooks/transaction/useGetTransaction';
import { endOfDay, startOfDay } from '~/shared/util/normalize-filter-date';

export type Transaction = {
  id: string;
  name: string;
  amount: number;
  category: string;
  date: Date;
  type: 'income' | 'outcome';
};

export type NewTransaction = {
  name: string;
  amount: number;
  category: string;
  date: Date;
  type: 'income' | 'outcome';
};

const COLLECTION_NAME = 'transaction';

function mapDoc(d: any): Transaction {
  const data = d.data();
  return {
    id: d.id,
    ...data,
    date: data.date?.toDate ? data.date.toDate() : new Date(data.date),
  } as Transaction;
}

export async function getTransactions(filter?: DateFilter) {
  const col = collection(db, COLLECTION_NAME);

  if (!filter?.startDate || !filter?.endDate) {
    const q = query(col, orderBy('date', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(mapDoc);
  }

  const start = Timestamp.fromDate(startOfDay(filter.startDate));
  const end = Timestamp.fromDate(endOfDay(filter.endDate));

  const q = query(
    col,
    where('date', '>=', start),
    where('date', '<=', end),
    orderBy('date', 'desc')
  );

  const snap = await getDocs(q);
  return snap.docs.map(mapDoc);
}

export function subscribeToTransactions(
  filter: DateFilter,
  callback: (list: Transaction[]) => void
): Unsubscribe {
  const col = collection(db, COLLECTION_NAME);

  const start = Timestamp.fromDate(startOfDay(filter.startDate));
  const end = Timestamp.fromDate(endOfDay(filter.endDate));

  const q = query(
    col,
    where('date', '>=', start),
    where('date', '<=', end),
    orderBy('date', 'desc')
  );

  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(mapDoc));
  });
}

export async function createTransaction(payload: NewTransaction) {
  await addDoc(collection(db, COLLECTION_NAME), {
    ...payload,
    date: payload.date instanceof Date ? Timestamp.fromDate(payload.date) : payload.date,
  });
}

export async function removeTransaction(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION_NAME, id));
}
