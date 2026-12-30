---
title: 민코프스키의 둘째 정리
title_en: Minkowski's Second Theorem on Successive Minima
aliases: [연속 최소에 관한 민코프스키의 둘째 정리, 민코프스키의 연속 최소 정리, 연속 최소의 곱, Minkowski's second theorem, Minkowski's theorem on successive minima]
kind: theorem
field: convex-geometry
msc: ["11H06", "52C07"]
level: undergrad
summary: "대칭 볼록체와 격자의 연속 최소 n 개를 모두 곱하고 볼록체의 부피를 곱한 값은 여부피의 2ⁿ 배 이하이고 2ⁿ/n! 배 이상이다. 첫째 연속 최소만 쓰는 한계를 모든 방향의 최소로 넓힌 것이다. 큰 정육면체 안의 정수점마다 볼록체를 놓고, 한 방향씩 차례로 키우며 부피를 견주어 증명한다."
proof: full
requires: [set, subset, function, finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, bernoulli-inequality, archimedean-property, factorial, finite-product-of-reals, number-of-elements-is-unique, real-function-space, linear-combination-and-span, linear-independence, basis, standard-basis, linear-map, linear-map-determined-by-basis, matrix-of-a-linear-map, determinant, determinant-of-triangular-matrix, invertible-linear-maps, norm-in-inner-product-space, euclidean-metric-on-rn, interior-and-closure, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map, norm-body, volume-of-norm-body, bounded-convex-set-is-jordan-measurable, volume-of-the-n-ball, convex-set, lattice-in-rn, lattice-in-a-subspace, basis-adapted-to-sublattice-flag, successive-minima]
sources:
  - ref: henk-successive-minima-and-lattice-points
    loc: "1절 Theorem 1.3 과 그 뒤의 문단 (p.2), 3절 Proof of Theorem 1.3 (pp.5–7)"
    checked: original
    note: "(1)의 진술과 증명이다. 정수점의 유한집합 M 에 K_i 를 더한 집합의 부피를 견주는 순서와 두 선형사상 f₁, f₂ 를 그대로 따랐다. 출처는 λ_{i+1} > λ_i 라고 가정하고 i + 1 개의 일차독립인 점이 λ_{i+1}K 의 내부에 든다는 것으로 서로소임을 얻는다. 이 항목은 연속 최소의 (3)의 (ii)를 써서 그 가정 없이 같은 결론을 얻는다. 출처가 'it is easy to see' 라고 적은 단면의 포함관계는 이 항목의 증명의 (라)에서 단면의 점 하나를 잡아 확인한다. ℤ^d 와 좌표축에 평행한 상자에서 등호가 성립한다는 말도 있고, 이것은 예시 '두 한계의 등호'와 겹친다. (2)의 아래쪽 한계는 이 논문의 진술에 없다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Theorem 3.9, pp.36–38"
    checked: original
    note: "연속 최소의 곱이 에르미트 상수의 n 제곱과 행렬식의 곱 이하라는 것이다. 출처의 μ_i 는 길이의 제곱의 절반이므로 λ₁² ⋯ λ_n² ≤ γ_nⁿ·(여부피)² 라는 말이고, (3)과 상수가 다른 같은 종류의 부등식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이며 $K \subseteq \mathbb{R}^n$은 대칭 볼록체이다. 대칭 볼록체와 연속 최소 $\lambda_i(K, \mathfrak{L})$, $\lambda_i(\mathfrak{L})$은 [[successive-minima|연속 최소]], 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 단위공의 부피 $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $n!$은 [[factorial|계승]]의 것이다. $\lambda_i = \lambda_i(K, \mathfrak{L})$로 줄여 쓴다.

