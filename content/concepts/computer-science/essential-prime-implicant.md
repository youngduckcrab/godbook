---
title: 꼭 필요한 주항
title_en: Essential Prime Implicants
aliases: [필수 주항, 본질적 주항, essential prime implicant]
kind: theorem
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 어떤 점을 혼자서 덮는 주항은 최소식에 반드시 들어간다. 그런 주항을 먼저 넣으면 남은 점만 덮으면 되고, 그것만으로 모든 점이 덮이면 최소식은 하나뿐이다. 그런 주항이 하나도 없고 최소식이 둘인 함수도 있다.
requires: [disjoint-union-count, function, number-of-elements-is-unique, set, set-operations, subset, sum-over-a-finite-set, well-ordering-principle, boolean-function, boolean-term-and-implicant, prime-implicant, minimal-sum-of-products, minimal-expressions-use-prime-implicants]
proof: full
sources:
  - ref: udovenko-denseqmc
    loc: "1절 Introduction, 소절 The Quine-McCluskey method, 둘째 단계, PDF 2쪽"
    checked: original
    note: "출처는 주항 가운데에서 목적에 맞는 부분집합을 고르는 둘째 단계를 집합 덮기 문제로 적는다. 꼭 필요한 주항이라는 말은 영어의 essential prime implicant 를 옮긴 것이고 이 용어는 출처에 나오지 않는다. (1)–(5)와 그 증명은 이 사이트가 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$는 $n$변수 [[boolean-function|불 함수]]이다. $Q(s)$는 [[boolean-term-and-implicant|곱항과 함축항]], 주항은 [[prime-implicant|주항]], 곱의 합과 비용, 최소식은 [[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 것이다. 비용은 항의 수를 먼저, 글자 수를 다음에 견준다.

$f$의 주항 $s$가 **꼭 필요한 주항**(essential prime implicant)인 것은 정확히, $a \in Q(s)$이고 $s$ 말고는 $a \in Q(t)$인 $f$의 주항 $t$가 없는 점 $a$가 있을 때이다. $f$의 꼭 필요한 주항 전체의 집합을 $N$이라 하고, $f^{-1}(\{1\})$의 점 가운데 $N$의 어느 항의 부분정육면체에도 들지 않는 점 전체의 집합을 $U$라 하자.

1. (반드시 들어간다) $f$를 나타내고 항이 모두 주항인 곱의 합은 $N$을 부분집합으로 갖는다. 특히 $f$의 모든 최소식은 $N$을 부분집합으로 갖는다.
2. (빼 보기) $f$의 주항 $s$가 꼭 필요한 주항인 것은 정확히, $f$의 주항 전체의 집합에서 $s$만 뺀 것이 $f$를 나타내지 않을 때이다.
3. (남은 점만 덮기) $N$에 속하지 않는 주항들의 집합 $M$ 가운데 $U$의 점이 저마다 $M$의 어떤 항의 부분정육면체에 드는 것들을 생각하자. 그 가운데 비용이 가장 작은 $M$마다 $N \cup M$은 $f$의 최소식이고, $f$의 최소식은 모두 이런 꼴이다.
4. (모두 덮이면 하나뿐) $U = \emptyset$이면 $f$의 최소식은 $N$ 하나뿐이다.
5. (하나도 없는 함수) 값이 $0$인 점이 $000$과 $111$뿐인 3변수 불 함수에는 꼭 필요한 주항이 없다. 이 함수의 주항은 여섯 개이고, 최소식은 정확히 두 개이며 비용은 $(3, 6)$이다.
:::

:::english
Let $n$ be a natural number and $f$ a Boolean function of $n$ variables. The sets $Q(s)$, prime implicants, sums of products, costs and minimal expressions are as defined earlier. Costs are compared first by the number of terms and then by the number of literals.

A prime implicant $s$ of $f$ is an **essential prime implicant** exactly when there is a point $a \in Q(s)$ such that no prime implicant $t$ of $f$ other than $s$ satisfies $a \in Q(t)$. Let $N$ be the set of all essential prime implicants of $f$, and let $U$ be the set of all points of $f^{-1}(\{1\})$ that lie in the subcube of no term of $N$.

1. (They must occur) Every sum of products that represents $f$ and has only prime implicants as terms contains $N$ as a subset. In particular every minimal expression of $f$ contains $N$ as a subset.
2. (Testing by removal) A prime implicant $s$ of $f$ is essential exactly when the set of all prime implicants of $f$ with only $s$ removed does not represent $f$.
3. (Covering only what remains) Consider the sets $M$ of prime implicants not belonging to $N$ such that every point of $U$ lies in the subcube of some term of $M$. For each such $M$ of smallest cost, $N \cup M$ is a minimal expression of $f$, and every minimal expression of $f$ has this form.
4. (Only one if all is covered) If $U = \emptyset$, then $N$ is the only minimal expression of $f$.
5. (A function with none) The Boolean function of three variables whose value is $0$ only at the points $000$ and $111$ has no essential prime implicant. It has six prime implicants and exactly two minimal expressions, each of cost $(3, 6)$.
:::

