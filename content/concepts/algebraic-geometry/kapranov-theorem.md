---
title: 카프라노프 정리
title_en: Kapranov's Theorem
aliases: [열대기하의 기본정리 (초곡면), Kapranov's theorem, fundamental theorem of tropical geometry for hypersurfaces]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "12J25"]
level: undergrad
summary: 값매김이 있는 대수적으로 닫힌 체에서 다항식의 영점의 값매김을 모두 모으면, 그 다항식의 열대 초곡면의 점 가운데 좌표가 값군에 드는 것 전체와 같다.
requires: [valuation-on-a-field, tropicalization-of-a-polynomial, valuations-of-roots, newton-puiseux-theorem, tropical-polynomial-in-one-variable, tropical-polynomial-in-several-variables, tropical-hypersurface, algebraically-closed-field, polynomial-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, evaluation-homomorphism, exponent-vectors, linear-functions-separating-vertices, standard-inner-product]
proof: full
sources:
  - ref: einsiedler-kapranov-lind-amoebas
    loc: "2.1 절, Theorem 2.1.1, p.3 과 그 증명(Lemma 2.1.4 포함), p.4–5"
    checked: original
    note: "출처는 계수가 자명하지 않은 값매김에 대해 완비인 체에 있고 영점은 그 체의 대수적 폐포에서 잡는 경우를 다루며, 지수가 음수인 로랑 다항식을 쓰고 값매김의 상의 폐포와 견준다. 이 항목은 대수적으로 닫힌 체에서 시작하고, 폐포를 쓰지 않고 좌표가 값군에 드는 점끼리 견주며, 자명한 값매김도 넣는다. 영점의 값매김이 열대 초곡면에 든다는 쉬운 방향은 Lemma 2.1.4 이다. 변수마다 한 변수의 거듭제곱을 대입해 한 변수 다항식의 근의 값매김으로 끝내는 것은 출처와 같다. 거듭제곱의 지수는 출처에서는 최솟값을 주는 지수 가운데 변으로 이어진 것끼리만 가르게 고르고, 이 항목에서는 모든 지수를 가르게 고른다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "4 절, Theorem 4.1 과 Example 4.2, p.8, Example 4.3 다음 문단, p.9"
    checked: original
    note: "출처는 초곡면이 아닌 다양체까지 넣은 기본정리를 적고 초곡면의 경우를 Kapranov 의 것으로 돌린다. 이 항목은 다항식 하나의 경우만 다룬다. Example 4.2 는 퓌죄 급수 위의 직선에서 정리를 확인하는 것으로, 예시 '퓌죄 급수 위의 직선'과 같은 생각이다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.3 절, p.4"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 퓌죄 급수의 체 위의 평면 곡선에서 가장 작은 값매김이 두 번 나와야 한다는 쉬운 방향을 설명하고, 거꾸로의 포함을 Kapranov 의 정리로 인용한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$K$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $\operatorname{val}$이 $K$의 [[valuation-on-a-field|값매김]], $\Gamma = \{\operatorname{val}(a) : a \in K^\times\}$가 그 값군이라 하자. $n$은 자연수이고 $f \in K[X_1, \dots, X_n]$은 영다항식이 아니다. 계수 $\operatorname{coef}_\alpha$와 받침 $\operatorname{supp} f$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 것이고, $y \in K^n$을 [[substitution-in-several-variables|대입한 값]]은 $f(y)$이다.

**열대화.** $\operatorname{supp} f$는 $\mathbb{Z}^n$의 공집합이 아닌 유한 부분집합이다. 지수 집합이 $\operatorname{supp} f$이고 $\alpha$의 계수가 $\operatorname{val}(\operatorname{coef}_\alpha(f))$인 [[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]]을 $f$의 **열대화**(tropicalization)라 하고 $\operatorname{trop} f$로 쓴다. 곧 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
&(\operatorname{trop} f)(x) \\
&\quad = \min_{\alpha \in \operatorname{supp} f} \bigl(\operatorname{val}(\operatorname{coef}_\alpha(f)) + \langle \alpha, x \rangle\bigr)
\end{aligned}
$$
이다. $V(\operatorname{trop} f)$는 그 [[tropical-hypersurface|열대 초곡면]]이다. $y \in (K^\times)^n$, 곧 성분이 모두 $0$이 아닌 $y$에 대하여 $\operatorname{val}(y) = (\operatorname{val}(y_1), \dots, \operatorname{val}(y_n)) \in \Gamma^n$으로 쓴다. 다음이 성립한다.

1. (점마다) $w \in \Gamma^n$이 $V(\operatorname{trop} f)$의 점인 것은 정확히 $f(y) = 0$이고 $\operatorname{val}(y) = w$인 $y \in (K^\times)^n$이 있을 때이다.
2. (집합으로)
   $$
   \begin{aligned}
   &\{\operatorname{val}(y) : y \in (K^\times)^n,\ f(y) = 0\} \\
   &\quad = V(\operatorname{trop} f) \cap \Gamma^n
   \end{aligned}
   $$
   이다.
:::

:::english
Let $K$ be an algebraically closed field, $\operatorname{val}$ a valuation on $K$, and $\Gamma = \{\operatorname{val}(a) : a \in K^\times\}$ its value group. $n$ is a natural number and $f \in K[X_1, \dots, X_n]$ is not the zero polynomial. The coefficients $\operatorname{coef}_\alpha$ and the support $\operatorname{supp} f$ are those of the polynomial ring in several variables, and $f(y)$ is the value obtained by substituting $y \in K^n$.

**Tropicalization.** $\operatorname{supp} f$ is a nonempty finite subset of $\mathbb{Z}^n$. The tropical polynomial in $n$ variables with exponent set $\operatorname{supp} f$ and coefficient $\operatorname{val}(\operatorname{coef}_\alpha(f))$ at $\alpha$ is called the **tropicalization** of $f$ and denoted by $\operatorname{trop} f$. That is, for $x \in \mathbb{R}^n$
$$
\begin{aligned}
&(\operatorname{trop} f)(x) \\
&\quad = \min_{\alpha \in \operatorname{supp} f} \bigl(\operatorname{val}(\operatorname{coef}_\alpha(f)) + \langle \alpha, x \rangle\bigr).
\end{aligned}
$$
$V(\operatorname{trop} f)$ is its tropical hypersurface. For $y \in (K^\times)^n$, that is, for $y$ whose components are all different from $0$, we write $\operatorname{val}(y) = (\operatorname{val}(y_1), \dots, \operatorname{val}(y_n)) \in \Gamma^n$. The following hold.

1. (Pointwise) A point $w \in \Gamma^n$ lies in $V(\operatorname{trop} f)$ exactly when there is $y \in (K^\times)^n$ with $f(y) = 0$ and $\operatorname{val}(y) = w$.
2. (As sets)
   $$
   \begin{aligned}
   &\{\operatorname{val}(y) : y \in (K^\times)^n,\ f(y) = 0\} \\
   &\quad = V(\operatorname{trop} f) \cap \Gamma^n.
   \end{aligned}
   $$
:::

## 직관

방정식 $f(y) = 0$의 해를 찾는 대신, 해의 성분들이 얼마나 큰지만 묻는다고 합시다. 여러 항을 더해 $0$이 되려면 가장 큰 항이 혼자여서는 안 됩니다. 혼자라면 나머지를 다 합쳐도 지울 수 없습니다. 이것이 한쪽 방향이고, 열대 초곡면의 정의가 바로 이 조건입니다. 값매김은 큰 원소에 작은 수를 주므로 "가장 큰 항"이 "최솟값을 주는 항"으로 읽힙니다.

놀라운 것은 거꾸로의 방향입니다. 크기만 맞으면 실제 해가 있습니다. 변수가 하나이면 [[valuations-of-roots|근의 값매김]]이 이미 말해 준 것입니다. 변수가 여럿이면 해를 고를 자유가 많으므로, 변수들을 모두 새 변수 하나의 거듭제곱으로 묶어도 해가 남습니다. 다만 묶을 때 서로 다른 항이 겹쳐 지워지면 안 되므로, 거듭제곱의 지수를 항이 겹치지 않게 고릅니다.

## 증명

:::idea
$\operatorname{val}(z_i) = w_i$인 $z_i$를 잡고 $y_i = z_i \zeta^{b_i}$ 꼴의 영점을 찾습니다. $\zeta$는 한 변수 다항식의 근이고, 값매김이 $0$이면 됩니다. 지수 벡터 $b$를 $f$의 지수들을 가르게 고르면 한 변수 다항식의 계수가 $f$의 계수와 하나씩 대응합니다.
:::

:::hint
$b \in \mathbb{Z}_{\ge 0}^n$이 $\operatorname{supp} f$를 가르면 $f(z_1T^{b_1}, \dots, z_nT^{b_n})$의 계수는 무엇입니까? 그 열대화의 $0$에서 최솟값을 주는 항은 몇 개입니까?
:::

:::proof
$S = \operatorname{supp} f$, $a_\alpha = \operatorname{coef}_\alpha(f)$, $F = \operatorname{trop} f$라 하자. $y \in (K^\times)^n$이고 $\alpha \in S$이면 $y^\alpha = y_1^{\alpha_1} \cdots y_n^{\alpha_n} \ne 0$이고, 값매김의 (i)과 (1)에 의해
$$
\begin{aligned}
&\operatorname{val}(a_\alpha y^\alpha) \\
&\quad = \operatorname{val}(a_\alpha) + \langle \alpha, \operatorname{val}(y) \rangle
\end{aligned}
$$
이다.

**(1)의 충분성.** $f(y) = 0$이고 $\operatorname{val}(y) = w$라 하자. $f(y)$는 $0$이 아닌 원소 $a_\alpha y^\alpha$($\alpha \in S$)의 합이고 그 합이 $0$이다. 값매김의 (3)의 (iii)에 의해 $\operatorname{val}(a_\alpha y^\alpha)$의 최소를 주는 $\alpha$가 둘 이상이다. 위의 식에 의해 이런 $\alpha$ 전체가 $A_F(w)$이므로 $w \in V(F)$이다.

**(1)의 필요성.** $w \in \Gamma^n \cap V(F)$라 하자. $i = 1, \dots, n$마다 $\operatorname{val}(z_i) = w_i$인 $z_i \in K^\times$를 하나씩 잡는다. [[linear-functions-separating-vertices|꼭짓점을 가르는 일차함수]]의 (1)에 의해 자연수 $t$가 있어 $b = (1, t, \dots, t^{n-1})$은 $S$의 서로 다른 두 원소에서 서로 다른 내적을 갖는다. $b$의 성분은 자연수이므로 $\alpha \in S$에서 $\langle \alpha, b \rangle$는 $0$ 이상인 정수이고 서로 다르다. 한 변수 다항식
$$
h = \sum_{\alpha \in S} a_\alpha z^\alpha\, T^{\langle \alpha, b \rangle} \in K[T]
$$
를 생각하자. $z^\alpha = z_1^{\alpha_1} \cdots z_n^{\alpha_n}$이다. 지수가 서로 다르므로 $h$의 차수 $\langle \alpha, b \rangle$의 계수는 $a_\alpha z^\alpha \ne 0$이고 다른 계수는 $0$이다. 그 값매김은 $\operatorname{val}(a_\alpha) + \langle \alpha, w \rangle$이므로 [[tropicalization-of-a-polynomial|한 변수 다항식의 열대화]] $\operatorname{trop} h$의 $0$에서의 값은 $F(w)$이고, 최솟값을 주는 지수 전체는 $\alpha \in A_F(w)$에 대한 $\langle \alpha, b \rangle$ 전체이다. $w \in V(F)$이므로 이런 지수는 둘 이상이고, $0$은 $\operatorname{trop} h$의 열대 근이다.

$h$는 $0$이 아닌 계수를 둘 이상 가지므로 차수가 $1$ 이상이다. $K$가 대수적으로 닫혀 있으므로 [[valuations-of-roots|근의 값매김]]의 (3)에 의해 $h(\zeta) = 0$이고 $\operatorname{val}(\zeta) = 0$인 $\zeta \in K^\times$가 있다. $y_i = z_i \zeta^{b_i}$로 두면 $y_i \ne 0$이고 $\operatorname{val}(y_i) = w_i + b_i \cdot 0 = w_i$이다. $y^\alpha = z^\alpha \zeta^{\langle \alpha, b \rangle}$이므로
$$
\begin{aligned}
f(y) &= \sum_{\alpha \in S} a_\alpha z^\alpha \zeta^{\langle \alpha, b \rangle} \\
&= h(\zeta) = 0
\end{aligned}
$$
이다.

**(2)의 증명.** $y \in (K^\times)^n$이면 $\operatorname{val}(y) \in \Gamma^n$이다. 따라서 왼쪽 집합은 (1)의 조건을 만족하는 $w \in \Gamma^n$ 전체이고, (1)에 의해 오른쪽과 같다.
:::

## 예시와 반례

:::example[퓌죄 급수 위의 직선]
$K$가 복소수 계수의 퓌죄 급수의 체 $\mathbb{C}\{\{t\}\}$이면 값군은 $\mathbb{Q}$이고, [[newton-puiseux-theorem|뉴턴–퓌죄 정리]]에 의해 $K$는 대수적으로 닫혀 있습니다. $f = X_1 + X_2 + t$의 열대화는 $\min\{x_1, x_2, 1\}$이고, 열대 초곡면은 점 $(1, 1)$에서 나가는 세 반직선입니다. 점 $(1, 3)$은 $y = (-t - t^3,\ t^3)$에서, 점 $(-2, -2)$는 $y = (t^{-2},\ -t^{-2} - t)$에서, 점 $(1, 1)$은 $y = (t, -2t)$에서 나옵니다. 열대 초곡면 밖의 점 $(2, 3)$에서는 $\operatorname{val}(y_1 + y_2 + t) = 1$이므로 영점이 없습니다.
:::

:::example[자명한 값매김]
$\operatorname{val}$이 자명하면 $\Gamma = \{0\}$이고 모든 계수의 값매김이 $0$이므로, 원점에서는 모든 지수가 최솟값을 줍니다. 정리는 "$f$가 성분이 모두 $0$이 아닌 영점을 갖는 것은 정확히 $f$의 항이 둘 이상일 때"라는 말이 됩니다. $f = X_1X_2$에는 그런 영점이 없고 $f = X_1X_2 - 1$에는 $(1, 1)$이 있습니다.
:::

:::counterexample[대수적으로 닫히지 않은 체]
$K = \mathbb{Q}$에 자명한 값매김을 주고 $f = X_1^2 + 1$이라 합시다. $\operatorname{trop} f = \min\{0, 2x_1\}$이고 $0$은 열대 초곡면의 점입니다. 그러나 $\mathbb{Q}$에는 $f$의 영점이 없습니다. (1)의 필요성은 체가 대수적으로 닫혀 있다는 가정을 씁니다.
:::

## 확인 질문

:::check[$w \in V(\operatorname{trop} f)$이지만 $w \notin \Gamma^n$이면 (1)은 무엇을 말합니까?]
$\operatorname{val}(y) = w$인 $y$가 아예 없으므로 영점도 없습니다. 예컨대 퓌죄 급수의 체에서 $f = X_1 - X_2$이면 $V(\operatorname{trop} f)$는 직선 $x_1 = x_2$이고, 그 점 $(\sqrt{2}, \sqrt{2})$는 어떤 $y$의 값매김도 아닙니다.
:::

:::check[증명에서 $b = (1, 1, \dots, 1)$로 두면 무엇이 잘못될 수 있습니까?]
서로 다른 항이 같은 차수로 모여 지워질 수 있습니다. $f = X_1 - X_2 + X_1X_2$이고 $w = (0, 0)$, $z = (1, 1)$이면 $h = T - T + T^2 = T^2$이고 $0$이 아닌 근이 없습니다. $b = (1, 2)$이면 $h = T - T^2 + T^3$이고 값매김이 $0$인 근이 있습니다.
:::
