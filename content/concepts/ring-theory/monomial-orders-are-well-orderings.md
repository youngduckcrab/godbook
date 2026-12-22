---
title: 단항식 순서는 정렬 순서이다
title_en: Monomial Orders Are Well-Orders
aliases: [단항식 순서의 정렬성, 단항식 순서의 무한 내림 열, monomial order is a well-order, no infinite descending chain of monomials]
kind: theorem
field: ring-theory
msc: ["13P10", "06A05"]
level: undergrad
proof: full
summary: 지수 벡터의 공집합이 아닌 집합은 어느 단항식 순서로든 최소 원소를 갖고, 그것은 성분별 순서로 극소인 유한 개의 원소 가운데 있다. 합을 지키는 전순서가 정렬 순서인 것은 영벡터가 가장 작을 때뿐이다.
requires: [set, subset, function, well-ordering-principle, finite-set, partial-order, bounds-in-a-partially-ordered-set, well-ordered-set, exponent-vectors, dickson-lemma, monomial-order]
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Lemma 1.6 과 그 증명 (p.7)"
    checked: original
    note: "출처는 단항식의 엄격하게 내려가는 무한 열이 없다고 진술한다((3)의 꼴). 증명은 다항식환이 뇌터 환이라는 것을 써서, 열의 항들이 생성하는 아이디얼이 그 가운데 유한 개로 생성된다는 데서 모순을 얻는다. 이 항목은 다항식환을 쓰지 않고 딕슨 보조정리로 최소 원소의 존재 (1)을 먼저 보이고 (3)을 거기서 이끈다. 유한 개의 단항식 가운데 하나가 뒤의 항을 나눈다는 생각은 두 증명에 함께 있다."
  - ref: grinberg-algebra-of-rings-and-fields
    loc: "6.2.2 The deg-lex order, Proposition 6.2.7 (e), (g) (p.488); 6.3.3 Monomial orders, Definition 6.3.16 뒤의 문단 (p.505)"
    checked: original
    note: "출처는 차수 사전식 순서('deg-lex order') 하나에 대하여 무한히 내려가는 열이 없다는 것 (e)와 공집합이 아닌 단항식의 집합에 최소 원소가 있다는 것 (g)를 진술하고, 증명의 실마리로 단항식보다 작은 단항식이 유한 개뿐이라는 (d)를 든다. 사전식 순서에서는 (d)가 성립하지 않고 (e)는 여전히 참이지만 증명이 더 어렵다고 적는다(p.505). 이 항목은 모든 단항식 순서를 한꺼번에 다루며 (d)를 쓰지 않는다."
  - ref: guo-et-al-groebner-lean
    loc: "2절, Definition 1 (Monomial Order) (p.3)"
    checked: original
    note: "출처는 정렬 순서라는 것을 단항식 순서의 정의 (1)에 넣고, 무한히 엄격하게 내려가는 열이 없는 전순서라는 뜻으로 풀이한다. 이 항목의 (1)에 의해 변수가 유한 개이면 그 조건은 나머지 조건에서 나온다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. 지수 벡터의 집합 $\mathbb{Z}_{\ge 0}^n$은 [[exponent-vectors|지수 벡터]]의 것이고, 단항식 순서와 조건 (가), (나)는 [[monomial-order|단항식 순서]]의 것이다. $\operatorname{Min}(S)$는 [[dickson-lemma|딕슨 보조정리]]의 것, 곧 성분별 순서 $\le$에 대한 $S$의 극소 원소 전체의 집합이다. 정렬 순서와 최소 원소는 [[well-ordered-set|정렬집합]]과 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 것이다.

1. (정렬 순서) $\preceq$가 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서이면 $\preceq$는 정렬 순서이다. 더 자세히, $S \subseteq \mathbb{Z}_{\ge 0}^n$이 공집합이 아니면 $\operatorname{Min}(S)$는 공집합이 아닌 유한집합이고, $\preceq$에 대한 $\operatorname{Min}(S)$의 최소 원소가 있으며, 그것이 $\preceq$에 대한 $S$의 최소 원소이다.
2. ((가)와 정렬) $\preceq$가 $\mathbb{Z}_{\ge 0}^n$ 위의 전순서이고 (나)를 만족한다고 하자. 다음 세 조건은 서로 동치이다.
   - (i) $\preceq$는 단항식 순서이다. 곧 (가)를 만족한다.
   - (ii) $\preceq$는 정렬 순서이다.
   - (iii) $\mathbb{Z}_{\ge 0}^n$ 전체가 $\preceq$에 대한 최소 원소를 갖는다.
