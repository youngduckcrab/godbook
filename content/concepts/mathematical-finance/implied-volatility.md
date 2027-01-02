---
title: 내재변동성
title_en: Implied Volatility
aliases: [implied volatility, 블랙–숄스 식의 역함수]
kind: theorem
field: mathematical-finance
msc: ["91G20"]
level: undergrad
summary: 지금의 가격, 남은 시간, 행사가격, 이율을 정해 두면 블랙–숄스의 콜의 식은 변동성에 대하여 순증가하고, 그 값은 두 경계 사이의 수를 모두 꼭 한 번씩 갖는다. 그래서 그 사이의 가격마다 변동성이 하나 정해지며, 이것을 내재변동성이라 한다.
requires: [black-scholes-formula, black-scholes-sensitivities, standard-normal-cumulative-function, standard-normal-density, limit-at-infinity, limit-of-sequence, limit-of-sum-and-product, sequence-diverges-to-infinity, continuous-function, differentiable-implies-continuous, mean-value-theorem, intermediate-value-theorem, inverse-of-strictly-monotone-function, derivative-and-monotonicity, natural-logarithm, laws-of-logarithm, absolute-value]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Definition 6.5.1 과 그 뒤의 글 (p.108–109)"
    checked: original
    note: "출처는 시장에 나온 콜의 가격에 맞는 양수 해가 하나 있다고 하고 내재변동성을 정의하며, 해가 있을 조건은 적지 않는다. 풋과 콜의 내재변동성이 같다는 것을 패리티로 보인다. 이 항목은 해가 있는 가격의 범위를 정확히 정하고, 가격을 시장에서 읽은 수가 아니라 아무 실수로 둔다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, Section 2, 식 (14)와 그 뒤의 글 (p.3)"
    checked: original
    note: "출처는 식이 변동성의 연속인 증가함수라는 것을 까닭으로 들어 해가 하나라고 말하고, 차익거래가 없다는 가정을 각주에 적는다. 배당이 있는 식으로 쓴다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/BlackScholes/ImpliedVolExistence.lean, bsCallFormula_gt_intrinsic (112행), bsCallFormula_lt_S (126행), exists_impliedVol_of_lt (144행), existsUnique_bsCallFormula_eq (160행), impliedVol_eq_zero_iff_not_mem_Ioo (222행); ImpliedVolatility.lean, strictMonoOn_bsCallFormula_sigma (93행), impliedVol_put_eq_call (118행); BisectionIV.lean, impliedVol_bisection_converges (66행)"
    checked: original
    note: "콜에 대한 (1)의 두 경계와 (2), 그리고 (4)에 해당하는 것을 형식 증명으로 둔다. 변동성에 대한 순증가와 변동성이 0 에 가까워질 때와 한없이 커질 때의 극한을 쓰는 것이 이 항목과 같다. 예시 '구간을 좁혀 찾기'는 66행의 이분법과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$d_1$, $d_2$, $C$, $P$는 [[black-scholes-formula|블랙–숄스 공식]]의 것이고 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]이다. 이 항목에서 $s$, $t$, $K$는 양의 실수, $r$는 실수로 고정하고, $\sigma$만의 함수로 본 $C$와 $P$의 값을 $C(\sigma)$, $P(\sigma)$로 쓴다($\sigma > 0$). 실수 $a$에 대하여 $a^+ = \max\{a, 0\}$이고([[absolute-value|절댓값]]의 $\max$이다)
$$
m = (s - Ke^{-rt})^+, \quad m' = (Ke^{-rt} - s)^+
$$
로 둔다.

다음이 성립한다.

1. (두 경계) 모든 $\sigma > 0$에서
   $$
   \begin{aligned}
   m &< C(\sigma) < s, \\
   C(\sigma) &\le m + \frac{s\sigma\sqrt t}{\sqrt{2\pi}}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   m' &< P(\sigma) < Ke^{-rt}, \\
   P(\sigma) &\le m' + \frac{s\sigma\sqrt t}{\sqrt{2\pi}}
   \end{aligned}
   $$
   이다. 특히 $C(\sigma)$와 $P(\sigma)$는 양수이다.
