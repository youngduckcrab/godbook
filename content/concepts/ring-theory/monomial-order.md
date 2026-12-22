---
title: 단항식 순서
title_en: Monomial Order
aliases: [항 순서, 지수 벡터의 순서, term order, monomial ordering, admissible order]
kind: definition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 지수 벡터의 전순서 가운데 영벡터가 가장 작고 같은 벡터를 더해도 순서가 바뀌지 않는 것을 단항식 순서라 한다. 단항식 순서는 성분별 순서를 이어받고, 길이가 1 이하이면 하나뿐이다. 첫 조건을 단위 지수만의 조건으로 바꿀 수 있음을 증명한다.
requires: [set, subset, relation, function, mathematical-induction, well-ordering-principle, partial-order, bounds-in-a-partially-ordered-set, exponent-vectors]
sources:
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.1 Term Ordering and Gröbner Bases, Definition 1.1, Remark 1.2 (p.6)"
    checked: original
    note: "출처는 'term order' 를 단항식 전체의 집합 T 위의 전순서로 정하면서 두 조건을 둔다: 같은 단항식을 곱해도 순서가 바뀌지 않는다는 것과, m₁ 이 m₂ 를 나누면 m₁ 이 m₂ 이하라는 것. 뒤의 조건은 지수로 옮기면 α ≤ β 이면 α ⪯ β 라는 이 항목의 (5)의 (가2)이고, 이 항목의 (가)와는 (5)에 의해 같은 말이다. Remark 1.2 는 뒤의 조건을 모든 변수 x_i 에서 1 <_τ x_i 라는 조건으로 바꿀 수 있다고 증명 없이 적는다. 그것이 (5)의 (가3)이다. 이 항목은 단항식 대신 지수 벡터 위에서 정의한다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.2 Gröbner basis, Definition 2.13 (p.27)"
    checked: original
    note: "출처는 'monomial order' 를 계수가 1 인 단항식의 집합 위의 전순서로서 곱을 지키고(u ≺ v 이면 uw ≺ vw), 상수가 아닌 모든 단항식이 1 보다 큰 것으로 정한다. 엄격한 부분으로 적은 것이고, 이 항목의 (1)에 의해 이 항목의 정의와 같은 말이다."
  - ref: guo-et-al-groebner-lean
    loc: "2절, Definition 1 (Monomial Order) (p.3)"
    checked: original
    note: "출처는 지수 벡터 위의 관계로 정의한다는 점에서 이 항목과 같다. 출처의 조건은 정렬 순서일 것, 합을 지킬 것, 0 이 가장 작을 것의 셋이고, 정렬 순서라는 조건을 정의에 넣는다. 이 항목은 전순서만 요구한다. 변수의 첨자 집합이 무한집합인 경우도 다루는 출처와 달리 이 항목은 길이 n 이 정해진 지수 벡터만 다룬다."
  - ref: mathlib4-multivariate-polynomials
    loc: "Mathlib/Data/Finsupp/MonomialOrder.lean:15–16 (머리말), 58–73 (structure MonomialOrder)"
    checked: original
    note: "머리말은 단항식 순서를 덧셈과 맞고 0 이 가장 작은 정렬 순서('well ordering relation')라고 설명한다. 형식 정의(59–73)는 정렬된 덧셈 모노이드로 가는, 성분별 순서를 지키는 덧셈 동형사상으로 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수이다. 지수 벡터의 집합 $\mathbb{Z}_{\ge 0}^n$, 합, $\mathbf{0}$, 단위 지수 $\mathbf{u}_k$, 성분별 순서 $\le$는 [[exponent-vectors|지수 벡터]]의 것이고, 전순서와 엄격한 부분 $\prec$는 [[partial-order|부분순서와 전순서]]의 것이다.

$\mathbb{Z}_{\ge 0}^n$ 위의 관계 $\preceq$가 **단항식 순서**(monomial order)인 것은 정확히 $\preceq$가 전순서이고 다음 두 조건을 만족할 때이다.

- (가) 모든 $\alpha \in \mathbb{Z}_{\ge 0}^n$에 대하여 $\mathbf{0} \preceq \alpha$이다.
- (나) 모든 $\alpha, \beta, \gamma \in \mathbb{Z}_{\ge 0}^n$에 대하여 $\alpha \preceq \beta$이면 $\alpha + \gamma \preceq \beta + \gamma$이다.

