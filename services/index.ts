import https from "https";
import axios from "axios";

const config = {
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

export async function getProducts() {
  return axios
    .request(config)
    .then((response: any) => {
      return response.data;
    })
    .catch((error: any) => {
      console.log(error);
      return [];
    });
}
