# Desafio: Migração de Código Legado para React Moderno

Esse projeto React foi escrito em **React 16.13.1** (lançado em 2020), com código legado que utiliza padrões e práticas que já não são mais recomendadas nas versões atuais da biblioteca.

Este é um aplicativo de notas (similar ao Google Keep) onde você pode:

- Criar notas com título e texto
- Organizar notas por categorias
- Adicionar novas categorias
- Excluir notas

**A situação:** Este código funciona perfeitamente, mas está desatualizado. Sua missão é modernizá-lo!

## Seu Desafio

**Migrar este projeto para React 19.2**, trazendo o código para os padrões modernos e boas práticas atuais da biblioteca.

**Importante:** O objetivo **NÃO é refazer o projeto do zero**, mas sim **atualizar o código existente de forma incremental e segura**, mantendo todas as funcionalidades originais.

Isso simula uma situação real de mercado: você entra em um time e precisa dar continuidade a um sistema já existente, entendendo decisões antigas e implementando melhorias.

## O que você vai encontrar no código legado?

Antes de começar, é importante entender o que está desatualizado neste projeto:

### 1. **Versão do React muito antiga**
- **Atual:** React 16.13.1
- **Meta:** React 19.2.0
- **Impacto:** Várias APIs foram descontinuadas e novos recursos estão disponíveis

### 2. **Class Components** (padrão antigo)
```javascript
class App extends Component {
  constructor() {
    super();
    // ...
  }
  
  render() {
    return <div>...</div>
  }
}
```

### 3. **Lifecycle Methods** (métodos de ciclo de vida)
```javascript
componentDidMount() { }
componentWillUnmount() { }
```

### 4. **Uso extensivo de `bind()`**
```javascript
<button onClick={this._criarNota.bind(this)}>
```

### 5. **ReactDOM.render()** (API antiga)
```javascript
ReactDOM.render(<App />, document.getElementById('root'));
```

### 6. **react-scripts desatualizado**
- Versão 3.4.1 (de 2020) precisa ser atualizada

## Checklist de Migração

Siga estes passos para completar o desafio:

### **Fase 1: Preparação**

- [ ] **Teste o projeto atual**
  - Execute `npm install` e `npm start`
  - Navegue pelo app e teste todas as funcionalidades
  - Crie notas, categorias, delete itens
  - **Por quê?** Você precisa saber exatamente como o app funciona antes de mudá-lo

- [ ] **Faça backup (opcional)**
  - Crie um branch no git: `git checkout -b migracao-react-19`
  - Ou faça uma cópia da pasta do projeto

### **Fase 2: Atualização de Dependências**

- [ ] **Atualize as dependências no `package.json`**
  
  Substitua as versões antigas pelas mais recentes:
  ```json
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-scripts": "^5.0.1"
  }
  ```

- [ ] **Remova `node_modules` e reinstale**
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

- [ ] **Tente executar o projeto**
  - Execute `npm start`
  - **Esperado:** Provavelmente haverá avisos ou erros - isso é normal!
  - Anote os erros para corrigi-los depois

### **Fase 3: Atualização da Inicialização do React**

- [ ] **Atualize o arquivo `src/index.js`**
  
  **Antes (React 16):**
  ```javascript
  import ReactDOM from 'react-dom';
  
  ReactDOM.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
    document.getElementById('root')
  );
  ```
  
  **Depois (React 18+):**
  ```javascript
  import ReactDOM from 'react-dom/client';
  
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  ```

- [ ] **Teste se o app carrega**
  - O app deve voltar a funcionar (mesmo com class components)

### **Fase 4: Migração de Class Components para Function Components**

Esta é a parte principal do desafio! Você precisará converter todos os class components em function components usando **Hooks**.

#### **Guia de Conversão:**

**Class Component:**
```javascript
class MeuComponente extends Component {
  constructor(props) {
    super(props);
    this.state = { contador: 0 };
  }
  
  componentDidMount() {
    console.log('Montou!');
  }
  
  incrementar() {
    this.setState({ contador: this.state.contador + 1 });
  }
  
  render() {
    return (
      <button onClick={this.incrementar.bind(this)}>
        {this.state.contador}
      </button>
    );
  }
}
```

**Function Component (com Hooks):**
```javascript
function MeuComponente(props) {
  const [contador, setContador] = useState(0);
  
  useEffect(() => {
    console.log('Montou!');
  }, []);
  
  function incrementar() {
    setContador(contador + 1);
  }
  
  return (
    <button onClick={incrementar}>
      {contador}
    </button>
  );
}
```

#### **Componentes para Migrar:**

