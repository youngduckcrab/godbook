---
title: 연분수의 꼬리와 완전몫
title_en: Tails and Complete Quotients of a Continued Fraction
aliases: [연분수의 꼬리, 완전몫, 꼬리 공식, 연분수의 이어 붙이기, 수렴분수의 오차, complete quotient, tail of a continued fraction, concatenation of continued fractions, error of a convergent]
kind: theorem
field: number-theory
msc: ["11A55"]
level: undergrad
summary: 무한 단순 연분수에서 앞의 n개 항을 뗀 열을 n번째 꼬리, 그 값을 n번째 완전몫 rₙ 이라 한다. 유한 단순 연분수 뒤에 무한 단순 연분수를 이어 붙인 값은 뒤쪽을 그 값으로 바꾼 유한 연분수의 값이고, 이로부터 rₙ = aₙ + 1/rₙ₊₁, aₙ < rₙ < aₙ + 1, 값 x = (rₙ₊₁pₙ + pₙ₋₁)/(rₙ₊₁qₙ + qₙ₋₁) 이 나온다. x − pₙ/qₙ 의 정확한 식과 1/(qₙ(qₙ + qₙ₊₁)) < |x − pₙ/qₙ| < 1/(qₙqₙ₊₁), 첫 항이 자연수일 때 역수의 연분수를 보인다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, floor-function, finite-continued-fraction, continued-fraction-convergents, convergent-determinant-identity, infinite-continued-fraction, sequence, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, tail-of-a-sequence]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 5.3절 Infinite Continued Fractions, 5.3.2 소절 Convergence of Infinite Continued Fractions, Lemma 5.3.5 (p.104), Theorem 5.3.10 의 증명 (pp.106–107); 5.4.1 소절 Preliminaries (pp.107–108); 5.5절 Quadratic Irrationals, Example 5.5.4 (p.112), Theorem 5.5.5 의 증명 (pp.112–113); 5.8절 Exercises, 연습문제 5.3 (p.121)
    checked: original
    note: "Lemma 5.3.5(p.104)는 연분수 절차가 낸 a_n, t_n 에 대해 x = [a0, a1, …, an + tn] 이고 t_n ≠ 0 이면 x = [a0, a1, …, an, 1/tn] 이라고 진술하며, 1/t_n 이 이 항목의 r_{n+1} 에 해당한다. 이 항목의 (4)는 같은 꼴을 무한 단순 연분수의 꼬리의 값으로 진술한 것이다. Theorem 5.3.10 의 증명(pp.106–107)은 Lemma 5.3.5 와 Proposition 5.2.5 로 x = ((1/t_n)p_n + p_{n−1})/((1/t_n)q_n + q_{n−1}) 을 쓰고 x − c_n = (−1)^n/(q_n((1/t_n)q_n + q_{n−1})) 을 계산한 뒤, 분모의 1/t_n 을 a_{n+1} 로 바꾼 |x − c_n| < 1/(q_n(a_{n+1}q_n + q_{n−1})) = 1/(q_n q_{n+1}) 을 적는다. 이 항목의 (5)의 식과 위 끝 어림이 같은 계산이고, (5)는 아래 끝 1/(q_n(q_n + q_{n+1})) 도 함께 진술한다. Example 5.5.4(p.112)는 α = [1, 2, 1, 2, …] 에서 α = 1 + 1/(2 + 1/α) 로 이차방정식 2α² − 2α − 1 = 0 을 얻어 α = (1 + √3)/2 를 구하며, 예 '$[3; 6, 3, 6, \\dots]$의 값' 은 같은 발상이다. 연습문제 5.3(p.121)은 무한 연분수 [2, 1, 2, 1] 의 값을 구하라고 하며 같은 예와 같은 발상이다. Theorem 5.5.5 의 (⇒) 증명(p.112)은 주기적인 연분수에서 α = [a_{n+1}, a_{n+2}, …] 로 두고 [a0, a1, …] = [a0, …, an, α] 라고 적으며 (2)와 같은 꼴이고, (⇐) 증명(p.113)은 r_n = [a_n, a_{n+1}, …] 로 두고 α = [a0, …, a_{n−1}, r_n] 과 α = (r_n p_{n−1} + p_{n−2})/(r_n q_{n−1} + q_{n−2}) 를 적으며 이 항목의 완전몫의 정의와 (4)의 둘째 꼴과 같다. 5.4.1 소절(pp.107–108)은 e 의 연분수 [2, 1, 2, 1, 1, 4, …] 대신 a_1 = 0 을 잠시 허용해 [1, 0, 1, 1, 2, 1, 1, 4, …] 로 쓰며, 반례 '꼬리의 첫 항이 $0$일 때 $[1; y]$와 이어 붙인 열' 의 열 1, 0, 3, 6, 3, 6, … 처럼 1번째 항이 0 인 열이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 无限连分数 정의, continued-fraction.md:35; 简单连分数 소절, 44; 性质, 48–52; 连分数表示的求法 소절, 76–82; 误差估计 소절, 507–557; 循环连分数 절, 1357–1364, 1443, 1641–1662"
    checked: original
    note: "35행은 r_k = [a_k, a_{k+1}, …] 를 x 의 k번째 余项 또는 完全商(complete quotient)이라 부르고, 44행은 단순 연분수의 余项이 양수라고 적는다. 52행은 x > 1 이면 a_0 > 0 이고 x^{−1} = [0, a_0, a_1, a_2, …] 라고 적으며 이 항목의 (6)이다. 76–82행은 余项 r_k 가 정수가 아니면 r_k = [a_k, r_{k+1}] = a_k + 1/r_{k+1} 이고 r_{k+1} > 1 이라고 적으며 (3)이다. 507–513행은 x 를 a_0 + Σ(−1)^k/(q_{k+1}q_k) 꼴의 교대급수로 쓰고 余项이 그 급수의 나머지라고 적는다. 517–528행의 误差 명제는 x_k − x = (−1)^k/(q_k(r_{k+1}q_k + q_{k−1})) 와 1/(2q_{k+1}²) ≤ 1/(q_k(q_k + q_{k+1})) ≤ |x − p_k/q_k| ≤ 1/(q_k q_{k+1}) ≤ 1/q_k² 을 진술하고, 530–557행의 증명은 x = [a_0, …, a_k, r_{k+1}] 에서 x − x_k = (−1)^k/(q_k(r_{k+1}q_k + q_{k−1})) 를 얻은 뒤 1 ≤ a_{k+1} ≤ r_{k+1} ≤ a_{k+1} + 1 로 어림한다. 명제의 521행은 왼쪽이 x_k − x 이고 증명의 534행은 x − x_k 이어서 두 식의 부호가 서로 반대이다. 534행의 꼴이 이 항목의 (5)의 식과 같다. 이 항목의 (5)는 무한 단순 연분수에서 a_{n+1} < r_{n+1} < a_{n+1} + 1 이 엄격하므로 가운데 두 부등호를 엄격하게 진술한다. Euler 定理의 증명(1357–1364행)은 x = [a_0, …, a_{k−1}, y] 로 순환하는 꼬리 y 를 붙여 쓰며 (2)와 같은 꼴이고, Lagrange 定理의 증명(1443행)은 꼬리 공식을 r_k 에 대해 푼 r_k = −(q_{k−2}x − p_{k−2})/(q_{k−1}x − p_{k−1}) 을 적는다. 推论의 증명(1653–1662행)은 √r 이 무리수이면 ⌊√r⌋ + √r 와 1/(√r − ⌊√r⌋) 가 순수 순환 연분수라고 적으며, r = 11 이면 1/(√11 − 3) = (3 + √11)/2 이므로 예 '$[3; 6, 3, 6, \\dots]$의 값' 과 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 절댓값은 [[absolute-value|절댓값]]의 것, 거듭제곱 $(-1)^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것, $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 유한 연분수와 그 값, 유한 단순 연분수는 [[finite-continued-fraction|유한 연분수]]의 것이고, $p_k$, $q_k$는 [[continued-fraction-convergents|수렴분수와 점화식]]의 것이며, 무한 단순 연분수와 그 항, 값, $p_k$, $q_k$, 수렴분수 $c_k$는 [[infinite-continued-fraction|무한 단순 연분수]]의 것이다. $\mathbb{Z}_{\ge 0}$은 $0$ 이상인 정수 전체의 집합이다.

