Nexus.io - Dashboard SaaS Premium
Nexus.io é uma interface de gestão de clientes e agendamentos desenvolvida com ReactJS e CSS Moderno. O projeto foca em alta performance visual, utilizando conceitos de Glassmorphism e um Design System proprietário baseado em variáveis CSS para garantir escalabilidade e manutenção simplificada.

🚀 Tecnologias Utilizadas
ReactJS: Biblioteca principal para construção da interface declarativa e baseada em componentes.

Hooks (useState, useEffect): Gerenciamento de estado local e simulação de ciclo de vida para chamadas de API.

CSS3 (Pure): Implementação de layouts complexos com CSS Grid e Flexbox sem dependências externas.

Design System: Arquitetura de cores e espaçamentos baseada em Custom Properties (Variáveis CSS).

🛠️ Arquitetura de Software
O sistema foi estruturado seguindo os princípios de Atomic Design e Single Responsibility Principle (SRP):

Componentização: A interface é dividida em blocos lógicos (Sidebar, StatCard, Table) para facilitar o reaproveitamento.

Responsividade Adaptativa: O layout alterna entre um sistema de grid fixo lateral para um modelo de menu hambúrguer em dispositivos móveis utilizando Media Queries e estados do React.

Data Flow: Simulação de consumo de dados assíncronos que espelham uma estrutura de banco de dados relacional.

📊 Estrutura de Dados (Mock SQL)
A tabela de clientes consome um array de objetos complexos que simula o resultado da seguinte operação em um banco de dados PostgreSQL/MySQL:

SQL
SELECT 
    c.id,
    c.nome,
    c.status,
    MAX(a.data_agendamento) AS ultimo_agendamento,
    SUM(p.valor) AS valor_total
FROM clientes c
LEFT JOIN agendamentos a ON c.id = a.cliente_id
LEFT JOIN pagamentos p ON c.id = p.cliente_id
GROUP BY c.id, c.nome, c.status;
🎨 Interface e UX
Tema Dark Premium: Fundo em #0f172a com camadas de elevação em rgba.

Microinterações: Estados de hover suaves em botões e links de navegação.

Acessibilidade: Contraste otimizado e badges coloridos para rápida identificação de status (Ativo/Pendente).

📥 Instalação e Execução
Clone o repositório.

Instale as dependências:

Bash
npm install
Inicie o servidor de desenvolvimento:

Bash
npm start