---
title: 린데베르그의 중심극한정리
title_en: "Lindeberg's Central Limit Theorem"
aliases: [린데베르그 정리, 삼각배열의 중심극한정리, 분포가 다른 항의 중심극한정리, Lindeberg theorem, Lindeberg central limit theorem]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: "표준화된 삼각배열이 린데베르그 조건을 만족하면 줄마다의 합은 표준정규 누적함수 Φ 로 분포수렴한다. 항의 분포가 서로 달라도 되고 셋째 적률이 없어도 된다. 표준화하지 않은 삼각배열에서는 기댓값을 빼고 합의 표준편차로 나눈 합에 대해 같은 결론이 성립한다. 거꾸로는 성립하지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, maximum-of-finite-set, limit-of-sequence, finite-sum-of-reals, linearity-and-order-of-finite-sums, discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, standard-normal-cumulative-function, cumulative-distribution-function, convergence-in-distribution, sums-of-random-signs, central-limit-theorem, normal-mean-of-bounded-continuous-function, taylor-remainder-minimum-bound, smoothed-indicator-function, convergence-in-distribution-by-test-functions, swapping-one-summand, truncated-second-moment, lindeberg-condition, sign-bundle-comparison]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "1. Introduction, Theorem 1 (p.1); 3. The Lindeberg–Feller CLT, Theorem 3 과 그 증명 (p.4–6)"
    checked: original
    note: "(2)의 진술이 Theorem 3 이다. 출처는 충분히 큰 n 에서 시험함수의 기댓값의 차가 2ε 이하임을 보인다. 큰 값의 몫과 작은 값의 몫을 나누어 누르는 것은 같고, (1)은 그것을 n 마다의 부등식으로 적은 것이다. 출처가 정규 확률변수의 넷째 적률로 누르는 식 (7)의 자리에 여기서는 표준편차의 세제곱의 합이 온다. 가장 큰 분산이 0 으로 간다는 식 (8)을 쓰는 것은 같다. 출처는 Theorem 3 을 같은 분포의 합에 관한 Theorem 1 보다 일반적인 정리라고 부른다. 예시 '같은 분포의 합에서 다시 얻는 중심극한정리'가 그 관계를 다룬다."
  - ref: kahle-stump-inversions-descents
    loc: "6.1. Conditions for limit theorems, Theorem 6.11 (p.21)"
    checked: original
    note: "출처는 린데베르그 조건이 중심극한정리와 'maximum condition' 을 합한 것과 같다고 진술하고 증명은 다른 책을 가리킨다. 이 항목의 (3)은 그 가운데 린데베르그 조건에서 중심극한정리가 나온다는 쪽이다. 반대쪽은 이 항목이 다루지 않는다."
  - ref: ross-fundamentals-stein-method
    loc: "3.5.2 Lindeberg-Feller condition, 식 (3.34) 아래의 문장 (p.30)"
    checked: original
    note: "출처는 조건이 'not sufficient' 라고 적고 X_{1,n} 을 표준정규로, 나머지를 0 으로 두는 배열을 든다. 이 배열은 조건을 만족하지 않으면서 합이 표준정규이므로, 보여 주는 것은 조건이 필요하지 않다는 것이다. 반례 '한 항이 이미 Φ 에 가까운 배열' 은 그 표준정규 자리에 공정한 부호의 합을 √n 으로 나눈 것을 둔 것이다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "9.2 Central Limit Theorem for Discrete Independent Trials, Theorem 9.4 (p.343), 소절 A More General Central Limit Theorem (p.344)"
    checked: original
    note: "출처는 린데베르그가 찾은 조건이 있다고 말로 소개하고 정확한 진술은 펠러의 책에 맡긴다. 또 펠러가 그 조건이 필요하다는 것도 보였다고 적으면서, 조건이 성립하지 않으면 합이 점근적으로 정규분포를 따르지 않는다고 풀어 쓴다. 출처가 말하는 것은 확률변수의 열 하나이고, 이 항목의 반례는 한 항의 분산이 작아지지 않는 삼각배열이다. 예시 '같은 분포의 합에서 다시 얻는 중심극한정리'의 결론은 Theorem 9.4 와 같은 정리이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표준화된 삼각배열, 린데베르그 조건, $L_n(\varepsilon)$, 삼각배열을 표준화한 것은 [[lindeberg-condition|삼각배열과 린데베르그 조건]]의 것이고, $\mathbb{E}_n$, $\operatorname{Var}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이다. $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. 시험함수와 $|h''| \le B_2$, $|h'''| \le B_3$이라는 말은 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이고, $\int h\varphi$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 것이다. 다음이 성립한다. (1)과 (2)에서 $(X_{n,k})$는 표준화된 삼각배열이고 $W_n = X_{n,1} + \cdots + X_{n,r_n}$이다.

