---
title: 곱의 합으로 쓴 최소식
title_en: Minimal Sum-of-Products Expressions
aliases: [곱의 합 식, 최소식, 두 단계 식의 최소화, 식의 비용, sum of products, minimal sum of products, two-level minimization]
kind: definition
field: computer-science
msc: ["06E30", "94C11"]
level: undergrad
summary: 곱항 몇 개를 "또는"으로 묶은 식을 곱항의 유한집합으로 적고, 먼저 항의 수, 그것이 같으면 글자 수의 합으로 비용을 견준다. 이런 꼴의 식 가운데 비용이 가장 작은 것이 최소식이고, 모든 불 함수에는 최소식이 있다.
requires: [finite-set, function, number-of-elements-is-unique, set, set-operations, subset, subset-of-finite-set, sum-over-a-finite-set, well-ordering-principle, boolean-algebra, order-of-a-boolean-algebra, boolean-function, boolean-term-and-implicant]
proof: full
sources:
  - ref: udovenko-denseqmc
    loc: "1절 Introduction, PDF 1쪽, 소절 The Quine-McCluskey method, PDF 1–2쪽"
    checked: original
    note: "출처는 곱의 합(sum-of-products)과 합의 곱을 두 단계 식이라 부르고, 연산 기호의 수가 가장 작은 식 또는 항의 수가 가장 작은 식을 찾는 문제를 적는다. 이 항목은 먼저 항의 수, 다음에 글자 수의 합으로 견주는 비용을 정했다. 출처가 세는 AND 와 OR 기호의 수와는 다른 양이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. 항, 점, 부분정육면체 $Q(s)$, 글자 수 $\ell(s)$, 함수 $p_s$, 함축항은 [[boolean-term-and-implicant|곱항과 함축항]]의 것이고, $\mathrm{BF}_n$은 [[boolean-function|불 함수의 불 대수]]의 것이다.

**곱의 합.** $n$변수 항들의 집합 $E \subseteq \{0, 1, {*}\}^n$을 $n$변수 **곱의 합**(sum of products)이라 한다. $E$의 항의 $p_s$를 모두 $\vee$로 묶은 식을 적은 것으로 읽는다. $f \in \mathrm{BF}_n$일 때 $E$가 $f$를 **나타낸다**는 것은 정확히
$$
f = \bigvee_{s \in E} p_s
$$
라는 뜻이다. 이것은 $f^{-1}(\{1\})$이 $s \in E$의 $Q(s)$를 모두 합한 집합이라는 것, 곧 점 $a$에서 $f(a) = 1$인 것이 정확히 $a \in Q(s)$인 $s \in E$가 있을 때라는 것과 같다. 곱의 합은 저마다 함수를 정확히 하나 나타낸다.

**비용.** 곱의 합 $E$의 **항의 수**는 $\lvert E \rvert$이고, $E$의 **글자 수**는
$$
\ell(E) = \sum_{s \in E} \ell(s)
$$
이다([[sum-over-a-finite-set|유한집합 위의 합]]). 둘을 묶은 $(\lvert E \rvert, \ell(E))$를 $E$의 **비용**이라 한다. 곱의 합 $E$가 $D$보다 **싸다**는 것은 정확히 $\lvert E \rvert < \lvert D \rvert$이거나, $\lvert E \rvert = \lvert D \rvert$이고 $\ell(E) < \ell(D)$일 때이다. 곧 항의 수를 먼저 견주고, 그것이 같을 때만 글자 수를 견준다.

**최소식.** $f$를 나타내는 곱의 합 $E$가 $f$의 **최소식**(minimal sum-of-products expression)인 것은 정확히 $f$를 나타내는 곱의 합 가운데 $E$보다 싼 것이 없을 때이다. 여기서 최소는 **곱의 합으로 쓴 식들 사이에서, 위의 비용에 대하여** 최소라는 뜻이다. 괄호를 더 겹쳐 쓴 식과 견준 것이 아니다.

다음이 성립한다. $f$는 $n$변수 불 함수이다.

