---
title: 구면 위의 접벡터장
title_en: Tangent Vector Fields on Spheres
aliases: [접벡터장, 털난 공 정리, 머리카락 정리, hairy ball theorem, tangent vector field]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M25", "57R25"]
level: undergrad
summary: 단위구면의 점마다 그 점에 수직인 벡터를 연속으로 대응시키는 함수를 접벡터장이라 한다. 어디서도 0이 아닌 접벡터장이 있는 것은 정확히 구면의 차원 n 이 홀수일 때이다. n 이 짝수이면 구면 위의 연속인 벡터 값 함수는 어떤 점에서 그 점의 실수배를 값으로 갖는다.
requires: [unit-sphere-in-rn, degree-of-reflections-and-antipodal-map, sphere-maps-without-fixed-points, homotopy-of-maps, standard-inner-product, inner-product-space, norm-in-inner-product-space, continuity-of-maps-into-rn, euclidean-metric-on-rn, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, continuous-map, brouwer-applications]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.34 뒤 문단, Theorem 4.1.35 와 그 증명, p.69"
    checked: original
    note: "정의와 (1), (2), (3)의 근거이다. 출처는 구면의 점마다 접벡터를 대응시키는 것을 접벡터장이라 하고 x 에서의 접벡터는 x 와의 내적이 0 이어야 한다고 적으며, 0 이 아닌 접벡터장이 있는 것은 정확히 n 이 홀수일 때라고 진술한다. n = 2k − 1 이면 v(x) = (−x_2, x_1, …, −x_{2k}, x_{2k−1}) 을 쓰고, 거꾸로는 h(x) = v(x)/||v(x)|| 가 x 도 −x 도 아니어서 사상도가 (−1)^{n+1} 이면서 1 이라는 것을 쓴다. 출처의 정의는 연속을 따로 적지 않고, 증명에서 h 를 구면에서 구면으로의 사상으로 쓴다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.35 뒤 문단, p.69; 11.9절 Vector Bundles and Stiefel-Whitney Classes 의 첫 문단, p.270; 11.9.1 소절 Vector Bundles, Definition 11.9.4 뒤 문장, p.271"
    checked: original
    note: "출처는 이 정리를 머리카락을 모두 납작하게 빗을 수 없다는 말로 풀고, 11장에서 Theorem 4.1.35 가 다룬 이 문제를 대수적 위상수학이 미분기하의 문제를 푸는 예로 다시 든다. p.271 은 다양체의 벡터장을 접다발의 단면으로 정한다. 이 항목은 구면에서 ℝ^{n+1} 로 가는 함수로만 정의한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]], $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]이다. $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, $\mathbb{S}^n$에는 [[subspace-topology|부분공간 위상]]을 준다. 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다.

**접벡터장.** [[continuous-map|연속함수]] $w : \mathbb{S}^n \to \mathbb{R}^{n+1}$이 모든 $x \in \mathbb{S}^n$에서
$$
\langle w(x), x \rangle = 0
$$
이면 $w$를 $\mathbb{S}^n$ 위의 **접벡터장**(tangent vector field)이라 한다. 연속만 요구하고 미분가능은 요구하지 않는다. 모든 $x \in \mathbb{S}^n$에서 $w(x) \ne 0$이면 $w$는 **어디서도 $0$이 아니다**라고 한다. 벡터 미적분 강의의 벡터장은 $\mathbb{R}^n$의 열린집합 위의 것이다. 접벡터장은 정의역이 구면이라 그 뜻의 벡터장이 아니다.

1. (노름으로 나누기) $w$가 $\mathbb{S}^n$ 위의 어디서도 $0$이 아닌 접벡터장이면, $x$에서의 값이 $\lVert w(x) \rVert^{-1} w(x)$인 함수 $h : \mathbb{S}^n \to \mathbb{S}^n$은 연속이고 모든 $x$에서 $\langle h(x), x \rangle = 0$이다. $h(x) = x$이거나 $h(x) = -x$인 $x \in \mathbb{S}^n$은 없다.
2. (홀수 차원) $n$이 홀수이면 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (5)의 $v$는 $\mathbb{S}^n$ 위의 접벡터장이고, 모든 $x$에서 $\lVert v(x) \rVert = 1$이다.
3. (있을 조건) $\mathbb{S}^n$ 위에 어디서도 $0$이 아닌 접벡터장이 있는 것은 정확히 $n$이 홀수일 때이다.
4. (짝수 차원) $n$이 짝수이고 $V : \mathbb{S}^n \to \mathbb{R}^{n+1}$이 연속이면, $V(x) = \lambda x$인 $x \in \mathbb{S}^n$과 실수 $\lambda$가 있다. 특히 $V$가 접벡터장이면 $V(x) = 0$인 $x \in \mathbb{S}^n$이 있다.
:::

:::english
Let $n \ge 1$, and give $\mathbb{R}^{n+1}$ the standard inner product. A continuous map $w : \mathbb{S}^n \to \mathbb{R}^{n+1}$ with $\langle w(x), x \rangle = 0$ for all $x \in \mathbb{S}^n$ is called a **tangent vector field** on $\mathbb{S}^n$. Only continuity is required, not differentiability. It is nowhere zero if $w(x) \ne 0$ for all $x \in \mathbb{S}^n$.