1. ($n$ 하나에서의 어림) $h$가 시험함수이고 $|h''| \le B_2$, $|h'''| \le B_3$이면, 모든 $n$과 모든 양의 실수 $\varepsilon$에서
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}_n(h(W_n)) - \int h\varphi\Bigr| \\
   &\quad \le \frac{B_3\,\varepsilon}{6} + B_2\,L_n(\varepsilon) \\
   &\qquad + \frac{\sqrt{3}\,B_3}{6}\sqrt{\varepsilon^2 + L_n(\varepsilon)}
   \end{aligned}
   $$
   이다.
2. (린데베르그의 중심극한정리) $(X_{n,k})$가 린데베르그 조건을 만족하면 $W_n$은 $\Phi$로 분포수렴한다.
3. (표준화하지 않은 꼴) $(Y_{n,k})$가 삼각배열이고 $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$이며, 모든 $n$에서 $s_n = \sqrt{\operatorname{Var}_n(S_n)} > 0$이라 하자. $(Y_{n,k})$가 린데베르그 조건을 만족하면
   $$
   \frac{S_n - \mathbb{E}_n(S_n)}{s_n}
   $$
   은 $\Phi$로 분포수렴한다. 여기서 $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}_n(Y_{n,k})$이고, 이 확률변수는 $(Y_{n,k})$를 표준화한 삼각배열의 $n$번째 줄의 합이다.
:::

:::english
Standardized triangular arrays, the Lindeberg condition, $L_n(\varepsilon)$ and the standardization of a triangular array are those of the entry on the Lindeberg condition. Convergence in distribution to $\Phi$, test functions, the phrases $|h''| \le B_2$, $|h'''| \le B_3$, and $\int h\varphi$ are those of the corresponding entries. The following hold. In (1) and (2), $(X_{n,k})$ is a standardized triangular array and $W_n = X_{n,1} + \cdots + X_{n,r_n}$.