1. (위쪽 한계) $\lambda_1 \lambda_2 \cdots \lambda_n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$이다.
2. (아래쪽 한계) $\lambda_1 \lambda_2 \cdots \lambda_n \operatorname{vol}(K) \ge \dfrac{2^n}{n!} \operatorname{covol}(\mathfrak{L})$이다.
3. (공일 때)
   $$
   \begin{aligned}
   &\lambda_1(\mathfrak{L}) \lambda_2(\mathfrak{L}) \cdots \lambda_n(\mathfrak{L}) \\
   &\quad \le \frac{2^n}{\kappa_n} \operatorname{covol}(\mathfrak{L}) \\
   &\quad \le (\sqrt{n})^n \operatorname{covol}(\mathfrak{L})
   \end{aligned}
   $$
   이다.
:::

:::english
$n$ is a natural number, $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$ and $K \subseteq \mathbb{R}^n$ is a symmetric convex body. Symmetric convex bodies, the successive minima $\lambda_i(K, \mathfrak{L})$ and $\lambda_i(\mathfrak{L})$, $\operatorname{vol}$, the volume $\kappa_n$ of the unit ball and $n!$ are as in the corresponding entries. Write $\lambda_i = \lambda_i(K, \mathfrak{L})$.

1. (Upper bound) $\lambda_1 \lambda_2 \cdots \lambda_n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$.
2. (Lower bound) $\lambda_1 \lambda_2 \cdots \lambda_n \operatorname{vol}(K) \ge \dfrac{2^n}{n!} \operatorname{covol}(\mathfrak{L})$.
3. (Balls)
   $$
   \begin{aligned}
   &\lambda_1(\mathfrak{L}) \lambda_2(\mathfrak{L}) \cdots \lambda_n(\mathfrak{L}) \\
   &\quad \le \frac{2^n}{\kappa_n} \operatorname{covol}(\mathfrak{L}) \\
   &\quad \le (\sqrt{n})^n \operatorname{covol}(\mathfrak{L}).
   \end{aligned}
   $$
:::

## 직관

[[minkowski-bound-for-shortest-vector|가장 짧은 벡터의 한계]]는 $\lambda_1^n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$입니다. 격자가 한 방향으로만 촘촘하면 $\lambda_1$이 아주 작아져서 이 부등식은 거의 아무 말도 하지 않습니다. 둘째 정리는 $\lambda_1^n$을 $\lambda_1 \lambda_2 \cdots \lambda_n$으로 바꾸어도 부등식이 성립한다고 말합니다. $\lambda_1$이 작다고 해서 나머지가 마음대로 커질 수는 없습니다. 아래쪽 한계도 있으므로 연속 최소의 곱은 차원에만 달린 상수배 안에서 $\operatorname{covol}(\mathfrak{L}) / \operatorname{vol}(K)$로 정해집니다.

첫째 정리는 각 격자점에 $\frac{\lambda_1}{2}K$를 하나씩 놓으면 내부가 서로 겹치지 않는다는 것으로 읽을 수 있습니다. 겹치지 않는 도형들의 부피는 합하기만 하면 됩니다. 여기서 도형을 $\frac{\lambda_2}{2}K$로 더 키우면 겹치기 시작합니다. 그런데 $\lambda_2$에 못 미치는 격자점은 모두 첫째 방향의 직선 위에 있으므로, 겹침은 그 방향으로 이웃한 것들 사이에서만 생깁니다. 나머지 $n - 1$개의 방향으로는 여전히 겹치지 않으므로, 키운 만큼의 부피를 그 방향들에서는 온전히 법니다. 그래서 부피는 적어도 $(\lambda_2 / \lambda_1)^{n-1}$배가 됩니다. 다음에는 $n - 2$개의 방향에서, 그다음에는 $n - 3$개의 방향에서 법니다. 이 배수를 모두 곱하면 $\lambda_1^n$이 $\lambda_1 \lambda_2 \cdots \lambda_n$으로 바뀝니다.

## 증명