1. (나타내는 식) 집합 $f^{-1}(\{1\})$은 그 자체로 $f$를 나타내는 곱의 합이다. $N = \lvert f^{-1}(\{1\}) \rvert$이면 그 비용은 $(N, nN)$이다. $E$가 $f$를 나타내면 $E$의 항은 모두 $f$의 함축항이다.
2. (존재) $f$의 최소식이 있다. $E$가 $f$의 최소식이면 $f$를 나타내는 모든 곱의 합 $D$는 $E$보다 싸지 않고, $D$의 비용이 $E$의 비용과 같은 것은 정확히 $D$도 최소식일 때이다.
3. (상수함수) $f = 0$의 최소식은 $\emptyset$ 하나뿐이고 비용은 $(0, 0)$이다. $f = 1$의 최소식은 모든 자리가 ${*}$인 항 하나로 된 집합뿐이고 비용은 $(1, 0)$이다.
:::

:::english
Let $n$ be a natural number. Terms, points, subcubes $Q(s)$, the number of literals $\ell(s)$, the functions $p_s$, implicants and $\mathrm{BF}_n$ are as defined earlier.

**Sums of products.** A set $E \subseteq \{0, 1, {*}\}^n$ of terms in $n$ variables is called a **sum of products** in $n$ variables. It is read as a record of the formula that joins the $p_s$ for all terms of $E$ with $\vee$. For $f \in \mathrm{BF}_n$, we say that $E$ **represents** $f$ exactly when
$$
f = \bigvee_{s \in E} p_s .
$$
This is the same as saying that $f^{-1}(\{1\})$ is the union of the sets $Q(s)$ for $s \in E$, that is, that $f(a) = 1$ for a point $a$ exactly when there is $s \in E$ with $a \in Q(s)$. Every sum of products represents exactly one function.

**Cost.** The **number of terms** of a sum of products $E$ is $\lvert E \rvert$, and the **number of literals** of $E$ is
$$
\ell(E) = \sum_{s \in E} \ell(s) .
$$
The pair $(\lvert E \rvert, \ell(E))$ is called the **cost** of $E$. A sum of products $E$ is **cheaper** than $D$ exactly when $\lvert E \rvert < \lvert D \rvert$, or $\lvert E \rvert = \lvert D \rvert$ and $\ell(E) < \ell(D)$. That is, we compare the numbers of terms first, and the numbers of literals only if those are equal.

**Minimal expressions.** A sum of products $E$ representing $f$ is a **minimal sum-of-products expression** of $f$ exactly when no sum of products representing $f$ is cheaper than $E$. Here minimal means minimal **among expressions written as sums of products, with respect to the cost above**. There is no comparison with formulas having further nested parentheses.

The following hold for a Boolean function $f$ of $n$ variables.

1. (Expressions representing $f$) The set $f^{-1}(\{1\})$ is itself a sum of products representing $f$. If $N = \lvert f^{-1}(\{1\}) \rvert$, its cost is $(N, nN)$. If $E$ represents $f$, then all terms of $E$ are implicants of $f$.
2. (Existence) $f$ has a minimal expression. If $E$ is a minimal expression of $f$, then no sum of products $D$ representing $f$ is cheaper than $E$, and the cost of $D$ equals that of $E$ exactly when $D$ is also minimal.
3. (Constant functions) The only minimal expression of $f = 0$ is $\emptyset$, with cost $(0, 0)$. The only minimal expression of $f = 1$ is the set consisting of the single term with ${*}$ in every position, with cost $(1, 0)$.
:::

## 직관

같은 함수를 적는 식은 여럿입니다. 두 변수 함수 $x_1 \vee x_2$는 값이 $1$인 점 $01$, $10$, $11$을 그대로 늘어놓아
$$
(x_1' \wedge x_2) \vee (x_1 \wedge x_2') \vee (x_1 \wedge x_2)
$$
로도 쓸 수 있습니다. 항이 셋, 글자가 여섯입니다. $x_1 \vee x_2$는 항이 둘, 글자가 둘입니다. 어느 쪽이 간단한지는 분명해 보이지만, "가장 간단하다"를 증명하려면 무엇을 세는지부터 정해야 합니다.

