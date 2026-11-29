---
title: 로피탈의 법칙 (∞/∞ 꼴)
title_en: L'Hôpital's Rule (∞/∞ Form)
aliases: [∞/∞ 꼴의 로피탈 법칙, 무한대 꼴의 로피탈 법칙, L'Hôpital's rule for infinity over infinity, L'Hospital's rule infinite form]
kind: theorem
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: "구간 위의 두 함수 f, g 가 극한의 자리 쪽에서 미분가능하고 g′ 이 0 이 되지 않으며 g 가 그 자리에서 ∞ 나 −∞ 로 발산하면, f′/g′ 이 L 로 수렴할 때 f/g 도 L 로 수렴한다. f 에는 발산을 가정하지 않는다. 또 0/0 꼴이나 이 꼴에서 f′/g′ 이 ∞(−∞) 로 발산하면 f/g 도 ∞(−∞) 로 발산한다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, upper-bound-and-supremum, real-valued-function, cluster-point, limit-of-a-function, continuous-function, derivative, derivative-rules, chain-rule, natural-logarithm, one-sided-limit, limit-and-one-sided-limits, limit-at-infinity, limit-laws-at-infinity, finite-sums-of-functions, cauchy-mean-value-theorem, lhopital-rule, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "2.4절 L'Hospital's Rule, Theorem 2.4.1 (L'Hospital's Rule) 의 (2.4.2) 경우와 그 증명 (trench_real_analysis.tex:6838–6865, 6931–6988), 증명 뒤 문단 (tex:6990–6995), 소절 The Indeterminate Forms 0/0 and ∞/∞ 의 정의 (tex:6997–7016), Example 2.4.2 (tex:7025–7031), Example 2.4.6 (tex:7134–7148), 연습문제 Exercise 2.4.1 (tex:7317–7319), Exercise 2.4.27 (tex:7398), Exercise 2.4.45 (tex:7506–7520)"
    checked: original
    note: "출처의 Theorem 2.4.1(tex:6838–6865)은 (a, b) 에서 미분가능한 f, g 와 0 이 되지 않는 g′ 에 대하여, x → b− 에서 f 와 g 가 둘 다 ±∞ 로 가는 경우(2.4.2)에도 f′/g′ 의 극한 L 이 f/g 의 극한이라고 진술한다. 출처의 증명(tex:6931–6988)은 x₀ 를 고정하고 f(x) ≠ 0, f(x) ≠ f(x₀) 인 x 에서 u(x) = (1 − g(x₀)/g(x))/(1 − f(x₀)/f(x)) 로 나누므로 f 의 발산을 쓴다. 이 항목의 (1)은 g 만 ±∞ 로 발산한다고 가정하고, 증명은 f(x)/g(x) − L = (R(x) − L)(1 − g(x₀)/g(x)) − L g(x₀)/g(x) + f(x₀)/g(x) 로 나누어 f 로 나누지 않는다(R(x) 는 x₀ 와 x 의 차의 비). 출처 소절 The Indeterminate Forms 0/0 and ∞/∞(tex:6997–7016)는 ∞/∞ 꼴을 f 와 g 가 둘 다 ±∞ 로 가는 것으로 정의한다. Exercise 2.4.45(tex:7506–7520)는 f′/g′ 의 극한이 L 이고 f, g 가 둘 다 0 으로 가거나 f → ∞, g → ±∞ 인 경우의 (1 + f)^{1/g} 의 극한을 묻는다. 출처는 L = ±∞ 인 경우를 Exercise 2.4.1(tex:7317–7319)로 두고, 이 항목의 (2)가 그 경우를 '∞ 로 발산한다' 는 말로 진술한다. 출처의 증명 뒤 문단(tex:6990–6995)은 b = ∞ 에서 정리와 증명이 그대로이고 오른쪽, −∞, 두 쪽 극한에서 비슷한 정리가 성립한다며 'We will take these as given' 이라고 적는다. 이 항목은 다섯 자리를 모두 증명한다. Example 2.4.2(tex:7025–7031)는 e^{−x}/x 가 x → −∞ 에서 ∞/∞ 꼴이고 f′/g′ = −e^{−x} 로 −∞ 라는 것을 이 정리로 보이고, 이 항목의 (2)의 쓰임과 같다. 반례 '$\\ln x$와 $x$의 몫'은 0 의 오른쪽에서 분자가 ln x 인 몫을 보는데, Example 2.4.6(tex:7134–7148)은 같은 자리에서 x log x 를 분자가 log x 이고 분모가 1/x 인 ∞/∞ 꼴로 써서 구한다(분모가 x 가 아니라 1/x 이다). 확인 질문 '$f(x) = x^2$, $g(x) = \\ln x$로 정한 $\\{x \\in \\mathbb{R} : 1 < x\\}$ 위의 함수에서 $\\infty$에 대하여 (2)는 무엇을 주는가?'의 몫 x²/ln x 는 Exercise 2.4.27(tex:7398, (log x)^β/x 의 ∞ 에서의 극한)의 몫과 거듭제곱만 다른 역수 꼴로 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
