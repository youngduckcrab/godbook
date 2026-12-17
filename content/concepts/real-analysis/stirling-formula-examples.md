---
title: 스털링 공식의 계산 예
title_en: Examples of Stirling's Formula
aliases: [스털링 근사의 예, 10! 의 스털링 근사, Stirling approximation examples]
kind: proposition
field: real-analysis
msc: ["41A60", "05A10"]
level: undergrad
summary: 스털링 공식의 비의 어림으로 구체적인 수를 따진다. e/√(2π) 는 14/13 과 12/11 사이에 있고, 10! 과 그 스털링 근사의 비는 122/121 과 120/119 사이에 있다. 근사의 상대 오차가 1% 보다 작은 것은 정확히 n ≥ 9 일 때이고, 차 n! − √(2πn)(n/e)ⁿ 은 (n − 1)!/14 보다 커서 위로 유계가 아니다. 중심 이항계수의 비 √(nπ) C(2n, n)/4ⁿ 은 exp(θ₂ₙ − 2θₙ) 이어서 월리스 어림보다 좁게 끼워진다.
requires: [natural-numbers-are-infinite, factorial, factorial-from-zero, binomial-coefficient, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, archimedean-property, definition-of-pi, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, stirling-sequence, stirling-constant, stirling-formula, central-binomial-coefficient-and-wallis]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1 Permutations, Table 3.4 와 그 뒤 문단, p.81; 3.1절 연습문제 9, p.89; 3.2 Combinations, Figure 3.3 Pascal's triangle, p.94 (prob.txt 4800–4803줄)과 연습문제 14, p.115; 9.1 Bernoulli Trials, Theorem 9.1 뒤의 x = 0 인 경우, p.328–329 (16603–16626줄)"
    checked: original
    note: "출처의 Table 3.4 'Stirling approximations to the factorial function' 은 n = 1 부터 10 까지 n!, 근사값 nⁿe^{−n}√(2πn), 그 비를 적는다(p.81). 이 항목의 예시의 표는 같은 세 열을 다시 계산한 것이다. 출처의 비의 열은 소수 셋째 자리까지 버림한 값과 맞는다(n = 5, 6, 7 의 1.016, 1.013, 1.011 은 1.01678…, 1.01397…, 1.01196… 이다). 근사값의 열은 n = 10 에서 3598696.619 로 적혀 있으나 다시 계산하면 3598695.618… 이다. 출처는 표 아래에서 비는 1 에 가까워지지만 정확한 값과 근사의 차는 커지고 n 이 커지면 무한대로 간다고 적는다(p.81). 이 항목의 (4)가 그 차의 아래 어림 (n − 1)!/14 이다. 3.1절 연습문제 9(p.89)는 부등식 √(2πn)(n/e)ⁿ e^{1/(12n+1)} < n! < √(2πn)(n/e)ⁿ e^{1/(12n)} 을 n = 1 부터 9 까지 컴퓨터로 확인하게 한다. 이 항목의 예시 '$n = 1$부터 $10$까지의 표' 는 같은 부등식에서 나온 비 R_n 의 범위를 n = 1 부터 10 까지 확인한 것이다. 출처의 3.2절 연습문제 14 는 스털링 공식으로 b(2n, .5, n) ∼ 1/√(πn) 을 보이고 n = 10 부터 25 까지 정확한 값과 비교하게 한다(p.115). 이 항목의 (5)는 같은 수 b(2n, .5, n) = C(2n, n)/4ⁿ 에 스털링 공식의 θₙ 을 써서 √(nπ) 를 곱한 비를 양쪽에서 어림한 것이다. 예시 '$n = 5$에서 동전 열 번' 의 C(10, 5) = 252 는 3.2절 Figure 3.3 의 파스칼 삼각형(p.94)의 n = 10 인 줄에 있다. 9.1절(p.328–329)은 Theorem 9.1 의 x = 0 인 경우로 √(npq) b(n, p, np) 에 스털링 공식을 넣어 극한 1/√(2π) 를 얻는다. p = 1/2 이고 시행 횟수가 2n 이면 √(npq) b(n, p, np) 는 √(nπ)·C(2n, n)/4ⁿ 의 1/√(2π) 배이므로, (5)가 양쪽에서 어림하는 비와 같은 대상이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 스털링 상수 증명 통독, 계산 예의 수치와 분수 재계산"
