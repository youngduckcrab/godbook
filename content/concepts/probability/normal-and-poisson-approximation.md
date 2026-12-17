---
title: 포아송 근사와 정규 밀도 어림의 비교
title_en: Poisson Approximation Compared with the Normal Density Approximation
aliases: [포아송 근사와 정규 근사, 이항확률의 두 어림, Poisson versus normal approximation, normal and Poisson approximation of binomial probabilities]
kind: proposition
field: probability
msc: ["60F05", "60E05"]
level: undergrad
summary: np = λ 를 고정하고 n 을 키우면 이항확률은 포아송 값 ψ_λ(k) 로 가지만, 국소 극한 정리의 어림 φ(x_k)/√(npq) 는 φ((k − λ)/√λ)/√λ 로 가고 λ = 1, k = 0 에서 두 극한은 다르다. np = λ 이면 국소 극한 정리의 오차 어림이 1/(6λ) 보다 작아지지 않는다는 것과, n = 1000, p = 1/100 에서 그 정리가 쓰이는 범위를 보이고, 세 가지 n, p 에서 두 어림을 실제 값과 견준다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, natural-logarithm, floor-function, exponential-function, laws-of-exponential-function, definition-of-pi, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, limit-of-absolute-value-and-square-root, tail-of-a-sequence, factorial-from-zero, binomial-distribution, poisson-distribution, standard-normal-density, local-de-moivre-laplace-theorem]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1절 Important Distributions, Poisson Distribution 소절 (p.187–189, prob.txt 줄 9489–9580), Example 5.3 과 Table 5.1 (p.189–190, 줄 9581–9628), 5.1절 Example 5.4 (p.191, 줄 9631–9648), 5.1절 연습문제 15 (p.199, 줄 10026–10027), 6.2절 Variance of Discrete Random Variables 의 Poisson Distribution 소절 (p.263, 줄 13263–13272)"
    checked: original
    note: "출처는 np = λ 로 두고 n 이 클 때 b(n, p, k) 가 λ^k e^{−λ}/k! 에 가깝다는 것을 이웃한 두 값의 비로 보이고(p.188–189), 포아송분포는 n 과 p 가 각각 크고 작을 때 이항분포의 어림으로 쓰인다고 적는다('when the parameters n and p are large and small, respectively', p.189). Example 5.3 과 Table 5.1(p.190)은 λ = .1, 1, 10 의 포아송 값과 이항 값(n = 100, p = .001; n = 100, p = .01; n = 1000, p = .01)을 넷째 자리로 늘어놓는다. 표의 80칸을 다시 계산하면 포아송 칸은 모두 넷째 자리로 반올림한 값과 같고, 이항 칸 가운데 넷은 다르다: n = 100, p = .001 의 j = 1 은 표에 .0905, 계산하면 0.090570…; j = 3 은 표에 .0002, 계산하면 0.000147…; n = 1000, p = .01 의 j = 5 는 표에 .0374, 계산하면 0.037453…; j = 21 은 표에 .0009, 계산하면 0.000845…. 예시 '$n = 1000$, $p = 1/100$의 표'와 '$n = 100$, $p = 1/100$의 표', 반례 '식자공의 예에서 정규 밀도 어림'은 Table 5.1 의 세 열과 같은 n, p 이고, 이 항목은 정규 밀도 어림의 값을 더해 견준다. 확인 질문 '$\\lambda = 1$, $k = 1$이면 (1)의 극한과 포아송 값은 각각 얼마인가?'의 포아송 값과 n = 100 의 실제 값은 Table 5.1 의 λ = 1 열 j = 1 칸 .3679, .3697 이다. 확인 질문 '$\\lambda = 4$이면 (3)에서 $2|x_k| \\le s$를 만족할 수 있는 정수 $k$는 무엇인가?'의 λ = 4 는 출처 Example 5.4(p.191)가 n = 400, p = 1/100 의 폭탄 예에서 쓰는 λ 이다. 연습문제 15(p.199)는 n, p, k 를 받아 b(n, p, k) 와 그 포아송 근사를 출력하는 프로그램을 쓰라고 묻는다. 6.2절(p.263)은 n 이 커지고 np 가 λ 로 고정되면 npq = λq 가 λ 로 간다고 적어 포아송분포의 분산이 λ 임을 짐작하는데, (3)의 s² = λq < λ 는 같은 식이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 비교 예의 수치와 가정을 만족하는 k 의 범위를 다시 계산"
