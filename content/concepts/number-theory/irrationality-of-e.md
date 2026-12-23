---
title: e 는 무리수이다
title_en: e Is Irrational
aliases: [e의 무리성, 자연로그의 밑의 무리성, irrationality of e, e와 유리수의 거리]
kind: theorem
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 계승의 역수의 합 e 에서 n번째 부분합을 빼고 n! 을 곱한 수는 1/(n+1) 보다 크고 1/n 보다 작다. 따라서 e 는 무리수이다. 또 분모 q 가 2 이상인 모든 분수 p/q 는 e 에서 1/(q+1)! 보다 멀리 떨어져 있다.
requires: [irrationality-by-small-integer-combinations, rational-and-irrational-numbers, arithmetic-of-irrational-numbers, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, prime-number, even-and-odd, factorial, factorial-from-zero, finite-sum-of-reals, sum-of-a-series, series-indexed-from-zero, exponential-power-series, real-power, mathematical-induction, archimedean-property]
proof: full
sources:
  - ref: sondow-e-is-irrational
    loc: "2절 PROOF, 식 (1)–(3) (p.1–2); 3절 A NEW IRRATIONALITY MEASURE FOR e, Theorem 1 과 식 (6), (8) (p.2–3); 5. A KNOWN IRRATIONALITY MEASURE FOR e, 식 (13) (p.4); 6. PARTIAL SUMS VS. CONVERGENTS, 첫 문단 (p.4)"
    checked: original
    note: "(3)은 출처의 식 (8)이다. 출처는 (q + 1)! 대신 q 의 배수인 가장 작은 계승 S(q)! 로 만든 (S(q) + 1)! 을 쓰는 더 센 Theorem 1 을 증명하고, S(q) ≤ q 에서 (8)을 얻는다. 출처의 증명은 e 만을 공통으로 갖는 닫힌구간들을 차례로 잡는 꼴이고, 이 항목은 급수의 나머지를 등비급수와 비교한다. 출처의 5절은 q 가 충분히 클 때 |e − p/q| 가 q 의 (2 + ε)제곱의 역수보다 크다는 알려진 어림도 적는다. 예시의 65/24 는 출처 p.1 의 넷째 구간의 왼쪽 끝이고 p.4 의 수치 예이다. 6절 첫 문단은 리우빌이 1840년에 e² 과 e⁻² 의 급수의 부분합으로 보인 것을 적으며, 역사와 맥락 절의 둘째 문장의 근거이다."
  - ref: metamath-set-mm
    loc: "set.mm:190630, eirrlem; set.mm:190682, eirr"
    checked: original
    note: "e 가 유리수가 아니라는 정리의 형식 증명이다. 보조정리 eirrlem 은 e = P/Q 라 가정하고 Q! 을 곱한 급수의 나머지가 0 과 1 사이의 정수가 된다는 모순을 얻는다. (1)과 (2)의 길이 이것과 같다."
  - ref: stein-elementary-number-theory
    loc: "5.4절 The Continued Fraction of e, 첫 문단 (p.107)"
    checked: original
    note: "e 의 연분수가 끝나지 않는다는 것에서 e 가 무리수임을 얻는 오일러의 증명을 언급한다. 역사와 맥락 절의 첫 문장의 근거이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이고, $e = \sum_{k=0}^{\infty} \dfrac{1}{k!}$이다([[exponential-power-series|지수함수의 멱급수]]의 (2)). 계승 $k!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이다. $0$ 이상인 정수 $n$에 대하여 $s_n = \sum_{k=0}^{n} \dfrac{1}{k!}$로 둔다.

1. (나머지의 어림) 모든 자연수 $n$에 대하여 $n!\,s_n$은 정수이고
   $$
   \frac{1}{n + 1} < n!\,(e - s_n) < \frac{1}{n}
   $$
   이다.
2. (무리성) $e$는 무리수이다.
3. (유리수와의 거리) $p$가 정수이고 $q$가 $2$ 이상인 정수이면
   $$
   \Bigl| e - \frac{p}{q} \Bigr| > \frac{1}{(q + 1)!}
   $$
   이다.
:::

:::english
**Theorem.** Let $s_n = \sum_{k=0}^n 1/k!$.

1. For every $n \in \mathbb{N}$, the number $n!\,s_n$ is an integer and $\frac{1}{n+1} < n!\,(e - s_n) < \frac{1}{n}$.
2. The number $e$ is irrational.
3. If $p$ is an integer and $q \geq 2$ is an integer, then $|e - p/q| > 1/(q+1)!$.
:::

## 직관

$e$를 정의하는 급수는 분모가 계승이라 아주 빨리 수렴합니다. $n$번째 부분합 $s_n$은 분모가 $n!$인 분수인데, 남은 부분은 $1/n!$의 $n$분의 $1$도 되지 않습니다. 그래서 $n!$을 곱하면 $n!\,e$는 정수보다 아주 조금 큰 수가 됩니다.

