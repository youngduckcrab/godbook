---
title: 토넬리 정리와 푸비니 정리
title_en: "The Tonelli and Fubini Theorems"
aliases: ["토넬리 정리", "푸비니 정리", "곱측도에 대한 반복적분", "꼬리 적분 공식", "Tonelli theorem", "Fubini theorem", "iterated integrals", "layer cake formula"]
kind: theorem
field: measure-theory
msc: ["28A35", "60A10"]
level: grad
summary: "σ-유한인 두 측도의 곱측도에 대한 적분이 두 번 차례로 적분한 값과 같다는 것을, 0 이상인 함수와 적분가능한 함수에서 증명한다. 셈측도에서는 이중급수의 정리가 된다. 0 이상인 확률변수의 거듭제곱의 기댓값을 꼬리 확률의 리만 적분으로 쓴다."
requires: [product-measure, integral-of-nonnegative-measurable-function, integrable-function-for-a-measure, probability-space, riemann-integral, measure-examples, nonnegative-double-series, simple-function-approximation, additivity-of-nonnegative-integral, monotone-convergence-theorem-for-integrals, markov-inequality-and-null-integral, pairing-of-natural-numbers, integral-with-respect-to-counting-measure, monotone-implies-integrable, product-is-integrable, real-power, antiderivative-and-integral-of-power, tail-sum-formula-for-expectation]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Prod.lean:122, :143; MeasureTheory/Integral/Prod.lean:225, :437, :460"
    checked: original
    note: "안쪽 적분의 가측성(:122, :143), 적분가능의 판정(:225), 적분가능한 함수의 반복적분(:437)과 순서를 바꾼 것(:460)을 견주었다. 출처는 s-유한 측도와 노름공간의 값을 갖는 함수에서 진술한다. 이 항목은 σ-유한 측도와 실숫값 함수를 다루고, 안쪽 적분이 없는 점에서 값을 0 으로 정한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 3절, p.107 의 첫 식"
    checked: original
    note: "출처는 𝔼[|X|^p] = ∫_0^∞ pλ^{p−1} P[|X| ≥ λ] dλ 를 푸비니 정리로 얻는다. (4)는 이 식을 유한한 구간의 리만 적분과 상한으로 적은 것이다. 증명은 구간을 나누어 두 쪽에서 끼우는 다른 길이다. 푸비니를 쓰려면 반직선의 구간에 길이를 주는 측도가 먼저 있어야 하는데, 여기서는 그것을 쓰지 않는다."
  - ref: guney-theory-of-statistics
    loc: "Exercise 3.1 (p.23), 풀이 (p.222)"
    checked: original
    note: "값이 0 이상인 확률변수의 기댓값이 꼬리 확률의 적분이라는 것을 푸비니 정리로 보이라는 문제이다. (4)에서 p = 1 인 경우에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
곱 σ-대수 $\mathcal{M} \otimes \mathcal{N}$, σ-유한, 곱측도 $\mu \times \nu$는 [[product-measure|곱 σ-대수와 곱측도]]의 것이다. $0$ 이상인 함수의 적분은 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]], $\mu$-적분가능과 그 적분은 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 것이다. $\mathbb{E}$와 확률변수는 [[probability-space|확률공간과 확률변수]], 구간 $[a, b]$ 위의 적분 $\int_a^b$는 [[riemann-integral]]의 것이다. $(X, \mathcal{M}, \mu)$와 $(Y, \mathcal{N}, \nu)$는 측도공간이고 $\mu$, $\nu$는 σ-유한이다.

변수를 밝혀 $\int f(x, y)\,d\nu(y)$로 쓴 것은 $x$를 고정하고 $y$에서의 값이 $f(x, y)$인 함수를 적분한 것이다. [[product-measure|곱 σ-대수와 곱측도]]의 (2)의 (i)에 의해 그 함수는 $\mathcal{N}$-가측이다.

다음이 성립한다.

1. (토넬리) $f : X \times Y \to [0, \infty]$가 $\mathcal{M} \otimes \mathcal{N}$-가측이면, $x$에서의 값이 $\int f(x, y)\,d\nu(y)$인 함수는 $\mathcal{M}$-가측이고 $y$에서의 값이 $\int f(x, y)\,d\mu(x)$인 함수는 $\mathcal{N}$-가측이며
   $$
   \begin{aligned}
   &\int f\,d(\mu \times \nu) \\
   &\quad = \int \Bigl( \int f(x, y)\,d\nu(y) \Bigr) d\mu(x) \\
   &\quad = \int \Bigl( \int f(x, y)\,d\mu(x) \Bigr) d\nu(y)
   \end{aligned}
   $$
   이다.
