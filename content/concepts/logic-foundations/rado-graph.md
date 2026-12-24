---
title: 라도 그래프
title_en: The Rado graph
aliases: [Rado graph, random countable graph, 이진 자리로 만든 그래프, 가산 무작위 그래프]
kind: definition
field: logic-foundations
msc: ["05C63", "03C15"]
level: undergrad
summary: 꼭짓점이 0 이상인 정수이고, x < y 일 때 y 를 이진법으로 쓴 2^x 의 자리가 1 이면 x 와 y 를 잇는 그래프를 라도 그래프라 한다. 서로소인 유한 집합 U, W 가 주어지면 U 의 원소마다의 2^u 를 더하고 큰 거듭제곱 2^M 을 하나 더 더한 수가 U 의 모든 원소와 인접하고 W 의 어느 원소와도 인접하지 않으므로, 이 그래프에서는 확장 공리가 모두 참이다.
requires: [structure-for-a-language, satisfaction-depends-on-free-variables, validity-and-entailment-first-order, orders-and-graphs-as-structures, extension-axioms-for-graphs, countable-graph, countably-infinite-set, finite-set, set-operations, division-theorem, even-and-odd, mathematical-induction, power-of-a-real-number, sum-over-a-finite-set, function]
sources:
  - ref: cameron-random-graph
    loc: "1.2 Some constructions 절, Theorem 2 와 그 증명, 그 다음 문단, p.3; 1.1 Introduction 절, Theorem 1, p.1, Fact 1 의 증명과 그 다음 문단, p.2"
    checked: original
    note: "출처는 꼭짓점이 ℕ 이고, y 를 밑 2 로 쓴 x 번째 자리가 1 이거나 그 반대일 때 x 와 y 가 인접하는 그래프로 이 그래프를 적고, 라도(Rado)가 준 기술이라고 한다. ℕ 의 유한 부분집합 {a₁, …, a_n}을 2^{a₁} + ⋯ + 2^{a_n} 으로 적는 부호화에서 이끌어 낸다. (4)의 2^M 을 더한 수에 해당하는 것은 Theorem 2 의 증명에서 집합 z = {u₁, …, u_m, x}이고 x = {v₁, …, v_n}이다. 출처의 R 은 가산 그래프를 변의 확률 1/2 로 무작위로 뽑으면 확률 1 로 동형이 되는 그래프로 소개된다(Theorem 1, p.1). 이 항목은 이진 자리의 그래프 하나를 라도 그래프라 부르고 확률은 쓰지 않는다. 출처는 이어서 4 로 나눈 나머지가 1 인 소수 사이에서 한쪽이 다른 쪽을 법으로 이차잉여일 때 잇는 그래프도 같은 그래프라고 적는다(p.3)."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, Proposition 과 그 증명, relational.tex:261–267; 같은 절, Exercise ex_RGnonfiniteaxiom, relational.tex:336–341"
    checked: original
    note: "출처는 확장 공리의 모형이 있다는 것을, 자연수 위에서 n 번째 소수가 m 을 나누거나 m 번째 소수가 n 을 나눌 때 n 과 m 을 잇는 다른 관계로 보인다. 연습문제에서는 유전적으로 유한한 집합 사이에서 한쪽이 다른 쪽의 원소일 때 잇는 그래프를 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
