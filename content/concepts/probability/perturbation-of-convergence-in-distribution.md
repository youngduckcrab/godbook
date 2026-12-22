---
title: 작은 교란과 분포수렴
title_en: Convergence in Distribution under Small Perturbations
aliases: [분포수렴의 교란, 슬러츠키의 정리, 1로 확률수렴하는 배수와 분포수렴, Slutsky's theorem]
kind: theorem
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: W_n 이 연속인 누적분포함수 F 로 분포수렴할 때, 0 으로 확률수렴하는 확률변수를 더하거나 1 로 확률수렴하는 확률변수를 곱하거나, 다를 확률이 0 으로 가는 다른 확률변수로 바꾸어도 F 로 분포수렴한다. 분포수렴하는 열이 큰 값을 가질 확률이 고르게 작다는 것도 함께 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, continuous-function, limit-at-infinity, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, joint-distribution, expectation, chebyshev-inequality, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, sums-of-random-signs, convergence-in-probability]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 의 증명 p.2–3 (106–124줄)"
    checked: original
    note: "Lemma 2 의 증명은 Z 가 연속인 확률밀도함수를 갖는다는 것('Since Z has a continuous probability density function')으로 P(Z ≤ x) − ε < P(Z ≤ x − η), P(Z ≤ x + η) < P(Z ≤ x) + ε 인 η > 0 을 잡고, P(S_n ≤ x) 를 x − η 와 x + η 에서의 값 사이에 끼운다. (1)의 증명에서 δ 를 잡아 t − δ 와 t + δ 로 끼우는 것이 같은 방법이다. 출처는 이것을 시험함수의 기댓값의 수렴에서 분포수렴을 얻는 데 쓰고, 이 항목은 작은 확률변수를 더하는 데 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, 연속인 누적분포함수와 분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이며, 확률수렴은 [[convergence-in-probability|확률수렴]]의 것이다. 확률변수의 합과 곱은 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이다. 확률변수 $X$, $Y$에 대하여 $\{X \ne Y\} = \{\omega \in \Omega : X(\omega) \ne Y(\omega)\}$이다.

자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$, $W'_n$, $C_n$, $D_n$이 정해져 있다고 하자. 같은 $n$의 네 확률변수는 같은 확률공간 위에 있고, 독립일 필요는 없다. $F$가 연속인 누적분포함수이고 $W_n$이 $F$로 분포수렴한다고 하자. 다음이 성립한다.