:::idea
격자를 $\mathbb{Z}^n$으로 옮기고, 한 변에 정수점이 $2q + 1$개인 큰 정육면체의 정수점마다 $\frac{\lambda_i}{2}K$를 놓은 합집합의 부피를 $V_i$라 합니다. $V_1$은 정확히 계산되고, $V_n$은 큰 상자에 들므로 위에서 눌립니다. $V_{i+1}$은 $V_i$의 $(\lambda_{i+1}/\lambda_i)^{n-i}$배 이상입니다. 끝으로 $q$를 키웁니다.
:::

:::hint
아래쪽 한계는 쉽습니다. $\lambda_i^{-1}v_i$는 $K$의 점이므로 이들과 이들의 음의 벡터가 만드는 볼록집합은 $K$에 듭니다.
:::

:::hint
$D \subseteq \mathbb{R}^i$가 볼록이고 $s_0 \in D$이며 $\rho \ge 1$이면 $D$는 $\rho D$를 $(1 - \rho)s_0$만큼 평행이동한 집합에 포함됩니다.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]], "연속 최소 ($n$)"은 [[successive-minima]], "유계 볼록 ($n$)"은 [[bounded-convex-set-is-jordan-measurable|유계 볼록집합의 부피]], "연산 ($n$)"은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]], "부피 변환 ($n$)"은 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 번호이다. 연속 최소 (3)의 (i)에 의해 $\lVert v_i \rVert_K = \lambda_i$인 일차독립인 $\mathfrak{L}$의 원소의 열 $v_1, \dots, v_n$을 잡는다. 유한집합 $A \subseteq \mathbb{R}^m$과 $D \subseteq \mathbb{R}^m$에 대하여 $A + D = \{a + d : a \in A,\ d \in D\}$로 쓴다. $A = \{a\}$이면 $a + D$로 쓴다. 이것은 $D$를 평행이동한 집합 유한 개의 합집합이므로, $D$가 유계인 볼록집합이면 유계 볼록 (3)에 의해 조르당 가측이다.

**2의 증명.** [[norm-body|절댓값의 합이 정하는 볼록체]]의 $\mathsf{X}_{n,0}(1)$은 $|x_1| + \cdots + |x_n| \le 1$인 $x \in \mathbb{R}^n$ 전체이다. $Te_i = \lambda_i^{-1}v_i$인 선형사상 $T : \mathbb{R}^n \to \mathbb{R}^n$을 잡자([[linear-map-determined-by-basis|기저가 정하는 선형사상]]의 2). $x \in \mathsf{X}_{n,0}(1)$이면 연속 최소 (1)의 (ii)에 의해
$$
\begin{aligned}
\lVert Tx \rVert_K &\le \sum_{i=1}^{n} |x_i| \lambda_i^{-1} \lVert v_i \rVert_K \\
&= \sum_{i=1}^{n} |x_i| \le 1
\end{aligned}
$$
이므로 $Tx \in K$이다. 곧 $T(\mathsf{X}_{n,0}(1)) \subseteq K$이다. $i$번째 열이 $v_i$인 행렬을 $V$라 하면 $|\det [T]| = |\det V|(\lambda_1 \cdots \lambda_n)^{-1}$이다. $v_1, \dots, v_n$이 정하는 격자는 $\mathfrak{L}$의 부분군이므로 격자 (2)의 (i)에 의해 그 여부피 $|\det V|$는 $\operatorname{covol}(\mathfrak{L})$의 자연수 배이고, $|\det V| \ge \operatorname{covol}(\mathfrak{L})$이다. [[volume-of-norm-body|절댓값의 합이 정하는 볼록체의 부피]]의 (1)과 부피 변환 (3)에 의해
$$
\begin{aligned}
\operatorname{vol}(K) &\ge |\det [T]| \cdot \frac{2^n}{n!} \\
&\ge \frac{\operatorname{covol}(\mathfrak{L})}{\lambda_1 \cdots \lambda_n} \cdot \frac{2^n}{n!}
\end{aligned}
$$
이다.

