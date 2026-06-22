export default function geradorDeSenha() {
    let senha : string = '';
    let caracteres : string = 'Aa@$#123456789abcdefghijFGHIJKLMNOP!';

    let tamanhoSenha = 8;

    for(let index = 0; index < tamanhoSenha; index++){
        senha += caracteres.charAt(
            Math.floor(Math.random() * caracteres.length)
        )
    }

    return senha;
}