아래에서 $a$는 무한 단순 연분수 $a_0, a_1, a_2, \dots$이고, $p_k$, $q_k$, $c_k$는 그 것이며, $x = [a_0; a_1, a_2, \dots]$이다.

**정의.** $0$ 이상인 정수 $n$에 대하여, $\mathbb{Z}_{\ge 0}$의 원소 $k$에서의 값이 $a_{n+k}$인 함수 $a_n, a_{n+1}, a_{n+2}, \dots$를 $a$의 **$n$번째 꼬리**(the $n$th tail)라 한다. 아래 (1)에 의해 이것은 무한 단순 연분수이고, 그 값
$$
r_n = [a_n; a_{n+1}, a_{n+2}, \dots]
$$
을 $a$의 **$n$번째 완전몫**(the $n$th complete quotient)이라 한다. $0$번째 꼬리는 $a$ 자신이므로 $r_0 = x$이다. $n$번째 꼬리는 $a$에서 처음 $n$개의 항 $a_0, \dots, a_{n-1}$을 뗀 것이다.

다음이 성립한다.

1. (꼬리) $0$ 이상인 모든 $n$에서 $n$번째 꼬리는 무한 단순 연분수이고, $n \ge 1$이면 그 첫 항 $a_n$은 자연수이다. $0$ 이상인 정수 $n$, $m$에 대하여 $n$번째 꼬리의 $m$번째 꼬리는 $a$의 $(n+m)$번째 꼬리이고, 따라서 $n$번째 꼬리의 $m$번째 완전몫은 $r_{n+m}$이다.
2. (이어 붙이기) $l$을 $0$ 이상인 정수, $d_0, d_1, \dots, d_l$을 유한 단순 연분수, $b$를 첫 항 $b_0$이 자연수인 무한 단순 연분수 $b_0, b_1, b_2, \dots$라 하고 $y = [b_0; b_1, b_2, \dots]$로 두자. $0 \le k \le l$에서 $k$번째 항이 $d_k$이고 $k \ge l + 1$에서 $k$번째 항이 $b_{k-l-1}$인 열 $d_0, \dots, d_l, b_0, b_1, \dots$는 무한 단순 연분수이고, $y > 1$이며
   $$
   \begin{aligned}
   &[d_0; d_1, \dots, d_l, b_0, b_1, \dots] \\
   &\quad = [d_0; d_1, \dots, d_l, y]
   \end{aligned}
   $$
   이다. 오른쪽은 항이 $l + 2$개인 유한 연분수 $d_0, \dots, d_l, y$의 값이다.
