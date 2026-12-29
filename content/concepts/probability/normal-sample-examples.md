---
title: 작은 표본의 계산과 정규가 아닌 표본
title_en: Small Normal Samples and Samples That Are Not Normal
aliases: [크기 2 인 정규표본, 크기 3 인 정규표본, "정규가 아닌 표본의 표본평균과 표본분산", small normal samples, "dependence of sample mean and variance for non-normal samples"]
kind: proposition
field: probability
msc: ["62E15", "62F25"]
level: undergrad
summary: "크기 2 와 3 인 정규표본에서는 정규표본의 정리와 신뢰구간을 손으로 끝까지 계산할 수 있다. 두 관측이 평균을 사이에 둘 확률이 1/2 이라는 것과 크기 3 인 표본의 신뢰구간의 식을 구한다. 지수밀도의 표본과 동전 던지기에서는 표본평균과 표본분산이 독립이 아니고, 정규표본에서 정확한 구간이 지수밀도에서는 정확하지 않다는 것을 계산으로 보인다."
requires: [probability-density-on-an-open-set, independence-and-samples-with-densities, gamma-and-beta-densities, normal-distribution, student-t-and-f-distributions, normal-sample-theorem, quantiles-and-exact-confidence-intervals, natural-logarithm, discrete-probability-space, independent-random-variables, sample-variance]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "16.2절, Theorem 16.5 (p.132); 16.4절, Example 16.10, Example 16.11 (p.134); 4.3절, Example 4.19 (p.29); 16.5.1절의 t 구간과 카이제곱 구간의 모의실험 (p.135)"
    checked: original
    note: "(1)의 n = 2 인 부분과 (2)는 Theorem 16.5 와 Example 16.10, 16.11 의 구간을 작은 표본에서 계산한 것이다. 자유도 1 의 t분포가 코시밀도라는 것은 Example 4.19 에 있다. 출처의 16.5.1절은 지수분포에서 뽑은 표본에서 t 구간과 분산의 구간이 모수를 담을 확률을 모의실험으로 어림한다. (4)는 크기 2 인 표본에서 같은 물음을 적분으로 계산한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
밀도, 사건, 확률은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이고, 표본과 밀도의 뜻으로 독립은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다. $\varphi_{\mu,\sigma^2}$는 [[normal-distribution|정규분포]]의 것, 지수밀도 $\gamma_{1,\lambda}$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이다. $\overline{X}_n$은 표본평균이고, 표본분산 $V_n$은 [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 것과 같은 식 $\tfrac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X}_n)^2$으로 모든 표본에서 정한다. $t_{k,\alpha}$, $\chi^2_{k,\alpha}$와 정확한 신뢰구간은 [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 것이고, $\ln$은 [[natural-logarithm]]의 것이다. $\mu$는 실수이고 $\sigma$, $\lambda$는 양의 실수이며 $n$은 자연수, $\alpha$는 $0 < \alpha < 1$인 실수이다.

1. (관측들 사이에 평균이 있을 확률) $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $n$인 표본에서
   $$
   \begin{aligned}
   &P\bigl(\min_i X_i \le \mu \le \max_i X_i\bigr) \\
   &\quad = 1 - \frac{1}{2^{n-1}}
   \end{aligned}
   $$
   이다. $n = 2$이면 양 끝이 $\overline{X}_2 \pm \sqrt{V_2/2}$인 구간이 $X_1$과 $X_2$를 양 끝으로 하는 구간이고, 이것은 $\mu$에 대한 수준 $1/2$의 정확한 신뢰구간이다. 따라서 $t_{1,1/4} = 1$이다.
2. (크기 $3$인 표본의 신뢰구간) $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $3$인 표본에서, $\mu$에 대하여 양 끝이
   $$
   \overline{X}_3 \pm (1 - \alpha)\sqrt{\frac{2V_3}{3\alpha(2-\alpha)}}
   $$
   인 구간과, $\sigma^2$에 대하여
   $$
   \Bigl[\frac{V_3}{-\ln(\alpha/2)},\ \frac{V_3}{-\ln(1 - \alpha/2)}\Bigr]
   $$
   는 수준 $1 - \alpha$의 정확한 신뢰구간이다.
3. (정규가 아니면 독립이 아닐 수 있다)
   - (i) $\gamma_{1,\lambda}$에서 뽑은 크기 $2$인 표본에서, $X_1 = X_2$인 점들을 뺀 곳에서 $\overline{X}_2$와 $V_2$는 밀도의 뜻으로 독립이 아니다.
   - (ii) $(\Omega, m)$이 [[discrete-probability-space|이산 확률공간]]이고 그 위의 확률변수 $Y_1$, $Y_2$가 [[independent-random-variables|독립]]이며 각각 값 $0$과 $1$을 확률 $1/2$로 가지면, $Y_1$, $Y_2$의 [[sample-variance|표본평균과 표본분산]]은 독립이 아니다.
4. (정규가 아니면 정확하지 않을 수 있다) $\gamma_{1,\lambda}$에서 뽑은 크기 $2$인 표본에서, 양 끝이 $\overline{X}_2 \pm \sqrt{V_2/2}$인 구간이 이 밀도의 평균 $1/\lambda$를 담을 확률은 $\lambda$와 상관없이
   $$
   2e^{-1}(1 - e^{-1})
   $$
   이고, 이것은 $1/2$보다 작다.
:::

:::english
Densities, events and probabilities are those of the entry on probability densities on an open set, and samples and independence with densities those of the entry on independence with densities. $\varphi_{\mu,\sigma^2}$ is that of the entry on the normal distribution, and the exponential density $\gamma_{1,\lambda}$ that of the entry on gamma and beta densities. $\overline{X}_n$ is the sample mean, and the sample variance $V_n$ is defined for every sample by the same formula $\tfrac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X}_n)^2$ as in the entry on the sample mean and sample variance of a normal sample. $t_{k,\alpha}$, $\chi^2_{k,\alpha}$ and exact confidence intervals are those of the entry on quantiles and exact confidence intervals, and $\ln$ is the natural logarithm. Here $\mu$ is a real, $\sigma$ and $\lambda$ are positive reals, $n$ is a positive integer, and $\alpha$ is a real with $0 < \alpha < 1$.

