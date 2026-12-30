---
title: 바이어슈트라스 함수의 그래프의 상자 차원
title_en: The Box Dimension of the Graph of the Weierstrass Function
aliases: [바이어슈트라스 그래프, box dimension of the Weierstrass graph]
kind: theorem
field: measure-theory
msc: ["28A80", "26A27"]
level: undergrad
summary: "바이어슈트라스 함수의 그래프와 만나는 모눈 칸의 수를 위아래에서 같은 지수로 어림해 상자 차원을 구하고, 1 과 2 사이의 모든 실수가 이런 그래프의 상자 차원임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, interval, power-of-a-real-number, linearity-and-order-of-finite-sums, supremum-of-function-values, continuous-function, natural-logarithm, real-power, squeeze-lemma, convergence-iff-limsup-equals-liminf, covering-number-at-a-scale, box-dimension, box-dimension-by-grids, graph-of-the-takagi-function, weierstrass-function]
proof: full
sources:
  - ref: david-weierstrass-box-dimension
    loc: "Theorem 2.1, Corollary 2.2 (p.7)"
    checked: original
    note: "출처의 D_W = 2 + ln λ / ln N_b 가 (2)의 값이고, Corollary 2.2 가 (2)이다. 출처는 그래프를 어림하는 꺾은선의 이웃한 꼭짓점의 높이 차를 어림해 증명한다. 이 항목은 코사인과의 적분에서 얻은 진동의 합의 아래 어림으로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$b \ge 2$는 정수이고 $\lambda$는 $\dfrac{1}{b} < \lambda < 1$인 실수이다. $W$, $\alpha = -\dfrac{\ln \lambda}{\ln b}$와 상수 $C = \dfrac{2\pi b}{\lambda b - 1} + \dfrac{2}{1 - \lambda}$는 [[weierstrass-function|바이어슈트라스 함수]]의 것이다. $\mathbb{R}^2$에 유클리드 거리를 주고
$$
\Gamma_W = \{(x, W(x)) : 0 \le x \le 1\} \subseteq \mathbb{R}^2
$$
으로 둔다. $G(E, \delta)$는 [[box-dimension-by-grids|격자로 세기]], 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다.

1. (칸의 개수) $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   (\lambda b^2)^k &\le G(\Gamma_W, b^{-k}) \\
   &\le (C + 3)(\lambda b^2)^k
   \end{aligned}
   $$
   이다.
2. (상자 차원) $\Gamma_W$의 상자 차원이 있고
   $$
   \dim_{\mathrm B} \Gamma_W = 2 - \alpha = 2 + \frac{\ln \lambda}{\ln b}
   $$
   이다. 특히 $1 < \dim_{\mathrm B} \Gamma_W < 2$이다.
3. (모든 값) $1 < s < 2$인 실수 $s$와 정수 $b \ge 2$에 대하여 $\lambda = b^{s - 2}$이면 $\dfrac{1}{b} < \lambda < 1$이고 $\dim_{\mathrm B} \Gamma_W = s$이다.
:::

:::english
Let $b \ge 2$ be an integer and let $\lambda$ be a real number with $\dfrac{1}{b} < \lambda < 1$. The function $W$, the number $\alpha = -\dfrac{\ln \lambda}{\ln b}$ and the constant $C = \dfrac{2\pi b}{\lambda b - 1} + \dfrac{2}{1 - \lambda}$ are those of the entry on the Weierstrass function. Give $\mathbb{R}^2$ the Euclidean metric and put
$$
\Gamma_W = \{(x, W(x)) : 0 \le x \le 1\} \subseteq \mathbb{R}^2.
$$
The number $G(E, \delta)$ is that of the entry on counting with grids and the box dimension $\dim_{\mathrm B}$ is that of the entry on box dimension.

1. (The number of squares) For every integer $k \ge 0$
   $$
   \begin{aligned}
   (\lambda b^2)^k &\le G(\Gamma_W, b^{-k}) \\
   &\le (C + 3)(\lambda b^2)^k.
   \end{aligned}
   $$
2. (The box dimension) The box dimension of $\Gamma_W$ exists and
   $$
   \dim_{\mathrm B} \Gamma_W = 2 - \alpha = 2 + \frac{\ln \lambda}{\ln b}.
   $$
   In particular $1 < \dim_{\mathrm B} \Gamma_W < 2$.
3. (All values) For a real number $s$ with $1 < s < 2$ and an integer $b \ge 2$, if $\lambda = b^{s - 2}$ then $\dfrac{1}{b} < \lambda < 1$ and $\dim_{\mathrm B} \Gamma_W = s$.
:::

## 직관

폭 $b^{-k}$인 기둥이 $b^k$개 있고, 기둥마다 그래프가 오르내리는 높이는 $\lambda^k$쯤입니다. 한 변이 $b^{-k}$인 칸으로 세면 기둥 하나에 $\lambda^k b^k$개쯤 들므로 모두 $b^k \cdot \lambda^k b^k = (\lambda b^2)^k$개쯤입니다. 이 수를 $(b^k)^s$으로 쓸 때의 지수 $s$가 차원이고, $\lambda = b^{-\alpha}$이므로 $s = 2 - \alpha$입니다.

$\alpha$가 $1$에 가까우면 그래프는 매끄러운 곡선에 가까워 차원이 $1$에 가깝고, $\alpha$가 $0$에 가까우면 물결의 높이가 거의 줄지 않아 그래프가 평면을 거의 메우며 차원이 $2$에 가깝습니다. 선으로 된 그림의 차원이 $1$과 $2$ 사이의 아무 값이나 될 수 있다는 것이 (3)입니다.

## 증명

