---
title: 유계 작용소와 작용소 노름
title_en: Bounded Linear Operators and the Operator Norm
aliases: [유계 작용소, 유계 선형사상, 작용소 노름, 연속인 선형사상, bounded linear operator, operator norm]
kind: definition
field: functional-analysis
msc: ["47A30", "46B28", "46B20"]
level: undergrad
summary: 노름공간 사이의 선형사상 가운데 벡터의 크기를 정해진 배수 이상으로 키우지 않는 것을 유계 작용소라 하고, 그런 배수 가운데 가장 작은 것을 작용소 노름이라 한다. 선형사상에서는 유계인 것과 연속인 것이 같은 말이다. 핵은 닫힌 부분공간이고, 유클리드 공간 사이에서는 앞에서 배운 연산자 노름과 같은 수가 된다.
requires: [normed-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, vector-space-over-a-field, span-and-independence-over-a-field, bounded-maps-and-uniform-metric, compact-metric-closed-and-bounded, upper-bound-and-supremum, least-upper-bound-property, lipschitz-map, continuity-in-metric-spaces, uniformly-continuous-map, continuous-map, topology-examples, sequence-in-a-space, convergence-in-metric-spaces, closed-set, open-set-in-metric-space, operator-norm, space-of-bounded-functions-is-banach, order-properties-of-reals]
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, L(X, Y) 의 정의 (p.60); Proposition 3.2 (p.57)"
    checked: original
    note: "출처는 바나흐 공간 X, Y 사이의 유계인 선형사상 전체를 L(X, Y) 로 쓰고 작용소 노름을 준다. 작용소 노름의 식과, 유계인 것과 연속인 것이 같다는 것은 이 자리에서 따로 적지 않고 쓴다. 노름이 ‖x‖ = 1 인 x 에서의 |l(x)| 의 상한이라는 것은 범함수의 경우로 Proposition 3.2 의 증명(p.57)에 나온다. 이 항목은 완비를 가정하지 않고, 영공간에서도 뜻이 있도록 ‖x‖ ≤ 1 인 벡터에서 상한을 잡는다. Proposition 3.2 는 하멜 기저를 써서 무한차원 힐베르트 공간 위의 유계가 아닌 선형 범함수를 만든다."
  - ref: lebl-basic-analysis-2
    loc: "8.2 Analysis with vector spaces, Definition 8.2.3 과 그 뒤 (p.21–22), Proposition 8.2.4 (p.22–23)"
    checked: original
    note: "출처는 작용소 노름을 ‖x‖ = 1 인 x 에서의 ‖Ax‖ 의 상한으로 정하고 값이 ∞ 인 것을 허락하며, ‖Ax‖ ≤ ‖A‖‖x‖ 와 가장 작은 상수라는 것을 적는다. (2)와 (3)이 이것이다. 작용소 노름이 유한한 것과 연속인 것이 같다는 것은 증명 없이 적고, 유한차원인 정의역에서 노름이 유한하고 립시츠라는 것(Proposition 8.2.4)은 정의역이 유클리드 공간일 때만 본문에서 증명하고 나머지는 Exercise 8.2.12 로 돌린다. 이 항목은 ∞ 를 쓰지 않고 유계인 경우에만 노름을 정한다. '점에서의 값을 읽는 범함수'와 발상이 같은 예로 f 를 f(0) 으로 보내는 사상의 노름이 1 이라는 것(p.22), '다항함수의 미분'과 발상이 같은 예로 sin(nt) 의 미분(p.22)과 Exercise 8.2.11(p.32, 다항식의 계수의 최댓값 노름과 미분)이 있다."
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "2절 Hilbert Spaces, Proposition 2.0.7 뒤 문단 (p.6); 6절 6.0.6 (p.23)"
    checked: original
    note: "출처는 유계인 선형 작용소가 고르게 연속이라는 것을 증명 없이 쓴다. (1)의 (a)와 (b)에서 나온다. 6.0.6 은 유한 개를 뺀 좌표가 0 인 벡터에서 좌표의 합을 대응시키는 유계가 아닌 범함수를 들고, 핵이 조밀하다는 것을 거기서 얻는다. (5)의 역을 다룬 첫 확인 질문과 이어진다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 4절, 4.2 Operator norm of a linear transformation (pp.181–182)"
    checked: original
    note: "유한차원 내적공간 사이의 선형변환 A 의 노름을 max{‖Ax‖ : x ∈ X, ‖x‖ ≤ 1} 로 정하고, ‖Ax‖ ≤ ‖A‖‖x‖ 와 그런 상수 가운데 가장 작다는 것을 적는다. ‖x‖ ≤ 1 에서 재는 것이 이 항목의 정의와 같고, 뒤의 둘은 (2)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$, 노름공간, 단위벡터, 노름공간의 부분공간과 급수는 [[normed-space|노름공간]]의 것이고, 선형사상과 핵 $\operatorname{Ker} T$, 상 $\operatorname{Ran} T$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 영사상 $o$와 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $L$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]], 상한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $T : X \to Y$는 선형사상이다.

