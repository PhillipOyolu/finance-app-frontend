export type TransactionType = "income" | "expense";

export interface Transaction {
    id: number;
    amount: number;
    description: string | null;
    category_name: string;
    type: TransactionType;
    date: string;
}

export interface DashboardSummary {
    total_balance: number;
    monthly_income: number;
    monthly_expenses: number;
    recent_transactions: Transaction[];
}

export interface CreateTransactionPayload {
    amount: number;
    description: string;
    category_name: string;
    type: TransactionType;
}