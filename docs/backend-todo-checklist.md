# Todo App Backend Checklist

Build the backend yourself in this order. Registration creates the account, login gives the user a token, and the guard verifies that token before a protected task request reaches the controller.

**First milestone:** Register → log in → create a task → confirm its `userId` in DBeaver.

## 1. Check the database setup

- [ ] Review the existing `User` and `Task` models in `be/prisma/schema.prisma` and the SQL in `be/prisma/migrations`.
- [ ] Check that your local PostgreSQL database has the current migrations applied. Generate Prisma Client from the current schema.
- [ ] In DBeaver, confirm that `Task.userId` is required and references `User.id`. Explain what happens if a task references a user who does not exist.

## 2. Register users

- [ ] Create an auth module, controller, and service. Add `POST /auth/register`.
- [ ] Validate the registration body with a DTO. Use the fields required by your `User` model.
- [ ] Hash the password with Argon2id before saving. Return only the public fields you need in the response.
- [ ] Test registration in Postman. Expect `201` for valid input, `400` for invalid input, and `409` for a duplicate email or username.

## 3. Log in and protect routes

- [ ] Add `POST /auth/login`. Look up the user by email, verify the password, and issue an access token with an expiration.
- [ ] Return the same `401` response for an unknown email and an incorrect password.
- [ ] Add an auth guard that verifies the bearer token and makes the authenticated user's ID available to the controller. Registration and login are public routes.
- [ ] Add a protected `GET /auth/me` endpoint. In Postman, check that a valid token works and that missing, expired, or invalid tokens get `401`.

## 4. Create tasks for the signed-in user

- [ ] Create a tasks module, controller, and service. Add a protected `POST /tasks` endpoint.
- [ ] Validate the task fields with a DTO. Set `userId` from the authenticated request in the backend.
- [ ] Send a valid request in Postman and confirm the task and its owner in DBeaver. Repeat without a token and verify that the request returns `401` and inserts no row.
- [ ] Trace the request from guard to DTO validation, controller, service, Prisma, and PostgreSQL. Explain what each layer checked.

## 5. Finish task CRUD and ownership checks

- [ ] Add `GET /tasks`, `GET /tasks/:id`, `PATCH /tasks/:id`, and `DELETE /tasks/:id`.
- [ ] Scope each read, update, and delete to the authenticated user's ID. Return `404` when a task cannot be found within that user's tasks.
- [ ] Test two accounts. Verify that user B cannot list, read, edit, or delete user A's tasks, even with a valid token and the task ID.
- [ ] Add a completion filter and a consistent sort order to the list endpoint. Verify both in Postman.

## 6. Test and document the backend

- [ ] Turn the main Postman scenarios into automated end-to-end tests. Cover invalid input, incorrect credentials, a missing token, and cross-user access.
- [ ] Document the environment variables and the steps to set up PostgreSQL, apply migrations, generate Prisma Client, run the API, and run tests. Use placeholder values for credentials.
- [ ] Follow your instructions against a fresh development database and confirm the registration-to-task flow works.

Before coding an endpoint, write down its request body, expected status code, response, and database change. Use the API prefix and version configured in your NestJS app when testing the route paths above.
