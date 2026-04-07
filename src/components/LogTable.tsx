import styles from './LogTable.module.css';
import { AlertCircle, CheckCircle2, Filter } from 'lucide-react';

interface Log {
  id: string;
  receivedAt: string;
  digistoreId: string | null;
  status: string;
  errorMessage: string | null;
  payload: any;
}

interface LogTableProps {
  logs: Log[];
}

export default function LogTable({ logs }: LogTableProps) {
  return (
    <div className={`${styles.container} glass`}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Data/Hora</th>
            <th>Produto (Digistore)</th>
            <th>Cliente</th>
            <th>Valor</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id} className={styles.row}>
              <td className={styles.date}>
                {new Date(log.receivedAt).toLocaleString('pt-BR')}
              </td>
              <td className={styles.product}>
                {log.payload.product_id || 'N/A'}
              </td>
              <td className={styles.client}>
                {log.payload.email || 'Anônimo'}
              </td>
              <td className={styles.amount}>
                {parseFloat(log.payload.amount || '0').toLocaleString('pt-BR', { style: 'currency', currency: log.payload.currency || 'USD' })}
              </td>
              <td className={styles.status}>
                <span className={`${styles.badge} ${styles[log.status.toLowerCase()]}`}>
                  {log.status === 'SUCCESS' && <CheckCircle2 size={14} />}
                  {log.status === 'ERROR' && <AlertCircle size={14} />}
                  {log.status === 'FILTERED' && <Filter size={14} />}
                  {log.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {logs.length === 0 && (
        <div className={styles.empty}>Nenhum log encontrado.</div>
      )}
    </div>
  );
}
