import http from 'k6/http';

const baseUrl = __ENV.BASE_URL || 'http://localhost:3000';

function bustarProdutos(limit) {
    return http.get(`${baseUrl}/products?limit=${limit}`);

}

export default bustarProdutos;

