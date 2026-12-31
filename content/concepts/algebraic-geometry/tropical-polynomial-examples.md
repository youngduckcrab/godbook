---
title: 열대 다항식의 예
title_en: Examples of Tropical Polynomials
aliases: [열대 이차식의 근의 공식, tropical quadratic formula, examples of tropical polynomials]
kind: proposition
field: algebraic-geometry
msc: ["14T10"]
level: undergrad
summary: 열대 이차식의 근의 공식과, 계수가 아래로 불룩한 다항식에서는 이웃한 계수의 차가 그대로 근이라는 판정을 증명한다. 삼차식, 보이지 않는 항이 있는 식, 빈자리가 있는 식, 단항식의 근을 구한다.
requires: [tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, least-coefficient-form, order-properties-of-reals, mathematical-induction, finite-sum-of-reals]
proof: full
sources:
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "2 절, 식 (1)–(3)과 그 앞뒤, p.5, 이차식의 인수분해 예, p.6"
    checked: original
    note: "출처는 삼차식에서 이웃한 계수의 차가 차례로 늘어설 때 그 차가 세 근이라고 적는다. 이 항목의 (2)는 이것을 모든 차수에서 필요충분조건으로 적은 것이고. (4)는 p.6 의 이차식처럼 가운데 항이 최솟값을 주지 않는 경우이다."
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Example 1.2 (1)과 Example 1.4, p.2, Example 1.5, p.3"
    checked: original
    note: "출처는 이차식의 근의 공식의 열대 꼴을 두 경우로 나누어 적는다. (1)에 해당한다. (3)은 근이 1, 2, 4 인 삼차식을 다룬 Example 1.2 (1), Example 1.4 와 같은 발상이다."
  - ref: grigg-manwaring-tropical-algebra
    loc: "3 절, Lemma 3.4, p.5–6"
    checked: original
    note: "출처는 이웃한 계수의 차가 줄지 않고 늘어서는 것과 모든 계수가 최소 계수인 것이 같다고 적는다. (2)에 해당한다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.3 절, Definition 1.1 뒤의 예와 Example 1.3, p.4, 연습문제 1 의 (3)과 (6), p.6"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. (1)의 이차식의 근을 구하는 것은 연습문제 1 의 (6)이고, (5)는 0 + x² 의 근이 위수 2 인 0 이라는 예와 같은 발상이며, (6)은 단항식 x 의 근이 무한대뿐이라는 연습문제 1 의 (3)과 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]과 열대 근, 중복도, "함수로서 같다"는 그 항목의 것이고, 최소 계수 $b_i$는 [[least-coefficient-form|최소 계수 꼴]]의 것이다. 지수 집합이 $\{i \in \mathbb{Z} : m \le i \le n\}$인 다항식의 계수는 $(c_m, c_{m+1}, \dots, c_n)$으로 적는다. 다음이 성립한다.

1. (이차식) $a$, $b$, $c$가 실수이고 $F(x) = \min\{c,\ b + x,\ a + 2x\}$라 하자.
   - (i) $2b < a + c$이면 열대 근은 $b - a$와 $c - b$이고 $b - a < c - b$이며 중복도는 모두 $1$이다.
   - (ii) $2b \ge a + c$이면 열대 근은 $\dfrac{c - a}{2}$ 하나이고 중복도는 $2$이다. 이때 $b_1 = \dfrac{a + c}{2}$이다.
