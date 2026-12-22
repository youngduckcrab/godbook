---
title: 두 이상적분의 순서 바꾸기
title_en: Interchanging Two Improper Integrals
aliases: [이상적분의 순서 바꾸기, 반복 이상적분, 매개변수 이상적분의 연속, 이상적분의 푸비니 정리, interchange of improper integrals, continuity of a parameter-dependent improper integral]
kind: theorem
field: real-analysis
msc: ["26A42", "26B15"]
level: undergrad
summary: "두 변수의 연속인 복소수값 함수가 y 만의 함수 v(y) 로 눌리고 v 의 이상적분이 수렴하면 y 로 적분한 이상적분은 매개변수에 대해 연속이고, 닫힌구간 위의 적분과 순서를 바꿀 수 있다. 곱 u(x)v(y) 로 눌리고 두 이상적분이 수렴하면 두 이상적분의 순서를 바꿀 수 있다."
requires: [improper-integral-of-complex-valued-function, interval, integral-of-complex-valued-function, complex-number, modulus-of-complex-number, continuous-map, continuous-function-on-a-rectangle, product-topology, continuity-of-complex-operations, continuity-of-parameter-integral, fubini-theorem-on-a-rectangle, continuity-agrees-with-analysis, uniform-convergence, uniform-convergence-and-complex-valued-integrals, properties-of-integral-of-complex-valued-function, riemann-integral, maps-into-a-product, composition-of-continuous-maps, p-integrals, natural-logarithm, laws-of-exponential-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "10.2절 Iterated integrals and the Fubini theorem, Theorem 10.2.3 과 그 뒤 문단들 (p.106); 10.2.1소절 Exercises, Exercise 10.2.5, 10.2.6 (p.107)"
    checked: original
    note: "출처는 닫힌 직사각형 위의 연속함수에 대해 두 반복 적분이 같다고 적는다(p.106). 이 항목의 증명은 그 정리를 닫힌 직사각형에서 쓰고 끝으로 보낸다. 출처의 이 절은 이상적분을 본문에서 다루지 않는다. Exercise 10.2.6 은 (x² − y²)/(x² + y²)² 의 두 반복 적분을 이상적분으로 읽어 구하게 한다. 반례 '두 순서의 반복 이상적분이 모두 수렴하지만 부호가 다른 함수'는 두 순서의 값이 다르다는 같은 현상을 다른 함수로 보인 것이다. Exercise 10.2.5 는 곱 g(x)h(y) 꼴 함수의 직사각형 위의 적분이 두 적분의 곱이라는 것이고, 확인 질문 'p 와 q 의 이상적분이 절대수렴하면 곱 p(x)q(y) 의 반복 이상적분은 무엇인가?'가 그 이상적분 꼴이다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/FourierTransform.lean, 정리 integral_fourierIntegral_swap (183–201)"
    checked: original
    note: "출처는 적분가능한 f, g 에서 f(x)·g(ξ)·(크기 1 인 수) 꼴의 함수의 두 반복 적분이 같다는 것을, 곱 ‖g(ξ)‖·‖f(x)‖ 가 누른다는 것으로 증명한다. 이 항목의 (2)의 누르는 함수 u(x)v(y) 가 같은 꼴이다. 출처의 적분은 르베그 적분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이상적분의 구간, 국소 적분가능, 이상적분 $\int_J$와 그 수렴, 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. 구간과 닫힌구간 $[a, b]$($a < b$)는 [[interval]]의 것이고, 닫힌구간 위의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$의 부분집합과 $\mathbb{C}$에는 보통의 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 구간 $T$, $J$에 대하여 $T \times J$에는 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]에서처럼 [[product-topology|두 공간의 곱위상]]을 주고, 함수 $K : T \times J \to \mathbb{C}$의 연속은 이 위상에 대한 것이다. 이것은 정확히 $\operatorname{Re} K$와 $\operatorname{Im} K$가 그 항목의 뜻으로 $T \times J$ 위의 연속함수일 때이다. 아래에서 $J$는 이상적분의 구간이고, $v : J \to \mathbb{R}$는 국소 적분가능하며 $\int_J v$는 수렴한다.

1. (**닫힌구간 위의 적분과 이상적분**) $a < b$, $I = [a, b]$이고 $K : I \times J \to \mathbb{C}$가 연속이며, $I$의 모든 $x$와 $J$의 모든 $y$에서 $|K(x, y)| \le v(y)$라 하자. 그러면
   $$
   \begin{aligned}
   F(x) &= \int_J K(x, y)\,dy, \\
   A(y) &= \int_a^b K(x, y)\,dx
   \end{aligned}
   $$
   로 정한 함수 $F : I \to \mathbb{C}$와 $A : J \to \mathbb{C}$가 있고(앞의 이상적분은 절대수렴한다), 두 함수는 연속이며, $J$의 모든 $y$에서 $|A(y)| \le (b - a)\,v(y)$이고 $A$의 이상적분은 절대수렴하며
   $$
   \begin{aligned}
   &\int_a^b \Bigl(\int_J K(x, y)\,dy\Bigr)\,dx \\
   &\quad = \int_J \Bigl(\int_a^b K(x, y)\,dx\Bigr)\,dy
   \end{aligned}
   $$
   이다.
2. (**두 이상적분**) $I$가 이상적분의 구간이고, $u : I \to \mathbb{R}$가 국소 적분가능하며 $\int_I u$가 수렴하고, $u$와 $v$의 값은 모두 $0$ 이상이라 하자. $K : I \times J \to \mathbb{C}$가 연속이고 $I$의 모든 $x$와 $J$의 모든 $y$에서 $|K(x, y)| \le u(x)\,v(y)$라 하자. 그러면
   $$
   \begin{aligned}
   F(x) &= \int_J K(x, y)\,dy, \\
   A(y) &= \int_I K(x, y)\,dx
   \end{aligned}
   $$
   의 오른쪽 이상적분은 $I$의 모든 $x$와 $J$의 모든 $y$에서 절대수렴한다. 이렇게 정한 $F : I \to \mathbb{C}$와 $A : J \to \mathbb{C}$는 연속이고, $|F(x)| \le u(x) \int_J v$이고 $|A(y)| \le v(y) \int_I u$이다. $F$와 $A$의 이상적분은 절대수렴하고
   $$
   \begin{aligned}
   &\int_I \Bigl(\int_J K(x, y)\,dy\Bigr)\,dx \\
   &\quad = \int_J \Bigl(\int_I K(x, y)\,dx\Bigr)\,dy
   \end{aligned}
   $$
   이다.
3. (**매개변수에 대한 연속**) $T$가 구간이고 $K : T \times J \to \mathbb{C}$가 연속이며, $T$의 모든 $t$와 $J$의 모든 $y$에서 $|K(t, y)| \le v(y)$라 하자. 그러면 $T$의 모든 $t$에서 $\int_J K(t, y)\,dy$는 절대수렴하고,
   $$
   G(t) = \int_J K(t, y)\,dy
   $$
   로 정한 함수 $G : T \to \mathbb{C}$는 연속이며 모든 $t$에서 $|G(t)| \le \int_J v$이다.
:::

:::english
Intervals of improper integration, local integrability, improper integrals $\int_J$, their convergence and absolute convergence are those of the entry on the improper integral of a complex-valued function. Intervals and closed intervals $[a, b]$ ($a < b$) are those of the entry on intervals, and integrals over closed intervals are those of the entry on the integral of a complex-valued function. Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and the modulus are those of their entries. Subsets of $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics, and continuity is that of the entry on continuous maps between topological spaces. For intervals $T$, $J$, the set $T \times J$ carries the product topology as in the entry on continuous functions on a closed rectangle, and continuity of a function $K : T \times J \to \mathbb{C}$ refers to this topology. It holds exactly when $\operatorname{Re} K$ and $\operatorname{Im} K$ are continuous functions on $T \times J$ in the sense of that entry. Below, $J$ is an interval of improper integration, $v : J \to \mathbb{R}$ is locally integrable, and $\int_J v$ converges.

1. (**An integral over a closed interval and an improper integral**) Let $a < b$, $I = [a, b]$, let $K : I \times J \to \mathbb{C}$ be continuous, and let $|K(x, y)| \le v(y)$ for all $x$ in $I$ and all $y$ in $J$. Then there are functions $F : I \to \mathbb{C}$ and $A : J \to \mathbb{C}$ given by
   $$
   \begin{aligned}
   F(x) &= \int_J K(x, y)\,dy, \\
   A(y) &= \int_a^b K(x, y)\,dx
   \end{aligned}
   $$
   (the former improper integral converges absolutely), both functions are continuous, $|A(y)| \le (b - a)\,v(y)$ for all $y$ in $J$, the improper integral of $A$ converges absolutely, and
   $$
   \begin{aligned}
   &\int_a^b \Bigl(\int_J K(x, y)\,dy\Bigr)\,dx \\
   &\quad = \int_J \Bigl(\int_a^b K(x, y)\,dx\Bigr)\,dy.
   \end{aligned}
   $$
2. (**Two improper integrals**) Let $I$ be an interval of improper integration, let $u : I \to \mathbb{R}$ be locally integrable with $\int_I u$ convergent, and let all values of $u$ and $v$ be at least $0$. Let $K : I \times J \to \mathbb{C}$ be continuous with $|K(x, y)| \le u(x)\,v(y)$ for all $x$ in $I$ and all $y$ in $J$. Then the improper integrals
   $$
   \begin{aligned}
   F(x) &= \int_J K(x, y)\,dy, \\
   A(y) &= \int_I K(x, y)\,dx
   \end{aligned}
   $$
   all converge absolutely, $F : I \to \mathbb{C}$ and $A : J \to \mathbb{C}$ are continuous, and $|F(x)| \le u(x) \int_J v$ and $|A(y)| \le v(y) \int_I u$. The improper integrals of $F$ and $A$ converge absolutely, and
   $$
   \begin{aligned}
   &\int_I \Bigl(\int_J K(x, y)\,dy\Bigr)\,dx \\
   &\quad = \int_J \Bigl(\int_I K(x, y)\,dx\Bigr)\,dy.
   \end{aligned}
   $$
3. (**Continuity in a parameter**) Let $T$ be an interval, let $K : T \times J \to \mathbb{C}$ be continuous, and let $|K(t, y)| \le v(y)$ for all $t$ in $T$ and all $y$ in $J$. Then $\int_J K(t, y)\,dy$ converges absolutely for every $t$ in $T$, the function $G : T \to \mathbb{C}$ given by
   $$
   G(t) = \int_J K(t, y)\,dy
   $$
   is continuous, and $|G(t)| \le \int_J v$ for every $t$.
:::

## 직관

표의 숫자를 모두 더할 때 가로로 먼저 더해도, 세로로 먼저 더해도 합은 같습니다. 닫힌 직사각형 위의 연속함수에서도 그렇습니다. 직사각형이 끝없이 넓어지면 사정이 달라집니다. 양수와 음수가 멀리까지 퍼져 있으면, 가로로 먼저 더할 때와 세로로 먼저 더할 때 서로 지워지는 짝이 달라져 다른 값이 나올 수 있습니다.

누르는 함수 $v(y)$나 $u(x)v(y)$는 이런 일을 막습니다. 넓은 닫힌구간 $[c, d]$ 바깥의 $y$가 하는 일은 $v$의 꼬리를 넘지 못하고, 이 한계는 $x$에 따르지 않습니다. 그래서 $y$를 $[c, d]$로 자른 적분은 $x$에 대해 고르게 원래의 이상적분에 다가갑니다. (3)의 연속과 (1)의 순서 바꾸기는 모두 이 고른 다가감에서 나옵니다. (2)는 $x$ 쪽도 자르는 것이고, $u$의 꼬리가 그 오차를 잽니다.

(1)과 (3)에서 누르는 함수는 $y$만의 함수여야 합니다. $x$마다 다른 함수로 누르면 꼬리의 크기가 $x$에 따라 달라질 수 있어, 하나의 $[c, d]$로 모든 $x$의 오차를 한꺼번에 작게 할 수 있다고 말할 수 없습니다.

## 증명

:::idea
(3), (1), (2)의 순서로 증명한다. $J$를 표준 소진 구간열 $[c_n, d_n]$으로 자르고, 닫힌 직사각형에서는 연속인 매개변수 적분과 푸비니 정리를 실수부와 허수부에 쓴다. (2)에서는 $I$를 잘라 (1)을 쓰고, 자른 오차를 $u$의 꼬리와 $v(y)$의 곱으로 누른다.
:::

:::hint
$\tau_n = \int_J v - \int_{c_n}^{d_n} v$로 두면 $\bigl|\int_J K(t, y)\,dy - \int_{c_n}^{d_n} K(t, y)\,dy\bigr| \le \tau_n$입니다. 오른쪽에 $t$가 없습니다.
:::

:::hint
(2)에서 $I$ 안의 닫힌구간 $[p, q]$ 위에서 $u$는 유계입니다. $u \le M$이면 $[p, q] \times J$에서 $|K| \le M v(y)$이므로 (1)과 (3)을 쓸 수 있습니다.
:::

:::proof
"이상적분 (n)"은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 번호이다. 진술의 머리말의 "정확히"는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)이다. $([c_n, d_n])$을 $J$의 표준 소진 구간열이라 하고(이상적분 (4)의 (i))
$$
\tau_n = \int_J v - \int_{c_n}^{d_n} v
$$
로 둔다. 이상적분 (8)의 (ii)에 의해 $(\tau_n)$은 $0$으로 수렴한다.