구조는 [[structure-for-a-language|L-구조]]의 것이고, 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 만족가능은 [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 것이다. 그래프의 언어와 $(V, E)$가 주는 $L_{\mathrm{gr}}$-구조는 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 것이고, 가산 그래프는 [[countable-graph|가산 그래프]]의 것이며, $(U, W)$에 맞는 꼭짓점과 $T_{\mathrm{rg}}$는 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 것이다. 거듭제곱 $2^x$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, $\sum_{a \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이며, 유한집합은 [[finite-set|유한집합]]의 것이다. $0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0}$으로 쓴다.

**이진 자리.** $x, y \in \mathbb{Z}_{\ge 0}$이라 하자. [[division-theorem|나눗셈 정리]]에 의해 $y = 2^x q + b$, $0 \le b < 2^x$인 정수 $q$, $b$가 정확히 한 쌍 있다. $q$가 [[even-and-odd|홀수]]일 때, 곧
$$
\begin{gathered}
y = 2^x (2a + 1) + b, \\
0 \le b < 2^x
\end{gathered}
$$
인 정수 $a$, $b$가 있을 때 **$y$의 $2^x$ 자리가 $1$이다**라 하고, 그렇지 않을 때 $y$의 $2^x$ 자리가 $0$이라 한다.

**라도 그래프.** 꼭짓점 집합이 $\mathbb{Z}_{\ge 0}$이고 변 집합이
$$
\begin{aligned}
E_{\mathrm{Ra}} = \{\{x, y\} :\ &x, y \in \mathbb{Z}_{\ge 0},\ x < y, \\
&y\text{의 } 2^x \text{ 자리가 } 1\}
\end{aligned}
$$
인 가산 그래프 $(\mathbb{Z}_{\ge 0}, E_{\mathrm{Ra}})$를 **라도 그래프**(Rado graph)라 하고, 이것이 주는 $L_{\mathrm{gr}}$-구조를 $\mathfrak{G}_{\mathrm{Ra}}$로 쓴다.

다음이 성립한다.

1. (자리는 수보다 작다) $x, y \in \mathbb{Z}_{\ge 0}$이고 $y$의 $2^x$ 자리가 $1$이면 $2^x \le y$이고 $x < y$이다.
2. (거듭제곱의 합의 자리) $A$가 $\mathbb{Z}_{\ge 0}$의 유한 부분집합이고 $y = \sum_{a \in A} 2^a$이라 하자. $x \in \mathbb{Z}_{\ge 0}$에 대하여 $y$의 $2^x$ 자리가 $1$인 것은 정확히 $x \in A$일 때이다.
3. (인접) $x, y \in \mathbb{Z}_{\ge 0}$이라 하자. $x < y$이면, $x$와 $y$가 라도 그래프에서 인접하는 것은 정확히 $y$의 $2^x$ 자리가 $1$일 때이다. $x$와 $y$의 크기와 관계없이, 둘이 인접하는 것은 정확히 $y$의 $2^x$ 자리가 $1$이거나 $x$의 $2^y$ 자리가 $1$일 때이다.
4. (맞는 꼭짓점의 식) $U$, $W$가 $\mathbb{Z}_{\ge 0}$의 서로소인 유한 부분집합이고, $M \in \mathbb{Z}_{\ge 0}$이 $U \cup W$의 모든 원소보다 크다고 하자. 그러면
   $$
   z = 2^M + \sum_{u \in U} 2^u
   $$
   은 라도 그래프에서 $(U, W)$에 맞는 꼭짓점이고 $z > M$이다.
5. (확장 공리의 모형) $\mathfrak{G}_{\mathrm{Ra}} \models T_{\mathrm{rg}}$이다. 특히 $T_{\mathrm{rg}}$는 만족가능하고, 정의역이 가산 무한인 모형을 갖는다.
:::

:::english
We write $\mathbb{Z}_{\ge 0}$ for the set of integers $\ge 0$.

**Binary digits.** Let $x, y \in \mathbb{Z}_{\ge 0}$. By the division theorem there is exactly one pair of integers $q$, $b$ with $y = 2^x q + b$ and $0 \le b < 2^x$. We say that **the $2^x$ digit of $y$ is $1$** if $q$ is odd, that is, if $y = 2^x(2a + 1) + b$ with $0 \le b < 2^x$ for some integers $a$, $b$; otherwise the $2^x$ digit of $y$ is $0$.

**The Rado graph.** The countable graph $(\mathbb{Z}_{\ge 0}, E_{\mathrm{Ra}})$ with
$$
\begin{aligned}
E_{\mathrm{Ra}} = \{\{x, y\} :\ &x, y \in \mathbb{Z}_{\ge 0},\ x < y, \\
&\text{the } 2^x \text{ digit of } y \text{ is } 1\}
\end{aligned}
$$
is called the **Rado graph**, and the $L_{\mathrm{gr}}$-structure it gives is denoted by $\mathfrak{G}_{\mathrm{Ra}}$.

The following hold.

1. (Digits are smaller than the number) If $x, y \in \mathbb{Z}_{\ge 0}$ and the $2^x$ digit of $y$ is $1$, then $2^x \le y$ and $x < y$.
2. (Digits of a sum of powers) Let $A$ be a finite subset of $\mathbb{Z}_{\ge 0}$ and $y = \sum_{a \in A} 2^a$. For $x \in \mathbb{Z}_{\ge 0}$, the $2^x$ digit of $y$ is $1$ if and only if $x \in A$.
3. (Adjacency) Let $x, y \in \mathbb{Z}_{\ge 0}$. If $x < y$, then $x$ and $y$ are adjacent in the Rado graph if and only if the $2^x$ digit of $y$ is $1$. Regardless of which is larger, they are adjacent if and only if the $2^x$ digit of $y$ is $1$ or the $2^y$ digit of $x$ is $1$.
4. (A formula for a correctly joined vertex) Let $U$ and $W$ be disjoint finite subsets of $\mathbb{Z}_{\ge 0}$, and let $M \in \mathbb{Z}_{\ge 0}$ be larger than every element of $U \cup W$. Then $z = 2^M + \sum_{u \in U} 2^u$ is correctly joined to $(U, W)$ in the Rado graph, and $z > M$.
5. (A model of the extension axioms) $\mathfrak{G}_{\mathrm{Ra}} \models T_{\mathrm{rg}}$. In particular $T_{\mathrm{rg}}$ is satisfiable and has a model with countably infinite domain.
:::

## 직관

수 하나를 이진법으로 쓰면 어느 자리가 $1$인지가 유한집합 하나를 적어 둔 것과 같습니다. $21 = 16 + 4 + 1$은 집합 $\{0, 2, 4\}$를 적은 수입니다. 라도 그래프에서는 꼭짓점 $y$가 자기보다 작은 꼭짓점 가운데 누구와 친한지를 자기 이름에 적고 있습니다. $21$은 $0$, $2$, $4$와 인접하고, $1$, $3$이나 $5$부터 $20$까지의 수와는 인접하지 않습니다.

그래서 주문에 맞는 꼭짓점을 찾는 일이 이름을 쓰는 일이 됩니다. $U$의 원소를 자리로 갖는 수를 쓰면 됩니다. 다만 그 수가 $U \cup W$의 원소보다 커야 합니다. $z$보다 큰 꼭짓점과의 사이는 $z$의 이름이 아니라 그 꼭짓점의 이름에 적혀 있기 때문입니다. 높은 자리 $2^M$을 하나 더하는 것이 그 일을 합니다.

## 성질의 증명

:::proof
**(1)** $y = 2^x(2a + 1) + b$이고 $0 \le b < 2^x$이라 하자. $a \le -1$이면 $2a + 1 \le -1$이므로 $y \le -2^x + b < 0$이 되어 $y \ge 0$에 어긋난다. 그래서 $a \ge 0$이고 $y \ge 2^x$이다. $x$에 대한 귀납법으로 $x < 2^x$이다. $0 < 1$이고, $x < 2^x$이면 $x + 1 \le 2^x < 2^{x+1}$이다. 따라서 $x < y$이다.

**(2)** $A$를 $x$보다 작은 원소, $x$, $x$보다 큰 원소로 나누어 $A_1 = \{a \in A : a < x\}$, $A_2 = \{a \in A : a > x\}$로 두고, $x \in A$이면 $\varepsilon = 1$, $x \notin A$이면 $\varepsilon = 0$이라 하자. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해
$$
y = \sum_{a \in A_1} 2^a + \varepsilon\, 2^x + \sum_{a \in A_2} 2^a
$$
이다. $a \in A_2$이면 $2^a = 2^{x+1} \cdot 2^{a - x - 1}$이므로 셋째 항은 $c = \sum_{a \in A_2} 2^{a - x - 1}$로 두면 $2^{x+1} c$이고, $c$는 정수이다. 첫째 항을 $b$라 하자. 같은 항목의 (5)의 (iii)에 의해 $0 \le b \le \sum_{i=0}^{x-1} 2^i$이고, $x$에 대한 귀납법으로 $\sum_{i=0}^{x-1} 2^i = 2^x - 1$이다. 그래서 $b$는 $0 \le b < 2^x$인 정수이고
$$
y = 2^x (2c + \varepsilon) + b
$$
이다. 나눗셈 정리의 유일성에 의해 $y$를 $2^x$으로 나눈 몫은 $2c + \varepsilon$이고, 이것이 홀수인 것은 정확히 $\varepsilon = 1$, 곧 $x \in A$일 때이다.

**(3)** $x < y$이고 $\{x, y\} \in E_{\mathrm{Ra}}$이면 $\{x, y\} = \{x', y'\}$, $x' < y'$이고 $y'$의 $2^{x'}$ 자리가 $1$인 $x'$, $y'$이 있다. $x < y$이므로 $x' = x$, $y' = y$이다. 거꾸로는 정의이다. 둘째 문장에서 $x < y$이면 (1)에 의해 $x$의 $2^y$ 자리는 $1$이 아니므로 첫째 문장과 같은 말이고, $y < x$이면 $x$와 $y$를 바꾼 것이다. $x = y$이면 (1)에 의해 두 자리가 모두 $1$이 아니고, $x$는 자신과 인접하지 않는다.