3. (내려가는 무한 열이 없다) $\preceq$가 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서이면, 모든 자연수 $i$에서 $\alpha^{(i+1)} \prec \alpha^{(i)}$인 $\mathbb{Z}_{\ge 0}^n$의 원소의 무한 열 $\alpha^{(1)}, \alpha^{(2)}, \alpha^{(3)}, \dots$은 없다.
:::

:::english
Let $n \ge 0$ be an integer. The set $\mathbb{Z}_{\ge 0}^n$ of exponent vectors is that of the entry on exponent vectors; monomial orders and the conditions (A), (B) are those of the entry on monomial orders. $\operatorname{Min}(S)$ is that of the entry on Dickson's lemma, the set of minimal elements of $S$ for the componentwise order $\le$. Well-orders and least elements are those of the entries on well-ordered sets and on bounds in partially ordered sets.

1. (Well-order) If $\preceq$ is a monomial order on $\mathbb{Z}_{\ge 0}^n$, then $\preceq$ is a well-order. More precisely, if $S \subseteq \mathbb{Z}_{\ge 0}^n$ is nonempty, then $\operatorname{Min}(S)$ is a nonempty finite set, it has a least element with respect to $\preceq$, and that element is the least element of $S$ with respect to $\preceq$.
2. (Condition (A) and well-ordering) Let $\preceq$ be a total order on $\mathbb{Z}_{\ge 0}^n$ satisfying (B). The following three conditions are equivalent.
   - (i) $\preceq$ is a monomial order; that is, it satisfies (A).
   - (ii) $\preceq$ is a well-order.
   - (iii) The whole set $\mathbb{Z}_{\ge 0}^n$ has a least element with respect to $\preceq$.
3. (No infinite descending sequence) If $\preceq$ is a monomial order on $\mathbb{Z}_{\ge 0}^n$, then there is no infinite sequence $\alpha^{(1)}, \alpha^{(2)}, \alpha^{(3)}, \dots$ of elements of $\mathbb{Z}_{\ge 0}^n$ with $\alpha^{(i+1)} \prec \alpha^{(i)}$ for every natural number $i$.
:::

## 직관

여러 변수의 다항식을 나누는 계산은 맨 앞의 항을 지우고 더 뒤의 항으로 내려가는 일을 되풀이합니다. 이 계산이 언젠가 끝난다는 것을 보장하는 것이 이 정리입니다. 내려가는 걸음이 한없이 이어질 수 없다는 것이 (3)이고, 그 근거가 (1)입니다.

쉽지 않은 점은 하나의 지수 벡터 아래에 무한히 많은 지수 벡터가 있을 수 있다는 것입니다. 아래의 첫 예의 순서에서는 $(1, 0)$보다 작은 것이 $(0, 0), (0, 1), (0, 2), \dots$로 무한히 많습니다. 그래서 "아래에 유한 개뿐이니 끝난다"는 논법은 모든 단항식 순서에 통하지 않습니다. 대신 딕슨 보조정리가 무한집합 $S$에서 살펴볼 후보를 유한 개로 줄여 줍니다. $S$의 원소는 모두 극소 원소 $\mu$ 가운데 어떤 것 이상이고, 단항식 순서는 성분별 순서를 이어받으므로, $\preceq$로 가장 작은 원소를 찾을 때에는 극소 원소만 보면 됩니다. 유한 개 가운데에는 가장 작은 것이 있습니다.

후보의 집합 $\operatorname{Min}(S)$는 단항식 순서와 상관없이 정해지고, 그 가운데 어느 것이 최소인지만 순서에 따라 달라집니다.

## 증명

:::idea
$S$의 최소 원소를 유한집합 $\operatorname{Min}(S)$에서 찾는다. (2)에서 (가)를 되찾을 때는 전체의 최소 원소 $\mu$에 $\mathbf{0}$보다 작은 벡터를 더해 $\mu$보다 작은 것을 만든다.
:::