**닫힌 직사각형에서.** $S$가 구간이고 $K : S \times J \to \mathbb{C}$가 연속이며 $[p, q] \subseteq S$, $[c, d] \subseteq J$가 닫힌구간이라 하자. [[continuous-function-on-a-rectangle]]의 (2)의 (iii)에 의해 $\operatorname{Re} K$와 $\operatorname{Im} K$를 $[p, q] \times [c, d]$로 제한한 것은 연속함수이다. [[continuity-of-parameter-integral|매개변수 적분의 연속]]의 (2)–(4)와 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)를 실수부와 허수부에 쓰고 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 정의와 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)로 묶으면 다음을 얻는다([[continuity-agrees-with-analysis]]에 의해 실함수의 두 연속은 같은 말이다).

- (α) $[p, q]$의 $x$마다 $y$에서의 값이 $K(x, y)$인 함수는 $[c, d]$에서 연속이고, $[c, d]$의 $y$마다 $x$에서의 값이 $K(x, y)$인 함수는 $[p, q]$에서 연속이다.
- (β) $x$에서의 값이 $\int_c^d K(x, y)\,dy$인 함수는 $[p, q]$에서 연속이고, $y$에서의 값이 $\int_p^q K(x, y)\,dx$인 함수는 $[c, d]$에서 연속이다.
- (γ) $\int_p^q \bigl(\int_c^d K(x, y)\,dy\bigr)\,dx = \int_c^d \bigl(\int_p^q K(x, y)\,dx\bigr)\,dy$이다.

