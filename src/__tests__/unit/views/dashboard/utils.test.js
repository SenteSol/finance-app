import dayjs from "dayjs";
import {
  getMostValuedCustomers,
  calculatePopularCurrency,
  calculateRevenuePerMonth
} from "../../../../views/dashboard/utils";

const loans = [
  {
    _id: "60fac1f73a79da04161573d0",
    loanId: "lYRonEBxk",
    client: "Africa power and equipment LTD",
    managerEmail: "nserekopaul@gmail.com",
    amount: "$2,500.00",
    rate: "5%",
    dateDisbursed: "2020-06-19",
    months: 14,
    interestAmount: "$1,750.00",
    totalOwed: "$50.00",
    comment: "Finance support for APE",
    __v: 0,
    pendingPrinciple: "50"
  },
  {
    _id: "60fac21e90714e041a6b3ae6",
    loanId: "vr2sb54Mb",
    client: "Africa power and equipment LTD",
    managerEmail: "nserekopaul@gmail.com",
    amount: "$3,000.00",
    rate: "5%",
    dateDisbursed: "2021-06-16",
    months: 1,
    interestAmount: "$150.00",
    totalOwed: "$2,315.00",
    comment: "Supporting Finance for APE",
    __v: 0,
    pendingPrinciple: "$2,315.00"
  },
  {
    _id: "60fac4f2245394048402bd90",
    loanId: "qHcD7WiEs",
    client: "Aretha Mayangi",
    managerEmail: "nserekopaul@gmail.com",
    amount: "UGX 2,000,000.00",
    rate: "0%",
    dateDisbursed: "2021-07-23",
    months: 0,
    interestAmount: "UGX 0.00",
    totalOwed: "UGX 2,000,000.00",
    comment: "Land Purchase",
    __v: 0
  },
  {
    _id: "60facad2404a380489a7d65e",
    loanId: "8FxJUOkMq",
    client: "Ivan Nowamukama",
    managerEmail: "nserekopaul@gmail.com",
    amount: "UGX 50,000.00",
    rate: "0%",
    dateDisbursed: "2021-07-02",
    months: 1,
    interestAmount: "UGX 0.00",
    totalOwed: "UGX 50,000.00",
    comment: "Support a friend",
    __v: 0
  },
  {
    _id: "60fc4c55fd45b918920bcfa1",
    loanId: "6HsWY3JDN",
    client: "Test User",
    managerEmail: "nserekopaul@gmail.com",
    amount: "UGX 8,000,000.00",
    rate: "10%",
    dateDisbursed: "2020-01-07",
    months: 20,
    interestAmount: "UGX 16,000,000.00",
    totalOwed: "UGX 24,000,000.00",
    comment: "rand",
    __v: 0
  },
  {
    _id: "60fc5f38fd45b918920bcfca",
    loanId: "V0ejq6c_4",
    client: "Xenic Mark",
    managerEmail: "nserekopaul@gmail.com",
    amount: "€8,000.00",
    rate: "12%",
    dateDisbursed: "2020-03-24",
    months: 17,
    interestAmount: "€16,320.00",
    totalOwed: "€20,720.00",
    comment: "random",
    __v: 0
  },
  {
    _id: "60fc7fe4b8a2ac18969aec0d",
    loanId: "uagmvM5jR",
    client: "Ivan Nowamukama",
    managerEmail: "nserekopaul@gmail.com",
    amount: "UGX 9,000,000.00",
    rate: "16%",
    dateDisbursed: "2021-02-02",
    months: 6,
    interestAmount: "UGX 8,640,000.00",
    totalOwed: "UGX 17,640,000.00",
    comment: "xoxo",
    __v: 0
  },
  {
    _id: "611a50714437c8163d94d834",
    loanId: "OaWdrlAFE",
    client: "Africa Power and Equipment",
    managerEmail: "nserekopaul@gmail.com",
    amount: "$2,500.00",
    pendingPrinciple: "$2,500.00",
    rate: "5%",
    dateDisbursed: "2021-07-12",
    months: 0,
    interestAmount: "$0.00",
    totalOwed: "$2,500.00",
    __v: 0
  },
  {
    _id: "611a5122fd43fa169d790689",
    loanId: "luoA8ZyUo",
    client: "Africa Power and Equipment",
    managerEmail: "nserekopaul@gmail.com",
    amount: "$2,500.00",
    pendingPrinciple: "$2,500.00",
    rate: "5%",
    dateDisbursed: "2020-08-12",
    months: 12,
    interestAmount: "$1,500.00",
    totalOwed: "$4,000.00",
    __v: 0
  }
];
test("Get most valued customers", () => {
  expect(getMostValuedCustomers(loans)).toStrictEqual([
    { id: "Xenic Mark", client: "Xenic Mark", amount: 19584 },
    { id: "Test User", client: "Test User", amount: 4571.428571428572 },
    { id: "Ivan Nowamukama", client: "Ivan Nowamukama", amount: 2468.5714285714284 },
    { id: "Africa power and equipment LTD", client: "Africa power and equipment LTD", amount: 1900 },
    { id: "Africa Power and Equipment", client: "Africa Power and Equipment", amount: 1500 }
  ]);
});

test("Calculate currency Popularity", () => {
  expect(calculatePopularCurrency(loans)).toStrictEqual([
    ["USD", 41],
    ["UGX", 21],
    ["EUR", 38]
  ]);
});

test("Keeps clients apart when one of them has several loans", () => {
  const loan = (client, interestAmount) => ({ client, interestAmount });
  expect(getMostValuedCustomers([loan("A", "$10.00"), loan("B", "$20.00"), loan("A", "$5.50")])).toStrictEqual([
    { id: "B", client: "B", amount: 20 },
    { id: "A", client: "A", amount: 15.5 }
  ]);
});

test("Keeps clients who share a name apart", () => {
  const twins = [
    { clientId: "1", client: "Twin", interestAmount: "$10.00" },
    { clientId: "2", client: "Twin", interestAmount: "$20.00" }
  ];
  expect(getMostValuedCustomers(twins).map(({ id, amount }) => [id, amount])).toStrictEqual([
    ["2", 20],
    ["1", 10]
  ]);
});

test("Shows only the five most valued customers", () => {
  const many = [1, 2, 3, 4, 5, 6].map(n => ({ client: `Client ${n}`, interestAmount: `$${n}.00` }));
  expect(getMostValuedCustomers(many).map(({ client }) => client)).toStrictEqual([
    "Client 6",
    "Client 5",
    "Client 4",
    "Client 3",
    "Client 2"
  ]);
});

test("Currency popularity is zero without loans", () => {
  expect(calculatePopularCurrency([])).toStrictEqual([
    ["USD", 0],
    ["UGX", 0],
    ["EUR", 0]
  ]);
});

describe("Monthly revenue", () => {
  const loan = (monthsAgo, months, interestAmount) => ({
    rate: "5%",
    months,
    interestAmount,
    dateDisbursed: dayjs().subtract(monthsAgo, "month").format("YYYY-MM-DD")
  });

  test("spreads interest over the months it was earned in", () => {
    expect(calculateRevenuePerMonth([loan(3, 3, "$300.00")])).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 100, 100]);
  });

  test("adds loans together and covers at most the past year", () => {
    const revenue = calculateRevenuePerMonth([loan(24, 24, "$2,400.00"), loan(1, 1, "$50.00")]);
    expect(revenue).toEqual([...Array(11).fill(100), 150]);
  });

  test("ignores loans that have not completed a month", () => {
    expect(calculateRevenuePerMonth([loan(0, 0, "$0.00")])).toEqual(Array(12).fill(0));
  });
});
