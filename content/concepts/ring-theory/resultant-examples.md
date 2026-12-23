---
title: 종결식 계산의 예
title_en: Examples of Resultant Computations
aliases: [두 원의 교점, 합을 근으로 갖는 다항식, 매개곡선의 방정식, 매개변수 소거, examples of resultants]
kind: proposition
field: ring-theory
msc: ["13P15", "14H50"]
level: undergrad
proof: full
summary: 계수가 다항식인 두 다항식의 종결식을 네 가지 문제에서 계산한다. 두 원의 교점과 쌍곡선과 원의 교점을 구하고, 두 다항식의 근의 합을 근으로 갖는 다항식을 만들고, 매개변수로 주어진 평면곡선의 방정식을 얻는다. 얻은 방정식의 영점이 모두 매개변수로 나타나는지도 점마다 따진다.
requires: [function, ring, ring-homomorphism, integral-domain, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, division-algorithm-for-polynomials, evaluation-homomorphism, splitting-field, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, matrix-over-a-ring, determinant-over-a-commutative-ring, sylvester-matrix-and-resultant, resultant-as-determinant-of-multiplication, resultant-and-roots, resultant-and-common-factors]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:138 (resultant_map_map), 475–477 (resultant_eq_prod_eval), 879 (exists_mul_add_mul_eq_C_resultant)"
    checked: original
    note: "계산에 쓰는 세 성질의 근거이다. 계수를 준동형으로 옮긴 종결식, 근을 넣은 값의 곱으로 쓴 종결식, 두 다항식의 배수의 합으로 쓴 종결식이다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Example 21.1 (p.260); 21.5 Exercises, 연습문제 1 (b), (c) (p.275)"
    checked: original
    note: "연습문제는 √3 + ∛5 와 √3 + √2 i 의 유리수체 위의 최소다항식을 구하게 한다. (3)으로 이런 합을 근으로 갖는 다항식을 얻는다. (3)이 주는 것은 합을 근으로 갖는 모닉 다항식이고, 그것이 최소다항식인지는 따로 보아야 한다. Example 21.1 은 예시 '두 제곱근의 합'의 수 √2 + √3 을 유리수체에 붙인 체를 다룬다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Algebraic numbers and algebraic integers 절, alg-NT/numfield.tex:117–124(Remark), :127–137(Example); 장 끝의 문제, :251–254"
    checked: original
    note: "출처는 √2 + √3 이 (x² − 5)² − 24 의 근이라고 적는다. 이것을 펼치면 x⁴ − 10x² + 1 로, 예시 '두 제곱근의 합'에서 얻는 다항식이다. 장 끝의 문제는 √2 + ∛3 을 근으로 갖는 정수 계수 다항식을 찾게 하고, (3)이 이런 물음에 답하는 방법이다."
  - ref: stein-algebraic-number-theory
    loc: "2.3절, Example 2.3.11, p.29"
    checked: original
    note: "출처는 ∛5 와 √2 의 합과 곱의 최소다항식을 Sage 로 구하고, 합의 것으로 x⁶ − 6x⁴ − 10x³ + 12x² − 60x + 17 을 적는다. (3)과 같은 종류의 물음이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $D$가 다항식환 $k[X]$이거나 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]] $k[X, Y]$이라 하자. 이 $D$는 정역이다. (1)–(3)에서는 $D = k[X]$로 두고 $D$ 위의 [[polynomial-ring|다항식환]]의 부정원을 $Y$로 쓰며, (4)에서는 $D = k[X, Y]$로 두고 $D$ 위의 다항식환의 부정원을 $T$로 쓴다. 종결식 $\mathfrak{R}_{m,n}$은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것이고, 원소 앞의 정수는 정수배이다. $D$의 원소에 $x, y \in k$를 대입하고 $Y$나 $T$에 $k$의 원소를 대입한 값이 $0$인지로 영점을 말한다. 다음이 성립한다.

1. (두 원) $A, C \in k[X]$이면 $\mathfrak{R}_{2,2}(Y^2 + A, Y^2 + C) = (A - C)^2$이다. 특히
   $$
   \begin{aligned}
   &f = X^2 + Y^2 - 4, \\
   &g = (X - 1)^2 + Y^2 - 4
   \end{aligned}
   $$
   이면 $\mathfrak{R}_{2,2}(f, g) = (2X - 1)^2$이다.
2. (쌍곡선과 원) $c \in k$이면
   $$
   \begin{aligned}
   &\mathfrak{R}_{1,2}(XY - 1,\ X^2 + Y^2 - c) \\
   &\quad = X^4 - cX^2 + 1
   \end{aligned}
   $$
   이다. 특히 $c = 2$이면 $(X^2 - 1)^2$이다.