구간, "$A$에서 미분가능하다"와 미분계수 $f'(u)$는 [[derivative]]의 것이고, 몫 $f/g$는 [[real-valued-function]]의 (5)의 것이다. 극한의 자리, 자리 가까이에서 성립한다는 것, 자리에서 수렴한다는 것과 $\infty$·$-\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이고, 집합 $A_{<c}$, $A_{>c}$는 [[one-sided-limit|한쪽 극한]]의 것이며, 위로 유계·아래로 유계는 [[upper-bound-and-supremum]]의 것이다. $I$, $f$, $g$, $Z = \{x \in I : g(x) \ne 0\}$, $f/g : Z \to \mathbb{R}$와 $\psi_A$는 [[lhopital-rule|로피탈의 법칙 (0/0 꼴)]]의 것이다.

다음 다섯 경우 가운데 하나에서 자리 $\alpha$와 집합 $A \subseteq I$를 정한다.

- (가) $c$가 실수이고 $I_{<c}$의 집적점이면 $\alpha = c^-$, $A = I_{<c}$.
- (나) $c$가 실수이고 $I_{>c}$의 집적점이면 $\alpha = c^+$, $A = I_{>c}$.
- (다) $I$가 위로 유계가 아니고 $a$가 실수이면 $\alpha = \infty$, $A = I_{>a}$.
- (라) $I$가 아래로 유계가 아니고 $a$가 실수이면 $\alpha = -\infty$, $A = I_{<a}$.
- (마) $c \in I$이면 $\alpha = c$, $A = I - \{c\}$.

어느 경우에나 $\alpha$는 $I$의 자리이고 $A$의 자리이다. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이라 하자.

1. ($\infty/\infty$ 꼴) $g$가 $\alpha$에서 $\infty$로 발산하거나 $-\infty$로 발산한다고 하자. $f$에는 이 밖의 가정을 두지 않는다.
   - (i) "$g(x) \ne 0$"이 $\alpha$ 가까이에서 성립하고, $\alpha$는 $Z$의 자리이다.
   - (ii) (**로피탈의 법칙, $\infty/\infty$ 꼴**) $L$을 실수라 하자. $\psi_A$가 $\alpha$에서 $L$로 수렴하면 $f/g$는 $\alpha$에서 $L$로 수렴한다.
2. (도함수의 비가 발산할 때) $f$와 $g$가 $\alpha$에서 $0$으로 수렴하거나, $g$가 $\alpha$에서 $\infty$나 $-\infty$로 발산한다고 하자. 그러면 $\alpha$는 $Z$의 자리이다. $\psi_A$가 $\alpha$에서 $\infty$로 발산하면 $f/g$는 $\alpha$에서 $\infty$로 발산하고, $\psi_A$가 $\alpha$에서 $-\infty$로 발산하면 $f/g$는 $\alpha$에서 $-\infty$로 발산한다.
:::

:::english
Intervals, "differentiable on $A$" and the derivative $f'(u)$ at a point are as in the entry on derivatives, and the quotient $f/g$ is as in (5) of the entry on real-valued functions. Places of a limit, holding near a place, convergence at a place and divergence to $\infty$ and $-\infty$ are as in the entry on functions diverging to infinity; the sets $A_{<c}$, $A_{>c}$ are as in the entry on one-sided limits; bounded above and bounded below as in the entry on upper bounds and suprema. $I$, $f$, $g$, $Z = \{x \in I : g(x) \ne 0\}$, $f/g : Z \to \mathbb{R}$ and $\psi_A$ are as in the entry on L'Hôpital's rule (0/0 form).

In one of the following five cases, define a place $\alpha$ and a set $A \subseteq I$.