이 강의에서 $\le$는 늘 성분별 순서이고 $\preceq$는 정해 둔 단항식 순서이다. 다음이 성립한다. 아래에서 $\alpha, \beta, \gamma, \delta \in \mathbb{Z}_{\ge 0}^n$이다.

1. (엄격한 꼴과 소거) $\preceq$가 (나)를 만족하는 전순서이면(특히 단항식 순서이면), $\alpha \prec \beta$인 것은 정확히 $\alpha + \gamma \prec \beta + \gamma$일 때이고, $\alpha \preceq \beta$인 것은 정확히 $\alpha + \gamma \preceq \beta + \gamma$일 때이다.
2. (성분별 순서를 이어받는다) $\preceq$가 단항식 순서이고 $\alpha \le \beta$이면 $\alpha \preceq \beta$이다. $\alpha \le \beta$이고 $\alpha \ne \beta$이면 $\alpha \prec \beta$이다.
3. (부등식 더하기) $\preceq$가 (나)를 만족하는 전순서이고 $\alpha \preceq \beta$, $\gamma \preceq \delta$이면 $\alpha + \gamma \preceq \beta + \delta$이다. 두 부등식 가운데 하나라도 $\prec$로 성립하면 $\alpha + \gamma \prec \beta + \delta$이다.
4. (길이가 $1$ 이하인 경우) $n \le 1$이면 $\mathbb{Z}_{\ge 0}^n$ 위의 단항식 순서는 $\le$ 하나뿐이다. $n \ge 2$이면 $\le$는 단항식 순서가 아니다.
5. ((가)의 다른 꼴) $\preceq$가 (나)를 만족하는 전순서일 때 다음 세 조건은 서로 동치이다.
   - (가1) 모든 $\alpha$에 대하여 $\mathbf{0} \preceq \alpha$이다. 곧 $\preceq$는 단항식 순서이다.
   - (가2) $\alpha \le \beta$인 모든 $\alpha$, $\beta$에 대하여 $\alpha \preceq \beta$이다.
   - (가3) 모든 $k \in \{1, \dots, n\}$에 대하여 $\mathbf{0} \preceq \mathbf{u}_k$이다.
6. (거꾸로 된 순서) $\preceq$가 단항식 순서이면 거꾸로 된 순서 $\succeq$는 (나)를 만족하는 전순서이다. $n \ge 1$이면 $\succeq$는 (가)를 만족하지 않으므로 단항식 순서가 아니다.
:::

:::english
Let $n \ge 0$ be an integer. The set $\mathbb{Z}_{\ge 0}^n$ of exponent vectors, sums, $\mathbf{0}$, the unit exponents $\mathbf{u}_k$ and the componentwise order $\le$ are those of the entry on exponent vectors; total orders and strict parts $\prec$ are those of the entry on partial and total orders.

A relation $\preceq$ on $\mathbb{Z}_{\ge 0}^n$ is a **monomial order** if and only if it is a total order satisfying the following two conditions.

- (A) $\mathbf{0} \preceq \alpha$ for every $\alpha \in \mathbb{Z}_{\ge 0}^n$.
- (B) For all $\alpha, \beta, \gamma \in \mathbb{Z}_{\ge 0}^n$, if $\alpha \preceq \beta$ then $\alpha + \gamma \preceq \beta + \gamma$.

In this course $\le$ always denotes the componentwise order and $\preceq$ a fixed monomial order. The following hold for $\alpha, \beta, \gamma, \delta \in \mathbb{Z}_{\ge 0}^n$.

