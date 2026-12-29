---
title: 조합적 영점정리
title_en: Combinatorial Nullstellensatz
aliases: [앨런의 조합적 영점정리, 다항식 방법, combinatorial nullstellensatz, polynomial method, CNSS]
kind: theorem
field: combinatorics
msc: ["05E40", "12E05"]
level: undergrad
summary: 체 위의 여러 변수 다항식의 전체 차수가 어떤 단항식의 차수와 같고 그 단항식의 계수가 0 이 아니면, 부정원마다 그 지수보다 원소가 많은 유한집합을 주었을 때 그 가운데에서 고른 어떤 점에서 값이 0 이 아님을 증명한다. 상자 위에서 0 인 다항식의 계수를 0 으로 만드는 꼴로도 적는다.
requires: [set, function, finite-set, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, well-ordering-principle, ring, field, integral-domain, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, polynomials-vanishing-everywhere-in-several-variables]
proof: full
sources:
  - ref: michalek-combinatorial-nullstellensatz
    loc: "Theorem 1 과 그 증명, p. 1"
    checked: original
    note: "Theorem 1 이 이 항목의 (1)이다. 증명도 같은 길이다: 전체 차수에 대한 귀납법을 쓰고, 부정원 하나를 골라 그 부정원에서 A_1 의 원소 a 를 뺀 일차식으로 나눈다. 출처는 나눗셈을 부정원 하나의 다항식의 나눗셈으로 하고 몫의 계수가 0 이 아니라는 것을 가정에서 따라 나온다고 적는데, 이 항목은 몫과 나머지를 단항식마다 식으로 적어 그 계수를 셈한다. 출처의 귀납법은 차수가 1 인 경우를 자명하다고 두고 시작하고, 이 항목은 0 에서 시작한다. 출처는 F 가 정역이어도 정리가 참이라고 덧붙이고, 차가 영인자가 아닌 원소들로 된 집합이면 단위원을 갖는 가환환에서도 증명이 통한다고 적는다."
  - ref: freed-combinatorial-nullstellensatz
    loc: "Introduction, Theorem 1 과 Theorem 2, p. 1"
    checked: original
    note: "Theorem 1 이 이 항목의 (1)과 같은 진술이고 증명은 없다. Theorem 2 는 전체 차수의 조건을, 그 단항식이 다항식에 나오는 단항식 가운데 성분별 순서로 극대라는 조건으로 약하게 한 꼴이다. 이 항목은 그 꼴을 다루지 않는다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Nullstellensatz.lean:235, combinatorial_nullstellensatz_exists_eval_ne_zero; 파일 머리의 설명, Nullstellensatz.lean:14–35; combinatorial_nullstellensatz_exists_linearCombination, Nullstellensatz.lean:200; eq_zero_of_eval_zero_at_prod_finset, Nullstellensatz.lean:63"
    checked: original
    note: "정역 위에서 (1)과 같은 진술이다. 증명은 다르다. 상자 위에서 0 인 다항식을 부정원마다의 일차식의 곱 ∏(X_i − r) 들의 다항식 계수 일차결합으로 쓰고, 그 식에서 계수를 비교한다. 파일 머리의 설명은 부정원마다의 차수가 집합의 크기보다 작으면 다항식이 0 이라는 정리도 함께 적는다. 이 사이트의 '모든 점에서 0 인 여러 변수 다항식'의 (1)이 그것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수이며 $P = F[X_1, \dots, X_n]$이라 하자. 계수 $\operatorname{coef}_\alpha$와 받침은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, 지수 벡터 $t = (t_1, \dots, t_n)$과 $|t| = t_1 + \cdots + t_n$은 [[exponent-vectors|지수 벡터]]의 것이다. 전체 차수 $\operatorname{tdeg}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이고, $F^n$과 대입한 값 $f(s)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. 유한집합과 원소의 개수 $|S|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

