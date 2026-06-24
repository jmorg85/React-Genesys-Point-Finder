export async function getYugiohCards(name: string){
    try
    {
        const response = fetch("https://db.ygoprodeck.com/api/v7/cardinfo.php?name=" + name + "&format=genesys&misc=yes")
        const result = (await response).json();
        return result;
    }

    catch(error)
    {
        console.log("Results not found", error);
    }
}