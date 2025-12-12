import getData from "./lib/services.js"

(async () => {
  const data = await getData(1);
  console.log(data);
})();