**유계 작용소.** $T$가 **유계 작용소**(bounded operator)인 것은 정확히 모든 $x \in X$에서
$$
\lVert Tx \rVert_Y \le c\, \lVert x \rVert_X
$$
인 실수 $c \ge 0$이 있을 때이다. "작용소"는 노름공간 사이의 선형사상을 가리키는 말이다.

**작용소 노름.** $T$가 유계 작용소이고 $c$가 위와 같으면 $\lVert x \rVert_X \le 1$인 모든 $x$에서 $\lVert Tx \rVert_Y \le c$이다. $x = 0_X$에서의 값 $0$이 있으므로 아래의 집합은 공집합이 아니고 위로 유계이며, [[least-upper-bound-property|최소상계 성질]]에 의해 상한이 있다.
$$
\begin{aligned}
&\lVert T \rVert_{\mathrm{op}} \\
&\quad = \sup\{\lVert Tx \rVert_Y : x \in X, \\
&\qquad\qquad \lVert x \rVert_X \le 1\}
\end{aligned}
$$
이 수를 $T$의 **작용소 노름**(operator norm)이라 한다.

다음이 성립한다.

1. (유계와 연속) 다음은 서로 같은 말이다.
   - (a) $T$는 유계 작용소이다.
   - (b) $T$는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]이다.
   - (c) $T$는 연속이다.
   - (d) $T$는 $0_X$에서 연속이다.
   - (e) $\{Tx : x \in X,\ \lVert x \rVert_X \le 1\}$은 $Y$의 유계인 부분집합이다.
2. (어림과 가장 작은 상수) $T$가 유계 작용소라 하자.
   - (i) $0 \le \lVert T \rVert_{\mathrm{op}}$이고, 모든 $x \in X$에서 $\lVert Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이다.
   - (ii) 실수 $c \ge 0$이 모든 $x \in X$에서 $\lVert Tx \rVert_Y \le c\, \lVert x \rVert_X$를 만족하면 $\lVert T \rVert_{\mathrm{op}} \le c$이다.
   - (iii) $T$는 $\lVert T \rVert_{\mathrm{op}}$-립시츠이고, $T$가 $L$-립시츠이면 $\lVert T \rVert_{\mathrm{op}} \le L$이다.