**1의 증명.**

**(가) $\mathbb{Z}^n$으로 옮기기.** $v_1, \dots, v_n$은 $\mathbb{R}^n$의 기저이므로 [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (1)에 의해, 모든 $i$에서 $\operatorname{span}(b_1, \dots, b_i) = \operatorname{span}(v_1, \dots, v_i)$인 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1, \dots, b_n$이 있다. 모든 $i$에서 $Tb_i = e_i$인 가역인 선형사상 $T$를 잡으면 $T(\mathfrak{L}) = \mathbb{Z}^n$이다. $K$, $\mathfrak{L}$, $v_i$를 $T(K)$, $T(\mathfrak{L})$, $Tv_i$로 바꾸면 연속 최소 (5)의 (i)에 의해 연속 최소와 $\lVert v_i \rVert_K$는 그대로이고, 부피 변환 (3)과 격자 (4)에 의해 $\operatorname{vol}(K)$와 $\operatorname{covol}(\mathfrak{L})$에는 같은 양수 $|\det [T]|$가 곱해진다. 따라서 $\mathfrak{L} = \mathbb{Z}^n$이고 모든 $i$에서
$$
\begin{aligned}
&\operatorname{span}(v_1, \dots, v_i) \\
&\quad = \operatorname{span}(e_1, \dots, e_i)
\end{aligned}
$$
라 해도 된다. 보일 것은 $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) \le 2^n$이다. 연속 최소 (3)의 (ii)는 이제 다음과 같다.

($\ast$) $0 \le i \le n - 1$이고 $x \in \mathbb{Z}^n$이며 $\lVert x \rVert_K < \lambda_{i+1}$이면, $j > i$인 모든 $j$에서 $x_j = 0$이다.

자연수 $q$를 고정하고, $1 \le i \le n$에 대하여 $K_i = \frac{\lambda_i}{2}K$로 둔다. $0 \le i \le n$에 대하여
$$
\begin{aligned}
M_i = \{z \in \mathbb{Z}^n :\ &\text{모든 } j \text{에서 } |z_j| \le q, \\
&j > i \text{이면 } z_j = 0\}
\end{aligned}
$$
로 두고, $V_i = \operatorname{vol}(M_n + K_i)$라 하자. $M_0 = \{0\}$이고 $M_i$의 원소는 $(2q + 1)^i$개이다.

**(나) 서로 겹치지 않는 부분.** $0 \le i \le n - 1$이고 $1 \le j \le i + 1$이면
$$
\begin{aligned}
&\operatorname{vol}(M_n + K_j) \\
&\quad = (2q + 1)^{n-i} \operatorname{vol}(M_i + K_j)
\end{aligned}
$$
임을 보이자. 모든 $l$에서 $|w_l| \le q$이고 $l \le i$이면 $w_l = 0$인 $w \in \mathbb{Z}^n$ 전체의 집합을 $P$라 하면, $P$의 원소는 $(2q + 1)^{n-i}$개이고 $M_n = \{w + z : w \in P,\ z \in M_i\}$이다. $G = M_i + K_j$, $G^{\circ} = M_i + \operatorname{Int} K_j$로 두면 $M_n + K_j$는 $w \in P$에 대한 $w + G$들의 합집합이므로, 연산 (4)와 부피 변환 (2)에 의해 $\operatorname{vol}(M_n + K_j) \le (2q + 1)^{n-i}\operatorname{vol}(G)$이다.