:::idea
그래프의 칸 수를 진동의 합으로 어림하는 정리에, 횔더 부등식에서 얻은 위 어림과 코사인과의 적분에서 얻은 아래 어림을 넣습니다.
:::

:::hint
길이가 $b^{-k}$인 구간에서의 진동은 $C(b^{-k})^{\alpha} = C\lambda^k$ 이하입니다. 구간은 몇 개입니까?
:::

:::hint
$b^k \le (\lambda b^2)^k$입니까?
:::

:::proof
$W$는 [[weierstrass-function|바이어슈트라스 함수]]의 (1)에 의해 연속함수이다.

**1의 증명.** $k$가 $0$ 이상인 정수라 하고, $0 \le j \le b^k - 1$인 정수 $j$에 대하여 $\left[\frac{j}{b^k}, \frac{j + 1}{b^k}\right]$ 위에서의 $W$의 진동을 $\omega_j$, 그 합을 $V$라 하자. [[weierstrass-function|바이어슈트라스 함수]]의 (4)에 의해 $V \ge (\lambda b)^k$이다. 이 구간의 서로 다른 두 점의 거리는 $b^{-k}$ 이하이므로 같은 항목의 (2)에 의해 $\omega_j \le C(b^{-k})^{\alpha} = C\lambda^k$이고 $V \le C(\lambda b)^k$이다.

[[graph-of-the-takagi-function|그래프의 칸 세기]]의 (1)에 의해
$$
\begin{aligned}
b^k (\lambda b)^k &\le G(\Gamma_W, b^{-k}) \\
&\le C b^k(\lambda b)^k + 3b^k
\end{aligned}
$$
이다. $\lambda b > 1$이므로 $b^k \le b^k (\lambda b)^k = (\lambda b^2)^k$이고, 결론을 얻는다.

**2의 증명.** (1)의 세 식에 로그를 취하고 $k \ln b$로 나누면 모든 자연수 $k$에서
$$
\begin{aligned}
\frac{\ln(\lambda b^2)}{\ln b} &\le \frac{\ln G(\Gamma_W, b^{-k})}{k \ln b} \\
&\le \frac{\ln(\lambda b^2)}{\ln b} + \frac{\ln(C + 3)}{k \ln b}
\end{aligned}
$$
이다. [[squeeze-lemma|조임 정리]]의 (1)에 의해 가운데 수열은 $\dfrac{\ln(\lambda b^2)}{\ln b} = 2 + \dfrac{\ln \lambda}{\ln b} = 2 - \alpha$로 수렴하므로 하극한과 상극한이 모두 이 수이다([[convergence-iff-limsup-equals-liminf|수렴과 상극한·하극한]]의 (1)). [[box-dimension-by-grids|격자로 세기]]의 (4)에 의해 아래 상자 차원과 위 상자 차원이 모두 $2 - \alpha$이다. $0 < \alpha < 1$이므로 이 수는 $1$과 $2$ 사이에 있다.

**3의 증명.** $-1 < s - 2 < 0$이고 $b > 1$이므로 [[real-power]]의 (6)에 의해 $b^{-1} < b^{s - 2} < 1$이다. $\ln \lambda = (s - 2)\ln b$이므로 (2)에 의해 상자 차원은 $2 + (s - 2) = s$이다.
:::

## 예시와 반례

:::example[차원이 3/2 인 그래프]
$b = 4$, $\lambda = \frac{1}{2}$이면 $\lambda b = 2 > 1$이고 $\alpha = \dfrac{\ln 2}{\ln 4} = \frac{1}{2}$이므로 $\Gamma_W$의 상자 차원은 $\frac{3}{2}$입니다. (1)은 $8^k \le G(\Gamma_W, 4^{-k}) \le (C + 3)8^k$이라고 말합니다. $b = 2$, $\lambda = \frac{1}{\sqrt{2}}$이어도 차원은 같습니다.
:::

:::counterexample[횔더 부등식만으로는 아래 어림이 나오지 않는다]
$[0, 1]$에서 $f(x) = \sqrt{x}$는 $|f(x) - f(y)| \le |x - y|^{1/2}$을 만족합니다. 횔더 지수가 $\frac{1}{2}$이니 (1)의 위 어림과 같은 식으로 위 상자 차원이 $\frac{3}{2}$ 이하라는 것이 나옵니다. 그러나 $f$는 늘기만 하므로 진동의 합이 눈금과 상관없이 $1$이고, [[graph-of-the-takagi-function|그래프의 칸 세기]]의 (1)과 (2)에 의해 상자 차원은 $1$입니다. 횔더 부등식은 진동이 클 수 있다고 허락할 뿐이고, 정말 크다는 것은 바이어슈트라스 함수의 (4)처럼 따로 보여야 합니다.
:::

## 확인 질문

:::check[$b = 3$이고 $\lambda = \frac{1}{2}$이면 상자 차원은 얼마인가?]
$2 + \dfrac{\ln(1/2)}{\ln 3} = 2 - \dfrac{\ln 2}{\ln 3}$이고 약 $1.369$입니다. $\lambda b = \frac{3}{2} > 1$이므로 가정을 만족합니다.
:::

:::check[$W$에 립시츠 연속인 함수를 더하면 그래프의 상자 차원이 달라지는가?]
달라지지 않습니다. 립시츠 상수가 $L$인 함수를 더하면 구간마다의 진동은 많아야 $Lb^{-k}$만큼 바뀌므로 진동의 합 $V$는 많아야 $L$만큼 바뀝니다. $V$는 $(\lambda b)^k$ 이상이고 이것은 끝없이 커지므로, $k$가 크면 바뀐 합도 $\frac{1}{2}(\lambda b)^k$ 이상이고 $(C + L)(\lambda b)^k$ 이하입니다. 상수배는 지수를 바꾸지 않습니다.
:::