구간의 원소는 그 구간 안의 어떤 닫힌구간에 들므로, (α)와 이상적분 (1)의 (iii)에 의해 $S$의 모든 $x$에서 $y$에서의 값이 $K(x, y)$인 함수는 $J$에서 연속이고, $J$의 모든 $y$에서 $x$에서의 값이 $K(x, y)$인 함수는 $S$에서 연속이다.

**3의 증명.** $t \in T$이면 $y$에서의 값이 $K(t, y)$인 함수는 $J$에서 연속이므로 국소 적분가능하고, $|K(t, y)| \le v(y)$이므로 이상적분 (6)의 (i)에 의해 $\int_J K(t, y)\,dy$는 절대수렴하고 $|G(t)| \le \int_J v$이다. $[p, q] \subseteq T$를 닫힌구간이라 하고 $G_n(t) = \int_{c_n}^{d_n} K(t, y)\,dy$로 두자. (β)에 의해 $G_n$은 $[p, q]$에서 연속이고, 이상적분 (8)의 (i)에 의해 $[p, q]$의 모든 $t$에서 $|G(t) - G_n(t)| \le \tau_n$이다. [[uniform-convergence|고른 수렴]]의 (4)에 의해 $(G_n)$은 $[p, q]$ 위에서 $G|_{[p, q]}$로 고르게 수렴하고, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (2)에 의해 $G|_{[p, q]}$는 연속이다. $[p, q]$는 $T$ 안의 임의의 닫힌구간이므로 이상적분 (1)의 (iii)에 의해 $G$는 연속이다.