**(4)** $M \notin U$이므로 유한집합 위의 합의 (5)의 (i)에 의해 $z = \sum_{a \in U \cup \{M\}} 2^a$이다. (1)의 증명에서 보인 부등식에 의해 $z \ge 2^M > M$이고, $U \cup W$의 모든 원소는 $M$보다 작으므로 $z$보다 작다. 특히 $z \notin U \cup W$이다. $v \in U \cup W$라 하자. $v < z$이므로 (3)에 의해 $v$와 $z$가 인접하는 것은 정확히 $z$의 $2^v$ 자리가 $1$일 때이고, (2)에 의해 정확히 $v \in U \cup \{M\}$일 때이다. $v \ne M$이므로 이것은 $v \in U$와 같다. $U \cap W = \emptyset$이므로 $z$는 $U$의 모든 원소와 인접하고 $W$의 어느 원소와도 인접하지 않는다.

**(5)** $(\mathbb{Z}_{\ge 0}, E_{\mathrm{Ra}})$는 가산 그래프이므로 [[orders-and-graphs-as-structures|순서와 그래프를 구조로 보기]]의 (2)에 의해 $\mathfrak{G}_{\mathrm{Ra}} \models T_{\mathrm{gr}}$이다. $U$, $W$가 서로소인 유한 부분집합이면 $U \cup W$의 모든 원소보다 큰 정수 $M \ge 0$이 있다. $U \cup W = \emptyset$이면 $M = 0$으로 두고, 아니면 $M = 1 + \sum_{v \in U \cup W} v$로 두면 된다. (4)에 의해 $(U, W)$에 맞는 꼭짓점이 있으므로 [[extension-axioms-for-graphs|그래프의 확장 공리]]의 (1)에 의해 모든 $\mathrm{Ext}_{m,n}$이 참이다. $n$에 $n - 1$을 대응시키는 함수 $\mathbb{N} \to \mathbb{Z}_{\ge 0}$은 전단사이므로 $\mathbb{Z}_{\ge 0}$은 [[countably-infinite-set|가산 무한 집합]]이다.
:::