updated: 2026-12-17
---

:::statement
계승 $n!$은 [[factorial|계승]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $(n/e)^n$과 $\theta_n$은 [[stirling-formula|스털링 공식]]의 것이다. 자연수 $n$마다
$$
P_n = \sqrt{2\pi n}\,(n/e)^n, \qquad R_n = \frac{n!}{P_n}
$$
으로 둔다. $P_n$은 양수이고 $R_n = \exp(\theta_n)$이다(스털링 공식의 (2), (3)).

다음이 성립한다.

1. ($n = 1$) $R_1 = e/\sqrt{2\pi}$이고
   $$
   \frac{14}{13} < \frac{e}{\sqrt{2\pi}} < \frac{12}{11}
   $$
   이다.
2. ($n = 10$) $10! = 3628800$이고
   $$
   \frac{122}{121} < R_{10} < \frac{120}{119}
   $$
   이다.
3. (상대 오차가 $1\%$보다 작은 $n$) 모든 자연수 $n$에서 $0 < n! - P_n$이다. 또 자연수 $n$에 대하여
   $$
   \frac{n! - P_n}{n!} < \frac{1}{100}
   $$
   인 것은 정확히 $n \ge 9$일 때이다.
4. (차는 끝없이 커진다) 모든 자연수 $n$에서
   $$
   n! - P_n > \frac{(n - 1)!}{14} \ge \frac{n - 1}{14}
   $$
   이다. 따라서 모든 실수 $M$에 대하여 $M < n! - P_n$인 자연수 $n$이 있다.
5. (중심 이항계수) 모든 자연수 $n$에서
   $$
   \begin{aligned}
   &\sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \\
   &\quad = \exp(\theta_{2n} - 2\theta_n)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\exp\Bigl(\frac{1}{24n + 1} - \frac{1}{6n}\Bigr) \\
   &\quad < \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \\
   &\quad < \exp\Bigl(\frac{1}{24n} - \frac{2}{12n + 1}\Bigr) < 1
   \end{aligned}
   $$
   이다. $n = 5$이면 왼쪽 끝은 $3539/3630$보다 크고, $3539/3630$은 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)의 아래 끝 $1/\sqrt{1 + \frac{1}{10}}$보다 크다.
:::

