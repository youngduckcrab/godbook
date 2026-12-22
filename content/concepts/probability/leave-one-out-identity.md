---
title: 하나를 뺀 합으로 쓴 항등식
title_en: The Leave-One-Out Identity
aliases: [하나를 뺀 합, leave-one-out sums, leave-one-out expansion in Stein's method]
kind: lemma
field: probability
msc: ["60F05", "60E15"]
level: undergrad
summary: "기댓값이 0 이고 둘째 적률의 합이 1 인 서로 독립인 확률변수의 합 W 에서 항 하나를 뺀 합 Wᵢ 를 생각한다. P(W ≤ x) − Φ(x) 를 Wᵢ 에 관한 기댓값만으로 적는 등식을 증명하고, 그 차를 셋째 적률의 합 β 의 상수배와 Wᵢ 가 x 근처의 짧은 구간에 들 확률로 누른다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, linearity-and-order-of-finite-sums, sum-over-a-finite-set, indicator-function, interval, absolutely-summable-function, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, independence-of-grouped-variables, expectation, expectation-from-distribution, linearity-of-expectation, expectation-of-product-of-independent, variance, variance-of-a-sum, sums-of-random-signs, swapping-one-summand, standard-normal-cumulative-function, cumulative-distribution-function, stein-solution-for-half-line, stein-solution-bounds, stein-solution-increments]
proof: full
sources:
  - ref: barbour-chen-stein-magic-method
    loc: "6 The concentration inequality approach, 식 (6.2)–(6.8) p.11; 2 Normal approximation, 식 (2.6) 앞의 계산 p.4"
    checked: original
    note: "출처의 6절은 같은 분포를 갖는 항의 합 Wₙ 에서 마지막 항을 뺀 Wₙ₋₁ 로 E{f′(Wₙ) − Wₙf(Wₙ)} 를 적는다. 식 (6.4)의 함수 K(t) = nEXₙ[I(0 < t < Xₙ) − I(Xₙ < t < 0)] 를 정하고, (6.8)에서 f′(Wₙ₋₁ + Xₙ) − f′(Wₙ₋₁ + t) 를 K(t) 로 적분한다. 이 항목의 (4)는 그 적분을 차분몫으로 적어 유한 합과 가산집합 위의 합만 쓴다. 분포가 서로 다른 항을 다루므로 항마다 따로 뺀 합 Wᵢ 가 나온다. 2절은 분포가 서로 다른 독립인 항에서 Xᵢ 와 W − Xᵢ 의 독립으로 E{Wf(W)} 를 펼치는 계산을 적는다. 식 (6.6)은 K(t) 의 적분이 1 이라고 하며, 확인 질문 '(4)의 무게 μᵢ(u)μᵢ(v)u² 을 모두 더하면 얼마인가?'가 (4)의 무게로 같은 것을 묻는다."
  - ref: ross-fundamentals-stein-method
    loc: "3.1 Sum of independent random variables, Lemma 3.3 과 식 (3.4) p.10–11"
    checked: original
    note: "식 (3.4)는 (3)의 (i)과 같은 등식을 Xᵢ/√n 꼴의 항에서 적고, Wᵢ 가 Xᵢ 와 독립이므로 E[Xᵢf(Wᵢ)] = 0 이라는 것으로 설명한다. 출처의 Lemma 3.3 은 여기에 (W − Wᵢ)f′(W) 를 더하고 뺀 꼴이다."
  - ref: vershynin-berry-esseen
    loc: "6.4 Expansion 과 6.5 Approximation, 식 (6.7)–(6.10) p.11; 11 Proof of Theorem 0.1, 식 (11.3) p.16"
    checked: original
    note: "출처는 마지막 항 Xₙ 을 뺀 Sₙ₋₁ 로 E Xₙf(Sₙ) 과 σₙ²E f′(Sₙ) 의 차를 두 어림 오차 A, B 로 나누고, σₙ ≤ ρₙ 과 E|Xₙ| ≤ ρₙ (ρₙ³ = E|Xₙ|³)을 쓴다. (2)의 σᵢ²𝔼(|ξᵢ|) ≤ 𝔼(|ξᵢ|³) 이 그 부등식이다. 출처는 지시함수를 꺾은선으로 바꾼 함수의 해에 이 계산을 하고, 이 항목은 지시함수의 해 f_x 에 바로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 기댓값 $\mathbb{E}$는 [[expectation|기댓값]], 확률변수의 합은 [[linearity-of-expectation|기댓값의 선형성]], $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]], $\{W \le x\}$ 꼴의 사건은 [[cumulative-distribution-function|누적분포함수]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이고, $f_x$와 $g_x$는 [[stein-solution-for-half-line|반직선의 스타인 해]], 구간 $I_x(u, v)$는 [[stein-solution-increments|스타인 해의 차]]의 것이다. $c = \sqrt{2\pi}/4$로 둔다.

**독립 합의 가정.** $n$이 자연수이고, $\xi_1, \dots, \xi_n$은 이산 확률공간 $(\Omega, m)$ 위의 서로 독립인 확률변수이며, 모든 $i$에서 $\mathbb{E}(|\xi_i|^3) < \infty$라 하자. [[swapping-one-summand|합의 한 항 바꾸기]]의 (4)에 의해 이때 $\xi_i$의 분산이 있다. 이에 더해 모든 $i$에서 $\mathbb{E}(\xi_i) = 0$이고
$$
\sum_{i=1}^{n} \mathbb{E}(\xi_i^2) = 1
$$
이라 하자. 이 모두를 **독립 합의 가정**이라 부르고, 이 가정 아래
$$
\begin{aligned}
\sigma_i &= \sqrt{\mathbb{E}(\xi_i^2)}, \\
\beta &= \sum_{i=1}^{n} \mathbb{E}(|\xi_i|^3), \\
W &= \xi_1 + \cdots + \xi_n, \\
W_i &= W - \xi_i
\end{aligned}
$$
로 쓴다. $W_i$를 $i$번째 항을 **뺀 합**이라 한다. $n = 1$이면 $W_1$은 값이 $0$인 상수 확률변수이다. 어떤 $\xi_i$는 $0$인 상수여도 되고, 항의 분포는 서로 달라도 되며, 값이 무한히 많아도 된다.

독립 합의 가정 아래 다음이 성립한다. $x$는 실수이고 $i$는 $1 \le i \le n$인 정수이다.

1. (뺀 합) $W_i$와 $\xi_i$는 독립이다. $\mathbb{E}(W) = 0$, $\mathbb{E}(W^2) = 1$이고
   $$
   \begin{aligned}
   \mathbb{E}(W_i) &= 0, \\
   \mathbb{E}(W_i^2) &= 1 - \sigma_i^2 \le 1
   \end{aligned}
   $$
   이다. 따라서 $\mathbb{E}(|W|) \le 1$이고 $\mathbb{E}(|W_i|) \le 1$이다.
2. (적률의 비교) $\mathbb{E}(|\xi_i|) \le \sigma_i$이고
   $$
   \sigma_i^2\,\mathbb{E}(|\xi_i|) \le \sigma_i^3 \le \mathbb{E}(|\xi_i|^3)
   $$
   이다. $0 < \beta < \infty$이고, $n = 1$이면 $\beta \ge 1$이다.
3. (한 항씩 떼어 내기) $f : \mathbb{R} \to \mathbb{R}$가 함수이고 실수 $M$이 있어 모든 $w$에서 $|f(w)| \le M$이라 하자. 아래에 나오는 확률변수의 기댓값이 모두 있고 다음이 성립한다.
   - (i)
     $$
     \begin{aligned}
     &\mathbb{E}(Wf(W)) \\
     &= \sum_{j=1}^{n} \mathbb{E}\bigl(\xi_j(f(W_j + \xi_j) \\
     &\qquad\quad - f(W_j))\bigr)
     \end{aligned}
     $$
   - (ii)
     $$
     \begin{aligned}
     &\mathbb{E}(W_i f(W_i)) \\
     &= \sum_{j \ne i} \mathbb{E}\bigl(\xi_j(f(W_i) \\
     &\qquad\quad - f(W_i - \xi_j))\bigr)
     \end{aligned}
     $$
     오른쪽은 $\{1, \dots, n\} - \{i\}$ 위의 [[sum-over-a-finite-set|유한집합 위의 합]]이고, $n = 1$이면 $0$이다.
4. (항등식) $R_i = \xi_i(\Omega)$, $R_i' = R_i - \{0\}$으로 두고 $u \in R_i$에서 $\mu_i(u) = P(\xi_i = u)$라 하자. $u \in R_i'$, $v \in R_i$에서
   $$
   \begin{aligned}
   &D_i(u, v) = \mathbb{E}\Bigl(g_x(W_i + v) \\
   &\qquad - \frac{f_x(W_i + u) - f_x(W_i)}{u}\Bigr)
   \end{aligned}
   $$
   로 두면 $|D_i(u, v)| \le 2$이고
   $$
   \begin{aligned}
   &P(W \le x) - \Phi(x) \\
   &= \sum_{i=1}^{n} \sum_{u \in R_i'} \sum_{v \in R_i} \\
   &\qquad \mu_i(u)\,\mu_i(v)\,u^2\,D_i(u, v)
   \end{aligned}
   $$
   이다. 안쪽의 두 합은 [[absolutely-summable-function|절대합가능한 함수와 그 합]]이고, $R_i'$이 공집합이면 그 $i$의 몫은 $0$이다.
5. (어림)
   $$
   \begin{aligned}
   &|P(W \le x) - \Phi(x)| \\
   &\le 2(1 + c)\,\beta \\
   &\quad + \sum_{i=1}^{n} \sum_{u \in R_i'} \sum_{v \in R_i} \mu_i(u)\,\mu_i(v) \\
   &\qquad\quad \cdot u^2\,P(W_i \in I_x(u, v))
   \end{aligned}
   $$
   이다.
6. (뺀 합의 집중을 알 때) $a_0$, $b_0$이 $0$ 이상인 실수이고, 모든 $i$와 $s \le t$인 모든 실수 $s$, $t$에서
   $$
   P(s \le W_i \le t) \le a_0(t - s) + b_0
   $$
   이면
   $$
   \begin{aligned}
   &|P(W \le x) - \Phi(x)| \\
   &\quad \le 2(1 + c + a_0)\,\beta + b_0
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces, mutual independence, expectation $\mathbb{E}$, sums of random variables, $|X|^3$ and events of the form $\{W \le x\}$ are those of the corresponding entries. $\Phi$ is the standard normal cumulative distribution function, $f_x$ and $g_x$ are those of the entry on the Stein solution of a half-line, and the interval $I_x(u, v)$ is that of the entry on increments of the Stein solution. Put $c = \sqrt{2\pi}/4$.

**Assumptions on the independent sum.** Let $n$ be a natural number and let $\xi_1, \dots, \xi_n$ be mutually independent random variables on a discrete probability space $(\Omega, m)$ with $\mathbb{E}(|\xi_i|^3) < \infty$ for every $i$; by (4) of the entry on swapping one summand, each $\xi_i$ then has a variance. Suppose moreover that $\mathbb{E}(\xi_i) = 0$ for every $i$ and
$$
\sum_{i=1}^{n} \mathbb{E}(\xi_i^2) = 1.
$$
All of this together is called the **assumptions on the independent sum**, and under them we write
$$
\begin{aligned}
\sigma_i &= \sqrt{\mathbb{E}(\xi_i^2)}, \\
\beta &= \sum_{i=1}^{n} \mathbb{E}(|\xi_i|^3), \\
W &= \xi_1 + \cdots + \xi_n, \\
W_i &= W - \xi_i.
\end{aligned}
$$
We call $W_i$ the sum with the $i$-th term **left out**. If $n = 1$, then $W_1$ is the constant random variable $0$. Some $\xi_i$ may be the constant $0$, the terms may have different distributions, and they may take infinitely many values.

Under these assumptions the following hold. Here $x$ is a real number and $i$ is an integer with $1 \le i \le n$.

1. (The sum with one term left out) $W_i$ and $\xi_i$ are independent. We have $\mathbb{E}(W) = 0$, $\mathbb{E}(W^2) = 1$ and
   $$
   \begin{aligned}
   \mathbb{E}(W_i) &= 0, \\
   \mathbb{E}(W_i^2) &= 1 - \sigma_i^2 \le 1.
   \end{aligned}
   $$
   Hence $\mathbb{E}(|W|) \le 1$ and $\mathbb{E}(|W_i|) \le 1$.
2. (Comparison of moments) $\mathbb{E}(|\xi_i|) \le \sigma_i$ and
   $$
   \sigma_i^2\,\mathbb{E}(|\xi_i|) \le \sigma_i^3 \le \mathbb{E}(|\xi_i|^3).
   $$
   We have $0 < \beta < \infty$, and $\beta \ge 1$ if $n = 1$.
3. (Taking off one term at a time) Let $f : \mathbb{R} \to \mathbb{R}$ be a function and $M$ a real number with $|f(w)| \le M$ for all $w$. All random variables below have expectations, and the following hold.
   - (i)
     $$
     \begin{aligned}
     &\mathbb{E}(Wf(W)) \\
     &= \sum_{j=1}^{n} \mathbb{E}\bigl(\xi_j(f(W_j + \xi_j) \\
     &\qquad\quad - f(W_j))\bigr)
     \end{aligned}
     $$
   - (ii)
     $$
     \begin{aligned}
     &\mathbb{E}(W_i f(W_i)) \\
     &= \sum_{j \ne i} \mathbb{E}\bigl(\xi_j(f(W_i) \\
     &\qquad\quad - f(W_i - \xi_j))\bigr)
     \end{aligned}
     $$
     The right side is a sum over the finite set $\{1, \dots, n\} - \{i\}$ and is $0$ if $n = 1$.
4. (The identity) Put $R_i = \xi_i(\Omega)$, $R_i' = R_i - \{0\}$ and $\mu_i(u) = P(\xi_i = u)$ for $u \in R_i$. For $u \in R_i'$ and $v \in R_i$ let
   $$
   \begin{aligned}
   &D_i(u, v) = \mathbb{E}\Bigl(g_x(W_i + v) \\
   &\qquad - \frac{f_x(W_i + u) - f_x(W_i)}{u}\Bigr).
   \end{aligned}
   $$
   Then $|D_i(u, v)| \le 2$ and
   $$
   \begin{aligned}
   &P(W \le x) - \Phi(x) \\
   &= \sum_{i=1}^{n} \sum_{u \in R_i'} \sum_{v \in R_i} \\
   &\qquad \mu_i(u)\,\mu_i(v)\,u^2\,D_i(u, v).
   \end{aligned}
   $$
   The two inner sums are sums of absolutely summable functions, and the contribution of an $i$ with $R_i'$ empty is $0$.
5. (The estimate)
   $$
   \begin{aligned}
   &|P(W \le x) - \Phi(x)| \\
   &\le 2(1 + c)\,\beta \\
   &\quad + \sum_{i=1}^{n} \sum_{u \in R_i'} \sum_{v \in R_i} \mu_i(u)\,\mu_i(v) \\
   &\qquad\quad \cdot u^2\,P(W_i \in I_x(u, v)).
   \end{aligned}
   $$
6. (When the concentration of the left-out sums is known) If $a_0$, $b_0$ are nonnegative reals such that for every $i$ and all reals $s \le t$
   $$
   P(s \le W_i \le t) \le a_0(t - s) + b_0,
   $$
   then
   $$
   \begin{aligned}
   &|P(W \le x) - \Phi(x)| \\
   &\quad \le 2(1 + c + a_0)\,\beta + b_0.
   \end{aligned}
   $$
:::

## 직관

스타인 해의 등식은 $P(W \le x) - \Phi(x)$를 $\mathbb{E}(g_x(W))$와 $\mathbb{E}(Wf_x(W))$의 차로 바꾸었습니다. 이제 이 차가 작다는 것을 보여야 합니다. $W$가 작은 항 여러 개의 합이라는 사실을 쓸 곳이 여기입니다.

$\mathbb{E}(Wf_x(W))$를 항마다 나누면 $\mathbb{E}(\xi_if_x(W))$가 나옵니다. $W$에서 $\xi_i$를 뺀 $W_i$는 $\xi_i$와 독립이고 $\xi_i$의 기댓값은 $0$이므로, $\mathbb{E}(\xi_if_x(W_i)) = 0$입니다. 이것을 빼면 $\xi_i$가 $f_x$의 값을 움직인 몫 $f_x(W_i + \xi_i) - f_x(W_i)$만 남습니다. $\xi_i = u$일 때 이 몫에 $\xi_i$를 곱한 것은 $u^2$과 차분몫의 곱입니다. 차분몫은 대략 도함수의 값이고, $u^2$의 기댓값을 모두 더하면 $1$이므로, 다 더하면 $g_x$의 평균과 비슷한 것이 됩니다.

(4)는 이 "비슷하다"를 등식으로 적은 것입니다. $\mathbb{E}(g_x(W))$에도 $\sum_i \sigma_i^2 = 1$을 곱해 $i$마다 나누고, $W = W_i + \xi_i$에서 $\xi_i$의 값을 $v$로 씁니다. 그러면 두 쪽이 같은 무게 $\mu_i(u)\mu_i(v)u^2$으로 묶입니다. $u$와 $v$는 서로 상관없이 움직이는 두 값인데, 같은 분포의 확률변수를 하나 더 만들 필요는 없습니다. 합의 첨자가 둘일 뿐입니다.

[[stein-solution-increments|스타인 해의 차]]는 $D_i(u, v)$ 안의 두 수가 얼마나 다른지를 말합니다. 움직인 거리에 비례하는 부분은 다 더해도 $\beta$의 상수배입니다. 나머지는 $W_i$가 $x$ 근처의 짧은 구간에 들 확률이고, 이것을 누르는 일은 [[concentration-inequality-for-sums|합의 집중 부등식]]이 맡습니다. (6)은 그 결과를 끼워 넣기 좋게 정리한 꼴입니다.

## 증명

:::idea
$\xi_i$와 $W_i$의 독립으로 $\mathbb{E}(\xi_if(W_i)) = 0$을 얻어 $\mathbb{E}(Wf(W))$를 차로 적는다. 결합분포로 기댓값을 계산해 $\xi_i$의 값마다 나누고, $\sum_i\sigma_i^2 = 1$과 $\sum_v\mu_i(v) = 1$을 곱해 두 기댓값을 같은 무게의 합으로 맞춘다.
:::

:::hint
$W_i$는 $i$번째 계수가 $0$인 일차결합입니다. $\xi_i$와 독립임을 묶음의 독립으로 보이세요.
:::

:::hint
$\xi_i = u$인 곳에서 $\xi_i(f_x(W_i + \xi_i) - f_x(W_i))$는 $u^2\cdot\frac{f_x(W_i + u) - f_x(W_i)}{u}$입니다. $u = 0$인 곳의 몫은 $0$입니다.
:::

:::hint
$\mathbb{E}(g_x(W)) = \sum_i \sigma_i^2\,\mathbb{E}(g_x(W))$이고 $\sigma_i^2 = \sum_u u^2\mu_i(u)$입니다. $i$마다 $u$를 고정하고 안쪽을 비교하세요.
:::

:::proof
$\xi_1, \dots, \xi_n$의 결합 함수를 $\vec{\xi}$로 쓴다. [[independence-of-grouped-variables|나누어 묶은 확률변수의 독립]]의 번호를 "묶음의 (3)"처럼 쓰고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 번호를 "분포의 (6)"처럼 쓴다.

**1의 증명.** $W_i$는 $j \ne i$이면 $\xi_j$의 계수가 $1$이고 $\xi_i$의 계수가 $0$인 일차결합이므로, 묶음의 (1)의 (iii)에 의해 $\{1, \dots, n\} - \{i\}$의 좌표로 정해지는 함수와 $\vec{\xi}$의 합성이다. $\xi_i$는 $\{i\}$의 좌표로 정해지는 함수와 $\vec{\xi}$의 합성이다. 묶음의 (3)에 의해 $W_i$와 $\xi_i$는 독립이다.

[[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)와 (2)에 의해 $\mathbb{E}(W) = 0$이고 $\mathbb{E}(W_i) = 0$이다. $\mathbb{E}(\xi_i) = 0$이므로 $\operatorname{Var}(\xi_i) = \sigma_i^2$이고, [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $W$의 분산이 있고 $\mathbb{E}(W^2) = \operatorname{Var}(W) = \sum_{i=1}^{n}\sigma_i^2 = 1$이다. 합의 분산의 (1)에 의해 $W_i = W - \xi_i$의 분산이 있고, $W = W_i + \xi_i$에서 두 확률변수가 독립이므로
$$
\begin{aligned}
1 &= \operatorname{Var}(W) \\
&= \operatorname{Var}(W_i) + \operatorname{Var}(\xi_i) \\
&= \mathbb{E}(W_i^2) + \sigma_i^2
\end{aligned}
$$
이다. [[variance|분산]]의 (2)의 마지막 부등식을 $|W_i|$에 쓰면 $\mathbb{E}(|W_i|)^2 \le \mathbb{E}(W_i^2) \le 1$이므로 $\mathbb{E}(|W_i|) \le 1$이다. $|W|$도 같다.

**2의 증명.** 같은 부등식을 $|\xi_i|$에 쓰면 $\mathbb{E}(|\xi_i|)^2 \le \sigma_i^2$이고 두 수가 $0$ 이상이므로 $\mathbb{E}(|\xi_i|) \le \sigma_i$이다. $\sigma_i^2 \ge 0$을 곱하면 첫째 부등식이고, 둘째 부등식은 합의 한 항 바꾸기의 (4)이다. $\beta$는 실수 $n$개의 합이므로 $\beta < \infty$이다. $\sum_{i=1}^{n}\sigma_i^2 = 1$이므로 $\sigma_k > 0$인 $k$가 있고, $\beta \ge \mathbb{E}(|\xi_k|^3) \ge \sigma_k^3 > 0$이다. $n = 1$이면 $\sigma_1 = 1$이므로 $\beta \ge 1$이다.

**3의 증명.** $f$의 값의 절댓값이 $M$ 이하이므로 $\xi_jf(W)$, $\xi_jf(W_j)$, $\xi_jf(W_i)$, $\xi_jf(W_i - \xi_j)$의 절댓값은 모두 $M|\xi_j|$ 이하이고, 기댓값의 선형성의 (4)에 의해 기댓값이 있다.

(i) $\xi_j$와 $W_j$가 독립이므로 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 $\xi_j$와 $f(W_j)$도 독립이다. [[expectation-of-product-of-independent|독립인 확률변수의 곱의 기댓값]]의 (2)에 의해
$$
\mathbb{E}(\xi_jf(W_j)) = \mathbb{E}(\xi_j)\,\mathbb{E}(f(W_j)) = 0
$$
이다. $W = W_j + \xi_j$이므로
$$
\begin{aligned}
&\mathbb{E}(Wf(W)) \\
&= \sum_{j=1}^{n}\mathbb{E}(\xi_jf(W)) \\
&= \sum_{j=1}^{n}\bigl(\mathbb{E}(\xi_jf(W)) - \mathbb{E}(\xi_jf(W_j))\bigr) \\
&= \sum_{j=1}^{n}\mathbb{E}\bigl(\xi_j(f(W_j + \xi_j) - f(W_j))\bigr)
\end{aligned}
$$
이다.

(ii) $n = 1$이면 $W_1 = 0$이므로 왼쪽이 $0$이고, 오른쪽은 빈 합이다. $n \ge 2$라 하고 $j \ne i$라 하자. $W_i - \xi_j$는 $\xi_i$와 $\xi_j$의 계수가 $0$이고 나머지 계수가 $1$인 일차결합이므로($n = 2$이면 모든 계수가 $0$이고 $W_i - \xi_j$는 상수 $0$이다) $\{1, \dots, n\} - \{i, j\}$의 좌표로 정해진다. 묶음의 (3)에 의해 $W_i - \xi_j$와 $\xi_j$는 독립이고, (i)에서처럼 $\mathbb{E}(\xi_jf(W_i - \xi_j)) = 0$이다. 모든 결과에서 $W_i = \sum_{j \ne i}\xi_j$이므로
$$
\begin{aligned}
&\mathbb{E}(W_if(W_i)) \\
&= \sum_{j \ne i}\mathbb{E}(\xi_jf(W_i)) \\
&= \sum_{j \ne i}\mathbb{E}\bigl(\xi_j(f(W_i) - f(W_i - \xi_j))\bigr)
\end{aligned}
$$
이다.

**4의 증명.** $x$를 고정하고 $f = f_x$, $g = g_x$로 쓴다. [[stein-solution-bounds|스타인 해의 어림]]에 의해 $0 < f \le c$이고 $|g| \le 1$이다. $u \in R_i'$, $v \in R_i$에서
$$
\begin{aligned}
A_i(u) &= \mathbb{E}\Bigl(\frac{f(W_i + u) - f(W_i)}{u}\Bigr), \\
B_i(v) &= \mathbb{E}(g(W_i + v))
\end{aligned}
$$
로 두자. 스타인 해의 차의 (1)에 의해 차분몫의 절댓값은 $1$ 이하이므로, 기댓값의 선형성의 (4)에 의해 두 기댓값이 있고 $|A_i(u)| \le 1$, $|B_i(v)| \le 1$이다. $D_i(u, v) = B_i(v) - A_i(u)$이므로 $|D_i(u, v)| \le 2$이다.

*첫째 기댓값.* $i$를 고정하고
$$
\psi(u, w) = u\,(f(w + u) - f(w))
$$
로 둔다. $\psi(\xi_i, W_i)$는 (3)에 의해 기댓값이 있다. $\xi_i$와 $W_i$가 독립이므로 $u \in R_i$, $w \in W_i(\Omega)$에서 $P(\xi_i = u, W_i = w) = \mu_i(u)\,P(W_i = w)$이다. 분포의 (6)의 (ii)에 의해
$$
\begin{aligned}
&\mathbb{E}(\psi(\xi_i, W_i)) = \sum_{u \in R_i}\sum_{w \in W_i(\Omega)} \\
&\qquad \psi(u, w)\,\mu_i(u)\,P(W_i = w)
\end{aligned}
$$
이다. $u = 0$이면 모든 $w$에서 $\psi(0, w) = 0$이므로 그 안쪽 합은 $0$이다. $u \ne 0$이면
$$
\psi(u, w) = u^2\cdot\frac{f(w + u) - f(w)}{u}
$$
이므로, 분포의 (2)를 $W_i$에 쓰면 안쪽 합은 $\mu_i(u)\,u^2\,A_i(u)$이다. 절대합가능한 함수의 합의 (5)에 의해 값이 $0$인 $u = 0$을 빼도 합이 같으므로
$$
\begin{aligned}
&\mathbb{E}\bigl(\xi_i(f(W_i + \xi_i) - f(W_i))\bigr) \\
&\quad = \sum_{u \in R_i'}\mu_i(u)\,u^2\,A_i(u)
\end{aligned}
$$
이다. $\xi_i$가 상수 $0$이면 $R_i' = \emptyset$이고 양쪽이 $0$이다. (3)의 (i)에 의해
$$
\begin{aligned}
&\mathbb{E}(Wf(W)) \\
&= \sum_{i=1}^{n}\sum_{u \in R_i'}\mu_i(u)\,u^2\,A_i(u)
\end{aligned}
$$
이다.

*둘째 기댓값.* $W = W_i + \xi_i$이고 $\xi_i$와 $W_i$가 독립이므로, 분포의 (6)의 (ii)를 $(v, w)$에서의 값이 $g(w + v)$인 함수에 쓰고 안쪽 합에 분포의 (2)를 쓰면 모든 $i$에서
$$
\begin{aligned}
&\mathbb{E}(g(W)) \\
&= \sum_{v \in R_i}\sum_{w \in W_i(\Omega)} \\
&\qquad g(w + v)\,\mu_i(v)\,P(W_i = w) \\
&= \sum_{v \in R_i}\mu_i(v)\,B_i(v)
\end{aligned}
$$
이다. 왼쪽은 $i$에 따라 달라지지 않는다. 또 분포의 (2)와 절대합가능한 함수의 합의 (5)에 의해 $\sigma_i^2 = \sum_{u \in R_i'}\mu_i(u)\,u^2$이다. $\sum_{i=1}^{n}\sigma_i^2 = 1$이므로
$$
\begin{aligned}
&\mathbb{E}(g(W)) \\
&= \sum_{i=1}^{n}\sigma_i^2\,\mathbb{E}(g(W)) \\
&= \sum_{i=1}^{n}\sum_{u \in R_i'}\mu_i(u)\,u^2\,\mathbb{E}(g(W))
\end{aligned}
$$
이다.

*빼기.* $i$와 $u \in R_i'$을 고정하자. $\sum_{v \in R_i}\mu_i(v) = 1$이므로 절대합가능한 함수의 합의 (3)에 의해
$$
\begin{aligned}
&\mathbb{E}(g(W)) - A_i(u) \\
&= \sum_{v \in R_i}\mu_i(v)\,(B_i(v) - A_i(u)) \\
&= \sum_{v \in R_i}\mu_i(v)\,D_i(u, v)
\end{aligned}
$$
이다. $v$에서의 값 $\mu_i(v)D_i(u, v)$의 절댓값은 $2\mu_i(v)$ 이하이므로 이 함수는 절대합가능하고, 그 합의 절댓값은 $2$ 이하이다. 여기에 $\mu_i(u)u^2$을 곱한 것의 절댓값은 $2\mu_i(u)u^2$ 이하이고 $\sum_{u \in R_i'}\mu_i(u)u^2 = \sigma_i^2 < \infty$이므로 $u$에 관해서도 절대합가능하다. 스타인 해의 등식(반직선의 스타인 해의 (2))과 앞의 두 결과에서, 절대합가능한 함수의 합의 (3)에 의해
$$
\begin{aligned}
&P(W \le x) - \Phi(x) \\
&= \mathbb{E}(g(W)) - \mathbb{E}(Wf(W)) \\
&= \sum_{i=1}^{n}\sum_{u \in R_i'}\mu_i(u)\,u^2 \\
&\qquad \cdot\bigl(\mathbb{E}(g(W)) - A_i(u)\bigr) \\
&= \sum_{i=1}^{n}\sum_{u \in R_i'}\sum_{v \in R_i} \\
&\qquad \mu_i(u)\,\mu_i(v)\,u^2\,D_i(u, v)
\end{aligned}
$$
이다.

**5의 증명.** $u \in R_i'$, $v \in R_i$라 하자. 결과 $\omega$마다 스타인 해의 차의 (3)을 $w = W_i(\omega)$에 쓰고 기댓값을 취하면, 기댓값의 선형성의 (3)과 (1)의 $\mathbb{E}(|W_i|) \le 1$에 의해
$$
\begin{aligned}
|D_i(u, v)| &\le (\mathbb{E}(|W_i|) + c)(|u| + |v|) \\
&\quad + P(W_i \in I_x(u, v)) \\
&\le (1 + c)(|u| + |v|) \\
&\quad + P(W_i \in I_x(u, v))
\end{aligned}
$$
이다. (4)의 등식에 절댓값을 취하고 절대합가능한 함수의 합의 (4)를 쓴다. 무게를 곱해 더한 $|u| + |v|$의 몫은, $\sum_{v}\mu_i(v) = 1$과 분포의 (2)에 의해
$$
\begin{aligned}
&\sum_{u \in R_i'}\sum_{v \in R_i}\mu_i(u)\mu_i(v)u^2(|u| + |v|) \\
&= \sum_{u \in R_i'}\mu_i(u)\,u^2\,(|u| + \mathbb{E}(|\xi_i|)) \\
&= \mathbb{E}(|\xi_i|^3) + \sigma_i^2\,\mathbb{E}(|\xi_i|) \\
&\le 2\,\mathbb{E}(|\xi_i|^3)
\end{aligned}
$$
이다. 마지막은 (2)이다. $i$에 대하여 더하면 $2\beta$이므로 이 부분은 $2(1 + c)\beta$ 이하이고, 남는 것이 (5)의 둘째 항이다. 확률은 $1$ 이하이므로 둘째 항의 합도 정해지고 $\sum_i\sigma_i^2 = 1$ 이하이다.

**6의 증명.** $u \in R_i'$, $v \in R_i$라 하자. 스타인 해의 차의 (4)에 의해 $I_x(u, v)$는 길이가 $|u| + |v|$ 이하인 닫힌구간이므로, 가정에 의해
$$
\begin{aligned}
&P(W_i \in I_x(u, v)) \\
&\quad \le a_0(|u| + |v|) + b_0
\end{aligned}
$$
이다. (5)의 둘째 항에 넣자. $a_0$의 몫은 (5)의 증명의 계산에 의해 $2a_0\beta$ 이하이다. $b_0$의 몫은
$$
\begin{aligned}
&\sum_{i=1}^{n}\sum_{u \in R_i'}\sum_{v \in R_i}\mu_i(u)\mu_i(v)u^2\,b_0 \\
&\quad = b_0\sum_{i=1}^{n}\sigma_i^2 = b_0
\end{aligned}
$$
이다. 더하면 $2(1 + c)\beta + 2a_0\beta + b_0$이다.
:::

## 예시와 반례

:::example[항이 하나뿐인 공정한 부호]
$n = 1$이고 $\xi_1$이 공정한 부호이면 $W_1 = 0$, $R_1 = R_1' = \{1, -1\}$이고 $D_1(u, v) = g_x(v) - (f_x(u) - f_x(0))/u$입니다. 무게는 네 쌍에서 모두 $1/4$입니다. (4)의 오른쪽을 정리하면 $\frac{1}{2}(g_x(1) + g_x(-1)) - \frac{1}{2}(f_x(1) - f_x(-1))$이고, 이것은 $\mathbb{E}(g_x(W)) - \mathbb{E}(Wf_x(W))$를 $W = \pm 1$에서 바로 계산한 것과 같습니다. $f_x(0)$은 $u = 1$과 $u = -1$의 몫에서 지워졌습니다.
:::

:::example[공정한 부호 100개에서 본 (5)의 두 부분]
$\zeta_1, \dots, \zeta_{100}$이 서로 독립인 공정한 부호이고 $\xi_i = \zeta_i/10$이면 $\beta = 100\cdot\frac{1}{1000} = \frac{1}{10}$입니다. $x = 0$에서 (5)의 첫 항은 약 $0.325$이고, 둘째 항은 $W_i$가 길이 $0.1$이나 $0.2$인 구간에 들 확률의 평균으로 약 $0.119$입니다. 더하면 약 $0.445$인데, 실제 차 $P(W \le 0) - \Phi(0)$은 약 $0.0398$입니다. 어림은 열 배쯤 큽니다. $D_i(u, v)$들이 서로 지워지는 것을 절댓값이 모두 버렸기 때문입니다.
:::

:::counterexample[같은 부호를 두 번 더한 합]
$\zeta$가 공정한 부호이고 $\xi_1 = \xi_2 = \zeta/\sqrt{2}$라 합시다. 기댓값은 $0$이고 둘째 적률의 합은 $1$이지만 둘은 독립이 아닙니다. $f(w)$를 $w > 0$이면 $1$, $w \le 0$이면 $-1$로 정하면 $W = \sqrt{2}\,\zeta$이므로 $\mathbb{E}(Wf(W)) = \sqrt{2}$입니다. 그런데 $f(W) = f(W_1) = f(W_2)$이므로 (3)의 (i)의 오른쪽은 $0$입니다. $\xi_i$와 $W_i$의 독립이 없으면 $\mathbb{E}(\xi_if(W_i))$를 버릴 수 없습니다.
:::

:::counterexample[기댓값이 0 이 아닌 상수 1]
$n = 1$이고 $\xi_1$이 상수 $1$이면 둘째 적률의 합은 $1$이지만 기댓값이 $1$입니다. $W = 1$, $W_1 = 0$이므로 (3)의 (i)의 왼쪽은 $f(1)$이고 오른쪽은 $f(1) - f(0)$입니다. $f(0) \ne 0$인 유계 함수에서는 둘이 다릅니다.
:::

## 확인 질문

:::check[어떤 ξᵢ 가 상수 0 이면 (4)의 합에서 그 i 의 몫은 얼마인가?]
$R_i = \{0\}$이고 $R_i' = \emptyset$이므로 $0$입니다. 이런 항을 몇 개 더 붙여도 $W$와 $\beta$와 (5)의 오른쪽은 달라지지 않습니다.
:::

:::check[(4)의 무게 μᵢ(u)μᵢ(v)u² 을 모두 더하면 얼마인가?]
$v$에 대하여 먼저 더하면 $\mu_i(u)u^2$이고, $u$에 대하여 더하면 $\sigma_i^2$, $i$에 대하여 더하면 $1$입니다. 그래서 (4)는 $P(W \le x) - \Phi(x)$가 $D_i(u, v)$들의 가중평균이라고 말합니다. $|D_i(u, v)| \le 2$만 쓰면 차가 $2$ 이하라는 쓸모없는 결론이 나오고, 작다는 것은 $D_i(u, v)$ 하나하나를 어림해야 나옵니다.
:::
