---
title: 최소식은 주항으로만 이루어진다
title_en: Minimal Expressions Consist of Prime Implicants
aliases: [최소식과 주항, 항을 주항으로 바꾸기, minimal sums of products use prime implicants]
kind: theorem
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 곱의 합에서 주항이 아닌 항은 그것을 덮는 주항으로 바꿀 수 있고, 그러면 나타내는 함수는 그대로이면서 식이 싸진다. 그래서 최소식은 주항들만 보고 찾으면 된다.
requires: [disjoint-union-count, function, number-of-elements-is-unique, set, set-operations, subset, sum-over-a-finite-set, well-ordering-principle, boolean-function, boolean-term-and-implicant, prime-implicant, minimal-sum-of-products]
proof: full
sources:
  - ref: udovenko-denseqmc
    loc: "1절 Introduction, 소절 The Quine-McCluskey method 의 두 단계, PDF 1–2쪽; 다수결 함수의 식, PDF 1쪽"
    checked: original
    note: "출처는 먼저 주항을 모두 찾고 그 가운데에서 고르는 두 단계를 적는다. 이 항목의 (1)–(4)와 그 증명은 이 사이트가 적은 것이다. 예시 '다수결의 식을 한 항씩 바꾸기'가 마지막에 이르는 식은 출처가 1절에서 드는 다수결의 식과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$는 $n$변수 [[boolean-function|불 함수]]이다. 부분정육면체 $Q(s)$와 함축항은 [[boolean-term-and-implicant|곱항과 함축항]], 주항은 [[prime-implicant|주항]], 곱의 합과 그 항의 수 $\lvert E \rvert$, 글자 수 $\ell(E)$, 비용, 최소식은 [[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 것이다. 비용은 항의 수를 먼저, 글자 수를 다음에 견준다.

1. (항을 주항으로 바꾸기) 곱의 합 $E$가 $f$를 나타내고 $s \in E$가 $f$의 주항이 아니라 하자. 그러면 $Q(s) \subseteq Q(t)$인 $f$의 주항 $t$가 있고, 그런 모든 $t$에 대하여
   $$
   E^* = (E - \{s\}) \cup \{t\}
   $$
   도 $f$를 나타내며 $\lvert E^* \rvert \le \lvert E \rvert$이고 $\ell(E^*) < \ell(E)$이다. 특히 $E^*$는 $E$보다 싸다.
2. (최소식의 항) $f$의 최소식의 항은 모두 $f$의 주항이다.
3. (항의 수를 늘리지 않고 주항만으로) $f$를 나타내는 모든 곱의 합 $E$에 대하여, $f$를 나타내고 항이 모두 주항이며 항의 수가 $\lvert E \rvert$ 이하인 곱의 합이 있다.
4. (주항 가운데에서 찾기) $f$의 최소식은 정확히, $f$를 나타내고 항이 모두 주항인 곱의 합들 가운데 그것보다 싼 것이 그 안에 없는 것이다.
:::

:::english
Let $n$ be a natural number and $f$ a Boolean function of $n$ variables. Subcubes $Q(s)$, implicants, prime implicants, sums of products, the number of terms $\lvert E \rvert$, the number of literals $\ell(E)$, the cost, and minimal expressions are as defined earlier. Costs are compared first by the number of terms and then by the number of literals.

1. (Replacing a term by a prime implicant) Suppose a sum of products $E$ represents $f$ and $s \in E$ is not a prime implicant of $f$. Then there is a prime implicant $t$ of $f$ with $Q(s) \subseteq Q(t)$, and for every such $t$ the sum of products
   $$
   E^* = (E - \{s\}) \cup \{t\}
   $$
   also represents $f$, with $\lvert E^* \rvert \le \lvert E \rvert$ and $\ell(E^*) < \ell(E)$. In particular $E^*$ is cheaper than $E$.
2. (Terms of minimal expressions) All terms of a minimal expression of $f$ are prime implicants of $f$.
3. (Prime implicants only, without more terms) For every sum of products $E$ representing $f$, there is a sum of products representing $f$ all of whose terms are prime implicants and whose number of terms is at most $\lvert E \rvert$.
4. (Searching among prime implicants) The minimal expressions of $f$ are exactly those sums of products, among the ones that represent $f$ and have only prime implicants as terms, for which none of the latter is cheaper.
:::

## 직관

다수결 함수의 값이 $1$인 점 $011$, $101$, $110$, $111$을 늘어놓은 식에서 출발합시다. 항 $011$은 주항 ${*}11$에 덮입니다. $011$ 대신 ${*}11$을 쓰면 글자가 셋에서 둘로 줄고, 새로 덮는 점 $111$에서도 함수의 값은 $1$이므로 나타내는 함수는 그대로입니다. 손해를 보는 곳이 없습니다.