3. (근의 합) $p, q \in k[X]$가 차수가 각각 $m, n \ge 1$인 모닉 다항식이라 하자. $p$의 부정원을 $Y$로 바꾸어 쓴 다항식을 $p(Y)$로 쓰고, $q(X - Y) = \sum_{j=0}^{n} \operatorname{coef}_j(q)\,(X - Y)^j$라 하자. 둘 다 $k[X][Y]$의 원소이고 $Y$에 대한 차수는 각각 $m$, $n$이다. $\sigma = \mathfrak{R}_{m,n}(p(Y), q(X - Y)) \in k[X]$로 두면 다음이 성립한다. $E$는 체이고 $\varphi : k \to E$는 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이다.
   - (i) $\alpha \in E$가 $p^\varphi$의 근이고 $\beta \in E$가 $q^\varphi$의 근이면 $\alpha + \beta$는 $\sigma^\varphi$의 근이다.
   - (ii) $p^\varphi = (X - \alpha_1) \cdots (X - \alpha_m)$이고 $q^\varphi = (X - \beta_1) \cdots (X - \beta_n)$이면 $\sigma^\varphi$는 모든 $(i, j) \in \{1, \dots, m\} \times \{1, \dots, n\}$에 걸친 $X - \alpha_i - \beta_j$의 곱이다. $\sigma$는 차수가 $mn$인 모닉 다항식이다.
4. (매개곡선) $h = \mathfrak{R}_{2,3}(T^2 + T - X,\ T^3 - Y) \in k[X, Y]$라 하면
   $$
   h = Y^2 + 3XY + Y - X^3
   $$
   이다. $x, y \in k$에 대하여 다음이 성립한다.
   - (i) $x = t^2 + t$, $y = t^3$인 $t \in k$가 있으면 $h(x, y) = 0$이다.
   - (ii) $h(x, y) = 0$이고 $x \ne -1$이면 $x = t^2 + t$, $y = t^3$인 $t \in k$가 정확히 하나 있고 $t = (x + y)(x + 1)^{-1}$이다.
   - (iii) $h(-1, y) = 0$인 것은 정확히 $y = 1$일 때이다. $-1 = t^2 + t$, $1 = t^3$인 $t \in k$가 있는 것은 정확히 $t^2 + t + 1 = 0$인 $t \in k$가 있을 때이다.
:::

:::english
Let $k$ be a field and let $D$ be the polynomial ring $k[X]$ or the polynomial ring $k[X, Y]$ in several variables; $D$ is an integral domain. In 1–3 we take $D = k[X]$ and write $Y$ for the indeterminate of the polynomial ring over $D$; in 4 we take $D = k[X, Y]$ and write $T$ for it. The resultant $\mathfrak{R}_{m,n}$ is that of the entry on the Sylvester matrix, and an integer in front of an element means an integer multiple. Zeros are understood by substituting $x, y \in k$ in elements of $D$ and an element of $k$ for $Y$ or $T$. The following hold.

1. (Two circles) If $A, C \in k[X]$, then $\mathfrak{R}_{2,2}(Y^2 + A, Y^2 + C) = (A - C)^2$. In particular, if
   $$
   \begin{aligned}
   &f = X^2 + Y^2 - 4, \\
   &g = (X - 1)^2 + Y^2 - 4,
   \end{aligned}
   $$
   then $\mathfrak{R}_{2,2}(f, g) = (2X - 1)^2$.
2. (A hyperbola and a circle) If $c \in k$, then
   $$
   \begin{aligned}
   &\mathfrak{R}_{1,2}(XY - 1,\ X^2 + Y^2 - c) \\
   &\quad = X^4 - cX^2 + 1.
   \end{aligned}
   $$
   In particular it is $(X^2 - 1)^2$ for $c = 2$.
3. (Sums of roots) Let $p, q \in k[X]$ be monic of degrees $m, n \ge 1$, respectively. Write $p(Y)$ for $p$ with its indeterminate replaced by $Y$, and $q(X - Y) = \sum_{j=0}^{n} \operatorname{coef}_j(q)\,(X - Y)^j$. Both are elements of $k[X][Y]$, of degrees $m$ and $n$ in $Y$. Put $\sigma = \mathfrak{R}_{m,n}(p(Y), q(X - Y)) \in k[X]$. Then the following hold, where $E$ is a field and $\varphi : k \to E$ is a ring homomorphism with $\varphi(1) = 1$.
   - (i) If $\alpha \in E$ is a root of $p^\varphi$ and $\beta \in E$ is a root of $q^\varphi$, then $\alpha + \beta$ is a root of $\sigma^\varphi$.
   - (ii) If $p^\varphi = (X - \alpha_1) \cdots (X - \alpha_m)$ and $q^\varphi = (X - \beta_1) \cdots (X - \beta_n)$, then $\sigma^\varphi$ is the product of $X - \alpha_i - \beta_j$ over all $(i, j) \in \{1, \dots, m\} \times \{1, \dots, n\}$. The polynomial $\sigma$ is monic of degree $mn$.
