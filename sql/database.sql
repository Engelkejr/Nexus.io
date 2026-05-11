/**
 * QUERY SQL PARA ALIMENTAR A TABELA ACIMA
 * Objetivo: Listar clientes, seu status atual e consolidar o valor total gasto
 */

SELECT 
    c.id,
    c.nome,
    c.status,
    MAX(a.data_agendamento) AS ultimo_agendamento,
    SUM(p.valor) AS valor_total
FROM 
    clientes c
LEFT JOIN 
    agendamentos a ON c.id = a.cliente_id
LEFT JOIN 
    pagamentos p ON c.id = p.cliente_id
GROUP BY 
    c.id, c.nome, c.status
ORDER BY 
    ultimo_agendamento DESC;