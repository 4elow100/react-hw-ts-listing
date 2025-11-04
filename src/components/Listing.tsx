import type {ItemType} from "../models/ItemType.ts";
import {Item} from "./Item.tsx";


interface ListingProps {
    items: ItemType[];
}

export default function Listing({items = []}: ListingProps) {
    return (
        <>
            <div className="item-list">
                {items.map((item) => (
                    <Item key={item.listing_id} item={item} />
                ))}
            </div>
        </>
    )
}