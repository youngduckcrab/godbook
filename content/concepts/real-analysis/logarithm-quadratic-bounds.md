---
title: 로그의 이차 어림
title_en: Quadratic Bounds for the Logarithm
aliases: [(1 + u)ln(1 + u) 의 어림, 로그의 세제곱 오차 어림, quadratic approximation of the logarithm, bound for (1 + u) log(1 + u)]
kind: lemma
field: real-analysis
msc: ["26D07", "26A09"]
level: undergrad
summary: −1 < u ≤ 1 이면 (1 + u)ln(1 + u) 와 u + u²/2 의 차가 (3/2)|u|³ 이하이고, |u| ≤ 1/2 이면 |ln(1 + u)| ≤ 2|u| 라는 것을 로그함수의 멱급수의 나머지 어림으로 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, finite-sum-of-reals, natural-logarithm, logarithm-power-series]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1절 Introduction, 식 (1)–(4)와 그 사이 문단 (p.3, cerf.txt 줄 90–133)"
    checked: original
    note: "출처 p.3 은 Feller 의 증명이 1 + j/ν = e^{j/ν + ⋯} 꼴의 어림(출처의 (1))에 기대고, 그 오차를 다루는 엄밀한 근거가 로그의 급수 전개를 등비급수와 견주는 것이라고 적는다. 출처는 그 급수 전개 대신 exp(t) ≥ 1 + t 와, t ∈ [0, 1/2] 에서 1/(1 − t) ≤ 1 + 2t (출처의 (4)) 같은 부등식만 쓰는 길을 택한다. 이 항목은 로그의 급수 전개의 나머지 어림(logarithm-power-series 의 (1))으로 세제곱 오차를 밝힌 어림을 만든다. (2)의 증명이 쓰는 (1 + u)^{-1} ≤ 2 (−1/2 ≤ u < 0)는 출처의 (4)에 t = −u 를 넣은 1/(1 + u) ≤ 1 + 2|u| 에서도 나온다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1절 Permutations, 연습문제 *19 의 (c) (p.90, prob.txt 줄 4601–4627)"
    checked: original
    note: "출처 연습문제 *19 의 (c)(p.90)는 작은 x 에서 log(1 + x) ∼ x − x²/2 라는 사실을 쓰라고 한다(행성 Zorg 의 생일 문제의 어림). 이 항목은 ∼ 대신 오차를 밝힌 부등식을 진술한다. (1)의 (1 + u)ln(1 + u) − u − u²/2 는 ln(1 + u) − u + u²/2 에 1 + u 를 곱하고 −u³/2 를 더한 것이다(증명의 첫 등식)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 최빈값 판정과 로그 어림의 상수를 수치로 확인"
updated: 2026-12-17
---

:::statement
자연로그 $\ln$은 [[natural-logarithm]]의 것이고, 절댓값은 [[absolute-value]]의 것이며, 거듭제곱 $u^2$, $u^3$은 [[power-of-a-real-number]]의 것이다.

$u$를 실수라 하자.

1. (세제곱 오차) $-1 < u \le 1$이면
   $$
   \begin{aligned}
   &\Bigl|(1 + u)\ln(1 + u) - u - \frac{u^2}{2}\Bigr| \\
   &\qquad \le \frac{3}{2}\,|u|^3
   \end{aligned}
   $$
   이다.
2. (일차 어림) $|u| \le 1/2$이면 $|\ln(1 + u)| \le 2\,|u|$이다.
:::

:::english
The natural logarithm $\ln$ is as in its entry, the absolute value is as in its entry, and the powers $u^2$, $u^3$ are as in the entry on powers of a real number.

Let $u$ be a real number.

1. (Cubic error) If $-1 < u \le 1$, then
   $$
   \begin{aligned}
   &\Bigl|(1 + u)\ln(1 + u) - u - \frac{u^2}{2}\Bigr| \\
   &\qquad \le \frac{3}{2}\,|u|^3.
   \end{aligned}
   $$
2. (Linear bound) If $|u| \le 1/2$, then $|\ln(1 + u)| \le 2\,|u|$.
:::

## 직관

