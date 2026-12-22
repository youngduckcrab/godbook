---
title: 중심극한정리
title_en: The Central Limit Theorem
aliases: [같은 분포를 따르는 항의 중심극한정리, CLT, central limit theorem for i.i.d. summands]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: "분산이 있고 0 이 아닌 분포 하나를 정하고, 자연수 n 마다 그 분포를 따르는 서로 독립인 확률변수 n 개를 더한 Sₙ 을 만든다. 표준화한 합 (Sₙ − nμ)/(σ√n) 은 Φ 로 분포수렴하고, 그 수렴은 고르다. 분포는 값이 무한히 많아도 되고 셋째 적률이 없어도 된다. 분산이 0 이면 표준화할 수 없다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, limit-of-sequence, limit-of-sum-and-product, basic-limits, archimedean-property, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, weak-law-of-large-numbers, standard-normal-cumulative-function, de-moivre-laplace-for-bernoulli-trials, cumulative-distribution-function, convergence-in-distribution, uniform-convergence-of-distribution-functions, sums-of-random-signs, smoothed-indicator-function, convergence-in-distribution-by-test-functions, truncated-second-moment, smooth-central-limit-estimate]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2절 Central Limit Theorem for Discrete Independent Trials, 소절 Central Limit Theorem for a Discrete Independent Trials Process 의 Theorem 9.4 (p.343), Example 9.5 (p.343), Theorem 9.3 뒤의 주사위 계산 (p.342), 연습문제 9 (p.355); 9.1절 Central Limit Theorem for Bernoulli Trials, Theorem 9.2 (p.330); 10.3절 Generating Functions for Continuous Densities, 소절 Sketch of the Proof of the Central Limit Theorem (p.397–400), 소절 Cauchy Density (p.400–401)"
    checked: original
    note: "Theorem 9.4 는 같은 분포를 갖는 이산 독립 확률변수의 합에 대하여 a < b 일 때 P(a < (Sₙ − nμ)/√(nσ²) < b) 의 극한을 적는다. (3)이 그 꼴이다. 출처는 σ² 이 0 이 아니라는 가정을 적지 않는다. 출처는 증명을 10.3절로 미루고, 그 절은 유계인 연속 확률변수(p.397–399)와 정수 값을 갖는 유계인 이산 확률변수(p.399–400)에 대하여 적률생성함수로 개요를 적는다. 적률생성함수의 수렴에서 분포함수의 수렴을 얻는 부분은 증명하지 않는다고 말한다(p.399). 이 항목의 증명은 Chin 의 길을 따른다. 예시 '성공 횟수에서는 드무아브르–라플라스 정리'의 경우가 출처의 Theorem 9.2 이고, 예시 '값이 여섯 개인 주사위'는 p.342 의 계산과 Example 9.5 와 같은 분포를 쓴다. 확인 질문 'Sₙ 을 √n 이 아니라 n 으로 나누면 어떻게 되는가?'는 중심극한정리로 큰 수의 법칙을 증명하게 하는 연습문제 9 와 닿아 있다. 반례 '분산이 없는 분포'는 분산이 유한하지 않은 코시 분포에서 평균의 분포가 한 항의 분포와 같다고 적는 p.400–401 과 같이 분산의 가정이 깨지는 경우이고, 출처의 분포는 기댓값도 없는 연속분포이다."
  - ref: chin-clt-individual-swapping
    loc: "1. Introduction, Theorem 1 (p.1); 2. Proof of Theorem 1 (p.2–4)"
    checked: original
    note: "Theorem 1 은 기댓값 0, 분산 1 인 독립이고 같은 분포를 갖는 확률변수의 무한열 X₁, X₂, … 에 대한 것이다. 이 항목은 자연수 n 마다 따로 있는 이산 확률공간 위의 X_{n,1}, …, X_{n,n} 으로 진술하고, 기댓값과 분산을 일반으로 둔다. 증명은 출처처럼 항을 하나씩 바꾸되, 표준정규 확률변수 대신 공정한 부호로 바꾸고 마지막에 드무아브르–라플라스 정리에서 나온 공정한 부호의 합의 분포수렴을 쓴다."
  - ref: mathlib4-central-limit-theorem
    loc: "tendstoInDistribution_inv_sqrt_mul_sum_sub, CentralLimitTheorem.lean:131–137; 비공개 정리 tendstoInDistribution_inv_sqrt_mul_var_mul_sum_sub, CentralLimitTheorem.lean:103–109"
    checked: original
    note: "형식화된 진술은 하나의 확률공간 위의 무한열에 대하여 (√n)⁻¹(ΣX_k − nμ) 가 분산 v 인 가우스 분포로 분포수렴한다는 것이고, 분산이 0 인 경우도 담는다. 표준화한 꼴은 분산이 0 이 아니라는 가정 아래 따로 둔다. (4)가 앞의 꼴에, (1)이 뒤의 꼴에 맞는다. 증명은 특성함수로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간과 분포를 따른다는 것은 [[discrete-probability-space|이산 확률공간]]과 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. "자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

