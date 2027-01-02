---
title: 에테마디의 강법칙
title_en: "Etemadi's Strong Law of Large Numbers"
aliases: ["쌍마다 독립인 열의 강법칙", "적분가능한 확률변수의 강법칙", "빈도의 강법칙", "Etemadi's theorem", "strong law of large numbers for pairwise independent variables"]
kind: theorem
field: probability
msc: ["60F15", "60F25", "60A10"]
level: grad
summary: "쌍마다 독립이고 같은 분포를 가지며 적분가능한 확률변수열의 평균이 기댓값으로 거의 확실히, 또 L¹ 에서 수렴한다는 것을 증명한다. 항을 번호로 잘라 분산을 만들고, 기하급수로 커지는 번호에서 먼저 수렴을 얻은 뒤 합의 단조성으로 사이를 메운다. 보렐 집합에 드는 빈도가 확률로 간다는 것을 함께 얻는다."
requires: [probability-space, independence-of-sigma-algebras, law-of-a-random-variable, l1-seminorm, series-in-extended-nonnegative-reals, measurable-function, termwise-integration-of-nonnegative-series, borel-cantelli-lemma, monotone-convergence-theorem-for-integrals, strong-law-with-summable-variances, archimedean-property, expectation-of-independent-products, nonnegative-double-series, lp-seminorm-on-a-probability-space, l1-convergence-and-almost-everywhere, convergence-of-random-series, finite-sum-of-reals, limit-of-sequence, geometric-series, squeeze-lemma, telescoping-sum, indicator-function]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/StrongLaw.lean:36, 288, 312, 378, 598, 831"
    checked: original
    note: "36번째 줄부터의 설명이 Etemadi 의 증명의 개요이고, 598번째 줄이 쌍마다 독립과 같은 분포를 가정한 실숫값의 진술이다. (2)의 진술과 증명의 길(양의 부분, 번호로 자르기, 기하급수로 커지는 번호, 단조성)이 같다. 831번째 줄은 Lᵖ 꼴이고 이 항목의 (3)은 L¹ 만 다룬다. (3)은 거의 확실한 수렴을 쓰지 않고 정해진 높이에서 잘라 증명한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 7절 Theorem 7.11 (p.53), 4장 8절 Theorem 8.8 (p.120–121)"
    checked: original
    note: "두 진술 모두 독립이고 같은 분포를 갖는 적분가능한 열을 가정한다. Theorem 7.11 의 증명은 Sₙ − na 의 상한이 거의 확실히 유한하다는 것과 콜모고로프의 0–1 법칙을 쓰고, Theorem 8.8 은 번호가 거꾸로 가는 마팅게일로 거의 확실한 수렴과 L¹ 수렴을 함께 얻는다. 이 항목은 쌍마다 독립만 가정하므로 두 길을 쓰지 않는다."
  - ref: guney-theory-of-statistics
    loc: "5.3절 Theorem 5.14 (p.36)"
    checked: original
    note: "출처는 독립이고 같은 분포를 갖는 열에서 평균이 μ 로 거의 확실히 수렴하는 것과 적분가능하고 μ 가 기댓값인 것이 같다고 진술하고, 4차 적률이 있는 경우만 증명한다."
  - ref: potaptchik-roy-schrittesser-de-finetti
    loc: "2절 Theorem 2.1, Theorem 2.2 (p.4)"
    checked: original
    note: "출처는 교환가능한 열과 조건부로 독립인 열의 강법칙을 증명 없이 진술한다. 극한이 조건부 기댓값인 꼴이라 이 항목의 가정과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 기댓값 $\mathbb{E}(X)$와 $\mathbb{E}(X;\,A)$, 거의 확실한 수렴은 [[probability-space|확률공간과 확률변수]]의 것이고, 쌍마다 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이고, $[0, \infty]$의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. 보렐 가측은 [[measurable-function|가측함수]]의 것이다. 아래에서 확률변수는 모두 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 것이다. (2)–(4)에서 $(X_n)$은 쌍마다 독립이고 모든 $X_n$이 $X_1$과 같은 분포를 갖는 확률변수열이며, $S_n = X_1 + \dots + X_n$이다.

다음이 성립한다.

1. (꼬리 확률의 합) $Z$가 $0$ 이상인 확률변수이면 $[0, \infty]$에서
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} P(Z > n) \le \mathbb{E}(Z) \\
   &\quad \le 1 + \sum_{n=1}^{\infty} P(Z > n)
   \end{aligned}
   $$
   이다. 특히 $\mathbb{E}(Z) < \infty$인 것은 정확히 이 합이 유한할 때이다.
