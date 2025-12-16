# Детальные спецификации компонентов UI PRAISER

## 1. Базовые компоненты

### 1.1 Button Component

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}
```

```css
/* Primary Button */
.btn-primary {
  background: var(--accent-primary);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  font-weight: 500;
  font-size: var(--text-sm);
  transition: all 0.2s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-primary-hover);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* Ghost Button */
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  font-weight: 500;
  font-size: var(--text-sm);
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-ghost:hover:not(:disabled) {
  background: var(--bg-tertiary);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
}

/* Sizes */
.btn-sm {
  padding: 0.375rem 0.75rem;
  font-size: var(--text-xs);
}

.btn-lg {
  padding: 0.75rem 1.5rem;
  font-size: var(--text-base);
}
```

### 1.2 Card Component

```typescript
interface CardProps {
  variant: 'default' | 'bordered' | 'elevated';
  padding: 'sm' | 'md' | 'lg';
  hover?: boolean;
  children: React.ReactNode;
  className?: string;
}
```

```css
.card {
  background: var(--bg-secondary);
  border-radius: 0.625rem;
  transition: all 0.2s ease;
}

.card-default {
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}

.card-bordered {
  border: 2px solid var(--border-color);
  box-shadow: none;
}

.card-elevated {
  border: none;
  box-shadow: var(--shadow-md);
}

.card-hover:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* Padding variants */
.card-padding-sm {
  padding: 1rem;
}

.card-padding-md {
  padding: 1.5rem;
}

.card-padding-lg {
  padding: 2rem;
}
```

### 1.3 Input Component

```typescript
interface InputProps {
  type: 'text' | 'email' | 'password' | 'number';
  label?: string;
  placeholder?: string;
  error?: string;
  helper?: string;
  required?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  value?: string;
  onChange?: (value: string) => void;
}
```

```css
.input-wrapper {
  margin-bottom: 1.5rem;
}

.input-label {
  display: block;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.input-label.required::after {
  content: ' *';
  color: var(--error);
}

.input-container {
  position: relative;
}

.input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  font-size: var(--text-sm);
  background: var(--bg-secondary);
  color: var(--text-primary);
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input.error {
  border-color: var(--error);
}

.input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input:disabled {
  background: var(--bg-tertiary);
  opacity: 0.6;
  cursor: not-allowed;
}

.input-helper {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin-top: 0.25rem;
}

.input-error {
  font-size: var(--text-xs);
  color: var(--error);
  margin-top: 0.25rem;
}
```

## 2. Бизнес-компоненты PRAISER

### 2.1 MetricCard Component

```typescript
interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease' | 'neutral';
  };
  icon?: React.ReactNode;
  loading?: boolean;
}
```

```css
.metric-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.625rem;
  padding: 1.5rem;
  transition: all 0.2s ease;
}

.metric-card:hover {
  box-shadow: var(--shadow-md);
}

.metric-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.metric-title {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
}

.metric-icon {
  width: 2rem;
  height: 2rem;
  border-radius: 0.375rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(37, 99, 235, 0.1);
  color: var(--accent-primary);
}

.metric-value {
  font-size: 2rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 0.5rem;
}

.metric-change {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: var(--text-sm);
  font-weight: 500;
}

.metric-change.increase {
  color: var(--success);
}

.metric-change.decrease {
  color: var(--error);
}

.metric-change.neutral {
  color: var(--text-secondary);
}
```

### 2.2 SupplierCard Component

```typescript
interface SupplierCardProps {
  supplier: {
    id: number;
    name: string;
    defaultCurrency: string;
    productCount: number;
    mappingProgress: number;
    lastUpdate: Date;
  };
  onEdit?: () => void;
  onDelete?: () => void;
  onViewProducts?: () => void;
}
```

```css
.supplier-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 0.625rem;
  padding: 1.5rem;
  transition: all 0.2s ease;
}

.supplier-card:hover {
  box-shadow: var(--shadow-md);
}

.supplier-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.supplier-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--accent-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: var(--text-lg);
}

