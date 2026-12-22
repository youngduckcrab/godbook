---
title: 매끄럽게 하기 부등식
title_en: A Smoothing Inequality for Distribution Functions
aliases: [누적분포함수의 차와 시험함수, 시험함수에서 누적분포함수로, smoothing inequality, "|F_W(x) − Φ(x)| ≤ δ/(2√(2π)) + 105K/(2δ³)"]
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "매끄럽게 한 지시함수의 기댓값과 표준정규 밀도로 잰 평균의 차가 모두 η 이하이면, 누적분포함수와 Φ 의 차는 어디서나 δ/(2√(2π)) + η 이하이다. 모든 시험함수 h 에서 차가 K 와 |h‴| 의 상한의 곱 이하이면, 누적분포함수의 차는 (3/2)K^{1/4} 이하이다. K 가 작아도 네제곱근을 거치면서 어림이 많이 나빠진다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, continuous-function, discrete-probability-space, random-variable-and-its-distribution, expectation, standard-normal-cumulative-function, normal-cumulative-function-values, cumulative-distribution-function, convergence-in-distribution, normal-mean-of-bounded-continuous-function, smoothed-indicator-function]
proof: full
sources:
  - ref: vershynin-berry-esseen
    loc: "7. Smoothing, Lemma 7.1 과 그 증명 (p.12)"
    checked: original
    note: "출처의 Lemma 7.1 은 직선으로 이은 함수 h_a 로 두 누적분포함수의 차의 상한을 기댓값의 차의 상한과 Mε 의 합으로 누른다. (1)이 같은 꼴의 부등식이고, 여기서는 한쪽을 적분 ∫hφ 로 두며 비탈을 이음 다항식으로 하고 둘째 항이 δ/(2√(2π)) 이다."
  - ref: ross-fundamentals-stein-method
    loc: "1.1.1 Probability Metrics, Proposition 1.2 의 2 (p.5)와 그 증명 (p.6)"
    checked: original
    note: "출처는 립시츠 상수가 1 인 함수들의 기댓값의 차에서 누적분포함수의 차를 √(2C·d_W) 로 얻고, 그때 ε 을 두 항이 맞도록 고른다. (2)의 (iii)은 셋째 도함수의 상한에서 시작해 같은 방법으로 δ 를 고른 것이라 제곱근 대신 네제곱근이 나온다."
  - ref: chatterjee-survey-stein-method
    loc: "1. Introduction, Proposition 1.1 과 그 증명 (p.2–3)"
    checked: original
    note: "직선으로 이은 함수로 끼운 뒤 'optimizing over ε' 로 제곱근 꼴의 어림을 얻는다. 끼우는 방법과 폭을 고르는 순서가 이 항목과 같다."
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 의 증명 (p.2–3)"
    checked: original
    note: "두 매끄러운 함수로 P(Sₙ ≤ x) 를 끼우는 부분이 (1)의 증명과 같다. 출처는 극한만 말하고 차의 크기는 적지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
누적분포함수 $F_W$는 [[cumulative-distribution-function|누적분포함수]]의 것이고, $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $\int h\varphi$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 것이고, 시험함수와 $|h'''| \le B_3$이라는 말, 함수 $h_{a,\delta}$는 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이다. 제곱근은 [[square-root-exists|제곱근의 존재]]의 것이다. $W$를 이산 확률공간 위의 확률변수라 하자.

1. (폭 하나에서의 부등식) $\delta$가 양의 실수, $\eta$가 $0$ 이상인 실수이고, 모든 실수 $a$에서
   $$
   \Bigl|\mathbb{E}(h_{a,\delta}(W)) - \int h_{a,\delta}\,\varphi\Bigr| \le \eta
   $$
   이면, 모든 실수 $x$에서
   $$
   \begin{aligned}
   &|F_W(x) - \Phi(x)| \\
   &\quad \le \frac{\delta}{2\sqrt{2\pi}} + \eta
   \end{aligned}
   $$
   이다.
2. (셋째 도함수의 상한으로) $K$가 $0$ 이상인 실수이고, 모든 시험함수 $h$와 $|h'''| \le B_3$인 모든 실수 $B_3$에서
   $$
   \Bigl|\mathbb{E}(h(W)) - \int h\varphi\Bigr| \le K B_3
   $$
   이라 하자. 그러면 다음이 성립한다.
   - (i) 모든 양의 실수 $\delta$와 모든 실수 $x$에서
     $$
     \begin{aligned}
     &|F_W(x) - \Phi(x)| \\
     &\quad \le \frac{\delta}{2\sqrt{2\pi}} + \frac{105\,K}{2\,\delta^3}
     \end{aligned}
     $$
     이다.
   - (ii) $K > 0$이다.
   - (iii) 모든 실수 $x$에서 $|F_W(x) - \Phi(x)| \le \dfrac{3}{2}\sqrt{\sqrt{K}}$이다.
