---
title: 가쿠타니의 곱 마팅게일 정리
title_en: "Kakutani's Theorem on Product Martingales"
aliases: ["가쿠타니의 곱측도 정리", "가쿠타니의 이분법", "곱 마팅게일의 극한", "Kakutani dichotomy", "Kakutani's theorem on product measures"]
kind: theorem
field: probability
msc: ["60G42", "60G30", "28A35"]
level: grad
summary: "평균이 1이고 0 이상인 독립인 확률변수의 곱이 극한에서 평균 1을 지키거나 거의 확실히 0이 되거나 둘 중 하나임을 증명하고, 제곱근의 기댓값의 곱으로 둘을 가린다. 독립인 관측의 열 아래에서 두 확률이 절대연속이거나 서로 특이하다는 것과, 치우친 동전에서의 판정을 얻는다."
requires: [radon-nikodym-theorem, probability-space, law-of-a-random-variable, independence-of-sigma-algebras, expectation-of-independent-products, convergence-of-random-series, lp-seminorm-on-a-probability-space, pi-lambda-theorem, termwise-integration-of-nonnegative-series, filtration-and-martingale, doob-lp-inequality, uniform-integrability, almost-sure-martingale-convergence, uniformly-integrable-martingales, likelihood-ratio-martingale, markov-inequality-and-null-integral, laws-of-exponential-function, independence-and-product-measures, kolmogorov-extension-theorem, measure-extension-theorem, finite-product-of-reals]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8.2절 Theorem 8.18 (p.124–125), 4장 5절 Theorem 5.5 (p.111–112), 4장 4절 Example 4.5 (p.110)"
    checked: original
    note: "Theorem 8.18 이 (2)의 정리이다. 독립이고 0 이상이며 평균이 1 인 확률변수의 곱에서, 극한의 기댓값이 1 인 것, L¹ 수렴, 고르게 적분가능한 것, 제곱근의 기댓값의 곱이 양수인 것, 1 에서 그 기댓값을 뺀 것의 합이 유한한 것이 서로 같다고 적고 증명은 'Exercise.' 로 남긴다. (2)의 (e), (d), (a), (b)가 여기에 있고, (c)와 (f)는 이 진술에 들어 있지 않다. 인쇄된 마지막 문장은 이 조건들이 성립하면 극한이 거의 확실히 0 이라고 하는데, 극한의 기댓값이 1 이라는 첫 조건과 함께 성립할 수 없다. 이 항목은 조건들이 성립하지 않을 때의 결론으로 적는다. Theorem 5.5 는 증명이 제곱근의 마팅게일에 쓰는 수렴 정리와 상한의 어림이다. Example 4.5 는 기댓값이 늘 1 이고 극한이 0 인 마팅게일로, 곱이 아니라 멈춘 무작위 걸음이다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/Girsanov.lean, coinFlipMeasure_trim_equiv 와 그 설명 (218–225행)"
    checked: original
    note: "앞면의 확률이 p 와 q 인 두 동전 열의 분포가 처음 n 번의 결과 위에서는 서로 절대연속이라는 정리이다. 설명에는 p ≠ q 이면 무한열 전체에서는 강법칙에 의해 서로 특이하다는 것이 증명 없이 적혀 있다. 한쪽이 공정한 동전일 때 이것은 (4)에서 pₙ 이 n 에 따라 변하지 않는 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 기댓값, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 독립과 $\sigma(Y_1, \dots, Y_n)$은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이고, 고르게 적분가능하다는 말은 [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 것이다. 절대연속은 [[radon-nikodym-theorem|라돈–니코딤 정리와 르베그 분해]]의 것이고, 우도비 마팅게일과 서로 특이하다는 말은 [[likelihood-ratio-martingale|우도비 마팅게일]]의 것이다. 유한 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이고, 조건 (L)은 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]]의 것이다.

**곱 마팅게일.** $(X_n)_{n \ge 1}$이 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 독립인 확률변수열이고, 모든 $n$에서 $X_n \ge 0$, $\mathbb{E}(X_n) = 1$이라 하자. $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$으로 두고
$$
\begin{aligned}
&M_0 = 1, \quad M_n = X_1 \cdots X_n, \\
&a_n = \mathbb{E}\bigl(\sqrt{X_n}\bigr), \\
&\pi_0 = 1, \quad \pi_n = a_1 \cdots a_n
\end{aligned}
$$
이라 하자. $(M_n(\omega))$가 실수로 수렴하면 그 극한, 아니면 $0$을 값으로 하는 함수를 $M_\infty$로 쓴다.