일반적으로도 그렇습니다. 식은 값이 $1$인 점을 빠짐없이 덮되 값이 $0$인 점은 건드리지 않아야 합니다. 항을 더 큰 것으로 바꾸면 빠지는 점은 생기지 않고, 함축항 안에서만 키우면 $0$인 점을 건드리지도 않습니다. 그러니 끝까지 키운 항, 곧 주항만 쓰는 것이 늘 낫습니다.

(4)는 찾을 범위를 줄여 줍니다. $n$변수 항은 $3^n$개이지만 볼 것은 주항뿐입니다. 이제 할 일은 둘로 나뉩니다. 주항을 모두 구하는 일과, 그 가운데 몇 개를 골라 싸게 덮는 일입니다.

## 증명

:::idea
$s$를 $t$로 바꾸면 $s$가 덮던 점은 $t$가 덮고, $t$가 새로 덮는 점에서도 $f$의 값은 $1$입니다. 글자 수는 $\ell(t) < \ell(s)$이므로 줄어듭니다.
:::

:::hint
$t$가 이미 $E$에 있을 수도 있습니다. 그때 $E^*$의 항의 수는 어떻게 됩니까?
:::

:::hint
(3)에서는 $f$를 나타내고 항의 수가 $\lvert E \rvert$ 이하인 곱의 합 가운데 글자 수가 가장 작은 것을 보세요.
:::