:::english
The factorial $n!$ is that of the entry on the factorial, and the binomial coefficient $C(n, k)$ is that of the entry on binomial coefficients. $(n/e)^n$ and $\theta_n$ are those of the entry on Stirling's formula. For each natural number $n$ put
$$
P_n = \sqrt{2\pi n}\,(n/e)^n, \qquad R_n = \frac{n!}{P_n}.
$$
$P_n$ is positive and $R_n = \exp(\theta_n)$ (statements (2) and (3) of Stirling's formula).

The following hold.

1. ($n = 1$) $R_1 = e/\sqrt{2\pi}$ and
   $$
   \frac{14}{13} < \frac{e}{\sqrt{2\pi}} < \frac{12}{11}.
   $$
2. ($n = 10$) $10! = 3628800$ and
   $$
   \frac{122}{121} < R_{10} < \frac{120}{119}.
   $$
3. (When the relative error is below $1\%$) For every natural number $n$, $0 < n! - P_n$. Moreover, for a natural number $n$,
   $$
   \frac{n! - P_n}{n!} < \frac{1}{100}
   $$
   holds exactly when $n \ge 9$.
4. (The difference grows without bound) For every natural number $n$,
   $$
   n! - P_n > \frac{(n - 1)!}{14} \ge \frac{n - 1}{14}.
   $$
   Hence for every real number $M$ there is a natural number $n$ with $M < n! - P_n$.
5. (Central binomial coefficient) For every natural number $n$,
   $$
   \begin{aligned}
   &\sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \\
   &\quad = \exp(\theta_{2n} - 2\theta_n)
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\exp\Bigl(\frac{1}{24n + 1} - \frac{1}{6n}\Bigr) \\
   &\quad < \sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \\
   &\quad < \exp\Bigl(\frac{1}{24n} - \frac{2}{12n + 1}\Bigr) < 1.
   \end{aligned}
   $$
   For $n = 5$ the left-hand bound exceeds $3539/3630$, and $3539/3630$ exceeds the lower bound $1/\sqrt{1 + \frac{1}{10}}$ of statement (1) of the entry on Wallis bounds for the central binomial coefficient.
:::

## 직관

[[stirling-formula|스털링 공식]]의 (3)은 비 $R_n = n!/P_n$이 $1 + 1/(12n + 1)$과 $1 + 1/(12n - 1)$ 사이에 있다고 말합니다. 두 끝이 모두 유리수이므로, 이 범위만으로 구체적인 물음에 계산기 없이 답할 수 있습니다. $n = 1$처럼 작은 $n$에서도 범위는 좁고, $n$이 커지면 $1/(12n)$ 정도의 폭으로 $1$에 다가갑니다.

비가 $1$에 다가간다고 차가 작아지는 것은 아닙니다. $n!$ 자체가 아주 빨리 커지므로, $n!$의 $1/(12n)$배 남짓인 차 $n! - P_n$도 함께 커집니다. (3)과 (4)는 이 두 가지를 나란히 보여 줍니다.

(5)는 스털링 공식을 세 번, 곧 $(2n)!$에 한 번, $n!$에 두 번 쓴 것입니다. $\sqrt{2\pi}$와 $(n/e)^n$의 거듭제곱이 모두 지워지고 오차의 지수 $\theta_{2n} - 2\theta_n$만 남습니다. $n$이 클 때 (5)의 왼쪽 끝은 $1$에서 대략 $1/(8n)$만큼 떨어져 있고, 월리스 적분에서 얻은 어림의 아래 끝은 대략 $1/(4n)$만큼 떨어져 있습니다. 이 항목은 $n = 5$에서 앞의 것이 더 좁다는 것을 증명합니다.

## 증명

:::proof
아래에서 $n$은 자연수이다. 실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다. [[stirling-formula|스털링 공식]]의 (2)의 증명에서 본 것처럼 $0 < P_n$이고, 같은 항목의 (1)에 의해 $n! = P_n\exp(\theta_n)$, 곧 $R_n = \exp(\theta_n)$이다. 같은 항목의 (3)에 의해
$$
1 + \frac{1}{12n + 1} < R_n < 1 + \frac{1}{12n - 1}
$$
이다. 이것을 (가)라 부른다.

**(1)의 증명.** $n = 1$이면 $1! = 1$이고 $(1/e)^1 = e^{-1}$, $\sqrt{2\pi \cdot 1} = \sqrt{2\pi}$이므로 $P_1 = \sqrt{2\pi}\,e^{-1}$이고 $R_1 = e/\sqrt{2\pi}$이다. (가)에 $n = 1$을 넣으면 $1 + 1/13 = 14/13$과 $1 + 1/11 = 12/11$ 사이에 있다.

**(2)의 증명.** [[factorial-from-zero|0부터의 계승]]의 (1)의 점화식으로 차례로 곱하면 $10! = 3628800$이다. (가)에 $n = 10$을 넣으면 $1 + 1/121 = 122/121$과 $1 + 1/119 = 120/119$ 사이에 있다.

**(3)의 증명.** (가)에 의해 $1 < R_n$이므로 $0 < 1 - R_n^{-1}$이고([[order-properties-of-reals]]의 (6)의 (ii)), $n! - P_n = n!(1 - R_n^{-1})$이며 $0 < n!$이므로 $0 < n! - P_n$이다. 또 $(n! - P_n)/n! = 1 - R_n^{-1}$이다.

$n \ge 9$이면: $1 - R_n^{-1} = (R_n - 1)R_n^{-1}$이고 $R_n^{-1} < 1$이므로 $1 - R_n^{-1} < R_n - 1$이다. (가)에 의해 $R_n - 1 < 1/(12n - 1)$이고 $12n - 1 \ge 107$이므로 $1/(12n - 1) \le 1/107 < 1/100$이다.

$n \le 8$이면: $12n + 1 \le 97$이므로 (가)에 의해 $R_n > 1 + 1/(12n + 1) \ge 1 + 1/97 = 98/97$이다. 따라서 $R_n^{-1} < 97/98$이고 $1 - R_n^{-1} > 1/98 > 1/100$이다. 그러므로 $(n! - P_n)/n! < 1/100$인 것은 정확히 $n \ge 9$일 때이다.

**(4)의 증명.** (가)에 의해 $R_n > (12n + 2)/(12n + 1)$이므로 $R_n^{-1} < (12n + 1)/(12n + 2)$이고 $1 - R_n^{-1} > 1/(12n + 2)$이다. 따라서
$$
n! - P_n = n!\,(1 - R_n^{-1}) > \frac{n!}{12n + 2}
$$
이다. [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $n! = (n - 1)!\,n$이고, $1 \le n$이므로 $12n + 2 \le 14n$이다. 그러므로 $n!/(12n + 2) \ge (n - 1)!\,n/(14n) = (n - 1)!/14$이다. 끝으로 $(n - 1)! \ge n - 1$이다. $n = 1$이면 $0! = 1 \ge 0$이고, $n \ge 2$이면 $(n - 1)! = (n - 2)!\,(n - 1)$이며 같은 항목의 (3)에 의해 $1 \le (n - 2)!$이기 때문이다.

실수 $M$이 주어지면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $14M + 1 < n$인 자연수 $n$이 있고, 그 $n$에서 $M < (n - 1)/14 < n! - P_n$이다.

**(5)의 증명.** 자연수 $m$마다 $\theta_m = \ln s_m - \ln\sqrt{2\pi}$이므로 [[exponential-function]]의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 $s_m = \exp(\ln\sqrt{2\pi} + \theta_m) = \sqrt{2\pi}\exp(\theta_m)$이다. [[stirling-constant|스털링 상수]]의 (1)에 이것을 $m = n$과 $m = 2n$에 넣으면
$$
\begin{aligned}
&\sqrt{n\pi} \cdot \frac{C(2n, n)}{4^n} \\
&= \frac{\sqrt{2\pi}\,\sqrt{2\pi}\exp(\theta_{2n})}{2\pi\exp(\theta_n)^2} \\
&= \exp(\theta_{2n} - 2\theta_n)
\end{aligned}
$$
이다. 여기서 $\sqrt{2\pi}\sqrt{2\pi} = 2\pi$([[square-root-exists]]의 (1))와 지수함수의 덧셈 법칙의 (1), (2)를 썼다. [[stirling-formula|스털링 공식]]의 (1)을 $2n$과 $n$에 쓰면
$$
\begin{gathered}
\frac{1}{24n + 1} < \theta_{2n} < \frac{1}{24n}, \\
\frac{2}{12n + 1} < 2\theta_n < \frac{1}{6n}
\end{gathered}
$$
이므로 $\frac{1}{24n + 1} - \frac{1}{6n} < \theta_{2n} - 2\theta_n < \frac{1}{24n} - \frac{2}{12n + 1}$이고, [[exponential-function]]의 (2)(순증가)에 의해 두 부등식이 나온다. 마지막 $< 1$은 $\frac{1}{24n} < \frac{2}{12n + 1}$, 곧 $12n + 1 < 48n$에서 지수가 음수이므로 $\exp$의 값이 $\exp(0) = 1$보다 작다는 것이다.

$n = 5$이면 왼쪽 끝의 지수는 $\frac{1}{121} - \frac{1}{30} = -\frac{91}{3630}$이고, 지수함수의 덧셈 법칙의 (4)에 의해 $\exp(-91/3630) > 1 - 91/3630 = 3539/3630$이다(등호는 지수가 $0$일 때뿐이다). 끝으로
$$
\begin{aligned}
\Bigl(\frac{3539}{3630}\Bigr)^2 \cdot \frac{11}{10}
&= \frac{137769731}{131769000} > 1
\end{aligned}
$$
이므로 $3539/3630 > \sqrt{10/11} = 1/\sqrt{1 + \frac{1}{10}}$이다([[square-root-exists]]의 (2)).
:::

## 예시와 반례

:::example[$n = 1$부터 $10$까지의 표]
$P_n$과 $R_n$을 계산하면 다음과 같습니다($P_n$은 소수 셋째 자리에서, $R_n$은 소수 넷째 자리에서 버림).

| $n$ | $n!$ | $P_n$ | $R_n$ |
|---|---|---|---|
| $1$ | $1$ | $0.922$ | $1.0844$ |
| $2$ | $2$ | $1.919$ | $1.0422$ |
| $3$ | $6$ | $5.836$ | $1.0280$ |
| $4$ | $24$ | $23.506$ | $1.0210$ |
| $5$ | $120$ | $118.019$ | $1.0167$ |
| $6$ | $720$ | $710.078$ | $1.0139$ |
| $7$ | $5040$ | $4980.395$ | $1.0119$ |
| $8$ | $40320$ | $39902.395$ | $1.0104$ |
| $9$ | $362880$ | $359536.872$ | $1.0092$ |
| $10$ | $3628800$ | $3598695.618$ | $1.0083$ |

$R_n$은 줄마다 (가)의 범위 $1 + 1/(12n + 1)$과 $1 + 1/(12n - 1)$ 사이에 있습니다. 예를 들어 $n = 10$에서 $122/121 = 1.00826\ldots$, $R_{10} = 1.00836\ldots$, $120/119 = 1.00840\ldots$입니다. 차 $n! - P_n$은 $n = 1$에서 $0.077\ldots$, $n = 10$에서 $30104.3\ldots$로 커지고, (4)의 아래 끝 $9!/14 = 25920$보다 큽니다.
:::

:::example[$n = 8$과 $n = 9$의 상대 오차]
$n = 8$이면 $(8! - P_8)/8! = 1 - 1/R_8 = 0.01035\ldots$로 $1\%$를 넘고, $n = 9$이면 $1 - 1/R_9 = 0.00921\ldots$로 $1\%$보다 작습니다. (3)이 말하는 문턱 $n \ge 9$가 실제 값에서도 그대로 보입니다.
:::

:::example[$n = 5$에서 동전 열 번]
$C(10, 5) = 252$이고 $\sqrt{5\pi}\cdot 252/4^5 = 0.97535\ldots$입니다. (5)의 두 끝은 $\exp(1/121 - 1/30) = 0.97524\ldots$와 $\exp(1/120 - 2/61) = 0.97584\ldots$이고, [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)의 두 끝은 $1/\sqrt{1.1} = 0.95346\ldots$와 $1$입니다. 스털링 공식에서 얻은 범위의 폭은 $0.0006$ 남짓이고 월리스 어림의 폭은 $0.046$ 남짓입니다.
:::

:::counterexample[$R_n$의 아래 끝 $1$만으로 (3)을 보이려 할 때]
(3)의 "$n \le 8$이면 $1\%$를 넘는다"는 쪽에는 $R_n$의 아래 끝이 $1$보다 뚜렷이 커야 합니다. [[stirling-formula|스털링 공식]]의 (2)의 가장 거친 꼴 $P_n < n!$, 곧 $1 < R_n$만으로는 $1 - 1/R_n$이 $0$보다 크다는 것밖에 알 수 없어서, 예를 들어 $n = 8$에서 상대 오차가 $1\%$를 넘는다는 것을 끌어낼 수 없습니다. 로빈스의 아래 끝 $\exp\bigl(1/(12n + 1)\bigr)$이 여기서 쓰입니다. $n = 8$이면 $R_8 > 1 + 1/97$이 되어 상대 오차가 $1/98$보다 큽니다.
:::

## 확인 질문

:::check[(1)에서 $\sqrt{2\pi}$에 대해 어떤 범위를 얻는가?]
$14/13 < e/\sqrt{2\pi} < 12/11$의 역수를 취하면 $11e/12 < \sqrt{2\pi} < 13e/14$입니다. 수치로는 $2.4917\ldots < 2.5066\ldots < 2.5241\ldots$입니다.
:::

:::check[(5)의 위 끝이 $1$보다 작다는 것은 월리스 어림의 무엇과 맞는가?]
[[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)은 $\sqrt{n\pi}\,C(2n, n)/4^n < 1$을 등호 없이 말합니다. (5)의 위 끝 $\exp\bigl(1/(24n) - 2/(12n + 1)\bigr)$은 그보다 좁은 위 어림이고, 역시 $1$보다 작습니다. $n = 1$이면 $\exp(1/24 - 2/13) = 0.8938\ldots$이고 실제 값은 $\sqrt{\pi}/2 = 0.8862\ldots$입니다.
:::
