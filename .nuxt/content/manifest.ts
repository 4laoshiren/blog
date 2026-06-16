export const checksums = {
  "articles": "v3.5.0--lCdPs2YpmVcLEK-lK_X0lOzC_dxfFSlZ5PTHHuLVQyM"
}
export const checksumsStructure = {
  "articles": "XyZrN9CUfQEYQwOXSVdaFt9bk2L-P9NNLTvulbhycCU"
}

export const tables = {
  "articles": "_content_articles",
  "info": "_content_info"
}

export default {
  "articles": {
    "type": "page",
    "fields": {
      "id": "string",
      "title": "string",
      "body": "json",
      "description": "string",
      "extension": "string",
      "meta": "json",
      "navigation": "json",
      "path": "string",
      "published": "date",
      "seo": "json",
      "stem": "string"
    }
  },
  "info": {
    "type": "data",
    "fields": {}
  }
}