3. (완전몫의 성질) $0$ 이상인 모든 $n$에서
   $$
   r_n = a_n + \frac{1}{r_{n+1}}, \quad r_{n+1} > 1
   $$
   이고, $a_n < r_n < a_n + 1$이므로 $\lfloor r_n \rfloor = a_n$이고 $r_n$은 정수가 아니며,
   $$
   r_{n+1} = \frac{1}{r_n - a_n}
   $$
   이다. 따라서 $n \ge 1$이면 $r_n > 1$이다.
4. (꼬리 공식) $0$ 이상인 모든 $n$에서 $x = [a_0; a_1, \dots, a_n, r_{n+1}]$이고, $r_{n+1} q_n + q_{n-1} > 0$이며
   $$
   x = \frac{r_{n+1} p_n + p_{n-1}}{r_{n+1} q_n + q_{n-1}}
   $$
   이다. 같은 말로, $n \ge 1$이면 $x = [a_0; a_1, \dots, a_{n-1}, r_n]$이고
   $$
   x = \frac{r_n p_{n-1} + p_{n-2}}{r_n q_{n-1} + q_{n-2}}
   $$
   이다.
5. (수렴분수의 오차) $0$ 이상인 모든 $n$에서 $D_n = r_{n+1} q_n + q_{n-1}$로 두면 $q_{n+1} < D_n < q_{n+1} + q_n$이고
   $$
   \begin{gathered}
   x - c_n = \frac{(-1)^n}{q_n D_n}, \\
   q_n x - p_n = \frac{(-1)^n}{D_n}
   \end{gathered}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \frac{1}{2 q_{n+1}^2} &\le \frac{1}{q_n (q_n + q_{n+1})} \\
   &< |x - c_n| < \frac{1}{q_n q_{n+1}}
   \end{aligned}
   $$
   이고, $\dfrac{1}{q_n + q_{n+1}} < |q_n x - p_n| < \dfrac{1}{q_{n+1}}$이다.
6. (역수) $a_0 \ge 1$인 것은 정확히 $x > 1$일 때이다. 이때 $0, a_0, a_1, a_2, \dots$(앞에 $0$을 붙인 열)는 무한 단순 연분수이고 그 값은 $\dfrac{1}{x}$이다. $a_0 = 0$이면 $0 < x < 1$이고 $\dfrac{1}{x} = r_1 = [a_1; a_2, a_3, \dots]$이다.
:::

:::english
Arithmetic and order of real numbers, absolute value, powers $(-1)^n$ and $\lfloor x \rfloor$ are as in the corresponding entries. Finite continued fractions, their values and finite simple continued fractions are as in the entry on finite continued fractions, $p_k$, $q_k$ are as in the entry on convergents, and infinite simple continued fractions with their terms, values, $p_k$, $q_k$ and convergents $c_k$ are as in the entry on infinite simple continued fractions. $\mathbb{Z}_{\ge 0}$ is the set of integers $\ge 0$.

Below, $a$ is an infinite simple continued fraction $a_0, a_1, a_2, \dots$ with its $p_k$, $q_k$, $c_k$, and $x = [a_0; a_1, a_2, \dots]$.