- (a) If $c$ is a real number that is a cluster point of $I_{<c}$: $\alpha = c^-$, $A = I_{<c}$.
- (b) If $c$ is a real number that is a cluster point of $I_{>c}$: $\alpha = c^+$, $A = I_{>c}$.
- (c) If $I$ is not bounded above and $a$ is a real number: $\alpha = \infty$, $A = I_{>a}$.
- (d) If $I$ is not bounded below and $a$ is a real number: $\alpha = -\infty$, $A = I_{<a}$.
- (e) If $c \in I$: $\alpha = c$, $A = I - \{c\}$.

In each case $\alpha$ is a place of $I$ and of $A$. Suppose $f$ and $g$ are differentiable on $A$ and $g'(u) \ne 0$ for every point $u$ of $A$.

1. ($\infty/\infty$ form) Suppose $g$ diverges to $\infty$ or to $-\infty$ at $\alpha$. No further assumption is made on $f$.
   - (i) "$g(x) \ne 0$" holds near $\alpha$, and $\alpha$ is a place of $Z$.
   - (ii) (**L'Hôpital's rule, $\infty/\infty$ form**) Let $L$ be a real number. If $\psi_A$ converges to $L$ at $\alpha$, then $f/g$ converges to $L$ at $\alpha$.
2. (When the ratio of derivatives diverges) Suppose $f$ and $g$ converge to $0$ at $\alpha$, or $g$ diverges to $\infty$ or to $-\infty$ at $\alpha$. Then $\alpha$ is a place of $Z$. If $\psi_A$ diverges to $\infty$ at $\alpha$, then $f/g$ diverges to $\infty$ at $\alpha$; if $\psi_A$ diverges to $-\infty$ at $\alpha$, then $f/g$ diverges to $-\infty$ at $\alpha$.
:::

## 직관

[[lhopital-rule|로피탈의 법칙 (0/0 꼴)]]은 분자와 분모가 함께 $0$으로 가는 몫을 다뤘습니다. 이 항목은 분모가 한없이 커지거나 한없이 작아지는 몫을 다룹니다. 분모가 그렇게 되면, 분자가 어떻게 되든 "분모가 커지는 빠르기에 대한 분자가 변하는 빠르기" $f'/g'$이 극한을 가질 때 몫 $f(x)/g(x)$도 같은 극한을 갖습니다.

까닭은 고정한 한 점 $x_0$에서 다시 시작해 보는 데 있습니다. [[cauchy-mean-value-theorem|코시의 평균값 정리]]에 의해 $x_0$에서 $x$까지의 차의 비 $R(x) = \bigl(f(x) - f(x_0)\bigr)/\bigl(g(x) - g(x_0)\bigr)$는 그 사이의 어떤 점의 $f'/g'$와 같으므로, $x_0$을 자리 가까이 잡으면 $R(x)$는 $L$에 가깝습니다. 그런데
$$
\frac{f(x)}{g(x)} = R(x)\Bigl(1 - \frac{g(x_0)}{g(x)}\Bigr) + \frac{f(x_0)}{g(x)}
$$
이고, $|g(x)|$가 한없이 커지면 $x_0$에서의 고정된 값 $f(x_0)$, $g(x_0)$를 $g(x)$로 나눈 것은 $0$으로 갑니다. 그래서 출발점 $x_0$의 값이 잊혀지고 $f(x)/g(x)$도 $L$에 가까워집니다. 비유하자면 먼 길을 간 차의 평균 속력은 처음 몇 분을 어떻게 달렸는지와 상관없이 나중 속력으로 정해지는 것과 같습니다. 비유가 맞지 않는 곳은, 여기서 "나중"이 끝이 아니라 자리이고 그 자리는 실수의 한쪽일 수도 있다는 것입니다.

분자 $f$에 대해서는 발산을 가정하지 않습니다. 위 식에서 $f(x)$는 $R(x)$ 안에만 나오고, 거기서는 코시의 평균값 정리가 다루기 때문입니다. 분모가 발산한다는 가정은 $g(x_0)/g(x)$와 $f(x_0)/g(x)$가 $0$으로 간다는 데에 쓰입니다. 이 가정과 $0/0$의 가정이 모두 없으면 (2)가 깨질 수 있습니다(아래 반례 '$\ln x$와 $x$의 몫').

## 증명

:::idea
(가)–(라)에서는 $x_0$을 자리 가까이에 고정하고 위의 분해식을 쓴다. $R(x)$는 코시의 평균값 정리로 $\psi_A$의 값과 같고, 나머지 두 항은 $1/g$가 $0$으로 가므로 작다. (마)는 두 한쪽 자리로 나눈다. $0/0$ 꼴의 발산은 [[lhopital-rule|로피탈의 법칙 (0/0 꼴)]]의 끝 가까이에서의 부등식으로 얻는다.
:::

