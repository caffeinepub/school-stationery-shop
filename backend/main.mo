import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Float "mo:core/Float";
import List "mo:core/List";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type OrderId = Text;
  type ProductId = Text;

  type CartItem = {
    productId : ProductId;
    name : Text;
    quantity : Nat;
    price : Float;
    totalPrice : Float;
  };

  type Product = {
    id : Text;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    stockQuantity : Nat;
    imageFile : Text;
  };

  module Product {
    public func compareByCategory(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.category, product2.category);
    };
    public func compareByName(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
    public func compareByPrice(product1 : Product, product2 : Product) : Order.Order {
      Float.compare(product1.price, product2.price);
    };
  };

  type CheckoutResponse = {
    orderId : Text;
    items : [CartItem];
    total : Float;
    isCompleted : Bool;
  };

  // Initialize products
  let productsMap = Map.empty<ProductId, Product>();
  func getProduct(id : ProductId) : ?Product {
    productsMap.get(id);
  };

  // Cart operations
  func calculateTotal(cart : List.List<CartItem>) : Float {
    cart.foldLeft(0.0, func(acc, item) { acc + item.totalPrice });
  };

  func findItemIndex(cart : List.List<CartItem>, productId : ProductId) : ?Nat {
    let cartArray = cart.toArray();
    cartArray.findIndex(func(item) { item.productId == productId });
  };

  public query ({ caller }) func getProducts() : async [Product] {
    productsMap.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    productsMap.values().toArray().filter(func(product) { product.category == category });
  };

  public shared ({ caller }) func checkout(cart : [CartItem]) : async {
    #ok : CheckoutResponse;
    #err : Text;
  } {
    let total = cart.foldLeft(0.0, func(acc, item) { acc + item.totalPrice });
    if (total <= 0.0) {
      return #err("Cart not valid: Total must be greater than zero");
    };

    // Validate stock
    for (item in cart.values()) {
      let product = switch (getProduct(item.productId)) {
        case (null) { return #err("Product not found: " # item.productId) };
        case (?product) { product };
      };
      if (item.quantity > product.stockQuantity) {
        return #err("Not enough stock for: " # product.name);
      };
    };

    let order = {
      orderId = "ORDER" # debug_show (total) # "hello";
      items = cart;
      total = total;
      isCompleted = false;
    };

    // copy products to a new array and update stock values
    let productsArray = productsMap.toArray();
    let newProducts = productsArray.map(
      func((productId, product)) {
        switch (Array.fromIter(cart.values()).find(func(item) { item.productId == productId })) {
          case (null) { (productId, product) };
          case (?cartItem) {
            let newStockQuantity = product.stockQuantity - cartItem.quantity : Nat;
            let newProduct = {
              product with
              stockQuantity = newStockQuantity;
            };
            (productId, newProduct);
          };
        };
      }
    );
    productsMap.clear();
    newProducts.forEach(
      func((productId, product)) { productsMap.add(productId, product) }
    );

    #ok order;
  };

  // Seed products
  let initialProducts = [
    {
      id = "1";
      name = "A5 Spiral Notebook";
      description = "80 pages";
      price = 1.99;
      category = "Notebooks & Diaries";
      stockQuantity = 10;
      imageFile = "a5_notebook.jpg";
    },
    {
      id = "2";
      name = "Bic Ballpoint Pens (Pack of 10)";
      description = "";
      price = 3.49;
      category = "Pens & Pencils";
      stockQuantity = 20;
      imageFile = "ballpoint_pens.jpg";
    },
    {
      id = "3";
      name = "Casio Scientific Calculator";
      description = "";
      price = 19.99;
      category = "Math Sets";
      stockQuantity = 14;
      imageFile = "calculator.jpg";
    },
    {
      id = "4";
      name = "Oxford Mathematical Set";
      description = "Includes compass, protractor, ruler";
      price = 6.99;
      category = "Geometry & Math Sets";
      stockQuantity = 10;
      imageFile = "math_set.jpg";
    },
    {
      id = "5";
      name = "Backpack (Medium)";
      description = "Multiple colors";
      price = 24.99;
      category = "School Bags";
      stockQuantity = 10;
      imageFile = "backpack_medium.jpg";
    },
    {
      id = "6";
      name = "Staedtler Noris Pencil (Pack of 12)";
      description = "HB";
      price = 4.99;
      category = "Pens & Pencils";
      stockQuantity = 20;
      imageFile = "pencils.jpg";
    },
    {
      id = "7";
      name = "A4 Hard Cover Notebook";
      description = "160 pages";
      price = 5.49;
      category = "Notebooks & Diaries";
      stockQuantity = 16;
      imageFile = "a4_notebook.jpg";
    },
    {
      id = "8";
      name = "Premium Pencil Case";
      description = "";
      price = 3.99;
      category = "School Bags";
      stockQuantity = 14;
      imageFile = "pencil_case.jpg";
    },
    {
      id = "9";
      name = "Sharpener and Eraser Set";
      description = "";
      price = 2.49;
      category = "Erasers & Sharpeners";
      stockQuantity = 18;
      imageFile = "sharpener_eraser.jpg";
    },
    {
      id = "10";
      name = "Colored Pencils (Pack of 24)";
      description = "Staedtler";
      price = 9.99;
      category = "Art Supplies";
      stockQuantity = 10;
      imageFile = "colored_pencils.jpg";
    },
    {
      id = "11";
      name = "Pilot Frixion Rollerball";
      description = "Assorted colors (Pack of 6)";
      price = 12.99;
      category = "Pens & Pencils";
      stockQuantity = 15;
      imageFile = "frixion_rollerball.jpg";
    },
    {
      id = "12";
      name = "Plastic Ruler (12 inch)";
      description = "";
      price = 1.29;
      category = "Geometry & Math Sets";
      stockQuantity = 15;
      imageFile = "ruler.jpg";
    },
    {
      id = "13";
      name = "A4 Display Book (40 pockets)";
      description = "";
      price = 4.99;
      category = "Notebooks & Diaries";
      stockQuantity = 12;
      imageFile = "display_book.jpg";
    },
    {
      id = "14";
      name = "Staedtler Compass";
      description = "";
      price = 3.49;
      category = "Geometry & Math Sets";
      stockQuantity = 16;
      imageFile = "compass.jpg";
    },
    {
      id = "15";
      name = "Scissors (Child safe)";
      description = "";
      price = 2.19;
      category = "Art Supplies";
      stockQuantity = 15;
      imageFile = "scissors.jpg";
    },
    {
      id = "16";
      name = "Chunky Glue Stick";
      description = "";
      price = 1.95;
      category = "Art Supplies";
      stockQuantity = 18;
      imageFile = "glue_stick.jpg";
    },
    {
      id = "17";
      name = "Transparent Covers (Pack of 10)";
      description = "A5 size";
      price = 2.49;
      category = "Notebooks & Diaries";
      stockQuantity = 12;
      imageFile = "covers.jpg";
    },
    {
      id = "18";
      name = "Fineliner Pens (Pack of 8)";
      description = "Staedtler";
      price = 7.99;
      category = "Art Supplies";
      stockQuantity = 10;
      imageFile = "fineliner_pens.jpg";
    },
    {
      id = "19";
      name = "Backpack (Large)";
      description = "Multiple colors";
      price = 32.99;
      category = "School Bags";
      stockQuantity = 12;
      imageFile = "backpack_large.jpg";
    },
    {
      id = "20";
      name = "Staedtler Whiteboard Markers (Pack of 4)";
      description = "";
      price = 5.99;
      category = "Art Supplies";
      stockQuantity = 18;
      imageFile = "whiteboard_markers.jpg";
    },
  ];

  productsMap.clear();
  initialProducts.forEach(
    func(product) { productsMap.add(product.id, product) }
  );
};
