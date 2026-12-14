const request = require("supertest");
const app = require("../app");

describe("BMI Calculator Application", () => {

    test("GET / should display the BMI calculator", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("BMI-Calculator");
    });

    test("GET /chart should display the BMI chart", async () => {
        const response = await request(app).get("/chart");

        expect(response.statusCode).toBe(200);
    });

    test("POST / should calculate BMI correctly", async () => {
        const response = await request(app)
            .post("/")
            .type("form")
            .send({ weight: 70, height: 1.75 });

        expect(response.statusCode).toBe(200);
        expect(response.text).toContain("22.86");
    });

    test("POST / should reject invalid weight", async () => {
        const response = await request(app)
            .post("/")
            .type("form")
            .send({ weight: 0, height: 1.75 });

        expect(response.statusCode).toBe(400);
    });

    test("POST / should reject invalid height", async () => {
        const response = await request(app)
            .post("/")
            .type("form")
            .send({ weight: 70, height: 0 });

        expect(response.statusCode).toBe(400);
    });

});