1. (더하기) $D_n$이 $0$으로 확률수렴하면 $W_n + D_n$은 $F$로 분포수렴한다.
2. (곱하기) $C_n$이 $1$로 확률수렴하면 $C_nW_n$은 $F$로 분포수렴한다.
3. (수열로 바꾸기) $(a_n)$이 $1$로 수렴하는 수열이고 $(b_n)$이 $0$으로 수렴하는 수열이면 $a_nW_n + b_n$은 $F$로 분포수렴한다.
4. (드물게만 다른 확률변수) $n$번째 항이 $P_n(W_n \ne W'_n)$인 수열이 $0$으로 수렴하면 $W'_n$은 $F$로 분포수렴한다.
5. (큰 값의 확률)
   - (i) 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $A$와 자연수 $N$이 있어, $N$ 이상인 모든 자연수 $n$에서 $P_n(|W_n| > A) < \varepsilon$이다.
   - (ii) $D_n$이 $0$으로 확률수렴하면 $D_nW_n$은 $0$으로 확률수렴한다.
:::

:::english
The phrase "for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and a random variable on it are given" and the corresponding $P_n$ are as in the entry on cumulative distribution functions; continuous distribution functions and convergence in distribution are as in the entry on convergence in distribution to a continuous distribution function; convergence in probability is as in the entry of that name. Sums and products of random variables are as in (4) of the entry on joint distributions. For random variables $X$, $Y$, $\{X \ne Y\} = \{\omega \in \Omega : X(\omega) \ne Y(\omega)\}$.

Suppose that for each natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables $W_n$, $W'_n$, $C_n$, $D_n$ on it are given. For the same $n$ the four random variables live on the same probability space; they need not be independent. Let $F$ be a continuous distribution function and suppose that $W_n$ converges in distribution to $F$. The following hold.

1. (Adding) If $D_n$ converges in probability to $0$, then $W_n + D_n$ converges in distribution to $F$.
2. (Multiplying) If $C_n$ converges in probability to $1$, then $C_nW_n$ converges in distribution to $F$.
3. (Changing by sequences) If $(a_n)$ is a sequence converging to $1$ and $(b_n)$ is a sequence converging to $0$, then $a_nW_n + b_n$ converges in distribution to $F$.
4. (Random variables that rarely differ) If the sequence with $n$th term $P_n(W_n \ne W'_n)$ converges to $0$, then $W'_n$ converges in distribution to $F$.
5. (Probability of large values)
   - (i) For every positive real $\varepsilon$ there are a positive real $A$ and a natural number $N$ such that $P_n(|W_n| > A) < \varepsilon$ for all natural numbers $n \ge N$.
   - (ii) If $D_n$ converges in probability to $0$, then $D_nW_n$ converges in probability to $0$.
:::

## 직관

분포수렴은 문턱 $t$를 넘지 않을 확률에 관한 말입니다. $W_n$에 아주 작은 $D_n$을 더하면 문턱 가까이에 있던 값만 문턱을 넘거나 도로 돌아옵니다. 줄을 서서 키를 재는데 자가 조금 흔들린다고 합시다. 기준선보다 훨씬 크거나 훨씬 작은 사람의 판정은 바뀌지 않고, 기준선에 거의 닿은 사람의 판정만 바뀔 수 있습니다. $F$가 연속이므로 $n$이 크면 기준선 가까운 좁은 띠에 든 값의 확률이 작고, 그래서 판정이 바뀔 확률도 작습니다.

곱하기는 더하기로 옮깁니다. $C_nW_n$은 $W_n$에 $(C_n - 1)W_n$을 더한 것입니다. $C_n - 1$은 작지만 $W_n$이 크면 곱은 작지 않을 수 있습니다. 이것을 막는 것이 (5)의 (i)입니다. $F$가 양 끝에서 $0$과 $1$로 가므로, $n$이 충분히 크면 $W_n$이 정해진 범위 $[-A, A]$를 벗어날 확률은 $n$에 관계없이 작습니다. 범위를 하나만 잡아도 충분하다는 것이 요점입니다.

이 정리는 표준화에 쓰는 수를 조금 바꾸어도 되는 까닭을 말해 줍니다. $\sqrt{n}$으로 나누든 $\sqrt{n + 1}$로 나누든, 분산을 정확한 값으로 쓰든 그 값으로 확률수렴하는 어림으로 쓰든 극한은 같습니다.

## 증명

:::idea
(1)은 $\{W_n + D_n \le t\}$를 $\{W_n \le t + \delta\}$와 $\{|D_n| \ge \delta\}$로 덮고, 아래쪽은 $t - \delta$로 같은 일을 한다. $\delta$는 $F$의 연속으로 정한다. (5)의 (i)은 $F$의 양 끝의 극한에서, (ii)는 (i)에서 나온다. (2)는 $C_nW_n = W_n + (C_n - 1)W_n$, (4)는 $W'_n = W_n + (W'_n - W_n)$으로 (1)에 옮긴다.
:::

:::hint
$W_n(\omega) + D_n(\omega) \le t$이고 $|D_n(\omega)| < \delta$이면 $W_n(\omega)$에 대해 무엇을 말할 수 있나요?
:::

:::hint
(2)에서 $(C_n - 1)W_n$이 $0$으로 확률수렴한다는 것을 보이려면 $W_n$이 너무 크지 않다는 것이 필요합니다. $|W_n| \le A$이고 $|C_n - 1| < \eta/A$이면 곱은 얼마보다 작은가요?
:::

:::proof
[[properties-of-probability|확률의 기본 성질]]의 (1)은 $A \subseteq B$이면 $P(A) \le P(B)$라는 것이고, (4)에서 $P(A \cup B) \le P(A) + P(B)$이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. $\varepsilon$은 주어진 양의 실수이다.

**1의 증명.** 실수 $t$를 정하자. $F$가 $t$에서 연속이므로 [[continuous-function|연속함수]]의 정의에 의해 양의 실수 $\delta$가 있어 $|x - t| \le \delta$인 모든 $x$에서 $|F(x) - F(t)| < \varepsilon/3$이다(정의의 $\delta$의 절반을 잡으면 된다).

$W_n(\omega) + D_n(\omega) \le t$이고 $|D_n(\omega)| < \delta$이면 $W_n(\omega) \le t - D_n(\omega) < t + \delta$이다. $W_n(\omega) \le t - \delta$이고 $|D_n(\omega)| < \delta$이면 $W_n(\omega) + D_n(\omega) < t$이다. 따라서
$$
\begin{aligned}
&P_n(W_n + D_n \le t) \\
&\quad \le P_n(W_n \le t + \delta) \\
&\qquad + P_n(|D_n| \ge \delta), \\
&P_n(W_n + D_n \le t) \\
&\quad \ge P_n(W_n \le t - \delta) \\
&\qquad - P_n(|D_n| \ge \delta)
\end{aligned}
$$
이다. 분포수렴과 확률수렴에 의해 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서
$$
\begin{aligned}
P_n(W_n \le t + \delta) &< F(t + \delta) + \varepsilon/3, \\
P_n(W_n \le t - \delta) &> F(t - \delta) - \varepsilon/3, \\
P_n(|D_n| \ge \delta) &< \varepsilon/3
\end{aligned}
$$
이다. $\delta$를 잡은 방법에 의해 그런 $n$에서 $F(t) - \varepsilon < P_n(W_n + D_n \le t) < F(t) + \varepsilon$이다. $t$는 아무 실수였으므로 $W_n + D_n$은 $F$로 분포수렴한다.

**5의 증명.** (i) $F$가 $-\infty$에서 $0$으로, $\infty$에서 $1$로 수렴하므로 [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 양의 실수 $A$가 있어 $F(-A) < \varepsilon/4$이고 $1 - F(A) < \varepsilon/4$이다. $\{|W_n| > A\}$는 만나지 않는 두 사건 $\{W_n < -A\}$와 $\{W_n > A\}$의 합집합이므로
$$
\begin{aligned}
P_n(|W_n| > A) &= P_n(W_n < -A) \\
&\quad + P_n(W_n > A)
\end{aligned}
$$
이다. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)과 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 오른쪽의 수열은 $F(-A) + 1 - F(A)$로 수렴하고, 이 수는 $\varepsilon/2$보다 작다. 따라서 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 $P_n(|W_n| > A) < \varepsilon$이다.

(ii) $\eta$를 양의 실수라 하자. (i)을 $\varepsilon/2$에 써서 $A$와 $N_1$을 잡는다. $|W_n(\omega)| \le A$이고 $|D_n(\omega)| < \eta/A$이면 $|D_n(\omega)W_n(\omega)| \le |D_n(\omega)|\,A < \eta$이므로
$$
\begin{aligned}
&P_n(|D_nW_n| \ge \eta) \\
&\quad \le P_n(|W_n| > A) \\
&\qquad + P_n(|D_n| \ge \eta/A)
\end{aligned}
$$
이다. $\eta/A$는 $n$과 무관한 양의 실수이므로 자연수 $N_2$가 있어 $N_2$ 이상인 모든 $n$에서 둘째 항이 $\varepsilon/2$보다 작다. $n$이 $N_1$과 $N_2$ 이상이면 왼쪽은 $\varepsilon$보다 작다. 따라서 $D_nW_n$은 $0$으로 확률수렴한다.

**2의 증명.** [[convergence-in-probability|확률수렴]]의 (1)의 (iii)에 의해 $C_n - 1$은 $0$으로 확률수렴하므로, (5)의 (ii)에 의해 $(C_n - 1)W_n$도 그렇다. $C_nW_n = W_n + (C_n - 1)W_n$이므로 (1)에 의해 $C_nW_n$은 $F$로 분포수렴한다.

**3의 증명.** 확률수렴의 (1)의 (iv)에 의해 값이 $a_n$인 상수 확률변수는 $1$로, 값이 $b_n$인 상수 확률변수는 $0$으로 확률수렴한다. (2)에 의해 $a_nW_n$은 $F$로 분포수렴하고, 이것에 (1)을 쓰면 $a_nW_n + b_n$은 $F$로 분포수렴한다.

**4의 증명.** $W'_n - W_n$이 $0$이 아닌 것은 정확히 $W_n \ne W'_n$일 때이다. 확률수렴의 (1)의 (vi)에 의해 $W'_n - W_n$은 $0$으로 확률수렴하고, $W'_n = W_n + (W'_n - W_n)$이므로 (1)을 쓰면 된다.
:::

## 예시와 반례

:::example[$\sqrt{m}$ 대신 $\sqrt{m + 1}$로 나누기]
자연수 $m$마다 $T_m$을 서로 독립인 공정한 부호 $m$개의 합이라 합시다. [[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $T_m/\sqrt{m}$은 $\Phi$로 분포수렴합니다. $a_m = \sqrt{m}/\sqrt{m + 1}$로 두면 $a_m^2 = m/(m + 1) = 1 - \tfrac{1}{m+1}$이 $1$로 수렴하고, $a_m^2 \le a_m \le 1$이므로 $a_m$도 $1$로 수렴합니다. (3)에 의해 $T_m/\sqrt{m + 1} = a_m \cdot T_m/\sqrt{m}$도 $\Phi$로 분포수렴합니다. $b_m = 5/\sqrt{m}$도 $0$으로 수렴하므로 $(T_m + 5)/\sqrt{m}$도 그렇습니다.
:::

:::counterexample[$1$로 확률수렴하는 확률변수를 더하면]
$W_n$이 $\Phi$로 분포수렴하고 $D_n$이 값이 $1$인 상수이면 $D_n$은 $0$이 아니라 $1$로 확률수렴합니다. $P_n(W_n + 1 \le t) = P_n(W_n \le t - 1)$이므로 $W_n + 1$은 $t$에서의 값이 $\Phi(t - 1)$인 함수로 분포수렴합니다. $t = 0$에서 이 값은 $\Phi(-1)$이고 $\Phi(0) = \tfrac12$보다 작으므로 $\Phi$와 다른 함수입니다.
:::

:::counterexample[분포수렴하는 두 열의 합]
$W_n$이 $\Phi$로 분포수렴하면 $-W_n$도 $\Phi$로 분포수렴합니다. $P_n(-W_n \le t) = P_n(W_n \ge -t)$의 극한이 $1 - \Phi(-t) = \Phi(t)$이기 때문입니다. 그런데 두 열의 합 $W_n + (-W_n)$은 값이 $0$인 상수이고, $W_n + W_n = 2W_n$은 $t$에서의 값이 $\Phi(t/2)$인 함수로 분포수렴합니다. 더하는 두 열의 분포는 두 경우에 모두 $\Phi$로 수렴하는데 합의 행동은 다릅니다. 각각의 분포수렴만으로는 합의 분포수렴이 정해지지 않습니다. (1)은 더하는 쪽이 $0$으로 확률수렴할 때의 말입니다.
:::

## 확인 질문

:::check[$W_n$이 $\Phi$로 분포수렴할 때 $P_n\bigl(W_n + 3/\sqrt{n} \le 1\bigr)$의 수열의 극한은 무엇인가?]
$3/\sqrt{n}$은 $0$으로 수렴하므로 (3)을 $a_n = 1$, $b_n = 3/\sqrt{n}$에 쓰면 $W_n + 3/\sqrt{n}$은 $\Phi$로 분포수렴합니다. 극한은 $\Phi(1)$입니다.
:::

:::check[(2)에서 $C_n$과 $W_n$이 독립이라는 가정이 필요한가?]
필요하지 않습니다. 증명은 $|C_n - 1|$이 클 확률과 $|W_n|$이 클 확률을 더했을 뿐이고, 합집합의 확률이 확률의 합 이하라는 것은 두 사건이 독립이 아니어도 성립합니다. 같은 자료로 셈한 평균과 분산의 어림을 함께 쓸 때 이 점이 중요합니다.
:::