3. (단위벡터로 재기) 실수 $c \ge 0$이 모든 단위벡터 $u \in X$에서 $\lVert Tu \rVert_Y \le c$를 만족하면, $T$는 유계 작용소이고 $\lVert T \rVert_{\mathrm{op}} \le c$이다. $X \ne \{0_X\}$이고 $T$가 유계 작용소이면 $\lVert T \rVert_{\mathrm{op}}$는 단위벡터 $u$에서의 $\lVert Tu \rVert_Y$ 전체의 상한이다. 따라서 이때 $s < \lVert T \rVert_{\mathrm{op}}$인 실수 $s$마다 $s < \lVert Tu \rVert_Y$인 단위벡터 $u$가 있다.
4. (영사상과 노름을 지키는 사상) $o$는 유계 작용소이고, 유계 작용소 $T$에 대하여 $\lVert T \rVert_{\mathrm{op}} = 0$인 것은 정확히 $T = o$일 때이다. $X = \{0_X\}$이거나 $Y = \{0_Y\}$이면 $X$에서 $Y$로의 선형사상은 $o$뿐이다. $X \ne \{0_X\}$이고 모든 $x \in X$에서 $\lVert Tx \rVert_Y = \lVert x \rVert_X$이면 $\lVert T \rVert_{\mathrm{op}} = 1$이다. 특히 $X \ne \{0_X\}$이면 $\lVert i_X \rVert_{\mathrm{op}} = 1$이다.
5. (핵) $T$가 유계 작용소이면 $\operatorname{Ker} T$는 $X$의 닫힌 부분공간이다.
6. (제한과 공역) $T$가 유계 작용소라 하자. $W$가 $X$의 부분공간이면 제한 $T|_W : W \to Y$는 유계 작용소이고 $\lVert T|_W \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이다. $Z$가 $\operatorname{Ran} T$를 포함하는 $Y$의 부분공간이면, $T$를 $X$에서 $Z$로의 사상으로 본 것도 유계 작용소이고 작용소 노름이 같다.
7. (수열과 급수) $T$가 유계 작용소라 하자. $X$의 수열 $(x_n)$이 $x$로 수렴하면 $(Tx_n)$은 $Tx$로 수렴한다. $X$에서 $x_n$의 급수가 $s$로 수렴하면 $Y$에서 $Tx_n$의 급수는 $Ts$로 수렴한다.
8. (유클리드 공간) $m$, $n$이 자연수이고 $\mathbb{R}^n$, $\mathbb{R}^m$에 표준내적의 노름을 주면, 모든 선형사상 $T : \mathbb{R}^n \to \mathbb{R}^m$은 유계 작용소이고 이 항목의 $\lVert T \rVert_{\mathrm{op}}$는 [[operator-norm|선형사상의 연산자 노름]]의 $\lVert T \rVert_{\mathrm{op}}$와 같은 수이다.
9. (유계 사상과 다른 말) $T$가 [[bounded-maps-and-uniform-metric|유계 사상]]인 것, 곧 상 $\operatorname{Ran} T$가 $Y$의 유계인 부분집합인 것은 정확히 $T = o$일 때이다.
:::

:::english
The convention on scalars $\mathbb{K}$, normed spaces, unit vectors, and subspaces and series in a normed space are as in the entry on normed spaces, and linear maps, the kernel $\operatorname{Ker} T$ and the range $\operatorname{Ran} T$ are as in the entry on linear maps over a field and their kernels. The zero map $o$ and the identity $i_X$ are as in the entry on matrices and linear maps over a field, $L$-Lipschitz is as in the entry on Lipschitz maps between metric spaces, and suprema are as in the entry on upper bounds and suprema. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$ and $T : X \to Y$ is a linear map.

**Bounded operators.** $T$ is a **bounded operator** exactly when there is a real number $c \ge 0$ such that
$$
\lVert Tx \rVert_Y \le c\, \lVert x \rVert_X
$$
for all $x \in X$. The word "operator" refers to a linear map between normed spaces.

**The operator norm.** If $T$ is a bounded operator and $c$ is as above, then $\lVert Tx \rVert_Y \le c$ for all $x$ with $\lVert x \rVert_X \le 1$. Since the value $0$ at $x = 0_X$ occurs, the set below is nonempty and bounded above, and by the least upper bound property it has a supremum.
$$
\begin{aligned}
&\lVert T \rVert_{\mathrm{op}} \\
&\quad = \sup\{\lVert Tx \rVert_Y : x \in X, \\
&\qquad\qquad \lVert x \rVert_X \le 1\}
\end{aligned}
$$
This number is called the **operator norm** of $T$.

The following hold.

1. (Boundedness and continuity) The following are equivalent.
   - (a) $T$ is a bounded operator.
   - (b) $T$ is a Lipschitz map.
   - (c) $T$ is continuous.
   - (d) $T$ is continuous at $0_X$.
   - (e) $\{Tx : x \in X,\ \lVert x \rVert_X \le 1\}$ is a bounded subset of $Y$.
