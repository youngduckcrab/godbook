---
title: 가중 산술–기하 평균 부등식과 횔더 부등식
title_en: Weighted AM–GM and Hölder's Inequality
aliases: [산술–기하 평균 부등식, 산술기하평균 부등식, 영 부등식, 횔더 부등식, AM-GM inequality, Young's inequality, Hölder's inequality]
kind: theorem
field: real-analysis
msc: ["26D15"]
level: undergrad
summary: 지수함수의 옌센 부등식에서 양수들의 가중 기하평균이 가중 산술평균 이하라는 부등식을 얻는다. 여기서 두 수의 곱에 관한 영 부등식과, 두 열의 곱의 합을 누르는 횔더 부등식을 차례로 끌어낸다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, mathematical-induction, power-of-a-real-number, square-root-exists, finite-sum-of-vectors, finite-product-of-reals, geometric-at-most-algebraic, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, cauchy-schwarz-inequality, convex-function, convexity-by-derivatives, jensen-inequality]
proof: full
sources:
  - ref: mathlib4-convexity
    loc: "Mathlib/Analysis/MeanInequalities.lean:128 (Real.geom_mean_le_arith_mean_weighted), 151 (Real.geom_mean_le_arith_mean), 264 (geom_mean_eq_arith_mean_weighted_iff_of_pos), 537 (Real.young_inequality_of_nonneg), 553 (young_inequality_eq_iff_of_nonneg), 969 (Real.inner_le_Lp_mul_Lq_of_nonneg)"
    checked: original
    note: "(1)은 geom_mean_le_arith_mean_weighted 이고 증명도 지수함수의 볼록성에 옌센 부등식을 쓴다. 출처는 밑이 0 이상인 경우까지 한꺼번에 다룬다. 등호 조건은 geom_mean_eq_arith_mean_weighted_iff_of_pos, (3)은 young_inequality_of_nonneg 와 young_inequality_eq_iff_of_nonneg, (4)는 inner_le_Lp_mul_Lq_of_nonneg 와 견줄 수 있다. 출처는 0 의 양수 제곱을 0 으로 두는 거듭제곱을 쓴다."
  - ref: habring-convex-optimization
    loc: "1.1절 Vector spaces, norms, and scalar products, Theorem 1.8 (Hölder) (pp.5–6)"
    checked: original
    note: "(4)는 Theorem 1.8 의 1 < p < ∞ 인 경우이고, 벡터를 p-노름으로 나눈 뒤 영 부등식을 쓰는 증명도 같은 길이다. 출처는 p 가 1 이거나 ∞ 인 경우도 다룬다. 출처는 증명 안에서 영 부등식을 증명 없이 인용하면서 모든 실수 a, b 에 대한 부등식으로 적는다. 이 항목의 (3)은 0 이상인 x, y 에 대한 것이다."
  - ref: lebl-basic-analysis
    loc: "1.2절 연습문제 1.2.7 (p.34)"
    checked: original
    note: "두 양수의 산술–기하 평균 부등식과 등호 조건을 증명하라는 문제로, (2)의 k = 2 인 경우이다. 출처는 제곱근으로 적는다."
  - ref: shifrin-differential-geometry
    loc: "Appendix A.1 연습문제 2 (p.116); 1장 3절 등주 부등식의 증명 (p.31)"
    checked: original
    note: "두 양수의 산술–기하 평균 부등식과 등호 조건을 코시–슈바르츠 부등식으로 한 줄에 증명하라는 문제이다. p.31 은 이 부등식과 등호 조건을 등주 부등식의 증명에 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 양수 $a$와 실수 $r$에 대한 $a^r = \exp(r \ln a)$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]을 $\mathbb{R}$에 쓴 것이고, 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. $k$는 자연수이다.

**이 항목의 약속.** 실수 $r > 0$에 대하여 $0^r = 0$으로 둔다. $r$가 자연수이면 이것은 [[power-of-a-real-number|실수의 거듭제곱]]의 $0^r$과 같다. 이 약속은 이 항목과, 이 항목의 (3), (4)를 인용하는 곳에서만 쓴다.

