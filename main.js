/* objective :
    0-recuperation (appelele dees input )
    1-Creation un function  de calcul  total  :get total
    2- Creation un fucntion : qui cree un produit : create Product
    3-creation un function pous save dans localStorage :  // save localStorage
    4-function qui  cler input   quelle saisi:  //clear input 
    5-function qui afficher dans le table produit qui a cree  : read
    6- function  un fonction   qui cree n fois n number sais :  //count
    7/ function de delet  un produit au plisuer o tous les products :  //delete 
    8- function qui update (mise a ajour )     : //update
    9- function qui fait search   :   search 
    10- verification de sasir input n est pas vide :  //clean data
        //11-ameloiration de code eviter repetition 
*/

//0- appee de input : recuperation de valeur de input 
let title = document.getElementById('title');
let price =document.getElementById('price');
let taxes =document.getElementById('taxes');
let ads =document.getElementById('ads');
let discount =document.getElementById('discount');
let total =document.getElementById('total');
let count =document.getElementById('count');
let category =document.getElementById('category');
let submit =document.getElementById('submit');

//8-pour update :   //pourqou cresate car le debut de produit create nest pas update
let mood='create';
//8-  i reconue dans  function update c est tous   mais index de update utilise dans function principla dans stocke i dans variable global
let temp;

//test  qui sa marche :
console.log(title,price,taxes,ads,discount,total,count,category,submit);
//inspecte element +console      resultat entrouve les input 
/* -------------------------------------------------  */


/* 1- function de calcul totle :get          */
function getTotal()
{
    //function aplique dans le cas de saisier :
       //test
    console.log('done');

    //verification  de price 
     if(price.value != '')
    {
           //calcul  et stocke dans variaable tesult  : remarque ajoute + chaqu varibale pour na pas fait catenationet fait calcul  
        let result = (+price.value + +taxes.value + +ads.value)- +discount.value;
           
        //calcul stocke dans total 
        total.innerHTML=result;

        //le cas de totl  ila  une valuer bakcghroun en ver las nest une valeur il  rest en rouge :

        total.style.background= '#040';       

    }else{
        // le cas quelle na pas des valeur total vide :
        total.innerHTML='';

        //total: : le  cas de vide retourn en rouge :
        total.style.background= '#a00d02';
    }

}

//Remaraque qui trouve dans locals storage :
let dataPro;
if(localStorage.product != null){
    //avant de stocke dans array  oublige de perse :rdo bayanat matb9ach string :json.perse()
    dataPro= JSON.parse(localStorage.product)
    //+kangk3o array kardoha ghi let datapro

}else{
    //khli array kkhaway  ila makanch data :
     dataPro = [];


}
/*2- Create   +stockage dadns array  : array : il le droit de fait create update delte    mais les valeur recuper par html nest par respecter les case mkhrb9in                  */
//let dataPro = [];

//le cas de clique en submit   prend data et stocke dans array
submit.onclick = function(){

    //remarque data qui rammase en fait dans objet pour respecter les case de cahque variable
    let newPro = {
        title:title.value.toLowerCase(),            //.tolowerCase:   bach tb9a caractaire sghir  : y3awn f sherch 
        price:price.value,
        taxes :taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,         //total nest pas input c est une valise small  dans valeur innerhtml
        count:count.value,
        category:category.value.toLowerCase(),
    }
    //test de objet :
    console.log(newPro);
    
    //8- pour create et update :
    //11-1er if : pour  verification de input correct
    if(title.value != '' && price.value != '' && category.value !='' &&newPro.count<100){          //verification de input title nest pas vide :  | newPro.count  ila kant ktr mn 100 ma t cree produict 
         if(mood==='create')
        {    
            //6.1- le cas de count il n valeur ajiouter n produit 
            if(newPro.count>1){
                for(let i=0 ; i<newPro.count;i++){
                    dataPro.push(newPro);   

                }

            }else {
                //le cas de sais 1  -2 -3 -n  saiser un seul produit 
                dataPro.push(newPro);

            }

        }else
        {
            //change push par update 
            dataPro[temp]=newPro;         //temp: variable global il a stocke i caar i reconue dans update c est tous 

            //le cas aprit updae retroun button en create :
            mood='create';
            submit.innerHTML='Create';
            count.style.display='block';
        }

         clearData();
    }
   
   

    /*Remarque : objet le cas de actualise ou clique crete ancienproduit ila perdu doncoubliger de stocke dans array tableau  */

    //dataPro.push(newPro);             //stocke objet dans tableau datapro :  .push : ajouter a la fin de tableau 
    //console.log(dataPro);
     //----------------------------------------
    //Impportatnt!!!! :remarqie : le cas de fair reloade   les donne qui stocke dans tableau il predu   solution  local Storage
    //localStorage: stocke data en String : donc oubliger de handler tableau pro data pour stocke dans local storage  
    localStorage.setItem('product', JSON.stringify(dataPro));        //JSON.stringify(dataPro)  :  change data en stringet stocke dans local storage 
    console.log(dataPro);
                //le cas de fair actiale  les donne nest paas perdu mais le cas de sasie aprit actualise les donne sont perdu  ||car java scritp lir le cas eh haut ver en bas  java scrit en trouve aray vide  car ecrit en haut  le cas de locas storge ajouter aprit actualisation 
                //ajouter if de verification de localstorage avant array 
            //------------------------------------------------
    
        //4.1 :  function clear data pour efface les donne qui trouve dans les input aprit clique de create :
        //clearData(); //je change ver  //11- ameloiraaation de code 

    //5.1 :afficher data dans tbody  :
    showData();
    
}