2. (푸비니) $f : X \times Y \to \mathbb{R}$가 $\mathcal{M} \otimes \mathcal{N}$-가측이라 하자.
   - (i) $f$가 $\mu \times \nu$-적분가능한 것은 정확히 $\int \bigl( \int |f(x, y)|\,d\nu(y) \bigr) d\mu(x) < \infty$일 때이고, 정확히 $\int \bigl( \int |f(x, y)|\,d\mu(x) \bigr) d\nu(y) < \infty$일 때이다.
   - (ii) $f$가 $\mu \times \nu$-적분가능하다고 하자. $N = \{x \in X : \int |f(x, y)|\,d\nu(y) = \infty\}$는 $\mu$에 대하여 측도가 $0$인 집합이다. $x \notin N$이면 $g(x) = \int f(x, y)\,d\nu(y)$, $x \in N$이면 $g(x) = 0$으로 정한 함수 $g : X \to \mathbb{R}$는 $\mu$-적분가능하고
     $$
     \int f\,d(\mu \times \nu) = \int g\,d\mu
     $$
     이다. $\mu$와 $\nu$의 구실을 바꾸어도 같다.
3. (이중급수) $X = Y = \mathbb{N}$이고 $\mu$, $\nu$가 [[measure-examples|셈측도]]이면 $\mathbb{N} \times \mathbb{N}$ 위의 모든 함수는 가측이고, (1)의 두 반복적분은 이중첨수 원소열 $a_{k,l} = f(k, l)$의 행마다 더한 반복합과 열마다 더한 반복합이다. 곧 (1)은 [[nonnegative-double-series|0 이상인 이중급수의 합의 순서 바꾸기]]의 (2)를 다시 말한 것이다. 실숫값 함수 $f$가 적분가능한 것은 정확히 $\sum_{k=1}^{\infty} \sum_{l=1}^{\infty} |a_{k,l}| < \infty$일 때이고, 이때 (2)의 (ii)의 $g(k)$는 $\sum_{l=1}^{\infty} a_{k,l}$이다.
4. (꼬리 공식) $Z$가 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 확률변수로 값이 모두 $0$ 이상이고, $p$가 $1$ 이상인 실수라 하자. $r > 0$이면 $0^r = 0$, $0^0 = 1$로 둔다. 모든 양의 실수 $b$에서 $t$에서의 값이 $p\,t^{p-1} P(Z > t)$인 함수는 $[0, b]$에서 리만 적분가능하고
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(\min\{Z, b\}^p\bigr) \\
   &\quad = \int_0^b p\,t^{p-1} P(Z > t)\,dt
   \end{aligned}
   $$
   이다. 따라서 $[0, \infty]$에서
   $$
   \begin{aligned}
   &\mathbb{E}(Z^p) \\
   &\quad = \sup_{b > 0} \int_0^b p\,t^{p-1} P(Z > t)\,dt
   \end{aligned}
   $$
   이다.
:::

:::english
Let $(X, \mathcal{M}, \mu)$ and $(Y, \mathcal{N}, \nu)$ be σ-finite measure spaces.

