// Generates realistic seed data for the past 6 months
export function generateSeedData() {
  const now = new Date()
  const transactions = []
  const salaryEntries = []

  const makeDate = (monthsAgo, day) => {
    const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day)
    return d.toISOString().split('T')[0]
  }

  const uuid = () => crypto.randomUUID()
  const iso = () => new Date().toISOString()

  // --- SALARY (6 months) ---
  for (let m = 5; m >= 0; m--) {
    salaryEntries.push({
      id: uuid(), createdAt: iso(), type: 'salary',
      amount: 75000,
      category: 'Monthly Salary',
      employer: 'TechCorp India Pvt. Ltd.',
      date: makeDate(m, 1),
      note: 'Monthly CTC credit',
    })
    if (m <= 2) {
      salaryEntries.push({
        id: uuid(), createdAt: iso(), type: 'salary',
        amount: 12000,
        category: 'Commission',
        employer: 'TechCorp India Pvt. Ltd.',
        date: makeDate(m, 15),
        note: 'Q3 performance bonus',
      })
    }
  }

  // Helper to push a transaction
  const tx = (monthsAgo, day, type, amount, category, description, paymentMethod = 'UPI', tags = '') => {
    transactions.push({
      id: uuid(), createdAt: iso(),
      type, amount, category, description, paymentMethod, tags,
      date: makeDate(monthsAgo, day),
      note: '',
    })
  }

  // --- CURRENT MONTH ---
  const m = 0
  tx(m, 2, 'expense', 4200, 'Food & Dining', 'Swiggy & Zomato orders', 'UPI', 'food,delivery')
  tx(m, 3, 'expense', 1800, 'Transport', 'Ola / Uber rides', 'UPI', 'travel')
  tx(m, 4, 'expense', 12000, 'Housing', 'Monthly rent', 'Bank Transfer', 'rent')
  tx(m, 5, 'expense', 2500, 'Utilities', 'Electricity + internet bill', 'UPI', 'bills')
  tx(m, 7, 'expense', 3200, 'Shopping', 'Amazon — new headphones', 'Credit Card', 'electronics')
  tx(m, 8, 'income', 15000, 'Freelance', 'Web design project — client', 'Bank Transfer', 'freelance')
  tx(m, 9, 'expense', 900, 'Healthcare', 'Pharmacy', 'Cash', 'health')
  tx(m, 10, 'expense', 1400, 'Entertainment', 'Netflix + Spotify subscriptions', 'Credit Card', 'subs')
  tx(m, 11, 'expense', 2800, 'Food & Dining', 'Weekend restaurant outing', 'Debit Card', 'dining')
  tx(m, 12, 'expense', 600, 'Personal Care', 'Haircut + salon', 'Cash', 'personal')
  tx(m, 13, 'income', 8000, 'Bonus', 'Referral bonus from company', 'Bank Transfer', 'bonus')
  tx(m, 14, 'expense', 5500, 'Education', 'Udemy courses (3 courses)', 'Credit Card', 'learning')
  tx(m, 15, 'expense', 1100, 'Transport', 'Petrol refill', 'Cash', 'fuel')
  tx(m, 16, 'expense', 3600, 'Shopping', 'Clothes — Myntra', 'Credit Card', 'fashion')
  tx(m, 17, 'expense', 700, 'Food & Dining', 'Office lunch', 'UPI', 'food')
  tx(m, 18, 'income', 5000, 'Investment', 'Dividend income', 'Bank Transfer', 'passive')
  tx(m, 19, 'expense', 2200, 'Healthcare', 'Doctor consultation + tests', 'UPI', 'health')
  tx(m, 20, 'expense', 4800, 'Travel', 'Weekend trip — hotel', 'Credit Card', 'travel')
  tx(m, 21, 'expense', 1300, 'Food & Dining', 'Grocery — Blinkit', 'UPI', 'grocery')
  tx(m, 22, 'expense', 800, 'Utilities', 'Mobile recharge', 'UPI', 'bills')

  // --- LAST MONTH ---
  tx(1, 1, 'expense', 12000, 'Housing', 'Rent payment', 'Bank Transfer', 'rent')
  tx(1, 2, 'expense', 3800, 'Food & Dining', 'Food delivery + groceries', 'UPI', 'food')
  tx(1, 4, 'expense', 2100, 'Transport', 'Metro + cab rides', 'UPI', 'travel')
  tx(1, 5, 'expense', 6700, 'Shopping', 'Flipkart Big Sale haul', 'Credit Card', 'shopping')
  tx(1, 6, 'income', 12000, 'Freelance', 'Mobile app UI project', 'Bank Transfer', 'freelance')
  tx(1, 8, 'expense', 1500, 'Entertainment', 'Movie tickets + snacks', 'Debit Card', 'fun')
  tx(1, 10, 'expense', 2400, 'Utilities', 'Electricity + broadband', 'UPI', 'bills')
  tx(1, 12, 'income', 3000, 'Gift', 'Birthday cash gift', 'Cash', 'gift')
  tx(1, 14, 'expense', 900, 'Personal Care', 'Skincare products', 'Credit Card', 'personal')
  tx(1, 16, 'expense', 3200, 'Education', 'Book purchase + workshop', 'UPI', 'learning')
  tx(1, 18, 'expense', 1800, 'Healthcare', 'Vitamins + supplements', 'Cash', 'health')
  tx(1, 20, 'expense', 4500, 'Travel', 'Day trip fuel + toll', 'Cash', 'travel')
  tx(1, 22, 'expense', 1200, 'Food & Dining', 'Weekend brunch', 'Debit Card', 'dining')
  tx(1, 25, 'expense', 700, 'Utilities', 'Water purifier subscription', 'UPI', 'bills')

  // --- 2 MONTHS AGO ---
  tx(2, 1, 'expense', 12000, 'Housing', 'Monthly rent', 'Bank Transfer', 'rent')
  tx(2, 3, 'expense', 4100, 'Food & Dining', 'Groceries + delivery', 'UPI', 'food')
  tx(2, 5, 'income', 20000, 'Freelance', 'Brand identity design project', 'Bank Transfer', 'freelance')
  tx(2, 6, 'expense', 2600, 'Transport', 'Fuel + Ola rides', 'Cash', 'travel')
  tx(2, 8, 'expense', 8900, 'Shopping', 'New running shoes + clothes', 'Credit Card', 'shopping')
  tx(2, 10, 'expense', 2300, 'Utilities', 'Bills', 'UPI', 'bills')
  tx(2, 12, 'expense', 1100, 'Entertainment', 'Streaming subs', 'Credit Card', 'subs')
  tx(2, 14, 'expense', 3800, 'Healthcare', 'Annual health checkup', 'Debit Card', 'health')
  tx(2, 16, 'expense', 1500, 'Education', 'Online course', 'UPI', 'learning')
  tx(2, 18, 'income', 7500, 'Side Business', 'Photography gig', 'Bank Transfer', 'freelance')
  tx(2, 20, 'expense', 5200, 'Travel', 'Weekend getaway', 'Credit Card', 'travel')
  tx(2, 22, 'expense', 900, 'Food & Dining', 'Lunch with colleagues', 'UPI', 'food')
  tx(2, 24, 'expense', 600, 'Personal Care', 'Grooming products', 'Cash', 'personal')

  // --- 3 MONTHS AGO ---
  tx(3, 1, 'expense', 12000, 'Housing', 'Monthly rent', 'Bank Transfer', 'rent')
  tx(3, 3, 'income', 18000, 'Freelance', 'React dashboard project', 'Bank Transfer', 'freelance')
  tx(3, 5, 'expense', 3500, 'Food & Dining', 'Food + groceries', 'UPI', 'food')
  tx(3, 7, 'expense', 1900, 'Transport', 'Commute expenses', 'UPI', 'travel')
  tx(3, 9, 'expense', 2200, 'Utilities', 'All utility bills', 'UPI', 'bills')
  tx(3, 11, 'expense', 11000, 'Shopping', 'Diwali shopping', 'Credit Card', 'festival')
  tx(3, 13, 'income', 5000, 'Investment', 'Mutual fund redemption', 'Bank Transfer', 'investment')
  tx(3, 15, 'expense', 1600, 'Entertainment', 'Subscriptions + OTT', 'Credit Card', 'subs')
  tx(3, 17, 'expense', 4200, 'Travel', 'Family visit train tickets', 'Debit Card', 'travel')
  tx(3, 19, 'expense', 1200, 'Healthcare', 'Dental checkup', 'Cash', 'health')
  tx(3, 21, 'expense', 2800, 'Food & Dining', 'Diwali sweets & meals', 'Cash', 'festival')
  tx(3, 23, 'expense', 700, 'Personal Care', 'Salon', 'Cash', 'personal')

  // --- 4 MONTHS AGO ---
  tx(4, 1, 'expense', 12000, 'Housing', 'Monthly rent', 'Bank Transfer', 'rent')
  tx(4, 2, 'expense', 3200, 'Food & Dining', 'Food delivery + groceries', 'UPI', 'food')
  tx(4, 4, 'expense', 2100, 'Transport', 'Cab + metro', 'UPI', 'travel')
  tx(4, 6, 'income', 10000, 'Freelance', 'Logo design project', 'Bank Transfer', 'freelance')
  tx(4, 8, 'expense', 2400, 'Utilities', 'Bills', 'UPI', 'bills')
  tx(4, 10, 'expense', 5600, 'Shopping', 'Home decor items', 'Credit Card', 'home')
  tx(4, 12, 'expense', 1400, 'Entertainment', 'Concert tickets', 'Debit Card', 'fun')
  tx(4, 14, 'expense', 1000, 'Healthcare', 'Medicines', 'Cash', 'health')
  tx(4, 16, 'income', 4000, 'Investment', 'Dividend payout', 'Bank Transfer', 'passive')
  tx(4, 18, 'expense', 3100, 'Education', 'Workshop registration', 'UPI', 'learning')
  tx(4, 20, 'expense', 1800, 'Personal Care', 'Spa + wellness', 'Credit Card', 'personal')
  tx(4, 22, 'expense', 900, 'Food & Dining', 'Team lunch', 'UPI', 'food')

  // --- 5 MONTHS AGO ---
  tx(5, 1, 'expense', 12000, 'Housing', 'Monthly rent', 'Bank Transfer', 'rent')
  tx(5, 3, 'expense', 2800, 'Food & Dining', 'Groceries + meals', 'UPI', 'food')
  tx(5, 5, 'income', 22000, 'Freelance', 'E-commerce website project', 'Bank Transfer', 'freelance')
  tx(5, 7, 'expense', 1700, 'Transport', 'Travel expenses', 'UPI', 'travel')
  tx(5, 9, 'expense', 2200, 'Utilities', 'Bills', 'UPI', 'bills')
  tx(5, 11, 'expense', 4400, 'Shopping', 'Gadget accessories', 'Credit Card', 'tech')
  tx(5, 13, 'expense', 1300, 'Entertainment', 'OTT subscriptions', 'Credit Card', 'subs')
  tx(5, 15, 'expense', 2600, 'Travel', 'Road trip fuel + food', 'Cash', 'travel')
  tx(5, 17, 'income', 6000, 'Side Business', 'Stock photo sales', 'Bank Transfer', 'passive')
  tx(5, 19, 'expense', 1100, 'Healthcare', 'Routine checkup', 'UPI', 'health')
  tx(5, 21, 'expense', 3300, 'Shopping', 'Birthday gift for friend', 'Credit Card', 'gift')
  tx(5, 23, 'expense', 800, 'Food & Dining', 'Birthday dinner', 'Debit Card', 'dining')

  // Budget presets (INR monthly)
  const budget = {
    'Food & Dining': 8000,
    'Transport': 3000,
    'Housing': 13000,
    'Healthcare': 3000,
    'Entertainment': 2000,
    'Shopping': 6000,
    'Education': 4000,
    'Utilities': 3000,
    'Travel': 5000,
    'Personal Care': 2000,
    'Other': 2000,
  }

  return { transactions, salaryEntries, budget }
}