거꾸로 된 부등식을 보이자. $w, w' \in P$이고 $w + G^{\circ}$와 $w' + G^{\circ}$가 공통 원소를 가진다고 하자. 그러면 $w + z + a = w' + z' + a'$인 $z, z' \in M_i$와 $a, a' \in \operatorname{Int} K_j$가 있다. 연속 최소 (1)의 (iii)에 의해 $\lVert a \rVert_K$와 $\lVert a' \rVert_K$는 $\frac{\lambda_j}{2}$보다 작으므로, 정수점 $u = (w + z) - (w' + z') = a' - a$는 $\lVert u \rVert_K < \lambda_j \le \lambda_{i+1}$을 만족한다. ($\ast$)에 의해 $l > i$인 모든 $l$에서 $u_l = 0$이고, 그런 $l$에서 $z_l = z'_l = 0$이므로 $w_l = w'_l$이다. $l \le i$이면 $w_l = w'_l = 0$이므로 $w = w'$이다. 따라서 $w + G^{\circ}$들은 둘씩 서로소이다. $\operatorname{Int} K_j$는 연산 (2)에 의해 조르당 가측이므로 $G^{\circ}$도 그렇고, 연산 (4)에 의해
$$
\begin{aligned}
&\operatorname{vol}(M_n + K_j) \\
&\quad \ge (2q + 1)^{n-i} \operatorname{vol}(G^{\circ})
\end{aligned}
$$
이다. $G - G^{\circ}$는 $z \in M_i$에 대한 $z + (K_j - \operatorname{Int} K_j)$들의 합집합에 포함되고, $K_j - \operatorname{Int} K_j$는 연산 (3)과 (5)에 의해 부피가 $0$이다. 그러므로 $G - G^{\circ}$는 부피가 $0$이고([[set-of-content-zero|부피가 0 인 집합]]의 (1), (2), (6)) $\operatorname{vol}(G^{\circ}) = \operatorname{vol}(G)$이다.

**(다) 처음과 끝.** (나)를 $i = 0$, $j = 1$에 쓰면
$$
\begin{aligned}
V_1 &= (2q + 1)^n \operatorname{vol}(K_1) \\
&= (2q + 1)^n \frac{\lambda_1^n}{2^n} \operatorname{vol}(K)
\end{aligned}
$$
이다. $K_n$은 유계이므로 $K_n$의 모든 점의 모든 성분의 절댓값이 $g$ 이하인 실수 $g \ge 1$이 있고, $g$는 $q$에 따르지 않게 잡는다. $M_n + K_n$은 모든 성분의 절댓값이 $q + g$ 이하인 점 전체의 닫힌 상자에 포함되므로 $V_n \le (2q + 2g)^n$이다.

**(라) 한 걸음.** $1 \le i \le n - 1$일 때
$$
V_{i+1} \ge \Bigl(\frac{\lambda_{i+1}}{\lambda_i}\Bigr)^{n-i} V_i
$$
임을 보이자. $\rho = \lambda_{i+1}/\lambda_i \ge 1$이라 하면 $K_{i+1} = \rho K_i$이다. (나)를 $j = i$와 $j = i + 1$에 쓰면, 보일 것은
$$
\begin{aligned}
&\operatorname{vol}(M_i + \rho K_i) \\
&\quad \ge \rho^{n-i} \operatorname{vol}(M_i + K_i)
\end{aligned}
$$
이다. $\mathbb{R}^n$의 점을 $x \frown y$($x \in \mathbb{R}^i$, $y \in \mathbb{R}^{n-i}$)로 쓰고, 선형사상 $f_1$, $f_2$를 $f_1(x \frown y) = (\rho x) \frown y$, $f_2(x \frown y) = x \frown (\rho y)$로 정하자. $f_2 \circ f_1$은 $\rho$를 곱하는 사상이고, $M_i$의 점은 $z' \frown 0$의 꼴이므로 $f_2$가 움직이지 않는다. 따라서
$$
M_i + \rho K_i = f_2(M_i + f_1(K_i))
$$
이고, $f_2$의 행렬식은 $\rho^{n-i}$이므로 부피 변환 (3)에 의해
$$
\begin{aligned}
&\operatorname{vol}(M_i + \rho K_i) \\
&\quad = \rho^{n-i} \operatorname{vol}(M_i + f_1(K_i))
\end{aligned}
$$
이다. 남은 것은 $\operatorname{vol}(M_i + f_1(K_i)) \ge \operatorname{vol}(M_i + K_i)$이다.