2. (**변동성이 꼭 하나**) $c$가 실수라 하자. $C(\sigma) = c$인 양수 $\sigma$가 있는 것은 정확히 $m < c < s$일 때이고, 이때 그런 $\sigma$는 하나뿐이다. $p$가 실수이면, $P(\sigma) = p$인 양수 $\sigma$가 있는 것은 정확히 $m' < p < Ke^{-rt}$일 때이고, 이때 그런 $\sigma$는 하나뿐이다.
3. (**내재변동성**) $m < c < s$일 때 (2)의 하나뿐인 $\sigma$를 콜의 가격 $c$의 **내재변동성**(implied volatility)이라 한다. 풋의 가격 $p$에서도 $m' < p < Ke^{-rt}$일 때 같은 방법으로 정한다. $c$에서의 값이 $c$의 내재변동성인 함수 $(m, s) \to \mathbb{R}$는 연속이고 순증가이다.
4. (콜과 풋의 일치) $m < c < s$이고 $p = c - s + Ke^{-rt}$이면 $m' < p < Ke^{-rt}$이고, $c$의 내재변동성과 $p$의 내재변동성은 같다.
:::

:::english
$d_1$, $d_2$, $C$, $P$ are as in the entry on the Black–Scholes formula, and $\Phi$ is the standard normal cumulative function. In this entry $s$, $t$, $K$ are fixed positive real numbers and $r$ is a fixed real number, and we write $C(\sigma)$, $P(\sigma)$ for the values of $C$ and $P$ as functions of $\sigma$ alone ($\sigma > 0$). For a real number $a$ we put $a^+ = \max\{a, 0\}$ (with $\max$ as in the entry on absolute value), and
$$
m = (s - Ke^{-rt})^+, \quad m' = (Ke^{-rt} - s)^+.
$$

The following hold.

1. (Two bounds) For all $\sigma > 0$,
   $$
   \begin{aligned}
   m &< C(\sigma) < s, \\
   C(\sigma) &\le m + \frac{s\sigma\sqrt t}{\sqrt{2\pi}}
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   m' &< P(\sigma) < Ke^{-rt}, \\
   P(\sigma) &\le m' + \frac{s\sigma\sqrt t}{\sqrt{2\pi}}.
   \end{aligned}
   $$
   In particular $C(\sigma)$ and $P(\sigma)$ are positive.
2. (**Exactly one volatility**) Let $c$ be a real number. A positive $\sigma$ with $C(\sigma) = c$ exists exactly when $m < c < s$, and then there is only one. If $p$ is a real number, a positive $\sigma$ with $P(\sigma) = p$ exists exactly when $m' < p < Ke^{-rt}$, and then there is only one.
3. (**Implied volatility**) When $m < c < s$, the unique $\sigma$ in (2) is called the **implied volatility** of the call price $c$. It is defined in the same way for a put price $p$ with $m' < p < Ke^{-rt}$. The function $(m, s) \to \mathbb{R}$ whose value at $c$ is the implied volatility of $c$ is continuous and strictly increasing.
4. (Agreement of call and put) If $m < c < s$ and $p = c - s + Ke^{-rt}$, then $m' < p < Ke^{-rt}$, and the implied volatility of $c$ equals the implied volatility of $p$.
:::

## 직관

블랙–숄스의 식에는 수 다섯 개가 들어갑니다. 식을 반대로 쓸 수도 있습니다. 가격을 먼저 정하고, 그 가격이 나오려면 $\sigma$가 얼마여야 하는지를 묻는 것입니다. $C$가 $\sigma$에 대하여 순증가하므로 답은 많아야 하나이고, 경계를 벗어난 가격에서는 답이 없습니다.

