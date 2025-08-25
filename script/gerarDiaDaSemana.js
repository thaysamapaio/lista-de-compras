function gerarDiaDaSemana (){
    //Manipulando data e hora
    const diaDeSemana = new Date().toLocaleDateString("pt-br", {
        weekday: "long"
    });

        const hora = new Date().toLocaleTimeString("pt-br", {
            hour: "numeric",
            minute: "numeric"

        });

        const data = new Date().toLocaleDateString("pt-br");
        const dataCompleta = `${diaDeSemana} (${data}) às ${hora}`;

        return dataCompleta;
}
export default gerarDiaDaSemana