두 집합을 $y$를 고정한 단면으로 견준다. $A = \{z' \in \mathbb{Z}^i : \text{모든 } j \text{에서 } |z'_j| \le q\}$라 하고, $y \in \mathbb{R}^{n-i}$마다 $D_y = \{x \in \mathbb{R}^i : x \frown y \in K_i\}$로 두자. $M_i = \{z' \frown 0 : z' \in A\}$이므로 $M_i + K_i$의 단면은 $A + D_y$이고, $M_i + f_1(K_i)$의 단면은 $A + \rho D_y$이다. $K_i$는 볼록이므로 유계 볼록 (4)의 (i)에 의해 $D_y$는 유계인 볼록집합이다.

$D_y = \emptyset$이면 두 단면이 모두 공집합이다. $D_y \ne \emptyset$이면 $s_0 \in D_y$를 하나 잡는다. $x \in D_y$이면
$$
x' = \frac{1}{\rho}x + \Bigl(1 - \frac{1}{\rho}\Bigr)s_0
$$
도 $D_y$의 점이고 $x = \rho x' + (1 - \rho)s_0$이다. 따라서 $D_y$는 $\rho D_y$를 $(1 - \rho)s_0$만큼 평행이동한 집합에 포함되고, $A + D_y$는 $A + \rho D_y$를 $(1 - \rho)s_0$만큼 평행이동한 집합에 포함된다. 부피 변환 (2)에 의해
$$
\operatorname{vol}(A + D_y) \le \operatorname{vol}(A + \rho D_y)
$$
이다. 이 부등식은 모든 $y$에서 성립한다. $M_i + K_i$와 $M_i + f_1(K_i)$는 유계이므로 둘을 모두 품는 비퇴화 닫힌 상자 $R \frown J$($R \subseteq \mathbb{R}^i$, $J \subseteq \mathbb{R}^{n-i}$)가 있다. 유계 볼록 (4)의 (ii)에 의해 두 부피는 단면의 부피를 $J$에서 적분한 것이므로, [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (4)에 의해 원하는 부등식을 얻는다.

**(마) 곱하기.** $1 \le i \le n$인 모든 $i$에서
$$
\begin{aligned}
V_i \ge {}&\frac{(2q + 1)^n}{2^n} \operatorname{vol}(K) \\
&\cdot \lambda_1 \cdots \lambda_{i-1}\,\lambda_i^{n-i+1}
\end{aligned}
$$
임을 $i$에 대한 귀납법으로 보인다. $i = 1$이면 (다)의 등식이다. $i$에서 성립하고 $i < n$이면, (라)에 의해 오른쪽에 $\lambda_{i+1}^{n-i}\lambda_i^{-(n-i)}$을 곱한 것이 $V_{i+1}$ 이하이고, $\lambda_i^{n-i+1}\lambda_i^{-(n-i)} = \lambda_i$이므로 $i + 1$에서의 부등식이 된다. $i = n$인 경우와 (다)에 의해
$$
\begin{aligned}
&\lambda_1 \cdots \lambda_n \operatorname{vol}(K) \\
&\quad \le 2^n \Bigl(\frac{2q + 2g}{2q + 1}\Bigr)^{n}
\end{aligned}
$$
이다. $K$, $g$와 왼쪽은 $q$에 따르지 않는다.

$0 < \delta < 1$이라 하자. $\frac{2q + 1}{2q + 2g} = 1 - \frac{2g - 1}{2q + 2g}$이므로 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\frac{2q + 1}{2q + 2g} \ge 1 - \frac{\delta}{n}$인 자연수 $q$가 있고, [[bernoulli-inequality|베르누이 부등식]]에 의해 그 $n$제곱은 $1 - \delta$ 이상이다. 그러므로 $(1 - \delta)\lambda_1 \cdots \lambda_n \operatorname{vol}(K) \le 2^n$이다. $\delta$는 $1$보다 작은 양수 가운데 마음대로 잡을 수 있으므로 $\lambda_1 \cdots \lambda_n \operatorname{vol}(K) \le 2^n$이다.

**3의 증명.** 첫째 부등식은 (1)을 $K = C(0, 1)$에 쓴 것이다. [[volume-of-the-n-ball|n차원 공의 부피]]의 (4)에 의해 $\frac{2^n}{\kappa_n} \le (\sqrt{n})^n$이다.
:::

## 예시와 반례

:::example[길쭉한 직사각형]
$N$이 자연수이고 $\mathfrak{L}$이 $Ne_1$과 $\frac{1}{N}e_2$가 정하는 $\mathbb{R}^2$의 격자라 합시다. 여부피는 $1$이고 $\lambda_1(\mathfrak{L}) = \frac{1}{N}$, $\lambda_2(\mathfrak{L}) = N$입니다. 첫째 정리의 왼쪽 $\lambda_1^2 \pi = \frac{\pi}{N^2}$는 $N$이 커지면 $0$으로 가지만 한계는 늘 $4$입니다. 둘째 정리의 왼쪽은 $N$에 관계없이 $\lambda_1 \lambda_2 \pi = \pi$이고, 두 한계 $2$와 $4$ 사이에 있습니다.
:::

:::example[두 한계의 등호]
$\mathbb{Z}^n$과 정육면체 $\{x : \text{모든 } k \text{에서 } |x_k| \le 1\}$에서는 연속 최소가 모두 $1$이고 부피가 $2^n$이므로 (1)의 등호가 성립합니다. $\mathbb{Z}^n$과 $\{x : |x_1| + \cdots + |x_n| \le 1\}$에서는 연속 최소가 모두 $1$이고 부피가 $\frac{2^n}{n!}$이므로 (2)의 등호가 성립합니다.
:::

:::counterexample[마지막 연속 최소만으로는]
(1)에서 곱을 $\lambda_n^n$으로 바꾸면 거짓입니다. 위의 길쭉한 격자에서 $N = 2$이면 $\lambda_2^2 \pi = 4\pi$이고 이것은 $2^2 \operatorname{covol}(\mathfrak{L}) = 4$보다 큽니다.
:::

## 확인 질문

:::check[(1)에서 첫째 정리 $\lambda_1^n \operatorname{vol}(K) \le 2^n \operatorname{covol}(\mathfrak{L})$을 다시 얻으려면?]
모든 $i$에서 $\lambda_1 \le \lambda_i$이므로 $\lambda_1^n \le \lambda_1 \lambda_2 \cdots \lambda_n$입니다. (1)과 이어 붙이면 됩니다.
:::

:::check[증명의 (라)에서 $\rho \ge 1$은 어디에 쓰이는가?]
$x' = \frac{1}{\rho}x + (1 - \frac{1}{\rho})s_0$이 $x$와 $s_0$의 볼록 결합이려면 $0 \le 1 - \frac{1}{\rho} \le 1$이어야 합니다. $\rho < 1$이면 $D_y$가 한 점이 아닐 때 $\rho D_y$는 $D_y$보다 작은 도형이라 평행이동해도 $D_y$를 덮지 못합니다.
:::

:::check[$n = 1$이면 증명은 무엇을 말하는가?]
(라)의 걸음이 하나도 없습니다. (다)에서 $V_1 = (2q + 1)\frac{\lambda_1}{2}\operatorname{vol}(K)$이고 $V_1 \le 2q + 2g$이므로 $\lambda_1 \operatorname{vol}(K) \le 2$입니다. $n = 1$에서는 $\frac{2^n}{n!} = 2^n = 2$이므로 (1)과 (2)가 모두 등식입니다.
:::