1. (Strict form and cancellation) If $\preceq$ is a total order satisfying (B) (in particular, a monomial order), then $\alpha \prec \beta$ if and only if $\alpha + \gamma \prec \beta + \gamma$, and $\alpha \preceq \beta$ if and only if $\alpha + \gamma \preceq \beta + \gamma$.
2. (It extends the componentwise order) If $\preceq$ is a monomial order and $\alpha \le \beta$, then $\alpha \preceq \beta$. If $\alpha \le \beta$ and $\alpha \ne \beta$, then $\alpha \prec \beta$.
3. (Adding inequalities) If $\preceq$ is a total order satisfying (B) and $\alpha \preceq \beta$, $\gamma \preceq \delta$, then $\alpha + \gamma \preceq \beta + \delta$. If at least one of the two inequalities holds with $\prec$, then $\alpha + \gamma \prec \beta + \delta$.
4. (Length at most $1$) If $n \le 1$, then $\le$ is the only monomial order on $\mathbb{Z}_{\ge 0}^n$. If $n \ge 2$, then $\le$ is not a monomial order.
5. (Other forms of (A)) For a total order $\preceq$ satisfying (B), the following three conditions are equivalent.
   - (A1) $\mathbf{0} \preceq \alpha$ for every $\alpha$; that is, $\preceq$ is a monomial order.
   - (A2) $\alpha \preceq \beta$ for all $\alpha$, $\beta$ with $\alpha \le \beta$.
   - (A3) $\mathbf{0} \preceq \mathbf{u}_k$ for every $k \in \{1, \dots, n\}$.
6. (The reverse order) If $\preceq$ is a monomial order, then the reverse order $\succeq$ is a total order satisfying (B). If $n \ge 1$, then $\succeq$ does not satisfy (A), so it is not a monomial order.
:::

## 직관

변수가 하나인 다항식에서는 $x^3$, $x^2$, $x$, $1$처럼 차수로 항을 한 줄로 세울 수 있고, 나눗셈은 맨 앞의 항부터 차례로 지워 나갑니다. 변수가 둘 이상이면 $x^2$과 $xy$ 가운데 어느 쪽이 앞인지 저절로 정해지지 않습니다. 단항식 순서는 이것을 미리 정해 둔 규칙입니다. 아무 규칙이나 되는 것은 아니고, 나눗셈이 돌아가려면 두 가지가 필요합니다.

(나)는 곱셈과 맞아야 한다는 요구입니다. 단항식을 곱하는 것은 지수를 더하는 것이므로, $x^\alpha$가 $x^\beta$보다 뒤에 있으면 둘에 같은 단항식을 곱한 뒤에도 그래야 한다는 말입니다. (가)는 $1$이 맨 뒤라는 요구입니다. 둘을 합치면 단항식은 그것을 나누는 단항식보다 뒤로 가지 않습니다. 이것이 (2)입니다.

(2) 때문에 단항식 순서는 성분별 순서로 이미 정해진 비교를 바꾸지 못합니다. 정할 수 있는 것은 $x$와 $y$처럼 서로 나누지 않는 단항식 사이의 앞뒤뿐입니다. 변수가 하나이면 그런 쌍이 없으므로 정할 것도 없습니다((4)).

같은 다항식이라도 단항식 순서를 바꾸면 맨 앞의 항이 달라질 수 있습니다. 그래서 단항식 순서에 기대는 말을 쓸 때에는 어느 순서를 정해 두었는지 밝힙니다.

## 증명

:::idea
전순서에서는 "$\preceq$가 아니다"가 "반대쪽으로 $\prec$이다"이므로, (나)에서 소거까지 나온다. (2)는 $\beta = \alpha + \gamma$로 쓰고 $\mathbf{0} \preceq \gamma$의 양쪽에 $\alpha$를 더한 것이다.
:::

:::hint
(5)의 (가3)에서 (가1)로 갈 때는 $\alpha$에서 단위 지수를 하나씩 떼어 내며 전체 차수에 대한 귀납을 쓰세요.
:::

:::proof
아래에서 "지수 (2)"처럼 쓴 것은 [[exponent-vectors|지수 벡터]]의 번호이고, "순서 (1)"처럼 쓴 것은 [[partial-order|부분순서와 전순서]]의 번호이다.

**1의 증명.** $\alpha \prec \beta$라 하자. (나)에 의해 $\alpha + \gamma \preceq \beta + \gamma$이다. $\alpha + \gamma = \beta + \gamma$이면 지수 (1)의 (ii)에 의해 $\alpha = \beta$가 되어 $\alpha \prec \beta$에 어긋난다. 따라서 $\alpha + \gamma \prec \beta + \gamma$이다. 거꾸로 $\alpha + \gamma \prec \beta + \gamma$라 하자. $\alpha \prec \beta$가 아니면 순서 (3)의 (ii)에 의해 $\beta \preceq \alpha$이고, (나)에 의해 $\beta + \gamma \preceq \alpha + \gamma$이다. 이는 순서 (1)의 (iii)에 어긋난다. 따라서 $\alpha \prec \beta$이다.