:::hint
(2)의 (iii)에서 (i)로 갈 때, $\gamma \prec \mathbf{0}$이라고 하고 $\gamma + \mu$를 $\mu$와 비교해 보세요.
:::

:::proof
아래에서 "딕슨 (1)"처럼 쓴 것은 [[dickson-lemma|딕슨 보조정리]]의 번호이고, "단항식 순서 (1)"처럼 쓴 것은 [[monomial-order|단항식 순서]]의 번호이다.

**1의 증명.** $S \subseteq \mathbb{Z}_{\ge 0}^n$이 공집합이 아니라 하자. 딕슨 (2)와 (4)에 의해 $\operatorname{Min}(S)$는 공집합이 아닌 유한집합이다. $\preceq$는 전순서이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 $\preceq$에 대한 $\operatorname{Min}(S)$의 최소 원소 $\mu_0$이 있다. $\mu_0 \in \operatorname{Min}(S) \subseteq S$이다.

$\alpha \in S$라 하자. 딕슨 (1)에 의해 $\mu \le \alpha$인 $\mu \in \operatorname{Min}(S)$가 있고, 단항식 순서 (2)에 의해 $\mu \preceq \alpha$이다. $\mu_0 \preceq \mu$이므로 추이성에 의해 $\mu_0 \preceq \alpha$이다. 따라서 $\mu_0$은 $\preceq$에 대한 $S$의 최소 원소이다. 공집합이 아닌 모든 부분집합이 최소 원소를 가지므로 전순서 $\preceq$는 정렬 순서이다.

**2의 증명.** (i)이면 (1)에 의해 (ii)이다. (ii)이면, $\mathbb{Z}_{\ge 0}^n$은 $\mathbf{0}$을 원소로 가지므로 공집합이 아니고, 정렬 순서의 정의에 의해 (iii)이다.

(iii)이 성립한다고 하고 $\preceq$에 대한 $\mathbb{Z}_{\ge 0}^n$의 최소 원소를 $\mu$라 하자. (가)가 성립하지 않으면 $\mathbf{0} \preceq \gamma$가 아닌 $\gamma$가 있고, [[partial-order|부분순서와 전순서]]의 (3)의 (ii)에 의해 $\gamma \prec \mathbf{0}$이다. $\preceq$는 (나)를 만족하는 전순서이므로 단항식 순서 (1)에 의해 $\gamma + \mu \prec \mathbf{0} + \mu = \mu$이다. 그런데 $\mu$는 최소 원소이므로 $\mu \preceq \gamma + \mu$이고, 이는 [[partial-order|부분순서와 전순서]]의 (1)의 (iii)에 어긋난다. 따라서 (가)가 성립하고 (i)이다.

**3의 증명.** 그런 열이 있다고 하자. $S = \{\alpha^{(i)} : i \in \mathbb{N}\}$은 공집합이 아니므로 (1)에 의해 $\preceq$에 대한 최소 원소를 갖고, 그것은 어떤 자연수 $i$에서 $\alpha^{(i)}$이다. $\alpha^{(i+1)} \in S$이므로 $\alpha^{(i)} \preceq \alpha^{(i+1)}$인데, 이는 $\alpha^{(i+1)} \prec \alpha^{(i)}$에 어긋난다.
:::

## 예시와 반례

:::example[두 순서로 찾은 최소 원소]
$n = 2$일 때 두 관계를 다음과 같이 정합니다.

- $\alpha \preceq_1 \beta$는 "$\alpha_1 < \beta_1$이거나, $\alpha_1 = \beta_1$이고 $\alpha_2 \le \beta_2$"입니다.
- $\alpha \preceq_2 \beta$는 "$\alpha_2 < \beta_2$이거나, $\alpha_2 = \beta_2$이고 $\alpha_1 \le \beta_1$"입니다.

둘 다 먼저 볼 성분을 정해 두고 그 성분이 같을 때만 다른 성분을 보는 전순서입니다. $(0, 0)$이 가장 작고, 두 벡터에 같은 벡터를 더해도 성분끼리의 크기 비교가 바뀌지 않으므로 둘 다 단항식 순서입니다.