1. (Tonelli) If $f : X \times Y \to [0, \infty]$ is $\mathcal{M} \otimes \mathcal{N}$-measurable, then $\int f(x, y)\,d\nu(y)$ and $\int f(x, y)\,d\mu(x)$ are measurable functions of $x$ and of $y$ and $\int f\,d(\mu \times \nu) = \int \bigl( \int f(x, y)\,d\nu(y) \bigr) d\mu(x) = \int \bigl( \int f(x, y)\,d\mu(x) \bigr) d\nu(y)$.
2. (Fubini) Let $f : X \times Y \to \mathbb{R}$ be $\mathcal{M} \otimes \mathcal{N}$-measurable. (i) $f$ is $\mu \times \nu$-integrable if and only if $\int \bigl( \int |f(x, y)|\,d\nu(y) \bigr) d\mu(x) < \infty$, and if and only if the iterated integral of $|f|$ in the other order is finite. (ii) If $f$ is $\mu \times \nu$-integrable, then $N = \{x : \int |f(x, y)|\,d\nu(y) = \infty\}$ has $\mu$-measure zero, and the function $g$ with $g(x) = \int f(x, y)\,d\nu(y)$ for $x \notin N$ and $g(x) = 0$ for $x \in N$ is $\mu$-integrable with $\int f\,d(\mu \times \nu) = \int g\,d\mu$. The same holds with the roles of $\mu$ and $\nu$ exchanged.
3. (Double series) If $X = Y = \mathbb{N}$ and $\mu$, $\nu$ are the counting measures, every function on $\mathbb{N} \times \mathbb{N}$ is measurable, and the two iterated integrals in 1 are the row-wise and column-wise iterated sums of the double sequence $a_{k,l} = f(k, l)$, so 1 restates Tonelli's theorem for double series. A real-valued $f$ is integrable if and only if $\sum_k \sum_l |a_{k,l}| < \infty$, and then $g(k) = \sum_l a_{k,l}$.
4. (Tail formula) Let $Z$ be a random variable with values $\ge 0$ and let $p \ge 1$. Put $0^r = 0$ for $r > 0$ and $0^0 = 1$. For every $b > 0$ the function $p\,t^{p-1} P(Z > t)$ is Riemann integrable on $[0, b]$ and $\mathbb{E}(\min\{Z, b\}^p) = \int_0^b p\,t^{p-1} P(Z > t)\,dt$. Hence $\mathbb{E}(Z^p) = \sup_{b > 0} \int_0^b p\,t^{p-1} P(Z > t)\,dt$ in $[0, \infty]$.
:::

## 직관

좌석표에 적힌 요금을 모두 더할 때, 줄마다 소계를 낸 다음 합쳐도 되고 열마다 소계를 낸 다음 합쳐도 됩니다. 토넬리 정리는 줄과 열이 무한히 많고 연속으로 이어져 있어도 그렇다는 것입니다. 단, 요금이 모두 $0$ 이상일 때입니다.

음수가 섞이면 이야기가 달라집니다. 더하는 차례에 따라 지우는 짝이 달라져 합이 바뀔 수 있습니다. 푸비니 정리는 절댓값의 합계가 유한하면 그런 일이 없다고 말합니다. 실제로 쓸 때에는 먼저 토넬리 정리로 절댓값의 반복적분이 유한한지 보고, 그다음에 푸비니 정리로 순서를 바꿉니다.

꼬리 공식은 같은 생각을 막대그래프에 쓴 것입니다. 막대의 높이를 모두 더하는 대신, 높이 $t$에서 가로로 잘라 그보다 높은 막대가 얼마나 있는지를 모읍니다.

## 증명

:::idea
토넬리는 지시함수에서 곱측도의 정의이고, 단순함수와 단조 수렴으로 넓힌다. 푸비니는 양의 부분과 음의 부분에 토넬리를 쓰되, 안쪽 적분이 $\infty$인 점을 측도가 $0$인 집합으로 모아 뺀다. 꼬리 공식은 $[0, b]$를 나누어 기댓값과 리만 적분을 같은 두 합 사이에 끼운다.
:::

:::hint
(2)의 (ii)에서 $f^+$와 $f^-$의 안쪽 적분이 모두 유한한 점에서만 뺄셈을 할 수 있다. 그렇지 않은 점은 $N$에 모두 들어 있다.
:::

:::hint
(4)에서 $0 = t_0 < t_1 < \dots < t_n = b$일 때, $Z > t_i$인 $i$에 대한 $t_i^p - t_{i-1}^p$의 합은 $\min\{Z, b\}^p$를 넘지 않는다. $Z > t_{i-1}$로 바꾸면 거꾸로 된다.
:::