1. (Normalizing) If $w$ is a nowhere zero tangent vector field on $\mathbb{S}^n$, then $h : \mathbb{S}^n \to \mathbb{S}^n$, $h(x) = \lVert w(x) \rVert^{-1} w(x)$, is continuous and $\langle h(x), x \rangle = 0$ for all $x$. There is no $x \in \mathbb{S}^n$ with $h(x) = x$ or $h(x) = -x$.
2. (Odd dimension) If $n$ is odd, the map $v$ rotating the coordinates in pairs, $v(x) = (-x_2, x_1, \dots, -x_{n+1}, x_n)$, is a tangent vector field on $\mathbb{S}^n$ with $\lVert v(x) \rVert = 1$ for all $x$.
3. (Existence) There is a nowhere zero tangent vector field on $\mathbb{S}^n$ exactly when $n$ is odd.
4. (Even dimension) If $n$ is even and $V : \mathbb{S}^n \to \mathbb{R}^{n+1}$ is continuous, there are $x \in \mathbb{S}^n$ and a real number $\lambda$ with $V(x) = \lambda x$. In particular, if $V$ is a tangent vector field, then $V(x) = 0$ for some $x \in \mathbb{S}^n$.
:::

## 직관

접벡터장은 구면의 점마다 그 점에서 구면에 닿는 방향의 화살표를 하나씩, 이웃한 점끼리 조금씩만 다르게 붙인 것입니다. 화살표가 $0$이 아닌 곳에서는 그 방향으로 움직일 수 있습니다. 어디서도 $0$이 아니면 구면의 모든 점을 자기 화살표 방향으로 동시에 밀어 $x$에서 $-x$까지 데려갈 수 있습니다. 화살표 쪽으로 사분의 일 바퀴를 가면 $h(x)$에 닿고, 같은 큰 원을 따라 한 번 더 가면 $-x$에 닿기 때문입니다. 곧 접벡터장 하나가 항등함수에서 대척 사상으로 가는 호모토피를 줍니다. $n$이 짝수이면 그런 호모토피가 없으므로 접벡터장은 어디선가 $0$이 됩니다.

$\mathbb{S}^2$에 털이 촘촘히 난 공을 떠올려, 털을 모두 눕혀 빗으면 어딘가에는 빗기지 않는 자리가 남는다고 말하기도 합니다.

## 증명

:::idea
(1)로 접벡터장을 구면의 자기 사상으로 바꾸면, 그 사상에는 고정점도 대척점으로 가는 점도 없다. $n$이 짝수이면 이것은 앞 항목의 (3)과 어긋난다. (4)는 $V(x)$에서 $x$ 방향의 성분을 빼 접벡터장을 만든다.
:::

:::hint
$\langle x, x \rangle = 1$이므로 $V(x) - \langle V(x), x \rangle x$는 $x$에 수직이다.
:::

