import axios from "axios";
import https from "https";

let config = {
  method: "get",
  maxBodyLength: Infinity,
  url: "https://sekai.local/wp-json/wc/v3/products",
  headers: {
    Authorization:
      "Basic Y2tfNDNjMDkyZjhhMGYzMTVkZGMxYmNhZGY2Y2Y1YjI5MzZhZjMzY2IwYzpjc18zNDVlYzBhZTA5ODg5NmUwM2JhN2UxYWUxYjViM2FkZDYwOTNiYmVh",
  },
  httpsAgent: new https.Agent({
    rejectUnauthorized: false,
  }),
};

const getCategories = async () => {
  return axios
    .request({
      ...config,
      url: `https://sekai.local/wp-json/wc/v3/products/categories`,
    })
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      console.log(error);
      return [];
    });
};

async function getProductBySlug(productSlug: string) {
  return axios
    .request({
      ...config,
      url: `https://sekai.local/wp-json/wc/v3/products?slug=${productSlug}`,
    })
    .then((response: any) => {
      return response.data[0];
    })
    .catch((error: any) => {
      console.log(error);
      return [];
    });
}

export { getCategories, getProductBySlug };
