// ==========================================
// YAZU SUSHI - CARDÁPIO
// ==========================================

const secoes = [
  {
    id: "entradas",
    titulo: "Entradas",
    foto: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Guioza", "8 unidades • Pastéis recheados com legumes e carne bovina"],
      ["Harumaki", "8 unidades • Rolinho primavera recheado com queijo"],
      ["Shimeji", "500g • Cogumelos pequenos"],
      ["Shimeji com Lula", "500g"],
      ["Shimeji com Camarão", "500g"],
      ["Lula à Dorê", ""],
      ["Bolinho de Bacalhau", "8 unidades"],
      ["Croquete de Salmão", "8 unidades"],
      ["Tartaki", "10 unidades"]
    ]
  },

  {
    id: "sushis",
    titulo: "Sushis",
    foto: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Sushi Simples", "16 unidades"],
      ["Sushi Salmão", "16 unidades"],
      ["Sushi Atum", "16 unidades"],
      ["Sushi Especial", "22 unidades"],
      ["Sushi Jhou", "8 unidades"],
      ["Sushi Jhou Especial", "12 unidades"]
    ]
  },

  {
    id: "sashimis",
    titulo: "Sashimis",
    foto: "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Sashimi Simples", "16 fatias"],
      ["Sashimi de Salmão", "16 fatias"],
      ["Sashimi de Atum", "16 fatias"],
      ["Sashimi de Polvo", "16 fatias"],
      ["Sashimi Especial", "25 fatias"],
      ["Sashimi de Peixe Branco", "16 fatias"],
      ["Sashimi de Tilápia", "16 fatias"]
    ]
  },

  {
    id: "combinados",
    titulo: "Combinados",
    foto: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Combinado 1 Pessoa", "18 unidades"],
      ["Combinado 2 Pessoas", "32 unidades"],
      ["Combinado 3 Pessoas", "42 unidades"],
      ["Combinado Super Especial", "52 unidades"],
      ["Combinado Yazu", "66 unidades"],
      ["Combinado Salmão 1 Pessoa", "18 unidades"],
      ["Combinado Salmão 2 Pessoas", "32 unidades"],
      ["Combinado Salmão 3 Pessoas", "42 unidades"]
    ]
  },

  {
    id: "makisushis",
    titulo: "Makisushis",
    foto: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Uramaki Califórnia", "8 unidades"],
      ["Uramaki Salmão", "8 unidades"],
      ["Uramaki Skin", "8 unidades"],
      ["Kanimaki", "16 unidades"],
      ["Kappamaki", "16 unidades"],
      ["Tekkamaki", "16 unidades"],
      ["Salmonmaki", "16 unidades"],
      ["Ebiten Uramaki", "8 unidades"],
      ["Hot Roll", "10 unidades"],
      ["Acelgamaki", "8 unidades"],
      ["Sushi Doce Yazu", "23 unidades"],
      ["Combo Vegetariano", "28 unidades"]
    ]
  },

  {
    id: "duplas",
    titulo: "Duplas de Sushi",
    foto: "https://images.unsplash.com/photo-1563612116625-3012372fccce?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["D. Salmão", ""],
      ["D. Peixe Branco", ""],
      ["D. Atum", ""],
      ["D. Camarão", ""],
      ["D. Polvo", ""],
      ["D. Sushi Skin", ""],
      ["D. Jhou", ""]
    ]
  },

  {
    id: "temakis",
    titulo: "Temakis",
    foto: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Salmão", ""],
      ["Atum", ""],
      ["Peixe Branco", ""],
      ["Kani", ""],
      ["Califórnia", ""],
      ["Salmonskin", ""],
      ["Camarão", ""],
      ["Polvo", ""],
      ["Shimeji", ""],
      ["Filadélfia", ""],
      ["Empanado", ""],
      ["Hot Roll", ""]
    ]
  },

  {
    id: "quentes",
    titulo: "Pratos Quentes",
    foto: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80",
    itens: [
      [
        "Yakissoba Simples",
        "Macarrão, carne bovina, frango e legumes"
      ],
      [
        "Yakissoba Especial",
        "Macarrão, carne bovina, frango, frutos do mar e legumes"
      ],
      [
        "Yakissoba Vegetariano",
        "Macarrão, shimeji e legumes"
      ],
      [
        "Yakissoba Camarão",
        "Macarrão, camarão e legumes"
      ]
    ]
  },

  {
    id: "teppanyaki",
    titulo: "Teppanyaki",
    foto: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Anchova", "Grelhado com legumes"],
      ["Salmão", "Grelhado com legumes"],
      ["Tilápia", "Grelhado com legumes"],
      ["Lula", "Grelhado com legumes"],
      ["Frutos do Mar", "Grelhado com legumes"],
      ["Camarão", "Grelhado com legumes"],
      ["Filet de Frango", "Grelhado com legumes"],
      ["Filet Mignon", "Grelhado com legumes"]
    ]
  },

  {
    id: "tempura",
    titulo: "Tempurá",
    foto: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    itens: [
      [
        "Tempurá de Legumes",
        "Cenoura, cebola, berinjela, batata doce e brócolis"
      ],
      ["Tempurá de Camarão", ""],
      ["Tempurá Misto", "Camarão e legumes"],
      ["Missoshiro", ""],
      ["Gohan", "Arroz branco"]
    ]
  },

  {
    id: "bebidas",
    titulo: "Refrigerantes e Sucos",
    foto: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Refrigerantes", "350ml"],
      ["Schweppes Citrus / H2O", ""],
      ["Água com ou sem Gás", "310ml"],
      ["Suco Natural", ""],
      ["Suco Misto", ""],
      ["Ban Chá", ""],
      ["Feel Good", "Chá gelado"],
      ["Suco Stick Batido com H2OH", ""]
    ]
  },

  {
    id: "destilados",
    titulo: "Destilados e Energéticos",
    foto: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Whisky 8 anos", "Dose"],
      ["Whisky 12 anos", "Dose"],
      ["Espírito de Minas", "Dose"],
      ["Red Bull", "Lata"],
      ["Sakê", "Dose ou garrafa"],
      ["Licor 43", "Dose"]
    ]
  },

  {
    id: "sobremesas",
    titulo: "Sobremesas",
    foto: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
    itens: [
      ["Gran Gateau", ""],
      ["Taça Especial de Chocolate", ""],
      ["Petit Gateau", ""],
      ["Banana Flambada", ""],
      ["Tempurá de Sorvete", ""],
      ["Creme de Papaia", ""],
      ["Sorvete de Creme", ""]
    ]
  }
];