## 예시와 반례

:::example[작은 꼭짓점 사이의 변]
$1 = 2^0$, $2 = 2^1$, $3 = 2^0 + 2^1$, $4 = 2^2$, $5 = 2^0 + 2^2$입니다. 그래서 $0$부터 $5$까지의 꼭짓점 사이의 변은
$$
\begin{gathered}
\{0, 1\},\ \{1, 2\},\ \{0, 3\},\ \{1, 3\}, \\
\{2, 4\},\ \{0, 5\},\ \{2, 5\}
\end{gathered}
$$
의 일곱 개입니다. $0$과 인접한 꼭짓점은 정확히 홀수입니다. $1$과 인접한 꼭짓점은 $0$과, $4$로 나눈 나머지가 $2$나 $3$인 수입니다.
:::

:::example[맞는 꼭짓점 하나를 셈하기]
$U = \{0, 2\}$, $W = \{1, 3\}$이라 합시다. $M = 4$로 잡으면 $z = 16 + 1 + 4 = 21$이고, $21$은 $0$, $2$와 인접하고 $1$, $3$과 인접하지 않습니다. $M = 5$로 잡으면 $z = 37$이고 이것도 맞습니다. $M$을 바꿀 때마다 다른 꼭짓점이 나옵니다.
:::

:::counterexample[높은 자리를 더하지 않은 수]
$U = \{0\}$, $W = \{1\}$에서 $2^M$을 더하지 않고 $z = 2^0 = 1$로 두면 $z$는 $W$의 원소입니다. $U = \{0\}$, $W = \{3\}$에서는 $z = 1$이 $U \cup W$에 들지 않지만, $3 = 2^0 + 2^1$의 $2^1$ 자리가 $1$이어서 $1$과 $3$은 인접합니다. $z$보다 큰 꼭짓점과의 사이는 $z$의 자리로 정해지지 않습니다.
:::

