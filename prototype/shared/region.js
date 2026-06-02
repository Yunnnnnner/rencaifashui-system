/* ============================================================
   Region · Localization slots (US / EU / UK)
   Currency · Date format · Tax forms · Legal templates · Address fields
   ============================================================ */

window.REGION = {
  US: {
    label: { en: 'United States', zh: '美国' },
    currency: 'USD',
    currencySymbol: '$',
    currencyPosition: 'prefix',
    dateFormat: 'MM/DD/YYYY',
    weekStart: 1,
    taxIdLabel: { en: 'EIN', zh: '雇主识别号 (EIN)' },
    taxIdSample: '88-1234567',
    taxForms: {
      payroll: { en: 'W-2', zh: 'W-2' },
      contractor: { en: '1099-NEC', zh: '1099-NEC' },
      sales: { en: 'Sales Tax', zh: '销售税' },
      corp: { en: 'Form 1120', zh: '联邦企业所得税 (1120)' },
      quarterly: { en: 'Form 941', zh: '季度雇佣税 (941)' },
    },
    legalClauses: { en: 'At-will employment, Delaware LLC defaults', zh: '任意雇佣条款、Delaware LLC 默认' },
    payrollProvider: 'Gusto',
    bankFieldLabel: { en: 'Routing + Account', zh: '路由号 + 账号' },
    addressFields: ['line1', 'line2', 'city', 'state', 'zip'],
    addressFormat: '{line1} {line2}\n{city}, {state} {zip}',
  },
  EU: {
    label: { en: 'European Union', zh: '欧盟' },
    currency: 'EUR',
    currencySymbol: '€',
    currencyPosition: 'suffix',
    dateFormat: 'DD/MM/YYYY',
    weekStart: 1,
    taxIdLabel: { en: 'VAT ID', zh: '增值税号 (VAT)' },
    taxIdSample: 'DE 123 456 789',
    taxForms: {
      payroll: { en: 'Payslip', zh: '工资单' },
      contractor: { en: 'Self-employed invoice', zh: '自雇发票' },
      sales: { en: 'VAT Return', zh: '增值税申报 (VAT)' },
      corp: { en: 'Corporate Tax', zh: '企业所得税' },
      quarterly: { en: 'VAT (quarterly)', zh: 'VAT 季度申报' },
    },
    legalClauses: { en: 'GDPR · Standard EU employment contract', zh: 'GDPR · 欧盟标准雇佣合同' },
    payrollProvider: 'Deel / Remote',
    bankFieldLabel: { en: 'IBAN + BIC', zh: 'IBAN + BIC' },
    addressFields: ['line1', 'line2', 'postalCode', 'city', 'country'],
    addressFormat: '{line1} {line2}\n{postalCode} {city}\n{country}',
  },
  UK: {
    label: { en: 'United Kingdom', zh: '英国' },
    currency: 'GBP',
    currencySymbol: '£',
    currencyPosition: 'prefix',
    dateFormat: 'DD/MM/YYYY',
    weekStart: 1,
    taxIdLabel: { en: 'Company No.', zh: '公司编号' },
    taxIdSample: '12345678',
    taxForms: {
      payroll: { en: 'PAYE / P60', zh: 'PAYE / P60' },
      contractor: { en: 'CIS / Self-assessment', zh: 'CIS / 自评估' },
      sales: { en: 'VAT Return', zh: '增值税申报' },
      corp: { en: 'CT600', zh: '企业所得税 (CT600)' },
      quarterly: { en: 'VAT MTD', zh: 'VAT MTD' },
    },
    legalClauses: { en: 'IR35 · UK GDPR · 28-day notice default', zh: 'IR35 · 英国 GDPR · 默认 28 天通知期' },
    payrollProvider: 'PayFit / Xero',
    bankFieldLabel: { en: 'Sort code + Account', zh: 'Sort code + 账号' },
    addressFields: ['line1', 'line2', 'city', 'postcode', 'country'],
    addressFormat: '{line1} {line2}\n{city}\n{postcode}',
  },
};

window.getRegion = function() {
  return localStorage.getItem('app-region') || 'US';
};
window.setRegion = function(r) {
  localStorage.setItem('app-region', r);
  document.documentElement.setAttribute('data-region', r);
  window.applyRegion();
  document.dispatchEvent(new CustomEvent('region-change', { detail: { region: r } }));
};

window.formatCurrency = function(amount, regionKey) {
  const r = window.REGION[regionKey || window.getRegion()];
  const lang = window.getLang();
  const locale = lang === 'zh' ? 'zh-CN' : (regionKey === 'EU' ? 'de-DE' : regionKey === 'UK' ? 'en-GB' : 'en-US');
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: r.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch (e) {
    return `${r.currencySymbol}${amount.toLocaleString()}`;
  }
};

window.formatNumber = function(n, opts = {}) {
  const lang = window.getLang();
  const locale = lang === 'zh' ? 'zh-CN' : 'en-US';
  return new Intl.NumberFormat(locale, opts).format(n);
};

window.formatDate = function(dateStr, regionKey) {
  const r = window.REGION[regionKey || window.getRegion()];
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const fmt = r.dateFormat;
  const pad = n => String(n).padStart(2, '0');
  const MM = pad(d.getMonth() + 1);
  const DD = pad(d.getDate());
  const YYYY = d.getFullYear();
  return fmt.replace('MM', MM).replace('DD', DD).replace('YYYY', YYYY);
};

window.applyRegion = function() {
  const r = window.REGION[window.getRegion()];
  const lang = window.getLang();
  document.documentElement.setAttribute('data-region', window.getRegion());

  // currency strings
  document.querySelectorAll('[data-amount]').forEach(el => {
    const amount = parseFloat(el.getAttribute('data-amount'));
    el.textContent = window.formatCurrency(amount);
  });
  // date strings
  document.querySelectorAll('[data-date]').forEach(el => {
    el.textContent = window.formatDate(el.getAttribute('data-date'));
  });
  // region-localized labels (e.g., tax forms)
  document.querySelectorAll('[data-region-text]').forEach(el => {
    const path = el.getAttribute('data-region-text').split('.');
    let v = r;
    for (const seg of path) v = v && v[seg];
    if (v && typeof v === 'object' && (v.en || v.zh)) {
      el.textContent = v[lang] || v.en;
    } else if (v != null) {
      el.textContent = v;
    }
  });
  // currency symbols
  document.querySelectorAll('[data-currency-symbol]').forEach(el => {
    el.textContent = r.currencySymbol;
  });
  document.querySelectorAll('[data-currency-code]').forEach(el => {
    el.textContent = r.currency;
  });
};
