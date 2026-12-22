---
title: 0 과 1 사이의 제타 함수
title_en: The Zeta Function between 0 and 1
aliases: [0 과 1 사이에서 제타 함수의 부호, 양의 실수에서의 함수 Z, sign of the zeta function between 0 and 1]
kind: theorem
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "0 과 1 사이의 실수 u 에서 함수 Z 의 값은 u 이상 1 이하이고, 제타 함수의 값은 −1/(1−u) 이상 −u/(1−u) 이하인 음수이다. 따라서 함수 Z 는 모든 양의 실수에서 양수이고, 제타 함수는 양의 실수에서 0 이 되지 않는다."
requires: [regularized-zeta-function, zeta-continuation, zeta-near-one, harmonic-sum-and-euler-constant, riemann-zeta-function, real-power, complex-field, complex-power-of-a-positive-real, complex-finite-sum, limit-laws-for-complex-sequences, limits-preserve-inequalities, integral-test-for-series, integrals-with-logarithm-and-exponential, derivative-and-monotonicity, finite-sum-of-reals]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "4절 식 (4.2), p.8"
    checked: original
    note: "출처의 식 ζ(s) = 1/(s − 1) + 1 − s∫_1^∞ (x − ⌊x⌋)/x^{s+1} dx 에 실수 s = u (0 < u < 1)를 넣고 0 ≤ x − ⌊x⌋ ≤ 1 을 쓰면 적분은 0 이상 1/u 이하이므로 (2)의 두 부등식이 나온다. 이 항목은 이상적분 대신 유한 합 𝖹_N(u) 를 급수의 적분 판정법으로 어림해 보인다."
  - ref: hol-light-prime-number-theorem
    loc: "NEARZETA_TERMS_SUM, pnt.ml:246–251"
    checked: original
    note: "증명이 쓰는 유한 합의 꼴 (s − 1)Σ_{k≤N} 1/k^s − (1 − 1/(N + 1)^{s−1}) 의 근거이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]], 제타 함수 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$는 [[zeta-continuation|제타 함수의 연장]]의 것이다. 양의 실수 $u$에서 $\mathsf{Z}(u)$는, 그리고 $u \ne 1$이면 $\zeta(u)$도 실수인 복소수이므로([[regularized-zeta-function|함수 Z]]의 (5), [[zeta-continuation|제타 함수의 연장]]의 (6)) [[complex-field]]의 약속대로 실수로 읽어 부등식에 쓴다. 다음이 성립한다.

1. ($0$과 $1$ 사이에서의 $\mathsf{Z}$) $0 < u < 1$인 모든 실수 $u$에서 $u \le \mathsf{Z}(u) \le 1$이다.
2. (**$0$과 $1$ 사이의 제타 함수**) $0 < u < 1$인 모든 실수 $u$에서
   $$
   -\frac{1}{1 - u} \le \zeta(u) \le -\frac{u}{1 - u} < 0
   $$
   이다.
3. (양의 실수에서의 부호) 모든 양의 실수 $u$에서 $0 < \mathsf{Z}(u)$이다. 따라서 $0 < u < 1$이면 $\zeta(u) < 0$이고 $1 < u$이면 $0 < \zeta(u)$이며, $\zeta$는 $1$이 아닌 양의 실수에서 $0$이 되지 않는다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ and the zeta function $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ are those of the entry on the function $\mathsf{Z}$ and the entry on the continuation of the zeta function. For a positive real number $u$ the value $\mathsf{Z}(u)$, and also $\zeta(u)$ if $u \ne 1$, is a real complex number (by (5) and (6) of those entries respectively), and it is read as a real number in inequalities, following the convention of the entry on the field of complex numbers. The following hold.

1. ($\mathsf{Z}$ between $0$ and $1$) $u \le \mathsf{Z}(u) \le 1$ for every real number $u$ with $0 < u < 1$.
2. (**The zeta function between $0$ and $1$**) For every real number $u$ with $0 < u < 1$,
   $$
   -\frac{1}{1 - u} \le \zeta(u) \le -\frac{u}{1 - u} < 0.
   $$
