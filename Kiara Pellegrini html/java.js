document.getElementById("Contacto") .addEventListener("click" , function () {
    const section = document.getElementById("info");

    section.innerHTML = `
     <section id="info">
    <h1>Modelos de comunicación digital</h1>
    <p>
       Los modelos de comunicación digital son esquemas teóricos que explican cómo se transmite la información a través de medios digitales, como redes sociales, correos electrónicos, aplicaciones móviles, sitios web, etc. Estos modelos ayudan a entender:
    </p>
    <ul>
        <li>Quién comunica (emisor)

        <li>A quién se comunica (receptor)</li>

        <li> Cómo se transmite el mensaje (canal)</li>

        <li>Qué factores influyen (ruido, contexto, retroalimentación)</li>
    </ul>
    <br>
    <p>Existen tres tipos de modelos: Lineal, Interactivo y Transacional.</p>
    <ol>
        <br>
    <li>  <a href="file:///C:/Users/kiara/OneDrive/Desktop/Kiara%20Pellegrini%20html/mocodi.html"> <h2>Modelo Lineal:</h2> </a> </li>

<p>La comunicación es unidireccional. Un emisor envía un mensaje a un receptor sin esperar respuesta inmediata.</p>

<h4> Elementos clave:</h4>
<ul>
<li> Emisor → codifica el mensaje.</li>

<li> Mensaje → contenido transmitido.</li>

<li> Canal → medio digital (email, streaming, redes sociales).</li>

<li> Receptor → recibe el mensaje.</li>
</ul>
<br>
    <li> <a href="file:///C:/Users/kiara/OneDrive/Desktop/Kiara%20Pellegrini%20html/mocoin.html"> <h2>Modelo Interactivo:</h2> </a> </li>

<p>La comunicación es bidireccional pero secuencial. El receptor puede responder al mensaje, pero no al mismo tiempo.</p>
<h4>Elementos clave:</h4>
<ul>
    
    <li>Feedback (retroalimentación) ocurre después del mensaje inicial.</li> 

    <li> Tiempo de respuesta puede variar.</li> 
</ul>
<br>
    <li> <a href="file:///C:/Users/kiara/OneDrive/Desktop/Kiara%20Pellegrini%20html/mocotr.html">  <h2>Modelo Transaccional:</h2> </a> </li>
<p>Es el modelo más completo y dinámico. La comunicación ocurre en ambas direcciones al mismo tiempo. Emisor y receptor se comunican simultáneamente y se influyen mutuamente. 
</p>
<h4>Elementos clave:</h4>
<ul>
    <li>Emisor/Receptor simultáneos: ambos participan activamente al mismo tiempo.</li>

    <li> Mensaje compartido y co-construido.</li>

    <li>Canal: plataformas sincrónicas (videollamadas, chats en vivo).</li>

    <li> Retroalimentación inmediata.</li>

    <li> Ruido y contexto presentes, pero gestionados en tiempo real.</li>

    <li> Entorno compartido: ambos están inmersos en el mismo canal y contexto comunicativo.</li>
</ul>
</ol>
    <img src="data:image/png;base64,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" alt="img 2">
</section>
    `

});