다음이 성립한다.

1. (기본 성질) $(M_n)$은 $(\mathcal{F}_n)$에 대한 마팅게일이고 $M_\infty$로 거의 확실히 수렴하며 $\mathbb{E}(M_\infty) \le 1$이다. 모든 $n$에서 $0 < a_n \le 1$이고 $\mathbb{E}(\sqrt{M_n}) = \pi_n$이다. 따라서 $(\pi_n)$은 단조감소이고 $0$ 이상인 실수 $\pi$로 수렴한다.
2. (**가쿠타니의 정리**) 다음은 서로 같은 말이다.
   - (a) $\pi > 0$이다.
   - (b) $\sum_{n=1}^{\infty} (1 - a_n) < \infty$이다.
   - (c) $\mathbb{E}\bigl(\sup_{n \ge 0} M_n\bigr) < \infty$이다.
   - (d) $(M_n)$은 고르게 적분가능하다.
   - (e) $\mathbb{E}(M_\infty) = 1$이다.
   - (f) $P(M_\infty > 0) > 0$이다.

   이것들이 성립하지 않으면 거의 확실히 $M_\infty = 0$이다. 성립하면 $\mathbb{E}(\sup_{n \ge 0} M_n) \le 4/\pi^2$이다.
3. (독립인 관측 아래의 두 확률) $P$와 $Q$가 가측공간 $(\Omega, \mathcal{F})$ 위의 확률이고, $\mathcal{F}$-가측인 실숫값 함수의 열 $(Y_n)_{n \ge 1}$이 $P$에 대해서도 $Q$에 대해서도 독립이라 하자. $0$ 이상인 보렐 가측함수의 열 $(f_n)$이 주어져 모든 $n$과 모든 보렐 집합 $B$에서
   $$
   Q(Y_n \in B) = \mathbb{E}\bigl(f_n(Y_n); Y_n \in B\bigr)
   $$
   라 하자. 여기서 $\mathbb{E}$는 $P$에 대한 것이다. $X_n = f_n(Y_n)$으로 두면 $(X_n)$은 위의 가정을 만족하고, $(M_n)$은 여과 $\{\emptyset, \Omega\}, \sigma(Y_1), \sigma(Y_1, Y_2), \dots$에 대한 $Q$의 우도비 마팅게일이다. 따라서 $\mathcal{G} = \sigma(Y_i : i \in \mathbb{N})$ 위에서, $\pi > 0$이면 $Q$는 $P$에 대하여 절대연속이고 $M_\infty$가 그 밀도이며, $\pi = 0$이면 $P$와 $Q$는 서로 특이하다.
4. (치우친 동전) $(p_n)$이 $0$ 이상 $1$ 이하인 실수의 열이고, (3)에서 모든 $n$에 대하여
   $$
   \begin{aligned}
   &P(Y_n = 1) = P(Y_n = 0) = \tfrac{1}{2}, \\
   &Q(Y_n = 1) = p_n, \\
   &Q(Y_n = 0) = 1 - p_n
   \end{aligned}
   $$
   이라 하자. $\sum_{n=1}^{\infty} (p_n - \tfrac{1}{2})^2 < \infty$이면 $\mathcal{G}$ 위에서 $Q$는 $P$에 대하여 절대연속이고, 이 합이 $\infty$이면 $P$와 $Q$는 $\mathcal{G}$ 위에서 서로 특이하다. (L)이 성립하면 $(p_n)$마다 이런 $P$, $Q$와 $(Y_n)$이 있다.
:::

:::english
Let $(X_n)_{n \ge 1}$ be independent random variables on $(\Omega, \mathcal{F}, P)$ with $X_n \ge 0$ and $\mathbb{E}(X_n) = 1$. Put $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_n = \sigma(X_1, \dots, X_n)$, $M_0 = 1$, $M_n = X_1 \cdots X_n$, $a_n = \mathbb{E}(\sqrt{X_n})$, $\pi_0 = 1$, $\pi_n = a_1 \cdots a_n$; let $M_\infty$ be the limit of $(M_n)$ where it exists in the reals and $0$ elsewhere.