둘째 문장은 $\alpha$와 $\beta$를 바꾼 첫째 문장에서 나온다. 순서 (3)의 (ii)에 의해 $\alpha \preceq \beta$인 것은 정확히 $\beta \prec \alpha$가 아닐 때이고, 이것은 $\beta + \gamma \prec \alpha + \gamma$가 아닐 때, 곧 $\alpha + \gamma \preceq \beta + \gamma$일 때이다.

**2의 증명.** $\alpha \le \beta$이면 지수 (2)의 (ii)에 의해 $\beta = \alpha + \gamma$인 $\gamma$가 있다. (가)에 의해 $\mathbf{0} \preceq \gamma$이고, (나)에 의해 $\mathbf{0} + \alpha \preceq \gamma + \alpha$, 곧 $\alpha \preceq \beta$이다. 여기에 $\alpha \ne \beta$이면 $\prec$의 정의에 의해 $\alpha \prec \beta$이다.

**3의 증명.** (나)를 두 번 쓰면
$$
\alpha + \gamma \preceq \beta + \gamma \preceq \beta + \delta
$$
이고 추이성에 의해 $\alpha + \gamma \preceq \beta + \delta$이다. $\alpha \prec \beta$이면 (1)에 의해 첫째 부등식이, $\gamma \prec \delta$이면 둘째 부등식이 $\prec$로 성립하고, 순서 (1)의 (iv)에 의해 $\alpha + \gamma \prec \beta + \delta$이다.

**4의 증명.** $n \le 1$이라 하자. 지수 (3)에 의해 $\le$는 전순서이고, 지수 (2)의 (i)과 (iii)에 의해 (가)와 (나)를 만족하므로 단항식 순서이다. $\preceq$가 단항식 순서라 하자. $\alpha \le \beta$이면 (2)에 의해 $\alpha \preceq \beta$이다. $\alpha \le \beta$가 아니면 순서 (3)의 (ii)에 의해 $\beta \le \alpha$이고 $\beta \ne \alpha$이므로 (2)에 의해 $\beta \prec \alpha$이고, 따라서 $\alpha \preceq \beta$가 아니다. 그러므로 $\preceq$와 $\le$는 같은 관계이다.

$n \ge 2$이면 지수 (3)에 의해 $\le$는 전순서가 아니므로 단항식 순서가 아니다.

**5의 증명.** (가1)이 성립하면 $\preceq$는 단항식 순서이므로 (2)에 의해 (가2)가 성립한다. (가2)가 성립하면, 지수 (2)의 (i)에 의해 $\mathbf{0} \le \mathbf{u}_k$이므로 (가3)이 성립한다.

(가3)이 성립한다고 하고, $|\alpha| = d$인 모든 $\alpha$에서 $\mathbf{0} \preceq \alpha$라는 것을 정수 $d \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $d = 0$이면 지수 (4)의 (i)에 의해 $\alpha = \mathbf{0}$이고 $\mathbf{0} \preceq \mathbf{0}$이다. $d \ge 1$이고 $d - 1$에서 성립한다고 하자. $|\alpha| = d$이면 $\alpha \ne \mathbf{0}$이므로, 지수 (4)의 (iv)에 의해 $\alpha = \alpha' + \mathbf{u}_k$이고 $|\alpha'| = d - 1$인 $k$와 $\alpha'$이 있다. 귀납 가정에 의해 $\mathbf{0} \preceq \alpha'$이고, $\mathbf{0} \preceq \mathbf{u}_k$와 (3)에 의해 $\mathbf{0} \preceq \alpha' + \mathbf{u}_k = \alpha$이다. 모든 $\alpha$는 어떤 $d$에서 $|\alpha| = d$이므로 (가1)이 성립한다.

**6의 증명.** 순서 (5)에 의해 $\succeq$는 전순서이다. $\alpha \succeq \beta$이면 $\beta \preceq \alpha$이므로 (나)에 의해 $\beta + \gamma \preceq \alpha + \gamma$, 곧 $\alpha + \gamma \succeq \beta + \gamma$이다. 그러므로 $\succeq$는 (나)를 만족한다. $n \ge 1$이면 $\mathbf{0} \le \mathbf{u}_1$이고 $\mathbf{0} \ne \mathbf{u}_1$이므로 (2)에 의해 $\mathbf{0} \prec \mathbf{u}_1$이다. 순서 (1)의 (iii)에 의해 $\mathbf{u}_1 \preceq \mathbf{0}$이 아니므로 $\mathbf{0} \succeq \mathbf{u}_1$이 아니고, $\succeq$에 대한 (가)는 성립하지 않는다.
:::