**Definition.** For an integer $n \ge 0$, the function $a_n, a_{n+1}, a_{n+2}, \dots$ whose value at $k \in \mathbb{Z}_{\ge 0}$ is $a_{n+k}$ is called the **$n$th tail** of $a$. By (1) it is an infinite simple continued fraction, and its value $r_n = [a_n; a_{n+1}, a_{n+2}, \dots]$ is called the **$n$th complete quotient** of $a$. The $0$th tail is $a$ itself, so $r_0 = x$. The $n$th tail is obtained from $a$ by removing the first $n$ terms $a_0, \dots, a_{n-1}$.

1. (Tails) For every $n \ge 0$ the $n$th tail is an infinite simple continued fraction, and its first term $a_n$ is a natural number if $n \ge 1$. For integers $n, m \ge 0$ the $m$th tail of the $n$th tail is the $(n+m)$th tail of $a$, so the $m$th complete quotient of the $n$th tail is $r_{n+m}$.
2. (Concatenation) Let $l \ge 0$ be an integer, $d_0, \dots, d_l$ a finite simple continued fraction, $b$ an infinite simple continued fraction $b_0, b_1, \dots$ with $b_0$ a natural number, and $y = [b_0; b_1, \dots]$. The sequence $d_0, \dots, d_l, b_0, b_1, \dots$ (whose $k$th term is $d_k$ for $0 \le k \le l$ and $b_{k-l-1}$ for $k \ge l + 1$) is an infinite simple continued fraction, $y > 1$, and $[d_0; d_1, \dots, d_l, b_0, b_1, \dots] = [d_0; d_1, \dots, d_l, y]$, the right-hand side being the value of the finite continued fraction $d_0, \dots, d_l, y$ with $l + 2$ terms.
3. (Complete quotients) For every $n \ge 0$, $r_n = a_n + 1/r_{n+1}$ and $r_{n+1} > 1$; $a_n < r_n < a_n + 1$, so $\lfloor r_n \rfloor = a_n$ and $r_n$ is not an integer; and $r_{n+1} = 1/(r_n - a_n)$. Hence $r_n > 1$ for $n \ge 1$.
4. (Tail formula) For every $n \ge 0$, $x = [a_0; a_1, \dots, a_n, r_{n+1}]$, $r_{n+1} q_n + q_{n-1} > 0$ and $x = (r_{n+1} p_n + p_{n-1})/(r_{n+1} q_n + q_{n-1})$. Equivalently, for $n \ge 1$, $x = [a_0; a_1, \dots, a_{n-1}, r_n] = (r_n p_{n-1} + p_{n-2})/(r_n q_{n-1} + q_{n-2})$.
5. (Error of the convergents) For every $n \ge 0$, put $D_n = r_{n+1} q_n + q_{n-1}$. Then $q_{n+1} < D_n < q_{n+1} + q_n$, $x - c_n = (-1)^n/(q_n D_n)$ and $q_n x - p_n = (-1)^n/D_n$. Hence $1/(2q_{n+1}^2) \le 1/(q_n(q_n + q_{n+1})) < |x - c_n| < 1/(q_n q_{n+1})$ and $1/(q_n + q_{n+1}) < |q_n x - p_n| < 1/q_{n+1}$.
6. (Reciprocal) $a_0 \ge 1$ exactly when $x > 1$. In that case $0, a_0, a_1, a_2, \dots$ is an infinite simple continued fraction with value $1/x$. If $a_0 = 0$, then $0 < x < 1$ and $1/x = r_1 = [a_1; a_2, a_3, \dots]$.
:::

## 직관

무한 단순 연분수의 값 $x$를 계산하는 식을 머릿속에 그리면, $a_0 + \dfrac{1}{a_1 + \dfrac{1}{a_2 + \cdots}}$에서 $n$번째 층 아래의 부분 전체가 또 하나의 무한 단순 연분수 $[a_n; a_{n+1}, \dots]$입니다. 그 값이 완전몫 $r_n$이고, 유한 연분수에서 뒤쪽 항들을 그 값으로 바꿀 수 있었던 것([[finite-continued-fraction|유한 연분수]]의 (3)의 (i))처럼 무한한 꼬리도 그 값 하나로 바꿀 수 있습니다. 이것이 (2)와 (4)입니다. 다만 무한 연분수의 값은 극한으로 정했으므로, 꼬리를 값으로 바꾸는 데는 극한을 한 번 거쳐야 합니다. 꼬리의 수렴분수를 넣은 유한 연분수는 [[continued-fraction-convergents|점화식]]의 식 $\dfrac{t p_n + p_{n-1}}{t q_n + q_{n-1}}$의 $t$ 자리에 그 수렴분수를 넣은 것이고, 분모가 $0$이 아닌 곳에서 이 식은 $t$에 대해 극한을 바꿔 넣을 수 있습니다.

