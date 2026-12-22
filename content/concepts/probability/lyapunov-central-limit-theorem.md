---
title: 랴푸노프의 조건
title_en: The Lyapunov Condition
aliases: [랴푸노프의 중심극한정리, 랴푸노프 조건, Lyapunov condition, Lyapunov central limit theorem]
kind: corollary
field: probability
msc: ["60F05"]
level: undergrad
summary: "표준화된 삼각배열에서 3 이상인 자연수 p 하나에 대해 절댓값의 p 제곱의 기댓값의 합이 0 으로 가면 린데베르그 조건을 만족하고, 따라서 줄마다의 합이 Φ 로 분포수렴한다. p = 3 이나 p = 4 인 경우를 자주 쓴다. 자르는 자리를 정하지 않고 적률만 계산해 확인할 수 있다. 린데베르그 조건을 만족해도 이 조건은 깨질 수 있다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, limit-of-sequence, limit-of-sum-and-product, extended-nonnegative-reals, series-in-extended-nonnegative-reals, finite-sum-of-reals, discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, variance, cumulative-distribution-function, convergence-in-distribution, sums-of-random-signs, central-limit-theorem-examples, truncated-second-moment, lindeberg-condition, lindeberg-central-limit-theorem]
proof: full
sources:
  - ref: vershynin-berry-esseen
    loc: "Theorem 0.1 과 그 아래 문단 (p.1)"
    checked: original
    note: "Theorem 0.1 은 서로 독립이고 기댓값이 0 이며 합의 분산이 1 인 항에서 누적분포함수의 차가 셋째 적률의 합의 상수배 이하라고 한다. 따라서 셋째 적률의 합이 0 으로 가면 분포수렴한다는 것(이 항목의 (2)에서 p = 3)이 거기서도 나온다. 출처는 그 아래에서 분산이 1 이고 셋째 적률이 고르게 유계인 항의 합에 이것을 쓴다."
  - ref: chin-clt-individual-swapping
    loc: "3. The Lindeberg–Feller CLT, Theorem 3 의 증명의 끝 (p.6)"
    checked: original
    note: "출처는 |Y_{n,i}| > δ 일 때 Y_{n,i}² ≤ δ^{−2}Y_{n,i}⁴ 이라는 것으로 정규 확률변수의 큰 값의 몫을 넷째 적률로 누른다. (1)에서 p = 4 인 경우와 같은 계산이고, 여기서는 X_{n,k} 에 쓴다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표준화된 삼각배열, 삼각배열을 표준화한 것, 린데베르그 조건과 $L_n(\varepsilon)$은 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 것이고, $|X|^p$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이며, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. $0$ 이상인 확률변수의 기댓값과 그 유한 합은 $[0, \infty]$의 원소이다([[expectation|기댓값]], [[series-in-extended-nonnegative-reals|확장된 실수의 합]]).

$p$를 $3$ 이상인 자연수라 하자. 표준화된 삼각배열 $(X_{n,k})$에 대하여
$$
\beta_{n,p} = \sum_{k=1}^{r_n} \mathbb{E}_n(|X_{n,k}|^p)
$$
으로 쓴다(이 항목 안에서만 쓰는 이름이다). 다음이 성립한다. (1)과 (2)에서 $(X_{n,k})$는 표준화된 삼각배열이다.

1. (큰 값의 몫을 적률로 누르기) 모든 $n$과 모든 양의 실수 $\varepsilon$에서 $\beta_{n,p} < \infty$이면
   $$
   L_n(\varepsilon) \le \frac{\beta_{n,p}}{\varepsilon^{p-2}}
   $$
   이다.
2. (랴푸노프의 조건) 모든 $n$에서 $\beta_{n,p} < \infty$이고 $n$번째 항이 $\beta_{n,p}$인 수열이 $0$으로 수렴하면, $(X_{n,k})$는 린데베르그 조건을 만족하고 $X_{n,1} + \cdots + X_{n,r_n}$은 $\Phi$로 분포수렴한다.
3. (표준화하지 않은 꼴) $(Y_{n,k})$가 삼각배열이고 $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$, $s_n = \sqrt{\operatorname{Var}_n(S_n)} > 0$이라 하자. 모든 $n$, $k$에서 $\mathbb{E}_n(|Y_{n,k} - \mathbb{E}_n(Y_{n,k})|^p) < \infty$이고 $n$번째 항이
   $$
   \frac{1}{s_n^p} \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(|Y_{n,k} - \mathbb{E}_n(Y_{n,k})|^p\bigr)
   $$
   인 수열이 $0$으로 수렴하면, $(Y_{n,k})$는 린데베르그 조건을 만족하고 $(S_n - \mathbb{E}_n(S_n))/s_n$은 $\Phi$로 분포수렴한다.