.supplier-info h3 {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.supplier-meta {
  display: flex;
  gap: 1rem;
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.supplier-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.stat-item {
  text-align: center;
}

.stat-value {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.mapping-progress {
  margin-bottom: 1rem;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.progress-label {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-primary);
}

.progress-value {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--accent-primary);
}

.progress-bar {
  width: 100%;
  height: 0.5rem;
  background: var(--border-color);
  border-radius: 0.25rem;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--success);
  transition: width 0.3s ease;
}

.supplier-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}
```

### 2.3 StatusLabel Component

```typescript
interface StatusLabelProps {
  status: 'auto_sku' | 'auto_name' | 'manual' | 'pending' | 'error';
  confidence?: number;
}
```

```css
.status-label {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.status-auto-sku {
  background: rgba(37, 99, 235, 0.1);
  color: var(--accent-primary);
}

.status-auto-name {
  background: rgba(34, 197, 94, 0.1);
  color: var(--success);
}

.status-manual {
  background: rgba(168, 85, 247, 0.1);
  color: #a855f7;
}

.status-pending {
  background: rgba(245, 158, 11, 0.1);
  color: var(--warning);
}

.status-error {
  background: rgba(239, 68, 68, 0.1);
  color: var(--error);
}

.confidence-indicator {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.5;
}
```

### 2.4 MatchingTable Component

```typescript
interface MatchingTableProps {
  data: MatchingRow[];
  loading?: boolean;
  onAutoMatch?: () => void;
  onManualMatch?: (siteProductId: number, supplierProductId: number) => void;
  onUnmatch?: (linkId: number) => void;
}
```

```css
.matching-table {
  background: var(--bg-secondary);
  border-radius: 0.625rem;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.table-header {
  background: var(--bg-tertiary);
  border-bottom: 1px solid var(--border-color);
}

.table-row {
  border-bottom: 1px solid var(--border-color);
  transition: background-color 0.2s ease;
}

.table-row:hover {
  background: var(--bg-tertiary);
}

.table-row:last-child {
  border-bottom: none;
}

.table-cell {
  padding: 1rem;
  font-size: var(--text-sm);
  color: var(--text-primary);
}

.product-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.product-icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.375rem;
  background: var(--bg-tertiary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  color: var(--text-secondary);
}

.product-info h4 {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.product-sku {
  font-size: var(--text-xs);
  color: var(--text-secondary);
}

.confidence-bar {
  width: 4rem;
  height: 0.5rem;
  background: var(--border-color);
  border-radius: 0.25rem;
  overflow: hidden;
}

.confidence-fill {
  height: 100%;
  background: linear-gradient(to right, var(--error), var(--warning), var(--success));
}

.table-actions {
  display: flex;
  gap: 0.5rem;
}
```

## 3. Layout компоненты

### 3.1 Sidebar Component

```typescript
interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  currentPath: string;
}
```

```css
.sidebar {
  width: 16rem; /* 256px */
  background: var(--bg-secondary);
  border-right: 1px solid var(--border-color);
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 50;
  transition: transform 0.3s ease;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid var(--border-color);
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.logo-icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  background: var(--accent-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: var(--text-lg);
}

.logo-text {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text-primary);
}

.sidebar-nav {
  padding: 1rem 0;
}

.nav-section {
  margin-bottom: 2rem;
}

.nav-section-title {
  padding: 0 1.5rem;
  margin-bottom: 0.5rem;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.2s ease;
  position: relative;
}

.nav-item:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(37, 99, 235, 0.1);
  color: var(--accent-primary);
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--accent-primary);
}

.nav-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.nav-text {
  font-weight: 500;
}

.sidebar-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color);
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-toggle:hover {
  background: var(--bg-primary);
}
```

### 3.2 Header Component

```typescript
interface HeaderProps {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}
```

```css
.header {
  height: 4rem;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  margin-left: 16rem;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-sm);
}

.breadcrumb-item {
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb-item:hover {
  color: var(--text-primary);
}

.breadcrumb-separator {
  color: var(--text-tertiary);
}

.breadcrumb-item.active {
  color: var(--text-primary);
  font-weight: 500;
}

.page-title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--text-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
```

## 4. Утилитарные компоненты

### 4.1 Skeleton Component

```css
.skeleton {
  background: linear-gradient(90deg, var(--bg-tertiary) 25%, var(--border-color) 50%, var(--bg-tertiary) 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 0.375rem;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.skeleton-text {
  height: 1rem;
  margin-bottom: 0.5rem;
}

.skeleton-text.title {
  height: 1.5rem;
  width: 60%;
}

.skeleton-text.subtitle {
  height: 1.25rem;
  width: 40%;
}

.skeleton-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
}

.skeleton-card {
  height: 6rem;
  margin-bottom: 1rem;
}
```

### 4.2 LoadingSpinner Component

```css
.spinner {
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid var(--border-color);
  border-top: 2px solid var(--accent-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-sm {
  width: 1rem;
  height: 1rem;
  border-width: 1.5px;
}

.spinner-lg {
  width: 2rem;
  height: 2rem;
  border-width: 3px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
```

## 5. Адаптивность

```css
/* Desktop */
@media (min-width: 1024px) {
  .sidebar {
    transform: translateX(0);
  }
  
  .sidebar.collapsed {
    transform: translateX(-100%);
  }
  
  .header {
    margin-left: 16rem;
  }
  
  .main-content {
    margin-left: 16rem;
  }
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  .sidebar {
    transform: translateX(-100%);
  }
  
  .sidebar.open {
    transform: translateX(0);
  }
  
  .header {
    margin-left: 0;
  }
  
  .main-content {
    margin-left: 0;
  }
}

/* Mobile */
@media (max-width: 767px) {
  .sidebar {
    transform: translateX(-100%);
  }
  
  .sidebar.open {
    transform: translateX(0);
  }
  
  .header {
    margin-left: 0;
    padding: 0 1rem;
  }
  
  .main-content {
    margin-left: 0;
    padding: 1rem;
  }
  
  .metric-card {
    margin-bottom: 1rem;
  }
  
  .supplier-stats {
    grid-template-columns: 1fr;
  }
  
  .table-container {
    overflow-x: auto;
  }
}
```

Эти спецификации обеспечат консистентный, современный и функциональный интерфейс для сервиса PRAISER в соответствии с требованиями.