public LocalDate registrarConclusao(LocalDate data){
    if(conclusao){
        throw new illegalStateException();
    }
    if(data.isBefore(abertura)){
        illegalArgumentException();
    }  

    diasDeAtraso = 0;

    LocalDate fecha = abertura.plusDays(5);
    if(data.isAfter(fecha)){
        diasDeAtraso = (int) Chronos.DAYS.between(data, fecha);
    }

    return data;
} 

/*

Ordem{abstract}

- PRAZO_DIAS: int = 5
- MAO_DE_OBRA: double = 120.0
- DESCONTO_DIA: double = 10.0
- placa: String
- abertura: LocalDate
- conclusao: LocalDate
- diasDeAtraso: int
+ Ordem(placa: String, abertura: LocalDate)
+ registrarConclusao(data: LocalDate): LocalDate (abstract)
+ valor(): double {abstract}
+ concluida(): boolean 


OrdemTrocaDePecas

- pecas : List<Peca>

+ calcularDesconto() : double
+ valor(): double
+ registrarConclusao(data: LocalDate): LocalDate

Peca

- categoria : ECategoria 
- nome : String
- precoReferencia : double

+ precoPeca() : double


OrdemGarantia 

- NOVA_GARANTIS : int = 30
- dataProximaGarantia = LocalDate

+ registrarConclusao(data: LocalDate): LocalDate
+ podeNovaGarantia() : boolean
+ valor(): double


Cliente 
- nome : String 
- ordens : List<Ordem>


Oficina 
- clientes : List<Cliente>

+ jaGastou() : double
+ maisCara() : Ordem

*/