$S = \{(a, b) \in \mathbb{Z}_{\ge 0}^2 : 2a + b \ge 5\}$라 합시다. $a = 0, 1, 2$이면 $b$는 차례로 $5, 3, 1$ 이상이고, $a \ge 3$이면 $b \ge 0$이면 됩니다. 그래서
$$
\begin{aligned}
\operatorname{Min}(S) = \{&(0, 5),\ (1, 3), \\
&(2, 1),\ (3, 0)\}
\end{aligned}
$$
입니다. (1)에 의해 $S$의 최소 원소는 이 넷 가운데 있습니다. $\preceq_1$에서는 첫째 성분이 가장 작은 $(0, 5)$가 최소 원소이고, $\preceq_2$에서는 둘째 성분이 가장 작은 $(3, 0)$이 최소 원소입니다.
:::

:::example[얼마든지 길지만 끝나는 내림]
앞 예의 $\preceq_1$에서 $(1, 0)$보다 작은 벡터는 $(0, k)$ 꼴의 모든 벡터입니다. 자연수 $N$을 아무리 크게 잡아도
$$
\begin{aligned}
(0, 0) &\prec_1 (0, 1) \prec_1 \cdots \\
&\prec_1 (0, N) \prec_1 (1, 0)
\end{aligned}
$$
이므로 $(1, 0)$에서 출발해 $N + 1$걸음을 내려갈 수 있습니다. 걸음 수의 한계는 없지만, 첫걸음에서 $(0, N)$을 정하는 순간 남은 걸음은 $N$번 이하로 정해집니다. (3)은 어떤 내림도 끝난다는 말이고, 모든 내림의 길이에 공통의 한계가 있다는 말은 아닙니다.
:::

:::counterexample[정렬 순서이지만 단항식 순서가 아닌 것]
(2)는 (나)를 만족하는 전순서에 대한 것입니다. $n = 1$이고 지수 벡터를 그 성분으로 적을 때, $0 \prec 2 \prec 1 \prec 3 \prec 4 \prec \cdots$처럼 $1$과 $2$의 자리만 바꾼 순서는 정렬 순서입니다. 보통의 순서로 늘어놓은 수의 이름 둘을 맞바꾼 것이기 때문입니다. 그러나 $2 \prec 1$인데 $1$을 더한 $3$과 $2$는 $2 \prec 3$이므로 (나)가 깨지고, 이 순서는 단항식 순서가 아닙니다.
:::

:::counterexample[영벡터가 가장 작지 않은 전순서]
$n = 1$일 때 $\le$를 거꾸로 한 순서 $\cdots \prec 2 \prec 1 \prec 0$은 [[monomial-order|단항식 순서]]의 (6)에 의해 (나)를 만족하는 전순서이고 (가)를 만족하지 않습니다. 그래서 (2)에 의해 정렬 순서가 아닙니다. 실제로 열 $(1), (2), (3), \dots$은 이 순서로 끝없이 내려갑니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\operatorname{Min}(S)$가 유한집합이라는 것은 어디에 쓰였나?]
$\preceq$에 대한 $\operatorname{Min}(S)$의 최소 원소 $\mu_0$이 있다는 단계입니다. 전순서집합의 공집합이 아닌 유한 부분집합에는 최소 원소가 있지만, 무한 부분집합에는 없을 수 있습니다. 예를 들어 전순서집합 $(\mathbb{Z}, \le)$에서 $\mathbb{Z}$ 자신에는 최소 원소가 없습니다.
:::

:::check[단항식 순서 $\preceq$에서 $S$의 최소 원소가 $\mu_0$이면, 모든 $\alpha \in S$에서 $\mu_0 \le \alpha$인가?]
아닙니다. 최소라는 것은 $\preceq$에 대한 말이고, 성분별 순서 $\le$로는 $\mu_0$이 극소 원소라는 것까지만 압니다. $n = 2$이고 $S = \{(1, 0), (0, 1)\}$이면 어느 단항식 순서로든 둘 가운데 하나가 최소 원소이지만, 두 원소는 성분별 순서로 비교할 수 없습니다.
:::
