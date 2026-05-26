const express = require("express"),
  path = require("path");

const app = express();

//vi kan skippa cors-problematiken eftersom backendet och frontendet "lever" på samma origin/"länk"

app.get("/api", (_request, response) => {
  response.send({ hello: "World!" });
});

//Det här kommer tillgängliggöra vårt frontend via GET och /-adressen
//  och därmed härma Render Static Site-funktionaliteten
app.use(express.static(path.join(path.resolve(), "dist")));

app.listen(3003, () => {
  console.log("Redo på http://localhost:3003/");
});