$e$가 분모 $q$인 유리수라면 $q!\,e$는 정수여야 합니다. 그런데 $q!\,e$는 정수 $q!\,s_q$보다 $1/(q + 1)$보다 많이, $1/q$보다 적게 큽니다. 이웃한 두 정수 사이에 끼어 있으니 정수일 수 없습니다.

같은 계산을 조금 더 하면 (3)이 나옵니다. $q!\,e$가 두 정수 사이의 어디에 있는지 알기 때문에, 분모가 $q$인 분수가 $e$에서 적어도 얼마나 떨어져 있는지도 알 수 있습니다. 다만 $1/(q + 1)!$은 매우 작은 수이므로 (3)이 주는 거리는 실제 거리보다 훨씬 작은 때가 많습니다.

## 증명

:::idea
$n!(e - s_n)$은 $\dfrac{1}{n+1} + \dfrac{1}{(n+1)(n+2)} + \cdots$이다. 첫 항만 보면 아래 어림이, 공비가 $\dfrac{1}{n+1}$인 등비급수와 비교하면 위 어림이 나온다. (2)는 작은 정수 결합의 판정법이고, (3)은 $q!\,e$와 정수 사이의 거리를 잰다.
:::

:::hint[(3)에서 두 경우로 나누기]
$q!\,e = A + \theta$이고 $A$가 정수, $0 < \theta < 1/q$이면, 정수 $M$이 $A$ 이하일 때와 $A + 1$ 이상일 때의 거리를 따로 잰다.
:::

:::proof
**(1)의 증명.** $n!\,s_n$이 $0$ 이상인 모든 정수 $n$에서 정수임을 귀납법으로 보인다. $0!\,s_0 = 1$이다. $n!\,s_n$이 정수이면 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (2)와 0부터의 계승의 (1)에 의해
$$
\begin{aligned}
(n + 1)!\,s_{n+1} &= (n + 1)!\,s_n + 1 \\
&= (n + 1) \cdot n!\,s_n + 1
\end{aligned}
$$
도 정수이다.

이제 $n$을 자연수라 하자. 자연수 $j$에 대하여 $u_j = \dfrac{n!}{(n + j)!}$로 둔다. 0부터 번호가 붙은 수열의 합의 (8)에 의해 $e - s_n = \sum_{k=n+1}^{\infty} \dfrac{1}{k!}$이고, [[sum-of-a-series|급수의 합의 기호]]의 (7)로 첨자를 옮기고 (3)으로 $n!$을 곱하면
$$
n!\,(e - s_n) = \sum_{j=1}^{\infty} u_j
$$
이다. 0부터의 계승의 (4)에 의해 $u_1 = \dfrac{1}{n+1}$이고 $u_{j+1} = \dfrac{u_j}{n + j + 1}$이며, 모든 $u_j$는 양수이다.

*아래 어림.* 항이 모두 $0$ 이상이므로 급수의 합의 기호의 (4)의 (ii)에 의해 합은 둘째 부분합 이상이다. 따라서 $n!\,(e - s_n) \ge u_1 + u_2 > u_1 = \dfrac{1}{n+1}$이다.

*위 어림.* $r = \dfrac{1}{n+1}$로 두면 $0 < r < 1$이다. $u_1 = r$이고 $n + j + 1 \ge n + 1$이므로 $u_{j+1} \le r u_j$이다. 귀납법에 의해 모든 자연수 $j$에서 $u_j \le r^j$이다. 또 $u_2 = \dfrac{1}{(n+1)(n+2)} < r^2$이다. $w_j = r^j - u_j$로 두면 모든 $w_j \ge 0$이고 $w_2 > 0$이다. 급수의 합의 기호의 (6)의 (iii)에 의해
$$
\sum_{j=1}^{\infty} r^j = \frac{r}{1 - r} = \frac{1}{n}
$$
이고, 같은 항목의 (3)과 (4)의 (ii)에 의해
$$
\begin{aligned}
\frac{1}{n} - n!\,(e - s_n) &= \sum_{j=1}^{\infty} w_j \\
&\ge w_1 + w_2 > 0
\end{aligned}
$$
이다.

**(2)의 증명.** $\varepsilon > 0$이라 하고 $1/n < \varepsilon$인 자연수 $n$을 잡는다. (1)에 의해 정수 $q' = n!$과 $p' = n!\,s_n$은 $0 < q'e - p' < 1/n < \varepsilon$을 만족한다. 따라서 [[irrationality-by-small-integer-combinations|작은 정수 결합과 무리수 판정]]의 (2)에 의해 $e$는 무리수이다.

