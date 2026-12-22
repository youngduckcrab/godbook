---
title: 셋째 적률로 쓴 첫 어림
title_en: A First Error Bound in Terms of Third Moments
aliases: [바꾸기로 얻는 누적분포함수의 어림, 중심극한정리의 네제곱근 어림, explicit error bound by smoothing]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "서로 독립이고 기댓값이 0, 분산의 합이 1 이며 셋째 적률의 합 β 가 유한한 항의 합 S 에서, S 의 누적분포함수와 표준정규 누적함수의 차는 모든 점에서 β 의 네제곱근의 6/5 배 이하이다. 같은 분포를 갖는 n 개의 항이면 이 어림은 n 의 여덟제곱근에 반비례한다. 극한이 아니라 n 하나에서 성립하는 부등식이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, finite-sum-of-reals, trigonometric-values-and-pi-estimates, extended-nonnegative-reals, series-in-extended-nonnegative-reals, discrete-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation, variance, standard-normal-cumulative-function, cumulative-distribution-function, smoothed-indicator-function, kolmogorov-distance-by-smoothing, sums-of-random-signs, swapping-one-summand, sign-bundle-comparison, lyapunov-central-limit-theorem]
proof: full
sources:
  - ref: vershynin-berry-esseen
    loc: "Theorem 0.1 (p.1); 7. Smoothing, Lemma 7.1 과 그 앞의 문단 (p.12); 11. Proof of Theorem 0.1, ε 을 정하는 곳 (p.16)"
    checked: original
    note: "가정이 같은 정리이다. 출처의 결론은 차가 셋째 적률의 합의 상수배 이하라는 것이어서, 그 합이 작을 때 네제곱근이 나오는 이 항목의 (1)보다 작은 어림을 준다. 정리의 진술은 상수 C 의 값을 밝히지 않고 절대 상수라고만 한다. 출처의 Lemma 7.1 도 지시함수를 폭 ε 인 함수로 매끄럽게 하고 ε 의 상수배를 오차로 치르는데, ε 을 셋째 적률의 합의 상수배로 잡는다. 확인 질문 '비탈의 폭을 β 의 네제곱근 대신 β 자체로 잡으면 어떻게 되는가?'가 묻는 크기의 폭이다. 출처는 시험함수의 도함수만으로 누르지 않고 스타인의 방법과 귀납을 함께 써서 그 폭으로 증명을 닫는다."
  - ref: ross-fundamentals-stein-method
    loc: "1. Introduction, Theorem 1.1 (p.2); 1.1.1 Probability Metrics, Proposition 1.2 의 2 와 그 증명 (p.5–6)"
    checked: original
    note: "같은 분포를 갖고 기댓값이 0, 분산이 1 이며 셋째 적률이 유한한 항에서 누적분포함수의 차가 1.88·E|X₁|³/√n 이하라는 베리–에센 정리의 진술이다. 출처는 여기서 증명하지 않는다. (2)는 같은 가정에서 1/√n 의 네제곱근의 상수배를 준다. Proposition 1.2 의 2 는 반직선의 지시함수를 폭 ε 인 꺾은선으로 바꾸고 두 오차의 합이 작아지도록 ε 을 제곱근으로 정해, 바서슈타인 거리의 어림을 누적분포함수의 차의 어림으로 옮긴다. 폭을 정해 두 오차를 맞추는 발상이 이 항목의 증명과 같고, 이 항목은 셋째 도함수까지 쓰므로 네제곱근이 나온다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이고, 분산은 [[variance|분산]]의 것이며, $|X|^3$은 [[sums-of-random-signs|공정한 부호의 합]]의 것이다. 누적분포함수 $F_S$는 [[cumulative-distribution-function|누적분포함수]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $n$을 자연수, $(\Omega, m)$을 이산 확률공간이라 하자.

1. (분산의 합이 $1$인 경우) $X_1, \dots, X_n$이 $(\Omega, m)$ 위의 서로 독립인 확률변수로서 모두 분산이 있고 기댓값이 $0$이며 $\sum_{k=1}^{n} \operatorname{Var}(X_k) = 1$이라 하자. $S = X_1 + \cdots + X_n$으로 두자. $\beta = \sum_{k=1}^{n} \mathbb{E}(|X_k|^3) < \infty$이면 $\beta > 0$이고, 모든 실수 $x$에서
   $$
   |F_S(x) - \Phi(x)| \le \frac{6}{5}\sqrt{\sqrt{\beta}}
   $$
   이다.
2. (같은 분포의 합) $Y_1, \dots, Y_n$이 $(\Omega, m)$ 위의 서로 독립이고 같은 분포를 갖는 확률변수로서 분산이 있고, $\mu = \mathbb{E}(Y_1)$, $\sigma = \sqrt{\operatorname{Var}(Y_1)} > 0$, $\rho = \mathbb{E}(|Y_1 - \mu|^3) < \infty$라 하자. 그러면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{Y_1 + \cdots + Y_n - n\mu}{\sigma\sqrt{n}} \le x\Bigr) \\
   &\qquad - \Phi(x)\Bigr| \\
   &\quad \le \frac{6}{5}\sqrt{\sqrt{\frac{\rho}{\sigma^3\sqrt{n}}}}
   \end{aligned}
   $$
   이다.