$t \in \mathbb{Z}_{\ge 0}^{n}$이고 $S_1, \dots, S_n$이 모든 $i \in \{1, \dots, n\}$에서 $|S_i| > t_i$인 $F$의 유한 부분집합이라 하자.

1. ($0$이 아닌 값) $f \in P$가 $f \ne 0$, $\operatorname{tdeg} f = |t|$, $\operatorname{coef}_t(f) \ne 0$을 만족하면, 모든 $i$에서 $s_i \in S_i$이고 $f(s) \ne 0$인 $s \in F^n$이 있다.
2. (계수로 쓴 꼴) $f \in P$가 $0$이거나 $\operatorname{tdeg} f \le |t|$라 하자. 모든 $i$에서 $s_i \in S_i$인 모든 $s \in F^n$에서 $f(s) = 0$이면 $\operatorname{coef}_t(f) = 0$이다.
:::

:::english
Let $F$ be a field, let $n$ be a positive integer, and let $P = F[X_1, \dots, X_n]$. The coefficient $\operatorname{coef}_\alpha$, the exponent vector $t = (t_1, \dots, t_n)$ with $|t| = t_1 + \cdots + t_n$, the total degree $\operatorname{tdeg}$ and the value $f(s)$ at $s \in F^n$ are those of the items on polynomial rings in several variables, exponent vectors, total degree, and substitution. $|S|$ is the number of elements of a finite set $S$.

Let $t \in \mathbb{Z}_{\ge 0}^{n}$ and let $S_1, \dots, S_n$ be finite subsets of $F$ with $|S_i| > t_i$ for all $i \in \{1, \dots, n\}$.

1. (A nonzero value) If $f \in P$ satisfies $f \ne 0$, $\operatorname{tdeg} f = |t|$ and $\operatorname{coef}_t(f) \ne 0$, then there is $s \in F^n$ with $s_i \in S_i$ for all $i$ and $f(s) \ne 0$.
2. (In terms of the coefficient) Let $f \in P$ be $0$ or satisfy $\operatorname{tdeg} f \le |t|$. If $f(s) = 0$ for all $s \in F^n$ with $s_i \in S_i$ for all $i$, then $\operatorname{coef}_t(f) = 0$.
:::

## 직관

한 변수 다항식의 차수가 $d$이면 근은 많아야 $d$개입니다. 그래서 서로 다른 수 $d + 1$개를 넣어 보면 그 가운데 하나에서는 값이 $0$이 아닙니다. 이 정리는 그 사실을 여러 변수로 옮긴 것입니다. 부정원 $X_i$마다 지수 $t_i$보다 하나라도 많은 값을 준비하고, 그 값들로 만든 상자 모양의 점들에 $f$를 넣어 봅니다.

비슷한 정리로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (1)이 있습니다. 그쪽은 $0$이 아닌 다항식이면 무엇이든 되지만, 준비할 값의 개수가 부정원마다의 차수보다 많아야 합니다. 여기서는 부정원마다의 차수가 커도 됩니다. 차수가 가장 높은 단항식 하나의 계수만 $0$이 아님을 알면, 그 단항식의 지수에 맞춘 작은 상자로 충분합니다.

조합론에서 쓰는 방식은 이렇습니다. 어떤 집합이 너무 작다고 가정하고, 그 가정으로 상자 위의 모든 점에서 $0$인 다항식을 만듭니다. 그러면 (2)에 의해 정해진 계수가 $0$이어야 합니다. 그런데 그 계수는 대개 이항계수처럼 직접 셈할 수 있는 수입니다. 셈한 값이 $0$이 아니면 처음의 가정이 틀린 것입니다. 이런 증명을 **다항식 방법**(polynomial method)이라 부릅니다.

## 증명

:::idea
전체 차수에 대한 귀납법을 쓴다. $t_k \ge 1$인 $k$와 $a \in S_k$를 잡아 $f$를 $X_k - a$로 나누면, 몫은 전체 차수가 하나 작고 나머지에는 $X_k$가 나타나지 않는다. $f$가 상자 위에서 모두 $0$이라면 몫은 $S_k$에서 $a$를 뺀 더 작은 상자 위에서 모두 $0$이 된다.
:::