완전몫은 다시 첫 항과 다음 완전몫의 역수로 쪼개집니다($r_n = a_n + 1/r_{n+1}$). 꼬리는 무한하므로 그 값은 정수가 아니고 첫 항과 첫 항 더하기 $1$ 사이에 엄격하게 놓이며, 그래서 $1 \le n$인 $r_n$은 늘 $1$보다 큽니다. $0$번째 완전몫 $r_0 = x$는 $a_0$이 $0$ 이하이면 $x < a_0 + 1 \le 1$이어서 $1$보다 작습니다.

(5)는 수렴분수 $c_n$이 $x$에서 얼마나 떨어져 있는지를 정확히 적은 식입니다. 분모의 $D_n = r_{n+1} q_n + q_{n-1}$은 $q_{n+1} = a_{n+1} q_n + q_{n-1}$의 $a_{n+1}$ 자리에 $r_{n+1}$을 넣은 것이고, $a_{n+1} < r_{n+1} < a_{n+1} + 1$이 그대로 $q_{n+1} < D_n < q_{n+1} + q_n$이 됩니다. 그래서 오차는 위로는 $\dfrac{1}{q_n q_{n+1}}$, 아래로는 $\dfrac{1}{q_n(q_n + q_{n+1})}$로 끼입니다. $q_{n+1} \ge a_{n+1} q_n$이므로 오차는 $\dfrac{1}{a_{n+1} q_n^2}$보다 작고, 다음 항 $a_{n+1}$이 클수록 $c_n$은 그 분모 $q_n$에 비해 $x$에 가깝습니다.

## 증명

:::idea
(2)가 중심이다. 이어 붙인 열의 수렴분수는 꼬리의 수렴분수 $s_j$를 마지막 항으로 둔 유한 연분수의 값이고, [[continued-fraction-convergents|수렴분수와 점화식]]의 (4)의 (i)에 의해 $\dfrac{s_j P_l + P_{l-1}}{s_j Q_l + Q_{l-1}}$이다. $s_j \to y$이므로 [[limit-of-sum-and-product|합과 곱의 극한]]으로 이것은 $\dfrac{y P_l + P_{l-1}}{y Q_l + Q_{l-1}}$으로 간다. (3)은 (2)를 항이 하나인 유한 연분수에, (4)는 $a_0, \dots, a_n$에 쓰고, (5)는 (4)에 [[convergent-determinant-identity|행렬식 항등식]]의 (3)의 (iii)을 쓴다.
:::

:::hint
(2)에서 이어 붙인 열의 수렴분수의 열 전체가 아니라 $(l+1)$-꼬리([[tail-of-a-sequence|수열의 꼬리]])가 위의 꼴이다. 꼬리가 수렴하면 수열도 같은 극한으로 수렴한다.
:::

:::proof
정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수가 짝수이거나 홀수이며 둘 다는 아니라는 것과 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 실수의 순서의 성질의 번호는 "순서 (6)의 (ii)"처럼, 유한 연분수의 번호는 "연분수 (3)의 (iv)"처럼, 수렴분수와 점화식의 번호는 "점화식 (4)의 (i)"처럼, 행렬식 항등식 항목의 번호는 "행렬식 (3)의 (iii)"처럼, [[infinite-continued-fraction|무한 단순 연분수]]의 번호는 "무한 (2)"처럼, [[limit-of-sum-and-product|합과 곱의 극한]]의 번호는 "극한 법칙 (4)"처럼, 바닥 함수, 절댓값, 거듭제곱의 번호는 "바닥 (1)", "절댓값 (1)", "거듭제곱 (5)"처럼 짚고, 앞에 아무것도 없는 번호는 이 항목의 번호이다. 무한 단순 연분수의 $p_k$, $q_k$는 점화식 (6)의 것이므로, 점화식 (6)에 의해 $m \ge 0$이면 $-1 \le k \le m$에서 유한 단순 연분수 $a_0, \dots, a_m$의 것과 같고, 점화식 (2), (5), (6)에 의해 $k \ge 0$에서 $q_k$는 $1$ 이상인 정수이다.

**(1)** $n$번째 꼬리의 $0$번째 항은 $a_n$이고, $n = 0$이면 정수, $n \ge 1$이면 자연수이다. $k \ge 1$이면 $n + k \ge 1$이므로 $k$번째 항 $a_{n+k}$는 자연수이다. 따라서 $n$번째 꼬리는 무한 단순 연분수이다. $n$번째 꼬리의 $m$번째 꼬리는 $k$에서의 값이 ($n$번째 꼬리의 $(m+k)$번째 항인) $a_{n+m+k}$인 함수이므로 $a$의 $(n+m)$번째 꼬리와 모든 $k$에서 값이 같다. 마지막 문장은 완전몫의 정의에서 나온다.