- [ ] **`src/App.js`**
  - Converter de class para function
  - Substituir constructor por hooks apropriados
  - Remover `render()` method
  - Observar o gerenciamento de `categorias` e `notas`

- [ ] **`src/components/FormularioCadastro/FormularioCadastro.jsx`**
  - Converter state para `useState`
  - Converter `componentDidMount` e `componentWillUnmount` para `useEffect`
  - Remover todos os `.bind(this)`
  - Atenção ao pattern observer (inscrever/desinscrever)

- [ ] **`src/components/ListaDeNotas/ListaDeNotas.jsx`**
  - Converter state para `useState`
  - Converter lifecycle methods para `useEffect`
  - Implementar cleanup do useEffect

- [ ] **`src/components/ListaDeCategorias/ListaDeCategorias.jsx`**
  - Seguir o mesmo padrão dos outros componentes

- [ ] **`src/components/CardNota/CardNota.jsx`**
  - Verificar se precisa de conversão
  - Pode ser um componente simples

### **Fase 5: Testes Finais**

- [ ] **Teste todas as funcionalidades**
  - Criar notas
  - Adicionar categorias
  - Selecionar categorias nas notas
  - Excluir notas
  - Interface funcionando corretamente

- [ ] **Verifique o console do navegador**
  - Não deve haver warnings sobre APIs descontinuadas
  - Não deve haver erros

- [ ] **Compare o comportamento**
  - O app deve funcionar exatamente igual ao original
  - Se algo quebrou, revise suas alterações

## Dicas Importantes

1. **Vá com calma!** Migre um componente por vez, testando após cada mudança

2. **Entenda antes de modificar:**
   - Leia o código atual com atenção
   - Entenda o que cada método faz
   - Veja como os dados fluem entre componentes

3. **Pattern Observer:**
   - O código usa `inscrever()` e `desinscrever()` para notificações
   - No `useEffect`, você deve:
     - Inscrever no início
     - Retornar uma função de cleanup que desinscreve
   ```javascript
   useEffect(() => {
     props.notas.inscrever(callback);
     return () => props.notas.desinscrever(callback);
   }, []);
   ```

4. **Conversão de State:**
   - `this.state = { valor: 0 }` → `const [valor, setValor] = useState(0)`
   - `this.setState({ valor: 1 })` → `setValor(1)`

5. **Remoção de bind:**
   - `onClick={this.funcao.bind(this)}` → `onClick={funcao}`
   - Com function components, não precisa de `bind`!

6. **Props:**
   - `this.props.nome` → `props.nome` (ou use destructuring)

### **Recursos de Estudo:**

- [Documentação Oficial do React 19](https://react.dev/)
- [Hooks API Reference](https://react.dev/reference/react)
- [Migração de Classes para Hooks](https://react.dev/learn#using-hooks)

## O que você vai aprender?

- Como trabalhar com código legado
- Diferenças entre class e function components
- Uso prático de hooks (`useState`, `useEffect`)
- Como fazer migrações incrementais e seguras
- Boas práticas modernas do React
- Gerenciamento de side effects com `useEffect`

## Compartilhe seu Aprendizado

Não existe uma resposta única para esse desafio! Cada pessoa pode adotar estratégias diferentes, e é isso que torna este exercício tão rico.

**Conte para a comunidade:**
- Quais foram os maiores desafios?
- O que você aprendeu no processo?
- Alguma dificuldade específica que superou?
- Dicas para outras pessoas que fizerem o desafio?

Compartilhe sua experiência no Discord da Alura ou no fórum do curso. Essa troca fortalece o aprendizado coletivo!

## Problemas Comuns

### "O app não inicia após atualizar as dependências"
- Verifique se removeu o `node_modules` e o `package-lock.json`
- Execute `npm install` novamente
- Verifique se não há erros de sintaxe no `package.json`

### "Erro: ReactDOM.render is no longer supported"
- Você esqueceu de atualizar o `src/index.js` para usar `createRoot`
- Revise a **Fase 3** do checklist

### "As notas/categorias não aparecem após a migração"
- Provavelmente há erro no `useEffect`
- Verifique se está inscrevendo/desinscrevendo corretamente
- Verifique se o callback está sendo atualizado no state

### "Warning: Cannot update a component while rendering"
- Você pode estar chamando `setState` diretamente no corpo do componente
- Mova para dentro de um `useEffect` ou event handler

**Bom trabalho e boa migração!**

*Lembre-se: o foco não é refazer tudo do zero, mas evoluir o código existente, respeitando o que já foi construído. Você está simulando uma situação real de trabalho!*