:::hint
$X_k^j - a^j$은 $X_k - a$로 나누어떨어집니다. 단항식마다 이것을 쓰면 $f = (X_k - a)Q + R$에서 $Q$의 계수를 눈으로 읽을 수 있습니다.
:::

:::hint
$R$의 값은 $X_k$의 자리에 무엇을 넣어도 같습니다. $X_k$의 자리에 $a$를 넣으면 $R$의 값이 무엇인지 알 수 있습니다.
:::

:::proof
**쓰는 사실.** "환의 (k)"는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (k), "대입의 (k)"는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (k), "지수의 (k)"는 [[exponent-vectors|지수 벡터]]의 (k), "전체 차수의 (k)"는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (k)이다. 모든 $i$에서 $s_i \in S_i$인 $s \in F^n$ 전체의 집합을 $S_1, \dots, S_n$의 상자라 부르자.

**나누기.** $f \in P$, $f \ne 0$, $k \in \{1, \dots, n\}$, $a \in F$라 하자. 지수 벡터 $\alpha$의 $k$번째 성분만 $0$으로 바꾼 지수 벡터를 $\alpha^{\circ}$로 쓰면 $X^\alpha = X^{\alpha^{\circ}} X_k^{\alpha_k}$이다(환의 (4)의 (i), (ii)). $\alpha$마다
$$
\begin{aligned}
&q_\alpha = \\
&\ \sum_{i=0}^{\alpha_k - 1} a^{\alpha_k - 1 - i} X^{\alpha^{\circ}} X_k^{i}
\end{aligned}
$$
로 두자($\alpha_k = 0$이면 빈 합 $0$이다). [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $(X_k - a) q_\alpha = X^{\alpha^{\circ}}(X_k^{\alpha_k} - a^{\alpha_k})$이다. 이제
$$
\begin{aligned}
Q &= \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, q_\alpha, \\
R &= \sum_{\alpha \in \operatorname{supp} f} \operatorname{coef}_\alpha(f)\, a^{\alpha_k} X^{\alpha^{\circ}}
\end{aligned}
$$
로 두면 환의 (5)의 (ii)에 의해
$$
f = (X_k - a) Q + R
$$
이다. $s, s' \in F^n$이 $k$번째 항 말고는 모두 같으면, $R$에 나오는 단항식 $X^{\alpha^{\circ}}$의 $k$번째 지수가 $0$이므로 $R(s) = R(s')$이다.

**몫의 계수.** 위에서 $d = \operatorname{tdeg} f = |t|$, $\operatorname{coef}_t(f) \ne 0$, $t_k \ge 1$이라 하고, $\mathbf{u}_k$를 $k$번째 단위 지수라 하자. 다음을 보인다.
$$
\begin{aligned}
&Q \ne 0, \quad \operatorname{tdeg} Q = d - 1, \\
&\operatorname{coef}_{t - \mathbf{u}_k}(Q) = \operatorname{coef}_t(f)
\end{aligned}
$$
$q_\alpha$에 나오는 단항식 $X^{\alpha^{\circ}} X_k^i$의 지수 벡터를 $\gamma$라 하면 $\gamma^{\circ} = \alpha^{\circ}$, $\gamma_k = i < \alpha_k$이고, $\alpha \in \operatorname{supp} f$이면 $|\gamma| = |\alpha| - \alpha_k + i \le d - 1$이다. $q_\alpha$에서 $i$가 다르면 단항식도 다르므로 그 $\gamma$에서의 $q_\alpha$의 계수는 $a^{\alpha_k - 1 - i}$이고 다른 계수는 $0$이다. 따라서 $Q$의 받침의 모든 원소의 전체 차수는 $d - 1$ 이하이다.