이 항목이 세는 것은 두 가지입니다. 곱의 합을 회로로 만들면 항 하나마다 값을 묶는 부품이 하나씩 필요하고, 글자 하나마다 그 부품으로 들어가는 선이 하나씩 필요하다고 볼 수 있습니다. 그래서 항의 수를 먼저, 글자 수를 다음에 견줍니다. 사전에서 낱말을 찾을 때 첫 글자를 먼저 보고 같으면 다음 글자를 보는 것과 같은 방식입니다.

점을 모두 늘어놓은 (1)의 식은 [[minterm-and-maxterm-normal-forms|최소항 표준형]]입니다. 언제나 쓸 수 있지만, $n$이 크면 깁니다. 값이 $1$인 점이 $N$개이면 글자가 $nN$개입니다. 이 단원의 나머지는 이 식에서 출발해 가장 싼 식까지 가는 방법입니다.

## 증명

:::idea
가장 작은 항의 수를 먼저 정하고, 항의 수가 그만큼인 것들 가운데 가장 작은 글자 수를 정합니다.
:::

:::hint
$0$ 이상인 정수의 집합에는, 공집합이 아니면 최소 원소가 있습니다. 이것을 두 번 쓰세요.
:::

:::proof
"$E$가 $f$를 나타낸다"의 두 꼴이 같다는 것부터 보인다. $E$는 유한집합 $\{0, 1, {*}\}^n$의 부분집합이므로 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 1), $\bigvee_{s \in E} p_s$를 [[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (v)의 뜻으로 쓸 수 있다. [[boolean-function|불 함수의 불 대수]]의 (1)의 (ii)에 의해 이 함수의 점 $a$에서의 값이 $1$인 것은 정확히 $p_s(a) = 1$인 $s \in E$가 있을 때, 곧 $a \in Q(s)$인 $s \in E$가 있을 때이다. 불 함수는 값이 $1$인 점 전체의 집합으로 정해지므로(같은 항목의 (3)의 (i)) 두 꼴은 같은 조건이고, $E$가 나타내는 함수는 $\bigvee_{s \in E} p_s$ 하나이다. 또 $\ell(s)$는 $0$ 이상인 정수이므로 $\ell(E)$도 $0$ 이상인 정수이다.

**(1)** $f^{-1}(\{1\})$의 점 $a$를 항으로 보면 [[boolean-term-and-implicant|곱항과 함축항]]의 (5)에 의해 $Q(a) = \{a\}$이고 $\ell(a) = n$이다. 이 집합들을 모두 합하면 $f^{-1}(\{1\})$이므로 이 곱의 합은 $f$를 나타낸다. 글자 수는 $n$을 $N$번 더한 $nN$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)). $E$가 $f$를 나타내고 $s \in E$이면 $Q(s) \subseteq f^{-1}(\{1\})$이므로 $s$는 함축항이다.