1. (Bound for a single $n$) If $h$ is a test function with $|h''| \le B_2$ and $|h'''| \le B_3$, then for every $n$ and every positive real $\varepsilon$
   $$
   \begin{aligned}
   &\Bigl|\mathbb{E}_n(h(W_n)) - \int h\varphi\Bigr| \\
   &\quad \le \frac{B_3\,\varepsilon}{6} + B_2\,L_n(\varepsilon) \\
   &\qquad + \frac{\sqrt{3}\,B_3}{6}\sqrt{\varepsilon^2 + L_n(\varepsilon)}.
   \end{aligned}
   $$
2. (Lindeberg's central limit theorem) If $(X_{n,k})$ satisfies the Lindeberg condition, then $W_n$ converges in distribution to $\Phi$.
3. (Form without standardization) Let $(Y_{n,k})$ be a triangular array, $S_n = Y_{n,1} + \cdots + Y_{n,r_n}$, and $s_n = \sqrt{\operatorname{Var}_n(S_n)} > 0$ for every $n$. If $(Y_{n,k})$ satisfies the Lindeberg condition, then
   $$
   \frac{S_n - \mathbb{E}_n(S_n)}{s_n}
   $$
   converges in distribution to $\Phi$. Here $s_n^2 = \sum_{k=1}^{r_n} \operatorname{Var}_n(Y_{n,k})$, and this random variable is the sum of the $n$th row of the standardization of $(Y_{n,k})$.
:::

## 직관

같은 분포의 합에서는 항이 $n$개이고 저마다 분산을 $1/n$씩 냅니다. 여기서는 항마다 내는 분산도, 분포의 모양도 다를 수 있습니다. 그런데도 결론이 같은 것은, 항 하나를 바꿀 때 드는 값이 그 항의 분산에 작은 수를 곱한 것이기 때문입니다. 분산의 합이 $1$이므로 다 더해도 작은 수 하나만 남습니다. 많은 사람이 조금씩 미는 수레가 누가 밀었는지와 상관없이 비슷하게 흔들리는 것과 같습니다.

작은 수가 나오는 곳은 셋입니다. 값의 크기가 $\varepsilon$ 이하인 곳에서는 세제곱이 제곱의 $\varepsilon$배 이하입니다. $\varepsilon$보다 큰 곳에서는 린데베르그 조건이 몫 전체를 작게 합니다. 부호 다발 쪽에서는 표준편차의 세제곱의 합이 나오는데, 이것은 가장 큰 표준편차 이하이고, 그 표준편차도 린데베르그 조건 때문에 작습니다.

## 증명

:::idea
부호 다발로 바꾸기의 어림에서 두 합을 $\varepsilon$과 $L_n(\varepsilon)$으로 누른다. 그런 뒤 $\varepsilon$을 먼저 작게 정하고 $n$을 키운다.
:::

:::hint
$\sum_k \sigma_k^3$에서 $\sigma_k$ 하나를 가장 큰 것으로 바꾸면 남는 것은 $\sum_k \sigma_k^2 = 1$입니다.
:::

:::hint
$\varepsilon$과 $n$을 정하는 순서가 중요합니다. $L_n(\varepsilon)$이 $0$으로 간다는 것은 $\varepsilon$을 고정했을 때의 말입니다.
:::

:::proof
**1의 증명.** $n$을 고정하고 $\sigma_k = \sqrt{\operatorname{Var}_n(X_{n,k})}$로 둔다. 표준화된 삼각배열이므로 $X_{n,1}, \dots, X_{n,r_n}$은 [[sign-bundle-comparison|부호 다발로 바꾸기]]의 가정을 만족한다. 그 (1)의 오른쪽의 두 합을 누른다.

[[taylor-remainder-minimum-bound|두 가지로 누르는 테일러 나머지]]의 (4)를 $c = \varepsilon$에 쓰면, $|X_{n,k}| \le \varepsilon$인 결과와 그렇지 않은 결과를 나누어
$$
\begin{aligned}
&\min\Bigl\{\tfrac{B_3|X_{n,k}|^3}{6}, B_2X_{n,k}^2\Bigr\} \\
&\quad \le \frac{B_3\,\varepsilon}{6}\,X_{n,k}^2 \\
&\qquad + B_2\,X_{n,k}^2\,\chi_{\{|X_{n,k}| > \varepsilon\}}
\end{aligned}
$$
를 얻는다. 기댓값을 취하고([[linearity-of-expectation|기댓값의 선형성]]의 (1)과 (3)의 (ii)) $k$에 대하여 더한다. $\mathbb{E}_n(X_{n,k}^2) = \sigma_k^2$이고 $\sum_{k} \sigma_k^2 = 1$이므로 첫째 합은 $\frac{B_3\varepsilon}{6} + B_2L_n(\varepsilon)$ 이하이다.

삼각배열과 린데베르그 조건의 (2)에 의해 모든 $k$에서 $\sigma_k^2 \le \varepsilon^2 + L_n(\varepsilon)$, 곧 $\sigma_k \le \sqrt{\varepsilon^2 + L_n(\varepsilon)}$이다. 따라서
$$
\begin{aligned}
\sum_{k=1}^{r_n} \sigma_k^3 &\le \sqrt{\varepsilon^2 + L_n(\varepsilon)}\,\sum_{k=1}^{r_n} \sigma_k^2 \\
&= \sqrt{\varepsilon^2 + L_n(\varepsilon)}
\end{aligned}
$$
이다. 두 어림을 부호 다발로 바꾸기의 (1)에 넣는다.

**2의 증명.** $h$를 시험함수, $|h''| \le B_2$, $|h'''| \le B_3$이라 하고 양의 실수 $\eta$가 주어졌다고 하자. $\varepsilon = \eta/(1 + B_3)$으로 두면 $\varepsilon > 0$이고 $B_3\varepsilon < \eta$이다. 모든 $0$ 이상인 실수 $u$에서 $\sqrt{\varepsilon^2 + u} \le \varepsilon + \sqrt{u}$이고 $\sqrt{3} < 2$이므로, (1)에 의해 모든 $n$에서
$$
\begin{aligned}
&\Bigl|\mathbb{E}_n(h(W_n)) - \int h\varphi\Bigr| \\
&\quad \le \frac{\eta}{6} + \frac{\eta}{3} + B_2\,L_n(\varepsilon) \\
&\qquad + \frac{B_3}{3}\sqrt{L_n(\varepsilon)}
\end{aligned}
$$
이다. $\rho = \eta/(4(1 + B_2 + B_3))$로 두자. $\varepsilon$은 정해졌으므로 린데베르그 조건에 의해 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 $L_n(\varepsilon) \le \rho$이고 $L_n(\varepsilon) \le \rho^2$이다. 그런 $n$에서 마지막 두 항의 합은 $B_2\rho + \frac{B_3\rho}{3} \le \frac{\eta}{4}$이므로 왼쪽은 $\frac{\eta}{2} + \frac{\eta}{4}$ 이하이고, 이것은 $\eta$보다 작다. 따라서 모든 시험함수 $h$에서 $\mathbb{E}_n(h(W_n))$의 수열은 $\int h\varphi$로 수렴한다. [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]의 (1)에 의해 $W_n$은 $\Phi$로 분포수렴한다.