1. $(M_n)$ is a martingale converging almost surely to $M_\infty$, and $\mathbb{E}(M_\infty) \le 1$. Moreover $0 < a_n \le 1$ and $\mathbb{E}(\sqrt{M_n}) = \pi_n$, so $(\pi_n)$ decreases to some real $\pi \ge 0$.
2. (**Kakutani**) Equivalent: (a) $\pi > 0$; (b) $\sum (1 - a_n) < \infty$; (c) $\mathbb{E}(\sup_n M_n) < \infty$; (d) $(M_n)$ is uniformly integrable; (e) $\mathbb{E}(M_\infty) = 1$; (f) $P(M_\infty > 0) > 0$. If they fail, $M_\infty = 0$ almost surely; if they hold, $\mathbb{E}(\sup_n M_n) \le 4/\pi^2$.
3. Let $P$, $Q$ be probabilities on $(\Omega, \mathcal{F})$, let $(Y_n)$ be measurable real functions independent under both, and let nonnegative Borel functions $(f_n)$ be given with $Q(Y_n \in B) = \mathbb{E}(f_n(Y_n); Y_n \in B)$ for all $n$ and Borel $B$, where $\mathbb{E}$ refers to $P$. Then $X_n = f_n(Y_n)$ satisfies the hypotheses, and $(M_n)$ is the likelihood ratio martingale of $Q$ for the filtration $\{\emptyset, \Omega\}, \sigma(Y_1), \sigma(Y_1, Y_2), \dots$. On $\mathcal{G} = \sigma(Y_i : i \in \mathbb{N})$: if $\pi > 0$, $Q$ is absolutely continuous with respect to $P$ with density $M_\infty$; if $\pi = 0$, $P$ and $Q$ are mutually singular.
4. Let $0 \le p_n \le 1$ and suppose in (3) that $P(Y_n = 1) = P(Y_n = 0) = \tfrac{1}{2}$, $Q(Y_n = 1) = p_n$, $Q(Y_n = 0) = 1 - p_n$. If $\sum (p_n - \tfrac{1}{2})^2 < \infty$, then $Q$ is absolutely continuous with respect to $P$ on $\mathcal{G}$; if the sum is $\infty$, they are mutually singular on $\mathcal{G}$. If (L) holds, such $P$, $Q$, $(Y_n)$ exist for every $(p_n)$.
:::

## 직관

평균이 $1$인 배율을 독립으로 자꾸 곱합니다. 곱의 평균은 언제나 $1$입니다. 그런데 곱 자체는 $0$으로 꺼져 버릴 수 있습니다. 드물게 아주 큰 값이 평균을 떠받치고 있을 뿐이기 때문입니다. 이 정리는 중간이 없다고 말합니다. 평균 $1$이 극한까지 그대로 살아남거나, 거의 확실히 아무것도 남지 않습니다.

둘을 가리는 데 제곱근을 쓰는 까닭은 이렇습니다. 평균이 $1$이어도 값이 흩어져 있으면 제곱근의 평균은 $1$보다 작고, 많이 흩어질수록 더 작습니다. $a_n$은 $n$번째 배율이 얼마나 $1$ 가까이에 모여 있는지를 재는 수입니다. 이 손실을 다 곱해도 양수가 남으면 흩어짐의 합이 유한한 것이고, 곱은 살아남습니다.

(3)은 이것을 두 가설을 가리는 문제로 읽은 것입니다. 관측을 끝없이 모으면 $P$와 $Q$를 완전히 가려낼 수 있거나, 끝까지 다 보아도 $P$에서 일어나지 않는 일은 $Q$에서도 일어나지 않습니다. (4)에서는 치우침의 제곱의 합이 그 경계입니다. 치우침이 $1/n$처럼 줄어들면 동전이 공정하지 않다는 것을 확실하게 밝힐 수 없고, $1/\sqrt{n}$처럼 줄어들면 밝힐 수 있습니다.

$\pi$는 부분곱의 극한이며 $0$이어도 됩니다. 이 사이트에서 [[infinite-product|무한곱]]이라는 말은 절대수렴할 때에만 쓰므로 여기서는 그 기호를 쓰지 않습니다. 같은 이름이 붙은 고정점 정리와는 다른 정리입니다.

## 증명

:::idea
$N_n = \sqrt{M_n}/\pi_n$도 마팅게일이고 $\mathbb{E}(N_n^2) = 1/\pi_n^2$이다. $\pi > 0$이면 이것이 유계이므로 두브의 L² 부등식이 $\sup M_n$의 기댓값을 막는다. $\pi = 0$이면 $N_n$이 실수로 수렴하므로 $\sqrt{M_n} = \pi_nN_n$은 $0$으로 간다.
:::