## 직관

여러 사람이 나누어 당번을 서는 달력을 생각합시다. 어떤 날에 올 수 있는 사람이 한 명뿐이면, 그 사람은 누가 짜더라도 당번표에 들어갑니다. 먼저 그런 사람들을 모두 적고, 그들이 맡은 날을 지운 다음, 남은 날만 고민하면 됩니다. 날이 점이고 사람이 주항입니다. 혼자서 어떤 점을 덮는 주항이 꼭 필요한 주항입니다.

(3)은 이 순서가 손해를 부르지 않는다고 말합니다. 꼭 필요한 주항은 어차피 내야 하는 값이므로 비용에서 떼어 놓고, 남은 점을 가장 싸게 덮으면 전체도 가장 쌉니다.

(5)는 이 방법만으로 늘 끝나지는 않는다는 본보기입니다. 여섯 점을 한 자리씩만 바꾸어 가며 둥글게 늘어놓을 수 있습니다.
$$
\begin{aligned}
&001,\ 011,\ 010, \\
&110,\ 100,\ 101
\end{aligned}
$$
마지막 $101$ 다음은 다시 $001$입니다. 이웃한 두 점이 주항 하나씩이라, 어느 점이나 주항 두 개가 덮습니다. 여섯 점을 이웃끼리 셋으로 묶는 방법은 홀수째 자리에서 시작하느냐 짝수째 자리에서 시작하느냐의 두 가지이고, 그것이 두 최소식입니다.

## 증명

:::idea
어떤 점을 혼자 덮는 주항을 빼면 그 점을 덮을 것이 없습니다. 비용은 $N$의 것과 나머지의 것을 더한 것이므로, 나머지의 비용만 줄이면 됩니다.
:::

:::hint
(3)에서는 $f$를 나타내고 주항으로만 된 식 $E$를 $N$과 $E - N$으로 나누세요. $E - N$이 덮어야 하는 점은 무엇입니까?
:::

:::hint
(5)에서는 주항 하나가 점을 몇 개 덮는지를 세면 항이 적어도 몇 개 필요한지 알 수 있습니다.
:::

:::proof
주항은 함축항이므로, 주항으로만 된 곱의 합이 $f$를 나타내는 것은 정확히 $f^{-1}(\{1\})$의 점이 저마다 그 곱의 합의 어떤 항의 부분정육면체에 들 때이다. 이때 그 항이 점을 **덮는다**고 하자.

**(1)** $E$가 $f$를 나타내고 항이 모두 주항이라 하자. $s \in N$이면 $s$ 말고는 어떤 주항도 덮지 않는 점 $a \in Q(s)$가 있다. $Q(s) \subseteq f^{-1}(\{1\})$이므로 $f(a) = 1$이고, $a$를 덮는 항이 $E$에 있으며 그것은 주항이므로 $s$이다. 따라서 $s \in E$이다. 최소식의 항은 [[minimal-expressions-use-prime-implicants|최소식은 주항으로만 이루어진다]]의 (2)에 의해 모두 주항이므로 둘째 문장이 따라 나온다.

**(2)** $f$의 주항 전체의 집합을 $P$라 하자. $P - \{s\}$가 $f$를 나타내지 않는 것은 정확히 $f(a) = 1$이면서 $P - \{s\}$의 어느 항도 덮지 않는 점 $a$가 있을 때이다. [[prime-implicant|주항]]의 (3)에 의해 $P$는 그런 $a$를 덮으므로 $a \in Q(s)$이고, $a$를 덮는 주항은 $s$뿐이다. 거꾸로 $a \in Q(s)$이고 $a$를 덮는 주항이 $s$뿐이면 $f(a) = 1$이고 $P - \{s\}$의 어느 항도 $a$를 덮지 않는다. 따라서 이 조건은 $s$가 꼭 필요한 주항이라는 것과 같다.

