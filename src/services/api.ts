import axios from "axios";

const username = "coalition";
const password = "skills-test";

export const api = axios.create({
  baseURL: "https://fedskillstest.coalitiontechnologies.workers.dev",
  auth: {
    username,
    password,
  },
});