---
title: 교환하는 흐름
title_en: "Commuting Flows"
aliases: ["흐름의 교환과 리 괄호", "교환하는 벡터장", "ℝᵏ의 작용", "commuting vector fields", "commuting flows and the Lie bracket"]
kind: theorem
field: differential-geometry
msc: ["58A05", "37C10"]
level: grad
summary: "리 괄호가 0 인 것과 두 벡터장의 흐름의 순서를 바꿀 수 있는 것이 같음을 증명한다. 완비가 아닐 때 어디까지 바꿀 수 있는지를 밝히고, 서로 교환하는 벡터장 여럿의 흐름을 이어 붙여 국소적인, 완비이면 전체에서의 여러 변수 작용을 얻는다."
requires: [lie-derivative-of-a-vector-field, flow-on-an-abstract-manifold, vector-field-as-derivation, differential-and-curves, smooth-map-between-abstract-manifolds, group-action]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Normal forms, 4-vectorfields.tex:814–847"
    checked: original
    note: "괄호가 0 인 것과 흐름이 교환하는 것이 같다는 명제와 증명이다. 증명은 모든 실수 t 에서 흐름을 써서 계산한다. 이 항목의 (1)은 완비가 아닐 때의 조건을 밝힌 것이고, (3)이 출처의 명제에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장과 리 괄호는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 흐름과 완비는 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 것이다. $M$은 $m$차원 다양체이고 $X, Y \in \mathfrak{X}(M)$이며 $X$의 흐름을 $\theta$, $Y$의 흐름을 $\eta$로 쓴다. $\theta_s(p)$가 정의된다는 것은 $s$가 $p$에서의 최대 구간에 든다는 뜻이다.

다음이 성립한다.

1. (바꿀 수 있는 범위) $[X, Y] = 0$이라 하자. $p \in M$, $s \in \mathbb{R}$이고 $T$가 $0$을 품는 구간이며, 모든 $t \in T$에서 $\eta_t(p)$와 $\theta_s(\eta_t(p))$가 정의되면, 모든 $t \in T$에서 $\eta_t(\theta_s(p))$도 정의되고
   $$
   \theta_s(\eta_t(p)) = \eta_t(\theta_s(p))
   $$
   이다.
2. (국소) $[X, Y] = 0$인 것은 정확히 다음이 성립할 때이다. 모든 $p \in M$에 대하여 $p$의 열린 근방 $O$와 $\varepsilon > 0$이 있어, $|s|, |t| < \varepsilon$이고 $q \in O$이면 $\theta_s(\eta_t(q))$와 $\eta_t(\theta_s(q))$가 정의되고 같다.
3. (완비) $X$와 $Y$가 완비이면, $[X, Y] = 0$인 것은 정확히 모든 $s, t \in \mathbb{R}$에서 $\theta_s \circ \eta_t = \eta_t \circ \theta_s$일 때이다.
4. (여럿의 국소 흐름) $k \ge 1$이고 $X_1, \dots, X_k \in \mathfrak{X}(M)$이 모든 $i$, $j$에서 $[X_i, X_j] = 0$을 만족하며 $X_i$의 흐름이 $\theta^i$라 하자. 모든 $p \in M$에 대하여 $p$의 열린 근방 $O$와 $\varepsilon > 0$이 있어, $Q = (-\varepsilon, \varepsilon)^k$라 할 때 $t = (t_1, \dots, t_k) \in Q$와 $q \in O$에서
   $$
   \Phi(t, q) = \theta^1_{t_1}\bigl(\theta^2_{t_2}(\cdots\theta^k_{t_k}(q)\cdots)\bigr)
   $$
   가 정의되고, 흐름들을 어떤 순서로 이어 붙여도 정의되며 값이 같다. $\Phi : Q \times O \to M$은 매끄럽고 $i$마다 곡선 $t_i \to \Phi(t, q)$의 속도는 $(X_i)_{\Phi(t,q)}$이다.
5. (여럿의 완비 흐름) (4)에서 $X_1, \dots, X_k$가 모두 완비이면 $\Phi$는 $\mathbb{R}^k \times M$ 전체에서 정의되고 덧셈군 $\mathbb{R}^k$의 매끄러운 [[group-action|작용]]이다. $a \in \mathbb{R}^k$이면 $\sum_i a_iX_i$는 완비이고 그 흐름은 $(t, q) \to \Phi(ta, q)$이다.
:::

:::english
Let $X$, $Y$ be smooth vector fields on $M$ with flows $\theta$, $\eta$.