함수 $(1 + u)\ln(1 + u)$는 $u = 0$에서 값이 $0$이고, $0$ 근처에서 $u + u^2/2$와 거의 같습니다. $\ln(1 + u) = u - u^2/2 + \cdots$에 $1 + u$를 곱하면 $u - u^2/2 + u^2 + \cdots = u + u^2/2 + \cdots$이 되기 때문입니다. (1)은 그 "$\cdots$"가 $|u|^3$의 상수배를 넘지 않는다는 것을 상수까지 밝힌 것입니다. 이 꼴은 이항확률을 스털링 공식으로 쓸 때 지수에 나오는 $k\ln(k/(np))$ 같은 항을 다루는 데 맞춰져 있습니다. $k = np(1 + u)$이면 그 항은 $np\,(1 + u)\ln(1 + u)$입니다.

상수 $3/2$는 넉넉하게 잡은 것입니다. 비 $\bigl|(1 + u)\ln(1 + u) - u - u^2/2\bigr|/|u|^3$을 계산해 보면 $u = 1/2$, $1$에서 $0.13$, $0.11$ 정도이고 $u = -1/2$에서 $0.23$ 정도이며, $u$가 $-1$에 다가가면 $(1 + u)\ln(1 + u)$가 $0$에 다가가므로 비는 $1/2$에 다가갑니다. $u$가 $-1$ 근처일 때 로그의 나머지가 커지는 것을 $1 + u$가 곱해져 눌러 주므로, 범위의 왼쪽 끝까지 하나의 상수로 됩니다.

(2)는 $|\ln(1 + u)|$가 $|u|$의 두 배를 넘지 않는다는 것입니다. 가정 $|u| \le 1/2$은 증명에서 $(1 + u)^{-1} \le 2$를 얻는 데 쓰입니다. 부등식 자체는 $u = -3/4$에서도 성립하지만($|\ln(1/4)| = 1.386\ldots < 1.5$), $u$가 $-1$에 다가가면 $|\ln(1 + u)|$는 얼마든지 커지므로 $u = -9/10$에서는 깨집니다(아래 반례).

## 증명

:::idea
[[logarithm-power-series|로그함수의 멱급수]]의 (1)에서 $\ln(1 + u) = u - u^2/2 + R_2$이고 $R_2$는 $|u|^3$의 상수배로 눌린다. 여기에 $1 + u$를 곱하면 (1)이 된다. (2)는 같은 어림을 $N = 0$에 쓴 것이다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]의 것이다. $R_N$은 [[logarithm-power-series|로그함수의 멱급수]]의 (1)의 것, 곧 $-1 < x \le 1$이고 $N$이 $0$ 이상인 정수일 때 $R_N = \ln(1 + x) - \sum_{n=1}^{N} (-1)^{n+1} x^n n^{-1}$이다. 아래에서는 $x = u$로 쓴다.

**(1)의 증명.** $-1 < u \le 1$이라 하자. [[finite-sum-of-reals]]의 (2)와 (3)에 의해 $N = 2$의 유한 합은 $u - u^2/2$이므로 $\ln(1 + u) = u - u^2/2 + R_2$이다. 양쪽에 $1 + u$를 곱하면
$$
\begin{aligned}
&(1 + u)\ln(1 + u) \\
&\quad = (1 + u)\Bigl(u - \frac{u^2}{2}\Bigr) \\
&\qquad + (1 + u)R_2 \\
&\quad = u + \frac{u^2}{2} - \frac{u^3}{2} \\
&\qquad + (1 + u)R_2
\end{aligned}
$$
이다. [[triangle-inequality|삼각부등식]]의 (1)과 [[absolute-value]]의 (4), 그리고 $1 + u > 0$이므로 $|1 + u| = 1 + u$라는 것([[absolute-value]]의 (1))에 의해
$$
\begin{aligned}
&\Bigl|(1 + u)\ln(1 + u) - u - \frac{u^2}{2}\Bigr| \\
&\qquad \le \frac{|u|^3}{2} + (1 + u)\,|R_2|
\end{aligned}
$$
이다. 여기서 $|u^3| = |u|^3$은 [[power-of-a-real-number]]의 (4)이다.

$0 \le u \le 1$이면 로그함수의 멱급수의 (1)의 (i)에 의해 $|R_2| \le u^3/3$이고 $1 + u \le 2$이므로 [[order-properties-of-reals]]의 (11)의 (i)에 의해 $(1 + u)|R_2| \le 2u^3/3$이다. 따라서 위의 수는 $u^3/2 + 2u^3/3 = (7/6)\,u^3$ 이하이고, $7/6 \le 3/2$이며 $0 \le u^3 = |u|^3$이므로 $(3/2)|u|^3$ 이하이다.