**(3)** $f$를 나타내고 항이 모두 주항인 곱의 합 전체의 집합을 $\mathcal{P}$, $N$에 속하지 않는 주항들의 집합으로서 $U$의 점을 모두 덮는 것 전체의 집합을 $\mathcal{M}$이라 하자. $M \in \mathcal{M}$이면 $f^{-1}(\{1\})$의 점은 $N$의 항이 덮거나 $U$에 속하여 $M$의 항이 덮으므로 $N \cup M \in \mathcal{P}$이다. 거꾸로 $E \in \mathcal{P}$이면 (1)에 의해 $N \subseteq E$이고, $U$의 점은 $E$의 항이 덮지만 $N$의 항은 덮지 않으므로 $M = E - N$의 항이 덮는다. 따라서 $M \in \mathcal{M}$이고 $E = N \cup M$이다. 이렇게 $\mathcal{M}$의 원소 $M$과 $\mathcal{P}$의 원소 $N \cup M$이 하나씩 짝지어진다.

$N$과 $M$은 공통 원소가 없으므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해
$$
\begin{aligned}
\lvert N \cup M \rvert &= \lvert N \rvert + \lvert M \rvert, \\
\ell(N \cup M) &= \ell(N) + \ell(M)
\end{aligned}
$$
이다. 양변에 같은 정수를 더하거나 빼도 등식과 부등식이 유지되므로([[well-ordering-principle|정렬 원리]]의 (Z7)), $M, M' \in \mathcal{M}$일 때 $M$이 $M'$보다 싼 것은 정확히 $N \cup M$이 $N \cup M'$보다 쌀 때이다. 따라서 $\mathcal{M}$에서 비용이 가장 작은 것은 $\mathcal{P}$에서 그것보다 싼 것이 없는 것과 짝지어지고, 뒤의 것은 [[minimal-expressions-use-prime-implicants|최소식은 주항으로만 이루어진다]]의 (4)에 의해 정확히 $f$의 최소식이다.

**(4)** $U = \emptyset$이면 $\emptyset \in \mathcal{M}$이고 그 비용은 $(0, 0)$이다. 비용이 $(0, 0)$인 것은 $\emptyset$뿐이므로 (3)에 의해 최소식은 $N \cup \emptyset = N$뿐이다.

**(5)** 값이 $1$인 점은 $c_1 = 001$, $c_2 = 011$, $c_3 = 010$, $c_4 = 110$, $c_5 = 100$, $c_6 = 101$이다. 여섯 점 가운데 한 자리만 다른 두 점은 $c_1$과 $c_2$, $c_2$와 $c_3$, $c_3$과 $c_4$, $c_4$와 $c_5$, $c_5$와 $c_6$, $c_6$과 $c_1$의 여섯 쌍이다. 실제로 $1$이 하나인 점 $c_1, c_3, c_5$끼리는 두 자리가 다르고, $1$이 둘인 점 $c_2, c_4, c_6$끼리도 두 자리가 다르며, $c_1$과 $c_4$, $c_2$와 $c_5$, $c_3$과 $c_6$은 세 자리가 다르다. 그러므로 [[boolean-term-and-implicant|곱항과 함축항]]의 (3)에 의해 ${*}$가 하나인 함축항은 이 쌍들을 합친
$$
\begin{aligned}
&0{*}1,\quad 01{*},\quad {*}10, \\
&1{*}0,\quad 10{*},\quad {*}01
\end{aligned}
$$
의 여섯 개이다(차례로 $c_1 c_2$, $c_2 c_3$, $c_3 c_4$, $c_4 c_5$, $c_5 c_6$, $c_6 c_1$을 덮는다). ${*}$가 둘 이상인 함축항은 없다. 글자가 하나인 항은 $000$과 $111$ 가운데 하나를 덮고, 글자가 없는 항은 모든 점을 덮기 때문이다. 점은 저마다 위의 여섯 항 가운데 하나로 넓힐 수 있으므로 주항이 아니고, 여섯 항은 글자를 지우면 함축항이 아니므로 [[prime-implicant|주항]]의 (1)에 의해 주항이다. 따라서 주항은 이 여섯 개이다.

점 $c_i$마다 그것을 덮는 주항이 정확히 두 개이므로 꼭 필요한 주항은 없다.

주항 하나는 점을 $2$개 덮으므로 여섯 점을 덮으려면 주항이 적어도 $3$개 필요하고, $3$개로 덮으면 어느 점도 두 번 덮이지 않는다. 주항 $3$개로 덮었다고 하자. $c_1$을 덮는 항은 $0{*}1$이거나 ${*}01$이다. $0{*}1$이면 $c_1$과 $c_2$가 덮였으므로 $c_3$은 ${*}10$이 덮고, 그러면 $c_4$가 덮였으므로 $c_5$는 $10{*}$이 덮는다. ${*}01$이면 $c_6$과 $c_1$이 덮였으므로 $c_2$는 $01{*}$이 덮고, $c_3$이 덮였으므로 $c_4$는 $1{*}0$이 덮는다. 따라서 주항 $3$개로 덮는 방법은
$$
\begin{aligned}
&\{0{*}1, {*}10, 10{*}\}, \\
&\{{*}01, 01{*}, 1{*}0\}
\end{aligned}
$$
의 둘뿐이고, 둘 다 여섯 점을 모두 덮으며 비용은 $(3, 6)$으로 같다. [[minimal-expressions-use-prime-implicants|최소식은 주항으로만 이루어진다]]의 (4)에 의해 최소식은 정확히 이 둘이다.
:::