$\alpha \in \operatorname{supp} f$이고 $\gamma = t - \mathbf{u}_k$에서의 $q_\alpha$의 계수가 $0$이 아니라 하자. 그러면 $\alpha^{\circ} = \gamma^{\circ} = t^{\circ}$이고 $t_k - 1 < \alpha_k$, 곧 $t_k \le \alpha_k$이다. 또 $|\alpha| \le d = |t|$이고 $\alpha^{\circ} = t^{\circ}$이므로 $\alpha_k \le t_k$이다. 그러므로 $\alpha = t$이고, 이때의 계수는 $a^{t_k - 1 - (t_k - 1)} = a^0 = 1$이다. 따라서 환의 (2)와 (3)의 (iii)에 의해 $\operatorname{coef}_{t - \mathbf{u}_k}(Q) = \operatorname{coef}_t(f) \ne 0$이다. 특히 $Q \ne 0$이고, $|t - \mathbf{u}_k| = d - 1$이므로(지수의 (4)의 (iv)) $\operatorname{tdeg} Q = d - 1$이다.

**1의 증명.** $d = |t|$에 대한 [[mathematical-induction|귀납법]](시작점 $0$)으로, 전체 차수가 $d$인 모든 $f$와 (1)의 가정을 만족하는 모든 $t$, $S_1, \dots, S_n$에서 (1)이 성립함을 보인다.

$d = 0$이면 전체 차수의 (3)의 (i)에 의해 $f$는 $0$이 아닌 상수 다항식이다. 모든 $i$에서 $|S_i| > t_i \ge 0$이므로 $S_i \ne \emptyset$이고, 유한 개의 집합 $S_1, \dots, S_n$에서 원소를 하나씩 잡은 열 $s$가 있다. 대입의 (1)에 의해 $f(s)$는 그 상수이므로 $0$이 아니다.

$d \ge 1$이고 $d - 1$일 때 성립한다고 하자. $t \ne \mathbf{0}$이므로 $t_k \ge 1$인 $k$가 있다(지수의 (4)의 (iv)). $|S_k| > t_k \ge 1$이므로 $a \in S_k$를 잡고, 위와 같이 $f = (X_k - a)Q + R$로 쓰자. 결론을 부정하여 상자의 모든 점에서 $f$의 값이 $0$이라 하자.