(2)와 (3)의 가정에서 $0$으로 수렴한다는 조건을 **랴푸노프의 조건**(Lyapunov condition)이라 한다.
:::

:::english
Standardized triangular arrays, standardization, the Lindeberg condition and $L_n(\varepsilon)$ are those of the entry on the Lindeberg condition; $|X|^p$ and convergence in distribution to $\Phi$ are those of the corresponding entries. Expected values of nonnegative random variables and their finite sums are elements of $[0, \infty]$.

Let $p$ be a natural number with $p \ge 3$. For a standardized triangular array $(X_{n,k})$ write
$$
\beta_{n,p} = \sum_{k=1}^{r_n} \mathbb{E}_n(|X_{n,k}|^p)
$$
(a name used only in this entry). The following hold. In (1) and (2), $(X_{n,k})$ is a standardized triangular array.

1. (Bounding large values by moments) For every $n$ and every positive real $\varepsilon$, if $\beta_{n,p} < \infty$ then
   $$
   L_n(\varepsilon) \le \frac{\beta_{n,p}}{\varepsilon^{p-2}}.
   $$
2. (Lyapunov condition) If $\beta_{n,p} < \infty$ for every $n$ and the sequence with $n$th term $\beta_{n,p}$ converges to $0$, then $(X_{n,k})$ satisfies the Lindeberg condition and $X_{n,1} + \cdots + X_{n,r_n}$ converges in distribution to $\Phi$.
3. (Form without standardization) Let $(Y_{n,k})$ be a triangular array with $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$ and $s_n = \sqrt{\operatorname{Var}_n(S_n)} > 0$. If $\mathbb{E}_n(|Y_{n,k} - \mathbb{E}_n(Y_{n,k})|^p) < \infty$ for all $n$, $k$ and the sequence with $n$th term
   $$
   \frac{1}{s_n^p} \sum_{k=1}^{r_n} \mathbb{E}_n\bigl(|Y_{n,k} - \mathbb{E}_n(Y_{n,k})|^p\bigr)
   $$
   converges to $0$, then $(Y_{n,k})$ satisfies the Lindeberg condition and $(S_n - \mathbb{E}_n(S_n))/s_n$ converges in distribution to $\Phi$.

The condition of convergence to $0$ in (2) and (3) is called the **Lyapunov condition**.
:::

## 직관

린데베르그 조건을 확인하려면 자르는 자리 $\varepsilon$마다 큰 값의 몫을 셈해야 합니다. 랴푸노프의 조건은 수 하나만 봅니다. $p$제곱은 큰 값에 무거운 벌점을 매기는 저울입니다. 벌점의 합이 $0$으로 가면 큰 값이 차지하는 몫도 $0$으로 갈 수밖에 없습니다.

크기가 $\varepsilon$보다 큰 값 $x$에서 $x^2$은 $|x|^p$의 $1/\varepsilon^{p-2}$배보다 작습니다. $\varepsilon$이 작으면 이 배수는 커지지만, $\varepsilon$을 고정한 채 $n$을 키우므로 상관없습니다.

확인이 쉬운 만큼 잃는 것도 있습니다. $p$제곱의 기댓값이 무한하면 이 조건은 시작도 할 수 없습니다. 그런 항에도 린데베르그의 중심극한정리를 쓸 수 있는 경우가 있습니다.

## 증명

:::idea
$|x| > \varepsilon$이면 $x^2 \le |x|^p/\varepsilon^{p-2}$이다. 이것의 기댓값을 취해 더한다.
:::

:::hint
$p - 2 \ge 1$이므로 $|x| > \varepsilon$에서 $|x|^{p-2} \ge \varepsilon^{p-2}$입니다. 양쪽에 $x^2$을 곱합니다.
:::

:::proof
**1의 증명.** $x$를 실수라 하자. $|x| > \varepsilon$이면 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)에 의해 $\varepsilon^{p-2} \le |x|^{p-2}$이고, $x^2 = |x|^2$을 곱하면 $\varepsilon^{p-2}x^2 \le |x|^p$이다. 따라서 모든 결과에서
$$
X_{n,k}^2\,\chi_{\{|X_{n,k}| > \varepsilon\}} \le \frac{|X_{n,k}|^p}{\varepsilon^{p-2}}
$$
이다($|X_{n,k}| \le \varepsilon$인 결과에서는 왼쪽이 $0$이다). [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)와 (1)에 의해 기댓값을 취하고 $k$에 대하여 더한다.

