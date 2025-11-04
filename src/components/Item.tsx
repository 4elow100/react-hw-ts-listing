import type {ItemType} from "../models/ItemType.ts";

interface ItemProps {
    item: ItemType;
}

export const Item = ({item}: ItemProps) => {
    let priceStr = '';
    let classQuantity = 'item-quantity ';

    switch (item.currency_code) {
        case "USD":
            priceStr = "$" + item.price
            break;
        case "EUR":
            priceStr = "€" + item.price;
            break;
        default:
            priceStr = item.price + " " + item.currency_code;
            break;
    }

    classQuantity = classQuantity + (item.quantity > 20 ? "level-high" : (item.quantity <= 10 ? "level-low" : "level-medium"));

    return (
        <>
            <div className="item">
                <div className="item-image">
                    <a href={item.url}>
                        <img src={item.MainImage}/>
                    </a>
                </div>
                <div className="item-details">
                    <p className="item-title">{item.title.length > 50 ? item.title.slice(0, 50) + "..." : item.title}</p>
                    <p className="item-price">{priceStr}</p>
                    <p className={classQuantity}>{item.quantity} left</p>
                </div>
            </div>
        </>
    )
}