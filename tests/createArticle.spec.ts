import { test, expect } from '@playwright/test';
import { randomHash } from '../utils/getRandomHash'
import {getUserToken} from '../utils/getUserTokenAPI'

test('Check create new article via API', async ({request})=>{
    const baseURL='https://conduit-api.bondaracademy.com/api'
    const userToken=await getUserToken(request)
        //console.log(userToken)
        // Create a reusable constant with request headers
        const headers={ 'Authorization': `Token ${userToken}`,
                       'Content-Type': 'application/json'}

        //Create a request with user token to create a new article
        const articleRequestBody= {"article": {"title": `Test article for Demo ${randomHash}`,"description": "Test created article with api","body": "Demo test body","tagList": ["Demo"]}}
        const responseNewArticle= await request.post(baseURL+'/articles/', {
        data: articleRequestBody,
        headers:headers
        })
        console.log('Create request body:', articleRequestBody)
        const responseNewArticleJson= await responseNewArticle.json()
        console.log('Create response Body:', responseNewArticleJson)
        await expect(responseNewArticle.status()).toEqual(201)
        await expect(responseNewArticleJson.article.title).toEqual(`Test article for Demo ${randomHash}`)

        //Check that new article is created via get request
          const getNewArticleResponse= await request.get(baseURL+'/articles?',{
                 headers:headers
            })

         const getNewArticleResponseBodyJson=await getNewArticleResponse.json()
            console.log('Get request URL:', baseURL + '/api/articles?')
            console.log('Get response body:', getNewArticleResponseBodyJson)
            await expect(getNewArticleResponse.status()).toEqual(200)
            await expect(getNewArticleResponseBodyJson.articles[0].title).toEqual(`Test article for Demo ${randomHash}`)
       

    })

