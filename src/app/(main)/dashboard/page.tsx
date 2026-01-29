import BalanceCard from '@/components/dashboard/BalanceCard';
import SummaryCards from '@/components/dashboard/SummaryCards';
import CashFlowChart from '@/components/dashboard/CashFlowChart';
import SpendingChart from '@/components/dashboard/SpendingChart';
import styles from './page.module.css';

export default function DashboardPage() {
    return (
        <div className={styles.container}>
            <BalanceCard />
            <SummaryCards />

            <div className={styles.chartsGrid}>
                <CashFlowChart />
                <SpendingChart />
            </div>
        </div>
    );
}
