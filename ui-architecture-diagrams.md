# Визуальные диаграммы архитектуры UI PRAISER

## 1. Общая структура макета

```mermaid
graph TD
    A[Header] --> B[Logo & Brand]
    A --> C[Page Title]
    A --> D[Breadcrumbs]
    A --> E[Quick Actions]
    A --> F[Theme Toggle]
    
    G[Sidebar] --> H[PRAISER Logo]
    G --> I[Dashboard]
    G --> J[Suppliers]
    G --> K[Sites]
    G --> L[Matching]
    G --> M[Exports]
    G --> N[Settings]
    
    O[Main Content] --> P[Content Container]
    P --> Q[Page Content]
    
    A --> O
    G --> O
```

## 2. Иерархия компонентов

```mermaid
graph TD
    A[App] --> B[Layout]
    B --> C[Header]
    B --> D[Sidebar]
    B --> E[Main Content]
    
    C --> F[Navigation]
    C --> G[Breadcrumbs]
    C --> H[Theme Toggle]
    
    D --> I[Logo]
    D --> J[Navigation Items]
    D --> K[User Menu]
    
    E --> L[Page Header]
    E --> M[Content Area]
    E --> N[Footer]
    
    M --> O[Cards]
    M --> P[Tables]
    M --> Q[Forms]
    M --> R[Modals]
    
    O --> S[Metric Cards]
    O --> T[Supplier Cards]
    O --> U[Export Blocks]
    
    P --> V[Data Tables]
    P --> W[Matching Tables]
    
    Q --> X[Search Forms]
    Q --> Y[Settings Forms]
```

## 3. Цветовая схема

```mermaid
graph LR
    A[Light Theme] --> B[Background: #f5f5f7]
    A --> C[Cards: #ffffff]
    A --> D[Text Primary: #111827]
    A --> E[Text Secondary: #6b7280]
    A --> F[Accent: #2563eb]
    A --> G[Success: #22c55e]
    A --> H[Warning: #f59e0b]
    A --> I[Error: #ef4444]
    
    J[Dark Theme] --> K[Background: #020617]
    J --> L[Cards: #111827]
    J --> M[Text Primary: #e5e7eb]
    J --> N[Text Secondary: #9ca3af]
    J --> O[Accent: #3b82f6]
    J --> P[Success: #22c55e]
    J --> Q[Warning: #f59e0b]
    J --> R[Error: #ef4444]
```

## 4. Типографика

```mermaid
graph TD
    A[Font Family] --> B[Inter]
    A --> C[System Fallbacks]
    
    D[Font Sizes] --> E[XS: 12px - Labels]
    D --> F[SM: 14px - Body Text]
    D --> G[Base: 16px - Secondary]
    D --> H[LG: 18px - Subheadings]
    D --> I[XL: 20px - Cards]
    D --> J[2XL: 24px - Page Headers]
    
    K[Font Weights] --> L[Normal: 400]
    K --> M[Medium: 500 - Headers]
    K --> N[Semibold: 600 - Emphasis]
    K --> O[Bold: 700 - Strong]
```

## 5. Структура экранов PRAISER

```mermaid
graph TD
    A[Dashboard] --> B[Metric Cards]
    A --> C[Recent Activity]
    A --> D[Quick Actions]
    
    E[Suppliers] --> F[Supplier List]
    E --> G[Add Supplier Form]
    E --> H[Supplier Details]
    
    I[Sites] --> J[Sites Grid]
    I --> K[Site Configuration]
    I --> L[Export History]
    
    M[Matching] --> N[Matching Table]
    M --> O[Auto-Match Controls]
    M --> P[Manual Match Modal]
    
    Q[Exports] --> R[Export Options]
    Q --> S[Download History]
    Q --> T[Export Settings]
```

## 6. Компонентная архитектура

```mermaid
graph TD
    A[Base Components] --> B[Button]
    A --> C[Input]
    A --> D[Card]
    A --> E[Table]
    A --> F[Modal]
    A --> G[Dropdown]
    A --> H[Toggle]
    
    I[Business Components] --> J[MetricCard]
    I --> K[SupplierCard]
    I --> L[StatusLabel]
    I --> M[ProgressBar]
    I --> N[ExportBlock]
    I --> O[MatchingRow]
    
    P[Layout Components] --> Q[Header]
    P --> R[Sidebar]
    P --> S[PageHeader]
    P --> T[Breadcrumbs]
    
    U[Utility Components] --> V[Skeleton]
    U --> W[Spinner]
    U --> X[EmptyState]
    U --> Y[ErrorBoundary]
```

## 7. Flow пользовательского взаимодействия

```mermaid
sequenceDiagram
    participant U as User
    participant L as Layout
    participant S as Sidebar
    participant C as Content
    participant T as Theme Toggle
    
    U->>L: Загрузка приложения
    L->>S: Отображение навигации
    L->>C: Загрузка контента страницы
    
    U->>S: Клик на пункт меню
    S->>L: Запрос на навигацию
    L->>C: Загрузка новой страницы
    
    U->>T: Переключение темы
    T->>L: Применение новой темы
    L->>S: Обновление стилей
    L->>C: Обновление стилей
```

## 8. Адаптивность

```mermaid
graph LR
    A[Desktop] --> B[Sidebar: 260px]
    A --> C[Content: Max-width]
    A --> D[Header: Full width]
    
    E[Tablet] --> F[Sidebar: Collapsible]
    E --> G[Content: Full width]
    E --> H[Header: Compact]
    
    I[Mobile] --> J[Sidebar: Hidden]
    I --> K[Content: Full width]
    I --> L[Header: Minimal]
    I --> M[Bottom Navigation]
```

## 9. Состояния компонентов

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Loading: Начало операции
    Loading --> Success: Успешное завершение
    Loading --> Error: Ошибка
    Error --> Idle: Повторная попытка
    Success --> Idle: Возврат к норме
    
    Idle --> Hover: Наведение мыши
    Hover --> Idle: Уход мыши
    Hover --> Active: Клик
    Active --> Idle: Завершение действия
```

## 10. Интеграция с бэкендом

```mermaid
graph TD
    A[Frontend Components] --> B[API Services]
    B --> C[HTTP Client]
    C --> D[NestJS Backend]
    D --> E[Database Layer]
    D --> F[Business Logic]
    D --> G[External APIs]
    
    H[State Management] --> I[React Query]
    I --> B
    
    J[Authentication] --> K[JWT Tokens]
    K --> C
    
    L[Error Handling] --> M[Global Error Handler]
    M --> A