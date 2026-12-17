---
title: 이항확률의 스털링 꼴
title_en: Stirling Form of a Binomial Probability
aliases: [이항확률의 스털링 어림, 이항확률의 로그 꼴, Stirling's formula for binomial probabilities, binomial probability via Stirling]
kind: lemma
field: probability
msc: ["60E05", "41A60"]
level: undergrad
summary: 0 < p < 1 이고 1 ≤ k ≤ n − 1 이면 k = np(1 + u), n − k = nq(1 + v) 로 둔 u, v 로 ln(√(npq) b_{n,p}(k)) 를 −ln√(2π) − G − ½ln((1 + u)(1 + v)) 에 스털링 공식의 나머지 θ_n − θ_k − θ_(n−k) 를 더한 것으로 정확히 쓰고, 그 나머지가 −1/(12k) − 1/(12(n − k)) 와 1/(12n) 사이에 있다는 것과 u, v 사이의 등식 셋을 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, factorial, binomial-coefficient, binomial-distribution, natural-logarithm, laws-of-logarithm, stirling-sequence, stirling-formula, logarithm-of-factorial-asymptotics, mode-of-binomial-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.1절 Central Limit Theorem for Bernoulli Trials, Theorem 9.1 과 그 증명 (p.328–329, prob.txt 줄 16596–16626); 9.1절 Example 9.1 과 그 뒤 문단 (p.329, prob.txt 줄 16653–16674); 9.1절 끝의 Historical Remarks (p.337); 3.1절 Permutations, Theorem 3.3 (p.81); 3.2절 Combinations, Table 3.8 (p.99)과 연습문제 14 (p.115)"
    checked: original
    note: "출처 Theorem 9.1 의 증명(p.328–329)은 스털링 공식(출처 Theorem 3.3)으로 증명할 수 있다고 하고, x = 0 이고 np 가 정수인 경우만 보인다. 곧 √(npq) b(n, p, np) = √(npq) p^{np} q^{nq} n!/((np)!(nq)!) 의 세 계승에 기호 ∼ 로 스털링 공식을 넣어 1/√(2π) 로 정리된다고 적는다. 이 항목의 (2)는 그 계산을 1 ≤ k ≤ n − 1 인 모든 정수 k 에서 ∼ 대신 등식으로 한 것이고, 스털링 공식의 나머지 θ_n − θ_k − θ_(n−k) 를 그대로 남겨 (3)에서 어림한다. 예시 '$k = np$인 경우'가 출처의 경우(u = v = 0)이고, 그 예시의 n = 100, p = 1/2 의 b_{100,1/2}(50) 은 출처 Table 3.8(p.99)의 k = 50 칸 .0796 과 p.329 의 프로그램 CLTBernoulliLocal 문단이 어림 .0798, 실제 .0796 으로 적는 확률이다. 3.2절 연습문제 14(p.115)는 스털링 공식으로 b(2n, .5, n) ∼ 1/√(πn) 을 보이라고 하는데, 이것도 k = np, p = 1/2 의 경우이다. 예시 '$n = 100$, $p = 1/2$, $k = 55$에서 세 덩어리'는 출처 Example 9.1(p.329)과 같은 n, p, k 이다. 출처 9.1절 끝의 Historical Remarks(p.337)는 드무아브르의 증명이 지금 스털링 공식이라 부르는 계승의 어림을 썼고, 드무아브르 자신은 그 공식을 스털링보다 먼저 얻었으나 상수 √(2π) 의 정확한 값은 정하지 않았다고 말했다고 적는다."
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1절 Introduction (p.4, cerf.txt 줄 151–154)"
    checked: original
    note: "출처 p.4 는 드무아브르–라플라스 정리의 현대적 설명이 대개 스털링 공식에 기댄다고(Breiman, Feller) 적고, 자신은 스털링 공식 대신 월리스 적분의 공식으로 증명한다고 밝힌다. 이 항목은 스털링 공식을 쓰는 쪽의 출발점이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 최빈값 판정과 로그 어림의 상수를 수치로 확인"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 자연로그 $\ln$은 [[natural-logarithm]]의 것이며, 제곱근은 [[square-root-exists]]의 것이다. 자연수 $j$마다 $\theta_j$는 [[stirling-formula|스털링 공식]]의 것, 곧 $j! = \sqrt{2\pi j}\,(j/e)^j \exp(\theta_j)$인 수이다.

$p$를 $0 < p < 1$인 실수, $q = 1 - p$라 하고, $n$을 자연수, $k$를 $1 \le k \le n - 1$인 정수라 하자(그래서 $n \ge 2$이다). 다음과 같이 둔다.
$$
\begin{gathered}
s = \sqrt{npq}, \qquad x = \frac{k - np}{s}, \\
u = \frac{k - np}{np}, \qquad v = \frac{np - k}{nq}.
\end{gathered}
$$
여기서 $s$는 이 항목에서 $\sqrt{npq}$의 이름이고, [[stirling-sequence|스털링 수열]] $(s_n)$과는 다르다.

1. ($u$와 $v$) $0 < s$이고, $np\,(1 + u) = k$, $nq\,(1 + v) = n - k$이며 $0 < 1 + u$, $0 < 1 + v$이다. 또
   $$
   u = \frac{q\,x}{s}, \qquad v = -\frac{p\,x}{s}
   $$
   이고 다음이 성립한다.
   - (i) $np\,u + nq\,v = 0$이다.
   - (ii) $np\,u^2 + nq\,v^2 = x^2$이다.
   - (iii) $np\,|u|^3 + nq\,|v|^3 = |x|^3 (p^2 + q^2)/s$이다.
2. (로그 꼴)
   $$
   \begin{aligned}
   G = np\,&(1 + u)\ln(1 + u) \\
   &+ nq\,(1 + v)\ln(1 + v)
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   &\ln\bigl(s\,b_{n,p}(k)\bigr) \\
   &\quad = -\ln\sqrt{2\pi} - G \\
   &\qquad - \frac{1}{2}\ln\bigl((1 + u)(1 + v)\bigr) \\
   &\qquad + (\theta_n - \theta_k - \theta_{n-k})
   \end{aligned}
   $$
   이다.
3. (나머지의 어림)
   $$
   \begin{aligned}
   -\frac{1}{12k} &- \frac{1}{12(n - k)} \\
   &< \theta_n - \theta_k - \theta_{n-k} \\
   &< \frac{1}{12n}
   \end{aligned}
   $$
   이다.
:::

:::english
The binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions, the natural logarithm $\ln$ is as in its entry, and square roots are as in the entry on the existence of square roots. For each natural number $j$, $\theta_j$ is as in the entry on Stirling's formula, that is, the number with $j! = \sqrt{2\pi j}\,(j/e)^j \exp(\theta_j)$.

Let $p$ be a real number with $0 < p < 1$, put $q = 1 - p$, let $n$ be a natural number and $k$ an integer with $1 \le k \le n - 1$ (so $n \ge 2$). Put
$$
\begin{gathered}
s = \sqrt{npq}, \qquad x = \frac{k - np}{s}, \\
u = \frac{k - np}{np}, \qquad v = \frac{np - k}{nq}.
\end{gathered}
$$
Here $s$ is the name of $\sqrt{npq}$ in this entry and differs from the Stirling sequence $(s_n)$.

1. ($u$ and $v$) $0 < s$, $np\,(1 + u) = k$, $nq\,(1 + v) = n - k$, $0 < 1 + u$ and $0 < 1 + v$. Moreover
   $$
   u = \frac{q\,x}{s}, \qquad v = -\frac{p\,x}{s},
   $$
   and the following hold.
   - (i) $np\,u + nq\,v = 0$.
   - (ii) $np\,u^2 + nq\,v^2 = x^2$.
   - (iii) $np\,|u|^3 + nq\,|v|^3 = |x|^3 (p^2 + q^2)/s$.
2. (Logarithmic form) Put
   $$
   \begin{aligned}
   G = np\,&(1 + u)\ln(1 + u) \\
   &+ nq\,(1 + v)\ln(1 + v).
   \end{aligned}
   $$
   Then
   $$
   \begin{aligned}
   &\ln\bigl(s\,b_{n,p}(k)\bigr) \\
   &\quad = -\ln\sqrt{2\pi} - G \\
   &\qquad - \frac{1}{2}\ln\bigl((1 + u)(1 + v)\bigr) \\
   &\qquad + (\theta_n - \theta_k - \theta_{n-k}).
   \end{aligned}
   $$
3. (Bound on the remainder)
   $$
   \begin{aligned}
   -\frac{1}{12k} &- \frac{1}{12(n - k)} \\
   &< \theta_n - \theta_k - \theta_{n-k} \\
   &< \frac{1}{12n}.
   \end{aligned}
   $$
:::

## 직관

이항확률 $b_{n,p}(k) = C(n, k)\,p^k q^{n-k}$에는 계승이 셋 들어 있습니다. 스털링 공식으로 $n!$, $k!$, $(n - k)!$를 모두 $\sqrt{2\pi j}\,(j/e)^j\exp(\theta_j)$ 꼴로 바꾸고 로그를 취하면, 많은 항이 지워지고 세 덩어리가 남습니다. 지수 부분에서 나온 $G$, 제곱근 부분에서 나온 $\frac12\ln\bigl((1 + u)(1 + v)\bigr)$, 그리고 스털링 공식의 나머지들 $\theta_n - \theta_k - \theta_{n-k}$입니다. 이 항목은 이 정리를 어림 없이 등식으로 해 둡니다. 어림은 다음 단계에서 각 덩어리를 따로 합니다.

$u$와 $v$는 $k$와 $n - k$가 각각의 기댓값 $np$와 $nq$에서 몇 배만큼 벗어났는지를 재는 수입니다. $k$가 $np$보다 크면 $u > 0$이고 $v < 0$이며, (1)의 (i)은 두 벗어남이 $np$, $nq$를 무게로 정확히 상쇄된다는 것입니다. (1)의 (ii)는 같은 무게로 제곱을 더하면 표준화한 거리 $x$의 제곱이 된다는 것입니다. $G$를 [[logarithm-quadratic-bounds|로그의 이차 어림]]으로 펼치면 일차 항은 (i)로 지워지고 이차 항은 (ii)로 $x^2/2$가 되므로, $G$가 $x^2/2$에 가깝다는 것이 보입니다. 이것이 표준정규 밀도함수의 $\exp(-x^2/2)$가 나오는 자리입니다.

## 증명

:::idea
계승의 로그를 [[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]의 (1)로 바꾸고, $\ln k = \ln(np) + \ln(1 + u)$, $\ln(n - k) = \ln(nq) + \ln(1 + v)$로 쪼개서 $\ln n$, $\ln p$, $\ln q$의 계수가 모두 $0$이 됨을 센다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 로그의 계산은 [[laws-of-logarithm|로그의 법칙]]의 (1)–(4)로 한다. $1 \le k$이고 $1 \le n - k$이므로 $k$, $n - k$, $n$은 자연수이고, $0 < p$, $0 < q$이다.

**(1)의 증명.** $0 < npq$이므로 [[square-root-exists]]의 (2)에 의해 $0 = \sqrt{0} < \sqrt{npq} = s$이고, 그 (1)에 의해 $s^2 = npq$이다. $1 + u = (np + k - np)/(np) = k/(np)$이고 $1 + v = (nq + np - k)/(nq) = (n - k)/(nq)$이므로 $np(1 + u) = k$, $nq(1 + v) = n - k$이고, 분자와 분모가 양수이므로 $0 < 1 + u$, $0 < 1 + v$이다. $k - np = xs$이고 $s/(np) = sq/(npq) = q/s$, $s/(nq) = p/s$이므로 $u = xs/(np) = qx/s$, $v = -xs/(nq) = -px/s$이다.

(i) $np\,u + nq\,v = (k - np) + (np - k) = 0$이다.

(ii) $np\,u^2 = np\,q^2x^2/s^2 = q\,x^2$이고 같은 계산으로 $nq\,v^2 = p\,x^2$이므로, 합은 $(p + q)x^2 = x^2$이다.

(iii) $0 < q$, $0 < s$이므로 [[absolute-value]]의 (1), (4), (9)에 의해 $|u| = q|x|/s$이고, [[power-of-a-real-number]]의 (2)의 (iii)과 (4)에 의해 $|u|^3 = q^3|x|^3/s^3$이므로 $np\,|u|^3 = npq\cdot q^2|x|^3/s^3 = q^2|x|^3/s$이고, 같은 계산으로 $nq\,|v|^3 = p^2|x|^3/s$이다. 둘을 더하면 (iii)이다.

**(2)의 증명.** [[mode-of-binomial-distribution|이항분포의 최빈값]]의 (2)에 의해 $0 < b_{n,p}(k)$이다. $n \ge 2$이고 $1 \le k \le n - 1$이므로 [[binomial-coefficient|이항계수]]의 (6)에 의해 $k!\,(n - k)!\,C(n, k) = n!$이고, [[factorial|계승]]의 값은 양수이다. 따라서
$$
\begin{aligned}
&\ln b_{n,p}(k) \\
&\quad = \ln n! - \ln k! - \ln (n - k)! \\
&\qquad + k\ln p + (n - k)\ln q
\end{aligned}
$$
이고, $\ln s = \frac12\ln(npq) = \frac12(\ln n + \ln p + \ln q)$이다. $\Theta = \theta_n - \theta_k - \theta_{n-k}$로 두고 [[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]의 (1)을 $n$, $k$, $n - k$에 쓰면, $-n + k + (n - k) = 0$이므로
$$
\begin{aligned}
&\ln n! - \ln k! - \ln (n - k)! \\
&\quad = \Bigl(n + \frac12\Bigr)\ln n - \Bigl(k + \frac12\Bigr)\ln k \\
&\qquad - \Bigl(n - k + \frac12\Bigr)\ln(n - k) \\
&\qquad - \ln\sqrt{2\pi} + \Theta
\end{aligned}
$$
이다. (1)에 의해 $k = np(1 + u)$, $n - k = nq(1 + v)$이므로
$$
\begin{aligned}
\ln k &= \ln n + \ln p + \ln(1 + u), \\
\ln(n - k) &= \ln n + \ln q + \ln(1 + v)
\end{aligned}
$$
이다. 이것들을 $\ln(s\,b_{n,p}(k)) = \ln s + \ln b_{n,p}(k)$에 넣고 계수를 모으면 $\ln n$의 계수는 $\frac12 + (n + \frac12) - (k + \frac12) - (n - k + \frac12) = 0$, $\ln p$의 계수는 $\frac12 + k - (k + \frac12) = 0$, $\ln q$의 계수는 $\frac12 + (n - k) - (n - k + \frac12) = 0$이다. 따라서
$$
\begin{aligned}
&\ln\bigl(s\,b_{n,p}(k)\bigr) \\
&\quad = -\Bigl(k + \frac12\Bigr)\ln(1 + u) \\
&\qquad - \Bigl(n - k + \frac12\Bigr)\ln(1 + v) \\
&\qquad - \ln\sqrt{2\pi} + \Theta
\end{aligned}
$$
이다. $k\ln(1 + u) + (n - k)\ln(1 + v) = G$이고 $\ln(1 + u) + \ln(1 + v) = \ln\bigl((1 + u)(1 + v)\bigr)$이므로 (2)이다.

**(3)의 증명.** [[stirling-formula|스털링 공식]]의 (1)에 의해 자연수 $j$마다 $0 < \theta_j < 1/(12j)$이다. 이것을 $n$, $k$, $n - k$에 쓰면 $\Theta < 1/(12n) - 0 - 0$이고 $\Theta > 0 - 1/(12k) - 1/(12(n - k))$이다.
:::

## 예시와 반례

:::example[$k = np$인 경우]
$np$가 정수이고 $k = np$이면 $1 \le k \le n - 1$이 저절로 성립합니다($0 < np < n$). 이때 $x = 0$, $u = v = 0$이므로 $G = 0$이고 $\ln\bigl((1 + u)(1 + v)\bigr) = 0$이어서, (2)는
$$
\ln\bigl(s\,b_{n,p}(np)\bigr) = -\ln\sqrt{2\pi} + \Theta
$$
가 됩니다($\Theta = \theta_n - \theta_{np} - \theta_{nq}$). $n = 100$, $p = 1/2$이면 $\Theta = \theta_{100} - 2\theta_{50} = -0.0024999\ldots$이고, (3)의 두 끝은 $-1/300 = -0.00333\ldots$과 $1/1200 = 0.000833\ldots$입니다. 실제로 $5\,b_{100,1/2}(50) = 0.397946\ldots$은 $1/\sqrt{2\pi} = 0.398942\ldots$에 $\exp(\Theta) = 0.997503\ldots$을 곱한 것입니다.
:::

:::example[$n = 100$, $p = 1/2$, $k = 55$에서 세 덩어리]
$s = 5$, $x = 1$, $u = 1/10$, $v = -1/10$입니다. (1)의 (i)은 $50 \cdot 0.1 - 50 \cdot 0.1 = 0$, (ii)는 $50 \cdot 0.01 + 50 \cdot 0.01 = 1 = x^2$입니다. (2)의 세 덩어리는($\Theta = \theta_{100} - \theta_{55} - \theta_{45}$)
$$
\begin{aligned}
G &= 0.500836\ldots, \\
\tfrac12\ln\bigl((1.1)(0.9)\bigr) &= -0.005025\ldots, \\
\Theta &= -0.002533\ldots
\end{aligned}
$$
이고, $-\ln\sqrt{2\pi} = -0.918938\ldots$와 합하면 $-1.417283\ldots$입니다. 이것은 $\ln\bigl(5\,b_{100,1/2}(55)\bigr)$을 직접 계산한 값과 같습니다. $G$가 $x^2/2 = 1/2$에 가깝다는 것도 보입니다.
:::

:::counterexample[$k = 0$에서 (2)의 식]
$k = 0$은 가정 $1 \le k$를 어깁니다. 이때 $u = -1$이어서 $\ln(1 + u) = \ln 0$이 정해지지 않고, $\theta_0$도 [[stirling-formula|스털링 공식]]에서 자연수에만 정해져 있으므로 (2)의 오른쪽이 뜻을 잃습니다. 확률 자체는 $b_{n,p}(0) = q^n$으로 양수이고 $\ln\bigl(s\,b_{n,p}(0)\bigr) = \ln s + n\ln q$로 바로 계산됩니다. $k = n$도 $v = -1$이 되어 같은 까닭으로 빠집니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 이항확률이 표준정규 밀도함수로 어림된다는 정리를 스털링 공식으로 증명할 수 있다고 하고, $np$가 정수이고 $k = np$인 경우의 계산만 보입니다. Cerf 는 Breiman 과 Feller 의 현대적 설명이 대개 스털링 공식에 기댄다고 적고, 자신은 월리스 적분의 공식만으로 대칭인 경우를 증명합니다.

## 확인 질문

:::check[$n = 3$, $p = 1/3$, $k = 2$에서 $u$, $v$, $x$는 얼마이고 (1)의 (ii)가 맞는가?]
$np = 1$, $nq = 2$, $s = \sqrt{2/3}$입니다. $u = (2 - 1)/1 = 1$, $v = (1 - 2)/2 = -1/2$이고 $x = 1/\sqrt{2/3} = \sqrt{3/2}$입니다. $np\,u^2 + nq\,v^2 = 1 + 2 \cdot 1/4 = 3/2 = x^2$이므로 (ii)가 맞습니다. $u = qx/s = (2/3)(3/2) = 1$로도 확인됩니다.
:::

:::check[$p$와 $q$를 바꾸고 $k$를 $n - k$로 바꾸면 $u$, $v$, $G$는 어떻게 되는가?]
새 $u$는 $(n - k - nq)/(nq) = (np - k)/(nq)$로 옛 $v$이고, 새 $v$는 $(nq - (n - k))/(np) = (k - np)/(np)$로 옛 $u$입니다. $G$의 두 항이 서로 자리를 바꿀 뿐이므로 $G$는 그대로이고, $s$와 $\theta_n - \theta_k - \theta_{n-k}$도 그대로입니다. 이것은 $b_{n,q}(n - k) = b_{n,p}(k)$와 맞습니다.
:::