2. (The estimate and the least constant) Let $T$ be a bounded operator.
   - (i) $0 \le \lVert T \rVert_{\mathrm{op}}$, and $\lVert Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$ for all $x \in X$.
   - (ii) If a real number $c \ge 0$ satisfies $\lVert Tx \rVert_Y \le c\, \lVert x \rVert_X$ for all $x \in X$, then $\lVert T \rVert_{\mathrm{op}} \le c$.
   - (iii) $T$ is $\lVert T \rVert_{\mathrm{op}}$-Lipschitz, and if $T$ is $L$-Lipschitz then $\lVert T \rVert_{\mathrm{op}} \le L$.
3. (Measuring with unit vectors) If a real number $c \ge 0$ satisfies $\lVert Tu \rVert_Y \le c$ for all unit vectors $u \in X$, then $T$ is a bounded operator and $\lVert T \rVert_{\mathrm{op}} \le c$. If $X \ne \{0_X\}$ and $T$ is a bounded operator, then $\lVert T \rVert_{\mathrm{op}}$ is the supremum of all $\lVert Tu \rVert_Y$ with $u$ a unit vector. Hence in this case, for every real number $s < \lVert T \rVert_{\mathrm{op}}$ there is a unit vector $u$ with $s < \lVert Tu \rVert_Y$.
4. (The zero map and norm-preserving maps) $o$ is a bounded operator, and for a bounded operator $T$, $\lVert T \rVert_{\mathrm{op}} = 0$ exactly when $T = o$. If $X = \{0_X\}$ or $Y = \{0_Y\}$, then $o$ is the only linear map from $X$ to $Y$. If $X \ne \{0_X\}$ and $\lVert Tx \rVert_Y = \lVert x \rVert_X$ for all $x \in X$, then $\lVert T \rVert_{\mathrm{op}} = 1$. In particular, if $X \ne \{0_X\}$ then $\lVert i_X \rVert_{\mathrm{op}} = 1$.
5. (Kernel) If $T$ is a bounded operator, then $\operatorname{Ker} T$ is a closed subspace of $X$.
6. (Restriction and codomain) Let $T$ be a bounded operator. If $W$ is a subspace of $X$, then the restriction $T|_W : W \to Y$ is a bounded operator and $\lVert T|_W \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$. If $Z$ is a subspace of $Y$ containing $\operatorname{Ran} T$, then $T$ regarded as a map from $X$ to $Z$ is also a bounded operator with the same operator norm.
7. (Sequences and series) Let $T$ be a bounded operator. If a sequence $(x_n)$ in $X$ converges to $x$, then $(Tx_n)$ converges to $Tx$. If the series of $x_n$ converges to $s$ in $X$, then the series of $Tx_n$ converges to $Ts$ in $Y$.
8. (Euclidean spaces) If $m$, $n$ are natural numbers and $\mathbb{R}^n$, $\mathbb{R}^m$ carry the norms given by the standard inner products, then every linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ is a bounded operator, and $\lVert T \rVert_{\mathrm{op}}$ of this entry is the same number as $\lVert T \rVert_{\mathrm{op}}$ of the entry on the operator norm of a linear map.
9. (Not the same as a bounded map) $T$ is a bounded map, that is, the range $\operatorname{Ran} T$ is a bounded subset of $Y$, exactly when $T = o$.
:::

## 직관

선형사상은 $0_X$ 근처에서 하는 일로 전체가 정해집니다. 벡터 $x$를 두 배로 늘이면 $Tx$도 두 배가 되기 때문입니다. 그래서 $0_X$에서 연속이기만 하면 어디에서나 연속이고, 나아가 두 점의 거리를 정해진 배수보다 더 벌리지 않습니다. 작용소 노름은 그 배수 가운데 가장 작은 것입니다. 길이가 $1$ 이하인 벡터를 모두 보내 보고 가장 멀리 간 정도를 잰 수라고 생각하면 됩니다.

이름에 조심할 점이 있습니다. 함수가 유계라는 말은 보통 값이 어떤 범위를 벗어나지 않는다는 뜻인데, $0$이 아닌 선형사상은 결코 그럴 수 없습니다(9). "유계 작용소"는 단위 공의 상이 유계라는 뜻입니다.