2. (아래로 불룩한 계수) $F$의 지수 집합이 $\{i \in \mathbb{Z} : m \le i \le n\}$이라 하자. 모든 $i$에서 $b_i = c_i$인 것은 정확히 $m < i < n$인 모든 $i$에서 $2c_i \le c_{i-1} + c_{i+1}$일 때이다. 이때 열대 근을 중복도만큼 되풀이해 적으면 $c_{i-1} - c_i$($m < i \le n$)이다. 특히 $m < i < n$인 모든 $i$에서 $2c_i < c_{i-1} + c_{i+1}$이면 열대 근은 $n - m$개이고 중복도는 모두 $1$이다.
3. (삼차식) 계수가 $(6, 3, 1, 0)$이면 열대 근은 $1$, $2$, $3$이고 중복도는 모두 $1$이다.
4. (보이지 않는 항) 계수가 $(0, 5, 0)$인 다항식과 $(0, 0, 0)$인 다항식은 함수로서 같다. 앞의 다항식에서는 어떤 실수 $x$에서도 지수 $1$이 최솟값을 주지 않고, 두 다항식에서 모두 $b_1 = 0$이다.
5. (빈자리) $n$이 자연수이고 $a$, $c$가 실수일 때, 지수 집합이 $\{0, n\}$이고 차수 $0$의 계수가 $c$, 차수 $n$의 계수가 $a$인 다항식의 열대 근은 $\dfrac{c - a}{n}$ 하나이고 중복도는 $n$이다.
6. (단항식) 지수 집합이 원소 하나인 것은 정확히 열대 근이 없을 때이다.
:::

:::english
Tropical polynomials in one variable, tropical roots, multiplicities and "equal as functions" are those of the entry on tropical polynomials in one variable, and the least coefficients $b_i$ are those of the least-coefficient form. The coefficients of a polynomial with exponent set $\{i \in \mathbb{Z} : m \le i \le n\}$ are written $(c_m, c_{m+1}, \dots, c_n)$. The following hold.

1. (Quadratic polynomials) Let $a$, $b$, $c$ be real numbers and $F(x) = \min\{c,\ b + x,\ a + 2x\}$.
   - (i) If $2b < a + c$, then the tropical roots are $b - a$ and $c - b$, we have $b - a < c - b$, and both multiplicities are $1$.
   - (ii) If $2b \ge a + c$, then the only tropical root is $\dfrac{c - a}{2}$, and its multiplicity is $2$. In this case $b_1 = \dfrac{a + c}{2}$.
2. (Coefficients that are convex) Let the exponent set of $F$ be $\{i \in \mathbb{Z} : m \le i \le n\}$. We have $b_i = c_i$ for all $i$ exactly when $2c_i \le c_{i-1} + c_{i+1}$ for all $i$ with $m < i < n$. In this case the tropical roots, repeated according to multiplicity, are $c_{i-1} - c_i$ ($m < i \le n$). In particular, if $2c_i < c_{i-1} + c_{i+1}$ for all $i$ with $m < i < n$, then there are $n - m$ tropical roots and all multiplicities are $1$.
3. (A cubic polynomial) If the coefficients are $(6, 3, 1, 0)$, then the tropical roots are $1$, $2$, $3$ and all multiplicities are $1$.
4. (An invisible term) The polynomial with coefficients $(0, 5, 0)$ and the polynomial with coefficients $(0, 0, 0)$ are equal as functions. In the former the exponent $1$ attains the minimum at no real number $x$, and $b_1 = 0$ for both polynomials.
5. (Gaps) Let $n$ be a natural number and let $a$, $c$ be real numbers. The polynomial with exponent set $\{0, n\}$, coefficient $c$ in degree $0$ and coefficient $a$ in degree $n$ has $\dfrac{c - a}{n}$ as its only tropical root, and its multiplicity is $n$.
6. (Monomials) The exponent set has exactly one element exactly when there is no tropical root.
:::

## 직관

보통의 이차식 $ax^2 + bx + c$의 근은 $\dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$입니다. $b^2$이 $ac$보다 훨씬 크면 두 근의 크기는 대략 $\dfrac{c}{b}$와 $\dfrac{b}{a}$이고, $b^2$이 $ac$보다 훨씬 작으면 두 근의 크기는 똑같이 대략 $\sqrt{c/a}$입니다. 곱셈을 덧셈으로, 나눗셈을 뺄셈으로 바꾸고 크다는 말을 작다는 말로 뒤집어 읽으면 (1)의 두 경우가 됩니다. $2b$와 $a + c$를 견주는 것이 판별식의 구실입니다.