:::proof
**(1)** $D \in \mathcal{M} \otimes \mathcal{N}$이고 $f = \chi_D$이면 $\int f(x, y)\,d\nu(y) = \nu(D_x)$이므로 [[product-measure|곱 σ-대수와 곱측도]]의 (2)의 (ii)와 (4)의 (i), (iii)이 곧 결론이다. $f$가 $0$ 이상인 단순함수이면 $f = \sum_{j=1}^{N} \beta_j \chi_{D_j}$로 쓰고([[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (2)), [[additivity-of-nonnegative-integral|0 이상인 가측함수의 적분의 합]]의 (3)과 적분의 실수배로 안쪽과 바깥쪽 적분을 나누면 된다.

일반적인 $f$에서는 [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (6)의 표준 근사열 $s_k^f$가 점마다 증가하며 $f$로 간다. $x$를 고정하면 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $h_k(x) = \int s_k^f(x, y)\,d\nu(y)$는 증가하며 $h(x) = \int f(x, y)\,d\nu(y)$로 간다. $h_k$가 가측이므로 $h$도 가측이고, 같은 정리를 $\mu$와 $\mu \times \nu$에 쓰면
$$
\begin{aligned}
\int h\,d\mu &= \lim_{k \to \infty} \int h_k\,d\mu \\
&= \lim_{k \to \infty} \int s_k^f\,d(\mu \times \nu) \\
&= \int f\,d(\mu \times \nu)
\end{aligned}
$$
이다. 다른 순서도 같다.

**(2)** (i) $f$가 적분가능한 것은 $\int |f|\,d(\mu \times \nu) < \infty$라는 뜻이고, (1)을 $|f|$에 쓰면 이 값이 두 반복적분과 같다.

(ii) $H(x) = \int |f(x, y)|\,d\nu(y)$는 (1)에 의해 가측이고 $\int H\,d\mu < \infty$이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 $\mu(N) = 0$이다. $G_{\pm}(x) = \int f^{\pm}(x, y)\,d\nu(y)$라 하면 $G_{\pm} \le H$이므로 $N$ 밖에서 $G_+$, $G_-$의 값은 실수이고 $g(x) = G_+(x) - G_-(x)$이다. $x \in N$에서 $0$으로 바꾼 함수 $G_{\pm}\chi_{X - N}$은 가측인 실숫값 함수이고 적분이 $\int G_{\pm}\,d\mu$와 같으며([[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (4)) 그 값은 (1)에 의해 $\int f^{\pm}\,d(\mu \times \nu) < \infty$이다. $g$는 이 두 함수의 차이므로 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (4)에 의해 적분가능하고
$$
\begin{aligned}
&\int g\,d\mu \\
&\quad = \int f^+\,d(\mu \times \nu) \\
&\qquad - \int f^-\,d(\mu \times \nu) \\
&\quad = \int f\,d(\mu \times \nu)
\end{aligned}
$$
이다. 구실을 바꾼 것은 (1)의 다른 순서로 똑같이 증명한다.

**(3)** 셈측도는 $K_j = \{1, \dots, j\}$로 보아 σ-유한이다. 한 점 집합 $\{(k, l)\}$은 직사각형이고 $\mathbb{N} \times \mathbb{N}$은 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 가산 무한이므로 모든 부분집합이 $\mathscr{P}(\mathbb{N}) \otimes \mathscr{P}(\mathbb{N})$의 원소이다. [[integral-with-respect-to-counting-measure|셈측도에 대한 적분과 급수]]의 (2)에 의해 (1)의 두 반복적분은 행마다 더한 반복합과 열마다 더한 반복합이고, 따라서 첫 값 $\int f\,d(\mu \times \nu)$도 그 공통의 값, 곧 한 줄로 늘어놓은 합과 같다. 실숫값인 경우는 (2)의 (i)이고, $\sum_l |a_{k,l}|$이 모두 유한하므로 $N = \emptyset$이며 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (9)의 (iii)에 의해 $g(k) = \sum_l a_{k,l}$이다.

**(4)** $q(t) = p\,t^{p-1}$, $G(t) = P(Z > t)$라 하자. $[0, b]$에서 $q$는 단조증가, $G$는 단조감소이므로 [[monotone-implies-integrable|단조함수의 적분가능성]]의 (4)에 의해 리만 적분가능하고 [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 $qG$도 그렇다. $t^p$의 도함수는 $[0, b]$에서 $q(t)$이다. $t > 0$에서는 [[real-power|양수의 실수 거듭제곱]]의 (7)이고, $t = 0$에서는 차분몫이 $t^{p-1}$이어서 $p > 1$이면 $0$으로, $p = 1$이면 $1$로 간다. $q$는 연속이므로 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해 $0 \le s < t \le b$이면 $\int_s^t q = t^p - s^p$이다.

자연수 $n$에 대하여 $t_i = ib/n$($0 \le i \le n$), $\Delta_i = t_i^p - t_{i-1}^p$($1 \le i \le n$)로 두고
$$
\begin{aligned}
L_n &= \sum_{i=1}^{n} P(Z > t_i)\,\Delta_i, \\
U_n &= \sum_{i=1}^{n} P(Z > t_{i-1})\,\Delta_i
\end{aligned}
$$
로 두자. $[t_{i-1}, t_i]$에서 $G(t_i)\,q(t) \le q(t)\,G(t) \le G(t_{i-1})\,q(t)$이므로 작은 구간마다 적분해 더하면 $L_n \le \int_0^b qG \le U_n$이다.

한편 $\omega \in \Omega$에서 $Z(\omega) > t_i$인 $i \in \{1, \dots, n\}$의 $\Delta_i$를 모두 더한 값은, 그런 $i$ 가운데 가장 큰 것을 $j$라 할 때 $t_j^p$이고(없으면 $0$) $t_j \le \min\{Z(\omega), b\}$이므로 $\min\{Z(\omega), b\}^p$ 이하이다. $Z(\omega) > t_{i-1}$인 $i$로 바꾸면 그 합은 가장 큰 그런 $i$를 $j$라 할 때 $t_j^p$이고(없으면 $Z(\omega) = 0$이고 합도 $0$이다) $Z(\omega) \le t_j$이거나 $j = n$이므로 $\min\{Z(\omega), b\}^p$ 이상이다. 기댓값을 취하면 $L_n \le \mathbb{E}(\min\{Z, b\}^p) \le U_n$이다.

$q$가 단조증가이므로 $\Delta_i = \int_{t_{i-1}}^{t_i} q \le q(b)\,b/n$이고
$$
\begin{aligned}
&U_n - L_n \\
&\quad = \sum_{i=1}^{n} \bigl( G(t_{i-1}) - G(t_i) \bigr) \Delta_i \\
&\quad \le \frac{b\,q(b)}{n} \bigl( G(0) - G(b) \bigr) \le \frac{b\,q(b)}{n}
\end{aligned}
$$
이다. $n$은 아무 자연수이므로 첫 등식을 얻는다. $\min\{Z, n\}^p$는 $n$과 함께 증가하며 $Z^p$로 가므로, [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\mathbb{E}(Z^p)$는 $\int_0^n qG$의 상한이다. $qG \ge 0$이므로 $\int_0^b qG$는 $b$와 함께 커지고, 자연수 $b$만의 상한은 모든 $b > 0$의 상한과 같다.
:::

## 예시와 반례

:::example[꼬리 확률이 지수함수인 확률변수의 평균과 제곱의 평균]
$t \ge 0$에서 $P(Z > t) = e^{-t}$이고 값이 $0$ 이상인 확률변수 $Z$가 있다고 합시다. (4)에서 $p = 1$이면 $\mathbb{E}(Z)$는 $\int_0^b e^{-t}\,dt = 1 - e^{-b}$의 상한 $1$입니다. $p = 2$이면 $\int_0^b 2t e^{-t}\,dt = 2 - 2(b + 1)e^{-b}$의 상한 $2$이므로 $\mathbb{E}(Z^2) = 2$이고 분산은 $2 - 1 = 1$입니다. 밀도를 쓰지 않고 꼬리 확률만으로 구한 값입니다.
:::

:::counterexample[두 반복합이 서로 다른 배열]
$\mathbb{N} \times \mathbb{N}$에서 $f(n, n) = 1$, $f(n, n + 1) = -1$이고 그 밖에서 $0$이라 합시다. $k$를 고정하고 $l$에 걸쳐 더하면 $1 - 1 = 0$이므로 행마다 더한 반복합은 $0$입니다. $l$을 고정하고 $k$에 걸쳐 더하면 $l = 1$일 때 $1$, $l \ge 2$일 때 $1 - 1 = 0$이므로 열마다 더한 반복합은 $1$입니다. 절댓값의 반복합은 $2 + 2 + \cdots = \infty$라서 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[$f \ge 0$이고 안쪽 적분 $\int f(x, y)\,d\nu(y)$가 모든 $x$에서 $0$이면, 거의 모든 $y$에서 $\int f(x, y)\,d\mu(x) = 0$인가?]
그렇습니다. (1)에 의해 순서를 바꾼 반복적분도 $0$이고, $0$ 이상인 가측함수의 적분이 $0$이면 그 함수는 거의 어디서나 $0$입니다.
:::

:::check[값이 $0$ 이상인 정수인 확률변수에서 $p = 1$인 꼬리 공식은 어떤 모양이 되는가?]
$n \le t < n + 1$이면 $P(Z > t) = P(Z > n) = P(Z \ge n + 1)$입니다. 그래서 $\int_0^N P(Z > t)\,dt$는 $\sum_{n=1}^{N} P(Z \ge n)$이고, $\mathbb{E}(Z) = \sum_{n=1}^{\infty} P(Z \ge n)$이라는 [[tail-sum-formula-for-expectation|꼬리 합 공식]]이 됩니다.
:::