4. (A parametrized curve) Let $h = \mathfrak{R}_{2,3}(T^2 + T - X,\ T^3 - Y) \in k[X, Y]$. Then
   $$
   h = Y^2 + 3XY + Y - X^3.
   $$
   For $x, y \in k$ the following hold.
   - (i) If there is $t \in k$ with $x = t^2 + t$ and $y = t^3$, then $h(x, y) = 0$.
   - (ii) If $h(x, y) = 0$ and $x \ne -1$, there is exactly one $t \in k$ with $x = t^2 + t$ and $y = t^3$, namely $t = (x + y)(x + 1)^{-1}$.
   - (iii) $h(-1, y) = 0$ if and only if $y = 1$. There is $t \in k$ with $-1 = t^2 + t$ and $1 = t^3$ if and only if there is $t \in k$ with $t^2 + t + 1 = 0$.
:::

## 직관

네 문제는 모두 같은 일을 합니다. 두 식에 함께 나오는 문자 하나를 골라 그 문자의 다항식으로 보고, 공통근이 있을 조건을 종결식으로 적습니다. (1)과 (2)에서는 세로 좌표 $Y$를 없애 가로 좌표만의 방정식을 얻고, (4)에서는 매개변수 $T$를 없애 $X$와 $Y$ 사이의 관계를 얻습니다.

(3)은 $\alpha + \beta = x$라는 관계에서 $\alpha$를 없애는 일로 볼 수 있습니다. $\beta = x - \alpha$이므로 $\alpha$는 $p(Y)$와 $q(x - Y)$의 공통근입니다. 두 다항식의 종결식이 $0$이 되는 $x$가 바로 근의 합입니다. 근호를 여러 번 제곱해 없애는 계산을 행렬식 하나로 바꾸어 줍니다.

(4)에서 나온 방정식의 영점이 모두 매개변수로 나타나는지는 따로 물어야 합니다. 여기서는 점 하나만 문제가 되고, 그 점이 나타나는지는 바탕이 되는 체에 달려 있습니다.

## 증명

:::idea
한쪽이 모닉이므로, 다른 쪽을 나눈 나머지로 만든 작은 행렬의 행렬식을 계산한다. (4)의 (ii)에서는 공통근 $t$를 나머지에 대입하면 $t$의 일차식이 되어 $t$가 바로 풀린다.
:::

:::hint
$Y^2 + C$를 $Y^2 + A$로 나눈 나머지는 무엇인가요? 거기에 $Y$를 곱한 것의 나머지는요?
:::

:::hint
$T^2$을 $X - T$로 바꾸어 $T^3$을 줄여 보세요.
:::

:::proof
"나머지 항목"은 [[resultant-as-determinant-of-multiplication|종결식은 곱하기 사상의 행렬식이다]]를 뜻한다. $\operatorname{Rem}$은 그 항목의 행렬이고, 모닉인 $f$에 대하여 $\mathfrak{R}_{m,n}(f, g) = \det \operatorname{Rem}_f(g)$라는 그 (1)을 쓴다. 환 $D$가 정역이라는 것은 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)와 [[degree-of-a-polynomial|다항식의 차수]]에 있다.

**1의 증명.** $Y^2 + C$를 $Y^2 + A$로 나눈 나머지는 $C - A \in D$이고 $Y(Y^2 + C)$의 나머지는 $(C - A)Y$이다. 따라서 $\operatorname{Rem} = (C - A)I_2$이고 행렬식은 $(C - A)^2$이다. 특히 $A = X^2 - 4$, $C = (X - 1)^2 - 4$이면 $A - C = 2X - 1$이다.

**2의 증명.** $a_1 = X$, $a_0 = -1$이고 $X^2 + Y^2 - c$는 $Y$에 대하여 모닉이다. 실베스터 행렬식은
$$
\det \begin{pmatrix} X & -1 & 0 \\ 0 & X & -1 \\ 1 & 0 & X^2 - c \end{pmatrix}
$$
이고, 첫째 열로 전개하면 $X \cdot X(X^2 - c) + 1 \cdot (-1)(-1) = X^4 - cX^2 + 1$이다.