updated: 2026-12-17
---

:::statement
이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 포아송분포 $\psi_\lambda$는 [[poisson-distribution|포아송분포와 이항분포의 극한]]의 것이며, 표준정규 밀도함수 $\varphi(x)$는 [[standard-normal-density|표준정규 밀도함수]]의 것이다. 수열과 그 극한은 [[sequence|수열]]과 [[limit-of-sequence|수열의 극한]]의 것이다.

$\lambda$를 양의 실수, $k$를 $0$ 이상인 정수라 하자. $\lambda < n$인 자연수 $n$에서 $p = \lambda/n$은 $0 < p < 1$이고 $np\,(1 - p) = \lambda(1 - \lambda/n) > 0$이다. 그런 $n$에서
$$
t_n = \sqrt{\lambda\Bigl(1 - \frac{\lambda}{n}\Bigr)}, \qquad y_n = \frac{k - \lambda}{t_n}
$$
으로 둔다. $t_n$과 $y_n$은 $p = \lambda/n$일 때 [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]의 $s$와 $x_k$이고, 이 항목에서만 쓰는 이름이다.

1. ($np$를 고정한 정규 밀도 어림의 극한) 수열 $(c_n)$이 $\lambda < n$인 모든 자연수 $n$에서 $c_n = \varphi(y_n)/t_n$을 만족하면, $(c_n)$은
   $$
   \frac{1}{\sqrt\lambda}\,\varphi\Bigl(\frac{k - \lambda}{\sqrt\lambda}\Bigr)
   $$
   로 수렴한다. $\lambda \le n$이고 $k \le n$인 $n$에서의 $b_{n,\lambda/n}(k)$로 이루어진 수열은 [[poisson-distribution|포아송분포와 이항분포의 극한]]의 (2)에 의해 $\psi_\lambda(k)$로 수렴한다.
2. (두 극한이 다른 경우) $\lambda = 1$, $k = 0$이면 (1)의 극한은 $\varphi(-1)$이고 $\varphi(-1) < \psi_1(0) = \exp(-1)$이다. 따라서 모든 자연수 $n$에서 $a_n = b_{n,1/n}(0)$이고 $1 < n$인 모든 $n$에서 $c_n = \varphi(y_n)/t_n$인 수열에 대하여, $(a_n - c_n)$은 양수 $\exp(-1) - \varphi(-1)$로 수렴하고 $0$으로 수렴하지 않는다.
3. (국소 극한 정리의 가정과 어림) $p$가 $0 < p < 1$이고 $np = \lambda$인 자연수 $n$에서, 국소 극한 정리의 $s$, $x_k$에 대하여 $s^2 < \lambda$이다. 따라서 그 정리의 (1)의 오른쪽은 $1/(6\lambda)$보다 크고, $2|x_k| \le s$인 정수 $k$는 $|k - \lambda| < \lambda/2$를 만족한다.
4. ($n = 1000$, $p = 1/100$) $npq = 99/10$이다. $2|x_k| \le s$인 정수 $k$는 정확히 $6, 7, \dots, 14$이고,
   $$
   \Bigl|\ln\frac{s\,b_{1000,1/100}(10)}{\varphi(0)}\Bigr| \le \frac{5}{297}
   $$
   이다.
:::

