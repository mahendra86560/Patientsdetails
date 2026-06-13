
const API_URL =
  "https://fedskillstest.coalitiontechnologies.workers.dev";

const username = "coalition";
const password = "skills-test";

const auth = btoa(`${username}:${password}`);

export const getPatients = async () => {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch patients");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export const getJessicaTaylor = async () => {
  try {
    const patients = await getPatients();

    const jessica = patients.find(
      (patient) => patient.name === "Jessica Taylor"
    );

    return jessica;
  } catch (error) {
    console.error("Error fetching Jessica Taylor:", error);
    throw error;
  }
};