**1의 증명.** (3)을 $T = I$에 쓰면 $F$에 대한 주장을 얻는다. (β)에 의해 $A$는 $J$ 안의 모든 닫힌구간에서 연속이므로 이상적분 (1)의 (iii)에 의해 연속이다. $|A(y)| \le \int_a^b |K(x, y)|\,dx \le (b - a)\,v(y)$이고([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3)과 [[riemann-integral]]의 (2)) $(b - a)v$의 이상적분은 수렴하므로 $A$의 이상적분은 절대수렴한다. $F_n(x) = \int_{c_n}^{d_n} K(x, y)\,dy$로 두면 (γ)에 의해
$$
\int_a^b F_n = \int_{c_n}^{d_n} A
$$
이다. (3)의 증명에서처럼 $(F_n)$은 $[a, b]$에서 $F$로 고르게 수렴하므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (4)에 의해 왼쪽은 $\int_a^b F$로 수렴한다. 이상적분 (4)의 (ii)에 의해 오른쪽은 $\int_J A$로 수렴한다. 복소수열의 극한은 하나뿐이므로 두 값은 같다.

**2의 증명.** $U = \int_I u$, $V = \int_J v$로 두자. $x \in I$이면 $y$에서의 값이 $K(x, y)$인 함수는 $J$에서 연속이고 $|K(x, y)| \le u(x)\,v(y)$이다. $u(x)$는 $y$에 따르지 않는 수이므로 $u(x)v$의 이상적분은 $u(x)V$이고, 이상적분 (6)의 (i)에 의해 $\int_J K(x, y)\,dy$는 절대수렴하며 $|F(x)| \le u(x)V$이다. 두 변수를 바꾸면 $A$의 이상적분도 절대수렴하고 $|A(y)| \le v(y)U$이다.