두 경계는 $\sigma$의 두 극단입니다. $\sigma$가 $0$에 가까우면 만기의 가격이 거의 정해진 것과 같아서 $C$는 $s - Ke^{-rt}$와 $0$ 가운데 큰 쪽에 가까워집니다. $\sigma$가 한없이 크면 $\Phi(d_1)$은 $1$, $\Phi(d_2)$는 $0$에 가까워져 $C$는 $s$에 가까워집니다. 어느 경계에도 닿지는 않습니다.

내재변동성은 가격을 다른 눈금으로 읽은 수입니다. 이 항목은 눈금을 바꾸는 일이 언제 되는지만 말하고, 그 수가 실제 가격의 움직임을 얼마나 잘 나타내는지는 말하지 않습니다.

## 증명

:::idea
$C$가 $\sigma$에 대하여 순증가이므로 $\sigma = \frac1n$과 $\sigma = n$에서의 값의 극한만 구하면 경계가 나옵니다. 그 사이의 값은 사잇값 정리가 채웁니다.
:::

:::hint
$\lambda = \ln\frac sK + rt$로 두고 $d_1$, $d_2$를 $\lambda$와 $\sigma\sqrt t$로 쓴 다음, $\lambda$의 부호에 따라 나누세요.
:::

:::proof
$\lambda = \ln\frac sK + rt$로 두면 $d_1$과 $d_2$의 정의에서
$$
\begin{aligned}
d_1 &= \frac{\lambda}{\sigma\sqrt t} + \frac{\sigma\sqrt t}{2}, \\
d_2 &= \frac{\lambda}{\sigma\sqrt t} - \frac{\sigma\sqrt t}{2}
\end{aligned}
$$
이다. 또 $\lambda > 0$, $\lambda = 0$, $\lambda < 0$은 각각 $s > Ke^{-rt}$, $s = Ke^{-rt}$, $s < Ke^{-rt}$와 같다. [[black-scholes-sensitivities|블랙–숄스 식의 민감도]]의 (2)와 (4)의 (i)에 의해 $C(\sigma)$는 미분가능하고 순증가이며 도함수는 $s\sqrt t\,\varphi(d_1)$이다.

**극한.** $n$이 커질 때 $C(\frac1n) \to m$이고 $C(n) \to s$임을 보인다. $\Phi$의 양 끝의 극한은 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)이고, $\infty$나 $-\infty$로 발산하는 수열에 쓰는 것은 [[limit-at-infinity|무한대에서의 극한]]의 (8)과 (9)의 (ii)이다.

$\sigma = n$이면 $\frac{\lambda}{n\sqrt t} \to 0$이므로 $d_1$은 $\infty$로, $d_2$는 $-\infty$로 발산하고 $C(n) \to s \cdot 1 - Ke^{-rt} \cdot 0 = s$이다.

$\sigma = \frac1n$이면 $d_1$, $d_2$는 $\frac{n\lambda}{\sqrt t}$와 $\frac{\sqrt t}{2n}$의 합과 차이다.
- $\lambda > 0$이면 둘 다 $\infty$로 발산하므로 $C(\frac1n) \to s - Ke^{-rt} = m$이다.
- $\lambda < 0$이면 둘 다 $-\infty$로 발산하므로 $C(\frac1n) \to 0 = m$이다.
- $\lambda = 0$이면 둘 다 $0$으로 수렴하고 $\Phi$가 연속이므로 $C(\frac1n) \to \frac12(s - Ke^{-rt}) = 0 = m$이다.