2. (에테마디의 강법칙) $X_1$이 적분가능하면 $S_n/n$은 $\mathbb{E}(X_1)$로 거의 확실히 수렴한다.
3. (L¹ 수렴) $X_1$이 적분가능하면 $S_n/n$은 $\mathbb{E}(X_1)$로 L¹ 수렴한다.
4. (함수의 평균과 빈도) $g : \mathbb{R} \to \mathbb{R}$가 보렐 가측이고 $g(X_1)$이 적분가능하면
   $$
   \frac{1}{n}\sum_{i=1}^{n} g(X_i)
   $$
   는 $\mathbb{E}(g(X_1))$로 거의 확실히, 또 L¹ 수렴한다. 특히 $B$가 보렐 집합이면 $X_i(\omega) \in B$인 $i \le n$의 개수를 $n$으로 나눈 것은 $P(X_1 \in B)$로 거의 확실히 수렴한다.
:::

:::english
All random variables live on a probability space $(\Omega, \mathcal{F}, P)$. In (2)–(4), $(X_n)$ is a pairwise independent sequence in which every $X_n$ has the same law as $X_1$, and $S_n = X_1 + \dots + X_n$.

1. If $Z \ge 0$ is a random variable, then $\sum_{n=1}^{\infty} P(Z > n) \le \mathbb{E}(Z) \le 1 + \sum_{n=1}^{\infty} P(Z > n)$ in $[0, \infty]$.
2. (Etemadi's strong law) If $X_1$ is integrable, then $S_n/n \to \mathbb{E}(X_1)$ almost surely.
3. If $X_1$ is integrable, then $S_n/n \to \mathbb{E}(X_1)$ in $L^1$.
4. If $g : \mathbb{R} \to \mathbb{R}$ is Borel measurable and $g(X_1)$ is integrable, then $\frac{1}{n}\sum_{i=1}^{n} g(X_i) \to \mathbb{E}(g(X_1))$ almost surely and in $L^1$. In particular, for every Borel set $B$ the proportion of $i \le n$ with $X_i \in B$ converges to $P(X_1 \in B)$ almost surely.
:::

## 직관

여론 조사에서 표본을 늘리면 비율이 참값에 다가갑니다. 이 정리는 그 말을 아주 적은 가정으로 증명합니다. 분산이 없어도 되고, 확률변수들이 한꺼번에 독립이 아니라 둘씩만 독립이어도 됩니다. 분포가 모두 같고 평균이 있으면 충분합니다.

증명에는 세 가지 생각이 들어갑니다. 첫째, $i$번째 값이 $i$보다 크면 $0$으로 바꿉니다. 평균이 있으면 이렇게 바뀌는 일은 거의 확실히 유한 번뿐이라 평균의 극한에는 흔적이 남지 않습니다. 그 대신 잘라 낸 값에는 분산이 생깁니다. 둘째, 모든 $n$을 보지 않고 일정한 비율로 커지는 번호만 봅니다. 그런 번호는 드물어서 벗어날 확률을 모두 더해도 유한합니다. 셋째, 값이 $0$ 이상이면 합은 줄어들지 않습니다. 내리막이 없는 산길에서 두 표지판의 높이를 알면 그 사이 어디에서나 높이가 둘 사이에 있는 것과 같습니다. 번호의 비율을 $1$에 가깝게 잡으면 사이가 좁아집니다.

이산 확률과정에서 본 [[strong-law-of-large-numbers|큰 수의 강법칙]]과는 놓인 자리가 다릅니다. 그 항목은 유한한 시각으로 정해지는 집합들에 확률을 준 틀에서 말하고, 이 항목은 σ-대수 위의 확률공간에서 실수값을 갖는 확률변수를 다룹니다. 여기서는 쌍마다 독립만 씁니다.

## 증명

:::idea
양의 부분과 음의 부분으로 나누어 $X_i \ge 0$이라 한다. $Y_i = X_i\chi_{\{X_i \le i\}}$로 자르면 분산이 생기고 평균의 극한은 그대로이다. 번호 $k_n$을 $\alpha^n$ 가까이에 잡으면 $\sum_{k_n \ge i} 1/k_n^2$이 $1/i^2$의 상수배 이하라서, 체비쇼프 부등식의 오른쪽을 모두 더한 것이 $\mathbb{E}(X_1)$의 상수배로 막힌다. 사이의 번호는 $S_n$이 단조증가인 것으로 메운다.
:::

:::hint
(1)에서 $n < z$인 자연수 $n$의 개수를 $z$와 견주어라.
:::

:::hint
$x \ge 0$이고 $j$가 $x$ 이상인 가장 작은 자연수이면 $x^2\sum_{i=j}^{\infty} 1/i^2 \le 2x$이다.
:::

:::hint
$k_n \le j < k_{n+1}$이면 $S_{k_n} \le S_j \le S_{k_{n+1}}$이다. 이것을 $j$로 나누어라.
:::

:::proof
**(1)** 실수 $z \ge 0$에서 $n < z$인 자연수 $n$의 개수를 $N(z)$라 하자. $n < z$인 자연수는 $1, \dots, N(z)$이므로 $N(z) \le z$이고, $N(z) + 1$은 그런 수가 아니므로 $z \le N(z) + 1$이다. $N(Z) = \sum_{n=1}^{\infty} \chi_{\{Z > n\}}$이므로 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $\mathbb{E}(N(Z)) = \sum_{n=1}^{\infty} P(Z > n)$이다. $N(Z) \le Z \le N(Z) + 1$의 기댓값을 견주면 된다.

**(가) 함수를 씌우기.** $g : \mathbb{R} \to \mathbb{R}$가 보렐 가측이면 $(g(X_n))$도 쌍마다 독립이고 모두 같은 분포를 갖는다. 실제로 보렐 집합 $B$에서 $\{g(X_n) \in B\} = \{X_n \in g^{-1}(B)\}$이므로 그 확률은 $n$에 따라 바뀌지 않고, [[independence-of-sigma-algebras|σ-대수의 독립]]의 (6)의 (i)에 의해 $\sigma(g(X_n)) \subseteq \sigma(X_n)$이므로 그 항목의 (1)에 의해 두 항씩 독립이다.

**(2)** $X_n = X_n^+ - X_n^-$이다. (가)에 의해 $(X_n^+)$와 $(X_n^-)$는 각각 (2)의 가정을 만족하므로, 두 열에서 얻은 수렴을 빼면 된다. 그러므로 모든 $X_n \ge 0$이라 하고 $\mu = \mathbb{E}(X_1)$로 쓴다.

*자르기.* $Y_i = X_i\chi_{\{X_i \le i\}}$, $T_n = Y_1 + \dots + Y_n$이라 하자. (1)에 의해
$$
\begin{aligned}
\sum_{i=1}^{\infty} P(X_i \ne Y_i) &= \sum_{i=1}^{\infty} P(X_1 > i) \\
&\le \mu < \infty
\end{aligned}
$$
이므로 [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)에 의해 거의 확실히 유한 개를 뺀 모든 $i$에서 $X_i = Y_i$이다. 그런 점에서 $(S_n - T_n)$은 어떤 번호부터 바뀌지 않으므로 $(S_n - T_n)/n$은 $0$으로 수렴한다. 같은 분포를 가지므로 $\mathbb{E}(Y_i) = \mathbb{E}(X_1;\,X_1 \le i)$이고, 이것은 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $\mu$로 수렴한다. [[strong-law-with-summable-variances|콜모고로프의 강법칙과 크로네커 보조정리]]의 (1)에 의해 $\mathbb{E}(T_n)/n$도 $\mu$로 수렴한다.

*드문 번호.* $m$을 자연수라 하고 $\alpha = 1 + 1/m$이라 하자. $k_n$을 $\alpha^n$ 이하인 가장 큰 정수라 하면([[archimedean-property|아르키메데스 성질]]의 (4)) $1 \le k_n \le k_{n+1}$이다. $\alpha^n - 1 < k_n \le \alpha^n$이므로 $k_n/\alpha^n$은 $1$로, $k_{n+1}/k_n$은 $\alpha$로 수렴하고 $k_n$은 끝없이 커진다. 또 $k_n > \alpha^n/2$이다. $\alpha^n \ge 2$이면 $\alpha^n - 1 \ge \alpha^n/2$이고, $\alpha^n < 2$이면 $k_n = 1$이기 때문이다. 자연수 $i$에 대하여 $\alpha^n \ge i$인 가장 작은 자연수를 $n_0$이라 하면, $k_n \ge i$인 $n$은 $n_0$ 이상이므로
$$
\begin{aligned}
\sum_{n\,:\,k_n \ge i} \frac{1}{k_n^2} &\le 4\sum_{n=n_0}^{\infty} \alpha^{-2n} \\
&= \frac{4\alpha^{-2n_0}}{1 - \alpha^{-2}} \le \frac{C}{i^2}
\end{aligned}
$$
이다. 여기서 $C = 4/(1 - \alpha^{-2})$이다. 왼쪽은 $k_n \ge i$인 번호 $n$마다 더한 것이고, $k_n$의 값이 겹쳐도 된다.

*벗어날 확률의 합.* $(Y_i)$는 쌍마다 독립이고 $0 \le Y_i \le i$이므로 분산이 있다. $\operatorname{Var}(Y_i) \le \mathbb{E}(Y_i^2) = \mathbb{E}(X_1^2;\,X_1 \le i)$이므로, $\varepsilon > 0$일 때 체비쇼프 부등식([[probability-space|확률공간과 확률변수]]의 (5)의 (iv))과 [[expectation-of-independent-products|독립과 곱의 기댓값]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
&\varepsilon^2 \sum_{n=1}^{\infty} P\bigl(|T_{k_n} - \mathbb{E}(T_{k_n})| \ge \varepsilon k_n\bigr) \\
&\quad \le \sum_{n=1}^{\infty} \frac{1}{k_n^2}\sum_{i=1}^{k_n} \mathbb{E}(X_1^2;\,X_1 \le i) \\
&\quad = \sum_{i=1}^{\infty} \mathbb{E}(X_1^2;\,X_1 \le i) \sum_{n\,:\,k_n \ge i} \frac{1}{k_n^2} \\
&\quad \le C\,\sum_{i=1}^{\infty} \frac{1}{i^2}\,\mathbb{E}(X_1^2;\,X_1 \le i)
\end{aligned}
$$
이다. 셋째 줄은 [[nonnegative-double-series|0 이상인 이중급수의 합의 순서 바꾸기]]의 (2)이다. 마지막 합은 [[termwise-integration-of-nonnegative-series|항별 적분]]의 (1)에 의해 점마다의 값이
$$
X_1^2 \sum_{i\,:\,i \ge X_1} \frac{1}{i^2}
$$
인 확률변수의 기댓값이다. 실수 $x \ge 0$에 대하여 $j$를 $x$ 이상인 가장 작은 자연수라 하자. $i \ge 2$이면 $1/i^2 \le 1/(i-1) - 1/i$이므로
$$
\sum_{i=j}^{\infty} \frac{1}{i^2} \le \frac{1}{j^2} + \frac{1}{j} \le \frac{2}{j}
$$
이고, $x \le j$이므로 $x^2 \cdot 2/j \le 2x$이다. 따라서 마지막 합은 $2\mu$ 이하이고, 벗어날 확률의 합은 $2C\mu/\varepsilon^2$ 이하인 실수이다.

$\varepsilon = 1/p$($p$는 자연수)마다 [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 (1)을 쓰면, 거의 확실히 모든 $p$에서 어떤 번호부터 $|T_{k_n} - \mathbb{E}(T_{k_n})| < k_n/p$이다. $k_n$이 끝없이 커지므로 $\mathbb{E}(T_{k_n})/k_n$은 $\mu$로 수렴하고, 따라서 $T_{k_n}/k_n$과 $S_{k_n}/k_n$은 거의 확실히 $\mu$로 수렴한다.

*사이 메우기.* $S_{k_n}(\omega)/k_n$이 $\mu$로 수렴하는 $\omega$를 잡자. $j \ge k_1$인 자연수 $j$에 대하여 $k_n \le j$인 가장 큰 $n$을 잡으면 $k_n \le j < k_{n+1}$이고, $j$가 커지면 이 $n$도 끝없이 커진다. $X_i \ge 0$이므로 그 점에서
$$
\begin{aligned}
\frac{S_{k_n}}{k_n} \cdot \frac{k_n}{k_{n+1}} &\le \frac{S_j}{j} \\
&\le \frac{S_{k_{n+1}}}{k_{n+1}} \cdot \frac{k_{n+1}}{k_n}
\end{aligned}
$$
이다. 왼쪽은 $\mu/\alpha$로, 오른쪽은 $\alpha\mu$로 수렴한다. 그러므로 모든 $\eta > 0$에서, 충분히 큰 $j$마다 $\mu/\alpha - \eta \le S_j/j \le \alpha\mu + \eta$이다. 이것은 자연수 $m$마다 확률이 $1$인 사건 위에서 성립하므로 거의 확실히 모든 $m$에서 성립한다. $m$이 커지면 $\alpha = 1 + 1/m$은 $1$로 수렴하므로 그런 점에서 $S_j/j$는 $\mu$로 수렴한다.

**(3)** 자연수 $K$에 대하여 $X_i' = X_i\chi_{\{|X_i| \le K\}}$, $X_i'' = X_i - X_i'$이라 하고 그 합을 $S_n'$, $S_n''$이라 하자. (가)에 의해 $(X_i')$은 쌍마다 독립이고 $\operatorname{Var}(X_i') \le K^2$이므로 $\operatorname{Var}(S_n') \le nK^2$이다. [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (3)에 의해
$$
\begin{aligned}
&\mathbb{E}\Bigl(\Bigl|\frac{S_n}{n} - \mathbb{E}(X_1)\Bigr|\Bigr) \\
&\quad \le \Bigl\lVert \frac{S_n' - \mathbb{E}(S_n')}{n} \Bigr\rVert_2 \\
&\qquad + \frac{2}{n}\sum_{i=1}^{n} \mathbb{E}(|X_i''|) \\
&\quad \le \frac{K}{\sqrt{n}} + 2\,\mathbb{E}(|X_1|;\,|X_1| > K)
\end{aligned}
$$
이다. $K$가 커지면 $|X_1|\chi_{\{|X_1| > K\}}$는 점마다 $0$으로 수렴하고 $|X_1|$ 이하이므로, [[l1-convergence-and-almost-everywhere|L¹ 수렴과 μ-거의 어디서나 수렴]]의 (2)에 의해 마지막 항은 $0$으로 수렴한다. $\varepsilon > 0$이 주어지면 $K$를 먼저 잡아 마지막 항을 $\varepsilon$ 이하로 하고, 그 뒤 $n$을 크게 잡는다.

**(4)** (가)에 의해 $(g(X_n))$은 (2)와 (3)의 가정을 만족한다. 둘째 문장은 $g = \chi_B$인 경우이다. 이때 $\mathbb{E}(\chi_B(X_1)) = P(X_1 \in B)$이다.
:::

## 예시와 반례

:::example[꼬리 확률의 합으로 본 기댓값]
주사위의 눈을 $Z$라 하면 $P(Z > n) = (6-n)/6$($n \le 6$)이고 $n \ge 6$에서는 $0$입니다. 꼬리 확률의 합은 $(5 + 4 + 3 + 2 + 1)/6 = 2.5$이고 $\mathbb{E}(Z) = 3.5$이므로 (1)의 오른쪽 부등식이 등식이 됩니다. $Z$가 값이 $1/2$인 상수함수이면 꼬리 확률의 합은 $0$이고 기댓값은 $1/2$이라 두 부등호가 모두 등호가 아닙니다.
:::

:::counterexample[같은 분포를 갖지만 쌍마다 독립이 아닐 때]
동전 하나를 던져 앞면이면 $1$, 뒷면이면 $0$인 $X$를 잡고 모든 $n$에서 $X_n = X$라 합시다. 모두 같은 분포를 갖고 적분가능하지만 $S_n/n = X$이므로 어느 점에서도 $\mathbb{E}(X) = 1/2$로 수렴하지 않습니다.
:::

:::counterexample[독립이고 기댓값이 모두 같지만 분포가 다를 때]
[[convergence-of-random-series|독립인 항의 급수의 수렴]]의 (6)의 확률공간에서 $X_n = (n+1)^2\chi_{A_n}$이라 합시다. 독립이고 기댓값이 모두 $1$이지만 점마다 $0$이 아닌 항이 유한 개라서 $S_n/n$은 모든 점에서 $0$으로 수렴합니다. 기댓값이 같다는 것만으로는 같은 분포라는 가정을 대신할 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $X_i \ge 0$이라는 것은 어디에 쓰였는가?]
사이를 메우는 곳에서 꼭 필요합니다. $S_{k_n} \le S_j \le S_{k_{n+1}}$은 더하는 항이 $0$ 이상이라서 성립합니다. 부호가 섞이면 두 번호 사이에서 합이 크게 오르내릴 수 있으므로, 먼저 양의 부분과 음의 부분으로 나누었습니다.
:::

:::check[쌍마다 독립이고 같은 분포를 갖는 열이 주어졌고 $X_1$의 분산이 있다고 하자. $\frac{1}{n}\sum_{i=1}^{n} X_i^2$은 어디로 가는가?]
$g(x) = x^2$으로 (4)를 쓰면 $\mathbb{E}(X_1^2)$으로 거의 확실히, 또 L¹ 수렴합니다. 분산이 있다는 것은 $X_1^2$이 적분가능하다는 것이므로 가정이 성립합니다. $X_1^2$의 분산은 없어도 됩니다.
:::