:::

:::english
The distribution function $F_W$ and the function $\Phi$ are those of the corresponding entries. The number $\int h\varphi$ is the mean of $h$ against the standard normal density; test functions, the phrase $|h'''| \le B_3$, and the functions $h_{a,\delta}$ are those of the entry on the smoothed indicator function. Let $W$ be a random variable on a discrete probability space.

1. (Inequality for one width) If $\delta$ is a positive real number, $\eta$ is a real number $\ge 0$, and
   $$
   \Bigl|\mathbb{E}(h_{a,\delta}(W)) - \int h_{a,\delta}\,\varphi\Bigr| \le \eta
   $$
   for every real $a$, then for every real $x$
   $$
   \begin{aligned}
   &|F_W(x) - \Phi(x)| \\
   &\quad \le \frac{\delta}{2\sqrt{2\pi}} + \eta.
   \end{aligned}
   $$
2. (By the bound on the third derivative) Let $K$ be a real number $\ge 0$ such that
   $$
   \Bigl|\mathbb{E}(h(W)) - \int h\varphi\Bigr| \le K B_3
   $$
   for every test function $h$ and every real $B_3$ with $|h'''| \le B_3$. Then the following hold.
   - (i) For every positive real $\delta$ and every real $x$
     $$
     \begin{aligned}
     &|F_W(x) - \Phi(x)| \\
     &\quad \le \frac{\delta}{2\sqrt{2\pi}} + \frac{105\,K}{2\,\delta^3}.
     \end{aligned}
     $$
   - (ii) $K > 0$.
   - (iii) $|F_W(x) - \Phi(x)| \le \dfrac{3}{2}\sqrt{\sqrt{K}}$ for every real $x$.
:::

## 직관

매끄러운 함수의 기댓값이 얼마나 가까운지를 알 때, 누적분포함수가 얼마나 가까운지를 수로 말하는 부등식입니다. 뛰는 함수를 폭 $\delta$의 비탈로 바꾸면서 $\delta/(2\sqrt{2\pi})$를 잃고, 비탈의 기댓값을 견주면서 $\eta$를 잃습니다.

셋째 도함수로 어림할 때 $\eta$는 $K$에 $h_{a,\delta}'''$의 상한 $105/(2\delta^3)$을 곱한 것입니다. $\delta$를 줄이면 앞의 항은 작아지지만 뒤의 항은 $1/\delta^3$로 커집니다. 두 항이 비슷해지는 $\delta$는 $K$의 네제곱근 정도이고, 그때 전체도 그 정도입니다. (iii)이 그 선택을 적은 것입니다. $K$가 $1/\sqrt{n}$의 상수배이면 얻는 어림은 $n^{-1/8}$의 상수배입니다. $n$이 $100$배가 되어도 어림은 절반을 조금 넘게 남습니다.

(ii)는 이산 확률공간에서만 나오는 말입니다. $K = 0$이면 $F_W$가 $\Phi$와 같아야 하는데, 이산 확률변수의 누적분포함수는 어딘가에서 반드시 뜁니다.

## 증명

:::idea
$F_W(x)$를 $h_{x-\delta,\delta}$와 $h_{x,\delta}$의 기댓값 사이에 끼우고, 두 기댓값을 $\int h\varphi$로 바꾼 뒤 $\Phi(x)$로 바꾼다. (2)는 셋째 도함수의 상한을 $B_3$에 넣고 $\delta = 5\sqrt{\sqrt{K}}$로 둔다.
:::

:::hint
(ii)에서는 $K = 0$이라 놓고 (i)의 $\delta$를 마음대로 줄여 보세요.
:::

:::proof
[[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 번호를 "지시의 (1)"처럼 쓴다.

**1의 증명.** $x$를 실수라 하자. 지시의 (2), 가정, 지시의 (3)에 의해
$$
\begin{aligned}
F_W(x) &\le \mathbb{E}(h_{x,\delta}(W)) \\
&\le \int h_{x,\delta}\,\varphi + \eta \\
&\le \Phi(x) + \frac{\delta}{2\sqrt{2\pi}} + \eta, \\
F_W(x) &\ge \mathbb{E}(h_{x-\delta,\delta}(W)) \\
&\ge \int h_{x-\delta,\delta}\,\varphi - \eta \\
&\ge \Phi(x) - \frac{\delta}{2\sqrt{2\pi}} - \eta
\end{aligned}
$$
이다. 가정은 $a = x$와 $a = x - \delta$에서 썼다.

**2의 증명.** (i) 지시의 (1)에 의해 모든 실수 $a$에서 $h_{a,\delta}$는 시험함수이고 $|h_{a,\delta}'''| \le 105/(2\delta^3)$이다. 가정을 $B_3 = 105/(2\delta^3)$에 쓰면 (1)의 가정이 $\eta = 105K/(2\delta^3)$으로 성립한다.