:::proof
**(1)** 단위구면의 $\rho$는 $\mathbb{R}^{n+1} - \{0\}$에서 $\mathbb{S}^n$으로의 연속함수이고 $h = \rho \circ w$이므로 $h$는 연속이다([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2), [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i), [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). [[inner-product-space|내적과 내적공간]]의 (1)에 의해
$$
\begin{aligned}
&\langle h(x), x \rangle \\
&\quad = \lVert w(x) \rVert^{-1} \langle w(x), x \rangle = 0
\end{aligned}
$$
이다. $h(x) = x$이면 이 값은 $\langle x, x \rangle = 1$, $h(x) = -x$이면 $-1$이어야 하므로 둘 다 일어나지 않는다.

**(2)** $n = 2k - 1$이라 하자. 좌표의 부호와 자리를 바꾸는 사상의 사상도의 (5)에 의해 $v$는 $\mathbb{S}^n$에서 $\mathbb{S}^n$으로의 연속함수이고 모든 $x$에서 $\langle v(x), x \rangle = 0$이다. $v$를 $\mathbb{R}^{n+1}$로 가는 함수로 본 것도 연속이고(부분공간 위상과 연속의 (3)의 (i)), $v(x) \in \mathbb{S}^n$이므로 $\lVert v(x) \rVert = 1$이다.

**(3)** $n$이 홀수이면 (2)의 $v$가 어디서도 $0$이 아닌 접벡터장이다. $n$이 짝수이고 $w$가 어디서도 $0$이 아닌 접벡터장이라 하자. (1)의 $h : \mathbb{S}^n \to \mathbb{S}^n$은 연속이고 $h(x) = x$이거나 $h(x) = -x$인 $x$가 없다. 이것은 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (3)과 어긋난다.

**(4)** $w(x) = V(x) - \langle V(x), x \rangle x$로 $w : \mathbb{S}^n \to \mathbb{R}^{n+1}$을 정한다. 포함함수 $\mathbb{S}^n \to \mathbb{R}^{n+1}$이 연속이므로(부분공간 위상과 연속의 (1)의 (i)) [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (3)에 의해 $w$는 연속이다. $\langle x, x \rangle = 1$이므로
$$
\begin{aligned}
&\langle w(x), x \rangle \\
&\quad = \langle V(x), x \rangle \\
&\qquad - \langle V(x), x \rangle \langle x, x \rangle = 0
\end{aligned}
$$
이다. 곧 $w$는 접벡터장이다. $n$이 짝수이므로 (3)에 의해 $w(x) = 0$인 $x \in \mathbb{S}^n$이 있고, $\lambda = \langle V(x), x \rangle$로 두면 $V(x) = \lambda x$이다. $V$가 접벡터장이면 $\lambda = 0$이므로 $V(x) = 0$이다.
:::

## 예시와 반례

:::example[$0$이 되는 점이 하나뿐인 $\mathbb{S}^2$ 위의 접벡터장]
$x \in \mathbb{S}^2$에서
$$
\begin{aligned}
w(x) = \bigl(&1 - x_3 - x_1^2,\ -x_1 x_2, \\
&x_1(1 - x_3)\bigr)
\end{aligned}
$$
로 둡시다. 성분이 좌표의 합과 곱이므로 연속이고,
$$
\begin{aligned}
&\langle w(x), x \rangle \\
&\quad = x_1(1 - x_3) - x_1^3 - x_1 x_2^2 \\
&\qquad + x_1 x_3(1 - x_3) \\
&\quad = x_1\bigl(1 - x_1^2 - x_2^2 - x_3^2\bigr) = 0
\end{aligned}
$$
이므로 접벡터장입니다. $w(x) = 0$이라 합시다. 셋째 좌표에서 $x_1 = 0$이거나 $x_3 = 1$입니다. $x_1 = 0$이면 첫째 좌표에서 $x_3 = 1$이고, $x_3 = 1$이면 $x = e_3$입니다. 거꾸로 $w(e_3) = 0$입니다. 따라서 $w$가 $0$이 되는 점은 $e_3$ 하나뿐입니다. (4)가 있다고 말하는 점은 이렇게 하나뿐일 수도 있습니다.
:::

:::counterexample[접한다는 조건을 뺀 $\mathbb{S}^2$ 위의 함수]
$V(x) = x$로 정한 $V : \mathbb{S}^2 \to \mathbb{R}^3$은 연속이고 어디서도 $0$이 아닙니다. $\langle V(x), x \rangle = 1$이라 접벡터장은 아닙니다. (4)의 $\lambda$는 모든 점에서 $1$입니다. (3)에서 "접벡터장"을 "연속함수"로 바꾸면 짝수 차원에서 거짓이 됩니다.
:::

:::counterexample[연속을 뺀 $\mathbb{S}^2$ 위의 함수]
$x \in \mathbb{S}^2$에서 $x_1$과 $x_2$가 모두 $0$이지는 않으면 $w(x) = (-x_2, x_1, 0)$, $x = \pm e_3$이면 $w(x) = e_1$이라 합시다. 모든 $x$에서 $w(x) \ne 0$이고 $\langle w(x), x \rangle = 0$입니다. 그러나 $w$는 $e_3$에서 연속이 아닙니다. $e_3$에 가까운 다른 점에서 $w(x)$의 노름은 $\sqrt{x_1^2 + x_2^2}$으로 $0$에 가까운데 $w(e_3)$의 노름은 $1$이기 때문입니다. (3)에서 연속이라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{S}^3$ 위에서 점마다 서로 수직이고 어디서도 $0$이 아닌 접벡터장을 둘 찾을 수 있습니까?]
찾을 수 있습니다. $v(x) = (-x_2, x_1, -x_4, x_3)$과 $u(x) = (-x_3, x_4, x_1, -x_2)$를 봅시다. $\langle u(x), x \rangle = -x_1x_3 + x_2x_4 + x_1x_3 - x_2x_4 = 0$이고 $\lVert u(x) \rVert = 1$이므로 $u$도 접벡터장입니다. 또 $\langle v(x), u(x) \rangle = x_2x_3 + x_1x_4 - x_1x_4 - x_2x_3 = 0$입니다.
:::

:::check[(4)와 [[brouwer-applications|브라우어 고정점 정리의 따름정리]]의 (4)는 무엇이 다릅니까?]
그 항목의 (4)는 공 전체에서 정의되고 어디서도 $0$이 아닌 연속함수를 다루고, 경계 구면에서 $x$의 양수배를 값으로 갖는 점과 음수배를 값으로 갖는 점을 모두 줍니다. 구면의 차원은 묻지 않습니다. 이 항목의 (4)는 구면에서만 정의된 연속함수를 다루고, 짝수 차원이어야 하며, 배수 $\lambda$의 부호를 말하지 않습니다. 홀수 차원의 구면에서 $v$는 $x$의 실수배를 값으로 갖지 않으므로, 그 항목의 (4)에 의해 $v$는 공 위의 어디서도 $0$이 아닌 연속함수로 연장되지 않습니다.
:::
