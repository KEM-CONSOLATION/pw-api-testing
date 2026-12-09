import { test, expect } from "@playwright/test";

test("Get Test tags", async ({ request }) => {
  const tagsResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/tags",
  );
  const tagsResponseJson = await tagsResponse.json();

  expect(tagsResponse.status()).toEqual(200);
  expect(tagsResponseJson.tags[0]).toEqual("Test");
  expect(tagsResponseJson.tags.length).toBeLessThanOrEqual(10);
});

test("Get all articles", async ({ request }) => {
  const articlesResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=",
  );
  const articlesResponseJson = await articlesResponse.json();

  expect(articlesResponse.status()).toEqual(200);
  expect(articlesResponseJson.articles.length).toBeLessThanOrEqual(10);
  expect(articlesResponseJson.articles.length).toEqual(10);
});

test("Create a new article", async ({ request }) => {
  const tokenResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: {
          email: "TechieConso@gmail.com",
          password: "TechieConso123",
        },
      },
    },
  );

  const tokenResponseJson = await tokenResponse.json();
  const authToken = tokenResponseJson.user.token;

  const newArticleResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/articles",
    {
      data: {
        article: {
          title: "Test Article",
          description: "Test Description",
          body: "Test Body",
          tagList: ["Test"],
        },
      },
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  const newArticleResponseJson = await newArticleResponse.json();
  console.log(newArticleResponseJson);
  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJson.article.title).toEqual("Test Article");

  const articlesResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=",
    {
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  const articlesResponseJson = await articlesResponse.json();

  expect(articlesResponse.status()).toEqual(200);
  expect(articlesResponseJson.articles[0].title).toEqual("Test Article");
  const slugID = articlesResponseJson.articles[0].slug;

  const deleteArticleResponse = await request.delete(
    `https://conduit-api.bondaracademy.com/api/articles/${slugID}`,
    {
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  expect(deleteArticleResponse.status()).toEqual(204);
  expect(deleteArticleResponse.statusText()).toEqual("No Content");
});

test("Create, Update and Delete an article", async ({ request }) => {
  const tokenResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: {
        user: {
          email: "TechieConso@gmail.com",
          password: "TechieConso123",
        },
      },
    },
  );

  const tokenResponseJson = await tokenResponse.json();
  const authToken = tokenResponseJson.user.token;

  const newArticleResponse = await request.post(
    "https://conduit-api.bondaracademy.com/api/articles",
    {
      data: {
        article: {
          title: "Test New Article ",
          description: "Test Description",
          body: "Test Body",
          tagList: ["Test"],
        },
      },
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  const newArticleResponseJson = await newArticleResponse.json();
  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJson.article.title).toEqual("Test New Article ");
  const slugID = newArticleResponseJson.article.slug;

  const updateArticleResponse = await request.put(
    `https://conduit-api.bondaracademy.com/api/articles/${slugID}`,
    {
      data: {
        article: {
          title: "Test Updated Article ",
          description: "Test Updated Description",
          body: "Test Updated Body",
          tagList: ["Test"],
        },
      },
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  const updateArticleResponseJson = await updateArticleResponse.json();
  expect(updateArticleResponse.status()).toEqual(200);
  expect(updateArticleResponseJson.article.title).toEqual("Test Updated Article ");
  const newSlugID = updateArticleResponseJson.article.slug;


  const articlesResponse = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=",
    {
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  const articlesResponseJson = await articlesResponse.json();

  expect(articlesResponse.status()).toEqual(200);
  expect(articlesResponseJson.articles[0].title).toEqual("Test Updated Article ");

  const deleteArticleResponse = await request.delete(
    `https://conduit-api.bondaracademy.com/api/articles/${newSlugID}`,
    {
      headers: {
        Authorization: `Token ${authToken}`,
      },
    },
  );
  expect(deleteArticleResponse.status()).toEqual(204);
  expect(deleteArticleResponse.statusText()).toEqual("No Content");
});