$-1 < u < 0$이면 로그함수의 멱급수의 (1)의 (ii)에 의해 $|R_2| \le |u|^3 (1 + u)^{-1}$이므로 $(1 + u)|R_2| \le |u|^3$이다. 따라서 위의 수는 $|u|^3/2 + |u|^3 = (3/2)|u|^3$ 이하이다.

**(2)의 증명.** $|u| \le 1/2$이라 하자. 그러면 $-1 < u \le 1$이다. [[finite-sum-of-reals]]의 (2)에 의해 $N = 0$의 합은 빈 합 $0$이므로 $R_0 = \ln(1 + u)$이다.

$0 \le u \le 1/2$이면 로그함수의 멱급수의 (1)의 (i)에 의해 $|\ln(1 + u)| = |R_0| \le u^1/1 = u \le 2u = 2|u|$이다.

$-1/2 \le u < 0$이면 로그함수의 멱급수의 (1)의 (ii)에 의해 $|\ln(1 + u)| \le |u|(1 + u)^{-1}$이다. $0 < 1/2 \le 1 + u$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해(같으면 그대로) $(1 + u)^{-1} \le 2$이고, 따라서 $|\ln(1 + u)| \le 2|u|$이다.
:::

## 예시와 반례

:::example[$u = 1$과 $u = -1/2$에서 (1)의 두 변]
$u = 1$이면 왼쪽은 $|2\ln 2 - 1 - 1/2| = |1.38629\ldots - 1.5| = 0.11370\ldots$이고 오른쪽은 $3/2$입니다. $u = -1/2$이면 $(1/2)\ln(1/2) + 1/2 - 1/8 = -0.34657\ldots + 0.375 = 0.02842\ldots$이므로 왼쪽은 $0.02842\ldots$이고, 오른쪽은 $(3/2)(1/8) = 0.1875$입니다. 두 경우 모두 왼쪽은 $|u|^3/2$보다도 작습니다($0.5$와 $0.0625$).
:::

:::example[$u = 1/10$에서 세 수]
$(1.1)\ln(1.1) = 0.104841\ldots$이고 $u + u^2/2 = 0.105$이므로 차의 절댓값은 $0.000158\ldots$입니다. 오른쪽 $(3/2)(1/1000) = 0.0015$의 약 $1/10$입니다. 같은 $u$에서 $\ln(1.1) = 0.09531\ldots$은 (2)의 오른쪽 $2/10$보다 작고, $u$ 자체보다도 작습니다.
:::

:::counterexample[(2)를 $u = -9/10$에 쓴 경우]
$|u| = 9/10 > 1/2$이므로 (2)의 가정이 맞지 않습니다. 실제로 $|\ln(1/10)| = 2.302\ldots$은 $2 \cdot 9/10 = 1.8$보다 큽니다. (1)은 $-1 < u \le 1$에서 성립하므로 이 $u$에도 쓸 수 있고, 왼쪽은 $|(1/10)\ln(1/10) + 9/10 - 81/200| = |-0.23025\ldots + 0.495| = 0.26474\ldots$, 오른쪽은 $(3/2)(729/1000) = 1.0935$입니다. $1 + u$가 곱해진 꼴은 $u$가 $-1$에 가까워도 오차가 커지지 않습니다.
:::

## 역사와 맥락

Cerf 는 드무아브르–라플라스 정리의 교과서 증명들(Feller, Breiman)이 로그의 급수 전개와 그 오차의 고른 어림에 기댄다는 점을 짚고, 이를 피해 $\exp(t) \ge 1 + t$ 같은 부등식만으로 대칭인 경우를 증명합니다.

## 확인 질문

:::check[$u = 1/2$에서 (1)의 왼쪽은 오른쪽의 몇 분의 일 정도인가?]
$(3/2)\ln(3/2) = 0.608197\ldots$이고 $u + u^2/2 = 0.625$이므로 왼쪽은 $0.016802\ldots$입니다. 오른쪽은 $(3/2)(1/8) = 0.1875$이므로 왼쪽은 오른쪽의 약 $1/11$입니다.
:::

:::check[(1)의 범위에 $u = -1$을 넣을 수 없는 까닭은?]
$1 + u = 0$이 되어 $\ln(1 + u)$가 정의되지 않기 때문입니다. $\ln$은 양의 실수에서만 정의됩니다. $u > 1$은 증명이 쓰는 로그함수의 멱급수의 (1)이 $-1 < x \le 1$에서만 진술되므로 범위에서 뺐습니다.
:::