//------------------------------------------------
//04- Clear     des input  : aprit le clique dans   create les donne reste dans les input nest pas bien
function clearData(){
    //4.1  : ajouter  le function  clearData : dans function Principl de java script 
    //4.2 : effacer chaque input aprit create :
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value=''
     //total nest pas nput   ||innerhtml:  la valuer qui trouve dqan la valise nes painput
    total.innerHTML = '';
    //-------------
    count.value='';
    category.value='';



}
//----------------------------
//05- afficher donner dans le tableau (Read donne )  

function showData(){
        
    //le cas de update et create total rest en ver nest pas etournee en rouge pour fair cas en fait appele de getotal
    getTotal();


    //5.1 // ajoute la function  showData()  dans function principal  : Functin()dans javascript 
    //5.2 Explication--------------------------
    //5.1 :principal en genrale :5.1.0: recuperation Tbody | 5.1.1 : creation un tableau vide | 5.1.2 : ajouter array data pro dans tableau vide 
   //************************************************** */
   //5.1.0-Creation un tableau vide 
    let table='';

    //5.1.1 : recuperation de tbdoy + ajouter  innerhtml : valeur qui trouve dans valise 
    //document.getElementById('tbody').innerHTML=table;

    //5.1.2 :  recuper dataaqui trouve dans array :data pro  + aajouter dans varibal let table | |remarque  : oubliger de fair loop(for)
    for(let i =0;i< dataPro.length; i++ ){
                //problem : que chauqe for il recuperer tout qui trouve dans locals storg chaque eteration  il reperer touuuus dans redandance beqcoup solution ajouter [i] dans table= dataPro[i]

        //table =dataPro[i];
        table+= `
         <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updateData(${i})" id="update">update</button></td>
                <td><button onclick="DeleteData(${i})" id="delete">delete</button></td>
            </tr>     
      
        `;
        console.log(table);
    }
            //5.1.3- ajuter dans tboy  : 

    //5.1.1 : recuperation de tbdoy + ajouter  innerhtml : valeur qui trouve dans valise 
    document.getElementById('tbody').innerHTML=table;
    //7.2- verification show data ila des donne ou non  pour utilise dans deltette alll:
    let btnDelete=document.getElementById('deleteAll')
    if(dataPro.length > 0){
        //le cas un data affiche un button 
        btnDelete.innerHTML=`
        <button onclick="deleteAll()">deleteAll (${dataPro.length})</button>
        `

    }else{
        // le cas quelle na pas  dun donne eviter butoon
        btnDelete.innerHTML ='';
    }
    //-------------------------
    //Remarque : le cas  de  de actualise les done nes pas afiche  hta tqui ala create ad ybanoo khsna nzido   bra ala fucnction :

}
// pour chaque actualisation affiche shw sdata 
showData();

// ----------------------------Delete d un chaqqu produit  :
//7.1- delete dun produit :
function DeleteData(i){       //i :argument c es tindex :
    //7.1.1- ajouter  detlet data dans function show data : dans button de delllete .
    console.log(i);

    //effacer index : qui trouve dans array :  .splice() | et de localStorage car je fait biderection entre array et localstorage 
    dataPro.splice(i,1);
    localStorage.product=JSON.stringify(dataPro);
    // il a effacer mais nest pas handler   pour handler sans actualise la page appele showData()
    showData();

}

//7.2- delette Alll : tous effacer :
 //le cas il a un donne  afficher un buttton  de effacer tous les quil napas un data nest pas afficher le button : en fait dans show data verification de donne quelle trougve ou nom 

 function deleteAll()
{
    //remarque : il aeffacer tous  les donne de array et de local storage :
    localStorage.clear();        //effacer tout les donne de localstorage 
    dataPro.splice(0)       //efacer aray mn inex 0 jusqua la fin ;

    //pour hrendre de page sont  fait actualise en appeler de function  show data
    showData();
}

//-----------------------------------------
//6- count   :     fait plisuer fois par    un clique   fait dans input de count 
 //6.1 :ajouter dans functio principal  :

// ------------------------------------------------------------
//8- update  :    mise ajoure :
   //explication : 1-le cas de clique update dun produit il affiche les valleur de produit dans chaque inpit responsable de sa valeur 
               //2-

