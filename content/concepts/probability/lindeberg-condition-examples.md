---
title: 린데베르그 조건의 예와 반례
title_en: Examples and Counterexamples for the Lindeberg Condition
aliases: [린데베르그 조건이 깨지는 배열, 드문 사건의 합과 분포수렴, examples for the Lindeberg condition]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "네 삼각배열에서 린데베르그 조건을 확인한다. 크기가 1, 2, …, n 인 부호의 합은 조건을 만족하여 표준화하면 Φ 로 분포수렴한다. 첫 항만 움직이는 배열과 크기가 2 의 거듭제곱인 부호의 합은 한 항의 분산이 커서 조건이 깨진다. 성공 확률이 λ/n 인 시행 n 번은 항의 분산이 고르게 작은데도 조건이 깨지고, 표준화한 성공 횟수는 연속인 누적분포함수로 분포수렴하지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, archimedean-property, limit-of-sequence, limit-is-unique, limit-of-sum-and-product, basic-limits, limits-preserve-inequalities, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, sum-of-integers-and-squares, exponential-function, limit-of-compound-interest, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, binomial-distribution, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, sums-of-random-signs, truncated-second-moment, lindeberg-condition, lindeberg-central-limit-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, 소절 Poisson Distribution (p.189); 9.2 Central Limit Theorem for Discrete Independent Trials, 연습문제 15 (p.356)"
    checked: original
    note: "합의 분산이 ∞ 로 가지 않고 합이 점근적으로 정규분포를 따르지 않는, 고르게 유계이고 독립인 이산 확률변수의 열을 찾으라는 문제이다. (2)의 배열이 그런 열에서 처음 n 개를 늘어놓은 꼴이다. 5.1절은 성공 확률이 λ/n 인 시행 n번에서 성공이 없을 확률 (1 − λ/n)ⁿ 이 n 이 크면 e^{−λ} 에 가깝다고 적는다. (4)와 반례 '성공 확률이 2/n 인 시행에서 값 하나에 남는 확률'이 쓰는 극한이다."
  - ref: ross-fundamentals-stein-method
    loc: "3.5.2 Lindeberg-Feller condition, 식 (3.34) 아래의 문장 (p.30); 4.1 Law of small numbers, 첫 문장 (p.40)"
    checked: original
    note: "출처는 한 항만 표준정규이고 나머지가 0 인 배열을 든다. (2)는 그 자리에 공정한 부호를 둔 것이다. 4.1절은 시행 횟수가 n, 성공 확률이 λ/n 인 이항분포가 포아송 분포로 간다는 것이 잘 알려져 있다고 적는다. (4)의 S_n 이 그 이항분포를 따른다."
  - ref: kahle-stump-inversions-descents
    loc: "6.1. Conditions for limit theorems, 'maximum condition', Theorem 6.11, Proposition 6.12 와 Lemma 6.13 (p.21)"
    checked: original
    note: "출처는 린데베르그 조건이 중심극한정리와 'maximum condition' 을 합한 것과 같다고 적는다. (4)는 'maximum condition' 만 성립하는 배열이다. Proposition 6.12 와 Lemma 6.13 은 {0, 1, …, d − 1} 위의 균등 분포를 따르고 크기가 서로 다른 독립인 항의 합에서, 가장 큰 항의 크기와 s_n 의 비가 0 으로 가는 것이 중심극한정리가 성립하는 것과 같다고 한다. (1)도 가장 큰 항의 크기 n 을 s_n 과 견주는 같은 방법으로 린데베르그 조건을 확인한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
삼각배열, 삼각배열을 표준화한 것, 린데베르그 조건과 $L_n(\varepsilon)$은 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 것이고, 공정한 부호는 [[sums-of-random-signs|공정한 부호의 합]]의 것이며, 베르누이 분포는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. 연속인 누적분포함수와 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이며, $\exp$는 [[exponential-function]]의 것이다.

아래에서 모두 $r_n = n$이고 $(Y_{n,k})$는 삼각배열이며, $S_n = Y_{n,1} + \cdots + Y_{n,n}$, $s_n = \sqrt{\operatorname{Var}_n(S_n)}$, $W_n = (S_n - \mathbb{E}_n(S_n))/s_n$이다. (1)–(3)에서 $\zeta_{n,1}, \dots, \zeta_{n,n}$은 $n$마다 정해진 서로 독립인 공정한 부호이다.