:::proof
**(1)** $s$는 $f$의 함축항이므로([[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 (1)) [[prime-implicant|주항]]의 (2)에 의해 $Q(s) \subseteq Q(t)$인 주항 $t$가 있다. 그런 $t$를 하나 잡자. $s$가 주항이 아니므로 같은 (2)에 의해 $\ell(t) < \ell(s)$이다.

$E^*$가 $f$를 나타낸다: $f(a) = 1$이면 $a \in Q(r)$인 $r \in E$가 있다. $r \ne s$이면 $r \in E^*$이고, $r = s$이면 $a \in Q(s) \subseteq Q(t)$이고 $t \in E^*$이다. 거꾸로 $r \in E^*$이고 $a \in Q(r)$이면, $r \in E$이거나 $r = t$이고 어느 경우에나 $r$은 $f$의 함축항이므로 $f(a) = 1$이다.

비용: $E_0 = E - \{s\}$라 하자. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $\lvert E_0 \rvert = \lvert E \rvert - 1$이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)와 (1)의 (iii)에 의해 $\ell(E_0) = \ell(E) - \ell(s)$이다. $t \in E_0$이면 $E^* = E_0$이므로 $\lvert E^* \rvert = \lvert E \rvert - 1$이고, $\ell(s) > \ell(t) \ge 0$이므로 $\ell(E^*) = \ell(E) - \ell(s) < \ell(E)$이다. $t \notin E_0$이면 $E_0 = E^* - \{t\}$이므로 같은 사실들에 의해 $\lvert E^* \rvert = \lvert E_0 \rvert + 1 = \lvert E \rvert$이고 $\ell(E^*) = \ell(E) - \ell(s) + \ell(t) < \ell(E)$이다. 어느 경우에나 $E^*$는 $E$보다 싸다.

**(2)** $E$가 최소식이고 $s \in E$가 주항이 아니라면 (1)에 의해 $f$를 나타내고 $E$보다 싼 곱의 합이 있다. 이것은 최소식의 정의에 어긋난다.

**(3)** $f$를 나타내고 항의 수가 $\lvert E \rvert$ 이하인 곱의 합들을 생각하자. $E$가 그런 것이므로 이들의 글자 수 전체의 집합은 공집합이 아니고, 글자 수는 $0$ 이상인 정수이다. [[well-ordering-principle|정렬 원리]]의 3에 의해 이들 가운데 글자 수가 가장 작은 것 $D$가 있다. $D$에 주항이 아닌 항이 있으면 (1)에 의해 $f$를 나타내고 항의 수가 $\lvert D \rvert \le \lvert E \rvert$ 이하이며 글자 수가 $\ell(D)$보다 작은 것이 있어 $D$를 잡은 것에 어긋난다. 따라서 $D$의 항은 모두 주항이다.

**(4)** $f$를 나타내고 항이 모두 주항인 곱의 합 전체의 집합을 $\mathcal{P}$라 하자. $E$가 최소식이면 (2)에 의해 $E \in \mathcal{P}$이고, $f$를 나타내는 어떤 곱의 합도 $E$보다 싸지 않으므로 $\mathcal{P}$ 안에도 $E$보다 싼 것이 없다. 거꾸로 $D \in \mathcal{P}$이고 $\mathcal{P}$ 안에 $D$보다 싼 것이 없다고 하자. 최소식 $E$를 하나 잡으면([[minimal-sum-of-products|곱의 합으로 쓴 최소식]]의 (2)) $E \in \mathcal{P}$이므로 $E$는 $D$보다 싸지 않고, $E$가 최소식이므로 $D$도 $E$보다 싸지 않다. 두 비용 가운데 어느 쪽도 싸지 않으면 항의 수가 같고 글자 수도 같다([[well-ordering-principle|정렬 원리]]의 (Z5)). 따라서 $D$의 비용은 $E$의 비용과 같고, 같은 (2)에 의해 $D$는 최소식이다.
:::

## 예시와 반례

:::example[다수결의 식을 한 항씩 바꾸기]
$E = \{011, 101, 110, 111\}$에서 시작해 (1)을 되풀이합니다. 주항은 ${*}11$, $1{*}1$, $11{*}$입니다.

| 바꾼 것 | 식 | 비용 |
|---|---|---|
| 처음 | $\{011, 101, 110, 111\}$ | $(4, 12)$ |
| $011$을 ${*}11$로 | $\{{*}11, 101, 110, 111\}$ | $(4, 11)$ |
| $101$을 $1{*}1$로 | $\{{*}11, 1{*}1, 110, 111\}$ | $(4, 10)$ |
| $110$을 $11{*}$로 | $\{{*}11, 1{*}1, 11{*}, 111\}$ | $(4, 9)$ |
| $111$을 ${*}11$로 | $\{{*}11, 1{*}1, 11{*}\}$ | $(3, 6)$ |

마지막 줄에서는 ${*}11$이 이미 식에 있으므로 항이 하나 줄었습니다.
:::

:::counterexample[항의 수만 가장 작은 식에는 주항이 아닌 항이 있을 수 있다]
$f = x_1 \vee x_2$, 곧 $f^{-1}(\{1\}) = \{01, 10, 11\}$이라 합시다. $\{1{*}, 01\}$은 $f$를 나타내고 항이 둘입니다. 점이 $3$개여서 항 하나로는 나타낼 수 없으므로 항의 수는 가장 작습니다. 그런데 $01$은 ${*}1$로 넓힐 수 있으므로 주항이 아닙니다.

(2)에서 비용에 글자 수를 넣은 까닭이 이것입니다. 항의 수만 세었다면 "가장 작은 식의 항은 모두 주항이다"는 거짓입니다. 그래도 (3)에 의해, 항의 수가 가장 작은 식 가운데 주항만 쓰는 것은 늘 있습니다. 여기서는 $\{1{*}, {*}1\}$입니다.
:::

:::counterexample[주항으로만 되어 있어도 최소식이 아닌 식]
(2)를 거꾸로 읽으면 안 됩니다. $f = (x_1 \wedge x_2) \vee (x_1' \wedge x_3)$의 값이 $1$인 점은 $001$, $011$, $110$, $111$입니다. 함축항 $11{*}$, $0{*}1$, ${*}11$은 모두 점을 둘씩 덮습니다. 점을 네 개 덮는 함축항이 있다면 네 점에 공통인 값이 한 자리 있어야 하는데 그런 자리가 없으므로 셋은 모두 주항입니다.

세 주항을 모두 쓴 식의 비용은 $(3, 6)$입니다. 그러나 ${*}11$이 덮는 $011$과 $111$은 나머지 둘이 이미 덮으므로 $\{11{*}, 0{*}1\}$도 $f$를 나타내고 비용은 $(2, 4)$입니다.
:::

## 확인 질문

:::check[(1)에서 $s$를, $Q(s)$를 포함하지만 함축항이 아닌 항으로 바꾸면 무엇이 잘못되는가?]
$s$가 덮던 점은 여전히 덮이지만, 새로 덮인 점 가운데 $f$의 값이 $0$인 것이 있습니다. 그러면 새 식은 그 점에서 $1$이 되어 $f$를 나타내지 않습니다. 다수결에서 $011$을 ${*}{*}1$로 바꾸면 $001$에서 값이 $1$이 됩니다.
:::

:::check[$f$의 주항이 하나뿐이면 $f$의 최소식은 무엇인가?]
그 주항을 $t$라 하면 주항들이 $f^{-1}(\{1\})$을 모두 덮으므로 $\{t\}$가 $f$를 나타냅니다. 주항이 있으므로 $f \ne 0$이어서 $\emptyset$은 $f$를 나타내지 않습니다. 주항으로만 된 집합은 $\emptyset$과 $\{t\}$뿐이므로 (4)에 의해 최소식은 $\{t\}$ 하나입니다.
:::