$[p, q] \subseteq I$를 닫힌구간이라 하자. $u$는 $[p, q]$에서 적분가능하므로 유계이고([[riemann-integral]]의 (6)), $[p, q]$에서 $u \le M$인 $0$ 이상의 실수 $M$이 있다. $[p, q] \times J$에서 $|K(x, y)| \le M v(y)$이고 $Mv$의 이상적분은 수렴하므로 (3)에 의해 $F|_{[p, q]}$는 연속이다. 따라서 이상적분 (1)의 (iii)에 의해 $F$는 연속이다. 두 변수를 바꾸면(두 변수를 바꾼 함수의 연속은 [[product-topology|두 공간의 곱위상]]에서 두 좌표를 바꾸는 함수가 연속이기 때문이다: [[maps-into-a-product]]와 [[composition-of-continuous-maps|연속함수의 합성]]) $A$도 연속이다. $|F| \le Vu$이고 $|A| \le Uv$이므로 이상적분 (6)의 (i)에 의해 $F$와 $A$의 이상적분은 절대수렴한다.

$([a_n, b_n])$을 $I$의 표준 소진 구간열이라 하고
$$
\begin{aligned}
A_n(y) &= \int_{a_n}^{b_n} K(x, y)\,dx, \\
\sigma_n &= \int_I u - \int_{a_n}^{b_n} u
\end{aligned}
$$
로 두자. $[a_n, b_n] \times J$에서 위와 같이 $|K(x, y)| \le M_n v(y)$인 실수 $M_n$이 있으므로 (1)에 의해 $A_n$은 연속이고 그 이상적분은 절대수렴하며
$$
\int_{a_n}^{b_n} F = \int_J A_n
$$
이다. $y \in J$마다 이상적분 (8)의 (i)을 $x$에서의 값이 $K(x, y)$인 함수와 $v(y)u$에 쓰면 $|A(y) - A_n(y)| \le v(y)\,\sigma_n$이다. 그러므로 이상적분 (5)와 (6)의 (i)에 의해
$$
\begin{aligned}
\Bigl|\int_J A - \int_{a_n}^{b_n} F\Bigr| &= \Bigl|\int_J (A - A_n)\Bigr| \\
&\le \sigma_n V
\end{aligned}
$$
이다. $n \to \infty$일 때 이상적분 (8)의 (ii)에 의해 $\sigma_n V$는 $0$으로 수렴하고, 이상적분 (4)의 (ii)에 의해 $\int_{a_n}^{b_n} F$는 $\int_I F$로 수렴한다. 따라서 $\int_J A = \int_I F$이다. $\blacksquare$
:::