:::english
The binomial distribution $b_{n,p}$, the Poisson distribution $\psi_\lambda$, the standard normal density $\varphi(x)$, sequences and their limits are as in their entries.

Let $\lambda$ be a positive real number and $k$ a nonnegative integer. For a natural number $n$ with $\lambda < n$, $p = \lambda/n$ satisfies $0 < p < 1$ and $np\,(1 - p) = \lambda(1 - \lambda/n) > 0$. For such $n$ put
$$
t_n = \sqrt{\lambda\Bigl(1 - \frac{\lambda}{n}\Bigr)}, \qquad y_n = \frac{k - \lambda}{t_n}.
$$
These are the $s$ and $x_k$ of the local de Moivre–Laplace theorem for $p = \lambda/n$; the names are used only in this entry.

1. (Limit of the normal density approximation with $np$ fixed) If a sequence $(c_n)$ satisfies $c_n = \varphi(y_n)/t_n$ for every natural number $n$ with $\lambda < n$, then $(c_n)$ converges to
   $$
   \frac{1}{\sqrt\lambda}\,\varphi\Bigl(\frac{k - \lambda}{\sqrt\lambda}\Bigr).
   $$
   The sequence formed by $b_{n,\lambda/n}(k)$ for $n$ with $\lambda \le n$ and $k \le n$ converges to $\psi_\lambda(k)$ by (2) of the entry on the Poisson distribution.
2. (A case where the two limits differ) If $\lambda = 1$ and $k = 0$, the limit in (1) is $\varphi(-1)$, and $\varphi(-1) < \psi_1(0) = \exp(-1)$. Hence for sequences with $a_n = b_{n,1/n}(0)$ for every natural number $n$ and $c_n = \varphi(y_n)/t_n$ for every $n > 1$, the sequence $(a_n - c_n)$ converges to the positive number $\exp(-1) - \varphi(-1)$ and not to $0$.
3. (Hypothesis and bound of the local theorem) For a natural number $n$ and $0 < p < 1$ with $np = \lambda$, the $s$ and $x_k$ of the local theorem satisfy $s^2 < \lambda$. Hence the right-hand side of (1) of that theorem exceeds $1/(6\lambda)$, and every integer $k$ with $2|x_k| \le s$ satisfies $|k - \lambda| < \lambda/2$.
4. ($n = 1000$, $p = 1/100$) $npq = 99/10$. The integers $k$ with $2|x_k| \le s$ are exactly $6, 7, \dots, 14$, and
   $$
   \Bigl|\ln\frac{s\,b_{1000,1/100}(10)}{\varphi(0)}\Bigr| \le \frac{5}{297}.
   $$
:::

## 직관

이항확률을 어림하는 두 극한 정리는 $n$을 키우는 방식이 다릅니다. [[poisson-distribution|포아송분포와 이항분포의 극한]]은 $np = \lambda$를 고정하고 $p = \lambda/n$을 줄입니다. 그래서 기댓값 $\lambda$ 근처의 몇 안 되는 $k$에 확률이 모여 있고, 막대의 개수가 늘어도 그 모양은 $\psi_\lambda$라는 한 분포로 굳어집니다. [[local-de-moivre-laplace-theorem|드무아브르–라플라스 국소 극한 정리]]는 $p$를 고정합니다. 그러면 $\sqrt{npq}$가 끝없이 커지고, 그 정리의 (2)에 의해 $|k - np| \le A\sqrt{npq}$인 $k$에서 $\sqrt{npq}\,b(k)$와 $\varphi(x_k)$의 비가 $1$에 가까워집니다.

