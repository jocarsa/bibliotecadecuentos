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