1. (Probability that the mean lies between observations) For a sample of size $n$ from $\varphi_{\mu,\sigma^2}$,
   $$
   \begin{aligned}
   &P\bigl(\min_i X_i \le \mu \le \max_i X_i\bigr) \\
   &\quad = 1 - \frac{1}{2^{n-1}}.
   \end{aligned}
   $$
   For $n = 2$, the interval with endpoints $\overline{X}_2 \pm \sqrt{V_2/2}$ is the interval with endpoints $X_1$ and $X_2$, and it is an exact confidence interval for $\mu$ of level $1/2$. Hence $t_{1,1/4} = 1$.
2. (Confidence intervals for samples of size $3$) For a sample of size $3$ from $\varphi_{\mu,\sigma^2}$, the interval for $\mu$ with endpoints
   $$
   \overline{X}_3 \pm (1 - \alpha)\sqrt{\frac{2V_3}{3\alpha(2-\alpha)}}
   $$
   and the interval for $\sigma^2$
   $$
   \Bigl[\frac{V_3}{-\ln(\alpha/2)},\ \frac{V_3}{-\ln(1 - \alpha/2)}\Bigr]
   $$
   are exact confidence intervals of level $1 - \alpha$.
3. (Independence can fail without normality)
   - (i) For a sample of size $2$ from $\gamma_{1,\lambda}$, off the set of points with $X_1 = X_2$, $\overline{X}_2$ and $V_2$ are not independent with densities.
   - (ii) If $(\Omega, m)$ is a discrete probability space and the random variables $Y_1$, $Y_2$ on it are independent and each takes the values $0$ and $1$ with probability $1/2$, then the sample mean and the sample variance of $Y_1$, $Y_2$ are not independent.
4. (Exactness can fail without normality) For a sample of size $2$ from $\gamma_{1,\lambda}$, the probability that the interval with endpoints $\overline{X}_2 \pm \sqrt{V_2/2}$ contains the mean $1/\lambda$ of this density is, regardless of $\lambda$,
   $$
   2e^{-1}(1 - e^{-1}),
   $$
   and this is less than $1/2$.
:::

## 직관

관측이 둘이면 표본평균은 두 수의 가운데이고, $\sqrt{V_2/2}$는 두 수의 거리의 절반입니다. 그래서 $\overline{X}_2 \pm \sqrt{V_2/2}$는 두 관측을 이은 구간입니다. 정규밀도는 $\mu$에 대해 좌우가 같으므로 각 관측은 확률 $1/2$로 $\mu$의 오른쪽에 있고, 둘이 갈라질 확률은 $1/2$입니다. t분포를 쓰지 않아도 알 수 있는 이 확률이 t분포에서 계산한 것과 맞아야 하므로 $t_{1,1/4} = 1$이 나옵니다.

표본평균과 표본분산의 독립은 회전해도 달라지지 않는 정규밀도의 성질에서 나왔습니다. 지수밀도의 표본은 모든 값이 양수여서 평균이 작으면 흩어질 자리도 없습니다. 그래서 이 표본에서는 둘이 독립일 수 없습니다. 지수밀도에서는 평균 $1/\lambda$의 왼쪽에 있을 확률이 $1/2$보다 크므로 (4)의 확률도 $1/2$에서 벗어납니다.