$(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $\sum_{t \in T} t^2\,\nu(t) < \infty$라 하자. [[variance|분산]]의 (5)의 (ii)에 의해 실수
$$
\begin{aligned}
\mu &= \sum_{t \in T} t\,\nu(t), \\
v &= \sum_{t \in T} (t - \mu)^2\,\nu(t)
\end{aligned}
$$
가 정해지고 $v \ge 0$이다. $\sigma = \sqrt{v}$로 둔다. 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $X_{n,1}, \dots, X_{n,n}$이 정해져 있고, 이들은 서로 독립이며 모두 $(T, \nu)$를 따른다고 하자.
$$
\begin{aligned}
S_n &= X_{n,1} + \cdots + X_{n,n}, \\
\overline{S}_n &= \tfrac{1}{n}S_n
\end{aligned}
$$
으로 쓴다. 모든 $n$에서 $\mathbb{E}_n(S_n) = n\mu$이고 $\operatorname{Var}_n(S_n) = nv$이다. $v > 0$이면
$$
W_n = \frac{S_n - n\mu}{\sigma\sqrt{n}}
$$
을 **표준화한 합**(standardized sum)이라 한다.

다음이 성립한다. (1)–(4)에서는 $v > 0$이라 한다.

1. (중심극한정리) 표준화한 합 $W_n$은 $\Phi$로 분포수렴한다. 곧 모든 실수 $t$에서
   $$
   \lim_{n \to \infty} P_n\Bigl(\frac{S_n - n\mu}{\sigma\sqrt{n}} \le t\Bigr) = \Phi(t)
   $$
   이다.
2. (고른 수렴) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$과 모든 실수 $t$에서
   $$
   \begin{aligned}
   &|P_n(S_n \le n\mu + t\sigma\sqrt{n}) - \Phi(t)| \\
   &\quad \le \varepsilon
   \end{aligned}
   $$
   이다.
3. (구간의 확률) $a < b$인 실수 $a$, $b$에 대하여 $n$번째 항이
   $$
   P_n\Bigl(a < \frac{S_n - n\mu}{\sigma\sqrt{n}} < b\Bigr)
   $$
   인 수열은 $\Phi(b) - \Phi(a)$로 수렴한다. 두 $<$의 한쪽이나 양쪽을 $\le$로 바꾸어도 같다.
4. (표본평균의 꼴) 모든 실수 $t$에서 $n$번째 항이 $P_n\bigl(\sqrt{n}\,(\overline{S}_n - \mu) \le t\bigr)$인 수열은 $\Phi(t/\sigma)$로 수렴한다.
5. (분산이 $0$인 경우) $v = 0$이면 모든 자연수 $n$에서 $P_n(S_n = n\mu) = 1$이다. 이때는 $\sigma\sqrt{n} = 0$이어서 표준화한 합이 정해지지 않는다.
6. (그런 확률공간이 있다) 자연수 $n$마다 $(\Omega_n, m_n)$을 $(T, \nu)$ $n$개의 곱 확률공간으로, $X_{n,i}$를 그 $i$번째 좌표 함수로 두면 위의 가정이 성립한다.
:::

:::english
Discrete probability spaces, the phrase "follows a distribution", and mutual independence are those of the corresponding entries. Statements of the form "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $P_n$, $\mathbb{E}_n$, $\operatorname{Var}_n$, are read as in the entry on distribution functions. Convergence in distribution to $\Phi$ is that of the entry on convergence in distribution.

Let $(T, \nu)$ be a discrete probability space with $T \subseteq \mathbb{R}$ and $\sum_{t \in T} t^2\,\nu(t) < \infty$. The real numbers
$$
\begin{aligned}
\mu &= \sum_{t \in T} t\,\nu(t), \\
v &= \sum_{t \in T} (t - \mu)^2\,\nu(t)
\end{aligned}
$$
are defined, and $v \ge 0$. Put $\sigma = \sqrt{v}$. For every natural number $n$ let a discrete probability space $(\Omega_n, m_n)$ and mutually independent random variables $X_{n,1}, \dots, X_{n,n}$ on it be given, each following $(T, \nu)$. Write
$$
\begin{aligned}
S_n &= X_{n,1} + \cdots + X_{n,n}, \\
\overline{S}_n &= \tfrac{1}{n}S_n.
\end{aligned}
$$
For every $n$, $\mathbb{E}_n(S_n) = n\mu$ and $\operatorname{Var}_n(S_n) = nv$. If $v > 0$, the random variable
$$
W_n = \frac{S_n - n\mu}{\sigma\sqrt{n}}
$$
is called the **standardized sum**.

The following hold, where $v > 0$ in (1)–(4).

1. (Central limit theorem) The standardized sum $W_n$ converges in distribution to $\Phi$. That is, for every real $t$
   $$
   \lim_{n \to \infty} P_n\Bigl(\frac{S_n - n\mu}{\sigma\sqrt{n}} \le t\Bigr) = \Phi(t).
   $$
2. (Uniform convergence) For every positive real $\varepsilon$ there is a natural number $N$ such that for all natural numbers $n \ge N$ and all real $t$
   $$
   \begin{aligned}
   &|P_n(S_n \le n\mu + t\sigma\sqrt{n}) - \Phi(t)| \\
   &\quad \le \varepsilon.
   \end{aligned}
   $$
3. (Probabilities of intervals) For real numbers $a < b$ the sequence with $n$th term
   $$
   P_n\Bigl(a < \frac{S_n - n\mu}{\sigma\sqrt{n}} < b\Bigr)
   $$
   converges to $\Phi(b) - \Phi(a)$. The same holds if one or both of the signs $<$ are replaced by $\le$.
4. (Form for the sample mean) For every real $t$ the sequence with $n$th term $P_n\bigl(\sqrt{n}\,(\overline{S}_n - \mu) \le t\bigr)$ converges to $\Phi(t/\sigma)$.
5. (Zero variance) If $v = 0$, then $P_n(S_n = n\mu) = 1$ for every natural number $n$. In this case $\sigma\sqrt{n} = 0$ and the standardized sum is not defined.
6. (Such spaces exist) If for every natural number $n$ the space $(\Omega_n, m_n)$ is the product of $n$ copies of $(T, \nu)$ and $X_{n,i}$ is its $i$th coordinate function, then the assumptions above hold.
:::

## 직관

주사위의 눈이든, 값마다 확률이 제각각인 확률변수이든, 분산이 있고 $0$이 아니기만 하면 서로 독립으로 많이 더한 합의 확률은 $\Phi$ 하나로 어림됩니다. 처음 분포에서 남는 것은 기댓값 $\mu$와 분산 $v$ 두 수뿐입니다. $\mu$는 중심을, $\sigma\sqrt{n}$은 흩어진 폭을 정하고, 그 둘로 표준화하고 나면 처음 분포가 무엇이었는지는 극한에 흔적을 남기지 않습니다.

까닭은 [[smooth-central-limit-estimate|같은 분포의 합과 시험함수]]에 있습니다. 매끄러운 함수의 기댓값으로 보면, 항 하나를 기댓값과 둘째 적률이 같은 다른 확률변수로 바꾸어도 거의 달라지지 않습니다. 모두 공정한 부호로 바꾸면 남는 것은 동전 던지기이고, 그 극한은 드무아브르–라플라스 정리가 이미 구해 두었습니다. 곧 이 정리는 "모든 분포의 극한이 같다"는 것을 보이고, 그 공통의 극한을 가장 간단한 경우에서 읽은 것입니다.

분산이 있다는 가정은 큰 값의 몫을 누르는 데 쓰입니다. $|X|$가 $\varepsilon\sqrt{n}$보다 큰 곳의 둘째 적률이 $0$으로 가야 항 하나하나가 합에 견주어 하찮아집니다. 분산이 $0$이 아니라는 가정은 나눌 $\sigma$가 있어야 하기 때문입니다.

정리는 극한만 말합니다. $n$이 얼마이면 얼마나 가까운지는 (1)–(4)에 들어 있지 않고, 처음 분포에 따라 다릅니다.

## 증명

:::idea
각 항에서 $\mu$를 빼고 $\sigma$로 나누어 기댓값 $0$, 둘째 적률 $1$로 만든다. 같은 분포의 합과 시험함수의 (2)와 큰 값의 둘째 적률이 작다는 것으로, 시험함수의 기댓값이 공정한 부호의 합의 것과 가까워짐을 보인다. 그다음 [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (2)를 쓴다.
:::

:::hint
시험함수 $h$를 하나 정하세요. 어림의 세 항에서 $\varepsilon$을 먼저 정해 첫 항을 작게 하고, 그다음 $n$을 키워 나머지 둘을 작게 합니다.
:::

:::hint
$n$마다 확률공간이 달라도 $\mathbb{E}(X^2\chi_{\{|X| > c\}})$은 $X$의 분포만으로 정해집니다. 그래서 하나의 확률변수에 대한 극한으로 바꿀 수 있습니다.
:::

:::proof
**기댓값과 분산.** [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 의해 모든 $n$, $i$에서 $\mathbb{E}_n(X_{n,i}) = \mu$, $\operatorname{Var}_n(X_{n,i}) = v$이다. [[variance-of-a-sum|합의 분산]]의 (4)와 그 (iii)에 의해 $\mathbb{E}_n(S_n) = n\mu$, $\operatorname{Var}_n(S_n) = nv$이다.

**1의 증명.** $v > 0$이므로 $\sigma > 0$이다. $X'_{n,i} = (X_{n,i} - \mu)/\sigma$로 두자. 유한 합의 계산에 의해
$$
W_n = \frac{1}{\sqrt{n}}(X'_{n,1} + \cdots + X'_{n,n})
$$
이다. [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $X'_{n,1}, \dots, X'_{n,n}$은 서로 독립이다. 확률변수와 그 분포의 (5)의 (ii)와 (6)에 의해, 모든 $n$과 $i$에서 $X'_{n,i}$는 $X'_{1,1}$과 같은 분포를 갖는다. $X' = X'_{1,1}$로 쓰자. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (4)의 (ii)와 [[variance|분산]]의 (2)에 의해 $X'$의 분산이 있고 $\mathbb{E}_1(X') = 0$, $\mathbb{E}_1(X'^2) = 1$이다. 같은 분포를 갖는 다른 $X'_{n,i}$도 그렇다.

자연수 $n$마다 $(\Omega'_n, m'_n)$을 $\{1, -1\}$ 위의 균등 확률공간 $n$개의 곱 확률공간, $\zeta_{n,1}, \dots, \zeta_{n,n}$을 그 좌표 함수라 하자. [[sums-of-random-signs|공정한 부호의 합]]의 (5)에 의해 이들은 서로 독립인 공정한 부호이다. $T_n = \zeta_{n,1} + \cdots + \zeta_{n,n}$, $W'_n = T_n/\sqrt{n}$으로 두고 $\mathbb{E}'_n$을 그 위의 기댓값이라 하자. 같은 항목의 (3)에 의해 $W'_n$은 $\Phi$로 분포수렴한다.

$h$를 시험함수, $|h''| \le B_2$, $|h'''| \le B_3$이라 하고 양의 실수 $\eta$가 주어졌다고 하자. $\varepsilon = \eta/(1 + B_3)$으로 두면 $\varepsilon > 0$이고 $B_3\varepsilon/6 < \eta/3$이다. [[smooth-central-limit-estimate|같은 분포의 합과 시험함수]]의 (2)를 $n$마다 $X'_{n,1}, \dots, X'_{n,n}$에 쓰면
$$
\begin{aligned}
&|\mathbb{E}_n(h(W_n)) - \mathbb{E}'_n(h(W'_n))| \\
&\le \frac{B_3\varepsilon}{6} \\
&\quad + B_2\,\mathbb{E}_1\bigl(X'^2\chi_{\{|X'| > \varepsilon\sqrt{n}\}}\bigr) \\
&\quad + \frac{B_3}{6\sqrt{n}}
\end{aligned}
$$
이다. 가운데 항에서 $X'_{n,1}$을 $X'$으로 바꾼 것은 [[truncated-second-moment|큰 값의 둘째 적률은 작다]]의 (1)의 (ii)에 의한다. 같은 항목의 (5)에 의해 가운데 항의 수열은 $0$으로 수렴한다. [[archimedean-property|아르키메데스 성질]]에 의해 $n$이 충분히 크면 $\sqrt{n} > B_3/\eta$이어서 셋째 항은 $\eta/6$보다 작다. 따라서 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 왼쪽은 $\eta/3 + \eta/3 + \eta/6 = 5\eta/6$보다 작다. 곧 모든 시험함수 $h$에서 $\mathbb{E}_n(h(W_n)) - \mathbb{E}'_n(h(W'_n))$의 수열은 $0$으로 수렴한다. [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (2)에 의해 $W_n$은 $\Phi$로 분포수렴한다.

**2의 증명.** $\sigma\sqrt{n} > 0$이므로 $\{W_n \le t\} = \{S_n \le n\mu + t\sigma\sqrt{n}\}$이다. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)을 $W_n$에 쓴다.

**3의 증명.** 분포수렴의 (3)의 (ii)이다.

**4의 증명.** $\sqrt{n}\,(\overline{S}_n - \mu) = (S_n - n\mu)/\sqrt{n} = \sigma W_n$이므로 $\{\sqrt{n}\,(\overline{S}_n - \mu) \le t\} = \{W_n \le t/\sigma\}$이다. (1)을 $t/\sigma$에 쓴다.

**5의 증명.** $v = 0$이면 $\operatorname{Var}_n(S_n) = 0$이고 $\mathbb{E}_n(S_n) = n\mu$이다. 분산의 (4)의 (i)에 의해 $P_n(S_n = n\mu) = 1$이다.

**6의 증명.** 약한 큰 수의 법칙의 (4)이다.
:::

## 예시와 반례

:::example[성공 횟수에서는 드무아브르–라플라스 정리]
$0 < p < 1$이고 $T = \{0, 1\}$, $\nu(1) = p$, $\nu(0) = 1 - p$이면 $\mu = p$, $v = p(1 - p)$이고 $S_n$은 $n$번의 베르누이 시행의 성공 횟수입니다. (1)은 [[de-moivre-laplace-for-bernoulli-trials|베르누이 시행의 드무아브르–라플라스 정리]]의 (4)와 같은 극한을 말합니다. 새로 얻는 것은 없습니다. 이 정리의 증명이 $p = 1/2$인 경우를 재료로 쓰고, 거기서 나머지 모든 분포로 넓혀 갑니다.
:::

:::example[값이 여섯 개인 주사위]
$T = \{1, \dots, 6\}$, $\nu(t) = 1/6$이면 $\mu = 7/2$이고 $v = 35/12$입니다. $n = 1$일 때 $W_1 \le 0$일 확률은 $1/2$로 $\Phi(0)$과 같지만, 가장 많이 어긋나는 $t$에서는 $F_{W_1}(t)$와 $\Phi(t)$의 차가 약 $0.143$입니다. $n = 10$이면 가장 큰 차가 약 $0.037$, $n = 105$이면 약 $0.011$입니다. (2)는 이 가장 큰 차가 $0$으로 간다는 말입니다.
:::

:::counterexample[같은 부호 하나를 n 번 더한 합]
공정한 부호 $\zeta$ 하나를 잡고 모든 $i$에서 $X_{n,i} = \zeta$로 두면, 각 항은 같은 분포를 따르고 $\mu = 0$, $\sigma = 1$이지만 $n \ge 2$에서 서로 독립이 아닙니다. $S_n = n\zeta$이고 $S_n/\sqrt{n} = \sqrt{n}\,\zeta$이므로 $P_n(S_n/\sqrt{n} \le t)$는 $n > t^2$이면 언제나 $1/2$입니다. $\Phi(1) \ne 1/2$이므로 (1)의 결론이 성립하지 않습니다.
:::

:::counterexample[분산이 없는 분포]
$T = \mathbb{N}$이고 $\nu(k)$가 $1/k^3$에 비례하면 기댓값은 있지만 $\sum k^2\nu(k)$는 조화급수의 상수배여서 $\infty$입니다. $v$와 $\sigma$가 정해지지 않으므로 표준화한 합을 적을 수조차 없고, 이 정리는 이런 분포의 합에 대해 아무 말도 하지 않습니다. 다른 수로 나누면 극한이 있는지는 별개의 물음입니다.
:::

## 확인 질문

:::check[Sₙ 을 √n 이 아니라 n 으로 나누면 어떻게 되는가?]
$(S_n - n\mu)/n = \overline{S}_n - \mu$는 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 의해 $0$으로 확률수렴합니다. 중심극한정리는 이 작은 차를 $\sqrt{n}$배로 키우면 흩어진 모양이 남는다는 것을 (4)로 말합니다.
:::

:::check[Pₙ(Sₙ ≤ nμ) 의 극한은 얼마인가? 처음 분포가 한쪽으로 치우쳐도 그런가?]
(1)에 $t = 0$을 넣으면 $\Phi(0) = 1/2$입니다. 처음 분포가 치우쳐 있어도 $v > 0$이면 같습니다. 예를 들어 확률 $1/100$로 $1$, $99/100$로 $0$인 항에서는 $n = 1$일 때 $P_1(S_1 \le 1/100) = 99/100$이지만, $n$이 커지면 $P_n(S_n \le n/100)$은 $1/2$로 갑니다.
:::

:::check[증명에서 분산이 0 이 아니라는 가정은 어디에 쓰였는가?]
$X'_{n,i} = (X_{n,i} - \mu)/\sigma$로 나눌 때 쓰였습니다. $v = 0$이면 나눌 수 없고, (5)처럼 합은 확률 $1$로 상수입니다.
:::