1. (크기가 $k$인 부호) $Y_{n,k} = k\,\zeta_{n,k}$이면
   $$
   s_n^2 = \frac{n(n + 1)(2n + 1)}{6}
   $$
   이고, 린데베르그 조건을 만족하며 $W_n$은 $\Phi$로 분포수렴한다.
2. (첫 항만 움직이는 배열) $Y_{n,1} = \zeta_{n,1}$이고 $2 \le k \le n$이면 $Y_{n,k} = 0$이라 하자. $s_n = 1$이고 $0 < \varepsilon < 1$이면 모든 $n$에서 $L_n(\varepsilon) = 1$이다. $W_n = \zeta_{n,1}$은 어느 연속인 누적분포함수로도 분포수렴하지 않는다.
3. (크기가 $2^k$인 부호) $Y_{n,k} = 2^k\,\zeta_{n,k}$이면
   $$
   \begin{aligned}
   s_n^2 &= \frac{4^{n+1} - 4}{3}, \\
   \frac{\operatorname{Var}_n(Y_{n,n})}{s_n^2} &> \frac34
   \end{aligned}
   $$
   이고, 린데베르그 조건을 만족하지 않는다. 모든 $n$에서 $P_n(|W_n| < \sqrt{3}) = 1$이고, $W_n$은 $\Phi$로 분포수렴하지 않는다.
4. (드문 성공) $\lambda$를 양의 실수라 하고, $n > \lambda$인 자연수 $n$에서 $Y_{n,1}, \dots, Y_{n,n}$이 모두 성공 확률이 $\lambda/n$인 베르누이 분포를 따른다고 하자. $s_n^2 = \lambda\bigl(1 - \frac{\lambda}{n}\bigr) > 0$이고 모든 $k$에서 $\operatorname{Var}_n(Y_{n,k})/s_n^2 = \frac1n$이다. 그런데 린데베르그 조건을 만족하지 않고, $W_n$은 어느 연속인 누적분포함수로도 분포수렴하지 않는다.
:::

:::english
Triangular arrays, standardization, the Lindeberg condition and $L_n(\varepsilon)$ are those of the entry on the Lindeberg condition; fair random signs, Bernoulli distributions, continuous distribution functions, convergence in distribution, $\Phi$ and $\exp$ are those of the corresponding entries.

Throughout $r_n = n$, $(Y_{n,k})$ is a triangular array, $S_n = Y_{n,1} + \cdots + Y_{n,n}$, $s_n = \sqrt{\operatorname{Var}_n(S_n)}$ and $W_n = (S_n - \mathbb{E}_n(S_n))/s_n$. In (1)–(3), $\zeta_{n,1}, \dots, \zeta_{n,n}$ are, for each $n$, mutually independent fair random signs.

1. (Signs of size $k$) If $Y_{n,k} = k\,\zeta_{n,k}$, then
   $$
   s_n^2 = \frac{n(n + 1)(2n + 1)}{6},
   $$
   the Lindeberg condition holds, and $W_n$ converges in distribution to $\Phi$.
2. (Only the first summand moves) Let $Y_{n,1} = \zeta_{n,1}$ and $Y_{n,k} = 0$ for $2 \le k \le n$. Then $s_n = 1$, and $L_n(\varepsilon) = 1$ for all $n$ if $0 < \varepsilon < 1$. The random variable $W_n = \zeta_{n,1}$ does not converge in distribution to any continuous distribution function.
3. (Signs of size $2^k$) If $Y_{n,k} = 2^k\,\zeta_{n,k}$, then
   $$
   \begin{aligned}
   s_n^2 &= \frac{4^{n+1} - 4}{3}, \\
   \frac{\operatorname{Var}_n(Y_{n,n})}{s_n^2} &> \frac34,
   \end{aligned}
   $$
   and the Lindeberg condition fails. For every $n$ we have $P_n(|W_n| < \sqrt{3}) = 1$, and $W_n$ does not converge in distribution to $\Phi$.