**3의 증명.** $q(X - Y)$의 $Y^n$의 계수는 $(-1)^n \ne 0$이므로 $Y$에 대한 차수가 $n$이다.

(i) $\theta : k[X] \to E$를 $\theta(u) = u^\varphi(\alpha + \beta)$인 환 준동형이라 하자([[evaluation-homomorphism|대입 준동형]]의 (6)). $p(Y)$의 계수를 $\theta$로 옮긴 다항식에 $\alpha$를 대입하면 $p^\varphi(\alpha) = 0$이고, $q(X - Y)$의 계수를 $\theta$로 옮긴 다항식은 $\sum_j \varphi(\operatorname{coef}_j(q))(\alpha + \beta - Y)^j$이므로 $\alpha$를 대입하면 $q^\varphi(\beta) = 0$이다. [[resultant-and-common-factors|종결식과 공통인수]]의 (1)을 $D = k[X]$에 써서 $\sigma = u\,p(Y) + v\,q(X - Y)$로 쓰고 계수를 $\theta$로 옮긴 뒤 $\alpha$를 대입하면 $\sigma^\varphi(\alpha + \beta) = \theta(\sigma) = 0$이다.

(ii) $\varphi$의 계수 사상 $k[X] \to E[X]$로 옮기면 종결식의 계수 옮기기(실베스터 행렬과 종결식의 (5))에 의해 $\sigma^\varphi = \mathfrak{R}_{m,n}(p^\varphi(Y), q^\varphi(X - Y))$이고, $E[X][Y]$에서 $p^\varphi(Y) = (Y - \alpha_1) \cdots (Y - \alpha_m)$이다. $E[X]$는 정역이므로 [[resultant-and-roots|근으로 쓴 종결식]]의 (2)에 의해 이것은 $q^\varphi(X - \alpha_1) \cdots q^\varphi(X - \alpha_m)$이다. 여기서 $q^\varphi(X - \alpha_i)$는 $q^\varphi(X - Y)$의 $Y$에 $\alpha_i$를 대입한 $E[X]$의 원소이고, $(X - \alpha_i - \beta_1) \cdots (X - \alpha_i - \beta_n)$과 같다. 이것을 $i$에 걸쳐 곱하고 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]의 (7)을 쓰면 첫 문장을 얻는다. 이 곱은 차수가 $mn$인 모닉 다항식이다(같은 항목의 (10)의 (i)).

[[splitting-field|분해체]]의 (10)을 두 번 써서 $p^\varphi$와 $q^\varphi$가 모두 분해되는 $E$와 단사 준동형 $\varphi$를 얻을 수 있다. 먼저 $p$가 분해되는 체로 옮기고, 거기서 $q$를 옮긴 것이 분해되는 체로 옮기면 된다(분해체의 (5)에 의해 $p$를 옮긴 것은 여전히 분해된다). $\sigma^\varphi$가 차수가 $mn$인 모닉 다항식이고 $\varphi$는 단사이므로 $\sigma$도 그렇다.

**4의 증명.** $F = T^2 + T - X$라 하자. $F$로 나눈 나머지를 구할 때 $T^2$을 $X - T$로 바꾸면 되므로, $T^3$의 나머지는 $XT - (X - T) = (X + 1)T - X$이다. 따라서 $T^3 - Y$의 나머지는
$$
(X + 1)T - (X + Y) \qquad (*)
$$
이고, 여기에 $T$를 곱한 것의 나머지는
$$
\begin{aligned}
&(X + 1)(X - T) - (X + Y)T \\
&\quad = -(2X + Y + 1)T \\
&\qquad + X(X + 1)
\end{aligned}
$$
이다. 두 나머지의 계수를 행으로 적은 행렬의 행렬식은
$$
\begin{aligned}
&(2X + Y + 1)(X + Y) \\
&\quad - X(X + 1)^2 \\
&= Y^2 + 3XY + Y - X^3
\end{aligned}
$$
이다.

(i) $x = t^2 + t$, $y = t^3$이면 두 다항식 $T^2 + T - x$와 $T^3 - y$가 공통근 $t$를 가지므로, 종결식과 공통인수의 (1)의 등식에 $X, Y, T$ 대신 $x, y, t$를 넣으면 $h(x, y) = 0$이다.

