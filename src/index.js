import createItem from "./services/item.js"
import * as cartService from './services/cart.js'

const myCart = []
const myWhishList = [] //lista de desejos

console.log('Welcome to cart Shopee')
//criando dois itens
const item1 = await createItem('moto', 20.99, 1)
const item2 = await createItem('bicicleta', 39.99, 3)

//adicionando 2 itens ao carrinho
await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)

await cartService.removeItem(myCart, 2)

await cartService.displayCart(myCart)
//deletando 2 itens ao carrinho
// await cartService.deleteItem(myCart, item2.name)
// await cartService.deleteItem(myCart, item1.name)

await cartService.calculateTotal(myCart)