4. (Rare successes) Let $\lambda$ be a positive real number, and for natural numbers $n > \lambda$ let $Y_{n,1}, \dots, Y_{n,n}$ all follow the Bernoulli distribution with success probability $\lambda/n$. Then $s_n^2 = \lambda\bigl(1 - \frac{\lambda}{n}\bigr) > 0$ and $\operatorname{Var}_n(Y_{n,k})/s_n^2 = \frac1n$ for every $k$. Nevertheless the Lindeberg condition fails, and $W_n$ does not converge in distribution to any continuous distribution function.
:::

## 직관

(1)에서는 뒤의 항이 앞의 항보다 큽니다. 그래도 가장 큰 항의 크기 $n$은 전체의 표준편차에 견주면 작습니다. 표준편차가 $n\sqrt{n}$ 정도이기 때문입니다. 식구가 저마다 다른 힘으로 줄을 당겨도 누구 하나가 결과를 정하지 못하는 경우입니다.

(2)와 (3)에서는 한 사람이 결과를 정합니다. (3)의 마지막 항은 분산의 $3/4$ 넘게 냅니다. 앞의 항을 모두 합쳐도 마지막 항의 크기를 넘지 못하므로 $S_n$의 부호는 늘 $\zeta_{n,n}$과 같습니다.

(4)는 다릅니다. 항들은 모두 똑같고 저마다 분산의 $1/n$만 냅니다. 문제는 분산을 내는 방법입니다. 거의 언제나 가만히 있다가 드물게 $1$만큼 뜁니다. 그 한 번의 크기는 $n$이 커져도 줄지 않습니다. 성공이 한 번도 없을 확률이 $\exp(-\lambda)$로 가므로 값 하나에 확률이 뭉쳐 있고, 연속인 누적분포함수에서는 그런 일이 없습니다.

## 증명

:::idea
(1)은 가장 큰 값과 $\varepsilon s_n$을 견준다. (2)와 (3)은 한 항의 분산이 $0$으로 가지 않는다는 것을 쓴다. (4)는 성공이 없는 사건이 $W_n$의 가장 작은 값 하나에 몰려 있다는 것을 쓴다.
:::

:::hint
(4)에서 성공이 없을 때 $W_n$의 값은 $-\lambda/s_n$이고, 이보다 작은 값은 확률 $0$입니다. 이 값은 $n$이 커질 때 한 실수로 수렴합니다.
:::

:::hint
$W_n \le t_n$의 확률과 $W_n \le t_n - \frac1n$의 확률은, 극한이 연속이면 같은 수로 가야 합니다.
:::