## 예시와 반례

:::example[비교 하나가 정하는 것]
$n = 2$이고 $\preceq$가 $(0, 1) \prec (1, 0)$인 단항식 순서라 합시다. (1)에서 $\gamma = (1, 0)$과 $\gamma = (0, 1)$을 차례로 더하면 $(1, 1) \prec (2, 0)$과 $(0, 2) \prec (1, 1)$을 얻습니다. 따라서
$$
(0, 2) \prec (1, 1) \prec (2, 0)
$$
입니다. (2)에 의해 $(0, 1) \prec (0, 2)$이고 $(1, 0) \prec (1, 1)$입니다. 그러나 $(1, 0)$과 $(0, 2)$의 앞뒤는 여기까지의 부등식에 나오지 않습니다.
:::

:::counterexample[전체 차수만 비교하는 관계]
$n = 2$에서 $|\alpha| \le |\beta|$일 때 $\alpha \mathrel{R} \beta$라고 정하면 (가)와 (나)에 해당하는 성질은 성립합니다. 그러나 $(1, 0) \mathrel{R} (0, 1)$이고 $(0, 1) \mathrel{R} (1, 0)$인데 두 벡터는 다르므로 $R$은 반대칭적이 아니고, 전순서가 아닙니다. 전체 차수가 같은 벡터끼리의 앞뒤를 더 정해야 단항식 순서가 됩니다.
:::

:::counterexample[두 수의 자리를 바꾼 전순서]
$n = 1$일 때 $\mathbb{Z}_{\ge 0}^1$의 원소를 그 성분으로 적고
$$
0 \prec 2 \prec 1 \prec 3 \prec 4 \prec 5 \prec \cdots
$$
처럼 $1$과 $2$의 자리만 바꾼 전순서를 봅시다. $0$이 가장 작으므로 (가)는 성립합니다. 그러나 $2 \prec 1$의 양쪽에 $1$을 더하면 $3 \prec 2$이어야 하는데 실제로는 $2 \prec 3$이므로 (나)가 깨집니다. (4)에 의해서도 이 순서는 단항식 순서가 아닙니다.
:::

:::counterexample[거꾸로 된 보통의 순서]
$n = 1$일 때 $\le$를 거꾸로 한 순서에서는 $\cdots \prec 3 \prec 2 \prec 1 \prec 0$입니다. (6)에 의해 (나)는 성립하고 (가)는 성립하지 않습니다. 이 순서에는 가장 작은 원소가 없습니다.
:::

## 확인 질문

:::check[$n = 3$이고 $\mathbf{u}_3 \prec \mathbf{u}_2 \prec \mathbf{u}_1$인 단항식 순서에서 $(1, 1, 0)$과 $(0, 1, 1)$, $(1, 0, 2)$와 $(2, 1, 0)$의 앞뒤는 정해지는가?]
둘 다 정해집니다. $\mathbf{u}_3 \prec \mathbf{u}_1$의 양쪽에 $\mathbf{u}_2$를 더하면 $(0, 1, 1) \prec (1, 1, 0)$입니다. 둘째 쌍은 (3)을 씁니다. $\mathbf{u}_3 \prec \mathbf{u}_1$과 $\mathbf{u}_3 \prec \mathbf{u}_2$를 더하면 $(0, 0, 2) \prec (1, 1, 0)$이고, 양쪽에 $\mathbf{u}_1$을 더하면 $(1, 0, 2) \prec (2, 1, 0)$입니다.
:::

:::check[단항식 순서에서 $\alpha + \beta \preceq \alpha$이면 $\beta$는 무엇인가?]
$\beta = \mathbf{0}$입니다. $\alpha + \beta \preceq \alpha + \mathbf{0}$이므로 (1)에 의해 $\beta \preceq \mathbf{0}$이고, (가)에 의해 $\mathbf{0} \preceq \beta$이므로 반대칭성에 의해 $\beta = \mathbf{0}$입니다.
:::
