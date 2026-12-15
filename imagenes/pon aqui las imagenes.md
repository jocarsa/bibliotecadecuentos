# bibliotecadecuentos

# Introducción:

# Introduccion

Tenemos el grupo de EI

Están haciendo unos cuentos 
por parejas
Cada pareja deberá poder subir su cuento

Modelo de datos:
- Titulo del cuento
- Autores
- Sonidos
- Movimientos - consultar por si lo hacemos en CSS
- Páginas 1 a n
	- Tabla relacionada de páginas por libro FK a libro
  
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


## Jerarquía de directorios
```

📁 bibliotecadecuentos
├── 📄 README.md
├── 📁 admin
│   ├── 📁 controladores
│   │   ├── 📄 insertar.php
│   │   ├── 📄 listar.php
│   │   └── 📄 login.php
│   ├── 📄 escritorio.html
│   ├── 📁 estilo
│   │   └── 📄 estilo.css
│   ├── 📄 index.html
│   └── 📁 javascript
│       └── 📄 codigo.js
├── 📁 basededatos
│   └── 🗄️ cuentos.db [SQLite]
├── 📁 front
│   ├── 📁 controladores
│   │   ├── 📄 damepagina.php
│   │   └── 📄 listarcuentos.php
│   ├── 📁 estilo
│   │   └── 📄 estilo.css
│   ├── 📄 index.html
│   └── 📁 javascript
│       └── 📄 codigo.js
└── 🖼️ modelo-de-datos-cuentos (1).svg
```
    
# Responsabilidades

- Equipo base de datos
	- Diones
  - Christian
  - Valentina
  - Angela
- Equipo controladores
	- admin
  	- (Bilal)
  	- (Javier)
  - usuario
    - Eusebio
    - Fernando
- Equipo vistas (HTML y CSS)
	- admin
  	- Andrés
    - Heverton
  - usuario
		- Nofal
  	- Adam
  	- Wilamys
  	
  	
# Ejemplo de stack recomendado para el proyecto

Se recomienda una metodología de Full Stack para separar por capas y responsabilidades