:::hint
$f(x)/g(x) - L = \bigl(R(x) - L\bigr)\bigl(1 - g(x_0)/g(x)\bigr) - L\,g(x_0)/g(x) + f(x_0)/g(x)$를 전개해 확인해 보세요.
:::

:::hint
$\psi_A$가 $-\infty$로 발산하는 경우는 $f$ 대신 $-f$를 쓰면 $\infty$로 발산하는 경우가 됩니다.
:::

:::proof
"순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다. "자리의 (1)의 (i)"처럼 쓴 것은 [[function-diverges-to-infinity]]의 번호이다.

**$\alpha$는 $I$와 $A$의 자리이다.** (가) $c$가 $I_{<c}$의 집적점이므로 $c^-$는 $I$의 자리이다. $A = I_{<c}$의 원소는 모두 $c$보다 작으므로 $A_{<c} = A$이고, $c$는 그 집적점이므로 $c^-$는 $A$의 자리이다. (나)도 같은 이유로 $A_{>c} = A$이다. (다) $I$가 위로 유계가 아니므로 $\infty$는 $I$의 자리이고, [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (3)에 의해 $A$는 위로 유계가 아니므로 $A$의 자리이다. (라) 같은 항목의 (4)에 의해 $A$는 아래로 유계가 아니다. (마) [[cluster-point]]의 (6)에 의해 $c$는 $I$의 집적점이고, 같은 항목의 (3)에 의해 $A = I - \{c\}$의 집적점이다. 또 (가)–(라)에서 $A$는 [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (1)–(4)의 첫 문장에 의해 구간이다.

**끝 쪽의 집합.** (가)–(라)에서 실수 $r$마다 $B_r$을 (가) $A_{>r}$, (나) $A_{<r}$, (다) $A_{>r}$, (라) $A_{<r}$로 둔다. 실수 $r$가 (가)에서 $r < c$, (나)에서 $c < r$를 만족할 때 "$r$가 허락된다"고 하자((다), (라)에서는 모든 실수가 허락된다).

- (ㄱ) $r$가 허락되면 $I$의 원소 $x$에 관한 열린 문장 "$x \in B_r$"은 $\alpha$ 가까이에서 성립한다. (가) $\delta_0 = c - r$로 두면 $x \in I$, $c - \delta_0 < x < c$인 $x$는 $A$의 원소이고 $r < x$이다. (나) $\delta_0 = r - c$로 두면 $c < x < c + \delta_0$인 $x \in I$가 $B_r$에 든다. (다) $K = \max\{a, r\}$로 두면 $x \in I$, $K < x$인 $x$는 [[absolute-value]]의 (10)에 의해 $a < x$, $r < x$이므로 $B_r$에 든다. (라) $K = \min\{a, r\}$로 두면 같다.
- (ㄴ) $Q(u)$가 $A$의 원소 $u$에 관한 열린 문장이고 $\alpha$ 가까이에서 성립하면, 허락되는 $r$가 있어 $B_r$의 모든 $u$에서 $Q(u)$가 참이다. 자리의 정의 표에 의해 이것은 (가) [[one-sided-limit]]의 "$c$의 왼쪽 가까이에서 성립한다", (나) 그 오른쪽, (다) [[limit-at-infinity]]의 "충분히 큰 $x$에서 성립한다", (라) [[limit-laws-at-infinity]]의 "충분히 작은 $x$에서 성립한다"이다. 그 정의들에 의해, (가) 양의 실수 $\delta$가 있어 $u \in A$, $c - \delta < u < c$이면 $Q(u)$이고, $A$의 원소는 모두 $c$보다 작으므로 $r = c - \delta$이면 $B_r$이 그런 $u$의 집합이다. (나) $r = c + \delta$. (다) 실수 $K$가 있어 $u \in A$, $K < u$이면 $Q(u)$이고 $r = K$. (라) 실수 $K$가 있어 $u \in A$, $u < K$이면 $Q(u)$이고 $r = K$.
- (ㄷ) $r$가 허락되고 $x_0 \in B_r$이면 $x_0$도 허락되고(가: $x_0 \in A$이므로 $x_0 < c$, 나: $c < x_0$), $B_{x_0} \subseteq B_r$이다(가, 다: $x \in B_{x_0}$이면 $r < x_0 < x$, 나, 라: $x < x_0 < r$). 또 (ㄱ)과 자리의 (1)의 (ii)에 의해 허락되는 $r$마다 $B_r$은 공집합이 아니다.
- (ㄹ) $F = f|_A$, $G = g|_A$로 두면 [[derivative]]의 (2)에 의해 $F$, $G$는 구간 $A$ 위의 미분가능한 함수이고 $A$의 점에서 $F' = f'$, $G' = g' \ne 0$이다. [[cauchy-mean-value-theorem|코시의 평균값 정리]]의 (5)에 의해, $r$가 허락되고 $x_0 \in B_r$이며 $x \in B_{x_0}$이면 $x \ne x_0$, $g(x) \ne g(x_0)$이고, $x_0$과 $x$ 사이(끝 제외)의 $\xi \in A$가 있어
  $$
  R(x) = \frac{f(x) - f(x_0)}{g(x) - g(x_0)} = \psi_A(\xi)
  $$
  이다. $\xi$는 $x_0$과 $x$ 사이에 있으므로 (가), (다)에서는 $r < x_0 < \xi$, (나), (라)에서는 $\xi < x_0 < r$이어서 $\xi \in B_r$이다.

**분해식.** $x_0 \in I$이고 $x \in Z$이며 $g(x) \ne g(x_0)$이면, $R(x)$를 위와 같이 두고 (K…)로 전개하여
$$
\begin{aligned}
\frac{f(x)}{g(x)} &= R(x)\,\frac{g(x) - g(x_0)}{g(x)} + \frac{f(x_0)}{g(x)} \\
&= R(x)\Bigl(1 - \frac{g(x_0)}{g(x)}\Bigr) + \frac{f(x_0)}{g(x)}
\end{aligned}
$$
이다. 첫 줄은 $R(x)\bigl(g(x) - g(x_0)\bigr) = f(x) - f(x_0)$이기 때문이다. 양변에서 $L$을 빼면
$$
\begin{aligned}
\frac{f(x)}{g(x)} - L &= \bigl(R(x) - L\bigr) \\
&\qquad \cdot \Bigl(1 - \frac{g(x_0)}{g(x)}\Bigr) \\
&\qquad - L\,\frac{g(x_0)}{g(x)} + \frac{f(x_0)}{g(x)}
\end{aligned}
$$
이다.

**1의 (i).** 자리의 (10)의 (i)을 $g$에 쓰면 "$0 < g(x)$" 또는 "$g(x) < 0$"이 $\alpha$ 가까이에서 성립하고, $\alpha$는 $Z$의 자리이며, $1/g : Z \to \mathbb{R}$는 $\alpha$에서 $0$으로 수렴한다. 순서 성질에 의해 "$g(x) \ne 0$"도 $\alpha$ 가까이에서 성립한다.

**1의 (ii), (가)–(라).** $\varepsilon'$을 양의 실수라 하고 $\varepsilon = \min\{1, \varepsilon'/(4 + |L|)\}$로 둔다. $\psi_A$가 $\alpha$에서 $L$로 수렴하므로 자리의 (1)의 (iv)와 (ㄴ)에 의해 허락되는 $r$가 있어 $B_r$의 모든 $u$에서 $|\psi_A(u) - L| < \varepsilon$이다. (ㄷ)으로 $x_0 \in B_r$을 하나 잡는다. 그러면 (ㄹ)에 의해 $B_{x_0}$의 모든 $x$에서 $|R(x) - L| < \varepsilon$이다.

(i)의 $1/g$에 자리의 (12)의 (ii)를 쓰면, $x$에서의 값이 $g(x_0)/g(x)$, $f(x_0)/g(x)$인 $Z$ 위의 함수는 $\alpha$에서 $0$으로 수렴한다. 자리의 (1)의 (iv)에 의해 "$|g(x_0)/g(x)| < \varepsilon$"과 "$|f(x_0)/g(x)| < \varepsilon$"이 $\alpha$ 가까이에서 성립한다. (ㄷ)에 의해 $x_0$은 허락되므로 (ㄱ)과 자리의 (1)의 (vi)에 의해 "$x \in B_{x_0}$"도 $Z$ 위에서 $\alpha$ 가까이에서 성립한다. 자리의 (1)의 (i)에 의해 세 문장이 함께 $\alpha$ 가까이에서 성립하고, 그런 $x \in Z$에서는 $g(x) \ne g(x_0)$이므로 분해식과 [[triangle-inequality|삼각부등식]]의 (5)에 의해
$$
\begin{aligned}
\Bigl|\frac{f(x)}{g(x)} - L\Bigr| &< \varepsilon(1 + \varepsilon) + |L|\,\varepsilon + \varepsilon \\
&\le (3 + |L|)\,\varepsilon < \varepsilon'
\end{aligned}
$$
이다($1 + \varepsilon \le 2$이고 $|1 - g(x_0)/g(x)| \le 1 + |g(x_0)/g(x)|$). 자리의 (1)의 (iv)에 의해 $f/g$는 $\alpha$에서 $L$로 수렴한다.

**한쪽으로 좁히기.** (마)를 위해 다음을 쓴다. $S \subseteq \mathbb{R}$, $c$가 $S$의 집적점이고 $S_{<c}$의 집적점이며, $P(x)$가 $S$의 원소 $x$에 관한 열린 문장이라 하자. "$P(x)$"가 $c$ 가까이에서 성립하면, 곧 양의 실수 $\delta$가 있어 $x \in S$, $x \ne c$, $|x - c| < \delta$이면 $P(x)$이면, $x \in S$, $c - \delta < x < c$인 $x$는 그 조건을 만족하므로([[absolute-value]]의 (8)) $P(x)$는 $c$의 왼쪽 가까이에서 성립한다. 오른쪽도 $c < x < c + \delta$로 같다. 따라서 $\varphi : S \to \mathbb{R}$가 $c$에서 $L$로 수렴하거나 $\infty$($-\infty$)로 발산하면, $\varphi|_{S_{<c}}$는 $c^-$에서 그렇다(자리의 (1)의 (iv)와 (2), 그리고 $S_{<c}$의 원소에서 두 함수의 값이 같다).

**1의 (ii), (마).** $c$가 $I_{<c}$의 집적점이면, $f$, $g$는 $I_{<c} \subseteq A$에서 미분가능하고 그 점들에서 $g' \ne 0$이며, 한쪽으로 좁히기에 의해 $g$는 $c^-$에서 $\infty$나 $-\infty$로 발산하고 $\psi_A|_{I_{<c}} = \psi_{I_{<c}}$는 $c^-$에서 $L$로 수렴한다. 경우 (가)에 의해 $f/g$는 $c^-$에서 $L$로 수렴한다. $c$가 $I_{>c}$의 집적점이면 경우 (나)에 의해 $f/g$는 $c^+$에서 $L$로 수렴한다. (i)에 의해 $c$는 $Z$의 집적점이고, [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (1)에 의해 $Z_{<c}$나 $Z_{>c}$의 집적점이다. $Z_{<c} \subseteq I_{<c}$이므로 $c$가 $Z_{<c}$의 집적점이면 [[cluster-point]]의 (4)에 의해 $I_{<c}$의 집적점이고, 오른쪽도 같다. 두 쪽 다이면 같은 항목의 (3)에 의해, 한쪽만이면 (4)에 의해 $f/g$는 $c$에서 $L$로 수렴한다.

**2의 증명.** $\alpha$가 $Z$의 자리라는 것: $0/0$ 쪽은 [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (1)–(4)의 (i)(그 경우의 $A$에 대하여 $A \subseteq Z$이고 $Z_{<c} = A$ 등)과 (5)(c는 $Z$의 집적점)에서, $g$가 발산하는 쪽은 1의 (i)에서 나온다.

먼저 $\psi_A$가 $\alpha$에서 $\infty$로 발산한다고 하자. $M$을 실수라 하자.

- **$0/0$ 꼴, (가)–(라).** "$M + 1 < \psi_A(u)$"가 $\alpha$ 가까이에서 성립하므로 (ㄴ)에 의해 허락되는 $r$가 있어 $B_r$의 모든 $u$에서 $M + 1 < \psi_A(u)$이다. [[lhopital-rule|0/0 꼴의 로피탈의 법칙]]의 (1)–(4)의 (ii)의 첫 문장(그 경우의 $A_{>r}$ 또는 $A_{<r}$가 $B_r$이다)에 의해 $B_r$의 모든 $x$에서 $M + 1 \le f(x)/g(x)$이고, 따라서 $M < f(x)/g(x)$이다. (ㄱ)과 자리의 (1)의 (vi)에 의해 "$x \in B_r$"은 $Z$ 위에서 $\alpha$ 가까이에서 성립하므로 "$M < f(x)/g(x)$"도 그렇다.
- **$g$가 발산하는 꼴, (가)–(라).** $M' = 2(|M| + 1)$로 두면 $0 < M'$이다. (ㄴ)에 의해 허락되는 $r$가 있어 $B_r$에서 $M' < \psi_A$이고, $x_0 \in B_r$을 잡으면 (ㄹ)에 의해 $B_{x_0}$에서 $M' < R(x)$이다. 1의 증명처럼 "$|g(x_0)/g(x)| < 2^{-1}$", "$|f(x_0)/g(x)| < 1$", "$x \in B_{x_0}$"이 함께 $Z$ 위에서 $\alpha$ 가까이에서 성립하고, 그런 $x$에서 [[absolute-value]]의 (8)에 의해 $2^{-1} < 1 - g(x_0)/g(x)$이고 $-1 < f(x_0)/g(x)$이므로 분해식에 의해
  $$
  \begin{aligned}
  \frac{f(x)}{g(x)} &> M' \cdot 2^{-1} - 1 \\
  &= |M| \ge M
  \end{aligned}
  $$
  이다.
- **(마).** $c$가 $I_{<c}$의 집적점이면 한쪽으로 좁히기에 의해 (가)의 가정이 성립하고($0/0$ 쪽은 [[limit-and-one-sided-limits]]의 (2)로 $f$, $g$가 $c^-$에서 $0$으로 수렴한다), 위 두 경우에 의해 $\delta_1 > 0$이 있어 $x \in Z$, $c - \delta_1 < x < c$이면 $M < f(x)/g(x)$이다. $c$가 $I_{<c}$의 집적점이 아니면 [[one-sided-limit]]의 (2)의 (iii)에 의해 $x < c$인 $x \in I$가 없으므로 $\delta_1 = 1$로 둔다. 오른쪽에서도 같은 꼴로 $\delta_2$를 잡는다. $\delta = \min\{\delta_1, \delta_2\}$로 두면 $x \in Z$, $x \ne c$, $|x - c| < \delta$인 $x$는 $x < c$이거나 $c < x$이므로 $M < f(x)/g(x)$이다.

어느 경우에나 모든 실수 $M$에 대하여 "$M < f(x)/g(x)$"가 $\alpha$ 가까이에서 성립하므로 $f/g$는 $\alpha$에서 $\infty$로 발산한다.

$\psi_A$가 $-\infty$로 발산하면 $-f$와 $g$를 본다. [[derivative-rules|미분의 연산]]의 (1)에 의해 $-f$는 $A$에서 미분가능하고 $(-f)'(u) = -f'(u)$이므로 $-f$와 $g$의 $\psi_A$는 $-\psi_A$이고, 자리의 (3)에 의해 $\infty$로 발산한다. $f$가 $\alpha$에서 $0$으로 수렴하면 자리의 (12)의 (ii)에 의해 $-f$도 그렇고, $g$에 대한 가정은 그대로이다. 앞 문단에 의해 $(-f)/g = -(f/g)$는 $\alpha$에서 $\infty$로 발산하고, 자리의 (3)에 의해 $f/g$는 $-\infty$로 발산한다. $\blacksquare$
:::

## 예시와 반례

:::example[로그 두 개의 몫]
$I = \{x \in \mathbb{R} : 1 < x\}$([[interval]]의 (2)에 의해 구간) 위에서 $f(x) = \ln(1 + x^2)$, $g(x) = \ln x$로 두고 $\infty$를 봅니다. 경우 (다)에서 $a = 1$, $A = I$입니다.

- **$g$의 발산.** [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하고, 자리의 (1)의 (vi)에 의해 $I$로 제한한 $g$도 그렇습니다.
- **도함수.** [[natural-logarithm|자연로그]]의 (2)에 의해 $g'(x) = x^{-1} \ne 0$입니다. $h(x) = 1 + x^2$는 $I$에서 $\mathbb{R}_{>0}$으로 가는 함수이고 [[finite-sums-of-functions]]의 (7)의 (i), (iii)에 의해 미분가능하며 $h'(x) = 2x$이므로, [[chain-rule|연쇄 법칙]]의 (2), (3)에 의해 $f'(x) = 2x/(1 + x^2)$입니다.
- **도함수의 비.** $\psi_I(x) = \dfrac{2x/(1 + x^2)}{x^{-1}} = \dfrac{2x^2}{1 + x^2} = 2 - \dfrac{2}{1 + x^2}$입니다. $x \le 1 + x^2$이므로($1 + x^2 - x = (x - 2^{-1})^2 + 3/4 > 0$) 자리의 (11)의 (i)과 (8)에 의해 $1 + x^2$은 $\infty$에서 $\infty$로 발산하고, (10)의 (i)에 의해 $1/(1 + x^2)$은 $0$으로 수렴합니다. (12)의 (i), (ii)에 의해 $\psi_I$는 $\infty$에서 $2$로 수렴합니다.

(1)에 의해 $\ln(1 + x^2)/\ln x$는 $\infty$에서 $2$로 수렴합니다. 이 예에서는 분자도 발산하지만, (1)은 그것을 쓰지 않습니다.
:::

:::counterexample[$\ln x$와 $x$의 몫]
$I = \mathbb{R}_{>0}$에서 $f(x) = \ln x$, $g(x) = x$로 두고 $0^+$를 봅니다(경우 (나), $c = 0$, $A = I$). $f'(x)/g'(x) = x^{-1}$이고, 자리의 (11)의 (ii)에 의해 $\psi_I$는 $0^+$에서 $\infty$로 발산합니다. 그러나 $g$는 $0^+$에서 $0$으로 수렴하고([[one-sided-limit]]의 (8)로 바꾼 (5)의 (i)) $f$는 [[limits-of-exponential-logarithm-and-powers|지수·로그의 극한]]의 (2)에 의해 $-\infty$로 발산하므로, (2)의 가정("$f$와 $g$가 $0$으로 수렴하거나 $g$가 발산한다")이 성립하지 않습니다.

이때 $f(x)/g(x) = x^{-1}\ln x$는 $0^+$에서 $-\infty$로 발산합니다. 자리의 (3)에 의해 $-\ln x$는 $\infty$로 발산하고, $0 < x < 1$이면 $1 < x^{-1}$이며 $x^{-1}$도 $\infty$로 발산하므로 자리의 (9)의 (iii)에 의해 $(-\ln x)\,x^{-1}$은 $\infty$로 발산하고, 다시 (3)에 의해 $x^{-1}\ln x$는 $-\infty$로 발산합니다. 도함수의 비는 $\infty$로, 몫은 반대쪽 $-\infty$로 갑니다.
:::

## 역사와 맥락

Trench 는 이 꼴을 $0/0$ 꼴과 함께 한 정리(L'Hospital's Rule)로 진술하고, 분자와 분모가 둘 다 $\pm\infty$로 가는 몫을 $\infty/\infty$ 꼴이라 부릅니다.

## 확인 질문

:::check[$f(x) = -x$, $g(x) = x^2$으로 정한 $\mathbb{R}$ 위의 함수에서 $-\infty$에 대하여 (1)은 무엇을 주는가?]
경우 (라)에서 $a = 0$, $A = \{x \in \mathbb{R} : x < 0\}$으로 두면 $A$의 점에서 $g'(x) = 2x \ne 0$입니다. 자리의 (11)의 (i)에 의해 항등함수는 $-\infty$에서 $-\infty$로 발산하고, 자리의 (3)과 (9)의 (iii)에 의해 $x^2 = (-x)(-x)$는 $\infty$로 발산합니다. $\psi_A(x) = -1/(2x) = (-2^{-1})\,x^{-1}$은 자리의 (10)의 (i)과 (12)의 (ii)에 의해 $-\infty$에서 $0$으로 수렴하므로, (1)에 의해 $f/g$는 $-\infty$에서 $0$으로 수렴합니다. 실제로 $f(x)/g(x) = -x^{-1}$입니다. 분자는 $\infty$로, 분모도 $\infty$로 발산합니다.
:::

:::check[$f(x) = x^2$, $g(x) = \ln x$로 정한 $\{x \in \mathbb{R} : 1 < x\}$ 위의 함수에서 $\infty$에 대하여 (2)는 무엇을 주는가?]
$g$는 $\infty$에서 $\infty$로 발산하고 $g'(x) = x^{-1} \ne 0$입니다. $\psi_I(x) = 2x/x^{-1} = 2x^2$이고, 자리의 (11)의 (i)과 (9)의 (iii)에 의해 $x \cdot x$는 $\infty$로 발산하므로 (9)의 (ii)에 의해 $2x^2$도 그렇습니다. (2)에 의해 $x^2/\ln x$는 $\infty$에서 $\infty$로 발산합니다.
:::