(ii) $X$, $Y$에 $x$, $y$를 넣는 것은 환 준동형 $D \to k$이므로 $\mathfrak{R}_{2,3}(T^2 + T - x, T^3 - y) = h(x, y) = 0$이다. $T^2 + T - x$는 모닉이므로 분해체의 (10)과 종결식과 공통인수의 (4)에 의해 체 $E$와 단사 준동형 $\varphi : k \to E$, 두 다항식을 옮긴 것의 공통근 $t \in E$가 있다. $T^3 - y$에서 $T^2 + T - x$의 배수를 뺀 것이 $(*)$에 $x$, $y$를 넣은 것이므로 $\varphi(x + 1)t = \varphi(x + y)$이고, $x \ne -1$이므로 $t = \varphi(t_0)$, $t_0 = (x + y)(x + 1)^{-1} \in k$이다. $\varphi$는 단사이므로 $t_0^2 + t_0 = x$, $t_0^3 = y$이다. $t \in k$가 $x = t^2 + t$, $y = t^3$을 만족하면 $(x + 1)t = x + y$이므로 $t = t_0$뿐이다.

(iii) $h(-1, y) = y^2 - 3y + y + 1 = (y - 1)^2$이다. $t^2 + t + 1 = 0$이면 $t^3 - 1 = (t - 1)(t^2 + t + 1) = 0$이므로 $t^3 = 1$이다. 거꾸로 방향은 첫 등식 그대로이다.
:::

## 예시와 반례

:::example[두 원의 교점]
(1)에서 $k = \mathbb{R}$이라 합시다. 교점의 가로 좌표는 $(2x - 1)^2 = 0$의 근 $x = \frac{1}{2}$뿐이고, $y^2 = 4 - \frac{1}{4} = \frac{15}{4}$이므로 교점은 $\bigl(\frac{1}{2}, \frac{\sqrt{15}}{2}\bigr)$과 $\bigl(\frac{1}{2}, -\frac{\sqrt{15}}{2}\bigr)$입니다. 한 가로 좌표 위에 두 교점이 있고, 종결식에서는 인수 $2X - 1$이 두 번 나옵니다.
:::

:::example[두 제곱근의 합]
$k = \mathbb{Q}$, $p = X^2 - 2$, $q = X^2 - 3$이면 $q(X - Y) = Y^2 - 2XY + X^2 - 3$을 $Y^2 - 2$로 나눈 나머지는 $-2XY + (X^2 - 1)$입니다. 여기에 $Y$를 곱한 것의 나머지는 $(X^2 - 1)Y - 4X$입니다.
$$
\begin{aligned}
\sigma &= (X^2 - 1)^2 - 8X^2 \\
&= X^4 - 10X^2 + 1
\end{aligned}
$$
(3)에 의해 $\sqrt{2} + \sqrt{3}$은 이 다항식의 근입니다. 나머지 세 근은 $\sqrt{2} - \sqrt{3}$, $-\sqrt{2} + \sqrt{3}$, $-\sqrt{2} - \sqrt{3}$입니다.
:::

:::example[접하는 쌍곡선과 원]
(2)에서 $k = \mathbb{R}$, $c = 2$이면 $x = 1$과 $x = -1$에서 각각 교점 $(1, 1)$, $(-1, -1)$이 하나씩 있습니다. 종결식 $(X - 1)^2(X + 1)^2$에서 두 인수는 모두 두 번 나옵니다. 앞의 두 원과 달리 한 가로 좌표 위의 교점은 하나뿐입니다. 인수가 두 번 나온다는 것만으로는 교점이 둘인지, 하나인데 접하는지 가려지지 않습니다.
:::

:::counterexample[방정식의 영점인데 매개점이 아닌 점]
(4)에서 $k = \mathbb{R}$이면 $h(-1, 1) = 1 - 3 + 1 + 1 = 0$이지만, $t^2 + t + 1$은 실근이 없으므로 $(-1, 1)$은 실수 $t$로 나타나지 않습니다. $k = \mathbb{C}$이면 $t^2 + t + 1 = 0$의 두 근이 모두 이 점으로 가므로, 곡선은 이 점을 두 번 지납니다.
:::

## 확인 질문

:::check[$k$의 표수가 $2$이면 (1)의 두 원은 만나는가?]
$2X - 1 = -1$이므로 종결식은 $1$이고, $0$이 아닌 상수입니다. 두 식의 차가 $2X - 1 = -1$이니 두 식이 함께 $0$이 될 수 없습니다. 더 큰 체로 옮겨도 만나지 않습니다.
:::

:::check[(4)의 식에 $t = 2$를 넣어 확인하면?]
$(x, y) = (6, 8)$이고 $h(6, 8) = 64 + 144 + 8 - 216 = 0$입니다. 거꾸로 $(x + y)(x + 1)^{-1} = \frac{14}{7} = 2$로 매개변수를 되찾습니다.
:::
