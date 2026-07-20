console.log('JS LOADED')

let transactions = []

const form = document.getElementById('transactionForm')
const transactionsList = document.getElementById('transactionsList')
const comparisonChart = document.getElementById('comparisonChart')
const categoryChart = document.getElementById('categoryChart')
const totalIncomeEl = document.getElementById('totalIncome')
const totalExpensesEl = document.getElementById('totalExpenses')
const balanceEl = document.getElementById('balance')
const clearAllBtn = document.getElementById('clearAll')
form.addEventListener('submit', e => {
  e.preventDefault()
  const description = document.getElementById('description').value.trim()
  const amount = parseFloat(document.getElementById('amount').value)
  const type = document.getElementById('type').value
  const category = document.getElementById('category').value
  if (!description || amount <= 0) return

  transactions.push({ id: Date.now(), description, amount, type, category })
  updateAllDOM()
  form.reset()
})
clearAllBtn.addEventListener('click', () => {
  if (confirm('Delete all transactions?')) {
    transactions = []
    updateAllDOM()
  }
})
function updateAllDOM() {
  renderTransactionList()
  renderSummary()
  renderComparisonChart()
  renderCategoryBreakdown()
}
function renderTransactionList() {
  transactionsList.innerHTML = ''
  if(!transactions.length){
    transactionsList.innerHTML = `<div class="empty-state"><div class="empty-state-icon">📝</div><div class="empty-state-text">No transactions yet.</div></div>`
    return
  }
  transactions.forEach(tx => {
    const div = document.createElement('div')
    div.className = 'transaction-item ' + tx.type
    div.innerHTML = `
      <div>
        <div class="transaction-description">${tx.description}</div>
        <div class="transaction-category">${tx.category}</div>
      </div>
      <div class="transaction-amount ${tx.type}">$${tx.amount.toFixed(2)}</div>
      <button class="transaction-delete">🗑️</button>
    `
    const delBtn = div.querySelector('.transaction-delete')
    delBtn.addEventListener('click', () => {
      transactions = transactions.filter(t => t.id !== tx.id)
      updateAllDOM()
    })
    transactionsList.appendChild(div)
  })
}
function renderSummary() {
  let income = 0, expense = 0
  transactions.forEach(tx => tx.type==='income'?income+=tx.amount:expense+=tx.amount)
  totalIncomeEl.textContent = '$' + income.toFixed(2)
  totalExpensesEl.textContent = '$' + expense.toFixed(2)
  balanceEl.textContent = '$' + (income - expense).toFixed(2)
}
function renderComparisonChart() {
  let income=0, expense=0
  transactions.forEach(tx => tx.type==='income'?income+=tx.amount:expense+=tx.amount)
  const max = Math.max(income, expense, 1)
  const MAX_HEIGHT = 180
  const incomeHeight = (income/max)*MAX_HEIGHT
  const expenseHeight = (expense/max)*MAX_HEIGHT
  comparisonChart.innerHTML = `
    <div class="comparison-bar">
      <div class="bar bar-income" style="height:${incomeHeight}px">$${income.toFixed(2)}</div>
      <div class="bar-label">Income</div>
    </div>
    <div class="comparison-bar">
      <div class="bar bar-expense" style="height:${expenseHeight}px">$${expense.toFixed(2)}</div>
      <div class="bar-label">Expense</div>
    </div>
  `
}
function renderCategoryBreakdown() {
  categoryChart.innerHTML = ''
  const totals = {}
  transactions.forEach(tx => totals[tx.category]=(totals[tx.category]||0)+tx.amount)
  const values = Object.values(totals)
  const max = values.length ? Math.max(...values) : 1
  for(let cat in totals){
    const amount = totals[cat]
    const width = (amount/max)*100
    const div = document.createElement('div')
    div.className = 'category-item'
    div.innerHTML = `
      <div class="category-label">${cat}</div>
      <div class="category-bar-container">
        <div class="category-bar category-expense" style="width:${width}%">$${amount.toFixed(2)}</div>
      </div>
    `
    categoryChart.appendChild(div)
  }
}
const typeSelect = document.getElementById('type')
const categorySelect = document.getElementById('category')
typeSelect.addEventListener('change', () => {
  const list = typeSelect.value==='income'
    ? ['salary','freelance','investment','business','other']
    : ['food','transport','shopping','entertainment','bills','health','education','other']
  categorySelect.innerHTML=''
  list.forEach(c=>{
    const opt=document.createElement('option')
    opt.value=c; opt.textContent=c
    categorySelect.appendChild(opt)
  })
})
typeSelect.dispatchEvent(new Event('change'))
const balanceContainer = balanceEl.parentElement
const lockBtn = document.createElement('button')
lockBtn.textContent = '🔒'
lockBtn.style.marginLeft='8px'
lockBtn.style.cursor='pointer'
lockBtn.style.border='none'
lockBtn.style.background='transparent'
lockBtn.style.fontSize='1rem'
balanceContainer.appendChild(lockBtn)

let balanceEditable = false
lockBtn.addEventListener('click', ()=>{
  balanceEditable = !balanceEditable
  balanceEl.contentEditable = balanceEditable
  lockBtn.textContent = balanceEditable ? '🔓' : '🔒'
  if(balanceEditable){ 
    balanceEl.focus(); balanceEl.style.border='1px dashed #3498db'; balanceEl.style.padding='2px'
  } else { 
    balanceEl.style.border='none'; balanceEl.style.padding='0'
    const edited = parseFloat(balanceEl.textContent.replace(/[^0-9.-]+/g,""))
    if(!isNaN(edited)){
      const income = parseFloat(totalIncomeEl.textContent.replace('$',''))||0
      const expense = parseFloat(totalExpensesEl.textContent.replace('$',''))||0
      const diff = edited - (income-expense)
      if(diff!==0){
        transactions.push({
          id: Date.now(),
          description:'Manual Balance Adjustment',
          amount:Math.abs(diff),
          type: diff>0?'income':'expense',
          category:'other'
        })
      }
      updateAllDOM()
    }
  }
})

updateAllDOM()