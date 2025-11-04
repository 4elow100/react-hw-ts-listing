import './App.css'
import Listing from "./components/Listing.tsx";
import data from './json/etsy.json';
import type {ItemType} from "./models/ItemType.ts";


const dataJSON: ItemType[] = data
    .filter(item => item.state !== "removed")
    .map(item => ({
        listing_id: item.listing_id,
        url: item.url || "",
        title: item.title || "",
        currency_code: item.currency_code || "",
        price: item.price || "",
        quantity: item.quantity || 0,
        MainImage: item.MainImage?.url_570xN || "",
    }));

function App() {
    return (
        <>
            <Listing items={dataJSON}/>
        </>
    )
}

export default App