## 증명

:::idea
(1)은 모든 관측이 $\mu$의 한쪽에 몰리는 사건의 확률을 곱으로 계산한다. (2)는 자유도 $2$의 분위수의 식을 넣는다. (3)은 함께 일어날 수 없는데 확률은 각각 양수인 두 사건을 찾는다. (4)는 (1)과 같은 방법이다.
:::

:::hint
$X_1$, $X_2$가 양수이고 $X_1 + X_2 < 1/\lambda$이면 $|X_1 - X_2|$는 얼마나 클 수 있는가?
:::

:::proof
[[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (n)을 "독립 (n)", [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (n)을 "분위수 (n)"이라 부른다. 표본에서 좌표마다의 조건으로 정한 사건의 확률은 독립 (1)의 (ii)에 의해 좌표마다의 확률의 곱이다. 크기 $2$인 표본에서
$$
\begin{aligned}
V_2 &= 2\Bigl(\frac{X_1 - X_2}{2}\Bigr)^2 \\
&= \frac{(X_1 - X_2)^2}{2}, \\
\sqrt{V_2/2} &= \frac{|X_1 - X_2|}{2}
\end{aligned}
$$
이므로 $\overline{X}_2 \pm \sqrt{V_2/2}$는 $\max(X_1, X_2)$와 $\min(X_1, X_2)$이다.

**(1)의 증명.** $\mu$가 가장 작은 관측과 가장 큰 관측 사이에 있지 않은 것은 정확히 모든 $X_i > \mu$이거나 모든 $X_i < \mu$일 때이다. [[normal-distribution|정규분포]]의 (2)와 $\Phi(0) = 1/2$에 의해 $P(X_i < \mu) = P(X_i > \mu) = 1/2$이므로 두 사건의 확률은 각각 $1/2^n$이다. 두 사건은 서로소이므로 구하는 확률은 $1 - 2/2^n$이다.

$n = 2$이면 이 값은 $1/2$이고, 위의 식에 의해 $\mu$와 $\sigma$에 상관없이 $\overline{X}_2 \pm \sqrt{V_2/2}$가 $\mu$를 담을 확률이 $1/2$이다. 곧 정확한 신뢰구간이다. [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (4)에 의해 이것은 $t_1$을 따르는 $T$가 $|T| \le 1$일 확률이 $1/2$이라는 말이다. $P(|T| > 1) = 1/2$이고 $T$와 $-T$의 분포가 같으므로([[student-t-and-f-distributions|t분포와 F분포]]의 (4)의 (i)) $P(T > 1) = 1/4$이다. 따라서 $t_{1,1/4} = 1$이다.

**(2)의 증명.** 분위수 (4)의 (ii)와 (iii)을 $n = 3$으로 쓴다. 분위수 (3)에 의해
$$
\begin{aligned}
t_{2,\alpha/2} &= \frac{1 - \alpha}{\sqrt{\alpha(1 - \alpha/2)}} \\
&= (1 - \alpha)\sqrt{\frac{2}{\alpha(2 - \alpha)}}
\end{aligned}
$$
이므로 $t_{2,\alpha/2}\sqrt{V_3/3}$이 첫 구간의 식이다. 또 $\chi^2_{2,\alpha/2} = -2\ln(\alpha/2)$, $\chi^2_{2,1-\alpha/2} = -2\ln(1 - \alpha/2)$이고 $(n-1)V_n = 2V_3$이므로 둘째 구간을 얻는다.

**(3)의 증명.** (i) $N$을 $(0, \infty)^2$에서 $X_1 = X_2$인 점 전체의 집합이라 하자. [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (4)의 (ii)에 의해 $N$은 뺄 수 있는 집합이다. $\overline{X}_2$와 $V_2$가 $N$ 밖에서 밀도의 뜻으로 독립이라 하자. $s = 1/\lambda$로 두고 $R_1 = [s/8, s/4]$, $R_2 = [2s^2, 8s^2]$이라 하면 독립 (2)의 (ii)에 의해
$$
\begin{aligned}
&P(\overline{X}_2 \in R_1,\ V_2 \in R_2) \\
&\quad = P(\overline{X}_2 \in R_1)\,P(V_2 \in R_2)
\end{aligned}
$$
이다. $\overline{X}_2 \in R_1$이면 $X_1 + X_2 \le s/2$이고 두 값이 양수이므로 $|X_1 - X_2| < s/2$이고, 따라서 $V_2 < s^2/8$이다. 곧 두 조건을 함께 만족하는 점이 없어 왼쪽은 $0$이다. 한편 $X_1$과 $X_2$가 모두 $[s/8, s/4]$에 속하면 $\overline{X}_2 \in R_1$이고, $X_1 \in [3s, 4s]$, $X_2 \in [s/2, s]$이면 $2s \le X_1 - X_2 \le 7s/2$이므로 $V_2 \in R_2$이다. 이 두 상자는 비퇴화이고 밀도는 연속이며 양수이므로 상자의 확률은 양수이고, 뺄 수 있는 집합인 $N$을 빼도 같다. 따라서 오른쪽은 양수이고, 이것은 모순이다.

(ii) 표본평균이 $1/2$인 것은 정확히 $Y_1 \ne Y_2$일 때이고 그 확률은 $1/2$이다. 이때 표본분산은 $1/2$이고, $Y_1 = Y_2$이면 표본분산은 $0$이다. 따라서 표본평균이 $1/2$일 확률, 표본분산이 $1/2$일 확률, 둘이 함께 일어날 확률은 모두 $1/2$이다. $1/2 \ne 1/4$이므로 독립이 아니다.

**(4)의 증명.** 이 밀도의 평균은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (4)에 의해 $1/\lambda$이다. 같은 항목의 (5)에 의해 $P(X_i > 1/\lambda) = e^{-1}$이고, 한 점의 확률은 $0$이므로 $P(X_i < 1/\lambda) = 1 - e^{-1}$이다. (1)에서처럼 구간이 $1/\lambda$를 담지 않는 것은 두 관측이 모두 $1/\lambda$보다 크거나 모두 작을 때이므로, 담을 확률은
$$
\begin{aligned}
&1 - e^{-2} - (1 - e^{-1})^2 \\
&\quad = 2e^{-1}(1 - e^{-1})
\end{aligned}
$$
이다. $x = e^{-1}$로 두면 $\tfrac{1}{2} - 2x(1 - x) = \tfrac{1}{2}(1 - 2x)^2$이고 $e > 2$여서 $x \ne 1/2$이므로 이 값은 $1/2$보다 작다.
:::

## 예시와 반례

:::example[세 관측 1, 2, 6]
정규표본에서 $1$, $2$, $6$을 얻었다고 합시다. 표본평균은 $3$이고 표본분산은 $(4 + 1 + 9)/2 = 7$입니다. $\alpha = 1/10$으로 (2)를 쓰면 평균의 구간은 $3 \pm 0.9\sqrt{14/0.57}$, 곧 약 $[-1.46, 7.46]$입니다. 분산의 구간은 $[7/\ln 20,\ 7/\ln(20/19)]$, 곧 약 $[2.34, 136.5]$입니다.

분산의 구간은 위쪽이 아주 깁니다. 관측이 셋뿐이면 흩어진 정도에 대해 알 수 있는 것이 많지 않습니다. 실제 분산이 커도 세 관측이 우연히 가까이 모이는 일이 드물지 않기 때문입니다.
:::

:::example[관측을 늘리면]
(1)에 의해 가장 작은 관측과 가장 큰 관측 사이에 $\mu$가 있을 확률은 $n = 5$이면 $15/16$, $n = 10$이면 $511/512$입니다. $\sigma$도 분위수도 필요하지 않습니다. 다만 이 구간은 관측을 늘려도 좁아지지 않습니다. 관측을 하나 더하면 가장 큰 값은 그대로이거나 커지고 가장 작은 값은 그대로이거나 작아지기 때문입니다.
:::

:::counterexample[공분산만 보면 놓치는 의존]
$X_1$이 $1$과 $-1$을 각각 확률 $1/4$로, $0$을 확률 $1/2$로 가지고 $X_2$가 $X_1$과 독립이며 같은 분포를 따른다고 합시다. 분포가 $0$에 대해 대칭이므로 표본평균과 표본분산의 곱의 기댓값과 표본평균의 기댓값은 모두 $0$이고, 둘은 상관없습니다. 그러나 표본평균이 $1$이면 두 값이 모두 $1$이므로 표본분산은 $0$입니다. 표본분산이 $0$이 아닐 확률은 양수이므로 둘은 독립이 아닙니다.
:::

## 확인 질문

:::check[(1)의 첫 식은 정규밀도가 아닌 밀도에서도 성립하나요?]
$\mu$의 왼쪽과 오른쪽에 있을 확률이 각각 $1/2$인 밀도이면 같은 증명으로 성립합니다. 증명이 정규밀도에서 쓴 것은 그것뿐입니다. (4)는 평균의 왼쪽과 오른쪽의 확률이 다른 경우입니다.
:::

:::check[(4)의 확률이 λ 에 따라 달라지지 않는 까닭은 무엇인가요?]
$\lambda X_i$의 밀도가 언제나 $\gamma_{1,1}$이고, 구간이 $1/\lambda$를 담는 것은 양 끝에 $\lambda$를 곱한 구간이 $1$을 담는 것과 같기 때문입니다.
:::