## 예시와 반례

:::example[꼭 필요한 주항으로 끝나는 경우]
다수결 함수의 주항은 ${*}11$, $1{*}1$, $11{*}$입니다. 점 $011$은 첫째만, $101$은 둘째만, $110$은 셋째만 덮습니다. 셋이 모두 꼭 필요한 주항이고 셋이면 네 점이 모두 덮이므로, (4)에 의해 최소식은 $\{{*}11, 1{*}1, 11{*}\}$ 하나뿐입니다. 비용은 $(3, 6)$입니다.
:::

:::example[남은 점에서 고를 것이 여럿인 경우]
값이 $1$인 점의 번호(이진수로 읽은 수)가 $0, 2, 4, 5, 6, 8, 9, 10, 13$인 4변수 함수의 주항은 다음 여섯입니다.

| 주항 | 덮는 점의 번호 |
|---|---|
| $0{*}{*}0$ | $0, 2, 4, 6$ |
| ${*}0{*}0$ | $0, 2, 8, 10$ |
| $010{*}$ | $4, 5$ |
| ${*}101$ | $5, 13$ |
| $1{*}01$ | $9, 13$ |
| $100{*}$ | $8, 9$ |

$6$은 첫째만, $10$은 둘째만 덮으므로 두 항은 꼭 필요합니다. 나머지 점은 모두 두 항 이상이 덮으므로 $N = \{0{*}{*}0, {*}0{*}0\}$입니다. 남은 점은 $U = \{5, 9, 13\}$입니다. 남은 네 항은 $U$의 점을 차례로 $5$ / $5, 13$ / $9, 13$ / $9$만큼 덮습니다. 하나로는 세 점을 덮지 못하고, 둘로 덮는 방법은
$$
\begin{aligned}
&\{010{*}, 1{*}01\}, \\
&\{{*}101, 1{*}01\}, \\
&\{{*}101, 100{*}\}
\end{aligned}
$$
의 세 가지입니다. 글자 수는 모두 $6$으로 같습니다. 따라서 (3)에 의해 최소식은 셋이고 비용은 모두 $(2 + 2, 4 + 6) = (4, 10)$입니다.
:::

:::counterexample[어느 항도 뺄 수 없지만 최소식이 아닌 식]
(5)의 함수를 $\{{*}01, {*}10, 0{*}1, 1{*}0\}$으로 나타냅시다. 덮는 점은 차례로 $001, 101$ / $010, 110$ / $001, 011$ / $100, 110$이고 여섯 점이 모두 나옵니다. 항을 하나라도 빼면 차례로 $101$, $010$, $011$, $100$이 덮이지 않습니다. 그러니 군더더기인 항은 없습니다. 그런데 항이 넷이므로 최소식이 아닙니다.

뺄 것이 없다는 것과 가장 싸다는 것은 다릅니다. 항을 하나씩 빼 보다가 더 뺄 수 없어 멈춘 식이 최소식이라고 믿으면 안 됩니다.
:::

## 확인 질문

:::check[$f = (x_1 \wedge x_2) \vee (x_1' \wedge x_3)$의 주항 $11{*}$, $0{*}1$, ${*}11$ 가운데 꼭 필요한 것은 무엇인가?]
$11{*}$은 $110$과 $111$, $0{*}1$은 $001$과 $011$, ${*}11$은 $011$과 $111$을 덮습니다. $110$은 첫째만, $001$은 둘째만 덮으므로 이 둘이 꼭 필요합니다. ${*}11$이 덮는 두 점은 다른 항도 덮으므로 셋째는 꼭 필요하지 않습니다. 둘이면 네 점이 모두 덮이므로 (4)에 의해 최소식은 $\{11{*}, 0{*}1\}$ 하나입니다.
:::

:::check[꼭 필요하지 않은 주항이 최소식에 들어갈 수 있는가?]
있습니다. (5)의 함수에는 꼭 필요한 주항이 하나도 없지만 최소식은 주항 세 개로 되어 있습니다. 꼭 필요하다는 것은 모든 최소식에 들어간다는 것을 보장할 뿐, 꼭 필요하지 않은 것이 빠진다는 뜻은 아닙니다.
:::
