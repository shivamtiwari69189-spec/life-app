async function get_quote()
{
  const response= await fetch("https://dummyjson.com/quotes/random");
  const vals= await response.json();
  console.log(vals);
  document.getElementById("abc").innerText= 
  "QUOTE: " + vals.quote + " - " + vals.author;
}