# PGATS-2026 | Pós-graduação em Testes de Software

Projeto referente ao trabalho de conclusão da disciplina de **Automação de Testes de Performance** utilizando **Grafana k6**.

**API utilizada:** [ecommerce_performance_lab_api](https://github.com/tiagotaq/ecommerce_performance_lab_api)

---

## Smoke Test
Teste com carga mínima executado em um curto período de tempo antes dos testes mais pesados, com o objetivo de garantir que o sistema e o script não apresentam falhas básicas de funcionamento ou desempenho.

### `listar-produtos-test.js`
**Conceitos aplicados:**
* Linhas 4 a 7: Aplicação de carga com **modelo fechado** (carga baseada na quantidade de usuários virtuais)
* Linha 15: *Think Time* (`sleep`)
* Linhas 11 a 14: *Checks*
* Modularização de testes
* Variáveis de ambiente

---

## Average Load Test
Teste com carga média e período de aceleração mais longo, com o objetivo de verificar a estabilidade e a confiabilidade do sistema em condições normais de uso.

### `cadastrar-produtos-test.js`
**Conceitos aplicados:**
* Linhas 17 a 23: Aplicação de carga com **modelo aberto** (carga baseada em *throughput*)
* Linhas 25 a 30: *Ramp-up* e *Ramp-down* (`stages`)
* Linha 60: *Think Time* (`sleep`)
* Linhas 55 a 58: *Checks*
* Linhas 33 a 36: *Thresholds*
* Linha 5 e 50: Geração dinâmica de dados para cadastros com informações únicas
* Linhas 41 e 42: Reaproveitamento de dados de outra requisição
* Variáveis de ambiente
* Linha 4: Leitura e utilização de massa de dados externa com `SharedArray` (*Data-Driven Testing*)
* Linhas 55 a 58: Linhas 40 a 43: Uso da função `setup`
* Linhas 6 e de 9 a 12: Criação de métricas customizadas
* Modularização de testes
