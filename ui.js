if (location.hash==="#test") {
  const verify=(condition)=>{if(!condition) throw Error("Fallo de interfaz")};
  verify(main.innerText.includes("365.080.000") && main.querySelectorAll(".hot").length===2);
  function choose(key,value){
    const input=form.elements.namedItem(key);
    input.value=value;
    input.dispatchEvent(new Event("change",{bubbles:true}));
  }
  choose("category","Informática");
  choose("region","Biobío");
  verify(main.innerText.includes("59.690.000") && main.querySelectorAll("strong")[1].textContent==="47");
  choose("buyer","Centro Faro");
  verify(main.innerText.includes("Sin compras"));
  form.querySelector("button").click();
  setTimeout(()=>{
    verify(main.innerText.includes("365.080.000"));
    document.title="PASS";
  },0);
}