$np$를 고정하면 $\sqrt{npq}$는 $\sqrt\lambda$보다 작은 채로 남습니다. 이때 정규 밀도 어림 $\varphi(x_k)/\sqrt{npq}$는 (1)의 극한으로 가는데, (2)가 보이듯 그 극한이 이항확률의 극한 $\psi_\lambda(k)$와 다를 수 있습니다. (3)은 이때 국소 극한 정리의 오차 어림이 $1/(6\lambda)$보다 크게 남는다는 것을 보입니다. 반대로 $p$를 고정하면 $np$가 끝없이 커지므로 포아송분포의 극한 정리가 다루는 경우가 아닙니다. 어느 어림이 실제 값에 더 가까운지는 $n$, $p$, $k$마다 계산으로 견줄 일이고, 아래 예시가 그 계산입니다.

## 증명

:::idea
(1)은 $t_n \to \sqrt\lambda$와 $\varphi$의 립시츠 부등식으로 극한을 계산한다. (2)는 $\exp(1/2) < 2 < \sqrt{2\pi}$로 두 극한을 비교한다. (3)과 (4)는 $s^2 = \lambda q$를 국소 극한 정리의 식에 넣는다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이고, 수열의 극한의 계산은 [[basic-limits]], [[limit-of-sum-and-product|합과 곱의 극한]], [[limit-of-absolute-value-and-square-root|절댓값과 제곱근의 극한]], [[tail-of-a-sequence|수열의 꼬리]]로 한다.

**(1)의 증명.** $K = \lfloor \lambda \rfloor + 1$로 두면, [[floor-function|바닥 함수]]의 (1)에 의해 $0 \le \lfloor\lambda\rfloor$이고 $\lambda < K$이므로 $K$는 자연수이고, 모든 자연수 $j$에서 $\lambda < j + K$이다. 자연수 $j$마다 $n = j + K$로 두고 $d_j = c_{j+K}$라 하면 $(d_j)$는 $(c_n)$의 $K$-꼬리이고 $d_j = \varphi(y_{j+K})/t_{j+K}$이다.