**(2)** 이어 붙인 열을 $e$라 하자. $e_0 = d_0$은 정수이고, $1 \le k \le l$에서 $e_k = d_k$는 자연수이며, $k \ge l + 1$에서 $e_k = b_{k-l-1}$은 $k - l - 1 = 0$이면 가정에 의해, $k - l - 1 \ge 1$이면 $b$가 무한 단순 연분수이므로 자연수이다. 따라서 $e$는 무한 단순 연분수이다. 무한 (2)에 의해 $b_0 < y$이고 $b_0 \ge 1$이므로 $y > 1$이다.

$d_0, \dots, d_l$의 $p$, $q$를 $P_k$, $Q_k$($-1 \le k \le l$)라 하고, $j \ge 0$에서 $s_j = [b_0; b_1, \dots, b_j]$($b$의 $j$번째 수렴분수)로 두자. $s_0 = b_0 \ge 1$이고, $j \ge 1$이면 연분수 (5)의 (i)에 의해 $b_0 < s_j$이므로 $s_j > 0$이다. $e$의 $(l + 1 + j)$번째 수렴분수는 무한 단순 연분수의 정의에 의해 유한 연분수 $e_0, \dots, e_{l+1+j}$, 곧 $d_0, \dots, d_l, b_0, \dots, b_j$의 값이고, $b_0 > 0$이므로 연분수 (3)의 (iv)에 의해 이것은 $[d_0; \dots, d_l, s_j]$이다. 점화식 (4)의 (i)을 $d_0, \dots, d_l$과 $k = l$, $t = s_j$에 쓰면 $s_j Q_l + Q_{l-1} > 0$이고
$$
\begin{aligned}
&[d_0; \dots, d_l, b_0, \dots, b_j] \\
&\quad = \frac{s_j P_l + P_{l-1}}{s_j Q_l + Q_{l-1}}
\end{aligned}
$$
이다. 같은 (4)의 (i)을 $t = y$에 쓰면 $y Q_l + Q_{l-1} > 0$이고 $[d_0; \dots, d_l, y] = \dfrac{y P_l + P_{l-1}}{y Q_l + Q_{l-1}}$이다.