유클리드 공간 사이의 선형사상은 모두 유계이고 상한이 어떤 단위벡터에서 실제로 이루어집니다. 무한차원에서는 두 가지가 다 깨질 수 있습니다. 아래의 예에서 유계가 아닌 선형사상과, 유계이지만 상한이 이루어지지 않는 사상을 봅니다. 그래서 정의에 최댓값이 아니라 상한을 씁니다.

상한을 단위벡터에서만 잡아도 되지만, $X$가 영공간이면 단위벡터가 없습니다. 길이가 $1$ 이하인 벡터로 정하면 이 경우를 따로 다루지 않아도 됩니다.

## 증명

:::hint
(1)에서 가장 할 일이 많은 곳은 (d)에서 (e)로 가는 단계이다. $\varepsilon = 1$에 대한 $\delta$를 잡고, 길이가 $1$ 이하인 벡터를 $\delta/2$배로 줄여 본다.
:::

:::proof
**(1).** (a) ⇒ (b). $x, x' \in X$이면 $Tx - Tx' = T(x - x')$이므로 $\lVert Tx - Tx' \rVert_Y \le c\, \lVert x - x' \rVert_X$이다. 곧 $T$는 $c$-립시츠이다. (b) ⇒ (c)는 거리공간 사이의 립시츠 사상의 (3)이고 (c) ⇒ (d)는 분명하다.

(d) ⇒ (e). $T0_X = 0_Y$이므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해, $\lVert x \rVert_X < \delta$인 모든 $x$에서 $\lVert Tx \rVert_Y < 1$인 실수 $\delta > 0$이 있다. $\lVert x \rVert_X \le 1$이면 $\lVert (\delta/2) x \rVert_X \le \delta/2 < \delta$이므로 $(\delta/2) \lVert Tx \rVert_Y < 1$, 곧 $\lVert Tx \rVert_Y < 2/\delta$이다. 노름공간의 (2)의 (iv)에 의해 (e)이다.

(e) ⇒ (a). 노름공간의 (2)의 (iv)에 의해, $\lVert x \rVert_X \le 1$인 모든 $x$에서 $\lVert Tx \rVert_Y \le M$인 실수 $M$이 있다. $x = 0_X$를 넣으면 $0 \le M$이다. $x \ne 0_X$이면 $u = \lVert x \rVert_X^{-1} x$는 단위벡터이고 $x = \lVert x \rVert_X\, u$이므로 $\lVert Tx \rVert_Y = \lVert x \rVert_X \lVert Tu \rVert_Y \le M \lVert x \rVert_X$이다. $x = 0_X$이면 양쪽이 $0$이다.

**(3)의 첫 문장.** 방금의 계산에서 $M$ 대신 $c$를 쓰면 모든 $x \in X$에서 $\lVert Tx \rVert_Y \le c\, \lVert x \rVert_X$이다. 따라서 $T$는 유계 작용소이고, $\lVert x \rVert_X \le 1$이면 $\lVert Tx \rVert_Y \le c$이므로 $\lVert T \rVert_{\mathrm{op}} \le c$이다.

**(2).** (i) $0 = \lVert T0_X \rVert_Y$이므로 $0 \le \lVert T \rVert_{\mathrm{op}}$이다. 단위벡터 $u$에서 $\lVert Tu \rVert_Y \le \lVert T \rVert_{\mathrm{op}}$이므로 위의 계산에서 $M$ 대신 $\lVert T \rVert_{\mathrm{op}}$를 쓰면 된다. (ii) $\lVert x \rVert_X \le 1$이면 $\lVert Tx \rVert_Y \le c$이다. (iii) 앞부분은 (i)과 (1)의 (a) ⇒ (b)의 계산이다. $T$가 $L$-립시츠이면 $0 \le L$이고 $\lVert Tx \rVert_Y = \lVert Tx - T0_X \rVert_Y \le L \lVert x \rVert_X$이므로 (ii)를 쓴다.

**(3)의 나머지.** $X \ne \{0_X\}$이면 노름공간의 (10)에 의해 단위벡터가 있다. $\lVert T \rVert_{\mathrm{op}}$는 단위벡터에서의 값의 상계이다. 실수 $b$가 단위벡터에서의 값의 상계이면 $0 \le b$이고, 첫 문장에 의해 $\lVert T \rVert_{\mathrm{op}} \le b$이다. 따라서 $\lVert T \rVert_{\mathrm{op}}$는 그 상한이다. 마지막 문장은 상계와 상한의 (4)이다.

**(4).** $o$는 $c = 0$으로 유계 작용소이고 $\lVert o \rVert_{\mathrm{op}} = 0$이다. $\lVert T \rVert_{\mathrm{op}} = 0$이면 (2)의 (i)에 의해 모든 $x$에서 $Tx = 0_Y$이다. $T0_X = 0_Y$이므로 둘째 문장이 성립한다. $T$가 노름을 지키면 단위벡터에서의 값이 모두 $1$이므로 (3)에 의해 $\lVert T \rVert_{\mathrm{op}} = 1$이다.

**(5).** 핵은 체 위의 선형사상과 핵의 (2)에 의해 부분공간이다. $x \notin \operatorname{Ker} T$이면 $r = \lVert Tx \rVert_Y > 0$이고, (1)에 의해 $\lVert y - x \rVert_X < \delta$이면 $\lVert Ty - Tx \rVert_Y < r$인 $\delta > 0$이 있다. 이런 $y$에서는 $Ty \ne 0_Y$이므로 $B(x, \delta) \cap \operatorname{Ker} T = \emptyset$이다. [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 핵은 닫힌집합이다.

**(6).** $W$의 노름은 $X$의 노름의 제한이고 $Z$의 노름은 $Y$의 노름의 제한이다. $x \in W$에서 $\lVert Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert x \rVert_X$이므로 앞 문장은 (2)의 (ii)이고, 뒤 문장에서는 상한을 잡는 집합이 같다.

**(7).** $\lVert Tx_n - Tx \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert x_n - x \rVert_X$이므로 [[convergence-in-metric-spaces|거리공간의 수렴과 해석학 입문의 수렴]]의 (2)에 의해 첫 문장이 성립한다. $T$가 선형이므로 $Tx_n$의 급수의 부분합은 $x_n$의 급수의 부분합의 $T$에 의한 상이고, 첫 문장을 부분합 수열에 쓰면 둘째 문장이다.

**(8).** 선형사상의 연산자 노름을 $\gamma$로 쓰자. 그 항목의 (2)에 의해 $0 \le \gamma$이고 모든 $x$에서 $\lVert Tx \rVert \le \gamma \lVert x \rVert$이므로 $T$는 유계 작용소이고 (2)의 (ii)에 의해 $\lVert T \rVert_{\mathrm{op}} \le \gamma$이다. (2)의 (i)에 의해 $\lVert T \rVert_{\mathrm{op}}$는 $\lVert Tx \rVert \le c \lVert x \rVert$를 만족하는 상수 $c$이므로 그 항목의 (2)에 의해 $\gamma \le \lVert T \rVert_{\mathrm{op}}$이다.

**(9).** $T = o$이면 상은 $\{0_Y\}$이고 유계이다. $T \ne o$이면 $Tx \ne 0_Y$인 $x$가 있다. 자연수 $n$마다 $T(nx)$는 상에 들고 노름이 $n \lVert Tx \rVert_Y$이므로, 상의 모든 원소의 노름이 $M$ 이하인 실수 $M$은 없다. 노름공간의 (2)의 (iv)에 의해 상은 유계가 아니다.
:::

## 예시와 반례

:::example[점에서의 값을 읽는 범함수]
$X = C([0, 1], \mathbb{K})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주고 $t_0 \in [0, 1]$을 잡읍시다. $f$를 $f(t_0)$으로 보내는 사상 $X \to \mathbb{K}$는 선형이고 $|f(t_0)| \le \lVert f \rVert_\infty$이므로 유계 작용소이며 노름은 $1$ 이하입니다. 모든 값이 $1$인 함수는 단위벡터이고 $1$로 가므로 노름은 $1$입니다. 이 경우에는 상한이 단위벡터에서 이루어집니다.
:::

:::counterexample[단위벡터에서 이루어지지 않는 작용소 노름]
$X = C([0, 1], \mathbb{R})$에 고른 노름을 주고
$$
Tf = \int_0^{1/2} f - \int_{1/2}^1 f
$$
로 둡시다. $\lVert f \rVert_\infty \le 1$이면 두 적분의 절댓값이 각각 $1/2$ 이하이므로 $|Tf| \le 1$이고, $T$는 노름이 $1$ 이하인 유계 작용소입니다.

$0 < \delta < 1/2$에 대하여 $f_\delta$를 $[0, 1/2 - \delta]$에서 $1$, $[1/2 + \delta, 1]$에서 $-1$이고 그 사이에서 일차식으로 이은 함수라 합시다. $\lVert f_\delta \rVert_\infty = 1$이고 $Tf_\delta = 1 - \delta$입니다. $\delta$는 얼마든지 작게 잡을 수 있으므로 $\lVert T \rVert_{\mathrm{op}} = 1$입니다.

그러나 $\lVert f \rVert_\infty \le 1$이고 $|Tf| = 1$인 $f$는 없습니다. 필요하면 $-f$로 바꾸어 $Tf = 1$이라 하면, $0$ 이상인 연속함수 $1 - f$의 $[0, 1/2]$ 위의 적분과 $1 + f$의 $[1/2, 1]$ 위의 적분을 더한 값이 $1 - Tf = 0$입니다. 그러면 $[0, 1/2]$에서 $f = 1$, $[1/2, 1]$에서 $f = -1$이어야 하는데 $1/2$에서의 값이 하나일 수 없습니다. [[operator-norm|유클리드 공간 사이의 사상]]에서와 달리 이 $T$의 작용소 노름은 최댓값이 아닙니다.
:::

:::counterexample[다항함수의 미분]
$P$를 $[0, 1]$에서 다항식으로 주어지는 실함수 전체의 공간이라 하고 고른 노름을 줍시다. $f$를 도함수 $f'$으로 보내는 사상 $D : P \to P$는 선형입니다. $p_n(t) = t^n$이면 $\lVert p_n \rVert_\infty = 1$인데 $Dp_n$은 $t = 1$에서 값이 $n$이므로 $\lVert Dp_n \rVert_\infty = n$입니다. 모든 $n$에서 $n \le c$인 실수 $c$는 없으므로 $D$는 유계 작용소가 아니고, (1)에 의해 $0$에서도 연속이 아닙니다. 실제로 $n^{-1} p_n$은 $0$으로 수렴하지만 그 도함수의 노름은 늘 $1$입니다.
:::

## 확인 질문

:::check[(5)의 역을 스칼라 값인 사상에서 생각해 보자. 선형사상 $\varphi : X \to \mathbb{K}$의 핵이 $X$의 닫힌집합이면 $\varphi$는 유계 작용소인가?]
그렇습니다. $\varphi = o$이면 분명합니다. 아니면 $\varphi(v) = 1$인 $v$가 있습니다. $v$는 핵의 원소가 아니고 핵이 닫힌집합이므로 $B(v, r) \cap \operatorname{Ker} \varphi = \emptyset$인 $r > 0$이 있습니다. $\lVert x \rVert_X < r$인데 $|\varphi(x)| \ge 1$이라 해 봅시다. $w = v - \varphi(x)^{-1} x$는 $\varphi(w) = 0$이므로 핵의 원소이고, $\lVert w - v \rVert_X = |\varphi(x)|^{-1} \lVert x \rVert_X < r$이어서 어긋납니다. 따라서 $\lVert x \rVert_X < r$이면 $|\varphi(x)| < 1$입니다. $\lVert x \rVert_X \le 1$이면 $(r/2)x$에 이것을 써서 $|\varphi(x)| < 2/r$을 얻으므로 (1)의 (e)가 성립합니다.
:::

:::check[(2)의 (ii)에서 $c \ge 0$이라는 조건을 빼면 거짓이 되는 경우가 있는가?]
있습니다. $X = \{0_X\}$이면 $c = -1$도 모든 $x \in X$에서 $\lVert Tx \rVert_Y \le c \lVert x \rVert_X$를 만족합니다. 양쪽이 $0$이기 때문입니다. 그런데 $\lVert T \rVert_{\mathrm{op}} = 0$은 $-1$ 이하가 아닙니다. $X \ne \{0_X\}$이면 단위벡터를 넣어 $0 \le c$를 얻으므로 조건이 저절로 성립합니다.
:::
