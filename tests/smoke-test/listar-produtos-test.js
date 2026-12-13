import { sleep, check } from 'k6';
import bustarProdutos from '../../helpers/requests/getProducts.js';

export const options = {
  vus: 3,
  duration: '1m'
};

export default function () {
   let res = bustarProdutos(50);
  check(res, {
    "status is 200": (res) => res.status === 200,
    "O tempo de duração deve ser < 220ms": (r) => r.timings.duration < 220
  });
  sleep(1);
}
