'use client';

import CadastroConcluido from "./CadastroConcluido/CadastroConcluido";

export default function FichalmovelComercial(){

return(



    
    <div>
      
   
        <h1> Cadastro de Imóvel Comercial </h1> <br />

        <div>
            <form action="cadastro">
                <label htmlFor="razaosocial">RAZÃO SOCIAL:</label>
                <input type="text" id="razaosocial" name="razaosocial" /> <br />

                <label htmlFor="nomefantasia">NOME FANTASIA:</label>
                <input type="text" id="nomefantasia" name="nomefantasia" /> <br />

                <label htmlFor="cnpj"> CNPJ: </label> 
                <input type="number" id="cnpj" name="cnpj"/> <br />

                <label htmlFor="inscricaoestadual"> Inscriçaõ Estadual </label> 
                <input type="text" name="inscrcaoestadual" id="inscricaoestadual" /> <br />

                <label htmlFor="email"> E-mail:</label>
                <input type="text" id="email" name="email" /> <br />

                <label htmlFor="nomedoresponsavel">NOME DO RESPONSAVEL:</label> 
                <input type="text" id="nome" name="nome" /> <br />

                <button> Enviar Dados </button>
             </form>
        </div>
    </div>

    

)

    
}