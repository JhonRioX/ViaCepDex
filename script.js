function buscarCep(){

    const cepDigitado = document.getElementById("cepInput").value;
  
    const url = `https://viacep.com.br/ws/${cepDigitado}/json/`;
  
    fetch(url)
      .then(res => res.json())
      .then(data => {
  
        document.getElementById("cep").innerText = data.cep;
        document.getElementById("logradouro").innerText = data.logradouro;
        document.getElementById("bairro").innerText = data.bairro;
        document.getElementById("cidade").innerText = data.localidade;
        document.getElementById("estado").innerText = data.uf;
  
      })
      .catch(erro => {
        console.log("Erro na requisição: " + erro);
      });
  
  }
  
  function limparInput(){
  
    document.getElementById("cepInput").value = "";
    document.getElementById("cep").innerText = "";
    document.getElementById("logradouro").innerText = "";
    document.getElementById("bairro").innerText = "";
    document.getElementById("cidade").innerText = "";
    document.getElementById("estado").innerText = "";
  
  }