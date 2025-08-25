interface Product{
    id: number
    name: string
    price: number
}

interface LineProduct{
    line: Product
    quantity: number
}

const data: Product[] = [
    {id: 1, name: 'Téléphone portable', price: 45000},
    {id: 2, name: 'Vértement(veste)', price: 1000},
    {id: 3, name: 'Chessure yomie', price: 13000},
    {id: 4, name: 'Meuble(lit, étagére)', price: 70000},
    {id: 5, name: 'Vante Assecoire', price: 5000},
    {id: 6, name: 'Polet du village', price: 8000},
    {id: 7, name: 'Voiture', price: 2900000},
    {id: 8, name: 'Vente de pot de vin', price: 12000},
    {id: 9, name: 'Matélat', price: 20000},
    {id: 10, name: 'Les sots', price: 800},
    {id: 11, name: 'Frigots', price: 90000},
    {id: 12, name: 'Plaque à gaz', price: 15000},
    {id: 13, name: 'Vente des télévisions', price: 100000},
    {id: 14, name: 'Vente des valises', price: 50000},
    {id: 15, name: 'caleçon', price: 1500}
];

let productsInCart: LineProduct[] = []
const tvaInput = document.getElementById('tva') as HTMLInputElement
const ttcTag = document.getElementById('ttc') as HTMLParagraphElement
const totalProductTag = document.getElementById('total-product') as HTMLParagraphElement

function load_product(product: Product, model: HTMLDivElement): HTMLDivElement{
    const copie = model.cloneNode(true) as HTMLDivElement
    copie.removeAttribute('hidden')
    copie.setAttribute('id', product.id.toString())
    copie.setAttribute('id-product', product.id.toString())

    const tagName = copie.querySelector('#name')
    const tagPrice = copie.querySelector('#price')

    if (tagName && tagPrice) {
        tagName.textContent = product.name
        tagPrice.textContent = product.price.toString()
    }
    return copie
}

((data: Product[]) => {
    const productCard = document.getElementById('product-card') as HTMLDivElement
    const lineProduct = document.getElementById('product-line') as HTMLDivElement

    data.forEach(element => {
        const producElement = load_product(element, lineProduct)
        productCard.appendChild(producElement)
    });
})(data)

function AllCalculate(){
    let totalProduct = 0
    let ttc = 0
    const tva = parseFloat(tvaInput.value)
    productsInCart.forEach(p => {
        totalProduct += p.line.price * p.quantity
    })
    ttc = totalProduct + (totalProduct * tva / 100)
    totalProductTag.textContent = productsInCart.length.toString()
    ttcTag.textContent = ttc.toString()
}

document.getElementById('tva')?.addEventListener('keyup', AllCalculate)

function getIdProductFromElement(element: HTMLElement, options={deep: 1}): number {
    let producListDiv = element
    for (let i = 0; i < options.deep; i++) {
        producListDiv = producListDiv.parentElement as HTMLDivElement
    }
    const productId = parseInt(producListDiv.getAttribute('id-product') || '0')
    return productId
}

function handleChecked(e: Event) {
    const input = e.target as HTMLInputElement
    const parent = input.parentElement?.parentElement as HTMLDivElement
    const quantityInput = parent.nextElementSibling?.querySelector('.input-quantity') as HTMLInputElement

    const productId = getIdProductFromElement(input, {deep: 3})

    if(input.checked){
        quantityInput.disabled = false
        quantityInput.value = '1'
        productsInCart.push({line: data.find(p => p.id === productId) as Product, quantity: 1})
        AllCalculate()
    } else {
        quantityInput.disabled = true
        quantityInput.value = '0'
        productsInCart = productsInCart.filter(p => p.line.id !== productId)
        AllCalculate()
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const checkboxes = document.querySelectorAll<HTMLInputElement>('.input-choice')
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleChecked)
    })
})

document.querySelectorAll<HTMLInputElement>('.input-quantity').forEach(input => {

    input.addEventListener('keyup', (e) => {
        const target = e.target as HTMLInputElement
        const productId = getIdProductFromElement(target, {deep: 2})
        const lineProduct = productsInCart.find(p => p.line.id === productId)

        if(lineProduct){
            lineProduct.quantity = parseInt(target.value || '0')
            AllCalculate()
        }
    })
})
