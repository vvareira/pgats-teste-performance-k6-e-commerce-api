# PGATS-2026 | Pós-graduação em Testes de Software

Projeto referente ao trabalho de conclusão da disciplina de **Automação de Testes de Performance** utilizando **Grafana k6**.

**API utilizada:** [ecommerce_performance_lab_api](https://github.com/tiagotaq/ecommerce_performance_lab_api)

---

## Smoke Test
Teste com carga mínima executado em um curto período de tempo antes dos testes mais pesados, com o objetivo de garantir que o sistema e o script não apresentam falhas básicas de funcionamento ou desempenho.

### `listar-produtos-test.js`
**Conceitos aplicados:**
* Aplicação de carga com **modelo fechado** (carga baseada na quantidade de usuários virtuais)
* *Think Time* (`sleep`)
* *Checks*
* Modularização de testes
* Variáveis de ambiente

---

## Average Load Test
Teste com carga média e período de aceleração mais longo, com o objetivo de verificar a estabilidade e a confiabilidade do sistema em condições normais de uso.

### `cadastrar-produtos-test.js`
**Conceitos aplicados:**
* Aplicação de carga com **modelo aberto** (carga baseada em *throughput*)
* *Ramp-up* e *Ramp-down* (`stages`)
* *Think Time* (`sleep`)
* *Checks*
* *Thresholds*
* Geração dinâmica de dados para cadastros com informações únicas
* Reaproveitamento de dados de outra requisição
* Variáveis de ambiente
* Leitura e utilização de massa de dados externa com `SharedArray` (*Data-Driven Testing*)
* Uso da função `setup`
* Criação de métricas customizadas
* Modularização de testes