3. (Sign at positive real numbers) $0 < \mathsf{Z}(u)$ for every positive real number $u$. Hence $\zeta(u) < 0$ if $0 < u < 1$ and $0 < \zeta(u)$ if $1 < u$, and $\zeta$ does not vanish at any positive real number other than $1$.
:::

## 직관

$0 < u < 1$이면 합 $\sum_{n=1}^{N} n^{-u}$과 적분 $\int_1^{N+1} x^{-u}\,dx$가 둘 다 한없이 커집니다. 키가 똑같은 빠르기로 자라는 두 나무의 키 차이는 일정하게 남는 것처럼, 두 수의 차는 어떤 수로 다가갑니다. 비유와 다른 점은 차가 처음부터 일정하지는 않다는 것입니다. 적분은 $\bigl((N + 1)^{1 - u} - 1\bigr)/(1 - u)$이므로, 다가가는 수에서 $1/(1 - u)$을 뺀 것이 $\zeta(u)$입니다.

합은 적분보다 크지만, 큰 만큼은 $1$을 넘지 않습니다. 그래서 $\zeta(u)$는 $-1/(1 - u)$과, 거기에 $1$을 더한 $-u/(1 - u)$ 사이에 있습니다. $1 < u$에서 $\zeta(u)$가 $1/(u - 1)$과 거기에 $1$을 더한 $u/(u - 1)$ 사이에 있다는 것과 같은 식입니다. $1/(u - 1)$의 부호가 $u = 1$을 지나며 바뀌므로 $\zeta(u)$의 부호도 바뀝니다. 이때 $0$을 지나는 것이 아니라 $1$에서 극을 지납니다.

## 증명

"Z (n)"은 [[regularized-zeta-function|함수 Z]]의 번호입니다.

:::idea
Z (4)의 유한 합 $\mathsf{Z}_N(u)$를 적분 판정법의 두 부등식으로 $u$와 $1$ 사이에 두고 $N$을 키운다.
:::

:::hint
$0 < u < 1$이면 $u - 1$은 음수이므로, 합을 위에서 누르면 $\mathsf{Z}_N(u)$는 아래에서 눌린다.
:::