// ==========================================
// RODÍZIO
// ==========================================

const rodizio = {
  "Entradas": [
    "Ceviche",
    "Sunomono",
    "Carpaccios"
  ],

  "Sashimis": [
    "Atum",
    "Salmão",
    "Peixe Branco"
  ],

  "Sushis": [
    "Uramaki",
    "Hossomaki",
    "Jhou's",
    "Niguiris",
    "Tartak",
    "Hot Roll"
  ],

  "Temakis": [
    "Salmão",
    "Filadélfia",
    "Salmão Skin",
    "Peixe Prego",
    "Atum",
    "Hot Roll",
    "Shimeji",
    "Califórnia",
    "Kani Kama"
  ],

  "Pratos Quentes": [
    "Guioza",
    "Harumaki de Queijo",
    "Chicken Katsu",
    "Missoshiro",
    "Yakissoba",
    "Croquete de Salmão",
    "Bolinho de Bacalhau",
    "Shimeji",
    "Contra Filé na Chapa",
    "Salmão Grelhado",
    "Tilápia na Chapa",
    "Tempurá de Legumes",
    "Gohan",
    "Camarão Empanado",
    "Lula à Dorê"
  ]
};


// ==========================================
// FUNÇÃO PARA NORMALIZAR TEXTO
// ==========================================

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}


// ==========================================
// MONTAR CARDÁPIO
// ==========================================

const cardapio = document.querySelector("#cardapio");


function montarCardapio() {

  if (!cardapio) {
    return;
  }


  cardapio.innerHTML = secoes.map(secao => {

    return `
      <section
        id="${secao.id}"
        class="categoria"
      >

        <h2 class="titulo-categoria">
          ${secao.titulo}
        </h2>


        <div class="grade">

          ${secao.itens.map((item, indice) => {

            const nome = item[0];
            const descricao = item[1];


            return `
              <article
                class="prato"
                data-busca="${normalizar(
                  secao.titulo +
                  " " +
                  nome +
                  " " +
                  descricao
                )}"
              >


                <div class="foto">

                  <img
                    src="${secao.foto}"
                    alt="${nome}"
                    loading="lazy"
                  >

                </div>


                <div class="prato-info">

                  <h3>
                    ${nome}
                  </h3>


                  ${
                    descricao
                      ? `<p>${descricao}</p>`
                      : ""
                  }

                </div>

              </article>
            `;

          }).join("")}

        </div>

      </section>
    `;

  }).join("");

}


montarCardapio();


// ==========================================
// MONTAR RODÍZIO
// ==========================================

const rodizioLista =
  document.querySelector("#rodizioLista");


function montarRodizio() {

  if (!rodizioLista) {
    return;
  }


  rodizioLista.innerHTML =
    Object.entries(rodizio)
      .map(([categoria, itens]) => {

        return `
          <div class="rodizio-bloco">

            <h3>
              ${categoria}
            </h3>


            <div class="rodizio-grid">

              ${itens.map(item => {

                return `
                  <div class="rodizio-item">
                    ${item}
                  </div>
                `;

              }).join("")}

            </div>

          </div>
        `;

      }).join("");

}


montarRodizio();


// ==========================================
// PESQUISA
// ==========================================

const pesquisar =
  document.querySelector("#pesquisar");


if (pesquisar) {

  pesquisar.addEventListener(
    "input",
    function () {

      const termo =
        normalizar(
          pesquisar.value.trim()
        );


      document
        .querySelectorAll(".prato")
        .forEach(prato => {

          const texto =
            prato.dataset.busca;


          const encontrou =
            texto.includes(termo);


          prato.classList.toggle(
            "oculto",
            termo !== "" &&
            !encontrou
          );

        });


      document
        .querySelectorAll(".categoria")
        .forEach(categoria => {

          const pratos =
            categoria.querySelectorAll(
              ".prato"
            );


          const algumVisivel =
            [...pratos].some(
              prato =>
                !prato.classList.contains(
                  "oculto"
                )
            );


          categoria.classList.toggle(
            "oculto",
            !algumVisivel
          );

        });

    }
  );

}


// ==========================================
// MENU DO CELULAR
// ==========================================

const menuBtn =
  document.querySelector("#menuBtn");

const nav =
  document.querySelector("#nav");


if (menuBtn && nav) {

  menuBtn.addEventListener(
    "click",
    function () {

      nav.classList.toggle(
        "aberto"
      );

    }
  );


  nav
    .querySelectorAll("a")
    .forEach(link => {

      link.addEventListener(
        "click",
        function () {

          nav.classList.remove(
            "aberto"
          );

        }
      );

    });

}


// ==========================================
// ERRO NAS FOTOS
// ==========================================

document.addEventListener(
  "error",
  function (evento) {

    if (
      evento.target.tagName === "IMG"
    ) {

      evento.target.style.display =
        "none";

      evento.target
        .parentElement
        .classList
        .add("foto-sem-imagem");

    }

  },
  true
);