const unique_id = crypto.randomUUID();
const external_order_id = Math.floor(Math.random() * 1000) + 2500;

const operation_external_id_1 = Math.floor(Math.random() * 1000) + 2500;
const operation_external_id_2 = operation_external_id_1 + 1;
const operation_external_id_3 = operation_external_id_2 + 1;
const operation_external_id_4 = operation_external_id_3 + 1;

const USD_AMOUNT = 1_000;
const RATE = 9.9002;
const TJS_AMOUNT = USD_AMOUNT * RATE;
const USD_COMMISSION_AMOUNT = Math.round(USD_AMOUNT * 0.01 * 100) / 100; // 1% commission
const TJS_COMMISSION_AMOUNT = USD_COMMISSION_AMOUNT * RATE;

const order = {
  external_id: 0,
  unique_id: unique_id,
  date: null,
  main_deposit_id: "16909994-6f39-43aa-ad55-32b9acfd795d",
  amount: USD_AMOUNT,
  currency_code: "USD",
  commission_deposit_id: null,
  commission_amount: 0,
  operation_type: null,
  external_order_id: 0,
  crm_client_id: "154081",
  commission_currency_code: null,
  rate: RATE,
  order_type: "buy",
  converted_amount: 0,
  converted_currency_code: null,
  status: null,
  activity_initiator: "Alif mobi",
};

const op1 = {
  external_id: operation_external_id_1,
  unique_id: unique_id,
  date: "2025-06-28",
  main_deposit_id: "4a5281d2-8fee-46cc-bd97-d60a2354235d",
  amount: USD_AMOUNT,
  currency_code: "USD",
  commission_deposit_id: null,
  commission_amount: 0,
  operation_type: "top_up",
  external_order_id: external_order_id,
  crm_client_id: "154081",
  commission_currency_code: null,
  rate: 0,
  order_type: null,
  converted_amount: TJS_AMOUNT,
  converted_currency_code: "TJS",
  status: null,
  activity_initiator: "Alif mobi",
};

const op2 = {
  external_id: operation_external_id_2,
  unique_id: unique_id,
  date: "2025-06-28",
  main_deposit_id: "16909994-6f39-43aa-ad55-32b9acfd795d",
  amount: TJS_AMOUNT,
  currency_code: "TJS",
  commission_deposit_id: "16909994-6f39-43aa-ad55-32b9acfd795d",
  commission_amount: TJS_COMMISSION_AMOUNT,
  operation_type: "withdrawal",
  external_order_id: external_order_id,
  crm_client_id: "154081",
  commission_currency_code: "TJS",
  rate: 0,
  order_type: null,
  converted_amount: USD_AMOUNT,
  converted_currency_code: "USD",
  status: null,
  activity_initiator: "Alif mobi",
};

const op3 = {
  external_id: operation_external_id_3,
  unique_id: unique_id,
  date: "2025-06-28",
  main_deposit_id: "01973a4d-6a08-7000-957b-dc56d6bf1e5c",
  amount: USD_AMOUNT,
  currency_code: "USD",
  commission_deposit_id: "01973a4d-6a08-7000-957b-dc56d6bf1e5c",
  commission_amount: USD_COMMISSION_AMOUNT,
  operation_type: "withdrawal",
  external_order_id: external_order_id,
  crm_client_id: "669470",
  commission_currency_code: "USD",
  rate: 0,
  order_type: null,
  converted_amount: TJS_AMOUNT,
  converted_currency_code: "TJS",
  status: null,
  activity_initiator: "Alif mobi",
};

const op4 = {
  external_id: operation_external_id_4,
  unique_id: unique_id,
  date: "2025-06-28",
  main_deposit_id: "01973a4d-68dc-7000-a800-c65f5b17f9ea",
  amount: TJS_AMOUNT,
  currency_code: "TJS",
  commission_deposit_id: null,
  commission_amount: 0,
  operation_type: "top_up",
  external_order_id: external_order_id,
  crm_client_id: "669470",
  commission_currency_code: null,
  rate: 0,
  order_type: null,
  converted_amount: USD_AMOUNT,
  converted_currency_code: "USD",
  status: null,
  activity_initiator: "Alif mobi",
};

const updateOrder = {
  unique_id: unique_id,
  status: "completed",
};

const token = "$2y$10$3MDN1E5628ZPQNwCveQ2C.IvadGKUIQ68UKY9zNarwec6m3ciZxfW";

fetch("https://testapicore22.alif.tj/api/v2/alif_mobi/fx-order", {
  method: "POST",
  body: JSON.stringify(order),
  headers: {
    "Content-Type": "application/json",
    token: token,
  },
})
  .then((r) => r.json())
  .then((data) => console.log(data))
  .then(() => {
    return fetch(
      "https://testapicore22.alif.tj/api/v2/alif_mobi/deposit/fx-operation",
      {
        method: "POST",
        body: JSON.stringify(op3),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      }
    );
  })
  .then((r) => r.json())
  .then((data) => console.log(data))
  .then(() => {
    return fetch(
      "https://testapicore22.alif.tj/api/v2/alif_mobi/deposit/fx-operation",
      {
        method: "POST",
        body: JSON.stringify(op2),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      }
    );
  })
  .then((r) => r.json())
  .then((data) => console.log(data))
  .then(() => {
    return fetch(
      "https://testapicore22.alif.tj/api/v2/alif_mobi/deposit/fx-operation",
      {
        method: "POST",
        body: JSON.stringify(op1),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      }
    );
  })
  .then((r) => r.json())
  .then((data) => console.log(data))
  .then(() => {
    return fetch(
      "https://testapicore22.alif.tj/api/v2/alif_mobi/deposit/fx-operation",
      {
        method: "POST",
        body: JSON.stringify(op4),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      }
    );
  })
  .then((r) => r.json())
  .then((data) => console.log(data))
  .then(() => {
    return fetch(
      "https://testapicore22.alif.tj/api/v2/alif_mobi/fx-order",
      {
        method: "PUT",
        body: JSON.stringify(updateOrder),
        headers: {
          "Content-Type": "application/json",
          token: token,
        },
      }
    );
  })
  .then((r) => r.json())
  .then((data) => console.log(data))
  .catch((e) => console.log(e));
