import { sleep, check } from 'k6';
import realizarLogin from '../../helpers/requests/login.js';
import cadastrarProduto from '../../helpers/requests/postProducts.js';
import { SharedArray } from 'k6/data';
import exec from 'k6/execution';
import { Trend, Counter, Rate, Gauge } from 'k6/metrics';


const postProductsDuration = new Trend('post_products_duration');
const postProductsReqs = new Counter('post_products_reqs');
const postProductsFailed = new Rate('post_products_failed');
const postLastProductBodyLength = new Gauge('post_last_product_body_length');

const produtos = new SharedArray('produtos', () => JSON.parse(open('../../fixtures/massaDados.json')));

export const options = {
  scenarios: {
    modelo_aberto: {
      executor: 'ramping-arrival-rate',
      startRate: 10,     
      timeUnit: '1s',
      preAllocatedVUs: 50,
      maxVUs: 200,      

      stages: [
        { target: 50, duration: '1m' },  
        { target: 150, duration: '3m' },      
         { target: 200, duration: '4m' },      
        { target: 0, duration: '30s' },   
      ],
    },
  },
  thresholds: {   
     http_req_duration: ['avg < 400'],    
     http_req_failed: ['rate < 0.01'],
  },
};


export function setup() {
  let resLogin = realizarLogin("admin@ecommerce.local", "123456");
  return resLogin.json('token')
}

export default function (data) {

  const produto = produtos[Math.floor(Math.random() * produtos.length)];

  const produtoNameSufixo = produtos[Math.floor(Math.random() * produtos.length)].name;
  const produtoName = `${produtoNameSufixo}_${exec.vu.idInTest}_${exec.scenario.iterationInTest}_${Date.now()}`;


  let resProducts = cadastrarProduto(produtoName, produto.description, produto.categoryId, produto.price, produto.stock, data);

  check(resProducts, {
    "status is 201": (res) => res.status === 201,
    "O tempo de duração deve ser <= 400ms": (r) => r.timings.duration <= 400
  });

  sleep(1);

  postProductsDuration.add(resProducts.timings.duration);
  postProductsReqs.add(1);
  postProductsFailed.add(resProducts.status < 201 || resProducts.status > 400);
  postLastProductBodyLength.add(resProducts.body.length);

}