1. (Range of commutation) Let $[X, Y] = 0$. If $T$ is an interval containing $0$ and $\theta_s(\eta_t(p))$ is defined for all $t \in T$, then $\eta_t(\theta_s(p))$ is defined and equal to it for all $t \in T$.
2. (Local version) $[X, Y] = 0$ exactly when each $p$ has an open neighbourhood $O$ and an $\varepsilon > 0$ such that $\theta_s(\eta_t(q)) = \eta_t(\theta_s(q))$, both defined, for $|s|, |t| < \varepsilon$ and $q \in O$.
3. (Complete fields) If $X$ and $Y$ are complete, $[X, Y] = 0$ exactly when $\theta_s \circ \eta_t = \eta_t \circ \theta_s$ for all $s, t$.
4. (Several fields, locally) If $X_1, \dots, X_k$ commute pairwise, then near each $p$ and for small $t \in \mathbb{R}^k$ the composition $\Phi(t, q) = \theta^1_{t_1} \circ \dots \circ \theta^k_{t_k}(q)$ is defined, does not depend on the order, is smooth, and has velocity $X_i$ in the variable $t_i$.
5. (Several complete fields) If they are also complete, $\Phi$ is a smooth action of $\mathbb{R}^k$ on $M$, and $\sum_i a_iX_i$ is complete with flow $\Phi(ta, \cdot)$.
:::

## 직관

동쪽으로 $s$만큼 가서 북쪽으로 $t$만큼 가는 것과 순서를 바꾼 것은 평면에서 같은 곳에 닿습니다. 일반의 두 벡터장에서는 그렇지 않고, 어긋나는 만큼을 작은 범위에서 재는 것이 리 괄호입니다. 괄호가 모든 점에서 $0$이면 작은 네모에서 어긋남이 없고, 작은 네모를 이어 붙여 큰 네모에서도 어긋남이 없습니다.

완비가 아닐 때는 조심해야 합니다. 작은 네모를 이어 붙이려면 네모의 안쪽이 빠짐없이 있어야 합니다. (1)의 가정은 $T$의 모든 시각에서 옆으로 $s$만큼 갈 수 있다는 것, 곧 네모 전체가 $M$ 안에 놓인다는 것입니다. 두 길의 끝점이 정의된다는 것만으로는 모자랍니다. 아래 반례에서는 네모 안에 구멍이 있어서 두 길이 다른 점에 닿습니다.

## 증명

:::idea
괄호가 $0$이면 $\theta_s$는 $Y$를 보존하므로 $Y$의 적분곡선을 $Y$의 적분곡선으로 보낸다.
:::

:::hint
$c(t) = \theta_s(\eta_t(p))$의 속도를 구하라. $c(0)$은 무엇인가?
:::