**(2)** $f$를 나타내는 곱의 합의 항의 수 전체의 집합은 (1)에 의해 공집합이 아니고 원소가 $0$ 이상인 정수이므로, [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $m$이 있다. $f$를 나타내고 항의 수가 $m$인 곱의 합의 글자 수 전체의 집합도 공집합이 아니고 원소가 $0$ 이상인 정수이므로 최소 원소 $l$이 있다. $f$를 나타내고 비용이 $(m, l)$인 곱의 합 $E$가 있고, $f$를 나타내는 곱의 합 $D$는 $\lvert D \rvert \ge m$이며 $\lvert D \rvert = m$이면 $\ell(D) \ge l$이므로 $E$보다 싸지 않다. 따라서 $E$는 최소식이다.

$D$가 $f$를 나타내고 비용이 $(m, l)$이 아니면, $\lvert D \rvert > m$이거나 $\lvert D \rvert = m$이고 $\ell(D) > l$이므로 $E$가 $D$보다 싸고 $D$는 최소식이 아니다. 비용이 $(m, l)$이면 $E$에 대하여 보인 것과 같은 까닭으로 $D$는 최소식이다. 따라서 최소식은 정확히 $f$를 나타내고 비용이 $(m, l)$인 것들이고, 이것이 (2)의 나머지를 준다.

**(3)** $f = 0$이면 $\emptyset$이 $f$를 나타내고 비용은 $(0, 0)$이다. 항의 수가 $0$인 집합은 $\emptyset$뿐이므로 최소식은 이것뿐이다. $f = 1$이라 하자. $\emptyset$은 함수 $0$을 나타내고 $0 \ne 1$이므로 $f$를 나타내는 곱의 합은 항을 하나 이상 갖는다. 모든 자리가 ${*}$인 항 $e$는 $Q(e) = \{0, 1\}^n$이므로 $\{e\}$가 $f$를 나타내고 비용은 $(1, 0)$이다. 비용이 $(1, 0)$인 곱의 합은 글자 수가 $0$인 항 하나로 되어 있고 그런 항은 $e$뿐이므로, (2)에 의해 최소식은 $\{e\}$뿐이다.
:::

## 예시와 반례

:::example[세 식의 비용 견주기]
두 변수 함수 $f = x_1 \vee x_2$, 곧 $f^{-1}(\{1\}) = \{01, 10, 11\}$을 나타내는 식 셋을 견줍니다.

| 곱의 합 | 덮는 점 | 비용 |
|---|---|---|
| $\{01, 10, 11\}$ | $01$ / $10$ / $11$ | $(3, 6)$ |
| $\{1{*}, 01\}$ | $10, 11$ / $01$ | $(2, 3)$ |
| $\{1{*}, {*}1\}$ | $10, 11$ / $01, 11$ | $(2, 2)$ |

아래로 갈수록 쌉니다. 마지막 식이 최소식인지 확인합시다. 점이 $3$개인데 항 하나가 덮는 점의 개수는 $1$, $2$, $4$ 가운데 하나이므로 항이 하나일 수는 없습니다. 글자가 없는 항은 ${*}{*}$뿐이고 $00$까지 덮으므로 쓸 수 없습니다. 그러니 항이 둘이면 글자는 적어도 둘이고, $(2, 2)$보다 싼 식은 없습니다.
:::

:::counterexample[괄호를 더 쓰면 글자가 줄어드는 식]
세 변수 함수 $f = x_1 \wedge (x_2 \vee x_3)$의 값이 $1$인 점은 $101$, $110$, $111$입니다. 곱의 합 $\{11{*}, 1{*}1\}$, 곧 $(x_1 \wedge x_2) \vee (x_1 \wedge x_3)$이 $f$를 나타내고 비용은 $(2, 4)$입니다.

이것은 최소식입니다. 점이 $3$개이므로 항 하나로는 나타낼 수 없습니다. 함축항이 덮는 점의 개수는 $3$ 이하인 $2$의 거듭제곱이므로 많아야 $2$이고, 그래서 함축항의 글자는 둘 이상입니다. 항이 둘이면 글자는 넷 이상이 됩니다. 그런데 처음에 적은 $x_1 \wedge (x_2 \vee x_3)$에는 변수가 세 번만 나옵니다. 이 식은 곱의 합이 아니어서 견주는 대상에 들지 않았을 뿐입니다. "최소식"을 "그 함수를 적는 가장 짧은 식"으로 읽으면 안 됩니다.
:::

## 확인 질문

:::check[비용이 $(3, 9)$인 식과 $(4, 4)$인 식 가운데 어느 것이 더 싼가?]
$(3, 9)$입니다. 항의 수를 먼저 견주어 $3 < 4$이므로 글자 수는 보지 않습니다. 글자 수를 먼저 견주는 약속을 썼다면 답이 달라집니다. 그래서 최소라는 말을 쓸 때는 무엇을 세는지를 함께 적어야 합니다.
:::

:::check[$f^{-1}(\{1\})$의 원소가 하나뿐이면 $f$의 최소식은 무엇인가?]
그 점을 $a$라 하면 $\{a\}$ 하나뿐이고 비용은 $(1, n)$입니다. $f$의 함축항은 점을 하나만 덮으므로 $a$ 자신뿐이고, 식의 항은 모두 함축항이기 때문입니다.
:::