:::hint
$\sqrt{X_n}/a_n$의 기댓값은 얼마인가? 이것들의 곱은 어떤 마팅게일이고, 그 제곱의 기댓값은 얼마인가?
:::

:::hint
$\pi_n \le 1$이므로 $M_n \le N_n^2$이다. $\pi = 0$일 때에는 $0$ 이상인 마팅게일이 실수로 수렴한다는 것만 쓰면 된다.
:::

:::hint
(4)에서는 $s = p_n - 1/2$로 두고 $a_n^2$을 $s$로 적으라.
:::

:::proof
**(1)** [[filtration-and-martingale|여과와 마팅게일]]의 (4)에 의해 $(M_n)$은 마팅게일이다. $0$ 이상이므로 [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (3)에 의해 $M_\infty$로 거의 확실히 수렴하고 $\mathbb{E}(M_\infty) \le \mathbb{E}(M_0) = 1$이다. $\mathbb{E}((\sqrt{X_n})^2) = 1$이므로 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (3)에 의해 $a_n \le 1$이다. $a_n = 0$이면 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 거의 확실히 $X_n = 0$이 되어 $\mathbb{E}(X_n) = 1$에 어긋난다. 그러므로 $a_n > 0$이다. $\sqrt{X_1}, \dots, \sqrt{X_n}$은 독립이므로 [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (3)에 의해 $\mathbb{E}(\sqrt{M_n}) = \pi_n$이다. $0 < \pi_{n+1} = a_{n+1}\pi_n \le \pi_n$이므로 $(\pi_n)$은 수렴한다.

**(2)** $\sqrt{X_n}/a_n$은 $0$ 이상이고 $\mathcal{F}_n$-가측이며 기댓값이 $1$이고, $n \ge 2$이면 $\mathcal{F}_{n-1}$과 독립이다. 따라서
$$
N_n = \frac{\sqrt{M_n}}{\pi_n}
$$
은 여과와 마팅게일의 (4)에 의해 $N_0 = 1$인 $0$ 이상의 마팅게일이다. $\mathbb{E}(N_n^2) = \mathbb{E}(M_n)/\pi_n^2 = 1/\pi_n^2$이다.

((a)이면 (c)) 모든 $n$에서 $\mathbb{E}(N_n^2) \le 1/\pi^2$이다. [[doob-lp-inequality|두브의 Lᵖ 부등식]]의 (4)를 $p = 2$, $C = 1/\pi$로 쓰면 거의 확실히 $\{N_n : n \ge 0\}$은 위로 유계이고, 그 상한을 값으로 하는 확률변수 $N^*$은 $\mathbb{E}((N^*)^2) \le 4/\pi^2$을 만족한다. $\pi_n \le 1$이므로 거의 확실히 모든 $n$에서 $M_n = \pi_n^2N_n^2 \le (N^*)^2$이고, $\mathbb{E}(\sup_{n \ge 0} M_n) \le 4/\pi^2$이다.

((c)이면 (d)) 마르코프 부등식과 적분이 0 인 함수의 (2)에 의해 $\sup_{n \ge 0} M_n$은 거의 확실히 유한하다. 유한한 점에서 이 상한, 나머지에서 $0$인 확률변수는 적분가능하고 거의 확실히 모든 $M_n$ 이상이다. [[uniform-integrability|고르게 적분가능한 확률변수와 비탈리의 정리]]의 (2)에 의해 (d)이다.

((d)이면 (e), (e)이면 (f)) (d)이면 [[uniformly-integrable-martingales|고르게 적분가능한 마팅게일]]의 (1)에 의해 $(M_n)$은 $M_\infty$로 L¹ 수렴하므로 $\mathbb{E}(M_\infty) = 1$이다. 이때 $M_\infty$가 거의 확실히 $0$일 수는 없다.

((f)이면 (a)) $\pi = 0$이라 하자. (1)에 쓴 정리에 의해 $(N_n)$은 거의 확실히 실수로 수렴한다. 그러므로 거의 확실히 $\sqrt{M_n} = \pi_nN_n$은 $0$으로 수렴하고 $M_\infty = 0$이다. 곧 (a)가 아니면 거의 확실히 $M_\infty = 0$이고, 특히 (f)가 아니다. 이것으로 (a), (c), (d), (e), (f)가 같은 말이고, 성립하지 않을 때의 결론도 얻는다.

((a)와 (b)) (b)이면 $\sum_{i=m+1}^{\infty} (1 - a_i) \le 1/2$인 $m$이 있다. $0$ 이상 $1$ 이하인 $u$, $v$에서 $(1 - u)(1 - v) \ge 1 - u - v$이므로, $n > m$이면 귀납법에 의해 $a_{m+1} \cdots a_n \ge 1 - \sum_{i=m+1}^{n} (1 - a_i) \ge 1/2$이다. 따라서 $\pi \ge \pi_m/2 > 0$이다. 거꾸로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)와 (1)에 의해 $a_i \le \exp(a_i - 1)$이고
$$
\pi_n \le \exp\Bigl(-\sum_{i=1}^{n} (1 - a_i)\Bigr)
$$
이다. (b)가 아니면 오른쪽은 $0$으로 수렴하므로 $\pi = 0$이다.

**(3)** $B = \mathbb{R}$로 두면 $\mathbb{E}(X_n) = 1$이다. $X_n$은 $\sigma(Y_n)$-가측이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)에 의해 $(X_n)$은 $P$에 대하여 독립이다. $B_1, \dots, B_n$이 보렐 집합이고 $A = \{Y_1 \in B_1, \dots, Y_n \in B_n\}$이라 하자. $X_i\chi_{\{Y_i \in B_i\}}$들도 독립이므로
$$
\begin{aligned}
Q(A) &= Q(Y_1 \in B_1) \cdots Q(Y_n \in B_n) \\
&= \mathbb{E}(X_1; Y_1 \in B_1) \\
&\qquad \cdots \mathbb{E}(X_n; Y_n \in B_n) \\
&= \mathbb{E}(M_n; A)
\end{aligned}
$$
이다. 이런 $A$ 전체는 $\sigma(Y_1, \dots, Y_n)$을 생성하는 π-계이고, $A'$에서의 값이 $\mathbb{E}(M_n; A')$인 함수는 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (2)에 의해 측도이며 전체의 값이 $1$이다. [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 모든 $A' \in \sigma(Y_1, \dots, Y_n)$에서 $Q(A') = \mathbb{E}(M_n; A')$이다. $M_n$은 $\sigma(Y_1, \dots, Y_n)$-가측이므로 $(M_n)$은 우도비 마팅게일이다. 이 여과의 모든 σ-대수의 합집합은 $\mathcal{G}$를 생성한다. $\pi > 0$이면 (2)의 (e)와 [[likelihood-ratio-martingale|우도비 마팅게일]]의 (3)에 의해, $\pi = 0$이면 거의 확실히 $M_\infty = 0$이라는 것과 그 항목의 (4)에 의해 결론을 얻는다.

**(4)** $f_n(1) = 2p_n$, $f_n(0) = 2(1 - p_n)$이고 나머지 점에서 $0$인 $f_n$은 보렐 가측이고 (3)의 등식을 만족한다.
$$
\begin{aligned}
a_n &= \frac{\sqrt{2p_n} + \sqrt{2(1 - p_n)}}{2}, \\
a_n^2 &= \frac{1 + 2\sqrt{p_n(1 - p_n)}}{2}
\end{aligned}
$$
이다. $s = p_n - 1/2$로 두면 $4p_n(1 - p_n) = 1 - 4s^2$이므로
$$
\begin{aligned}
1 - a_n^2 &= \frac{1 - \sqrt{1 - 4s^2}}{2} \\
&= \frac{2s^2}{1 + \sqrt{1 - 4s^2}}
\end{aligned}
$$
이다. 오른쪽은 $s^2$ 이상 $2s^2$ 이하이다. $1 - a_n = (1 - a_n^2)/(1 + a_n)$이고 $1 < 1 + a_n \le 2$이므로
$$
\tfrac{1}{2}s^2 \le 1 - a_n \le 2s^2
$$
이다. 그러므로 (2)의 (b)는 $\sum_{n=1}^{\infty} (p_n - 1/2)^2 < \infty$와 같은 말이고, (2)와 (3)에서 결론이 나온다.

(있다는 것) $(\Omega, \mathcal{F})$를 [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 $(\mathbb{R}^{\mathbb{N}}, \mathcal{B}_\infty)$로, $Y_n$을 $n$번째 좌표로 하자. 점 $1$과 $0$에 각각 $p_i$와 $1 - p_i$를 주는 $\mathscr{B}(\mathbb{R})$ 위의 확률을 $\mu_i$라 하고, $\mu_1, \dots, \mu_n$을 [[independence-and-product-measures|독립과 곱측도]]의 (4)로 묶은 것을 $\nu_n$이라 하면 $(\nu_n)$은 일관된 분포의 열이다. (L)이 성립하면 콜모고로프의 확장 정리의 (3)에 의해 모든 $n$에서 $(Y_1, \dots, Y_n)$의 분포가 $\nu_n$인 확률 $Q$가 $\mathcal{B}_\infty$ 위에 있고, 독립과 곱측도의 (4)에 의해 $(Y_n)$은 $Q$에 대하여 독립이다. 모든 $p_i$를 $1/2$로 바꾸어 얻은 것을 $P$라 하면 된다.
:::

## 예시와 반례

:::example[가끔 0이 되지만 살아남는 곱]
[[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (6)의 가산 확률공간과 독립인 사건열 $(A_n)$을 씁니다. $P(A_n) = 1/(n+1)^2$이므로
$$
X_n = \frac{(n+1)^2}{n(n+2)}\,(1 - \chi_{A_n})
$$
은 독립이고 평균이 $1$입니다. $a_n^2 = n(n+2)/(n+1)^2$이므로
$$
\pi_n^2 = \frac{n+2}{2(n+1)}
$$
이고 $\pi = \sqrt{1/2}$입니다. 어느 $X_n$이나 양의 확률로 $0$이 되지만 곱은 살아남습니다. 실제로 이 공간의 점 $\emptyset$은 어느 $A_n$에도 들지 않고 확률이 $1/2$이며 $M_\infty(\emptyset) = 2$입니다. 나머지 점에서는 $M_\infty = 0$입니다. 기댓값은 $1$입니다.
:::

:::counterexample[공정한 도박에서 늘 전부를 거는 경우]
공정한 동전 던지기의 열이 주어져, 앞면이면 $X_n = 2$, 뒷면이면 $X_n = 0$이라 합시다. $a_n = \sqrt{2}/2$로 일정하므로 $\pi = 0$이고 거의 확실히 $M_\infty = 0$입니다. 그러나 모든 $n$에서 $\mathbb{E}(M_n) = 1$입니다. 확률 $2^{-n}$으로 밑천이 $2^n$배가 되는 경우가 평균을 떠받칩니다.
:::

:::counterexample[독립이 아니면 둘 사이의 값이 나온다]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이고, $X_n(j)$가 $j < n$이면 $1$, $j = n$이면 $1/(1 + 2^{n-1})$, $j > n$이면 $(1 + 2^n)/(1 + 2^{n-1})$이라 합시다. 모든 $X_n$의 평균은 $1$입니다. 곱은 $j \le n$에서 $1/2$이고 $j > n$에서 $(1 + 2^n)/2$이므로 모든 점에서 $M_\infty = 1/2$이고 $\mathbb{E}(M_\infty) = 1/2$입니다. 독립이라는 가정을 빼면 (2)의 (f)에서 (e)가 나오지 않습니다.
:::

## 확인 질문

:::check[(4)에서 $p_n = 1/2 + 1/(2n)$일 때와 $p_n = 1/2 + 1/(2\sqrt{n})$일 때 $Q$는 각각 어떠한가?]
치우침의 제곱의 합은 앞의 것에서 $\sum 1/(4n^2)$로 유한하고 뒤의 것에서 $\sum 1/(4n) = \infty$입니다. 그래서 앞의 $Q$는 $P$에 대하여 절대연속이고, 뒤의 $Q$는 $P$와 서로 특이합니다. 둘 다 $p_1 = 1$이어서 첫 동전은 반드시 앞면이지만, 그것은 절대연속에 걸림이 되지 않습니다.
:::

:::check[모든 $X_n$이 같은 분포를 가지면 $\pi > 0$일 수 있는가?]
$a_n$이 모두 같은 수 $a$이므로 $\pi > 0$인 것은 $a = 1$일 때뿐입니다. $\mathbb{E}(X_1) = 1 = \mathbb{E}(\sqrt{X_1})$이면 $\mathbb{E}((\sqrt{X_1} - 1)^2) = 0$이므로 거의 확실히 $X_1 = 1$입니다. 흩어짐이 조금이라도 있는 배율을 같은 분포로 되풀이해 곱하면 반드시 $0$으로 꺼집니다.
:::