## 예시와 반례

:::example[순서를 바꾸어 구하는 (exp(−y) − exp(−2y))/y 의 적분]
$I = [0, 1]$, $J = (0, \infty)$에서 $K(x, y) = \exp(-(x + 1)y)$로 둡시다. $K$는 연속이고 $0 \le K(x, y) \le \exp(-y)$이며 $\int_0^\infty \exp(-y)\,dy = 1$이므로 (1)을 쓸 수 있습니다. $y$로 먼저 적분하면 [[p-integrals]]의 (4)에 의해 $\int_J K(x, y)\,dy = \frac{1}{x + 1}$이고, $x$로 먼저 적분하면
$$
\begin{aligned}
&\int_0^1 \exp(-(x + 1)y)\,dx \\
&\quad = \frac{\exp(-y) - \exp(-2y)}{y}
\end{aligned}
$$
입니다. 두 순서가 같으므로
$$
\begin{aligned}
&\int_0^\infty \frac{\exp(-y) - \exp(-2y)}{y}\,dy \\
&\quad = \int_0^1 \frac{dx}{x + 1} = \ln 2
\end{aligned}
$$
입니다([[natural-logarithm]]의 정의와 치환). 왼쪽의 원시함수를 찾지 않고 값을 얻었습니다.
:::

:::counterexample[두 순서의 반복 이상적분이 모두 수렴하지만 부호가 다른 함수]
$I = (0, 1]$, $J = [1, \infty)$에서
$$
K(x, y) = \exp(-xy) - 2\exp(-2xy)
$$
로 둡시다. $K$는 연속입니다. $x \in I$이면 $y$로 먼저 적분한 값은
$$
F(x) = \frac{\exp(-x) - \exp(-2x)}{x}
$$
입니다. 분자는 $\exp(-x)(1 - \exp(-x))$이고 [[laws-of-exponential-function]]의 (4)에 의해 $0 < 1 - \exp(-x) \le x$이므로 $0 < F(x) \le 1$입니다. 그래서 $F$의 $(0, 1]$ 위의 이상적분은 수렴하고, 양수인 $\int_{1/2}^1 F$ 이상이므로 양수입니다. $y \in J$이면 $x$로 먼저 적분한 값은
$$
\begin{aligned}
A(y) &= \frac{1 - \exp(-y)}{y} \\
&\quad - \frac{1 - \exp(-2y)}{y} \\
&= \frac{\exp(-2y) - \exp(-y)}{y}
\end{aligned}
$$
입니다. $A(y) < 0$이고 $|A(y)| \le \exp(-y)$이므로 $A$의 이상적분은 수렴하고, 음수인 $\int_1^2 A$ 이하이므로 음수입니다. 두 반복 이상적분은 모두 수렴하지만 같지 않습니다. 따라서 (2)에 의해, $|K(x, y)| \le u(x)v(y)$이고 두 이상적분이 수렴하는 $0$ 이상의 $u$, $v$는 없습니다.
:::

## 확인 질문

:::check[실수 x 에서의 값이 0 이상인 y 에 대한 exp(ixy − y) 의 이상적분인 함수는 연속인가?]
연속입니다. $T = \mathbb{R}$, $J = [0, \infty)$, $K(x, y) = \exp(ixy - y)$이면 $|K(x, y)| = \exp(-y)$이므로 $v(y) = \exp(-y)$로 (3)을 쓸 수 있습니다. 값은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 예시에서 $c_0 = -1 + ix$로 둔 $\frac{1}{1 - ix}$이고, 절댓값이 $\int_0^\infty \exp(-y)\,dy = 1$ 이하라는 것도 확인할 수 있습니다.
:::

:::check[p 와 q 의 이상적분이 절대수렴하면 곱 p(x)q(y) 의 반복 이상적분은 무엇인가?]
$p : I \to \mathbb{C}$와 $q : J \to \mathbb{C}$가 연속이면 $K(x, y) = p(x)q(y)$는 연속이고 $u = |p|$, $v = |q|$로 (2)의 가정이 성립합니다. 안쪽 이상적분은 $p(x)\int_J q$이므로 두 순서의 값은 모두 $\bigl(\int_I p\bigr)\bigl(\int_J q\bigr)$입니다.
:::
