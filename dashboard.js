/* Money Mind — dashboard.js: shared by both editions (multi at root, company in /company/).
   Extracted verbatim from the HTML pages; edit here once, both editions update. */
const BUSINESS_TEMPLATES = {
    trading: {
        label: 'Trading Company',
        companyName: 'Horizon Trading & Supplies Co.',
        tagline: 'Trading Enterprise — Multi-Step Income Statement & Perpetual Inventory Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Merchandise Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Furniture & Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '202', name: 'Accrued Expenses', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Sales Revenue', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Cost of Goods Sold', category: 'Expenses', subCategory: 'Cost of Goods Sold', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Salaries & Wages Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Rent & Utilities Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '504', name: 'Marketing & Admin Expense', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial capital deposit into company bank account', lines: [{ accountCode: '101', debit: 500000, credit: 0, note: 'Bank deposit' }, { accountCode: '301', debit: 0, credit: 500000, note: 'Issued share capital' }] },
            { id: 'JV-002', date: '2025-01-03', description: 'Purchased office furniture and computer equipment in cash', lines: [{ accountCode: '104', debit: 85000, credit: 0, note: 'Office equipment' }, { accountCode: '101', debit: 0, credit: 85000, note: 'Cash payment' }] },
            { id: 'JV-003', date: '2025-01-05', description: 'Purchased merchandise inventory on credit from suppliers', lines: [{ accountCode: '103', debit: 120000, credit: 0, note: 'Inventory restock' }, { accountCode: '201', debit: 0, credit: 120000, note: 'Payable to vendors' }] },
            { id: 'JV-004', date: '2025-01-10', description: 'Cash sales collected during first half of the month', lines: [{ accountCode: '101', debit: 145000, credit: 0, note: 'Cash receipts' }, { accountCode: '401', debit: 0, credit: 145000, note: 'Cash sales' }] },
            { id: 'JV-005', date: '2025-01-15', description: 'Credit sales billed to corporate customers', lines: [{ accountCode: '102', debit: 95000, credit: 0, note: 'Customer invoices' }, { accountCode: '401', debit: 0, credit: 95000, note: 'Credit sales' }] },
            { id: 'JV-006', date: '2025-01-18', description: 'Recorded cost of goods sold and inventory reduction', lines: [{ accountCode: '501', debit: 82000, credit: 0, note: 'COGS recognition' }, { accountCode: '103', debit: 0, credit: 82000, note: 'Inventory issued' }] },
            { id: 'JV-007', date: '2025-01-22', description: 'Partial settlement of supplier accounts payable', lines: [{ accountCode: '201', debit: 50000, credit: 0, note: 'Vendor payment' }, { accountCode: '101', debit: 0, credit: 50000, note: 'Wire transfer' }] },
            { id: 'JV-008', date: '2025-01-25', description: 'Paid January staff salaries and wages', lines: [{ accountCode: '502', debit: 38000, credit: 0, note: 'January payroll' }, { accountCode: '101', debit: 0, credit: 38000, note: 'Bank disbursement' }] },
            { id: 'JV-009', date: '2025-01-28', description: 'Paid office rent, electricity, and internet bills', lines: [{ accountCode: '503', debit: 15000, credit: 0, note: 'Rent & utilities' }, { accountCode: '101', debit: 0, credit: 15000, note: 'Cash payment' }] },
            { id: 'JV-010', date: '2025-01-30', description: 'Paid digital marketing campaign and administrative expenses', lines: [{ accountCode: '504', debit: 12000, credit: 0, note: 'Marketing & admin' }, { accountCode: '101', debit: 0, credit: 12000, note: 'Cash payment' }] }
        ]
    },
    service: {
        label: 'Service Company',
        companyName: 'Apex Consulting & Digital Services',
        tagline: 'Service Enterprise — Single-Step Income Statement & Client Billing Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable (Clients)', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Prepaid Expenses', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Computers & Office Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '202', name: 'Unearned Service Revenue', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Consulting & Service Revenue', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '402', name: 'Annual Support Retainers', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Professional & Staff Salaries', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Cloud Hosting & Software Licenses', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Office Rent & Utilities', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '504', name: 'Marketing & Business Development', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial capital deposit into company bank account', lines: [{ accountCode: '101', debit: 300000, credit: 0, note: 'Bank deposit' }, { accountCode: '301', debit: 0, credit: 300000, note: 'Issued capital' }] },
            { id: 'JV-002', date: '2025-01-04', description: 'Purchased workstations and servers in cash', lines: [{ accountCode: '104', debit: 60000, credit: 0, note: 'IT equipment' }, { accountCode: '101', debit: 0, credit: 60000, note: 'Bank transfer' }] },
            { id: 'JV-003', date: '2025-01-08', description: 'Collected cash consulting fees from clients', lines: [{ accountCode: '101', debit: 135000, credit: 0, note: 'Client receipts' }, { accountCode: '401', debit: 0, credit: 135000, note: 'Consulting fees' }] },
            { id: 'JV-004', date: '2025-01-12', description: 'Billed corporate clients for annual support retainers', lines: [{ accountCode: '102', debit: 85000, credit: 0, note: 'Client invoices' }, { accountCode: '402', debit: 0, credit: 85000, note: 'Support retainers' }] },
            { id: 'JV-005', date: '2025-01-16', description: 'Received advance retainer deposit for upcoming project', lines: [{ accountCode: '101', debit: 40000, credit: 0, note: 'Advance payment' }, { accountCode: '202', debit: 0, credit: 40000, note: 'Unearned revenue' }] },
            { id: 'JV-006', date: '2025-01-22', description: 'Paid cloud servers and enterprise software subscriptions', lines: [{ accountCode: '502', debit: 18000, credit: 0, note: 'Cloud & SaaS' }, { accountCode: '101', debit: 0, credit: 18000, note: 'Bank payment' }] },
            { id: 'JV-007', date: '2025-01-26', description: 'Paid consultants and staff monthly salaries', lines: [{ accountCode: '501', debit: 72000, credit: 0, note: 'January payroll' }, { accountCode: '101', debit: 0, credit: 72000, note: 'Bank payroll' }] },
            { id: 'JV-008', date: '2025-01-29', description: 'Paid office rent, utilities, and marketing campaigns', lines: [{ accountCode: '503', debit: 14000, credit: 0, note: 'Rent & utilities' }, { accountCode: '504', debit: 11000, credit: 0, note: 'Marketing' }, { accountCode: '101', debit: 0, credit: 25000, note: 'Bank disbursement' }] }
        ]
    },
    manufacturing: {
        label: 'Manufacturing Company',
        companyName: 'Delta Industrial Manufacturing Co.',
        tagline: 'Industrial Enterprise — Multi-Step Income Statement & Production Inventory Cycle',
        accounts: [
            { code: '101', name: 'Cash & Bank', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '102', name: 'Accounts Receivable', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '103', name: 'Raw Materials Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '104', name: 'Work-in-Process (WIP) Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '105', name: 'Finished Goods Inventory', category: 'Assets', subCategory: 'Current Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '106', name: 'Factory Machinery & Equipment', category: 'Assets', subCategory: 'Fixed Assets', normalBalance: 'Debit', statement: 'Balance Sheet' },
            { code: '201', name: 'Accounts Payable (Suppliers)', category: 'Liabilities', subCategory: 'Current Liabilities', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '301', name: 'Share Capital', category: 'Equity', subCategory: 'Shareholders Equity', normalBalance: 'Credit', statement: 'Balance Sheet' },
            { code: '401', name: 'Manufactured Goods Sales', category: 'Revenue', subCategory: 'Operating Revenue', normalBalance: 'Credit', statement: 'Income Statement' },
            { code: '501', name: 'Cost of Goods Sold (COGS)', category: 'Expenses', subCategory: 'Cost of Goods Sold', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '502', name: 'Admin & Selling Salaries', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' },
            { code: '503', name: 'Head Office Rent & Utilities', category: 'Expenses', subCategory: 'Operating Expenses', normalBalance: 'Debit', statement: 'Income Statement' }
        ],
        entries: [
            { id: 'JV-001', date: '2025-01-01', description: 'Initial industrial share capital deposited', lines: [{ accountCode: '101', debit: 900000, credit: 0, note: 'Capital deposit' }, { accountCode: '301', debit: 0, credit: 900000, note: 'Share capital' }] },
            { id: 'JV-002', date: '2025-01-03', description: 'Purchased production line machinery', lines: [{ accountCode: '106', debit: 350000, credit: 0, note: 'Production machinery' }, { accountCode: '101', debit: 0, credit: 350000, note: 'Bank transfer' }] },
            { id: 'JV-003', date: '2025-01-06', description: 'Purchased raw materials on credit', lines: [{ accountCode: '103', debit: 180000, credit: 0, note: 'Raw materials' }, { accountCode: '201', debit: 0, credit: 180000, note: 'Vendor payable' }] },
            { id: 'JV-004', date: '2025-01-10', description: 'Issued raw materials & direct factory labor to WIP production', lines: [{ accountCode: '104', debit: 165000, credit: 0, note: 'WIP production' }, { accountCode: '103', debit: 0, credit: 115000, note: 'Materials issued' }, { accountCode: '101', debit: 0, credit: 50000, note: 'Direct factory wages' }] },
            { id: 'JV-005', date: '2025-01-15', description: 'Completed production transferred from WIP to Finished Goods', lines: [{ accountCode: '105', debit: 140000, credit: 0, note: 'Finished goods' }, { accountCode: '104', debit: 0, credit: 140000, note: 'Completed batches' }] },
            { id: 'JV-006', date: '2025-01-20', description: 'Sold finished goods to distributors', lines: [{ accountCode: '101', debit: 190000, credit: 0, note: 'Cash collection' }, { accountCode: '102', debit: 110000, credit: 0, note: 'Credit invoices' }, { accountCode: '401', debit: 0, credit: 300000, note: 'Product sales' }] },
            { id: 'JV-007', date: '2025-01-21', description: 'Recognized COGS for delivered finished goods', lines: [{ accountCode: '501', debit: 110000, credit: 0, note: 'COGS' }, { accountCode: '105', debit: 0, credit: 110000, note: 'Finished goods shipped' }] },
            { id: 'JV-008', date: '2025-01-28', description: 'Paid admin salaries and head office utilities', lines: [{ accountCode: '502', debit: 42000, credit: 0, note: 'Admin salaries' }, { accountCode: '503', debit: 18000, credit: 0, note: 'Office utilities' }, { accountCode: '101', debit: 0, credit: 60000, note: 'Bank payment' }] }
        ]
    }
};

const DEFAULT_ACCOUNTS = BUSINESS_TEMPLATES.trading.accounts;
const DEFAULT_ENTRIES = BUSINESS_TEMPLATES.trading.entries;

// State Variables
let businessType = 'trading';
let companyInfo = {
    name: BUSINESS_TEMPLATES.trading.companyName,
    tagline: BUSINESS_TEMPLATES.trading.tagline
};
let accounts = [];
let entries = [];
let revExpTrendChartInstance = null;
let assetsLiabTrendChartInstance = null;
let incomeChartInstance = null;
let balanceChartInstance = null;

// Storage Keys
const STORAGE_KEYS = {
    BIZ_TYPE: 'erp_lite_en_biztype_v1',
    COMPANY: 'erp_lite_en_company_v1',
    ACCOUNTS: 'erp_lite_en_accounts_v1',
    ENTRIES: 'erp_lite_en_entries_v1'
};

// Utility: Format Number with 2 decimals and thousands separator
        // Escape user-entered text before it goes into innerHTML (stored-XSS guard).
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function formatMoney(num) {
    const val = Number(num) || 0;
    return val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Utility: Show Toast Notification

function loadSystemData() {
    try {
        const savedBiz = localStorage.getItem(STORAGE_KEYS.BIZ_TYPE);
        const savedCompany = localStorage.getItem(STORAGE_KEYS.COMPANY);
        const savedAcc = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
        const savedEnt = localStorage.getItem(STORAGE_KEYS.ENTRIES);

        if (savedBiz && BUSINESS_TEMPLATES[savedBiz]) businessType = savedBiz;
        if (savedCompany) companyInfo = JSON.parse(savedCompany);
        accounts = savedAcc ? JSON.parse(savedAcc) : JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
        entries = savedEnt ? JSON.parse(savedEnt) : JSON.parse(JSON.stringify(DEFAULT_ENTRIES));
    } catch (e) {
        console.error('Error reading localStorage:', e);
        accounts = JSON.parse(JSON.stringify(DEFAULT_ACCOUNTS));
        entries = JSON.parse(JSON.stringify(DEFAULT_ENTRIES));
    }
    updateBusinessTemplateButtons();
    applyCompanyInfoToUI();
}

function updateBusinessTemplateButtons() {
    // Toggle only the active-state classes. Never assign className:
    // that wiped the buttons' base layout classes, and the sliding
    // indicator (assets/motion.js) keys off .bg-pine-700 — if the
    // indicator is not moved in the same beat, the new active button
    // is white text on light glass (invisible) and the old one is
    // dark text on the pine pill.
    ['trading', 'service', 'manufacturing'].forEach(type => {
        const btn = document.getElementById(`btn-tpl-${type}`);
        if (!btn) return;
        const active = type === businessType;
        btn.classList.toggle('bg-pine-700', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('shadow-sm', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    // Slide the segmented indicator to the (possibly new) active
    // segment now that the active class has actually changed.
    if (typeof window !== 'undefined' && typeof window.mmMoveSegIndicator === 'function') {
        requestAnimationFrame(window.mmMoveSegIndicator);
    }
}

function applyCompanyInfoToUI() {
    document.getElementById('header-company-name').textContent = companyInfo.name;
    document.getElementById('header-company-tagline').textContent = companyInfo.tagline || '';
    document.title = `Money Mind | ${companyInfo.name} - Integrated Accounting System`;

    document.querySelectorAll('.company-name-ref').forEach(el => {
        el.textContent = companyInfo.name;
    });
}

function computeAccountingState() {
    const accountMap = {};
    accounts.forEach(acc => {
        accountMap[acc.code] = {
            ...acc,
            totalDebit: 0,
            totalCredit: 0,
            debitBalance: 0,
            creditBalance: 0,
            netBalance: 0,
            movements: []
        };
    });

    const sortedEntries = [...entries].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

    let grandTotalJournalDebit = 0;
    let grandTotalJournalCredit = 0;

    // Chronological Trend Tracking by Date
    const dateSnapshots = {};
    let runningRev = 0;
    let runningExp = 0;
    let runningAssets = 0;
    let runningLiabilities = 0;

    sortedEntries.forEach(entry => {
        entry.lines.forEach(line => {
            const debit = Number(line.debit) || 0;
            const credit = Number(line.credit) || 0;
            grandTotalJournalDebit += debit;
            grandTotalJournalCredit += credit;

            if (accountMap[line.accountCode]) {
                const acc = accountMap[line.accountCode];
                acc.totalDebit += debit;
                acc.totalCredit += credit;

                const delta = acc.normalBalance === 'Debit' ? (debit - credit) : (credit - debit);
                acc.netBalance += delta;

                // Update running category totals for time-series charts
                if (acc.category === 'Revenue') runningRev += (credit - debit);
                else if (acc.category === 'Expenses') runningExp += (debit - credit);
                else if (acc.category === 'Assets') runningAssets += (debit - credit);
                else if (acc.category === 'Liabilities') runningLiabilities += (credit - debit);

                acc.movements.push({
                    date: entry.date,
                    entryId: entry.id,
                    description: line.note ? `${esc(entry.description)} (${esc(line.note)})` : entry.description,
                    debit,
                    credit,
                    runningBalance: acc.netBalance
                });
            }
        });

        dateSnapshots[entry.date] = {
            date: entry.date,
            revenue: runningRev,
            expenses: runningExp,
            assets: runningAssets,
            liabilities: runningLiabilities
        };
    });

    const trendSeries = {
        labels: Object.keys(dateSnapshots),
        revenues: Object.values(dateSnapshots).map(d => d.revenue),
        expenses: Object.values(dateSnapshots).map(d => d.expenses),
        assets: Object.values(dateSnapshots).map(d => d.assets),
        liabilities: Object.values(dateSnapshots).map(d => d.liabilities)
    };

    let tbTotalDebitMov = 0;
    let tbTotalCreditMov = 0;
    let tbTotalDebitBal = 0;
    let tbTotalCreditBal = 0;

    Object.values(accountMap).forEach(acc => {
        tbTotalDebitMov += acc.totalDebit;
        tbTotalCreditMov += acc.totalCredit;

        if (acc.totalDebit > acc.totalCredit) {
            acc.debitBalance = acc.totalDebit - acc.totalCredit;
            acc.creditBalance = 0;
        } else if (acc.totalCredit > acc.totalDebit) {
            acc.creditBalance = acc.totalCredit - acc.totalDebit;
            acc.debitBalance = 0;
        } else {
            acc.debitBalance = 0;
            acc.creditBalance = 0;
        }

        tbTotalDebitBal += acc.debitBalance;
        tbTotalCreditBal += acc.creditBalance;
    });

    const revenueAccounts = Object.values(accountMap).filter(a => a.category === 'Revenue');
    const cogsAccounts = Object.values(accountMap).filter(a => a.category === 'Expenses' && a.subCategory === 'Cost of Goods Sold');
    const opexAccounts = Object.values(accountMap).filter(a => a.category === 'Expenses' && a.subCategory !== 'Cost of Goods Sold');

    const totalRevenue = revenueAccounts.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalCOGS = cogsAccounts.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const grossProfit = totalRevenue - totalCOGS;
    const totalOpex = opexAccounts.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalAllExpenses = totalCOGS + totalOpex;
    const netProfit = totalRevenue - totalAllExpenses;
    const netProfitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    const currentAssets = Object.values(accountMap).filter(a => a.category === 'Assets' && a.subCategory === 'Current Assets');
    const fixedAssets = Object.values(accountMap).filter(a => a.category === 'Assets' && a.subCategory !== 'Current Assets');
    const liabilities = Object.values(accountMap).filter(a => a.category === 'Liabilities');
    const currentLiabilitiesList = liabilities.filter(a => a.subCategory === 'Current Liabilities');
    const equityAccounts = Object.values(accountMap).filter(a => a.category === 'Equity');

    const totalCurrentAssets = currentAssets.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalFixedAssets = fixedAssets.reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);
    const totalAssets = totalCurrentAssets + totalFixedAssets;

    const totalLiabilities = liabilities.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalCurrentLiabilities = currentLiabilitiesList.length > 0
        ? currentLiabilitiesList.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0)
        : totalLiabilities;

    const totalPaidInEquity = equityAccounts.reduce((sum, a) => sum + (a.creditBalance - a.debitBalance), 0);
    const totalEquityWithNetProfit = totalPaidInEquity + netProfit;
    const totalLiabilitiesAndEquity = totalLiabilities + totalEquityWithNetProfit;

    // Inventory total for Quick Ratio calculation
    const inventoryTotal = currentAssets
        .filter(a => a.name.toLowerCase().includes('inventory') || a.name.toLowerCase().includes('prepaid'))
        .reduce((sum, a) => sum + (a.debitBalance - a.creditBalance), 0);

    // Key Financial Ratios
    const currentRatio = totalCurrentLiabilities > 0 ? (totalCurrentAssets / totalCurrentLiabilities) : null;
    const quickRatio = totalCurrentLiabilities > 0 ? ((totalCurrentAssets - inventoryTotal) / totalCurrentLiabilities) : null;
    const debtToEquity = totalEquityWithNetProfit > 0 ? (totalLiabilities / totalEquityWithNetProfit) : null;
    const debtToAssetsPct = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;
    const roe = totalEquityWithNetProfit > 0 ? (netProfit / totalEquityWithNetProfit) * 100 : null;
    const roa = totalAssets > 0 ? (netProfit / totalAssets) * 100 : null;

    const cashBalance = accountMap['101'] ? (accountMap['101'].debitBalance - accountMap['101'].creditBalance) : 0;
    const isSystemBalanced = Math.abs(tbTotalDebitBal - tbTotalCreditBal) < 0.01 && Math.abs(totalAssets - totalLiabilitiesAndEquity) < 0.01;

    return {
        accountMap,
        sortedEntries,
        trendSeries,
        grandTotalJournalDebit,
        grandTotalJournalCredit,
        tbTotalDebitMov,
        tbTotalCreditMov,
        tbTotalDebitBal,
        tbTotalCreditBal,
        revenueAccounts,
        cogsAccounts,
        opexAccounts,
        totalRevenue,
        totalCOGS,
        grossProfit,
        totalOpex,
        totalAllExpenses,
        netProfit,
        netProfitMargin,
        currentAssets,
        fixedAssets,
        liabilities,
        equityAccounts,
        totalCurrentAssets,
        totalFixedAssets,
        totalAssets,
        totalLiabilities,
        totalCurrentLiabilities,
        totalPaidInEquity,
        totalEquityWithNetProfit,
        totalLiabilitiesAndEquity,
        currentRatio,
        quickRatio,
        debtToEquity,
        debtToAssetsPct,
        roe,
        roa,
        cashBalance,
        isSystemBalanced
    };
}

// =====================================================================
// RENDER ALL VIEWS
// =====================================================================

function renderDashboard(state = computeAccountingState()) {
    const kpis = [
        {
            title: 'Total Revenue',
            value: formatMoney(state.totalRevenue),
            sub: 'Period sales & service income',
            icon: 'fa-arrow-trend-up',
            accent: '#0E5B45'
        },
        {
            title: 'Total Costs & Expenses',
            value: formatMoney(state.totalAllExpenses),
            sub: 'All period costs & expenses',
            icon: 'fa-arrow-trend-down',
            accent: '#B3402E'
        },
        {
            title: 'Net Income / (Loss)',
            value: formatMoney(state.netProfit),
            sub: `Net Profit Margin: ${state.netProfitMargin.toFixed(1)}%`,
            icon: 'fa-sack-dollar',
            accent: state.netProfit >= 0 ? '#0E5B45' : '#B3402E'
        },
        {
            title: 'Available Cash Balance',
            value: formatMoney(state.cashBalance),
            sub: 'Cash & Bank Account (101)',
            icon: 'fa-wallet',
            accent: '#35755A'
        },
        {
            title: 'Total Assets',
            value: formatMoney(state.totalAssets),
            sub: 'Current + Fixed Assets',
            icon: 'fa-building',
            accent: '#14503B'
        },
        {
            title: 'Total Liabilities',
            value: formatMoney(state.totalLiabilities),
            sub: 'Vendor payables & accruals',
            icon: 'fa-hand-holding-dollar',
            accent: '#B98A2F'
        },
        {
            title: 'Shareholders\' Equity',
            value: formatMoney(state.totalEquityWithNetProfit),
            sub: 'Paid-in capital + net income',
            icon: 'fa-chart-line',
            accent: '#1E6449'
        },
        {
            title: 'Accounting Balance Status',
            value: state.isSystemBalanced ? 'Balanced 100% ✓' : 'Unbalanced ✗',
            sub: `Posted Entries: ${entries.length}`,
            icon: 'fa-scale-balanced',
            accent: state.isSystemBalanced ? '#0E5B45' : '#B3402E'
        }
    ];

    const kpiSpans = ['kpi-wide', '', 'kpi-hero', '', '', '', 'kpi-wide', 'kpi-wide'];
    document.getElementById('kpi-grid').innerHTML = kpis.map((kpi, i) => `
        <div class="mm-kpi ${kpiSpans[i] || ''} ${String(kpi.value).trim().startsWith('-') ? 'is-negative' : ''}" style="--kpi-accent:${kpi.accent};--d:${i}">
            <div class="mm-kpi-label"><span>${kpi.title}</span></div>
            <div class="mm-kpi-value">${kpi.value}</div>
            <p class="mm-kpi-sub">${kpi.sub}</p>
        </div>
    `).join('');

    // Render 4 Financial Ratios Cards
    const crVal = state.currentRatio !== null ? `${state.currentRatio.toFixed(2)}x` : 'N/A (No Debt)';
    const qrVal = state.quickRatio !== null ? `${state.quickRatio.toFixed(2)}x` : 'N/A';
    const crBadge = state.currentRatio === null
        ? { text: 'Debt-Free', cls: 'bg-pine-100 text-pine-800' }
        : state.currentRatio >= 1.5
            ? { text: 'Strong Liquidity', cls: 'bg-pine-100 text-pine-800' }
            : state.currentRatio >= 1.0
                ? { text: 'Adequate', cls: 'bg-brass-100 text-brass-800' }
                : { text: 'Low Liquidity', cls: 'bg-rose-100 text-rose-800' };

    const levVal = state.debtToEquity !== null ? `${state.debtToEquity.toFixed(2)}x` : 'N/A';
    const levBadge = state.debtToEquity === null
        ? { text: 'N/A', cls: 'bg-stone-100 text-stone-700' }
        : state.debtToEquity <= 1.0
            ? { text: 'Conservative', cls: 'bg-pine-100 text-pine-800' }
            : state.debtToEquity <= 2.0
                ? { text: 'Moderate', cls: 'bg-brass-100 text-brass-800' }
                : { text: 'High Leverage', cls: 'bg-rose-100 text-rose-800' };

    const roeVal = state.roe !== null ? `${state.roe.toFixed(2)}%` : 'N/A';
    const roeBadge = state.roe === null
        ? { text: 'N/A', cls: 'bg-stone-100 text-stone-700' }
        : state.roe >= 15
            ? { text: 'Excellent Return', cls: 'bg-pine-100 text-pine-800' }
            : state.roe > 0
                ? { text: 'Positive Return', cls: 'bg-pine-100 text-pine-800' }
                : { text: 'Negative Return', cls: 'bg-rose-100 text-rose-800' };

    const roaVal = state.roa !== null ? `${state.roa.toFixed(2)}%` : 'N/A';
    const roaBadge = state.roa === null
        ? { text: 'N/A', cls: 'bg-stone-100 text-stone-700' }
        : state.roa >= 8
            ? { text: 'High Efficiency', cls: 'bg-pine-100 text-pine-800' }
            : state.roa > 0
                ? { text: 'Profitable', cls: 'bg-pine-100 text-pine-800' }
                : { text: 'Loss Making', cls: 'bg-rose-100 text-rose-800' };

    const ratios = [
        {
            title: 'Liquidity Ratio (Current)',
            formula: 'Current Assets ÷ Current Liabilities',
            value: crVal,
            sub: `Quick Ratio (Acid-Test): ${qrVal}`,
            badge: crBadge,
            icon: 'fa-droplet',
            accent: 'text-pine-700 bg-pine-50 border-pine-200'
        },
        {
            title: 'Financial Leverage (D/E)',
            formula: 'Total Liabilities ÷ Shareholders\' Equity',
            value: levVal,
            sub: `Debt-to-Assets Ratio: ${state.debtToAssetsPct.toFixed(1)}%`,
            badge: levBadge,
            icon: 'fa-scale-unbalanced',
            accent: 'text-brass-700 bg-brass-50 border-brass-200'
        },
        {
            title: 'Return on Equity (ROE)',
            formula: 'Net Income ÷ Shareholders\' Equity',
            value: roeVal,
            sub: `Net Profit: ${formatMoney(state.netProfit)}`,
            badge: roeBadge,
            icon: 'fa-percent',
            accent: 'text-pine-700 bg-pine-50 border-pine-200'
        },
        {
            title: 'Return on Assets (ROA)',
            formula: 'Net Income ÷ Total Assets',
            value: roaVal,
            sub: `Total Assets: ${formatMoney(state.totalAssets)}`,
            badge: roaBadge,
            icon: 'fa-chart-column',
            accent: 'text-pine-700 bg-pine-50 border-pine-200'
        }
    ];

    document.getElementById('ratios-grid').innerHTML = ratios.map((r, i) => `
        <div class="mm-ratio mm-ratio-row" style="--d:${i}">
            <div class="flex items-center justify-between gap-2 mb-3">
                <span class="eyebrow" style="color:#55655C">${r.title}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${r.badge.cls}">${r.badge.text}</span>
            </div>
            <div class="mm-ratio-value">${r.value}</div>
            <div class="text-[11px] font-mono mt-1.5" style="color:#A39B88">${r.formula}</div>
            <div class="text-xs font-semibold mt-3 pt-3" style="color:#3D4A44;border-top:1px solid #EFE9DC">${r.sub}</div>
        </div>
    `).join('');

    const recent = [...state.sortedEntries].reverse().slice(0, 5);
    const recentBody = document.getElementById('dashboard-recent-entries');
    const dateChip = (d) => {
        const dt = new Date(d + 'T00:00:00');
        if (isNaN(dt)) return `<div class="mm-date-chip"><b>—</b><span>${esc(d)}</span></div>`;
        return `<div class="mm-date-chip"><b>${dt.getDate()}</b><span>${dt.toLocaleDateString('en-US', { month: 'short' })} ${String(dt.getFullYear()).slice(2)}</span></div>`;
    };
    if (recent.length === 0) {
        recentBody.innerHTML = `<div class="mm-empty"><div class="mm-empty-mark"><svg class="mm-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0E5B45"/><path d="M22 74 V30 L50 56 L78 30 V74" fill="none" stroke="#F7F4EE" stroke-width="9" stroke-linecap="square" stroke-linejoin="miter"/><circle cx="50" cy="24" r="6" fill="#B98A2F"/></svg></div><div class="mm-empty-title">No entries yet</div><p class="mm-empty-sub">Posted journal entries will appear here, newest first.</p></div>`;
    } else {
        recentBody.innerHTML = recent.map((ent, i) => {
            const total = ent.lines.reduce((sum, l) => sum + (Number(l.debit) || 0), 0);
            const accountsSummary = ent.lines.map(l => {
                const acc = state.accountMap[l.accountCode];
                return esc(acc ? acc.name : l.accountCode);
            }).join(' / ');
            return `
                <div class="mm-tl-item" style="--d:${i}">
                    ${dateChip(ent.date)}
                    <div class="mm-tl-rail"><span class="mm-tl-dot"></span></div>
                    <div>
                        <div class="mm-tl-title">${esc(ent.description)}</div>
                        <div class="mm-tl-sub">${esc(ent.id)} · ${accountsSummary}</div>
                    </div>
                    <div class="mm-tl-amount">${formatMoney(total)}<small>Posted</small></div>
                </div>`;
        }).join('');
    }

    renderDashboardCharts(state);
}

function renderDashboardCharts(state) {
    Chart.defaults.font.family = 'Inter, sans-serif';
    Chart.defaults.color = '#55655C';
    const areaFill = (hex) => (context) => {
        const { ctx, chartArea } = context.chart;
        if (!chartArea) return hex + '22';
        const g = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        g.addColorStop(0, hex + '4D');
        g.addColorStop(1, hex + '00');
        return g;
    };
    const tooltipStyle = {
        backgroundColor: '#06231B', titleFont: { weight: '800', size: 12 },
        bodyFont: { weight: '700', size: 12.5 }, padding: 12, cornerRadius: 11,
        displayColors: false, caretSize: 6
    };
    // Direct series labels at line ends / doughnut arcs — no legend boxes.
    if (!Chart.registry.plugins.get('mmDirectLabels')) Chart.register({
        id: 'mmDirectLabels',
        afterDatasetsDraw(chart) {
            const { ctx } = chart;
            ctx.save(); ctx.font = '800 11px Inter, sans-serif'; ctx.textBaseline = 'middle';
            if (chart.config.type === 'line') {
                chart.data.datasets.forEach((ds, di) => {
                    const pts = chart.getDatasetMeta(di).data;
                    if (!pts.length) return;
                    const last = pts[pts.length - 1];
                    ctx.fillStyle = ds.borderColor; ctx.textAlign = 'left';
                    ctx.fillText(ds.label.replace('Cumulative ', ''), last.x + 10, last.y);
                });
            } else if (chart.config.type === 'doughnut') {
                const meta = chart.getDatasetMeta(0);
                chart.data.labels.forEach((label, i) => {
                    const arc = meta.data[i]; if (!arc) return;
                    const mid = (arc.startAngle + arc.endAngle) / 2, r = arc.outerRadius + 14;
                    const x = arc.x + Math.cos(mid) * r, y = arc.y + Math.sin(mid) * r;
                    ctx.fillStyle = '#3D4A44';
                    ctx.textAlign = Math.cos(mid) >= 0 ? 'left' : 'right';
                    ctx.fillText(label.replace(' & Retained Profit', ''), x, y);
                });
            }
            ctx.restore();
        }
    });
    const drawIn = { duration: 850, easing: 'easeOutQuart', delay: (c) => c.datasetIndex * 140 };

    // 1. Revenue & Expenses Time-Series Line Chart
    const ctxTrend1 = document.getElementById('revExpTrendChart').getContext('2d');
    if (revExpTrendChartInstance) revExpTrendChartInstance.destroy();

    revExpTrendChartInstance = new Chart(ctxTrend1, {
        type: 'line',
        data: {
            labels: state.trendSeries.labels,
            datasets: [
                {
                    label: 'Cumulative Revenue',
                    data: state.trendSeries.revenues,
                    borderColor: '#1E6449',
                    backgroundColor: areaFill('#1E6449'),
                    borderWidth: 3,
                    pointRadius: 0, pointBackgroundColor: '#F7F4EE', pointBorderWidth: 2.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.38
                },
                {
                    label: 'Cumulative Expenses',
                    data: state.trendSeries.expenses,
                    borderColor: '#B3402E',
                    backgroundColor: areaFill('#B3402E'),
                    borderWidth: 3,
                    pointRadius: 0, pointBackgroundColor: '#F7F4EE', pointBorderWidth: 2.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.38
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            animation: drawIn,
            layout: { padding: { right: 118, top: 6 } },
            plugins: {
                legend: { display: false },
                tooltip: {
                    ...tooltipStyle,
                    callbacks: {
                        label: ctx => ` ${ctx.dataset.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: '#EFE9DC' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 2. Assets & Liabilities Time-Series Line Chart
    const ctxTrend2 = document.getElementById('assetsLiabTrendChart').getContext('2d');
    if (assetsLiabTrendChartInstance) assetsLiabTrendChartInstance.destroy();

    assetsLiabTrendChartInstance = new Chart(ctxTrend2, {
        type: 'line',
        data: {
            labels: state.trendSeries.labels,
            datasets: [
                {
                    label: 'Total Assets',
                    data: state.trendSeries.assets,
                    borderColor: '#0E5B45',
                    backgroundColor: areaFill('#0E5B45'),
                    borderWidth: 3,
                    pointRadius: 0, pointBackgroundColor: '#F7F4EE', pointBorderWidth: 2.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.38
                },
                {
                    label: 'Total Liabilities',
                    data: state.trendSeries.liabilities,
                    borderColor: '#B98A2F',
                    backgroundColor: areaFill('#B98A2F'),
                    borderWidth: 3,
                    pointRadius: 0, pointBackgroundColor: '#F7F4EE', pointBorderWidth: 2.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.38
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            animation: drawIn,
            layout: { padding: { right: 118, top: 6 } },
            plugins: {
                legend: { display: false },
                tooltip: {
                    ...tooltipStyle,
                    callbacks: {
                        label: ctx => ` ${ctx.dataset.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: '#EFE9DC' } },
                x: { grid: { display: false } }
            }
        }
    });

    // 3. Summary Bar Chart (Income Statement)
    const ctx1 = document.getElementById('incomeChart').getContext('2d');
    if (incomeChartInstance) incomeChartInstance.destroy();

    incomeChartInstance = new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['Total Revenue', 'Total Expenses', 'Net Income'],
            datasets: [{
                label: 'Amount',
                data: [
                    state.totalRevenue,
                    state.totalAllExpenses,
                    state.netProfit
                ],
                backgroundColor: [
                    'rgba(30, 100, 73, 0.88)',
                    'rgba(179, 64, 46, 0.88)',
                    'rgba(14, 91, 69, 0.92)'
                ],
                borderRadius: 13, borderSkipped: false,
                maxBarThickness: 56
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    ...tooltipStyle,
                    callbacks: {
                        label: ctx => ` ${formatMoney(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#EFE9DC' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // 4. Financial Position Structure Doughnut Chart
    const ctx2 = document.getElementById('balanceChart').getContext('2d');
    if (balanceChartInstance) balanceChartInstance.destroy();

    balanceChartInstance = new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Current Assets', 'Fixed Assets', 'Liabilities', 'Equity & Retained Profit'],
            datasets: [{
                data: [
                    Math.max(0, state.totalCurrentAssets),
                    Math.max(0, state.totalFixedAssets),
                    Math.max(0, state.totalLiabilities),
                    Math.max(0, state.totalEquityWithNetProfit)
                ],
                backgroundColor: [
                    '#5C8F73',
                    '#0E3D2E',
                    '#B98A2F',
                    '#1E6449'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%', hoverOffset: 10,
            plugins: {
                legend: { display: false },
                tooltip: {
                    ...tooltipStyle,
                    callbacks: {
                        label: ctx => ` ${ctx.label}: ${formatMoney(ctx.raw)}`
                    }
                }
            }
        }
    });
}

// ---------------------------------------------------------------------
// RENDER TAB 2: GENERAL JOURNAL
// ---------------------------------------------------------------------

function renderIncomeStatement(state = computeAccountingState()) {
    const netEl = document.getElementById('is-header-net-profit');
    netEl.textContent = formatMoney(state.netProfit);
    netEl.className = `text-2xl font-extrabold tabular-nums ${state.netProfit >= 0 ? 'text-pine-400' : 'text-rose-400'}`;

    const isSingleStep = (businessType === 'service');
    const badgeEl = document.getElementById('is-mode-badge');
    const titleEl = document.getElementById('is-report-title');
    const subEl = document.getElementById('is-report-subtitle');

    if (isSingleStep) {
        badgeEl.textContent = 'Single-Step Format (Service)';
        titleEl.textContent = 'Single-Step Income Statement (Profit & Loss)';
        subEl.textContent = 'Groups all Service Revenues together and subtracts all Expenses in a single step to determine Net Income';
    } else {
        badgeEl.textContent = 'Multi-Step Format (Trading / Industrial)';
        titleEl.textContent = 'Multi-Step Income Statement (Profit & Loss)';
        subEl.textContent = 'Separates Gross Profit (Sales − Cost of Goods Sold) from Operating Expenses to evaluate core margin';
    }

    const pct = (val) => state.totalRevenue > 0 ? `${((val / state.totalRevenue) * 100).toFixed(1)}%` : '0.0%';
    let html = '';

    if (isSingleStep) {
        html += `
            <tr class="stmt-section">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-circle-plus text-pine-600"></i>
                    <span>Revenues</span>
                </td>
            </tr>
        `;
        state.revenueAccounts.forEach(acc => {
            const val = acc.creditBalance - acc.debitBalance;
            html += `
                <tr class="hover:bg-pine-50/30 transition">
                    <td class="py-2.5 px-6 text-stone-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-stone-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-stone-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-stone-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="stmt-total">
                <td class="py-3 px-4">Total Revenues</td>
                <td class="py-3 px-4 text-right tabular-nums text-base">${formatMoney(state.totalRevenue)}</td>
                <td class="py-3 px-4 text-right tabular-nums">100.0%</td>
            </tr>
        `;

        const allExpenseAccounts = [...state.cogsAccounts, ...state.opexAccounts];
        html += `
            <tr class="stmt-section">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-circle-minus text-rose-600"></i>
                    <span>Expenses</span>
                </td>
            </tr>
        `;
        allExpenseAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-rose-50/30 transition">
                    <td class="py-2.5 px-6 text-stone-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-stone-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-stone-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-stone-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="stmt-total">
                <td class="py-3 px-4">Total Expenses</td>
                <td class="py-3 px-4 text-right tabular-nums text-base text-rose-800">(${formatMoney(state.totalAllExpenses)})</td>
                <td class="py-3 px-4 text-right tabular-nums">${pct(state.totalAllExpenses)}</td>
            </tr>
        `;

        html += `
            <tr class="stmt-grand">
                <td class="py-4 px-4">${state.netProfit >= 0 ? 'Net Income (Total Revenues − Total Expenses)' : 'Net Loss (Total Revenues − Total Expenses)'}</td>
                <td class="py-4 px-4 text-right tabular-nums text-lg">${formatMoney(state.netProfit)}</td>
                <td class="py-4 px-4 text-right tabular-nums">${pct(state.netProfit)}</td>
            </tr>
        `;
    } else {
        html += `
            <tr class="stmt-section">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-1 text-xs w-5 h-5 rounded-full bg-pine-600 text-white inline-flex items-center justify-center"></i>
                    <span>Operating Revenues (Sales)</span>
                </td>
            </tr>
        `;
        state.revenueAccounts.forEach(acc => {
            const val = acc.creditBalance - acc.debitBalance;
            html += `
                <tr class="hover:bg-pine-50/30 transition">
                    <td class="py-2.5 px-6 text-stone-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-stone-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-stone-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-stone-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="stmt-total">
                <td class="py-3 px-4">Net Sales Revenue</td>
                <td class="py-3 px-4 text-right tabular-nums text-base">${formatMoney(state.totalRevenue)}</td>
                <td class="py-3 px-4 text-right tabular-nums">100.0%</td>
            </tr>
        `;

        html += `
            <tr class="stmt-section">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-2 text-xs w-5 h-5 rounded-full bg-brass-600 text-white inline-flex items-center justify-center"></i>
                    <span>Cost of Goods Sold (COGS)</span>
                </td>
            </tr>
        `;
        state.cogsAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-brass-50/30 transition">
                    <td class="py-2.5 px-6 text-stone-700 font-medium">Less: ${esc(acc.name)} <span class="text-xs font-mono text-stone-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-brass-800">(${formatMoney(val)})</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-stone-500">${pct(val)}</td>
                </tr>
            `;
        });

        html += `
            <tr class="stmt-section">
                <td class="py-3.5 px-4">Gross Profit (Net Sales − Cost of Goods Sold)</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-pine-900">${formatMoney(state.grossProfit)}</td>
                <td class="py-3.5 px-4 text-right tabular-nums text-pine-900">${pct(state.grossProfit)}</td>
            </tr>
        `;

        html += `
            <tr class="stmt-section">
                <td colspan="3" class="py-3 px-4 flex items-center gap-2">
                    <i class="fa-solid fa-3 text-xs w-5 h-5 rounded-full bg-rose-600 text-white inline-flex items-center justify-center"></i>
                    <span>Operating Expenses (SG&A)</span>
                </td>
            </tr>
        `;
        state.opexAccounts.forEach(acc => {
            const val = acc.debitBalance - acc.creditBalance;
            html += `
                <tr class="hover:bg-rose-50/30 transition">
                    <td class="py-2.5 px-6 text-stone-700 font-medium">${esc(acc.name)} <span class="text-xs font-mono text-stone-400">(${esc(acc.code)})</span></td>
                    <td class="py-2.5 px-4 text-right font-bold tabular-nums text-stone-800">${formatMoney(val)}</td>
                    <td class="py-2.5 px-4 text-right tabular-nums text-stone-500">${pct(val)}</td>
                </tr>
            `;
        });
        html += `
            <tr class="stmt-total">
                <td class="py-3 px-4">Total Operating Expenses</td>
                <td class="py-3 px-4 text-right tabular-nums text-rose-800">(${formatMoney(state.totalOpex)})</td>
                <td class="py-3 px-4 text-right tabular-nums">${pct(state.totalOpex)}</td>
            </tr>
        `;

        html += `
            <tr class="stmt-grand">
                <td class="py-4 px-4">${state.netProfit >= 0 ? 'Net Income (Gross Profit − Operating Expenses)' : 'Net Loss'}</td>
                <td class="py-4 px-4 text-right tabular-nums text-lg">${formatMoney(state.netProfit)}</td>
                <td class="py-4 px-4 text-right tabular-nums">${pct(state.netProfit)}</td>
            </tr>
        `;
    }

    document.getElementById('income-statement-tbody').innerHTML = html;
}

// ---------------------------------------------------------------------
// RENDER TAB 6: BALANCE SHEET
// ---------------------------------------------------------------------

function renderBalanceSheet(state = computeAccountingState()) {
    const banner = document.getElementById('bs-equation-banner');
    const isBalanced = Math.abs(state.totalAssets - state.totalLiabilitiesAndEquity) < 0.01;

    if (isBalanced) {
        banner.className = 'mm-equation'; banner.style.cssText = 'background:var(--pine-ink);color:#F7F4EE;box-shadow:var(--shadow-lift)';
        banner.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-circle-check text-2xl text-pine-600"></i>
                <div>
                    <div class="font-extrabold text-sm">Accounting Equation Balanced (Assets = Liabilities + Shareholders' Equity)</div>
                    <div class="text-xs text-pine-700">Net Profit from the Income Statement is automatically retained within Shareholders' Equity.</div>
                </div>
            </div>
            <div class="font-extrabold text-sm tabular-nums bg-white px-4 py-1.5 rounded-xl border border-pine-200">
                ${formatMoney(state.totalAssets)} = ${formatMoney(state.totalLiabilitiesAndEquity)}
            </div>
        `;
    } else {
        banner.className = 'mm-equation'; banner.style.cssText = 'background:var(--red-soft);color:#7A2A1D;border:1px solid #EBC9BF';
        banner.innerHTML = `
            <div class="flex items-center gap-3">
                <i class="fa-solid fa-triangle-exclamation text-2xl text-rose-600"></i>
                <div class="font-extrabold text-sm">Warning: Balance Sheet sides are not equal!</div>
            </div>
            <div class="font-extrabold text-sm tabular-nums">Difference: ${formatMoney(Math.abs(state.totalAssets - state.totalLiabilitiesAndEquity))}</div>
        `;
    }

    let assetsHtml = `<tr class="stmt-section"><td colspan="2" class="py-2 px-3 rounded-lg">Current Assets</td></tr>`;
    state.currentAssets.forEach(acc => {
        const val = acc.debitBalance - acc.creditBalance;
        assetsHtml += `
            <tr class="hover:bg-stone-50">
                <td class="py-2.5 px-4 text-stone-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-stone-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    assetsHtml += `
        <tr class="stmt-total">
            <td class="py-2.5 px-3">Total Current Assets</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalCurrentAssets)}</td>
        </tr>
        <tr class="stmt-section"><td colspan="2" class="py-2 px-3 pt-4">Fixed Assets</td></tr>
    `;
    state.fixedAssets.forEach(acc => {
        const val = acc.debitBalance - acc.creditBalance;
        assetsHtml += `
            <tr class="hover:bg-stone-50">
                <td class="py-2.5 px-4 text-stone-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-stone-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    assetsHtml += `
        <tr class="stmt-total">
            <td class="py-2.5 px-3">Total Fixed Assets</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalFixedAssets)}</td>
        </tr>
    `;
    document.getElementById('bs-assets-tbody').innerHTML = assetsHtml;
    document.getElementById('bs-total-assets').textContent = formatMoney(state.totalAssets);

    let leHtml = `<tr class="stmt-section"><td colspan="2" class="py-2 px-3">Current Liabilities</td></tr>`;
    state.liabilities.forEach(acc => {
        const val = acc.creditBalance - acc.debitBalance;
        leHtml += `
            <tr class="hover:bg-stone-50">
                <td class="py-2.5 px-4 text-stone-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-stone-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    leHtml += `
        <tr class="stmt-total">
            <td class="py-2.5 px-3">Total Liabilities</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalLiabilities)}</td>
        </tr>
        <tr class="stmt-section"><td colspan="2" class="py-2 px-3 pt-4">Shareholders' Equity</td></tr>
    `;
    state.equityAccounts.forEach(acc => {
        const val = acc.creditBalance - acc.debitBalance;
        leHtml += `
            <tr class="hover:bg-stone-50">
                <td class="py-2.5 px-4 text-stone-700">${esc(acc.name)} (${esc(acc.code)})</td>
                <td class="py-2.5 px-3 text-right font-bold tabular-nums text-stone-900">${formatMoney(val)}</td>
            </tr>
        `;
    });
    leHtml += `
        <tr class="bg-pine-50/70 hover:bg-pine-50">
            <td class="py-2.5 px-4 font-bold text-pine-800 flex items-center gap-1.5">
                <i class="fa-solid fa-link text-xs"></i>
                <span>Net Period Profit (From Income Statement)</span>
            </td>
            <td class="py-2.5 px-3 text-right font-extrabold tabular-nums text-pine-700">${formatMoney(state.netProfit)}</td>
        </tr>
        <tr class="stmt-total">
            <td class="py-2.5 px-3">Total Shareholders' Equity</td>
            <td class="py-2.5 px-3 text-right tabular-nums">${formatMoney(state.totalEquityWithNetProfit)}</td>
        </tr>
    `;
    document.getElementById('bs-liab-equity-tbody').innerHTML = leHtml;
    document.getElementById('bs-total-liab-equity').textContent = formatMoney(state.totalLiabilitiesAndEquity);
}

// ---------------------------------------------------------------------


// =====================================================================
// QR ACCESS WINDOW — the QR link is valid for 30 minutes only
// =====================================================================
// index.html signs the expiry and the data snapshot into the link
// (?exp=...&sig=...#d=...). Missing, tampered, or expired links get
// the expired screen and no data is rendered. An already-open page
// locks itself the second the 30 minutes run out.
const QR_LINK_SECRET = 'mm-qr-7f3a9c51';
const _params = new URLSearchParams(window.location.search);
const ACCESS_EXP = parseInt(_params.get('exp') || '', 10);
const ACCESS_SIG = _params.get('sig') || '';
// Snapshot of the owner's numbers, carried in the QR link itself
// (after the #, so it never reaches a server). This is what makes
// the dashboard show the owner's figures on a visitor's phone,
// which has none of the owner's browser data.
const SNAPSHOT = new URLSearchParams(window.location.hash.slice(1)).get('d') || '';
let snapshotTime = 0;


function qrSignature(exp, snapshot) {
    const str = exp + '|' + (snapshot || '') + '|' + QR_LINK_SECRET;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

function accessValid() {
    return Number.isFinite(ACCESS_EXP)
        && ACCESS_SIG === qrSignature(ACCESS_EXP, SNAPSHOT)
        && Date.now() < ACCESS_EXP;
}

function base64UrlToBytes(s) {
    const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - b64.length % 4) % 4));
    return Uint8Array.from(bin, ch => ch.charCodeAt(0));
}

async function decodeSnapshot() {
    const bytes = base64UrlToBytes(SNAPSHOT.slice(1));
    let text;
    if (SNAPSHOT[0] === 'z') {
        const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        text = await new Response(stream).text();
    } else {
        text = new TextDecoder().decode(bytes);
    }
    const s = JSON.parse(text);
    snapshotTime = Number(s.t) || 0;
    if (s.b && BUSINESS_TEMPLATES[s.b]) businessType = s.b;
    if (Array.isArray(s.c)) companyInfo = { name: s.c[0] || companyInfo.name, tagline: s.c[1] || '' };
    if (Array.isArray(s.a)) accounts = s.a.map(a => ({
        code: a[0], name: a[1], category: a[2], subCategory: a[3],
        normalBalance: a[4], statement: (a[2] === 'Revenue' || a[2] === 'Expenses') ? 'Income Statement' : 'Balance Sheet'
    }));
    if (Array.isArray(s.e)) entries = s.e.map((en, i) => ({
        id: 'JV-' + String(i + 1).padStart(3, '0'), date: en[0], description: en[2] || '',
        lines: en[1].map(l => ({ accountCode: l[0], debit: l[1], credit: l[2], note: '' }))
    }));
}

let refreshTimer = null;
let accessTimer = null;

function lockDashboard() {
    if (cloudDb) { try { cloudDb.ref(CLOUD_NODE).off(); } catch (e) {} }
    clearInterval(refreshTimer);
    clearInterval(accessTimer);
    document.getElementById('dash-header').style.display = 'none';
    document.getElementById('dashboard-main').style.display = 'none';
    document.getElementById('dash-footer').style.display = 'none';
    const s = document.getElementById('expired-screen');
    s.classList.remove('hidden');
    s.classList.add('flex');
}

function tickAccess() {
    if (!accessValid()) { lockDashboard(); return; }
    const left = ACCESS_EXP - Date.now();
    const m = Math.floor(left / 60000);
    const s = Math.floor((left % 60000) / 1000);
    const el = document.getElementById('access-countdown');
    if (el) el.textContent = `Access ends in ${m}:${String(s).padStart(2, '0')}`;
}

// =====================================================================
// LIVE REFRESH — re-read the data every second, re-render on change
// =====================================================================
// The QR snapshot shows the owner's numbers on any phone. On top of
// that, if the main page (index.html) is open in THIS browser — it
// writes a heartbeat every second — this dashboard switches to the
// live saved data and updates within a second of every edit, so a
// presentation screen next to the main page never goes stale.
// With ?data=<url>: poll that JSON URL every second instead
// ({businessType, companyInfo, accounts, entries}) for live data
// across devices once the data is hosted online.
// This page is read-only: it never writes to localStorage.
const DATA_URL = _params.get('data');
let lastFingerprint = null;
let lastRemoteFingerprint = null;
let liveMode = false;

function localFingerprint() {
    return [STORAGE_KEYS.BIZ_TYPE, STORAGE_KEYS.COMPANY, STORAGE_KEYS.ACCOUNTS, STORAGE_KEYS.ENTRIES]
        .map(k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } })
        .join('|');
}

function renderLiveDashboard() {
    const state = computeAccountingState();
    const badge = document.getElementById('global-balance-badge');
    if (state.isSystemBalanced) {
        badge.className = 'mm-stamp is-balanced'; badge.style.color = '';
        badge.innerHTML = `<span>Balanced · 100%</span>`;
    } else {
        badge.className = 'mm-stamp is-off'; badge.style.color = '';
        badge.innerHTML = `<span>Discrepancy</span>`;
    }
    renderDashboard(state);
    renderIncomeStatement(state);
    renderBalanceSheet(state);
    const el = document.getElementById('last-updated');
    if (el) el.textContent = 'Updated ' + new Date().toLocaleTimeString();
}

function ownerHeartbeatFresh() {
    try {
        const t = parseInt(localStorage.getItem('mm_owner_heartbeat') || '0', 10);
        return Date.now() - t < 3000;
    } catch (e) { return false; }
}

// Snapshot mode: only follow local edits when the main page is
// open in this browser (fresh heartbeat). On a visitor's phone
// there is no heartbeat, so the snapshot numbers stay put and
// can never be overwritten by that phone's own sample data.
function checkLiveMode() {
    if (!ownerHeartbeatFresh()) return;
    const fp = localFingerprint();
    if (!liveMode || fp !== lastFingerprint) {
        liveMode = true;
        lastFingerprint = fp;
        loadSystemData();
        renderLiveDashboard();
    }
}

function checkLocalChanges() {
    const fp = localFingerprint();
    if (fp !== lastFingerprint) {
        lastFingerprint = fp;
        loadSystemData();
        renderLiveDashboard();
    }
}

async function checkRemoteChanges() {
    if (!DATA_URL) return;
    try {
        const res = await fetch(DATA_URL, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        const fp = JSON.stringify(data);
        if (fp === lastRemoteFingerprint) return;
        lastRemoteFingerprint = fp;
        if (data.businessType && BUSINESS_TEMPLATES[data.businessType]) businessType = data.businessType;
        if (data.companyInfo) companyInfo = data.companyInfo;
        if (Array.isArray(data.accounts)) accounts = data.accounts;
        if (Array.isArray(data.entries)) entries = data.entries;
        applyCompanyInfoToUI();
        renderLiveDashboard();
    } catch (e) {
        // Network hiccup: keep showing the last good data.
    }
}


// =====================================================================
// CLOUD LIVE SYNC (Firebase Realtime Database)
// =====================================================================
// The main page pushes every save to Firebase; this dashboard
// subscribes, so a phone that already scanned the QR code updates
// live when the owner edits. The QR snapshot is still the instant
// first paint and the fallback if the cloud is unreachable or not
// configured yet. Access stays gated by the signed 30-minute link:
// locking detaches this listener and no data renders after expiry.
let cloudDb = null;
let lastCloudUpdatedAt = 0;

function cloudConfigured() {
    return typeof firebase !== 'undefined'
        && FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('PASTE_')
        && FIREBASE_CONFIG.databaseURL && !FIREBASE_CONFIG.databaseURL.includes('PASTE_');
}

function toArray(v) {
    if (Array.isArray(v)) return v;
    if (v && typeof v === 'object') return Object.values(v);
    return [];
}

function subscribeCloud() {
    if (!cloudConfigured()) return;
    try {
        if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
        cloudDb = firebase.database();
        cloudDb.ref(CLOUD_NODE).on('value', snap => {
            const data = snap.val();
            if (!data || !accessValid()) return;
            const ts = Number(data.updatedAt) || 0;
            // Ignore cloud data older than the QR snapshot (5s
            // tolerance for clock differences between devices),
            // and ignore repeats of what is already shown.
            if (ts < snapshotTime - 5000) return;
            if (ts <= lastCloudUpdatedAt) return;
            lastCloudUpdatedAt = ts;
            if (data.businessType && BUSINESS_TEMPLATES[data.businessType]) businessType = data.businessType;
            if (data.companyInfo) companyInfo = data.companyInfo;
            accounts = toArray(data.accounts);
            entries = toArray(data.entries).map(en => ({
                id: en.id || '', date: en.date || '', description: en.description || '',
                lines: toArray(en.lines).map(l => ({
                    accountCode: l.accountCode, debit: Number(l.debit) || 0,
                    credit: Number(l.credit) || 0, note: l.note || ''
                }))
            }));
            applyCompanyInfoToUI();
            renderLiveDashboard();
        });
    } catch (e) {
        // Offline or misconfigured: snapshot/heartbeat still work.
    }
}


// Visitor view toggle: Dashboard / Income Statement / Balance
// Sheet. All views are read-only; no other tab exists in this file.
function showVisitorView(view) {
    const views = { dashboard: 'view-dashboard', income: 'view-income', balance: 'view-balance' };
    Object.keys(views).forEach(key => {
        document.getElementById(views[key]).classList.toggle('hidden', key !== view);
        // Toggle only .mm-active (the sliding indicator in motion.js
        // keys off it); assigning className wiped base classes and
        // fought with motion.js doing the same in reverse.
        const btn = document.getElementById('visitor-tab-' + key);
        btn.classList.toggle('mm-active', key === view);
        btn.setAttribute('aria-pressed', key === view ? 'true' : 'false');
    });
}

window.onload = async function() {
    if (!accessValid()) { lockDashboard(); return; }
    if (SNAPSHOT) {
        try { await decodeSnapshot(); } catch (e) { lockDashboard(); return; }
        applyCompanyInfoToUI();
    } else {
        loadSystemData();
    }
    lastFingerprint = localFingerprint();
    renderLiveDashboard();
    tickAccess();
    accessTimer = setInterval(tickAccess, 1000);
    // After the first paint, updates should be instant (no chart
    // re-animation flicker every time the data changes).
    if (typeof Chart !== 'undefined' && Chart.defaults.animation) {
        Chart.defaults.animation.duration = 0;
    }
    if (SNAPSHOT) {
        // Snapshot numbers now; switch to live data the moment the
        // main page is open in this browser, then follow every edit.
        refreshTimer = setInterval(checkLiveMode, 1000);
        window.addEventListener('storage', checkLiveMode);
        checkLiveMode();
    } else if (DATA_URL) {
        checkRemoteChanges();
        refreshTimer = setInterval(checkRemoteChanges, 1000);
    } else {
        refreshTimer = setInterval(checkLocalChanges, 1000);
        window.addEventListener('storage', checkLocalChanges);
    }
    subscribeCloud();
};
