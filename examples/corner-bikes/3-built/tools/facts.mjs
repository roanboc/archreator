// What the software says, for the check: read from the code, never typed.
import { pages, permissions, roles, tables, tell } from "../booking/server.mjs";

const how = { text: "A text is sent", phone: "The front desk phones" };

console.log(JSON.stringify({
  roles, permissions, pages, tables,
  answers: {
    "texted-if-agreed": [["Yes", true], ["No", false]].map(([when, agreed]) => ({ when: [when], then: [how[tell({ name: "Ana", agreed }).by]] })),
  },
}));