$S'_k = S_k - \{a\}$로 두고 $i \ne k$이면 $S'_i = S_i$로 두자. $|S'_k| = |S_k| - 1 > t_k - 1$이므로([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)), $Q$와 $t - \mathbf{u}_k$와 $S'_1, \dots, S'_n$은 전체 차수가 $d - 1$인 경우의 (1)의 가정을 만족한다. 귀납 가정에 의해 모든 $i$에서 $s'_i \in S'_i$이고 $Q(s') \ne 0$인 $s'$이 있다. $s'$의 $k$번째 항을 $a$로 바꾼 열을 $s$라 하자. $s$와 $s'$은 모두 $S_1, \dots, S_n$의 상자에 속하므로 $f(s) = f(s') = 0$이다. 대입의 (2)에 의해
$$
\begin{aligned}
0 = f(s) &= (a - a)Q(s) + R(s) \\
&= R(s)
\end{aligned}
$$
이고, $s$와 $s'$은 $k$번째 항 말고는 같으므로 $R(s') = R(s) = 0$이다. 따라서
$$
0 = f(s') = (s'_k - a)\,Q(s')
$$
이다. $s'_k \in S_k - \{a\}$이므로 $s'_k - a \ne 0$이고, 체는 정역이므로([[field|가역원과 체]]의 (3)) $Q(s') = 0$이다. 이것은 $Q(s') \ne 0$에 어긋난다.

**2의 증명.** $\operatorname{coef}_t(f) \ne 0$이라 하자. 그러면 $f \ne 0$이고 $t \in \operatorname{supp} f$이므로 $\operatorname{tdeg} f \ge |t|$이다. 가정에 의해 $\operatorname{tdeg} f \le |t|$이므로 $\operatorname{tdeg} f = |t|$이다. (1)에 의해 상자 안에 $f(s) \ne 0$인 점 $s$가 있다. 이것은 상자 위의 모든 점에서 $f$의 값이 $0$이라는 가정에 어긋난다.
:::

## 예시와 반례

:::example[부정원마다의 차수보다 작은 상자]
$f = X^2 + XY + Y^2 \in \mathbb{R}[X, Y]$를 $t = (1, 1)$로 봅시다. 전체 차수는 $2 = |t|$이고 $XY$의 계수는 $1$입니다. (1)에 의해 원소가 두 개인 집합 $S_1$, $S_2$를 어떻게 잡아도 $S_1 \times S_2$ 꼴의 네 점 가운데 하나에서는 $f$의 값이 $0$이 아닙니다. $f$의 $X$에 대한 차수와 $Y$에 대한 차수는 모두 $2$이므로, 부정원마다의 차수를 보는 정리([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (1))를 쓰려면 원소가 세 개씩 있어야 합니다.
:::

:::example[네 점 가운데 하나에서만 0 이 아닌 다항식]
$f = X^2 - X + Y^2 - Y + XY \in \mathbb{R}[X, Y]$와 $S_1 = S_2 = \{0, 1\}$을 봅시다. $x, y \in \{0, 1\}$이면 $x^2 = x$, $y^2 = y$이므로 $f(x, y) = xy$입니다. 값이 $0$이 아닌 점은 $(1, 1)$ 하나뿐입니다. 전체 차수는 $2$이고 $XY$의 계수는 $1$이므로 $t = (1, 1)$로 (1)이 말하는 점이 바로 이 점입니다.
:::

:::counterexample[지수와 크기가 같은 집합]
$f = XY \in \mathbb{R}[X, Y]$, $t = (1, 1)$, $S_1 = \{0\}$, $S_2 = \{0, 1\}$로 두면 전체 차수와 계수의 조건은 성립하지만 $|S_1| = 1 = t_1$입니다. $S_1$의 원소는 $0$뿐이므로 $f(0, 0) = f(0, 1) = 0$이고, 값이 $0$이 아닌 점이 없습니다.
:::

:::counterexample[차수가 가장 높지 않은 단항식]
$f = X_1^2 - X_1 \in \mathbb{R}[X_1]$에서 $t = (1)$이면 $\operatorname{coef}_t(f) = -1 \ne 0$이고 $S_1 = \{0, 1\}$은 원소가 두 개이므로 $|S_1| > 1$입니다. 그러나 $f(0) = f(1) = 0$입니다. $\operatorname{tdeg} f = 2$가 $|t| = 1$보다 커서 (1)의 조건이 깨진 경우입니다.
:::

## 확인 질문

:::check[전체 차수가 $2$인 $f \in \mathbb{R}[X, Y]$가 네 점 $(0, 0)$, $(0, 1)$, $(1, 0)$, $(1, 1)$에서 모두 $0$이면 $XY$의 계수는 얼마인가?]
$0$입니다. $t = (1, 1)$, $S_1 = S_2 = \{0, 1\}$로 (2)를 쓰면 됩니다. 예컨대 $f = X^2 - X$와 $f = X^2 - X + 3Y^2 - 3Y$가 그런 다항식이고, 어느 쪽에도 $XY$가 나타나지 않습니다.
:::

:::check[$\mathbb{Z}_2[X, Y]$에서 $f = X^2Y + Y$에 $S_1 = S_2 = \mathbb{Z}_2$로 (1)을 쓸 수 있는가?]
쓸 수 없습니다. 전체 차수가 $3$인 단항식은 $X^2Y$뿐이므로 $t = (2, 1)$이어야 하는데, $|S_1| = 2$는 $t_1 = 2$보다 크지 않습니다. 그래도 $f([0], [1]) = [1]$이므로 값이 $0$이 아닌 점은 있습니다. (1)의 조건은 그런 점이 있기 위한 충분조건이고, 필요조건은 아닙니다.
:::