:::counterexample[처음 몇 개의 꼭짓점만 남긴 그래프]
$0$부터 $7$까지의 꼭짓점과 그 사이의 변만 남기면 $\mathrm{Ext}_{1,1}$이 거짓이 됩니다. $4$의 이웃은 여기서 $2$뿐이고 $5$의 이웃은 $0$과 $2$이므로, $4$와 인접하고 $5$와 인접하지 않은 꼭짓점이 없습니다. 전체 그래프에서는 (4)에서 $M = 6$으로 둔 $64 + 16 = 80$이 그런 꼭짓점입니다.
:::

## 확인 질문

:::check[$U = W = \emptyset$이면 (4)는 무엇을 말하는가?]
모든 $M \ge 0$이 조건을 만족하고 $z = 2^M$입니다. 어느 꼭짓점과도 조건이 없으므로 아무 꼭짓점이나 맞는데, 식은 그 가운데 하나를 줍니다. $M = 0$이면 $z = 1 > 0$입니다.
:::

:::check[꼭짓점 $100$보다 작은 꼭짓점 가운데 $100$과 인접한 것은 무엇인가?]
$100 = 64 + 32 + 4 = 2^6 + 2^5 + 2^2$이므로 (2)와 (3)에 의해 $2$, $5$, $6$입니다. $100$보다 큰 꼭짓점 가운데에도 $100$과 인접한 것은 많고, 가장 작은 것은 $2^{100}$입니다.
:::

:::check[라도 그래프의 두 꼭짓점 $0$과 $2$를 잇는 걸음 가운데 길이가 $2$인 것이 있는가?]
있습니다. $1$은 $0$과도 $2$와도 인접합니다. $1$이 아닌 것을 찾고 싶으면 (4)를 $U = \{0, 2\}$, $W = \emptyset$, $M = 3$에 쓰면 됩니다. $z = 8 + 1 + 4 = 13$이 두 꼭짓점과 모두 인접합니다.
:::
