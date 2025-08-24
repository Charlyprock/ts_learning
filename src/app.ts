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