(ii) $K = 0$이라 하면 (i)에 의해 모든 양의 실수 $\delta$에서 $|F_W(x) - \Phi(x)| \le \delta/(2\sqrt{2\pi})$이므로 모든 $x$에서 $F_W(x) = \Phi(x)$이다. $\Phi$는 연속함수이고([[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]에서 $\Phi$는 연속인 누적분포함수이다), 누적분포함수의 (6)에 의해 $F_W$는 연속이 아니므로 모순이다. 따라서 $K > 0$이다.

(iii) $\kappa = \sqrt{\sqrt{K}}$로 두면 (ii)에 의해 $\kappa > 0$이고 $\kappa^4 = K$이다. (i)에 $\delta = 5\kappa$를 넣고 [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (1)의 $1/\sqrt{2\pi} < 5/12$를 쓰면
$$
\begin{aligned}
&|F_W(x) - \Phi(x)| \\
&\quad \le \frac{5\kappa}{2}\cdot\frac{5}{12} + \frac{105\,\kappa^4}{250\,\kappa^3} \\
&\quad = \Bigl(\frac{25}{24} + \frac{21}{50}\Bigr)\kappa \\
&\quad = \frac{877}{600}\,\kappa < \frac{3}{2}\,\kappa
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[K = 1/10000 일 때 폭을 바꾸어 보기]
$K = 10^{-4}$이면 $\sqrt{\sqrt{K}} = 1/10$이고 (iii)은 차가 $0.15$ 이하라고 말합니다. (i)에 여러 폭을 넣어 보면 $\delta = 0.2$에서 약 $0.696$, $\delta = 0.5$에서 약 $0.142$, $\delta = 1$에서 약 $0.205$입니다. 너무 좁은 비탈도 너무 넓은 비탈도 좋지 않고, $0.5$ 근처가 알맞습니다.
:::

:::example[n 이 커질 때 어림이 작아지는 빠르기]
$C$가 양의 실수이고 자연수 $n$마다 $W_n$이 $K = C/\sqrt{n}$으로 (2)의 가정을 만족한다고 합시다. (iii)의 오른쪽은 $\frac{3}{2}\sqrt{\sqrt{C}}\;n^{-1/8}$입니다. $C = 1$일 때 $n = 10^8$이면 $0.15$이고, 이것을 반으로 줄이려면 $n$이 $256$배가 되어야 합니다. 분포수렴을 증명하기에는 충분하지만, 같은 $C = 1$에서 $n = 300$이면 $0.7$이 넘어 쓸 만한 수를 주지 않습니다.
:::

:::counterexample[한 폭에서만 가까운 상수 확률변수]
(1)의 결론에서 $\delta/(2\sqrt{2\pi})$를 뺄 수 없습니다. $W$가 값이 $0$인 상수이면 $F_W(0) = 1$이고 $\Phi(0) = 1/2$이라 차가 $1/2$입니다. $\delta = 100$으로 두면 $h_{a,100}$은 아주 완만해서, 모든 $a$에서 $|\mathbb{E}(h_{a,100}(W)) - \int h_{a,100}\varphi|$는 $0.001$보다 작습니다. 실제로 $h_{a,100}$을 $0$에서 일차식으로 어림하면 나머지는 $|h_{a,100}''|$의 상한의 절반에 $x^2$을 곱한 것 이하입니다. $\int x\varphi(x)\,dx = 0$이고 $\int x^2\varphi(x)\,dx = 1$이어서 차는 그 상한의 절반 이하, 곧 약 $0.0004$ 이하입니다. 넓은 비탈의 기댓값이 가깝다는 것만으로 누적분포함수가 가까워지지는 않습니다.
:::

## 확인 질문

:::check[K 가 16 분의 1 로 줄면 (iii)의 어림은 얼마나 줄어드는가?]
$\sqrt{\sqrt{1/16}} = 1/2$이므로 절반이 됩니다.
:::

:::check[K 가 1 보다 크면 (iii)은 무엇을 말하는가?]
오른쪽이 $3/2$보다 크므로 아무것도 말하지 않습니다. $F_W(x)$와 $\Phi(x)$는 모두 $0$과 $1$ 사이의 수여서 차는 언제나 $1$ 이하입니다. (iii)이 뜻을 가지려면 $\sqrt{\sqrt{K}}$가 $2/3$보다 작아야 합니다.
:::