(2)는 근을 눈으로 읽을 수 있는 때를 말합니다. 점 $(i, c_i)$들이 이미 아래로 불룩하게 놓여 있으면 고칠 것이 없으므로, 이웃한 계수의 차가 그대로 근입니다. 불룩하지 않으면 먼저 [[least-coefficient-form|최소 계수 꼴]]로 바꿉니다.

## 증명

:::idea
(2)를 먼저 보이면 (1)의 (i)과 (3)은 계수의 차를 읽는 것으로 끝납니다. 나머지는 두 항이 함께 최솟값을 주는 점을 직접 찾습니다.
:::

:::hint
$d_j = c_j - c_{j-1}$이 줄지 않으면, $p < i < q$일 때 $c_i - c_p$와 $c_q - c_i$를 $d_i$와 $d_{i+1}$로 어림할 수 있습니다.
:::

:::proof
최소 계수 꼴의 항을 "최소 계수의 (1)"처럼 적는다.

**(2)의 증명.** 모든 $i$에서 $b_i = c_i$이면 최소 계수의 (2)에 의해 $2c_i \le c_{i-1} + c_{i+1}$이다. 거꾸로 이 부등식들이 성립한다고 하고 $m < j \le n$에서 $d_j = c_j - c_{j-1}$로 두면 $d_{m+1} \le d_{m+2} \le \cdots \le d_n$이다. 최소 계수의 (3)에 의해, $p < q$이고 $p \le i \le q$인 모든 $p$, $q$에서 $c_i \le e_i(p, q)$임을 보이면 $b_i = c_i$이다. $i = p$이면 $e_i(p, q) = c_p$이고 $i = q$이면 $e_i(p, q) = c_q$이므로 등호이다. $p < i < q$라 하자. $c_i - c_p$는 $p < j \le i$인 $d_j$의 합이므로 $c_i - c_p \le (i - p)d_i$이고, $c_q - c_i$는 $i < j \le q$인 $d_j$의 합이므로 $c_q - c_i \ge (q - i)d_{i+1} \ge (q - i)d_i$이다. 따라서
$$
\begin{aligned}
&(q - p)(e_i(p, q) - c_i) \\
&\quad = (i - p)(c_q - c_i) \\
&\qquad - (q - i)(c_i - c_p) \\
&\quad \ge (i - p)(q - i)d_i \\
&\qquad - (q - i)(i - p)d_i = 0
\end{aligned}
$$
이다. 이때 최소 계수의 (2)에 의해 $c_{i-1} - c_i = r_{n-i+1}$이고, $i$가 $m < i \le n$에서 움직이면 [[fundamental-theorem-of-tropical-algebra|열대 대수학의 기본정리]]의 열 $r_1, \dots, r_{n-m}$이 모두 한 번씩 나온다. 부등호가 모두 $<$이면 이 수들은 서로 다르므로, 기본정리의 (3)에 의해 열대 근은 $n - m$개이고 중복도는 $1$이다.

**(1)의 증명.** 지수 집합은 $\{0, 1, 2\}$이고 계수는 $(c, b, a)$이다. (i) $2b < c + a$이므로 (2)에 의해 열대 근은 $c - b$와 $b - a$이고 중복도는 모두 $1$이다. $b - a < c - b$는 가정을 옮겨 적은 것이다. (ii) $x_0 = \dfrac{c - a}{2}$로 두면 $a + 2x_0 = c$이고 $b + x_0 = \dfrac{2b + c - a}{2} \ge \dfrac{(a + c) + c - a}{2} = c$이다. 따라서 $F(x_0) = c$이고 지수 $0$과 $2$가 최솟값을 주므로 $x_0$은 중복도 $2$인 열대 근이다. 기본정리의 (3)에 의해 중복도의 합은 $2$이므로 다른 열대 근은 없다. 최소 계수의 (2)에 의해 $b_1 = a + x_0 = \dfrac{a + c}{2}$이다.

