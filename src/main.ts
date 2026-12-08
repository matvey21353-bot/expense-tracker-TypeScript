interface Purchase  {
    id: number
    name: string
    price: number
}

let total = 0
let items: Purchase[] = []


const form = document.querySelector<HTMLFormElement>('.form')
const inputText = document.querySelector<HTMLInputElement>('.inputText')
const inputNumber = document.querySelector<HTMLInputElement>('.inputNumber')
const purchases = document.querySelector<HTMLUListElement>('ul')
const spent = document.querySelector<HTMLParagraphElement>('.totalSpent')


form?.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!inputNumber || !inputText) return
    const text = inputText.value.trim()
    const textNumber = inputNumber.value.trim()


    const purchase: Purchase = {
        id: Date.now(),
        name: text,
        price: +textNumber,
    }


    if (text && textNumber !== '') {
        items.push(purchase)
    }
    render()
    let itemsAsString = JSON.stringify(items)
    localStorage.setItem('purchases', itemsAsString)
    inputText.value = ''
    inputNumber.value = ''

    console.log(+total)
    console.log(items)
})
const data = localStorage.getItem('purchases')
items = data ? JSON.parse(data) : []

render()

function render() {
    if (!purchases || !spent) return
    purchases.innerHTML = ''
    total = 0
    items.forEach((item) => {
        const li = document.createElement('li')
        const deleteButton = document.createElement('button')
        deleteButton.textContent = 'del'
        deleteButton.classList.add('del-btn')
        li.textContent = `${item.name} — ${item.price} руб`
        li.append(deleteButton)
        purchases.append(li)
        total += item.price

        deleteButton.addEventListener('click', () => {
            items = items.filter((el) => el.id !== item.id)
            localStorage.setItem('purchases', JSON.stringify(items))
            render()
        })
    })
    spent.textContent = `${total}`
}