**3의 증명.** $Y_{n,1}, \dots, Y_{n,r_n}$은 서로 독립이므로 [[variance-of-a-sum|합의 분산]]의 (3)에 의해 $s_n^2 = \sum_{k} \operatorname{Var}_n(Y_{n,k})$이다. $X_{n,k} = (Y_{n,k} - \mathbb{E}_n(Y_{n,k}))/s_n$은 표준화한 삼각배열이고, 기댓값의 선형성의 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{k=1}^{r_n} X_{n,k} &= \frac{1}{s_n}\Bigl(S_n - \sum_{k=1}^{r_n} \mathbb{E}_n(Y_{n,k})\Bigr) \\
&= \frac{S_n - \mathbb{E}_n(S_n)}{s_n}
\end{aligned}
$$
이다. 가정은 $(X_{n,k})$가 린데베르그 조건을 만족한다는 것이므로 (2)를 쓴다.
:::

## 예시와 반례

:::example[같은 분포의 합에서 다시 얻는 중심극한정리]
[[central-limit-theorem|중심극한정리]]의 가정과 $v > 0$에서 삼각배열과 린데베르그 조건의 (5)가 린데베르그 조건을 줍니다. (3)의 $s_n$은 $\sigma\sqrt{n}$이고 $\mathbb{E}_n(S_n) = n\mu$이므로 결론은 중심극한정리의 (1)과 같은 말입니다. 순환은 아닙니다. 조건의 확인에 쓴 것은 큰 값의 둘째 적률이 작다는 것뿐이고, (1)의 증명은 공정한 부호의 합의 극한에서 출발합니다.
:::

:::example[두 가지 크기가 섞인 부호]
$r_n = 2n$이고, 서로 독립인 공정한 부호 $\zeta_{n,1}, \dots, \zeta_{n,2n}$에 대하여 $k \le n$이면 $Y_{n,k} = \zeta_{n,k}$, $k > n$이면 $Y_{n,k} = 3\zeta_{n,k}$라 합시다. $s_n^2 = n + 9n = 10n$입니다. 모든 값의 크기가 $3$ 이하이므로 $3 \le \varepsilon\sqrt{10n}$이면 $L_n(\varepsilon) = 0$이고, 린데베르그 조건을 만족합니다. 따라서 $S_n/\sqrt{10n}$은 $\Phi$로 분포수렴합니다.
:::

:::counterexample[한 항이 이미 Φ 에 가까운 배열]
$r_n = 2$이고, $X_{n,1}$은 서로 독립인 공정한 부호 $n$개의 합을 $\sqrt{n}$으로 나눈 것, $X_{n,2}$는 값이 $0$인 상수라 합시다. 표준화된 삼각배열이고 $W_n = X_{n,1}$은 [[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $\Phi$로 분포수렴합니다. 그런데 $\operatorname{Var}_n(X_{n,1}) = 1$이므로 삼각배열과 린데베르그 조건의 (2)에 의해 린데베르그 조건을 만족하지 않습니다. 곧 (2)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 L_n(ε) = 0 이면 어림은 얼마인가? n 이 커지면 0 으로 가는가?]
$\frac{B_3\varepsilon}{6} + \frac{\sqrt{3}B_3\varepsilon}{6} = \frac{(1 + \sqrt{3})B_3\varepsilon}{6}$입니다. $\varepsilon$을 고정하면 $n$이 커져도 이 수는 그대로입니다. $0$으로 가는 어림을 얻으려면 $n$이 커질 때 $\varepsilon$도 작아지게 해야 합니다. 크기가 모두 $1/\sqrt{n}$인 부호에서는 $\varepsilon = 1/\sqrt{n}$으로 둘 수 있습니다.
:::

:::check[증명에서 서로 독립이라는 가정은 어디에 쓰였는가?]
부호 다발로 바꾸기의 (1)을 쓸 때입니다. 한 항을 바꾸려면 그 항이 나머지 합과 독립이어야 했습니다. (3)에서 $\operatorname{Var}_n(S_n)$이 분산의 합과 같다는 데에도 쓰였지만, 거기에는 쌍마다 독립이면 충분합니다.
:::