:::proof
**1의 증명.** $0 < u < 1$이라 하고 자연수 $N$에 대하여 $S_N = \sum_{n=1}^{N} n^{-u}$으로 두자. $S_N$은 실수이고, [[complex-power-of-a-positive-real]]의 (1)과 [[complex-finite-sum|복소수의 유한 합]]의 (6)에 의해 Z (4)의 $\mathsf{Z}_N(u)$는 실수
$$
\mathsf{Z}_N(u) = (u - 1)\,S_N + (N + 1)^{1 - u}
$$
이다. $D = \{x \in \mathbb{R} : 1 \le x\}$에서 $f(x) = x^{-u}$으로 정한 함수는 $0 < f(x)$이고 순감소이다([[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)과 (6)의 (ii)). [[integral-test-for-series|급수의 적분 판정법]]의 (2)를 $k = 1$, $m = N$으로 쓰면
$$
\begin{aligned}
\int_1^{N+1} x^{-u}\,dx &\le S_N \\
&\le 1 + \int_1^N x^{-u}\,dx
\end{aligned}
$$
이다. $-u \ne -1$이므로 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (3)에 의해
$$
\begin{aligned}
\frac{(N + 1)^{1 - u} - 1}{1 - u} &\le S_N \\
&\le 1 + \frac{N^{1 - u} - 1}{1 - u}
\end{aligned}
$$
이다. 음수 $u - 1$을 곱하면 부등호의 방향이 바뀌어
$$
\begin{aligned}
u - N^{1 - u} &= (u - 1) - (N^{1 - u} - 1) \\
&\le (u - 1)\,S_N \\
&\le 1 - (N + 1)^{1 - u}
\end{aligned}
$$
이다. $(N + 1)^{1 - u}$을 더하고, $0 < 1 - u$이므로 $N^{1 - u} < (N + 1)^{1 - u}$임을([[real-power|양수의 실수 거듭제곱]]의 (6)의 (ii)) 쓰면
$$
\begin{aligned}
u &\le u + (N + 1)^{1 - u} - N^{1 - u} \\
&\le \mathsf{Z}_N(u) \le 1
\end{aligned}
$$
이다. Z (4)에 의해 $(\mathsf{Z}_N(u))$는 $\mathsf{Z}(u)$로 수렴한다. [[limit-laws-for-complex-sequences|복소수열의 극한 법칙]]의 (6)의 (i)에 의해 이것은 실수열의 수렴이고, [[limits-preserve-inequalities|극한과 부등식]]의 (3)에 의해 $u \le \mathsf{Z}(u) \le 1$이다.

**2의 증명.** $\zeta(u) = \mathsf{Z}(u)/(u - 1) = -\mathsf{Z}(u)/(1 - u)$이다. (1)의 부등식에 음수 $-(1 - u)^{-1}$을 곱하면 앞의 두 부등식을 얻는다. $0 < u$이고 $0 < 1 - u$이므로 $-u/(1 - u) < 0$이다.

**3의 증명.** $0 < u < 1$이면 (1)에 의해 $0 < u \le \mathsf{Z}(u)$이다. $u = 1$이면 Z (2)에 의해 $\mathsf{Z}(1) = 1$이다. $1 < u$이면 Z (3)과 [[riemann-zeta-function|리만 제타 함수]]의 (3)에 의해 $1 \le (u - 1)\,\zeta(u) = \mathsf{Z}(u)$이다. $\zeta(u) = \mathsf{Z}(u)/(u - 1)$이므로 $\zeta(u)$의 부호는 $u - 1$의 부호와 같고, $0$이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[$u = 0.1$, $0.5$, $0.9$, $0.99$에서의 값]
계산한 값을 (2)의 두 끝 사이에 놓으면 다음과 같습니다.

- $u = 0.1$: $-1.111\ldots \le -0.603\ldots \le -0.111\ldots$
- $u = 0.5$: $-2 \le -1.460\ldots \le -1$
- $u = 0.9$: $-10 \le -9.430\ldots \le -9$
- $u = 0.99$: $-100 \le -99.423\ldots \le -99$

왼쪽 끝과 오른쪽 끝의 차는 늘 $1$입니다.
:::

:::counterexample[$\zeta(u)$를 $\sum n^{-u}$의 합으로 잘못 읽으면]
$u = \tfrac{1}{2}$에서 항이 모두 양수이고 첫 항이 $1$이므로, 합이 있다면 $1$ 이상이어야 합니다. 그러나 (2)에 의해 $\zeta(\tfrac{1}{2}) \le -1$입니다. $0 < u < 1$에서 $\zeta(u)$는 [[zeta-continuation|제타 함수의 연장]]이 넓힌 함수의 값이고, 급수는 발산합니다.
:::

## 확인 질문

:::check[$u = 0.999$이면 $\zeta(u)$는 어느 두 수 사이에 있는가?]
$1 - u = 0.001$이므로 (2)에 의해 $-1000 \le \zeta(0.999) \le -999$입니다. [[zeta-near-one|1 근처의 제타 함수]]의 (2)를 쓰면 더 좁힐 수 있습니다. $\zeta(u) - \tfrac{1}{u - 1}$이 $\gamma_E = 0.577\ldots$에 가까우므로 $\zeta(0.999)$는 $-999.42$쯤입니다.
:::

:::check[(3)에서 $\zeta$가 $0 < \operatorname{Re} s < 1$인 띠에서 $0$이 되지 않는다고 결론 내릴 수 있는가?]
없습니다. (3)은 띠 안의 실수, 곧 선분 위의 점만 다룹니다. $u \le \mathsf{Z}_N(u)$를 보일 때 실수의 순서를 썼으므로 실수가 아닌 $s$에는 옮길 수 없습니다.
:::
