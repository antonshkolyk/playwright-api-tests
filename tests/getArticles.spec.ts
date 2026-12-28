import { test, expect } from '@playwright/test';
const baseURL='https://conduit-api.bondaracademy.com/api'

test('Check all list of articles via API', async ({request})=>{
     const requestParams = new URLSearchParams({
            limit: '10',
            offset:'0'
         
        })
    const allArticlesResponse= await request.get(baseURL +'/articles?'+ requestParams)
    const allArticlesResponseBodyJson=await allArticlesResponse.json()
    console.log('Request URL:' + baseURL + '/articles?' + requestParams)
    console.log(allArticlesResponseBodyJson)
    await expect(allArticlesResponse.status()).toEqual(200)
    await expect(allArticlesResponseBodyJson.articlesCount).toEqual(10)




})