:::proof
[[variance-of-a-sum|합의 분산]]의 (3)에 의해 $s_n^2 = \sum_{k=1}^{n} \operatorname{Var}_n(Y_{n,k})$이다. $c$가 실수이고 $\zeta$가 공정한 부호이면 $c\zeta$의 기댓값은 $0$, 분산은 $c^2$이고 $P(|c\zeta| = |c|) = 1$이다. (1)–(3)의 $Y_{n,k}$는 모두 $\zeta_{n,k}$의 실수배이므로([[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)) 서로 독립이고, (2)에서 $k \ge 2$이면 그 배수가 $0$이다. 따라서 이들은 삼각배열이고 $\mathbb{E}_n(S_n) = 0$이다.

**1의 증명.** $s_n^2 = \sum_{k=1}^{n} k^2$이므로 [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (2)가 식을 준다. $n(n + 1)(2n + 1) \ge 2n^3$이므로 $s_n^2 \ge n^3/3$이다. 양의 실수 $\varepsilon$에 대하여 $n \ge 3/\varepsilon^2$이면 $\varepsilon^2s_n^2 \ge \varepsilon^2n^3/3 \ge n^2$이고 $\varepsilon s_n \ge n$이다. 모든 $k$에서 $P_n(|Y_{n,k}| \le n) = 1$이므로 [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (6)과 삼각배열과 린데베르그 조건의 (3)의 식에 의해 그런 $n$에서 $L_n(\varepsilon) = 0$이다. 따라서 린데베르그 조건을 만족하고, [[lindeberg-central-limit-theorem|린데베르그의 중심극한정리]]의 (3)을 쓴다.

**2의 증명.** $s_n^2 = 1$이고 기댓값이 모두 $0$이므로 표준화한 배열은 처음 배열이다. $0 < \varepsilon < 1$이면 $P_n(|Y_{n,1}| > \varepsilon) = 1$이므로 $L_n(\varepsilon) = \mathbb{E}_n(\zeta_{n,1}^2) = 1$이다. $W_n = \zeta_{n,1}$이므로 모든 $n$에서 $P_n(W_n = 1) = 1/2$이다. $W_n$이 연속인 누적분포함수로 분포수렴한다면 연속인 누적분포함수로의 분포수렴의 (3)의 (i)에 의해 이 확률이 $0$으로 수렴해야 하므로 모순이다.

**3의 증명.** $s_n^2 = \sum_{k=1}^{n} 4^k$이다. $3 \cdot 4^k = 4^{k+1} - 4^k$이므로 [[telescoping-sum|망원 합]]의 (3)에 의해 $3s_n^2 = 4^{n+1} - 4$이다. 따라서
$$
\begin{aligned}
\frac{\operatorname{Var}_n(Y_{n,n})}{s_n^2} &= \frac{3 \cdot 4^n}{4^{n+1} - 4} \\
&> \frac{3 \cdot 4^n}{4^{n+1}} = \frac34
\end{aligned}
$$
이다. 표준화한 배열에서 마지막 항의 분산이 이 수이므로, 항의 분산의 최댓값의 수열이 $0$으로 수렴하지 않는다. 삼각배열과 린데베르그 조건의 (2)에 의해 린데베르그 조건을 만족하지 않는다.

$m_n(\omega) > 0$이면 모든 $k$에서 $|\zeta_{n,k}(\omega)| = 1$이고, $2^k = 2^{k+1} - 2^k$이므로 $|S_n(\omega)| \le \sum_{k=1}^{n} 2^k = 2^{n+1} - 2$이다. $4^{n+1} - 4 = 4(2^n - 1)(2^n + 1)$이고 $2^n - 1 > 0$이므로
$$
\begin{aligned}
W_n(\omega)^2 &\le \frac{3 \cdot 4(2^n - 1)^2}{4(2^n - 1)(2^n + 1)} \\
&= \frac{3(2^n - 1)}{2^n + 1} < 3
\end{aligned}
$$
이다. 따라서 모든 $n$에서 $P_n(|W_n| < \sqrt{3}) = 1$이고, 특히 $P_n(W_n \le \sqrt{3}) = 1$이다. 표준정규 누적함수의 (5)에 의해 $\Phi(\sqrt{3}) < 1$이므로 이 수열은 $\Phi(\sqrt{3})$으로 수렴하지 않는다.

**4의 증명.** $n > \lambda$이면 $0 < \lambda/n < 1$이다. [[variance|분산]]의 (5)의 (ii)에 의해 $Y_{n,k}$의 기댓값은 $\lambda/n$, 분산은 $\frac{\lambda}{n}\bigl(1 - \frac{\lambda}{n}\bigr)$이다. $k$에 대하여 더하면 $\mathbb{E}_n(S_n) = \lambda$이고 $s_n^2$의 식과 분산의 비가 나온다.

$W_n$이 연속인 누적분포함수 $F$로 분포수렴한다고 하자. $t_n = -\lambda/s_n$으로 둔다. $t_n^2 = \lambda^2/s_n^2 = \frac{\lambda}{1 - \lambda/n} > \lambda$이고 $-t_n > 0$이므로
$$
\begin{aligned}
0 &\le -t_n - \sqrt{\lambda} \\
&= \frac{t_n^2 - \lambda}{-t_n + \sqrt{\lambda}} \\
&\le \frac{1}{\sqrt{\lambda}}\Bigl(\frac{\lambda}{1 - \lambda/n} - \lambda\Bigr)
\end{aligned}
$$
이고 오른쪽은 $0$으로 수렴한다. 곧 $(t_n)$은 $-\sqrt{\lambda}$로 수렴하고, $n$번째 항이 $t_n - \frac1n$인 수열도 그렇다. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (2)에 의해 $P_n(W_n \le t_n)$과 $P_n\bigl(W_n \le t_n - \frac1n\bigr)$은 모두 $F(-\sqrt{\lambda})$로 수렴한다.

베르누이 분포와 이항분포의 (4)와 (1)에 의해 $P_n(S_n = 0) = \bigl(1 - \frac{\lambda}{n}\bigr)^n$이고, $S_n$은 확률 $1$로 $0$ 이상이다. $S_n \ge 0$인 결과에서 $W_n \ge t_n$이고, $W_n = t_n$인 것은 정확히 $S_n = 0$일 때이다. 따라서
$$
\begin{aligned}
P_n\Bigl(W_n \le t_n - \frac1n\Bigr) &= 0, \\
P_n(W_n \le t_n) &= \Bigl(1 - \frac{\lambda}{n}\Bigr)^n
\end{aligned}
$$
이다. 첫 수열의 극한은 $0$이고, 둘째 수열의 극한은 [[limit-of-compound-interest|복리의 극한]]의 (2)에 의해 $\exp(-\lambda) > 0$이다. 두 극한이 같아야 하므로 모순이다. 따라서 $W_n$은 어느 연속인 누적분포함수로도 분포수렴하지 않는다.

$\Phi$는 연속인 누적분포함수이므로 $W_n$은 $\Phi$로도 분포수렴하지 않는다. 린데베르그 조건을 만족한다면 린데베르그의 중심극한정리의 (3)에 의해 $\Phi$로 분포수렴해야 하므로, 린데베르그 조건을 만족하지 않는다.
:::

## 예시와 반례

:::example[크기가 k 인 부호 세 개]
(1)에서 $n = 3$이면 $s_3^2 = 1 + 4 + 9 = 14$이고 $S_3$의 값은 $-6, -4, -2, 0, 2, 4, 6$입니다. $0$은 $1 + 2 - 3$과 $-1 - 2 + 3$의 두 가지로 나와 확률이 $1/4$이고 나머지 여섯은 $1/8$씩입니다. 공정한 부호를 그대로 더한 합과는 모양이 다르지만, $n$이 커지면 표준화한 두 합의 극한은 같습니다.
:::

:::example[크기가 2 의 거듭제곱인 부호 두 개]
(3)에서 $n = 2$이면 $S_2$의 값은 $-6, -2, 2, 6$이고 확률은 모두 $1/4$입니다. 어느 $n$에서나 $S_n$은 간격이 $4$로 고른 $2^n$개의 값을 같은 확률로 가집니다. 가운데가 솟은 모양이 생기지 않습니다. $W_n$의 값은 $-\sqrt{3}$과 $\sqrt{3}$ 사이에 고르게 퍼집니다.
:::

:::counterexample[성공 확률이 2/n 인 시행에서 값 하나에 남는 확률]
(4)에서 $\lambda = 2$이면 성공이 하나도 없을 확률은 $n = 10$에서 약 $0.107$, $n = 100$에서 약 $0.1326$, $n = 10000$에서 약 $0.1353$이고 극한 $\exp(-2)$도 약 $0.1353$입니다. 항을 아무리 늘려도 $W_n$의 가장 작은 값 하나에 이만큼의 확률이 남습니다. 항의 분산이 고르게 작다는 것만으로는 연속인 극한이 나오지 않습니다.
:::

## 확인 질문

:::check[(4)에서 표준화한 항의 큰 값은 어디에서 나오는가?]
$Y_{n,k} = 1$일 때 표준화한 항의 값은 $\bigl(1 - \frac{\lambda}{n}\bigr)/s_n$이고 $n$이 커지면 $1/\sqrt{\lambda}$로 갑니다. $\varepsilon < 1/\sqrt{\lambda}$이면 $n$이 클 때 이 값이 $\varepsilon$을 넘고, 그 몫만 더해도 $\frac{1}{s_n^2} \cdot n \cdot \frac{\lambda}{n}\bigl(1 - \frac{\lambda}{n}\bigr)^2 = 1 - \frac{\lambda}{n}$입니다. 분산이 거의 모두 드문 성공에서 나옵니다.
:::

:::check[크기가 kᵃ 꼴인 부호는 a 가 커져도 (1)처럼 되는가?]
$a$가 $0$ 이상인 정수이면 그렇습니다. $k \ge n/2$인 항이 적어도 $n/2$개이므로 $s_n^2 \ge \frac{n}{2}\bigl(\frac{n}{2}\bigr)^{2a}$이고, 가장 큰 크기의 제곱 $n^{2a}$을 이것으로 나누면 $2^{2a+1}/n$ 이하입니다. $a$를 고정하고 $n$을 키우면 $0$으로 갑니다. 크기가 $2^k$이면 가장 큰 크기의 제곱과 $s_n^2$의 비가 $3/4$보다 큽니다.
:::