무한 (1)에 의해 $j$번째 항이 $s_j$인 수열($j \ge 1$)은 $y$로 수렴한다. 극한 법칙 (5)를 두 번 쓰면 $j$번째 항이 $s_j P_l + P_{l-1}$, $s_j Q_l + Q_{l-1}$인 수열은 각각 $y P_l + P_{l-1}$, $y Q_l + Q_{l-1}$로 수렴하고, 뒤의 극한과 모든 항이 $0$이 아니므로 극한 법칙 (4)에 의해 $j$번째 항이 위 분수인 수열은 $[d_0; \dots, d_l, y]$로 수렴한다. 이 수열은 $e$의 수렴분수의 수열 $(\gamma_n)_{n \ge 1}$($\gamma_n$은 $e$의 $n$번째 수렴분수)의 $(l+1)$-꼬리, 곧 $j$번째 항이 $\gamma_{j+l+1}$인 수열이다. [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $(\gamma_n)_{n \ge 1}$도 $[d_0; \dots, d_l, y]$로 수렴하고, 무한 (1)과 [[limit-is-unique|극한의 유일성]]에 의해 $e$의 값은 $[d_0; \dots, d_l, y]$이다.

**(3)** $n \ge 0$이라 하자. (1)에 의해 $(n+1)$번째 꼬리는 첫 항 $a_{n+1}$이 자연수인 무한 단순 연분수이고 값은 $r_{n+1}$이다. (2)를 $l = 0$, 항이 하나인 유한 단순 연분수 $a_n$, $b$ = $(n+1)$번째 꼬리에 쓰면, 이어 붙인 열의 $0$번째 항은 $a_n$이고 $k \ge 1$번째 항은 $a_{n+1+(k-1)} = a_{n+k}$이므로 이 열은 $n$번째 꼬리이다. 따라서 $r_{n+1} > 1$이고, 연분수 (3)의 (ii)의 $n = 0$인 경우에 의해
$$
r_n = [a_n; r_{n+1}] = a_n + \frac{1}{r_{n+1}}
$$
이다. 무한 (2)를 $n$번째 꼬리(첫 항 $a_n$, 값 $r_n$)에 쓰면 $a_n < r_n < a_n + 1$, $\lfloor r_n \rfloor = a_n$이고 $r_n$은 정수가 아니다. $r_n - a_n = \dfrac{1}{r_{n+1}} \ne 0$이므로 $r_{n+1} = \dfrac{1}{r_n - a_n}$이다. $n \ge 1$이면 앞 문장들을 $n - 1$에 쓴 것에서 $r_n > 1$이다.

**(4)** $n \ge 0$이라 하자. (2)를 $l = n$, 유한 단순 연분수 $a_0, \dots, a_n$, $b$ = $(n+1)$번째 꼬리에 쓰면, 이어 붙인 열의 $k$번째 항은 $k \le n$이면 $a_k$, $k \ge n + 1$이면 $a_{n+1+(k-n-1)} = a_k$이므로 이 열은 $a$이다. 따라서 $x = [a_0; \dots, a_n, r_{n+1}]$이다. $r_{n+1} > 0$이고 $a_0, \dots, a_n$의 $p$, $q$는 $p_k$, $q_k$($-1 \le k \le n$)이므로 점화식 (4)의 (i)에 의해 $r_{n+1} q_n + q_{n-1} > 0$이고 둘째 식이 나온다. $n \ge 1$이면 $n - 1 \ge 0$이므로 앞의 두 식을 $n - 1$에 쓴 것이 마지막 두 식이다.

**(5)** $n \ge 0$이라 하자. (3)을 $n + 1$에 쓰면 $a_{n+1} < r_{n+1} < a_{n+1} + 1$이다. $q_n > 0$이므로 순서 (4)의 (i), (2)의 (ii)와 점화식의 정의 $q_{n+1} = a_{n+1} q_n + q_{n-1}$에 의해
$$
\begin{aligned}
q_{n+1} &< r_{n+1} q_n + q_{n-1} = D_n \\
&< (a_{n+1} + 1) q_n + q_{n-1} \\
&= q_{n+1} + q_n
\end{aligned}
$$
이다. (4)에 의해 $x = [a_0; \dots, a_n, r_{n+1}]$이므로 행렬식 (3)의 (iii)을 $a_0, \dots, a_n$과 $t = r_{n+1}$에 쓰면 $x - c_n = \dfrac{(-1)^n}{q_n D_n}$이고, 양변에 $q_n$을 곱하면 $q_n x - p_n = \dfrac{(-1)^n}{D_n}$이다.

$q_n D_n > 0$이고 거듭제곱 (5)에 의해 $(-1)^n$은 $1$이거나 $-1$이므로 절댓값 (1), (3)에 의해 $|x - c_n| = (q_n D_n)^{-1}$, $|q_n x - p_n| = D_n^{-1}$이다. $0 < q_n q_{n+1} < q_n D_n < q_n(q_n + q_{n+1})$(순서 (4)의 (i))에 순서 (6)의 (ii)를 쓰면 가운데의 두 엄격한 부등식이 나오고, $0 < q_{n+1} < D_n < q_{n+1} + q_n$에 순서 (6)의 (ii)를 쓰면 마지막 문장이 나온다. 행렬식 (6)과 (5)의 (ii)의 마지막 문장을 $n + 1$에 쓰면 $q_n \le q_{n+1}$이므로 순서 (11)의 (i)에 의해
$$
\begin{aligned}
q_n (q_n + q_{n+1}) &\le q_{n+1} (q_{n+1} + q_{n+1}) \\
&= 2 q_{n+1}^2
\end{aligned}
$$
이고, 순서 (6)의 (ii)(등호이면 그대로)에 의해 첫 부등식이 나온다.

**(6)** 무한 (2)에 의해 $a_0 < x < a_0 + 1$이고 $\lfloor x \rfloor = a_0$이다. $a_0 \ge 1$이면 $x > a_0 \ge 1$이다. $x > 1$이면 바닥 (1)의 (i)을 정수 $1$에 쓰면 $1 \le \lfloor x \rfloor = a_0$이다.

$a_0 \ge 1$이면 $a_0$은 자연수이므로 (2)를 $l = 0$, 항이 하나인 유한 단순 연분수 $0$, $b = a$에 쓰면, 앞에 $0$을 붙인 열은 무한 단순 연분수이고 그 값은 $[0; x] = 0 + \dfrac{1}{x} = \dfrac{1}{x}$(연분수 (3)의 (ii)의 $n = 0$인 경우)이다.

$a_0 = 0$이면 $0 < x < 1$이고, (3)을 $n = 0$에 쓰면 $x = r_0 = 0 + \dfrac{1}{r_1}$이므로 $\dfrac{1}{x} = r_1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$[3; 6, 3, 6, \dots]$의 값]
$k$가 짝수이면 $a_k = 3$, 홀수이면 $a_k = 6$인 무한 단순 연분수를 $a$, 그 값을 $x$라 합시다. $k$와 $k + 2$는 홀짝이 같으므로 $a_{k+2} = a_k$이고, $2$번째 꼬리는 $a$ 자신입니다. 따라서 $r_2 = r_0 = x$이고, (3)을 $n = 0$, $n = 1$에 쓰면
$$
x = 3 + \frac{1}{r_1}, \quad r_1 = 6 + \frac{1}{x}
$$
입니다. 둘째 식을 첫째 식에 넣으면 $x = 3 + \dfrac{x}{6x + 1}$이고, 정리하면
$$
2x^2 - 6x - 1 = 0
$$
입니다. $\alpha = \dfrac{3 + \sqrt{11}}{2}$, $\beta = \dfrac{3 - \sqrt{11}}{2}$로 두면 $\alpha + \beta = 3$, $\alpha \beta = -\tfrac{1}{2}$이므로 $2x^2 - 6x - 1 = 2(x - \alpha)(x - \beta)$입니다. $9 < 11$이라 $3 < \sqrt{11}$이고 $\beta < 0$인데, [[infinite-continued-fraction|무한 단순 연분수]]의 (2)에 의해 $x > 3$이므로 $x - \beta \ne 0$이고
$$
x = \frac{3 + \sqrt{11}}{2} = 3.1583\cdots
$$
입니다. 그러면 $r_1 = 6 + \dfrac{2}{3 + \sqrt{11}} = 6 + (\sqrt{11} - 3) = 3 + \sqrt{11}$입니다. 수렴분수 $c_0, c_1, c_2 = 3, \tfrac{19}{6}, \tfrac{60}{19}$으로 확인하면 $\tfrac{60}{19} = 3.1578\cdots < x < \tfrac{19}{6} = 3.1666\cdots$입니다.
:::