[[basic-limits]]의 (2)와 [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 $j$번째 항이 $(j + K)^{-1}$인 수열은 $0$으로 수렴한다. 합과 곱의 극한의 (5)에 의해 $\lambda\bigl(1 - \lambda (j + K)^{-1}\bigr)$은 $\lambda$로 수렴하고, 이 항들은 양수이므로 제곱근의 극한의 (2)에 의해 $t_{j+K}$는 $\sqrt\lambda$로 수렴한다. $t_{j+K} \ne 0$이고 $\sqrt\lambda \ne 0$이므로 합과 곱의 극한의 (4)에 의해 $t_{j+K}^{-1}$은 $1/\sqrt\lambda$로 수렴하고, 그 (5)에 의해 $y_{j+K} = (k - \lambda)\,t_{j+K}^{-1}$은 $y = (k - \lambda)/\sqrt\lambda$로 수렴한다.

$\varphi(y_{j+K})$가 $\varphi(y)$로 수렴함을 보인다. $\varepsilon$을 양의 실수라 하면 자연수 $M$이 있어 $j \ge M$인 모든 $j$에서 $|y_{j+K} - y| < \varepsilon\sqrt{2\pi}$이고, [[standard-normal-density|표준정규 밀도함수]]의 (4)의 립시츠 부등식에 의해
$$
|\varphi(y_{j+K}) - \varphi(y)| \le \frac{|y_{j+K} - y|}{\sqrt{2\pi}} < \varepsilon
$$
이다. 합과 곱의 극한의 (3)에 의해 $(d_j)$는 $\varphi(y)/\sqrt\lambda$로 수렴하고, 수열의 꼬리의 (1)에 의해 $(c_n)$도 그 수로 수렴한다. 마지막 문장은 포아송분포 항목의 (2)이다.

**(2)의 증명.** $\lambda = 1$, $k = 0$이면 $\sqrt1 = 1$이므로 (1)의 극한은 $\varphi(-1)$이다. [[factorial-from-zero|0부터의 계승]]의 $0! = 1$과 $1^0 = 1$에 의해 $\psi_1(0) = \exp(-1)$이다.

[[definition-of-pi]]의 (4)에 의해 $2 < \pi$이므로 $4 < 2\pi$이고, [[square-root-exists]]의 (2)에 의해 $2 < \sqrt{2\pi}$이다. [[laws-of-exponential-function|지수함수의 성질]]의 (4)를 $x = 1/2$에 쓰면 $x \ne 0$이므로 $\exp(1/2) < (1 - 1/2)^{-1} = 2$이다. 따라서
$$
\begin{aligned}
\varphi(-1) &= \frac{\exp(-1/2)}{\sqrt{2\pi}} < \frac{\exp(-1/2)}{2} \\
&< \frac{\exp(-1/2)}{\exp(1/2)} = \exp(-1)
\end{aligned}
$$
이다. 마지막 등식은 지수함수의 성질의 (2)이고, 두 부등식은 $0 < \exp(-1/2)$([[exponential-function]]의 (1))와 역수의 순서이다.

모든 자연수 $n$에서 $0 \le 1/n \le 1$이고 $0 \le n$이므로 $a_n = b_{n,1/n}(0)$이 정해지고, $k = 0 \le n$, $\lambda = 1 \le n$이므로 포아송분포 항목의 (2)에 의해 $(a_n)$은 $\exp(-1)$로 수렴한다. (1)에 의해 $(c_n)$은 $\varphi(-1)$로 수렴하므로, 합과 곱의 극한의 (2)에 의해 $(a_n - c_n)$은 $\exp(-1) - \varphi(-1) > 0$으로 수렴한다. [[limit-is-unique|극한의 유일성]]에 의해 이 수열은 $0$으로 수렴하지 않는다.

**(3)의 증명.** $0 < p < 1$이므로 $0 < q < 1$이고, $s^2 = npq = \lambda q < \lambda$이다. 국소 극한 정리의 (1)의 오른쪽은 $1/(6s^2)$ 이상이고 $1/(6s^2) > 1/(6\lambda)$이다. $2|x_k| \le s$이면 $|k - \lambda| = |x_k|\,s \le s^2/2 < \lambda/2$이다.

**(4)의 증명.** $np = 10$, $npq = 10 \cdot 99/100 = 99/10$이다. $s > 0$이므로 $2|x_k| \le s$인 것은 정확히 $|k - 10| \le s^2/2 = 99/20$일 때이다. $4 < 99/20 < 5$이므로 이것은 정수 $k$에서 정확히 $|k - 10| \le 4$, 곧 $6 \le k \le 14$일 때이다. $k = 10$이면 $x_{10} = 0$이어서 $2|x_{10}| \le s$이므로 국소 극한 정리의 (1)을 쓸 수 있고, 그 오른쪽은 $1/(6 \cdot 99/10) = 10/594 = 5/297$이다.
:::

## 예시와 반례

:::example[$n = 1000$, $p = 1/100$의 표]
$\lambda = 10$, $s = \sqrt{9.9} = 3.1464\ldots$입니다. 실제 값 $b_{1000,1/100}(k)$, 포아송 근사 $\psi_{10}(k)$, 정규 밀도 어림 $\varphi(x_k)/s$를 계산하면 다음과 같습니다.

| $k$ | 실제 값 | $\psi_{10}(k)$ | $\varphi(x_k)/s$ |
|---|---|---|---|
| $5$ | $0.037453$ | $0.037833$ | $0.035871$ |
| $8$ | $0.112824$ | $0.112599$ | $0.103599$ |
| $10$ | $0.125740$ | $0.125110$ | $0.126792$ |
| $12$ | $0.095162$ | $0.094780$ | $0.103599$ |
| $15$ | $0.034542$ | $0.034718$ | $0.035871$ |

$k = 0, 1, \dots, 25$를 모두 계산해 보면, 이 $n$, $p$에서는 그 모든 $k$에서 포아송 근사가 실제 값에 더 가깝습니다. 정규 밀도 어림은 $\varphi$가 짝함수라 $k = 8$과 $k = 12$에서 같은 값을 주지만, 실제 확률은 $10$의 양쪽에서 대칭이 아닙니다. (4)가 보장하는 것은 $k = 10$에서 비의 로그의 절댓값이 $5/297 = 0.0168\ldots$ 이하라는 것이고, 실제 비의 로그는 $\ln(0.125740/0.126792) = -0.0083\ldots$입니다.
:::

:::example[$n = 100$, $p = 1/100$의 표]
$\lambda = 1$, $s = \sqrt{0.99} = 0.99498\ldots$입니다.

| $k$ | 실제 값 | $\psi_1(k)$ | $\varphi(x_k)/s$ |
|---|---|---|---|
| $0$ | $0.366032$ | $0.367879$ | $0.241965$ |
| $1$ | $0.369730$ | $0.367879$ | $0.400952$ |
| $2$ | $0.184865$ | $0.183940$ | $0.241965$ |
| $3$ | $0.060999$ | $0.061313$ | $0.053178$ |

$k = 0$의 정규 밀도 어림 $0.2419\ldots$은 (2)의 극한 $\varphi(-1) = 0.24197\ldots$에 가깝고, 실제 값과 포아송 값 $\exp(-1) = 0.36787\ldots$과는 멉니다. 이 $n$, $p$에서 국소 극한 정리의 (1)의 가정 $2|x_k| \le s$를 만족하는 정수는 $k = 1$뿐입니다($s^2/2 = 0.495$).
:::

:::counterexample[식자공의 예에서 정규 밀도 어림]
Grinstead 와 Snell 의 식자공 예는 $n = 100$, $p = 1/1000$이고 $\lambda = 0.1$입니다. $s = \sqrt{0.0999} = 0.31606\ldots$이므로 $k = 0$의 정규 밀도 어림은 $\varphi(-0.1/s)/s = 1.2005\ldots$이어서 $1$보다 크고, 확률의 어림이 되지 못합니다. 실제 값은 $b_{100,1/1000}(0) = 0.904792\ldots$, 포아송 값은 $\psi_{0.1}(0) = \exp(-0.1) = 0.904837\ldots$입니다. 이때 $s^2/2 = 0.04995$이고 $|0 - 0.1| > 0.04995$이므로 국소 극한 정리의 (1)의 가정을 어깁니다.
:::

## 역사와 맥락

Grinstead 와 Snell 은 포아송분포를 $n$이 크고 $p$가 작을 때의 이항분포의 어림으로 소개하고, 그 비교를 표로 보입니다. 드무아브르–라플라스 정리는 $p$를 고정하는 다른 극한입니다. 이 항목은 그 둘을 같은 $n$, $p$에서 나란히 계산합니다.

## 확인 질문

:::check[$\lambda = 4$이면 (3)에서 $2|x_k| \le s$를 만족할 수 있는 정수 $k$는 무엇인가?]
(3)에 의해 $|k - 4| < 2$이므로 $k = 3, 4, 5$뿐입니다. $s^2 = 4q$이므로 조건은 $|k - 4| \le 2q$입니다. $k = 4$는 늘 만족하고, $k = 3$과 $k = 5$는 $q \ge 1/2$, 곧 $p = 4/n \le 1/2$인 $n \ge 8$에서 만족합니다.
:::

:::check[$\lambda = 1$, $k = 1$이면 (1)의 극한과 포아송 값은 각각 얼마인가?]
(1)의 극한은 $\varphi(0) = 1/\sqrt{2\pi} = 0.39894\ldots$이고 포아송 값은 $\psi_1(1) = \exp(-1) = 0.36787\ldots$입니다. 이 경우에는 정규 밀도 쪽 극한이 더 큽니다. 위 예시의 $n = 100$에서 실제 값 $0.369730$은 포아송 값에 더 가깝습니다.
:::
