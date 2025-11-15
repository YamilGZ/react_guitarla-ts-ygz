export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}
export type CartItem = Guitar & {
    quantity: number
}

// Lukop - si solo se utiliza un tipo de key
// Guitar['id']

// Integrar elementos
// export type CartItem = Pick<Guitar, 'id' | 'name' | 'price' > & {
//     quantity: number
// }
// Excluir elementos
// export type CartItem = Omit<Guitar, 'id' | 'name' | 'price' > & {
//     quantity: number
// }