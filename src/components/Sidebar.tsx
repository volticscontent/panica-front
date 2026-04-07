'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ListTree, Users, Activity, Settings } from 'lucide-react';
import styles from './Sidebar.module.css';

const MENU_ITEMS = [
  { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { name: 'Logs de Vendas', icon: <Activity size={20} />, path: '/logs' },
  { name: 'Contas UTMify', icon: <Users size={20} />, path: '/accounts' },
  { name: 'Mapeamento', icon: <ListTree size={20} />, path: '/mappings' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo}>U</div>
        <h1>UTMify Hub</h1>
      </div>

      <nav className={styles.nav}>
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path} 
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.name}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.hubStatus}>
          <div className={styles.pulse} />
          <span>Hub Online</span>
        </div>
      </div>
    </aside>
  );
}