:::proof
**(1).** $\eta_t(p)$가 정의되고 $\theta_s(\eta_t(p))$도 정의되는 $t$ 전체의 집합은 흐름의 정의역이 열려 있으므로 $\mathbb{R}$의 열린집합이고 $T$를 포함한다. $T$를 포함하는 그 연결 성분을 $T_1$이라 하면 $T_1$은 $0$을 품는 열린구간이다. $T_1$에서 $c(t) = \theta_s(\eta_t(p))$의 속도는 [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 (3)에 의해
$$
c'(t) = d_{\eta_t(p)}\theta_s(Y_{\eta_t(p)}) = Y_{c(t)}
$$
이다. $c$는 $c(0) = \theta_s(p)$인 $Y$의 적분곡선이므로 벡터장의 흐름의 (1)에 의해 $T_1$에서 $\eta_t(\theta_s(p))$가 정의되고 $c(t)$와 같다.

**(2).** $[X, Y] = 0$이라 하자. $\theta_s(\eta_t(q))$가 정의되는 $(s, t, q)$ 전체는 $(0, 0, p)$를 품는 열린집합이므로 $(-\varepsilon, \varepsilon)^2 \times O$를 포함한다. $T = (-\varepsilon, \varepsilon)$으로 (1)을 쓴다. 거꾸로 조건이 성립한다고 하자. $p \in M$의 $O$와 $\varepsilon$에서 $|s| < \varepsilon$일 때 $\theta_s(\eta_t(p)) = \eta_t(\theta_s(p))$를 $t = 0$에서 미분하면 $d_p\theta_s(Y_p) = Y_{\theta_s(p)}$이므로 $(\theta_s^*Y)_p = Y_p$이다. $s = 0$에서 미분하면 벡터장의 리 미분의 (1)에 의해 $[X, Y]_p = 0$이다.

**(3).** $[X, Y] = 0$이면 $T = \mathbb{R}$로 (1)을 쓴다. 거꾸로는 (2)이다.

**(4).** 첨자의 쌍 $i, j$마다 (2)의 근방과 양수를 잡아 공통인 것을 $O_0$, $\varepsilon_0$이라 하자. $\{1, \dots, k\}$의 순서는 유한 개이고, 순서마다 흐름들을 차례로 이어 붙인 것은 열린집합에서 정의되는 연속 사상이며 $t = 0$, $q = p$에서 도중의 값이 모두 $p$이다. 그러므로 $\varepsilon \le \varepsilon_0$과 $O$를 작게 잡으면, $t \in Q$, $q \in O$일 때 모든 순서에서 도중의 값과 끝의 값이 정의되고 $O_0$에 든다. 이웃한 두 흐름의 순서를 바꾸는 것은 $O_0$의 점에서 (2)를 쓰는 것이므로 값이 바뀌지 않고, 이웃한 것을 바꾸기를 되풀이하면 모든 순서를 얻는다. $\Phi$는 매끄러운 사상의 합성이다. $\theta^i_{t_i}$를 맨 바깥에 두면 $\Phi(t, q) = \theta^i_{t_i}(q')$이고 $q'$은 $t_i$에 따르지 않으므로 속도는 $(X_i)_{\Phi(t,q)}$이다.

**(5).** (3)에 의해 모든 시각에서 순서를 바꿀 수 있으므로 $\Phi(t + t', q) = \Phi(t, \Phi(t', q))$이고 $\Phi(0, q) = q$이다. $\theta^i_{t_i}$를 맨 바깥으로 옮기면 (4)와 같이 $t_i$에 대한 속도는 $X_i$이다. 따라서 곡선 $t \to \Phi(ta, q)$의 속도는 $\sum_i a_i(X_i)_{\Phi(ta,q)}$이고, 이것은 $\mathbb{R}$ 전체에서 정의된 $\sum_i a_iX_i$의 적분곡선이다.
:::

## 예시와 반례

:::example[회전과 늘이기]
$\mathbb{R}^2$에서 $R = x_1\frac{\partial}{\partial x_2} - x_2\frac{\partial}{\partial x_1}$의 흐름은 회전이고 $E = x_1\frac{\partial}{\partial x_1} + x_2\frac{\partial}{\partial x_2}$의 흐름은 $e^s$배입니다. 회전은 선형이므로 둘은 교환하고, (3)에 의해 $[E, R] = 0$입니다. (5)의 작용은 $(s, t)$가 점을 $e^s$배 하고 $t$만큼 돌리는 것입니다. 원점을 빼면 모든 점이 한 궤도에 듭니다.
:::

:::example[교환하지 않는 흐름]
$X = \frac{\partial}{\partial x_1}$, $Y = x_1\frac{\partial}{\partial x_2}$이면 $\theta_s(x) = (x_1 + s, x_2)$, $\eta_t(x) = (x_1, x_2 + tx_1)$이고
$$
\begin{aligned}
\theta_s(\eta_t(x)) &= (x_1 + s,\ x_2 + tx_1), \\
\eta_t(\theta_s(x)) &= (x_1 + s,\ x_2 + tx_1 + ts)
\end{aligned}
$$
입니다. 어긋난 $ts$가 $[X, Y] = \frac{\partial}{\partial x_2}$에서 온 것입니다.
:::

:::counterexample[두 길의 끝점만 정의될 때]
$M = \mathbb{C} - \{0\}$을 평면의 열린집합으로 보고 $F(z) = z^2$이라 합시다. $F : M \to M$은 국소 미분동형이므로 잠김이고, 도함수로 본 벡터장과 리 괄호의 (4)의 (iii)에 의해 $\frac{\partial}{\partial x_1}$, $\frac{\partial}{\partial x_2}$와 $F$-관련인 벡터장 $X$, $Y$가 있으며 $[X, Y] = 0$입니다. $z = e^{-3\pi i/8}2^{1/4}$이면 $z^2 = -1 - i$입니다. $X$를 따라 $2$만큼 가고 $Y$를 따라 $2$만큼 가면, 벡터장의 흐름의 (6)에 의해 적분곡선의 $F$의 값은 $-1 - i$에서 $1 - i$를 거쳐 $1 + i$로 가고, 편각은 $-\frac{3\pi}{4}$에서 $\frac{\pi}{4}$로 커집니다. 순서를 바꾸면 $-1 + i$를 거쳐 가면서 편각이 $-\frac{3\pi}{4}$에서 $-\frac{7\pi}{4}$로 작아집니다. $z$의 편각은 그 반이므로 두 끝점의 편각은 $\frac{\pi}{8}$와 $-\frac{7\pi}{8}$이고, 두 점은 서로 부호가 반대인 다른 점입니다. $Y$를 따라 $1$만큼 간 점에서 $X$를 따라 가면 $F$의 값이 $0$에 부딪치므로 (1)의 가정이 깨집니다.
:::

## 확인 질문

:::check[$[X, Y] = 0$이고 $X_p = 0$이면 $\eta_t(p)$에서의 $X$의 값은 무엇인가?]
$0$입니다. $X$와 $Y$의 자리를 바꾸어 벡터장의 리 미분의 (3)을 쓰면 $d_p\eta_t(X_p) = X_{\eta_t(p)}$이기 때문입니다.
:::

:::check[$X$와 $Y$가 완비이고 $[X, Y] = 0$이면 $X + Y$의 흐름은 무엇인가? 괄호가 $0$이 아니면 어디가 달라지는가?]
(5)에 의해 $\theta_t \circ \eta_t$입니다. 괄호가 $0$이 아니면 $\theta_t \circ \eta_t$의 속도는 $X_{\theta_t(\eta_t(p))} + d\theta_t(Y_{\eta_t(p)})$인데 둘째 항이 $Y_{\theta_t(\eta_t(p))}$와 다를 수 있습니다. $X + Y$가 완비가 아닐 수도 있습니다.
:::