**2의 증명.** 양의 실수 $\varepsilon$을 고정한다. (1)에 의해 모든 $n$에서 $0 \le L_n(\varepsilon) \le \beta_{n,p}/\varepsilon^{p-2}$이다. $\varepsilon^{p-2}$은 $n$과 상관없는 양의 실수이므로 오른쪽은 $0$으로 수렴하고, $L_n(\varepsilon)$의 수열도 그렇다. 곧 린데베르그 조건을 만족하고, [[lindeberg-central-limit-theorem|린데베르그의 중심극한정리]]의 (2)를 쓴다.

**3의 증명.** $(Y_{n,k})$를 표준화한 삼각배열을 $(X_{n,k})$라 하면 $|X_{n,k}|^p = |Y_{n,k} - \mathbb{E}_n(Y_{n,k})|^p/s_n^p$이므로, 주어진 수열의 항은 $(X_{n,k})$의 $\beta_{n,p}$이다. (2)에 의해 $(X_{n,k})$는 린데베르그 조건을 만족하고, 린데베르그의 중심극한정리의 (3)에 의해 결론이 나온다.
:::

## 예시와 반례

:::example[성공 확률이 0 으로 가는 시행]
$r_n = n$이고 $Y_{n,1}, \dots, Y_{n,n}$이 서로 독립이며 모두 성공 확률이 $q_n$인 베르누이 분포를 따른다고 합시다. $0 < q_n \le 1/2$이고 $nq_n$의 수열이 $\infty$로 발산한다고 합시다. $|Y_{n,k} - q_n| \le 1$이므로 $|Y_{n,k} - q_n|^3 \le (Y_{n,k} - q_n)^2$이고, $p = 3$일 때 (3)의 항은 $s_n^2/s_n^3 = 1/s_n$ 이하이고
$$
\begin{aligned}
\frac{1}{s_n} &= \frac{1}{\sqrt{nq_n(1 - q_n)}} \\
&\le \sqrt{\frac{2}{nq_n}}
\end{aligned}
$$
입니다. 이것은 $0$으로 가므로 표준화한 성공 횟수는 $\Phi$로 분포수렴합니다. $q_n$이 $0$으로 가도 되고, 다만 $1/n$보다 느려야 합니다.
:::

:::example[넷째 적률로 확인하기]
표준화된 삼각배열에서 $p = 4$이면 $L_n(\varepsilon) \le \beta_{n,4}/\varepsilon^2$입니다. 서로 독립인 공정한 부호를 $\sqrt{n}$으로 나눈 배열에서는 $\beta_{n,4} = n \cdot \frac{1}{n^2} = \frac1n$이고 $\beta_{n,3} = \frac{1}{\sqrt{n}}$입니다. 넷째 적률은 절댓값 없이 다항식으로 전개할 수 있어 계산이 쉬울 때가 많습니다.
:::

:::counterexample[셋째 적률이 무한한 같은 분포]
[[central-limit-theorem-examples|중심극한정리의 예]]의 (2)의 분포는 $k$의 확률이 $k^{-4}$에 비례하여 분산은 있지만 셋째 적률이 무한합니다. 이 분포의 합을 표준화한 삼각배열은 린데베르그 조건을 만족하지만, $3$ 이상인 모든 $p$와 모든 $n$에서 $\beta_{n,p} = \infty$입니다. 린데베르그 조건이 성립한다고 해서 랴푸노프의 조건이 성립하는 것은 아닙니다.
:::

## 확인 질문

:::check[p = 2 로는 왜 안 되는가?]
표준화된 삼각배열에서 $\sum_k \mathbb{E}_n(|X_{n,k}|^2)$은 언제나 $1$이어서 $0$으로 갈 수 없습니다. (1)의 식에서도 $\varepsilon^{p-2} = 1$이 되어 $L_n(\varepsilon) \le 1$이라는 아는 사실만 남습니다.
:::

:::check[표준화하지 않은 꼴에서 s_n 을 p 제곱하는 까닭은 무엇인가?]
항을 $s_n$으로 나누면 그 $p$제곱은 $s_n^p$으로 나누어지기 때문입니다. $n$개의 항이 모두 크기가 $1$인 부호이면 분자는 $n$, $s_n^3 = n\sqrt{n}$이어서 비는 $1/\sqrt{n}$입니다. $s_n^2$으로 나누면 비가 $1$에서 움직이지 않습니다.
:::
