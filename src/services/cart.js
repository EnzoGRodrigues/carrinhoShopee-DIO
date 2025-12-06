//quais são as ações do carrinho?

//adicionar item
async function addItem(userCart, item) {
    userCart.push(item);
}
//calcular total
async function calculateTotal(userCart) {
    console.log('\nTotal do carrinho:')
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0)
    console.log(result)
}
//deletar item
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);
    /**
     * usando findIndex para obter índice do item no array userCart cujo name é igual à variável name. 
     * Se não tiver nada for ele retorna -1. Se tiver ele retorna o índice
     */

    if (index !== -1) {
        userCart.splice(index, 1);
    }
    /**
     * esse if remove o item do array na posição que está no index
     */
}
//remover item -> diminui um item
async function removeItem(userCart, item) {
    //1. encontrar o índice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name)

    //2. Caso não encontre o item
    if(indexFound == - 1){
        console.log('item não encontrado')
        return;
    }

    //3. item > 1 substrair um item, item = 1 deletar o item
    // if(index >= 0 && index < userCart.length){ //é maior do que 0 e se é menor do que o tamanho do carrinho
    //     userCart.splice(index, 1)
}

async function displayCart(userCart) {
    console.log('\nShopee cart list:\n')
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal ${item.subtotal()}`)
    })
}


export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}