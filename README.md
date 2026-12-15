# bibliotecadecuentos


# Stack tecnológico

```mermaid
flowchart BT

    subgraph Persistencia["Capa de persistencia"]
        DB[("SQLite - datos.db")]
    end

    subgraph Backend["Capa de backend - Servidor"]
        PHP["PHP - controlador.php"]
    end

    subgraph Comunicacion["Capa de comunicación"]
        JSON(["JSON"])
    end

    subgraph Frontend["Capa de frontend - Navegador"]
        JS["JavaScript - codigo.js"]
        HTML["HTML - index.html"]
        CSS["CSS - estilo.css"]
    end

    PHP -->|Consultas SQL| DB
    DB -->|Resultados| PHP

    JS -->|Petición HTTP - fetch| PHP
    PHP -->|Respuesta HTTP| JSON
    JSON -->|Datos| JS

    JS -->|Manipulación del DOM| HTML
    CSS -->|Presentación visual| HTML

    style DB fill:#e0e7ff,stroke:#6366f1,color:#312e81
    style PHP fill:#ede9fe,stroke:#8b5cf6,color:#4c1d95
    style JSON fill:#f1f5f9,stroke:#64748b,color:#334155
    style JS fill:#fef9c3,stroke:#eab308,color:#854d0e
    style HTML fill:#ffedd5,stroke:#f97316,color:#9a3412
    style CSS fill:#dbeafe,stroke:#3b82f6,color:#1e40afflowchart BT

    subgraph Persistencia["Capa de persistencia"]
        DB[("SQLite - datos.db")]
    end

    subgraph Backend["Capa de backend - Servidor"]
        PHP["PHP - controlador.php"]
    end

    subgraph Comunicacion["Capa de comunicación"]
        JSON(["JSON"])
    end

    subgraph Frontend["Capa de frontend - Navegador"]
        JS["JavaScript - codigo.js"]
        HTML["HTML - index.html"]
        CSS["CSS - estilo.css"]
    end

    PHP -->|Consultas SQL| DB
    DB -->|Resultados| PHP

    JS -->|Petición HTTP - fetch| PHP
    PHP -->|Respuesta HTTP| JSON
    JSON -->|Datos| JS

    JS -->|Manipulación del DOM| HTML
    CSS -->|Presentación visual| HTML

    style DB fill:#e0e7ff,stroke:#6366f1,color:#312e81
    style PHP fill:#ede9fe,stroke:#8b5cf6,color:#4c1d95
    style JSON fill:#f1f5f9,stroke:#64748b,color:#334155
    style JS fill:#fef9c3,stroke:#eab308,color:#854d0e
    style HTML fill:#ffedd5,stroke:#f97316,color:#9a3412
    style CSS fill:#dbeafe,stroke:#3b82f6,color:#1e40afflowchart TD

    N1@{ shape: cyl, label: "SQlite" }
	style N1 color:#334155,fill:#ffffff,stroke:#64748b


	N1 --> N2
	%% @anchor N1 N2 top bottom

    N3@{ shape: rounded, label: "JSON" }
	style N3 color:#334155,fill:#ffffff,stroke:#64748b

N2 --> N3
	%% @anchor N2 N3 top bottom

    N2@{ shape: rect, label: "PHP - Controlador.php" }
	style N2 color:#334155,fill:#ffffff,stroke:#64748b

    N4@{ shape: rect, label: "HTML - index.html" }
	style N4 color:#334155,fill:#ffffff,stroke:#64748b

    N5@{ shape: rect, label: "Javascript - codigo.js" }
	style N5 color:#334155,fill:#ffffff,stroke:#64748b

	N3 --> N5
	%% @anchor N3 N5 top bottom

	N5 --> N4
	%% @anchor N5 N4 top bottom

    N6@{ shape: rect, label: "CSS - estilo.css" }
	style N6 color:#334155,fill:#ffffff,stroke:#64748b

	N4 --> N6
	%% @anchor N4 N6 top bottom

	%% @position N6 606 233flowchart TD

    N1@{ shape: cyl, label: "SQlite" }
	style N1 color:#334155,fill:#ffffff,stroke:#64748b


	N1 --> N2
	%% @anchor N1 N2 top bottom

    N3@{ shape: rounded, label: "JSON" }
	style N3 color:#334155,fill:#ffffff,stroke:#64748b

N2 --> N3
	%% @anchor N2 N3 top bottom

    N2@{ shape: rect, label: "PHP - Controlador.php" }
	style N2 color:#334155,fill:#ffffff,stroke:#64748b

    N4@{ shape: rect, label: "HTML - index.html" }
	style N4 color:#334155,fill:#ffffff,stroke:#64748b

    N5@{ shape: rect, label: "Javascript - codigo.js" }
	style N5 color:#334155,fill:#ffffff,stroke:#64748b

	N3 --> N5
	%% @anchor N3 N5 top bottom

	N5 --> N4
	%% @anchor N5 N4 top bottom

    N6@{ shape: rect, label: "CSS - estilo.css" }
	style N6 color:#334155,fill:#ffffff,stroke:#64748b

	N4 --> N6
	%% @anchor N4 N6 top bottom

	%% @position N6 785 232flowchart BT

    subgraph Persistencia["Capa de persistencia"]
        DB[("SQLite - datos.db")]
    end

    subgraph Backend["Capa de backend - Servidor"]
        PHP["PHP - controlador.php"]
    end

    subgraph Comunicacion["Capa de comunicación"]
        JSON(["JSON"])
    end

    subgraph Frontend["Capa de frontend - Navegador"]
        JS["JavaScript - codigo.js"]
        HTML["HTML - index.html"]
        CSS["CSS - estilo.css"]
    end

    PHP -->|Consultas SQL| DB
    DB -->|Resultados| PHP

    JS -->|Petición HTTP - fetch| PHP
    PHP -->|Respuesta HTTP| JSON
    JSON -->|Datos| JS

    JS -->|Manipulación del DOM| HTML
    CSS -->|Presentación visual| HTML

    style DB fill:#e0e7ff,stroke:#6366f1,color:#312e81
    style PHP fill:#ede9fe,stroke:#8b5cf6,color:#4c1d95
    style JSON fill:#f1f5f9,stroke:#64748b,color:#334155
    style JS fill:#fef9c3,stroke:#eab308,color:#854d0e
    style HTML fill:#ffedd5,stroke:#f97316,color:#9a3412
    style CSS fill:#dbeafe,stroke:#3b82f6,color:#1e40afflowchart TD

    N1@{ shape: cyl, label: "SQlite" }
	style N1 color:#334155,fill:#ffffff,stroke:#64748b


	N1 --> N2
	%% @anchor N1 N2 top bottom

    N3@{ shape: rounded, label: "JSON" }
	style N3 color:#334155,fill:#ffffff,stroke:#64748b

N2 --> N3
	%% @anchor N2 N3 top bottom

    N2@{ shape: rect, label: "PHP - Controlador.php" }
	style N2 color:#334155,fill:#ffffff,stroke:#64748b

    N4@{ shape: rect, label: "HTML - index.html" }
	style N4 color:#334155,fill:#ffffff,stroke:#64748b

    N5@{ shape: rect, label: "Javascript - codigo.js" }
	style N5 color:#334155,fill:#ffffff,stroke:#64748b

	N3 --> N5
	%% @anchor N3 N5 top bottom

	N5 --> N4
	%% @anchor N5 N4 top bottom

    N6@{ shape: rect, label: "CSS - estilo.css" }
	style N6 color:#334155,fill:#ffffff,stroke:#64748b

	N4 --> N6
	%% @anchor N4 N6 top bottom

	%% @position N6 606 233flowchart TD

    N1@{ shape: cyl, label: "SQlite" }
	style N1 color:#334155,fill:#ffffff,stroke:#64748b


	N1 --> N2
	%% @anchor N1 N2 top bottom

    N3@{ shape: rounded, label: "JSON" }
	style N3 color:#334155,fill:#ffffff,stroke:#64748b

N2 --> N3
	%% @anchor N2 N3 top bottom

    N2@{ shape: rect, label: "PHP - Controlador.php" }
	style N2 color:#334155,fill:#ffffff,stroke:#64748b

    N4@{ shape: rect, label: "HTML - index.html" }
	style N4 color:#334155,fill:#ffffff,stroke:#64748b

    N5@{ shape: rect, label: "Javascript - codigo.js" }
	style N5 color:#334155,fill:#ffffff,stroke:#64748b

	N3 --> N5
	%% @anchor N3 N5 top bottom

	N5 --> N4
	%% @anchor N5 N4 top bottom

    N6@{ shape: rect, label: "CSS - estilo.css" }
	style N6 color:#334155,fill:#ffffff,stroke:#64748b

	N4 --> N6
	%% @anchor N4 N6 top bottom

	%% @position DB 120 90
	%% @position PHP 320 90
	%% @position JSON 520 90
	%% @position JS 120 220
	%% @position HTML 320 220
	%% @position CSS 520 220
	%% @position N1 305 789
	%% @position N2 305 712
	%% @position N3 306 635
	%% @position N4 306 443
	%% @position N5 306 541
	%% @position N6 309 346
```


