---
title: 유리함수체 위의 비튼 곡선
title_en: The Twisted Curve over the Field of Rational Functions
aliases: [매닌의 비튼 곡선, 줄인 비의 차수, twisted curve over rational functions, Manin's twisted curve]
kind: proposition
field: algebraic-geometry
msc: ["11G20", "14H52"]
level: undergrad
proof: full
summary: 원소가 q 개인 유한체 F 위의 타원곡선을 다항식 g = T³ + aT + b 로 비틀어 F 의 유리함수체 위의 타원곡선을 만든다. 이 곡선에는 T 에서 나오는 점과 T^q 에서 나오는 점이 있다. 점의 x좌표를 약분한 분수로 적어 점마다 차수라는 0 이상인 정수를 정하고, 하세 정리의 증명에 쓸 점의 열을 만든다.
requires: [order-of-a-finite-field, polynomial-ring, degree-of-a-polynomial, field-of-fractions, ring-homomorphism, unique-factorization-of-polynomials, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, divisibility-in-integral-domains, squares-in-a-finite-field, frobenius-map, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, x-coordinates-of-sum-and-difference, quadratic-twist-point-count]
sources:
  - ref: ruiz-duarte-top-hasse-weil
    loc: "1절 Manin's proof of the Hasse inequality for genus one, p.2; 3절의 Proposition 3.5 의 증명, pp.7–8"
    checked: original
    note: "출처는 매닌의 논법을 타원곡선 E 의 자기준동형 ψ_n = φ + [n] 으로 요약한다(φ 는 q제곱 프로베니우스). ψ_n 의 x좌표를 서로소인 다항식의 비 u_{1,n}/u_{2,n} 으로 적고, ψ_n 의 차수 d_n 이 두 다항식의 차수 가운데 큰 것이라고 다른 문헌을 가리키며 적는다. 이 항목은 자기준동형 대신 유리함수체 위의 비튼 곡선의 점 P_n = P₀ + n · Q₀ 를 쓴다. P₀ 이 φ 에, Q₀ 이 항등사상에 해당하고, (4)의 차수가 d_n 에 해당한다. 출처는 ψ_n = 0 이면 d_n = 0 으로 두며, (4)의 (iii)이 그것에 해당한다. 비튼 곡선은 출처의 1절에 나오지 않는다. 예시 '원소가 5개인 체에서 P₋₁ 구하기'에서 약분되는 일차식을 삼차식의 값에 따라 세는 것은 종수 2 인 곡선에 대한 Proposition 3.5 의 증명과 같은 방법이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 표수 $p$가 $2$도 $3$도 아니며 $q = |F|$라 하자. $q = 2m + 1$인 자연수 $m$은 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)의 것이다. $(a, b)$는 $F$ 위의 [[elliptic-curve|타원곡선]]이다. 부정원을 $T$로 쓴 [[polynomial-ring|다항식환]] $F[T]$에서
$$
g = T^3 + aT + b
$$
라 하고, $K = \operatorname{Frac} F[T]$와 $\iota : F[T] \to K$는 [[field-of-fractions|분수체]]의 것이다. $K$의 원소
$$
t = \iota(T), \qquad \gamma = \iota(g)
$$
를 둔다. $c \in F$의 상 $\iota(c)$는 상수 다항식 $c$의 상이다. $F$와 $F[T]$를 $K$의 부분집합으로 보지 않는다.

1. (비튼 곡선) $\gamma = t^3 + \iota(a)t + \iota(b) \ne 0$이고, $K$의 표수는 $2$도 $3$도 아니다. $a_* = \gamma^2\iota(a)$, $b_* = \gamma^3\iota(b)$라 하면 $(a_*, b_*)$는 $K$ 위의 타원곡선이다. $X, Y \in K$에 대하여 $(\gamma X, \gamma^2 Y)$가 $E_{a_*,b_*}(K)$의 점인 것은 정확히
   $$
   \gamma Y^2 = X^3 + \iota(a)X + \iota(b)
   $$
   일 때이고, $E_{a_*,b_*}(K)$의 [[points-of-an-elliptic-curve|좌표를 갖는 점]]은 모두 이 꼴로 정확히 한 가지로 쓰인다.
2. ($q$제곱) $F[T]$에서 $g^q = T^{3q} + aT^q + b$이다.
3. (두 점) $Q_0 = (\gamma t, \gamma^2)$과 $P_0 = (\gamma t^q, \gamma^{m+2})$은 $E_{a_*,b_*}(K)$의 점이다.
4. (줄인 비와 차수) $R \in E_{a_*,b_*}(K)$라 하자. $r, s \in F[T]$에 대하여 $(r, s)$가 $R$의 **줄인 비**(reduced ratio)인 것은 정확히 $r$과 $s$를 모두 나누는 [[divisibility-in-integral-domains|기약원]]이 $F[T]$에 없고 $(\gamma\iota(r), \iota(s))$가 $R$의 [[x-coordinates-of-sum-and-difference|x좌표의 비]]일 때이다.
   - (i) 줄인 비가 있다. $(r, s)$가 $R$의 줄인 비이면, $r_1, s_1 \in F[T]$에 대하여 $(r_1, s_1)$이 $R$의 줄인 비인 것은 정확히 $r_1 = cr$, $s_1 = cs$인 $c \in F$, $c \ne 0$이 있을 때이다.
   - (ii) $(r, s)$가 $R$의 줄인 비일 때, $r$과 $s$ 가운데 영다항식이 아닌 것의 [[degree-of-a-polynomial|차수]]의 최댓값을 $\operatorname{rdeg}(R)$로 쓰고 $R$의 **줄인 비의 차수**라 한다. 이것은 $(r, s)$에 상관없이 정해지는 $0$ 이상인 정수이다.
   - (iii) $R = \mathbf{o}$인 것은 정확히 $s = 0$일 때이고, 이때 $r$은 $0$이 아닌 상수이며 $\operatorname{rdeg}(\mathbf{o}) = 0$이다.
5. (점의 열) $(T, 1)$은 $Q_0$의 줄인 비이고 $(T^q, 1)$은 $P_0$의 줄인 비이다. 모든 정수 $n$에 대하여 [[group-law-on-elliptic-curve|타원곡선의 점의 군]]에서
   $$
   \begin{aligned}
   P_n &= P_0 + n \cdot Q_0, \\
   d_n &= \operatorname{rdeg}(P_n)
   \end{aligned}
   $$
   으로 정한다($n = 0$이면 $P_0$은 (3)의 점이다). 그러면 $P_{n+1} = P_n + Q_0$, $P_{n-1} = P_n - Q_0$, $P_n \ne P_{n+1}$이고, $d_n$은 $0$ 이상인 정수이다.
:::

:::english
Let $F$ be a finite field whose characteristic $p$ is neither $2$ nor $3$, let $q = |F| = 2m + 1$, and let $(a, b)$ be an elliptic curve over $F$. In the polynomial ring $F[T]$ put
$$
g = T^3 + aT + b,
$$
let $K = \operatorname{Frac} F[T]$ with the embedding $\iota : F[T] \to K$, and put
$$
t = \iota(T), \qquad \gamma = \iota(g).
$$
We do not regard $F$ and $F[T]$ as subsets of $K$.

1. (The twisted curve) We have $\gamma = t^3 + \iota(a)t + \iota(b) \ne 0$, and the characteristic of $K$ is neither $2$ nor $3$. With $a_* = \gamma^2\iota(a)$ and $b_* = \gamma^3\iota(b)$, the pair $(a_*, b_*)$ is an elliptic curve over $K$. For $X, Y \in K$, the pair $(\gamma X, \gamma^2 Y)$ is a point of $E_{a_*,b_*}(K)$ exactly when
   $$
   \gamma Y^2 = X^3 + \iota(a)X + \iota(b),
   $$
   and every point of $E_{a_*,b_*}(K)$ with coordinates is of this form in exactly one way.
2. (The $q$-th power) In $F[T]$ we have $g^q = T^{3q} + aT^q + b$.
3. (Two points) $Q_0 = (\gamma t, \gamma^2)$ and $P_0 = (\gamma t^q, \gamma^{m+2})$ are points of $E_{a_*,b_*}(K)$.
4. (Reduced ratios and degrees) Let $R \in E_{a_*,b_*}(K)$. For $r, s \in F[T]$ we call $(r, s)$ a **reduced ratio** of $R$ exactly when no irreducible element of $F[T]$ divides both $r$ and $s$ and $(\gamma\iota(r), \iota(s))$ is a ratio for the $x$-coordinate of $R$.
   - (i) A reduced ratio exists. If $(r, s)$ is a reduced ratio of $R$, then for $r_1, s_1 \in F[T]$ the pair $(r_1, s_1)$ is a reduced ratio of $R$ exactly when $r_1 = cr$ and $s_1 = cs$ for some $c \in F$ with $c \ne 0$.
   - (ii) If $(r, s)$ is a reduced ratio of $R$, we write $\operatorname{rdeg}(R)$ for the largest degree of the nonzero ones among $r$ and $s$. This is a nonnegative integer which does not depend on $(r, s)$.
   - (iii) $R = \mathbf{o}$ exactly when $s = 0$; in this case $r$ is a nonzero constant, and $\operatorname{rdeg}(\mathbf{o}) = 0$.
5. (The sequence of points) $(T, 1)$ is a reduced ratio of $Q_0$ and $(T^q, 1)$ is a reduced ratio of $P_0$. For every integer $n$ define, in the group of points,
   $$
   \begin{aligned}
   P_n &= P_0 + n \cdot Q_0, \\
   d_n &= \operatorname{rdeg}(P_n)
   \end{aligned}
   $$
   (for $n = 0$ the point $P_0$ is the one in (3)). Then $P_{n+1} = P_n + Q_0$, $P_{n-1} = P_n - Q_0$, $P_n \ne P_{n+1}$, and $d_n$ is a nonnegative integer.
:::

## 직관

$F$ 위의 곡선 $y^2 = x^3 + ax + b$의 점을 하나하나 세는 대신, $x$ 자리에 문자 $T$를 넣은 "일반적인 점" 하나를 다루려고 합니다. 그러려면 $g = T^3 + aT + b$의 제곱근이 있어야 하는데, 유리함수체 $K$ 안에는 없습니다. 그래서 제곱근을 새로 붙이는 대신 방정식의 왼쪽에 $g$를 곱해 $gY^2 = X^3 + aX + b$로 바꿉니다. 그러면 $X = T$, $Y = 1$이 바로 해가 됩니다. [[quadratic-twist-point-count|비튼 곡선의 점의 개수]]에서 계수 $(a, b)$를 $(d^2a, d^3b)$로 바꾼 것과 같은 식의 비틀기이고, 여기서는 $d$ 자리에 $K$의 원소 $\gamma$가 들어갑니다.

해가 하나 더 있습니다. 유한체에서는 $q$제곱이 덧셈을 지키고 $F$의 원소를 움직이지 않으므로, $g$의 $q$제곱은 $g$의 $T$ 자리에 $T^q$을 넣은 것과 같습니다. $q$가 홀수라 $g^q = g \cdot (g^m)^2$이고, 따라서 $X = T^q$, $Y = g^m$도 해입니다. 이 점 $P_0$의 $X$좌표의 지수에 $F$의 원소의 개수 $q$가 들어 있습니다.

점의 크기를 재는 데는 $X$좌표를 약분한 분수의 차수를 씁니다. $\mathbf{o}$에는 분수 $\frac{1}{0}$, 곧 줄인 비 $(1, 0)$을 주므로 차수가 $0$입니다. 그래서 $P_n$ 가운데 $\mathbf{o}$가 있더라도 $d_n$은 모든 정수 $n$에서 뜻이 있습니다.

## 증명

:::idea
(1)과 (3)은 방정식에 넣어 확인한다. $P_0$이 점이라는 것은 $q$제곱이 환 준동형이라는 데서 나온다. (4)의 유일성은 두 비 사이의 배수가 상수임을 기약원으로 보인다.
:::

:::hint
$(\gamma^{m+2})^2 = \gamma^3 \cdot \gamma \cdot \gamma^{2m} = \gamma^3 \cdot \gamma^q$이다. $\gamma^q$을 $t^q$으로 적어 보라.
:::

:::proof
$\iota$는 $1$을 $1$로 보내는 단사인 [[ring-homomorphism|환 준동형]]이다(분수체의 (5)).

**1의 증명.** $\gamma = \iota(T^3 + aT + b) = t^3 + \iota(a)t + \iota(b)$이고, $g \ne 0$이고 $\iota$가 단사이므로 $\gamma \ne 0$이다. $c \in F$에 $\iota(c)$를 대응시키는 함수 $F \to K$는 $1$을 $1$로 보내는 환 준동형이므로, 타원곡선의 방정식의 (2)에 의해 $K$의 표수는 $2$도 $3$도 아니고 $(\iota(a), \iota(b))$는 $K$ 위의 타원곡선이다. 그리고
$$
\begin{aligned}
4a_*^3 + 27b_*^2 &= \gamma^6 \bigl(4\iota(a)^3 \\
&\qquad + 27\iota(b)^2\bigr) \ne 0
\end{aligned}
$$
이다. $x = \gamma X$, $y = \gamma^2 Y$라 하면
$$
\begin{aligned}
&y^2 - x^3 - a_*x - b_* \\
&\ = \gamma^3 \bigl(\gamma Y^2 - X^3 \\
&\qquad - \iota(a)X - \iota(b)\bigr)
\end{aligned}
$$
이고 $\gamma^3 \ne 0$이므로 점의 조건을 얻는다. $\gamma \ne 0$이므로 모든 $x, y \in K$는 $x = \gamma X$, $y = \gamma^2 Y$인 $X$, $Y$를 하나씩 갖는다.

**2의 증명.** 유한체의 원소 개수의 (3)에 의해 $q$는 $p$의 거듭제곱이다. $F[T]$의 $1$은 $F$의 $1$의 상수 다항식이므로 $F[T]$는 표수가 $p$인 가환환이고, [[frobenius-map|프로베니우스 사상]]의 (1)에 의해 $q$제곱은 $F[T]$에서 합과 곱을 지킨다. 유한체의 제곱인 원소의 (7)에 의해 $a^q = a$, $b^q = b$이므로
$$
\begin{aligned}
g^q &= (T^3)^q + a^qT^q + b^q \\
&= T^{3q} + aT^q + b
\end{aligned}
$$
이다.

**3의 증명.** $X = t$, $Y = 1$이면 (1)의 등식은 $\gamma = t^3 + \iota(a)t + \iota(b)$이다. 따라서 $Q_0$은 점이다. $X = t^q$, $Y = \gamma^m$이면 $\gamma Y^2 = \gamma^{2m+1} = \gamma^q = \iota(g^q)$이고, (2)에 의해 이것은 $t^{3q} + \iota(a)t^q + \iota(b)$이다. 따라서 $P_0 = (\gamma t^q, \gamma^2\gamma^m)$은 점이다.

**4의 증명.** [[unique-factorization-of-polynomials|체 위의 다항식의 유일 분해]]의 (1)에 의해 $F[T]$는 유일 인수분해 정역이고, [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 그 기약원은 소원이다. 다항식의 차수의 (7)에 의해 $F[T]$의 가역원은 $0$이 아닌 상수이므로 기약원의 차수는 $1$ 이상이다.

(i) *있다.* $R = \mathbf{o}$이면 $\gamma \ne 0$이므로 $(\gamma\iota(1), \iota(0))$은 $\mathbf{o}$의 비이고, 기약원은 $1$을 나누지 않으므로 $(1, 0)$이 줄인 비이다. $R$이 좌표를 갖는 점이면 (1)에 의해 그 $x$좌표는 $\gamma X$ 꼴이고, 분수체의 (6)에 의해 $X = \iota(r)\iota(s)^{-1}$이고 $s \ne 0$인 $r, s \in F[T]$가 있다. 이런 쌍 가운데 $\deg s$가 가장 작은 것을 잡는다. 기약원 $\pi$가 $r$과 $s$를 모두 나누면 $r = \pi r'$, $s = \pi s'$이고 $X = \iota(r')\iota(s')^{-1}$이며 $\deg s' < \deg s$이므로 어긋난다. 따라서 $r$과 $s$를 모두 나누는 기약원은 없고, $\gamma\iota(r) = (\gamma X)\iota(s)$이므로 $(r, s)$는 줄인 비이다.

*상수배뿐이다.* $c \in F$, $c \ne 0$이면 $\iota(c) \ne 0$이고 $c$는 가역원이므로, 합과 차의 x좌표의 (1)(ii)에 의해 $(cr, cs)$도 줄인 비이다. 거꾸로 $(r, s)$와 $(r_1, s_1)$이 $R$의 줄인 비라 하자. 같은 (1)(ii)에 의해 $\gamma\iota(r_1) = \tau\gamma\iota(r)$, $\iota(s_1) = \tau\iota(s)$인 $\tau \in K$, $\tau \ne 0$이 있다. $\gamma$를 소거하고 $\tau$를 분수로 적으면
$$
l r_1 = k r, \qquad l s_1 = k s
$$
이고 $k \ne 0$, $l \ne 0$인 $k, l \in F[T]$가 있다. 이런 쌍 $(k, l)$ 가운데 $\deg k$가 가장 작은 것을 잡는다. $k$가 상수가 아니면 $k$를 나누는 기약원 $\pi$가 있고([[unique-factorization-domain|유일 인수분해 정역]]의 (3)), $\pi$는 $lr_1$과 $ls_1$을 나눈다. $\pi \mid l$이면 $k$와 $l$을 $\pi$로 나눈 쌍도 두 등식을 만족하므로 $\deg k$가 가장 작다는 데 어긋난다. $\pi \nmid l$이면 $\pi$는 소원이므로 $r_1$과 $s_1$을 모두 나누어 어긋난다. 따라서 $k$는 $0$이 아닌 상수이고 $r = k^{-1}lr_1$, $s = k^{-1}ls_1$이다. $l$이 상수가 아니면 $l$을 나누는 기약원이 $r$과 $s$를 모두 나누어 어긋난다. 따라서 $l$도 $0$이 아닌 상수이고 $c = l^{-1}k$로 두면 된다.

(ii) x좌표의 비는 $(0, 0)$이 아니므로 $r$과 $s$ 가운데 적어도 하나는 영다항식이 아니다. $0$이 아닌 상수를 곱해도 영다항식인지와 차수는 바뀌지 않으므로 (i)에 의해 값은 $(r, s)$에 상관없다.

(iii) x좌표의 비의 정의에 의해 $R = \mathbf{o}$인 것은 정확히 $\iota(s) = 0$, 곧 $s = 0$일 때이다. 앞에서 본 줄인 비 $(1, 0)$과 (i)에 의해 $r$은 $0$이 아닌 상수이고 차수는 $0$이다.

**5의 증명.** 두 점의 $x$좌표는 $\gamma\iota(T)$와 $\gamma\iota(T^q)$이고 기약원은 $1$을 나누지 않으므로 앞의 두 문장이 성립한다. $(n \pm 1) \cdot Q_0 = n \cdot Q_0 \pm Q_0$이므로 $P_{n+1} = P_n + Q_0$, $P_{n-1} = P_n - Q_0$이다. $Q_0 \ne \mathbf{o}$이므로 $P_n \ne P_{n+1}$이다. $d_n$이 $0$ 이상인 정수라는 것은 (4)(ii)이다.
:::

## 예시와 반례

:::example[원소가 5개인 체에서 P₋₁ 구하기]
$F = \mathbb{Z}_5$, $a = 0$, $b = 1$이면 $q = 5$, $m = 2$, $g = T^3 + 1$입니다. $X$좌표로 말하면 $Q_0$은 $T$, $P_0$은 $T^5$입니다. $P_0 - Q_0$의 $X$좌표를 기울기로 계산하면
$$
\begin{aligned}
&\frac{g(g^2 + 1)^2}{(T^5 - T)^2} - T - T^5 \\
&\ = \frac{g(g^2 + 1)^2}{(T^5 - T)^2} \\[1ex]
&\qquad - \frac{(T + T^5)(T^5 - T)^2}{(T^5 - T)^2}
\end{aligned}
$$
입니다($\iota$를 줄여 적었습니다). 한 분수로 합치면 분자의 차수는 $11$, 분모의 차수는 $10$이지만 약분이 됩니다. $T = 4$는 $g$의 근이라 $T - 4$가 한 번 약분되고, $g$의 값이 $2$와 $3$인 $T = 1$, $T = 3$에서는 두 번씩 약분됩니다. 남는 분자의 차수는 $11 - 1 - 4 = 6$이므로 $d_{-1} = 6$입니다. 이 수는 $E_{0,1}(\mathbb{Z}_5)$의 점의 개수와 같습니다.
:::

:::counterexample[약분하지 않은 분수의 차수]
줄인 비에서 "모두 나누는 기약원이 없다"를 빼면 차수가 정해지지 않습니다. $(T, 1)$과 $(T^2, T)$는 둘 다 $Q_0$의 $X$좌표 $T$를 나타내지만 큰 차수는 $1$과 $2$입니다. 앞의 예시에서도 약분하기 전의 $11$은 점의 개수 $6$이 아닙니다.
:::

## 확인 질문

:::check[$2 \cdot Q_0$의 $X$좌표를 구하고, $4a^3 + 27b^2 \ne 0$이 줄인 비를 구하는 데 어떻게 쓰이는지 말하라.]
$X$좌표의 비 $(T, 1)$에 두 배 한 점의 비를 쓰면 $(T^4 - 2aT^2 - 8bT + a^2,\ 4g)$입니다. 두 다항식을 모두 나누는 기약원은 $4a^3 + 27b^2$을 나눕니다. 이것은 $0$이 아닌 상수이므로 그런 기약원은 없고, 이 쌍이 줄인 비입니다. 따라서 $\operatorname{rdeg}(2 \cdot Q_0) = 4$입니다.
:::

:::check[$P_n = \mathbf{o}$인 정수 $n$이 둘 있을 수 있는가?]
이웃한 두 정수일 수는 없습니다. $P_n \ne P_{n+1}$이기 때문입니다. 더 나아가 $P_n = P_{n'} = \mathbf{o}$이면 $(n - n') \cdot Q_0 = \mathbf{o}$이므로, $n \ne n'$이려면 $Q_0$의 위수가 유한해야 합니다. 이 항목의 진술만으로는 거기까지 알 수 없습니다.
:::