:::

:::english
Mutual independence, variance, $|X|^3$, the cumulative distribution function $F_S$, $\Phi$, and square roots are those of the corresponding entries. Let $n$ be a natural number and $(\Omega, m)$ a discrete probability space.

1. (Variances summing to $1$) Let $X_1, \dots, X_n$ be mutually independent random variables on $(\Omega, m)$, each with a variance and with expected value $0$, and let $\sum_{k=1}^{n} \operatorname{Var}(X_k) = 1$. Put $S = X_1 + \cdots + X_n$. If $\beta = \sum_{k=1}^{n} \mathbb{E}(|X_k|^3) < \infty$, then $\beta > 0$ and for every real $x$
   $$
   |F_S(x) - \Phi(x)| \le \frac{6}{5}\sqrt{\sqrt{\beta}}.
   $$
2. (Identically distributed summands) Let $Y_1, \dots, Y_n$ be mutually independent, identically distributed random variables on $(\Omega, m)$ having a variance, with $\mu = \mathbb{E}(Y_1)$, $\sigma = \sqrt{\operatorname{Var}(Y_1)} > 0$ and $\rho = \mathbb{E}(|Y_1 - \mu|^3) < \infty$. Then for every real $x$
   $$
   \begin{aligned}
   &\Bigl|P\Bigl(\frac{Y_1 + \cdots + Y_n - n\mu}{\sigma\sqrt{n}} \le x\Bigr) \\
   &\qquad - \Phi(x)\Bigr| \\
   &\quad \le \frac{6}{5}\sqrt{\sqrt{\frac{\rho}{\sigma^3\sqrt{n}}}}.
   \end{aligned}
   $$
:::

## 직관

시험함수의 기댓값끼리는 $\beta$의 상수배만큼 가깝습니다. 그런데 누적분포함수는 계단에서 뚝 떨어지는 함수의 기댓값이라 시험함수가 아닙니다. 폭 $\delta$의 비탈로 계단을 대신하면 두 가지 값을 치릅니다. 비탈이 넓으면 계단과 달라서 $\delta$에 비례하는 오차가 생기고, 비탈이 가파르면 셋째 도함수가 $1/\delta^3$만큼 커집니다.

사진의 초점을 맞추는 일과 비슷합니다. 너무 흐리게 하면 경계가 뭉개지고, 너무 날카롭게 하면 잡음이 커집니다. $\delta$와 $\beta/\delta^3$이 비슷해지는 자리, 곧 $\delta^4$이 $\beta$와 비슷한 자리에서 전체가 가장 작고 그 값이 $\beta$의 네제곱근 정도입니다.

$\beta$ 자체가 아니라 네제곱근이 나온 것은 비탈을 쓴 값입니다. 항이 $n$개인 같은 분포의 합에서 $\beta$는 $1/\sqrt{n}$의 상수배이므로 어림은 $n$이 커져도 매우 느리게 줄어듭니다. 그래도 극한만 말하는 정리와 달리 $n$ 하나를 정해 놓고 쓸 수 있는 부등식입니다.

## 증명

:::idea
부호 다발로 바꾸기의 (2)를 매끄럽게 하기 부등식에 넣고, 비탈의 폭을 $\beta$의 네제곱근의 $4$배로 잡는다.
:::

:::hint
$K = \frac{(1 + \sqrt{3})\beta}{6}$로 두면 매끄럽게 하기 부등식의 가정이 됩니다.
:::

:::hint
상수는 $\pi > 3$과 $\sqrt{3} < 7/4$만으로 $6/5$보다 작게 닫힙니다.
:::