:::counterexample[꼬리의 첫 항이 $0$일 때 $[1; y]$와 이어 붙인 열]
(2)는 꼬리 $b$의 첫 항이 자연수라고 가정합니다. $b$를 $0, 3, 6, 3, 6, \dots$(첫 항 $0$ 뒤에 위 예의 열을 붙인 것)로 두면 $b$는 무한 단순 연분수이고, (6)과 위 예에 의해 그 값은
$$
\begin{aligned}
y = \frac{2}{3 + \sqrt{11}} &= \sqrt{11} - 3 \\
&= 0.3166\cdots
\end{aligned}
$$
입니다. 항이 하나인 $d_0 = 1$과 이어 붙인 열 $1, 0, 3, 6, 3, 6, \dots$은 $1$번째 항이 $0$이어서 무한 단순 연분수가 아닙니다. 한편 유한 연분수의 값 $[1; y] = 1 + \dfrac{1}{y} = 1 + \dfrac{3 + \sqrt{11}}{2} = \dfrac{5 + \sqrt{11}}{2}$은 [[infinite-continued-fraction|무한 단순 연분수]]의 (4)에 의해 $[4; 6, 3, 6, 3, \dots]$이고, 첫 항이 $1$이 아니라 $4$입니다. $0 < y < 1$이면 $\dfrac{1}{y} > 1$이므로 $[d_0; y]$의 바닥은 $d_0$보다 큽니다.
:::

## 확인 질문

:::check[$x = [1; 3, 5, 7, \dots]$($a_k = 2k + 1$)일 때 $[3; 5, 7, 9, \dots]$를 $x$로 나타내면?]
$[3; 5, 7, 9, \dots]$는 $1$번째 꼬리의 값 $r_1$입니다. (3)을 $n = 0$에 쓰면 $x = 1 + \dfrac{1}{r_1}$이므로 $r_1 = \dfrac{1}{x - 1}$입니다. $x = 1.31303\cdots$이므로 $r_1 = 3.1945\cdots$이고, 실제로 $3 < r_1 < 4$입니다.
:::

:::check[같은 $x$에서 $|x - \tfrac{21}{16}|$은 어느 범위에 있는가?]
$\tfrac{21}{16} = c_2$이고 $q_2 = 16$, $q_3 = 115$입니다. (5)에 의해
$$
\frac{1}{16 \cdot 131} < \left|x - \tfrac{21}{16}\right| < \frac{1}{16 \cdot 115},
$$
곧 $\tfrac{1}{2096} < |x - \tfrac{21}{16}| < \tfrac{1}{1840}$입니다. $n = 2$가 짝수이므로 $x - \tfrac{21}{16}$은 양수이고, 실제 값은 $0.000535\cdots$입니다.
:::

:::check[$[0; 3, 6, 3, 6, \dots]$의 값은?]
$[3; 6, 3, 6, \dots] = \dfrac{3 + \sqrt{11}}{2} > 1$이고 첫 항이 $3 \ge 1$이므로, (6)에 의해 앞에 $0$을 붙인 열의 값은 그 역수
$$
\frac{2}{3 + \sqrt{11}} = \sqrt{11} - 3
$$
입니다.
:::
