let foto = document.createElement("img");
foto.src = 'homero.jpg';

function consulta(){
    let datosjson;
    fetch('resumen.json')
    .then(respuesta => respuesta.json())
    .then((salida)=>{datos.json = salida;

        document.getElementsById("titular")
        titular.textContent = salida.titular;

        document.getElementsById("no_miembro")
        no_miembro.textContent = salida.no_miembro;

        document.getElementsById("direccion")
        direccion.textContent = salida.direccion;

        document.getElementsById("telefono")
        telefono.textContent = salida.telefono;

        document.getElementsById("email")
        email.textContent = salida.email;

        document.getElementsById("saldo_usd")
        saldo_usd.textContent = salida.saldo[0].monto;

        document.getElementsById("saldo_eu")
        saldo_eu.textContent = salida.saldo[1].monto;

        document.getElementsById("miembro_desde")
        miembro_desde.textContent = salida.miembro_desde;
        
        let imagen = document.getElementById("foto");
        imagen.appendChild(foto);


    })

}//Video 61