**1의 증명.** $\sigma > 0$을 고정하자. $\frac1n < \frac\sigma2$인 모든 $n$에서 $C(\frac1n) < C(\frac\sigma2)$이므로 $m \le C(\frac\sigma2) < C(\sigma)$이다. 같은 방법으로 $C(\sigma) < C(2\sigma) \le s$이다. 또 [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 도함수는 $\frac{s\sqrt t}{\sqrt{2\pi}}$ 이하이므로, $\frac1n < \sigma$이면 [[mean-value-theorem|평균값 정리]]에 의해
$$
C(\sigma) - C\bigl(\tfrac1n\bigr) \le \frac{s\sqrt t}{\sqrt{2\pi}}\Bigl(\sigma - \frac1n\Bigr)
$$
이고 $n$을 키우면 셋째 부등식을 얻는다.

[[black-scholes-formula|블랙–숄스 공식]]의 (1)에 의해 $P(\sigma) = C(\sigma) - (s - Ke^{-rt})$이다. 실수 $a$에서 $a^+ - a = (-a)^+$이므로 $m - (s - Ke^{-rt}) = m'$이고, 콜의 부등식에서 $s - Ke^{-rt}$를 빼면 풋의 부등식이 된다.

**2의 증명.** (1)에 의해 $C(\sigma) = c$이면 $m < c < s$이다. 거꾸로 $m < c < s$이면 극한에 의해 $C(\frac1n) < c < C(n)$이고 $\frac1n < n$인 $n$이 있고, $C(\sigma)$는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]에 의해 $C(\sigma) = c$인 $\sigma$가 있다. 순증가이므로 하나뿐이다. 풋에서는 $P(\sigma) = p$가 $C(\sigma) = p + s - Ke^{-rt}$와 같은 말이고, $m' < p < Ke^{-rt}$가 $m < p + s - Ke^{-rt} < s$와 같은 말이다.

**3의 증명.** (2)에 의해 이 함수는 구간 $(0, \infty)$ 위의 순증가하는 함수 $C(\sigma)$의 역함수이다. [[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (2)와 (3)에 의해 순증가이고 연속이다.

**4의 증명.** (2)의 증명의 마지막 문장에서 $p + s - Ke^{-rt} = c$이므로 부등식이 나오고, $C(\sigma) = c$와 $P(\sigma) = p$는 같은 $\sigma$에서 성립한다.
:::

## 예시와 반례

:::example[식으로 풀리는 경우]
$K = se^{rt}$이면 $\lambda = 0$이고 $d_1 = \frac{\sigma\sqrt t}{2} = -d_2$이므로 $C(\sigma) = s\bigl(2\Phi(\tfrac{\sigma\sqrt t}{2}) - 1\bigr)$입니다. 따라서 $0 < c < s$인 $c$의 내재변동성은 $\Phi(x) = \frac12\bigl(1 + \frac cs\bigr)$인 $x$로 쓴 $\frac{2x}{\sqrt t}$입니다. 일반의 $K$에서는 이렇게 $\Phi$의 역함수 하나로 쓰는 식을 이 항목이 주지 않으며, 순증가를 이용해 구간을 좁혀 어림할 수 있습니다.
:::

:::example[구간을 좁혀 찾기]
$s = K = 100$, $t = 1$, $r = 0.05$이고 $c = 12$라 합시다. $m = 100(1 - e^{-0.05}) \approx 4.88$이므로 $m < c < s$입니다. 반올림한 계산으로 $C(0.2) \approx 10.45$, $C(0.3) \approx 14.23$이므로 내재변동성은 $0.2$와 $0.3$ 사이입니다. $C(0.24) \approx 11.96$, $C(0.25) \approx 12.34$이므로 $0.24$와 $0.25$ 사이입니다.
:::

:::counterexample[경계에 있거나 경계를 벗어난 가격]
$s = K = 100$, $t = 1$, $r = 0.05$일 때 $c = 4$이면 $c < m$이므로 내재변동성이 없습니다. $c = m$이나 $c = s$여도 없습니다. $\sigma$가 $0$에 가까워지거나 커질 때 가까워질 뿐 닿지 않는 값이기 때문입니다.
:::

## 확인 질문

:::check[콜의 가격이 지금의 가격 s 와 같다면 내재변동성은 얼마인가?]
없습니다. (1)에 의해 모든 $\sigma > 0$에서 $C(\sigma) < s$입니다.
:::

:::check[이율이 음수여도 (2)가 그대로 성립하는가?]
그렇습니다. 진술과 증명에서 $r$는 아무 실수입니다. $r < 0$이면 $Ke^{-rt} > K$이므로 경계 $m$과 $m'$의 값이 달라질 뿐입니다.
:::
