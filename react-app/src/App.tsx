import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import Promotion from "./components/Promotion";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import OrderStatus from "./components/OrderStatus";
import Receipt from "./components/Receipt";
import OrderHistory from "./components/OrderHistory";
import Profile from "./components/Profile";
import ProductDetail from "./components/ProductDetail";

import {
  foods,
  categories,
  statuses,
} from "./data/foods";

import type {
  CartItem,
  Food,
  OrderHistory as Order,
  PaymentMethod,
  PaymentStatus,
  User,
} from "./types";

function App() {
  const [user, setUser] =
    useState<User | null>(null);

  const [showAuth, setShowAuth] =
    useState(false);

  const [authMode, setAuthMode] =
    useState<"login" | "register">("login");

  const [showProfile, setShowProfile] =
    useState(false);

  const [loginTime, setLoginTime] =
    useState("");

  const [selectedFood, setSelectedFood] =
    useState<Food | null>(null);

  const [cart, setCart] =
    useState<CartItem[]>([]);

  const [category, setCategory] =
    useState("All");

  const [search, setSearch] =
    useState("");

  const [customerName, setCustomerName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [waitingTime, setWaitingTime] =
    useState(15);

  const [orderStatus, setOrderStatus] =
    useState("Order Received");

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  const [orderTime, setOrderTime] =
    useState("");

  const [orderNumber, setOrderNumber] =
    useState(1);

  const [history, setHistory] =
    useState<Order[]>([]);

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Cash");

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("Pending");

  /* =========================
     LOAD SAVED DATA
  ========================= */

  useEffect(() => {
    const savedHistory =
      localStorage.getItem(
        "orderHistory"
      );

    if (savedHistory) {
      try {
        const parsed =
          JSON.parse(savedHistory);

        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      } catch {
        setHistory([]);
      }
    }

    const savedNumber =
      localStorage.getItem(
        "nextOrderNumber"
      );

    if (savedNumber) {
      const number =
        Number(savedNumber);

      if (
        !Number.isNaN(number) &&
        number > 0
      ) {
        setOrderNumber(number);
      }
    }

    const savedUser =
      localStorage.getItem(
        "restaurantUser"
      );

    if (savedUser) {
      try {
        const account: User =
          JSON.parse(savedUser);

        if (
          account.name &&
          account.phone &&
          account.password
        ) {
          setUser(account);

          setCustomerName(
            account.name
          );

          setPhone(
            account.phone
          );

          setLoginTime(
            new Date().toLocaleString()
          );
        }
      } catch {
        localStorage.removeItem(
          "restaurantUser"
        );
      }
    }
  }, []);

  /* =========================
     SAVE HISTORY
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      "orderHistory",
      JSON.stringify(history)
    );
  }, [history]);

  /* =========================
     SAVE ORDER NUMBER
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      "nextOrderNumber",
      String(orderNumber)
    );
  }, [orderNumber]);

  /* =========================
     AUTH
  ========================= */

  function openAuth(
    mode: "login" | "register"
  ) {
    setAuthMode(mode);
    setShowAuth(true);
  }

  function handleAuth(
    name: string,
    phoneNumber: string,
    password: string
  ) {
    const cleanPhone =
      phoneNumber.trim();

    if (
      cleanPhone === "" ||
      password === ""
    ) {
      alert(
        "Please enter phone number and password."
      );
      return;
    }

    if (authMode === "register") {
      if (name.trim() === "") {
        alert(
          "Please enter your name."
        );
        return;
      }

      const newUser: User = {
        name: name.trim(),
        phone: cleanPhone,
        password,
      };

      localStorage.setItem(
        "restaurantUser",
        JSON.stringify(newUser)
      );

      setUser(newUser);

      setCustomerName(
        newUser.name
      );

      setPhone(
        newUser.phone
      );

      setLoginTime(
        new Date().toLocaleString()
      );

      setShowAuth(false);

      alert(
        "Registration successful."
      );

      return;
    }

    const savedUser =
      localStorage.getItem(
        "restaurantUser"
      );

    if (!savedUser) {
      alert(
        "No account found. Please Register first."
      );
      return;
    }

    try {
      const account: User =
        JSON.parse(savedUser);

      if (
        cleanPhone !== account.phone ||
        password !== account.password
      ) {
        alert(
          "Phone number or password is incorrect."
        );
        return;
      }

      setUser(account);

      setCustomerName(
        account.name
      );

      setPhone(
        account.phone
      );

      setLoginTime(
        new Date().toLocaleString()
      );

      setShowAuth(false);

      alert(
        "Login successful."
      );
    } catch {
      alert(
        "Saved account is invalid. Please Register again."
      );
    }
  }

  /* =========================
     LOGOUT
  ========================= */

  function logout() {
    setUser(null);
    setLoginTime("");
    setOrderTime("");
    setCustomerName("");
    setPhone("");
    setCart([]);
    setOrderPlaced(false);
    setOrderStatus(
      "Order Received"
    );

    setPaymentMethod("Cash");
    setPaymentStatus("Pending");
    setShowProfile(false);
    setSelectedFood(null);

    alert(
      "You have been logged out."
    );
  }

  /* =========================
     CART
  ========================= */

  function addToCart(food: Food) {
    setCart((currentCart) => {
      const existing =
        currentCart.find(
          (item) =>
            item.name === food.name
        );

      if (existing) {
        return currentCart.map(
          (item) =>
            item.name === food.name
              ? {
                  ...item,
                  quantity:
                    item.quantity + 1,
                }
              : item
        );
      }

      return [
        ...currentCart,
        {
          ...food,
          quantity: 1,
        },
      ];
    });
  }

  function decreaseQuantity(
    index: number
  ) {
    setCart((currentCart) =>
      currentCart
        .map((item, i) =>
          i === index
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) =>
            item.quantity > 0
        )
    );
  }

  function removeFromCart(
    index: number
  ) {
    setCart((currentCart) =>
      currentCart.filter(
        (_, i) => i !== index
      )
    );
  }

  const cartCount =
    cart.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );

  const total =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
          item.quantity,
      0
    );

  /* =========================
     FILTER MENU
  ========================= */

  const filteredFoods =
    foods.filter((food) => {
      const matchCategory =
        category === "All" ||
        food.category ===
          category;

      const matchSearch =
        food.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      return (
        matchCategory &&
        matchSearch
      );
    });

  /* =========================
     PAYMENT
  ========================= */

  function selectPaymentMethod(
    method: PaymentMethod
  ) {
    setPaymentMethod(method);
    setPaymentStatus("Pending");
  }

  function markPaymentPaid() {
    setPaymentStatus("Paid");

    alert(
      `Payment marked as Paid via ${paymentMethod}.`
    );
  }

  function markPaymentFailed() {
    setPaymentStatus("Failed");

    alert(
      "Payment failed."
    );
  }

  /* =========================
     PLACE ORDER
  ========================= */

  function placeOrder() {
    if (!user) {
      alert(
        "Please Login or Register before placing an order."
      );

      openAuth("login");
      return;
    }

    if (cart.length === 0) {
      alert(
        "Please add food to your cart first."
      );
      return;
    }

    if (
      customerName.trim() === "" ||
      phone.trim() === ""
    ) {
      alert(
        "Please enter customer name and phone number."
      );
      return;
    }

    if (
      (paymentMethod === "QR" ||
        paymentMethod === "Card") &&
      paymentStatus !== "Paid"
    ) {
      alert(
        "Please complete your payment before placing the order."
      );
      return;
    }

    const currentOrderNumber =
      orderNumber;

    const currentOrderTime =
      new Date().toLocaleString();

    setOrderTime(
      currentOrderTime
    );

    setOrderStatus(
      "Order Received"
    );

    setOrderPlaced(true);

    setOrderNumber(
      (number) => number + 1
    );

    alert(
      `Order #${String(
        currentOrderNumber
      ).padStart(3, "0")} received!`
    );
  }

  /* =========================
     SAVE COMPLETED ORDER
  ========================= */

  function saveCompletedOrder(
    completedOrderNumber: number
  ) {
    if (
      !orderPlaced ||
      cart.length === 0
    ) {
      return;
    }

    setHistory(
      (currentHistory) => {
        const exists =
          currentHistory.some(
            (order) =>
              order.orderNumber ===
              completedOrderNumber
          );

        if (exists) {
          return currentHistory;
        }

        const newOrder: Order = {
          orderNumber:
            completedOrderNumber,
          customerName:
            customerName.trim(),
          phone: phone.trim(),
          orderTime,
          waitingTime,
          total,
          status: "Completed",
          paymentMethod,
          paymentStatus,
          items: cart.map(
            (item) => ({
              ...item,
            })
          ),
        };

        return [
          newOrder,
          ...currentHistory,
        ];
      }
    );
  }

  /* =========================
     ORDER STATUS
  ========================= */

  function changeStatus(
    newStatus: string
  ) {
    if (!orderPlaced) {
      alert(
        "Please place an order first."
      );
      return;
    }

    const currentIndex =
      statuses.indexOf(
        orderStatus
      );

    const newIndex =
      statuses.indexOf(
        newStatus
      );

    if (
      newIndex !==
      currentIndex + 1
    ) {
      return;
    }

    setOrderStatus(
      newStatus
    );

    if (
      newStatus ===
      "Completed"
    ) {
      saveCompletedOrder(
        orderNumber - 1
      );
    }
  }

  /* =========================
     NEW ORDER
  ========================= */

  function startNewOrder() {
    setCart([]);
    setOrderPlaced(false);
    setOrderStatus(
      "Order Received"
    );
    setOrderTime("");
    setWaitingTime(15);

    setPaymentMethod("Cash");
    setPaymentStatus(
      "Pending"
    );

    setSelectedFood(null);

    if (user) {
      setCustomerName(
        user.name
      );

      setPhone(
        user.phone
      );
    } else {
      setCustomerName("");
      setPhone("");
    }

    setTimeout(() => {
      document
        .getElementById("menu")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  }

  /* =========================
     HISTORY
  ========================= */

  function clearHistory() {
    const confirmed =
      window.confirm(
        "Are you sure you want to clear all order history?"
      );

    if (!confirmed) {
      return;
    }

    setHistory([]);

    localStorage.removeItem(
      "orderHistory"
    );
  }

  /* =========================
     RECEIPT
  ========================= */

  function printReceipt() {
    window.print();
  }

  /* =========================
     NAVIGATION
  ========================= */

  function goHome() {
    setShowProfile(false);
    setSelectedFood(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function goMenu() {
    setShowProfile(false);
    setSelectedFood(null);

    document
      .getElementById("menu")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function goPromotion() {
    setShowProfile(false);
    setSelectedFood(null);

    document
      .getElementById("promotion")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function goCart() {
    setShowProfile(false);
    setSelectedFood(null);

    document
      .getElementById("cart")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function goHistory() {
    setShowProfile(false);
    setSelectedFood(null);

    document
      .getElementById("history")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }

  function goProfile() {
    setSelectedFood(null);
    setShowProfile(true);

    setTimeout(() => {
      document
        .getElementById("profile")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  }

  /* =========================
     PROFILE UPDATE
  ========================= */

  function updateProfile(
    updatedUser: User
  ) {
    setUser(updatedUser);

    setCustomerName(
      updatedUser.name
    );

    setPhone(
      updatedUser.phone
    );

    localStorage.setItem(
      "restaurantUser",
      JSON.stringify(updatedUser)
    );
  }

  const currentOrderDisplay =
    orderPlaced
      ? orderNumber - 1
      : orderNumber;

  /* =========================
     RETURN
  ========================= */

  return (
    <div
      className={
        user
          ? "app"
          : "login-page"
      }
      style={
        !user
          ? {
              minHeight:
                "100vh",

              backgroundImage:
                "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/images/restaurant.jpg')",

              backgroundSize:
                "cover",

              backgroundPosition:
                "center",

              backgroundRepeat:
                "no-repeat",

              backgroundAttachment:
                "fixed",
            }
          : undefined
      }
    >
      <Navbar
        user={user}
        cartCount={cartCount}
        loginTime={loginTime}
        onLogin={() =>
          openAuth("login")
        }
        onRegister={() =>
          openAuth("register")
        }
        onLogout={logout}
        goHome={goHome}
        goMenu={goMenu}
        goPromotion={
          goPromotion
        }
        goCart={goCart}
        goHistory={goHistory}
        goProfile={goProfile}
      />

      <AuthModal
        show={showAuth}
        mode={authMode}
        onClose={() =>
          setShowAuth(false)
        }
        onSubmit={handleAuth}
        onSwitch={() =>
          setAuthMode(
            (mode) =>
              mode === "login"
                ? "register"
                : "login"
          )
        }
      />

      {/* =========================
          PRODUCT DETAIL
      ========================= */}

      {selectedFood && (
        <ProductDetail
          food={selectedFood}
          onClose={() =>
            setSelectedFood(null)
          }
          onAdd={addToCart}
        />
      )}

      {/* =========================
          PROFILE
      ========================= */}

      {user && showProfile && (
        <main>
          <Profile
            user={user}
            loginTime={loginTime}
            orderCount={
              history.length
            }
            onClose={() =>
              setShowProfile(false)
            }
            onUpdate={
              updateProfile
            }
          />
        </main>
      )}

      {/* =========================
          MAIN PAGE
      ========================= */}

      {user &&
        !showProfile && (
          <main>
            <h1>
              Welcome to My Restaurant
            </h1>

            <p>
              Delicious food, made
              for you.
            </p>

            <button
              className="main-order-button"
              onClick={goMenu}
            >
              Order Now
            </button>

            <Promotion />

            <Menu
              foods={filteredFoods}
              categories={
                categories
              }
              category={
                category
              }
              search={search}
              onCategoryChange={
                setCategory
              }
              onSearchChange={
                setSearch
              }
              onAdd={
                addToCart
              }
              onViewDetail={(
                food
              ) =>
                setSelectedFood(
                  food
                )
              }
            />

            <Cart
              cart={cart}
              total={total}
              customerName={
                customerName
              }
              phone={phone}
              waitingTime={
                waitingTime
              }
              paymentMethod={
                paymentMethod
              }
              paymentStatus={
                paymentStatus
              }
              onNameChange={
                setCustomerName
              }
              onPhoneChange={
                setPhone
              }
              onWaitingChange={
                setWaitingTime
              }
              onDecrease={
                decreaseQuantity
              }
              onIncrease={
                addToCart
              }
              onRemove={
                removeFromCart
              }
              onSelectPayment={
                selectPaymentMethod
              }
              onPaymentPaid={
                markPaymentPaid
              }
              onPaymentFailed={
                markPaymentFailed
              }
              onPlaceOrder={
                placeOrder
              }
            />

            {cart.length > 0 && (
              <div className="cart">
                <OrderStatus
                  orderPlaced={
                    orderPlaced
                  }
                  orderNumber={
                    currentOrderDisplay
                  }
                  orderStatus={
                    orderStatus
                  }
                  waitingTime={
                    waitingTime
                  }
                  statuses={
                    statuses
                  }
                  onChangeStatus={
                    changeStatus
                  }
                />

                {orderPlaced && (
                  <Receipt
                    user={user}
                    cart={cart}
                    orderNumber={
                      currentOrderDisplay
                    }
                    loginTime={
                      loginTime
                    }
                    customerName={
                      customerName
                    }
                    phone={phone}
                    orderTime={
                      orderTime
                    }
                    waitingTime={
                      waitingTime
                    }
                    orderStatus={
                      orderStatus
                    }
                    total={total}
                    paymentMethod={
                      paymentMethod
                    }
                    paymentStatus={
                      paymentStatus
                    }
                    onPrint={
                      printReceipt
                    }
                    onNewOrder={
                      startNewOrder
                    }
                  />
                )}
              </div>
            )}

            <OrderHistory
              history={history}
              onClear={
                clearHistory
              }
            />
          </main>
        )}
    </div>
  );
}

export default App;