**(3)의 증명.** $q \ge 2$라 하자. $A = q!\,s_q$와 $\theta = q!\,e - A$로 두면 (1)에 의해 $A$는 정수이고 $\dfrac{1}{q+1} < \theta < \dfrac{1}{q}$이다. $q! = (q - 1)! \cdot q$이므로 $M = q! \cdot \dfrac{p}{q} = (q - 1)!\,p$는 정수이다. $k = A - M$으로 두면
$$
q! \Bigl( e - \frac{p}{q} \Bigr) = A + \theta - M = k + \theta
$$
이고 $k$는 정수이다.

- $k \ge 0$이면 $|k + \theta| \ge \theta > \dfrac{1}{q+1}$이다.
- $k \le -1$이면 $k + \theta \le \theta - 1 < \dfrac{1}{q} - 1 < 0$이므로 $|k + \theta| > 1 - \dfrac{1}{q}$이다. $q \ge 2$이므로 $1 - \dfrac{1}{q} \ge \dfrac{1}{2} \ge \dfrac{1}{q} > \dfrac{1}{q+1}$이다.

어느 경우든 $q! \left| e - \dfrac{p}{q} \right| > \dfrac{1}{q+1}$이다. $q! > 0$으로 나누고 $(q + 1)! = q!\,(q + 1)$을 쓰면 구하는 부등식을 얻는다.
:::

## 예시와 반례

:::example[다섯째 부분합으로 e 끼우기]
$s_5 = 1 + 1 + \dfrac{1}{2} + \dfrac{1}{6} + \dfrac{1}{24} + \dfrac{1}{120} = \dfrac{163}{60}$입니다. (1)에서 $n = 5$로 두고 $5! = 120$으로 나누면
$$
\frac{163}{60} + \frac{1}{720} < e < \frac{163}{60} + \frac{1}{600}
$$
입니다. 왼쪽은 $2.71805\cdots$, 오른쪽은 $2.71833\cdots$이므로 $e = 2.718\cdots$입니다. $n = 4$이면 $s_4 = 65/24$입니다.
:::

:::example[분모가 7 인 분수와의 거리]
$19/7 = 2.714285\cdots$이고 $|e - 19/7| = 0.00399\cdots$입니다. (3)은 이 거리가 $1/8! = 0.0000248\cdots$보다 크다고 말합니다. 맞는 부등식이지만 실제 거리와는 백 배 넘게 차이가 납니다.
:::

:::counterexample[분모가 1 이면 (3)이 깨진다]
$q = 1$, $p = 3$이면 (3)의 오른쪽은 $1/2! = 1/2$입니다. 그런데 (1)에서 $n = 2$로 두면 $e > s_2 + 1/6 = 8/3$이고 $e < 3$이므로 $|e - 3| < 1/3$입니다. 부등식이 성립하지 않습니다. 증명에서는 $k \le -1$인 경우에 $1 - 1/q \ge 1/2$을 쓸 때 $q \ge 2$가 필요했습니다.
:::

:::counterexample[유리수를 끝없이 더했다는 것만으로는]
$\sum_{k=0}^{\infty} \dfrac{1}{2^k} = 2$는 유리수입니다. $n$번째 부분합의 분모 $2^n$을 나머지에 곱하면 $2^n \cdot \dfrac{1}{2^n} = 1$이라서, $0$과 $1$ 사이로 들어가지 않습니다. $e$에서는 분모 $n!$을 곱한 뒤에도 나머지가 $1/n$보다 작다는 것이 쓰였습니다.
:::

## 역사와 맥락

Stein의 교재는 오일러가 $e$의 연분수를 구하고, 그 연분수가 끝나지 않는다는 것에서 $e$가 무리수임을 보였다고 적습니다. Sondow의 글은 리우빌이 1840년에 $e^2$과 $e^{-2}$의 급수의 부분합을 써서, 정수 $a \ne 0$, $b$, $c$로는 $ae^2 + be^{-2} = c$가 성립할 수 없음을 보였다고 적습니다.

## 확인 질문

:::check[$\dfrac{e}{3} + 2$는 무리수인가? $e^2$은 어떤가?]
$\dfrac{e}{3} + 2$는 무리수입니다. 무리수에 $0$이 아닌 유리수 $1/3$을 곱하고 유리수 $2$를 더한 수이기 때문입니다([[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (1)). $e^2$에 대해서는 이 항목의 결과만으로 말할 수 없습니다. $\sqrt{2}$처럼 무리수의 제곱이 유리수인 때가 있기 때문입니다.
:::

:::check[(1)에서 $n!$ 대신 $(n - 1)!$을 곱하면 (2)의 증명은 어디에서 막히는가?]
$(n - 1)!\,s_n$은 정수가 아닐 수 있습니다. 예를 들어 $n = 2$이면 $1! \cdot s_2 = 5/2$입니다. 그러면 $(n - 1)!\,(e - s_n)$이 작아도 그것은 정수 $q'$, $p'$으로 만든 $q'e - p'$ 꼴이 아니라서 판정법을 쓸 수 없습니다.
:::
