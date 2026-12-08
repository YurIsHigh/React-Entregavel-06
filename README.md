# Consumo de API Pública com React (`fetch`, `async/await` e `useEffect`)

Aplicação desenvolvida com **React**, **Vite** e **Tailwind CSS**, consumindo a **PokeAPI** com gerenciamento completo dos estados de ciclo de requisição (*Loading*, *Success*, *Error* e *404 Not Found*).

## REFLEXÃO

1. Por que o `useEffect` é o local ideal para chamadas de API?

A renderização de um componente React deve ser uma função pura e síncrona dedicada apenas a calcular o JSX com base nas `props` e no `state`. Chamadas de API são operações assíncronas e externas ao ciclo de renderização (efeitos colaterais / *side effects*).

Colocar o `fetch` dentro do `useEffect` garante que:
* **Não ocorram loops infinitos:** Se o `fetch` ficasse solto no corpo do componente, cada atualização de estado (`setDados`) dispararia uma nova renderização, que faria uma nova requisição em ciclo infinito. Com o `useEffect` e seu array de dependências (`[]`), a requisição inicial roda apenas após o componente ser montado na tela.
* **A interface não seja bloqueada:** O React renderiza primeiro o estado visual de carregamento (*spinner*) imediatamente, enquanto a requisição acontece em segundo plano.

2. Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?

A API nativa `fetch()` do JavaScript só rejeita a *Promise* (caindo no bloco `catch`) quando ocorre uma **falha de rede** — como falta de conexão com a internet, erro de DNS ou bloqueio de CORS.

Se o servidor responder normalmente com um código de erro HTTP — como **404 (Not Found)** ou **500 (Internal Server Error)** — o `fetch` considera que a comunicação HTTP aconteceu e **resolve a Promise normalmente sem lançar exceção**.

Por isso, a combinação dos dois mecanismos é indispensável:
* **`if (!resposta.ok)`:** Verifica manualmente se o status HTTP está fora da faixa de sucesso (`200–299`). Caso seja `404` ou `500`, lançamos um erro explícito (`throw new Error(...)`) para interromper o fluxo normal.
* **`try / catch`:** Captura tanto os erros de rede lançados pelo próprio `fetch` quanto os erros HTTP que lançamos manualmente via `!resposta.ok`, permitindo atualizar o estado de erro da interface e exibir um feedback claro ao usuário sem quebrar a aplicação.