1. (**가중 산술–기하 평균 부등식**) $a_1, \dots, a_k$가 양수이고 $t_1, \dots, t_k$가 $0$ 이상이며 $t_1 + \cdots + t_k = 1$이면
   $$
   \begin{aligned}
   &a_1^{t_1} a_2^{t_2} \cdots a_k^{t_k} \\
   &\quad \le t_1a_1 + \cdots + t_ka_k
   \end{aligned}
   $$
   이다. 모든 $t_i$가 양수이면, 등호가 성립하는 것은 정확히 $a_1, \dots, a_k$가 모두 같을 때이다.
2. (**산술–기하 평균 부등식**, AM–GM inequality) $a_1, \dots, a_k$가 $0$ 이상이면
   $$
   \begin{aligned}
   &a_1a_2 \cdots a_k \\
   &\quad \le \Bigl(\frac{a_1 + \cdots + a_k}{k}\Bigr)^k
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $a_1, \dots, a_k$가 모두 같을 때이다.
3. (**영 부등식**, Young's inequality) $p$, $q$가 $1$보다 큰 실수이고 $p^{-1} + q^{-1} = 1$이라 하자. $0$ 이상인 모든 실수 $x$, $y$에서
   $$
   xy \le p^{-1}x^p + q^{-1}y^q
   $$
   이고, 등호가 성립하는 것은 정확히 $x^p = y^q$일 때이다.
4. (**횔더 부등식**, Hölder's inequality) $p$, $q$가 (3)과 같고 $x_1, \dots, x_k$와 $y_1, \dots, y_k$가 실수의 열이면
   $$
   \begin{aligned}
   &|x_1y_1 + \cdots + x_ky_k| \\
   &\quad \le |x_1y_1| + \cdots + |x_ky_k| \\
   &\quad \le \bigl(|x_1|^p + \cdots + |x_k|^p\bigr)^{p^{-1}} \\
   &\qquad \cdot \bigl(|y_1|^q + \cdots + |y_k|^q\bigr)^{q^{-1}}
   \end{aligned}
   $$
   이다. $p = q = 2$이면 이것은 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 성분 꼴이다.
:::

:::english
$\mathbb{R}_{>0}$ and $\ln$ are as in the entry on the natural logarithm, and $a^r = \exp(r \ln a)$ for positive $a$ and real $r$ is as in the entry on real powers of positive numbers. Sums of sequences of real numbers are as in the entry on finite sums of vectors, applied to $\mathbb{R}$, and products are as in the entry on finite products of real numbers. Let $k$ be a natural number.

**Convention of this entry.** For real $r > 0$ we put $0^r = 0$. If $r$ is a natural number, this agrees with $0^r$ in the entry on powers of real numbers. This convention is used only in this entry and where (3) and (4) of this entry are cited.

1. (**Weighted AM–GM inequality**) If $a_1, \dots, a_k$ are positive, $t_1, \dots, t_k$ are at least $0$ and $t_1 + \cdots + t_k = 1$, then
   $$
   \begin{aligned}
   &a_1^{t_1} a_2^{t_2} \cdots a_k^{t_k} \\
   &\quad \le t_1a_1 + \cdots + t_ka_k.
   \end{aligned}
   $$
   If all $t_i$ are positive, equality holds exactly when $a_1, \dots, a_k$ are all equal.
2. (**AM–GM inequality**) If $a_1, \dots, a_k$ are at least $0$, then
   $$
   \begin{aligned}
   &a_1a_2 \cdots a_k \\
   &\quad \le \Bigl(\frac{a_1 + \cdots + a_k}{k}\Bigr)^k,
   \end{aligned}
   $$
   and equality holds exactly when $a_1, \dots, a_k$ are all equal.
3. (**Young's inequality**) Let $p$, $q$ be real numbers greater than $1$ with $p^{-1} + q^{-1} = 1$. For all real $x$, $y$ that are at least $0$
   $$
   xy \le p^{-1}x^p + q^{-1}y^q,
   $$
   and equality holds exactly when $x^p = y^q$.
4. (**Hölder's inequality**) If $p$, $q$ are as in (3) and $x_1, \dots, x_k$ and $y_1, \dots, y_k$ are sequences of real numbers, then
   $$
   \begin{aligned}
   &|x_1y_1 + \cdots + x_ky_k| \\
   &\quad \le |x_1y_1| + \cdots + |x_ky_k| \\
   &\quad \le \bigl(|x_1|^p + \cdots + |x_k|^p\bigr)^{p^{-1}} \\
   &\qquad \cdot \bigl(|y_1|^q + \cdots + |y_k|^q\bigr)^{q^{-1}}.
   \end{aligned}
   $$
   If $p = q = 2$, this is the component form of the Cauchy–Schwarz inequality.
:::

## 직관

로그를 취하면 곱이 합으로 바뀝니다. $a_i = \exp(u_i)$로 쓰면 가중 기하평균 $a_1^{t_1} \cdots a_k^{t_k}$는 $\exp(t_1u_1 + \cdots + t_ku_k)$, 곧 $u_i$들의 평균에서의 $\exp$의 값이고, 가중 산술평균은 $\exp(u_i)$들의 평균입니다. $\exp$가 볼록이라는 것이 두 평균의 대소를 정합니다.

영 부등식은 항이 둘이고 가중치가 $p^{-1}$, $q^{-1}$인 (1)입니다. 횔더 부등식은 영 부등식을 자리마다 쓰고 더한 것입니다. 그대로 더하면 오른쪽이 두 합의 가중평균이 되므로, 먼저 두 열을 알맞은 수로 나누어 두 합을 $1$로 만들어 둡니다. 합이 $0$이면 나눌 수 없는데, 그때는 한 열의 항이 모두 $0$이어서 부등식의 양쪽이 $0$입니다.

## 증명

:::idea
(1)은 $\exp$에 옌센 부등식을 쓴다. (2)는 모든 가중치를 $k^{-1}$로 둔 (1)의 $k$제곱이다. (3)은 (1)에 $x^p$와 $y^q$를 넣은 것이고, (4)는 합을 $1$로 맞춘 두 열에 (3)을 자리마다 쓰고 더한 것이다.
:::

:::hint
(3)에서 $x, y > 0$이면 $a_1 = x^p$, $a_2 = y^q$, $t_1 = p^{-1}$, $t_2 = q^{-1}$로 두어 보라. $a_1^{t_1}$은 무엇인가?
:::

:::hint
(4)에서 두 합을 $S$, $T$라 하고 $|x_i|$를 $S^{p^{-1}}$로, $|y_i|$를 $T^{q^{-1}}$로 나누어 보라. $S = 0$이면 따로 본다.
:::

:::proof
"비교"는 [[geometric-at-most-algebraic|기하적 중복도는 대수적 중복도 이하]]의 (1), 곧 항마다 $\le$이면 합도 $\le$이고 그때 합이 같으면 항마다 같다는 것이다. 합에 상수를 곱하고 두 합을 더하는 것은 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H3), (H4)이다. 먼저 실수 $u_1, \dots, u_k$에서
$$
\begin{aligned}
&\exp(u_1 + \cdots + u_k) \\
&\quad = \exp(u_1) \cdots \exp(u_k)
\end{aligned}
$$
이다. $k = 1$이면 분명하고, $k$에서 $k + 1$로 갈 때는 합과 곱에서 끝항을 떼고([[finite-product-of-reals|실수의 유한 곱]]의 (1)) [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)을 쓴다. 이 등식을 (★)이라 하자.

**(1).** $u_i = \ln a_i$로 두면 $\exp(u_i) = a_i$이고 $a_i^{t_i} = \exp(t_iu_i)$이다. (★)에 의해 왼쪽은 $\exp(t_1u_1 + \cdots + t_ku_k)$이다. [[convexity-by-derivatives|도함수로 보는 볼록]]의 (5)의 (i)에 의해 $\exp$는 $\mathbb{R}$에서 순볼록이므로 [[jensen-inequality|옌센 부등식]]의 (2)에 의해 이 값은 $t_1\exp(u_1) + \cdots + t_k\exp(u_k) = t_1a_1 + \cdots + t_ka_k$ 이하이다. 모든 $t_i$가 양수이면 옌센 부등식의 (3)에 의해 등호는 정확히 $u_1, \dots, u_k$가 모두 같을 때 성립하고, $\ln$이 단사이므로 그것은 정확히 $a_1, \dots, a_k$가 모두 같을 때이다.

**(2).** $M = k^{-1}(a_1 + \cdots + a_k)$로 두자. $0 \le M$이다.

$a_i = 0$인 $i$가 있으면 실수의 유한 곱의 (5)에 의해 왼쪽은 $0$이고 오른쪽 $M^k$은 $0$ 이상이다. 등호가 성립하면 $M^k = 0$이고 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $M = 0$이다. 그러면 비교에 의해 모든 $a_i$가 $0$이므로 모두 같다. 거꾸로 모두 같으면 모두 $0$이고 양쪽이 $0$이다.

모든 $a_i$가 양수이면 $t_i = k^{-1}$로 (1)을 써서 $G = \exp(k^{-1}\ln a_1 + \cdots + k^{-1}\ln a_k) \le M$이고, 등호는 정확히 모두 같을 때 성립한다. 지수함수의 덧셈 법칙의 (3)과 (★)에 의해
$$
\begin{aligned}
G^k &= \exp(\ln a_1 + \cdots + \ln a_k) \\
&= a_1 \cdots a_k
\end{aligned}
$$
이다. $0 < G \le M$이므로 실수의 거듭제곱의 (6)의 (ii)에 의해 $G^k \le M^k$이고, (6)의 (iii)에 의해 $G^k = M^k$인 것은 정확히 $G = M$일 때이다.

**(3).** $x, y > 0$이면 $a_1 = x^p$, $a_2 = y^q$, $t_1 = p^{-1}$, $t_2 = q^{-1}$로 (1)을 쓴다. [[real-power|양수의 실수 거듭제곱]]의 (4)의 (iii)에 의해 $a_1^{t_1} = x^{pp^{-1}} = x$이고 $a_2^{t_2} = y$이므로 (1)이 원하는 부등식이고, $t_1, t_2$가 양수이므로 등호는 정확히 $x^p = y^q$일 때이다. $x = 0$이거나 $y = 0$이면 왼쪽은 $0$이고 오른쪽은 $0$ 이상인 두 수의 합이다. 등호가 성립하면 $x^p = y^q = 0$이고, 거꾸로 $x^p = y^q$이면 둘 가운데 하나가 $0$이므로 둘 다 $0$이고 등호가 성립한다.

**(4).** 첫 부등식은 비교와 $-|c| \le c \le |c|$에서 나온다. 곧 왼쪽 합은 $|x_iy_i|$들의 합과 그 $-1$배 사이에 있다. $S = |x_1|^p + \cdots + |x_k|^p$, $T = |y_1|^q + \cdots + |y_k|^q$로 두자. 둘 다 $0$ 이상이다.

$S = 0$이면 비교에 의해 모든 $|x_i|^p$가 $0$이다. 양수의 거듭제곱은 양수이므로 모든 $x_i$가 $0$이고, 가운데와 오른쪽이 모두 $0$이다. $T = 0$이어도 같다.

$S, T > 0$이라 하자. $a = S^{p^{-1}}$, $b = T^{q^{-1}}$은 양수이고 $a^p = S$, $b^q = T$이다. $x_i \ne 0$이면 $(|x_i|a^{-1})^p = |x_i|^pS^{-1}$이고 $x_i = 0$이면 약속에 의해 양쪽이 $0$이다. $y_i$도 같다. $|x_i|a^{-1}$과 $|y_i|b^{-1}$에 (3)을 쓰면
$$
\begin{aligned}
&|x_iy_i|\,a^{-1}b^{-1} \\
&\quad \le p^{-1}|x_i|^pS^{-1} + q^{-1}|y_i|^qT^{-1}
\end{aligned}
$$
이다. $i = 1, \dots, k$에 대해 더하면 오른쪽의 합은 $p^{-1}SS^{-1} + q^{-1}TT^{-1} = p^{-1} + q^{-1} = 1$이다. 양쪽에 $ab$를 곱하면 $|x_1y_1| + \cdots + |x_ky_k| \le ab$이다.

$p = q = 2$이면 $2^{-1} + 2^{-1} = 1$이고 오른쪽은 $\sqrt{x_1^2 + \cdots + x_k^2}\sqrt{y_1^2 + \cdots + y_k^2}$이다(양수의 실수 거듭제곱의 (3). 합이 $0$이면 두 표기가 모두 $0$이다). 바깥의 두 식을 제곱하면 코시–슈바르츠 부등식의 (4)이다.
:::

## 예시와 반례

:::example[둘레가 정해진 직사각형]
$0$ 이상인 두 수 $a_1$, $a_2$의 합이 $10$이면 (2)에 의해 $a_1a_2 \le 5^2 = 25$이고, 등호는 $a_1 = a_2 = 5$일 때만 성립합니다. 둘레가 $20$인 직사각형 가운데 넓이가 가장 큰 것은 정사각형입니다.
:::

:::example[가중치가 다른 경우]
양수 $a$, $b$에 대하여 $t_1 = \tfrac{2}{3}$, $t_2 = \tfrac{1}{3}$로 (1)을 쓰고 $a = c^3$, $b = d^3$으로 두면 $c^2d \le \tfrac{2}{3}c^3 + \tfrac{1}{3}d^3$입니다. $c = 2$, $d = 1$이면 왼쪽은 $4$, 오른쪽은 $\tfrac{17}{3}$입니다. $c = d$이면 양쪽이 $c^3$입니다.
:::

:::example[$p = 3$인 횔더 부등식]
$p = 3$, $q = \tfrac{3}{2}$이면 $\tfrac{1}{3} + \tfrac{2}{3} = 1$입니다. $x = (1, 2)$, $y = (4, 1)$이면 왼쪽은 $6$이고, 오른쪽은 $(1 + 8)^{1/3}(8 + 1)^{2/3} = 9$입니다.
:::

:::counterexample[음수가 섞인 경우]
$a_1 = a_2 = -1$, $a_3 = 2$이면 곱은 $2$이고 평균은 $0$이므로 (2)의 부등식은 $2 \le 0$이 되어 틀립니다. $k = 3$에서는 모든 항이 $0$ 이상이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[$p^{-1} + q^{-1} = 1$이 아닌 경우]
$p = q = 3$이면 $p^{-1} + q^{-1} = \tfrac{2}{3}$입니다. $x = y = \tfrac{1}{2}$에서 $xy = \tfrac{1}{4}$이고 $\tfrac{1}{3}x^3 + \tfrac{1}{3}y^3 = \tfrac{1}{12}$이므로 (3)의 부등식이 깨집니다.
:::

## 확인 질문

:::check[양수 $a$에서 $a + a^{-1}$의 최솟값은?]
$2$입니다. (2)를 $a$와 $a^{-1}$에 쓰면 $1 \le \bigl(\tfrac{1}{2}(a + a^{-1})\bigr)^2$이고, $a + a^{-1}$이 양수이므로 $a + a^{-1} \ge 2$입니다. 등호는 $a = a^{-1}$, 곧 $a = 1$일 때 성립합니다.
:::

:::check[(4)에서 두 부등식이 모두 등호인 예를 하나 들어 보라.]
모든 $x_i = y_i = 1$이면 가운데와 왼쪽이 모두 $k$이고, 오른쪽은 $k^{p^{-1}}k^{q^{-1}} = k^{p^{-1} + q^{-1}} = k$입니다. 모든 $x_i$가 $0$이어도 세 식이 모두 $0$입니다.
:::
