# 商品比价接口约定

这个文件描述正式接入真实平台数据时，前端期望后端提供的统一接口。

## 搜索商品

`POST /api/search-products`

请求：

```json
{
  "query": "户外铝合金折叠椅",
  "category": "户外用品",
  "platforms": ["1688", "Amazon", "淘宝", "京东"],
  "imageUrl": null
}
```

响应：

```json
{
  "query": "户外铝合金折叠椅",
  "summary": {
    "total": 1284,
    "priceMin": 39,
    "priceMax": 289,
    "medianPrice": 126,
    "recommendedPriceRange": "¥68—98",
    "marginEstimate": "42—58%"
  },
  "recommendation": {
    "productId": "p_001",
    "title": "牧森户外 · 月亮椅 Pro",
    "score": 92,
    "reasons": ["价格低于均价 23%", "商家经营 8 年", "回购率 38%"]
  },
  "products": [
    {
      "id": "p_001",
      "platform": "1688",
      "seller": "牧森户外用品厂",
      "title": "铝合金轻量月亮椅 Pro 户外露营折叠椅",
      "price": 68,
      "currency": "CNY",
      "moq": "2件起批",
      "rating": 4.9,
      "sales": "2.6万+",
      "score": 92,
      "delivery": "48小时",
      "sourceUrl": "https://example.com/product"
    }
  ]
}
```

## 实现注意

- 后端负责平台授权、反作弊合规、接口限流和错误重试。
- 统一不同平台的币种、规格、运费、起订量和评价口径。
- 前端只展示聚合结果，不直接保存平台账号密钥。