:::proof
**1의 증명.** $K = \frac{(1 + \sqrt{3})\,\beta}{6}$로 두자. $\beta < \infty$이므로 $K$는 $0$ 이상인 실수이다. $h$가 시험함수이고 $|h'''| \le B_3$이라 하자. $h''$은 유계이므로 $|h''| \le B_2$인 $B_2$가 있고, [[sign-bundle-comparison|부호 다발로 바꾸기]]의 (2)에 의해
$$
\Bigl|\mathbb{E}(h(S)) - \int h\varphi\Bigr| \le K B_3
$$
이다. 곧 $W = S$에서 [[kolmogorov-distance-by-smoothing|매끄럽게 하기 부등식]]의 (2)의 가정이 성립한다. 그 (ii)에 의해 $K > 0$이고 따라서 $\beta > 0$이다. $\kappa = \sqrt{\sqrt{\beta}}$로 두면 $\kappa > 0$이고 $\kappa^4 = \beta$이다. 같은 (2)의 (i)에 $\delta = 4\kappa$를 넣으면 모든 실수 $x$에서
$$
\begin{aligned}
&|F_S(x) - \Phi(x)| \\
&\quad \le \frac{4\kappa}{2\sqrt{2\pi}} \\
&\qquad + \frac{105}{2 \cdot 64\,\kappa^3}\cdot\frac{(1 + \sqrt{3})\,\kappa^4}{6} \\
&\quad = \kappa\,\Bigl(\frac{2}{\sqrt{2\pi}} + \frac{35\,(1 + \sqrt{3})}{256}\Bigr)
\end{aligned}
$$
이다.

괄호 안이 $6/5$보다 작음을 보인다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi$이므로 $2\pi > 6$이고, $\bigl(\frac{41}{100}\bigr)^2 = \frac{1681}{10000} > \frac16$이므로 $\frac{1}{\sqrt{2\pi}} < \frac{1}{\sqrt{6}} < \frac{41}{100}$이다. $\bigl(\frac74\bigr)^2 = \frac{49}{16} > 3$이므로 $\sqrt{3} < \frac74$이고 $\frac{35(1 + \sqrt{3})}{256} < \frac{35}{256}\cdot\frac{11}{4} = \frac{385}{1024}$이다. $385 \cdot 50 = 19250 < 19456 = 19 \cdot 1024$이므로 $\frac{385}{1024} < \frac{19}{50}$이다. 따라서 괄호 안은
$$
\frac{82}{100} + \frac{19}{50} = \frac{6}{5}
$$
보다 작다.

**2의 증명.** $X_k = \frac{Y_k - \mu}{\sigma\sqrt{n}}$으로 두자. 독립인 확률변수의 (4)의 (ii)에 의해 $X_1, \dots, X_n$은 서로 독립이고, 같은 분포를 가지므로 분산의 (3), (5)의 (iii)과 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (5)에 의해 모든 $k$에서 $\mathbb{E}(X_k) = 0$, $\operatorname{Var}(X_k) = 1/n$이고
$$
\mathbb{E}(|X_k|^3) = \frac{\rho}{\sigma^3\,n\sqrt{n}}
$$
이다. 분산의 합은 $1$이고 $\beta = \frac{\rho}{\sigma^3\sqrt{n}}$이다. $X_1 + \cdots + X_n$은 $\frac{Y_1 + \cdots + Y_n - n\mu}{\sigma\sqrt{n}}$이므로 (1)을 쓴다.
:::

## 예시와 반례

:::example[공정한 부호 n 개의 합]
$\mu = 0$, $\sigma = \rho = 1$이므로 (2)의 오른쪽은 $\frac65$를 $n$의 여덟제곱근으로 나눈 수입니다. $n = 256$이면 여덟제곱근이 $2$이므로 $\frac35$이고, $n = 10^8$이면 $\frac{12}{100}$입니다. 실제로 가장 큰 차는 $n = 256$에서 약 $0.025$입니다. 어림은 맞지만 많이 헐겁습니다.
:::

:::example[아무것도 말하지 않는 범위]
누적분포함수의 값은 모두 $0$과 $1$ 사이에 있으므로 차는 늘 $1$ 이하입니다. (1)의 오른쪽이 $1$ 이상인 것은 $\beta \ge \bigl(\frac56\bigr)^4 = \frac{625}{1296}$일 때이고, 이 수는 약 $0.482$입니다. 공정한 부호의 합에서는 $\beta = 1/\sqrt{n}$이므로 $n \le 4$이면 (1)이 새로 주는 것이 없고 $n = 5$부터 $1$보다 작은 어림이 나옵니다.
:::

:::counterexample[셋째 적률이 작지만 분산의 합이 1 이 아닌 항]
모든 $X_k$가 값이 $0$인 상수이면 $\beta = 0$이고 (1)의 오른쪽은 $0$입니다. $F_S(0) = 1$이고 $\Phi(0) = 1/2$이므로 부등식이 깨집니다. 분산의 합이 $1$이라는 가정은 $\beta$가 $0$이 되지 못하게도 합니다.
:::

## 확인 질문

:::check[(1)에서 중심극한정리의 어떤 경우가 따라오는가?]
표준화된 삼각배열에서 셋째 적률의 합 $\beta$가 $n$이 커질 때 $0$으로 가면 (1)의 오른쪽도 $0$으로 가므로 줄마다의 합이 $\Phi$로 분포수렴합니다. [[lyapunov-central-limit-theorem|랴푸노프의 조건]]의 (2)에서 $p = 3$인 경우입니다. 오른쪽에 $x$가 없으므로 모든 $x$에서 한꺼번에 가까워지는 것도 보입니다.
:::

:::check[비탈의 폭을 β 의 네제곱근 대신 β 자체로 잡으면 어떻게 되는가?]
$\delta = \beta$이면 첫 항은 $\beta$의 상수배로 작아지지만 둘째 항은 $\beta/\beta^3 = 1/\beta^2$의 상수배가 되어 $\beta$가 작을수록 커집니다. 두 항이 함께 작아지려면 $\delta$는 $0$으로 가되 $\beta$의 세제곱근보다는 느리게 가야 합니다.
:::