# Modelo de datos común para todos

```mermaid
flowchart TD

    N2@{ shape: rect, label: "paginas" }
    style N2 color:#334155,fill:#ffffff,stroke:#64748b
    %% @entity N2 {"kind":"class","members":[{"name":"id","id":"m1643971891"},{"name":"cuento_id","id":"m1075368470"},{"name":"numero_pagina","id":"m1780630231"},{"name":"imagen","id":"m671618256"}]}

    N3@{ shape: rect, label: "usuarios" }
    style N3 color:#334155,fill:#ffffff,stroke:#64748b
    %% @entity N3 {"kind":"class","members":[{"name":"id","id":"m1028869617"},{"name":"usuario","id":"m1091964792"},{"name":"contrasena","id":"m3061005949"},{"name":"personas","id":"m142247331"}]}

    N1@{ shape: rect, label: "cuentos" }
    style N1 color:#334155,fill:#ffffff,stroke:#64748b
    %% @entity N1 {"kind":"class","members":[{"name":"id","id":"m3816928363"},{"name":"usuario_id","id":"m3936101742"},{"name":"titulo","id":"m2300268699"},{"name":"autores","id":"m2791488858"},{"name":"numerodepaginas","id":"m3334725002"},{"name":"descripcion","id":"m2065767207"},{"name":"genero","id":"m3665165628"},{"name":"sonido","id":"m3158649333"},{"name":"animacion","id":"m937585187"},{"name":"imagenportada","id":"m1730491918"}]}

    N3 -->|"1:N · id → usuario_id"| N1
    %% @anchor N3 N1 right left

    N1 -->|"1:N · id → cuento_id"| N2
    %% @anchor N1 N2 right left

    %% @position N2 752 302
    %% @position N3 227 301
    %% @position N1 478 314flowchart TD


    N2@{ shape: rect, label: "paginas" }
	style N2 color:#334155,fill:#ffffff,stroke:#64748b
	%% @entity N2 {"kind":"class","members":[{"name":"id","id":"m1643971891"},{"name":"cuento_id","id":"m1075368470"},{"name":"numero_pagina","id":"m1780630231"},{"name":"imagen","id":"m671618256"}]}

    N3@{ shape: rect, label: "usuarios" }
	style N3 color:#334155,fill:#ffffff,stroke:#64748b
	%% @entity N3 {"kind":"class","members":[{"name":"id","id":"m1028869617"},{"name":"usuario","id":"m1091964792"},{"name":"contrasena","id":"m3061005949"},{"name":"personas","id":"m142247331"}]}

    N1@{ shape: rect, label: "cuentos" }
	style N1 color:#334155,fill:#ffffff,stroke:#64748b
	%% @entity N1 {"kind":"class","members":[{"name":"id","id":"m3816928363"},{"name":"usuario_id","id":"m3936101742"},{"name":"titulo","id":"m2300268699"},{"name":"autores","id":"m2791488858"},{"name":"numerodepaginas","id":"m3334725002"},{"name":"descripcion","id":"m2065767207"},{"name":"genero","id":"m3665165628"},{"name":"sonido","id":"m3158649333"},{"name":"animacion","id":"m937585187"},{"name":"imagenportada","id":"m1730491918"}]}

	%% @position N2 752 302
	%% @position N3 227 301
	%% @position N1 478 314
```

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="113 149.30001831054688 753.0000610351562 329.3999938964844" width="754" height="330"><defs><marker id="flecha" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto-start-reverse"><path d="M0 0 L9 4 L0 8Z" fill="#64748b"/></marker><marker id="provisional" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto"><path d="M0 0 L9 4 L0 8Z" fill="#2563eb"/></marker><marker id="circulo" markerWidth="10" markerHeight="10" refX="5" refY="5"><circle cx="5" cy="5" r="3" fill="white" stroke="#64748b"/></marker><marker id="cruz" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M2 2L8 8M8 2L2 8" stroke="#64748b"/></marker></defs><path d="M317,301 C352,301 353,314 388,314" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#flecha)" class="arista-visible"/><path d="M568,314 C610.6432878657357,314 619.3567121342643,302 662,302" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#flecha)" class="arista-visible"/><g data-node="N2"><rect x="662.0000610351562" y="233.30001831054688" width="180" height="137.40000915527344" rx="7" fill="rgb(255, 255, 255)" stroke="rgb(100, 116, 139)" stroke-width="1.6"/><rect x="663.6000366210938" y="234.9000244140625" width="176.8000030517578" height="34" rx="0" fill="rgba(116, 53, 181, 0.08)" stroke="rgb(51, 65, 85)" stroke-width="0"/><text x="675.6000366210938" y="251.49999084472657" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="700" fill="rgb(51, 65, 85)" xml:space="preserve">paginas</text><text x="675.6000366210938" y="280.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">id</text><text x="675.6000366210938" y="304.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">cuento_id</text><text x="675.6000366210938" y="328.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">numero_pagina</text><text x="675.6000366210938" y="352.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">imagen</text></g><g data-node="N3"><rect x="137" y="232.30001831054688" width="180" height="137.40000915527344" rx="7" fill="rgb(255, 255, 255)" stroke="rgb(100, 116, 139)" stroke-width="1.6"/><rect x="138.5999755859375" y="233.9000244140625" width="176.8000030517578" height="34" rx="0" fill="rgba(116, 53, 181, 0.08)" stroke="rgb(51, 65, 85)" stroke-width="0"/><text x="150.5999755859375" y="250.49999084472657" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="700" fill="rgb(51, 65, 85)" xml:space="preserve">usuarios</text><text x="150.5999755859375" y="279.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">id</text><text x="150.5999755859375" y="303.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">usuario</text><text x="150.5999755859375" y="327.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">contrasena</text><text x="150.5999755859375" y="351.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">personas</text></g><g data-node="N1"><rect x="388" y="173.30001831054688" width="180" height="281.3999938964844" rx="7" fill="rgb(255, 255, 255)" stroke="rgb(100, 116, 139)" stroke-width="1.6"/><rect x="389.5999755859375" y="174.9000244140625" width="176.8000030517578" height="34" rx="0" fill="rgba(116, 53, 181, 0.08)" stroke="rgb(51, 65, 85)" stroke-width="0"/><text x="401.5999755859375" y="191.49999084472657" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="700" fill="rgb(51, 65, 85)" xml:space="preserve">cuentos</text><text x="401.5999755859375" y="220.49999084472657" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">id</text><text x="401.5999755859375" y="244.49999084472657" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">usuario_id</text><text x="401.5999755859375" y="268.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">titulo</text><text x="401.5999755859375" y="292.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">autores</text><text x="401.5999755859375" y="316.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">numerodepaginas</text><text x="401.5999755859375" y="340.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">descripcion</text><text x="401.5999755859375" y="364.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">genero</text><text x="401.5999755859375" y="388.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">sonido</text><text x="401.5999755859375" y="412.49999084472654" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">animacion</text><text x="401.5999755859375" y="436.5000061035156" dominant-baseline="central" font-family="Ubuntu, Arial, sans-serif" font-size="14px" font-weight="400" fill="rgb(51, 65, 85)" xml:space="preserve">imagenportada</text></g></svg>
```