function updateData(i){
    //console.log(i);
    //recuper les valeur dans input
    title.value = dataPro[i].title;
    price.value= dataPro[i].price;
    taxes.value=dataPro[i].taxes;
    ads.value=dataPro[i].ads;
    discount.value=dataPro[i].discount;

    getTotal();    //recuperer total
    count.style.display='none';    //pour nes pas afficher count dans mise ajoure 
    category.value=dataPro[i].category;
    submit.innerHTML='update';          //changer le button create ver update 
      //remarque : le cas de clique update il cre un nouvell produit car le button pour cree : solution en fait 2eme situation 
       //1 : creation en haut an vairble   et donne create 
    mood='update ';

      //Remarque : dans function principale : en ajouter condition  ila can create ajouter  , ila update modifier : nemuro 8 dans :submit.onclick = function(){
      //Importatne : i reconue dans update pour reconue dans function principal cree variable  global et stocke i dans se varaible exemple : let tmp en haut de page 
    temp=i;

    //le cas de clique update nest pas faitscrole par la sorie pour modifier il fait automatique :
    scroll({
        top:0,
        behavior: 'smooth',          //smooth: bno3oma blaty tl3 machi zrba
    })

}               

//------------------------------------------------------------------
//9-serach : par nom(title) ou par  category :
   //explication :  1:40:00
let searchMood= 'title';

//----------le ca de clique sur cherche by category ou cherche by title affiche input de cherche pour faciliter user experience :
let search = document.getElementById('search');
//chercher par title ou categorie |  en fait dans input de charcher par categorie  input chercher par title 
function getSearchMood(id){
   // console.log(id);
   if(id==='searchTitle'){
    searchMood= 'title';
    //search.placeholder ='Search By Title ';    //le cas de clique dans cherche by title : dans input ecrir cherch by title   //11-redandance  en fait exterieur de if et else 

   }else{
    searchMood= 'category';
   // search.placeholder ='Search By Category ';    //11 -refdanndance  : en fait un seul ligne exterieur de if et else 

   }
     search.placeholder= 'Search By '+searchMood  ;

   search.focus();         //lecas de cliquesur  sirchercherafficher (ouvrir input de chercher )
   //console.log(searchMood);             //1:45:00 : le casde clique sur serch by title dans console afficher title | le cas de chercher sur category il  afficher 
   search.value='';          // le cas de changer cherche input il vide  pour user RExperience    mais probleme  nest pas afficher data qui trouve dans tbody 
   showData();             //appele function qui afficher data 

}

//9.1function qui fait la recherche pour les donne  :
function searchData(value)
{
    //9.1.1 se function fonction le cas de ecrir dans html  de input search ajouter : onkeyUp="searchData(this.value)"    //this.value : pour receprer la valeur ecrir dansjavas script 
    //-----------------------
    //console.log(value);          //voir la valuer ecrir :
         //----------------
        let table= '';
    for(let i=0 ;i<dataPro.length; i++){   
            if(searchMood ==='title'){
            //le cas de ecrir  un caaractair entre dans les produt  chercher tout les produit qui comance dans title de lameme caractaire lameme chose pour 2eme caractaire et 3eme caractaire :
            //remarque : data dans array : pour chercher dans table oubliger de for pricipe :
            
                if(dataPro[i].title.includes(value.toLowerCase())){          //data aray .title : .include(value ): est ce que il ya lememe valeur   il retourne tru par defaut
                // console.log(i);   //les index   de  produit qui exect  des produit 
                    //le cas de retun trou 1  afficher   dant tbody tous les produit de la meme peoduit 
                    table+= `
                    <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].total}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button onclick="updateData(${i})" id="update">update</button></td>
                            <td><button onclick="DeleteData(${i})" id="delete">delete</button></td>
                        </tr>     
                
                    ` ;

                }
                
            

        }else{
            
                if(dataPro[i].category.includes(value.toLowerCase())){          //data aray .title : .include(value ): est ce que il ya lememe valeur   il retourne tru par defaut
                // console.log(i);   //les index   de  produit qui exect  des produit 
                    //le cas de retun trou 1  afficher   dant tbody tous les produit de la meme peoduit 
                    table+= `
                    <tr>
                            <td>${i}</td>
                            <td>${dataPro[i].title}</td>
                            <td>${dataPro[i].price}</td>
                            <td>${dataPro[i].taxes}</td>
                            <td>${dataPro[i].ads}</td>
                            <td>${dataPro[i].discount}</td>
                            <td>${dataPro[i].total}</td>
                            <td>${dataPro[i].category}</td>
                            <td><button onclick="updateData(${i})" id="update">update</button></td>
                            <td><button onclick="DeleteData(${i})" id="delete">delete</button></td>
                        </tr>     
                
                    ` ;

                }
                
            

        }
    }
    document.getElementById('tbody').innerHTML=table;

}

//10- clean data :  verification de input avant de valider 
  //exemple : title il kan vide nest pas cree :   count ila ktb kter 100 : nest pas cree ....