**(3)의 증명.** $2 \cdot 3 < 6 + 1$이고 $2 \cdot 1 < 3 + 0$이므로 (2)에 의해 열대 근은 $6 - 3 = 3$, $3 - 1 = 2$, $1 - 0 = 1$이다.

**(4)의 증명.** $x \ge 0$이면 $\min\{0, 2x\} = 0 \le x < 5 + x$이고, $x < 0$이면 $\min\{0, 2x\} = 2x < x < 5 + x$이다. 따라서 두 다항식의 값은 모두 $\min\{0, 2x\}$이고, 앞의 다항식에서 지수 $1$의 값 $5 + x$는 언제나 최솟값보다 크다. $b_1$은 함수만으로 정해지고, (1)의 (ii)에서 $a = c = 0$, $b = 0$으로 두면 $b_1 = 0$이다.

**(5)의 증명.** 두 항이 같은 것은 정확히 $c = a + nx$, 곧 $x = \dfrac{c - a}{n}$일 때이다. 항이 둘뿐이므로 이 점이 유일한 열대 근이고 중복도는 $n - 0 = n$이다.

**(6)의 증명.** 기본정리의 (3)에 의해 중복도의 합은 $n - m$이다. 열대 근이 없는 것은 정확히 이 합이 $0$일 때, 곧 가장 큰 지수와 가장 작은 지수가 같을 때이다.
:::

## 예시와 반례

:::example[근의 공식을 쓰는 두 이차식]
$F(x) = \min\{7,\ 2 + x,\ 1 + 2x\}$에서는 $a = 1$, $b = 2$, $c = 7$이고 $2b = 4 < 8 = a + c$이므로 열대 근은 $b - a = 1$과 $c - b = 5$입니다. $b$를 $6$으로 바꾸면 $2b = 12 \ge 8$이므로 열대 근은 $\dfrac{7 - 1}{2} = 3$ 하나이고 중복도는 $2$입니다.
:::

:::example[경계인 경우]
$2b = a + c$이면 (1)의 두 식이 같은 수를 줍니다. $b - a = c - b = \dfrac{c - a}{2}$입니다. 이때 $x = \dfrac{c - a}{2}$에서는 세 항이 모두 최솟값을 줍니다.
:::

:::counterexample[일부 자리에서만 불룩한 계수]
계수가 $(5, 4, 0, 0)$이면 $i = 2$에서는 $2 \cdot 0 \le 4 + 0$이지만 $i = 1$에서는 $2 \cdot 4 > 5 + 0$입니다. 이웃한 차 $1, 4, 0$은 열대 근이 아닙니다. 최소 계수는 $b_1 = \dfrac{5 + 0}{2} = \dfrac{5}{2}$로 바뀌고 열대 근은 $0$(중복도 $1$)과 $\dfrac{5}{2}$(중복도 $2$)입니다.
:::

## 확인 질문

:::check[$2b$가 $a + c$보다 클 때, $b$를 더 키우면 이차식의 열대 근은 어떻게 됩니까?]
변하지 않습니다. (1)의 (ii)의 근 $\dfrac{c - a}{2}$에는 $b$가 들어 있지 않습니다. 가운데 항은 이미 최솟값을 주지 않으므로 더 키워도 함수가 그대로입니다.
:::

:::check[계수가 $c_i = i^2$ ($0 \le i \le 4$)인 다항식의 열대 근은 무엇입니까?]
$2i^2 < (i - 1)^2 + (i + 1)^2 = 2i^2 + 2$이므로 (2)를 씁니다. 근은 $c_{i-1} - c_i = 1 - 2i$, 곧 $-1, -3, -5, -7$이고 중복도는 모두 $1$입니다.
:::
