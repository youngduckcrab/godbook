---
title: 준정부호 계획의 강 쌍대성
title_en: Strong Duality for Semidefinite Programs
aliases: [준정부호 계획의 강한 쌍대성, 엄격히 가능, 엄격히 가능한 점, SDP 의 강 쌍대성, strong duality for SDP, conic duality theorem, strictly feasible, Slater condition for semidefinite programs]
kind: theorem
field: optimization
msc: ["90C22", "90C46"]
level: undergrad
summary: "준정부호 계획과 그 쌍대 문제에서, 한쪽이 양의 정부호인 여유를 가진 점, 곧 엄격히 가능한 점을 갖고 값이 유계이면 다른 쪽은 최적해를 갖고 두 값 사이에 틈이 없다. 둘 다 엄격히 가능하면 둘 다 최적해를 갖고 최적값이 같다. 가능한 점과 값으로 만든 볼록집합을 한 점에서 분리해 증명한다."
requires: [set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, upper-bound-and-supremum, finite-sum-of-reals, finite-sum-of-vectors, archimedean-property, matrix, matrix-product, standard-inner-product, inner-product-space, bound-for-matrix-times-vector, linear-independence, linear-combination-and-span, subspace, dimension-of-subspace, orthogonal-complement, positive-definite-matrix, convex-set, interior-and-closure, cone-of-positive-semidefinite-matrices, semidefinite-program]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "6.3 Conic programming duality, Property 6.9, p.19; 6.6 Strong conic duality and facial reduction, Definition 6.17, Property 6.18 과 그다음 문장, p.22; 10.2 The Shor relaxation, Property 10.8 뒤의 문단, p.37; Appendix C 의 Example C.4 의 셋째 문제, p.53; Table F1 의 11번, p.63"
    checked: original
    note: "출처 Definition 6.17 과 Property 6.18 은 내부가 있고 직선을 품지 않는 닫힌 볼록 뿔의 문제 전체에 대한 것이고, Property 6.18 바로 뒤의 문장이 준정부호 계획에서는 양의 정부호인 행렬이나 여유 행렬을 뜻한다고 적는다. (1)–(3)은 그것을 준정부호 뿔에 쓴 것이다. 출처는 Property 6.18 을 증명 없이 적는다. (4)는 Property 6.18 과 Property 6.9 를 이은 것이다. Table F1 의 11번은 준정부호 계획의 짝에 대하여 같은 조건을 적는다. 반례 '엄격히 가능한 점이 없으면'은 Example C.4 의 셋째 문제와 같다. 예시 '대각성분을 고정한 문제는 둘 다 엄격히 가능하다'의 문제에서 I_n 과 큰 상수 벡터가 엄격히 가능하다는 것은 Property 10.8 뒤의 문단에 있다. 이 항목의 증명은 출처의 것이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $C, A_1, \dots, A_m \in \mathrm{Sym}_n(\mathbb{R})$, $b \in \mathbb{R}^m$이다. 문제 (P), 쌍대 문제 (D), 여유 행렬 $Z(y) = C - \sum_{i=1}^{m} y_iA_i$, 값의 집합 $E_P$, $E_D$, 최적해와 최적값은 [[semidefinite-program|준정부호 계획과 쌍대 문제]]의 것이고, 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다.

**엄격히 가능.** (P)가 **엄격히 가능하다**(strictly feasible)는 것은 정확히 양의 정부호인 (P)의 가능한 점 $X_0$이 있을 때이다. (D)가 **엄격히 가능하다**는 것은 정확히 $Z(y_0)$이 양의 정부호인 $y_0 \in \mathbb{R}^m$이 있을 때이다. 이런 $X_0$과 $y_0$을 각각 (P)와 (D)의 **엄격히 가능한 점**이라 한다. $A_1, \dots, A_m$이 일차독립이라고 가정하지 않는다.

다음이 성립한다.

1. ((P)가 엄격히 가능할 때) (P)가 엄격히 가능하고 $E_P$가 아래로 유계이면, (D)는 최적해를 갖고
   $$
   \max E_D = \inf E_P
   $$
   이다. (D)가 가능하면 $E_P$는 아래로 유계이므로, (P)가 엄격히 가능하고 (D)가 가능할 때도 결론이 성립한다.
2. ((D)가 엄격히 가능할 때) (D)가 엄격히 가능하고 $E_D$가 위로 유계이면, (P)는 최적해를 갖고
   $$
   \min E_P = \sup E_D
   $$
   이다. (P)가 가능하면 $E_D$는 위로 유계이므로, (D)가 엄격히 가능하고 (P)가 가능할 때도 결론이 성립한다.
3. (둘 다 엄격히 가능할 때) (P)와 (D)가 모두 엄격히 가능하면, 둘 다 최적해를 갖고 $\min E_P = \max E_D$이다.
4. (최적해의 판정)
   - (i) (P)가 엄격히 가능하다고 하자. (P)의 가능한 점 $X$가 최적해인 것은 정확히 $Z(y)X = O$인 (D)의 가능한 점 $y$가 있을 때이다.
   - (ii) (D)가 엄격히 가능하다고 하자. (D)의 가능한 점 $y$가 최적해인 것은 정확히 $Z(y)X = O$인 (P)의 가능한 점 $X$가 있을 때이다.
:::

:::english
$n$ and $m$ are natural numbers, $C, A_1, \dots, A_m \in \mathrm{Sym}_n(\mathbb{R})$ and $b \in \mathbb{R}^m$. The problem (P), the dual problem (D), the slack matrix $Z(y) = C - \sum_{i=1}^{m} y_iA_i$, the sets of values $E_P$, $E_D$, and optimal solutions and values are as in the entry on semidefinite programs, and positive definite is as in the entry on positive definite matrices.

**Strict feasibility.** (P) is **strictly feasible** if it has a feasible point $X_0$ that is positive definite. (D) is **strictly feasible** if there is $y_0 \in \mathbb{R}^m$ with $Z(y_0)$ positive definite. Such $X_0$ and $y_0$ are called **strictly feasible points** of (P) and (D) respectively. We do not assume that $A_1, \dots, A_m$ are linearly independent.

The following hold.

1. (When (P) is strictly feasible) If (P) is strictly feasible and $E_P$ is bounded below, then (D) has an optimal solution and
   $$
   \max E_D = \inf E_P.
   $$
   If (D) is feasible then $E_P$ is bounded below, so the conclusion also holds when (P) is strictly feasible and (D) is feasible.
2. (When (D) is strictly feasible) If (D) is strictly feasible and $E_D$ is bounded above, then (P) has an optimal solution and
   $$
   \min E_P = \sup E_D.
   $$
   If (P) is feasible then $E_D$ is bounded above, so the conclusion also holds when (D) is strictly feasible and (P) is feasible.
3. (When both are strictly feasible) If (P) and (D) are both strictly feasible, then both have optimal solutions and $\min E_P = \max E_D$.
4. (Criterion for optimal solutions)
   - (i) Let (P) be strictly feasible. A feasible point $X$ of (P) is an optimal solution if and only if there is a feasible point $y$ of (D) with $Z(y)X = O$.
   - (ii) Let (D) be strictly feasible. A feasible point $y$ of (D) is an optimal solution if and only if there is a feasible point $X$ of (P) with $Z(y)X = O$.
:::

## 직관

선형계획에서는 한쪽 문제에 최적해가 있으면 다른 쪽에도 있고 최적값이 같습니다. 준정부호 계획에서는 조건이 하나 더 필요합니다. 가능한 점 가운데 하나가 뿔의 가장자리가 아니라 안쪽에 있어야 합니다.

이 조건이 하는 일은 분리하는 초평면을 세우는 데 있습니다. (P)의 값의 하한이 $p$라면, "등식을 지키면서 값이 $p$보다 작다"는 일은 일어나지 않습니다. 일어나지 않는 일은 볼록집합 밖의 점으로 나타나고, 그 점을 지나는 초평면이 쌍대 문제의 가능한 점을 줍니다. 다만 초평면이 값의 축과 나란하게 서 버리면 아무 정보도 얻지 못합니다. 뿔 안쪽의 점이 하나 있으면 그런 초평면은 뿔을 가로지르게 되므로 나올 수 없습니다.

어느 쪽이 엄격히 가능한지와 어느 쪽이 최적해를 얻는지가 엇갈린다는 점을 눈여겨보세요. (P)가 엄격히 가능하면 최적해가 생기는 쪽은 (D)입니다.

## 증명

:::idea
(1)에서는 "뿔의 점 빼기 등식을 만족하는 점"과 "그 값보다 큰 수"의 짝으로 볼록집합을 만든다. $(O, \inf E_P)$는 이 집합에 들지 않으므로 분리할 수 있고, 분리하는 짝에서 $y$를 읽는다. (2)에서는 $Z(y)$에서 준정부호 행렬을 뺀 것과 $\langle b, y \rangle$보다 작은 수의 짝으로 같은 일을 하고, 분리하는 행렬이 바로 (P)의 최적해가 된다.
:::

:::hint
뿔 항목의 (3)의 (v)에서 $m = 1$로 둔 것을 씁니다. 집합은 $\mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}$의 부분집합입니다.
:::

:::hint
분리하는 짝을 $(G, \alpha)$라 하고 $\alpha$의 부호를 먼저 정합니다. $\alpha = 0$이면 엄격히 가능한 점에서 모순이 나옵니다.
:::

:::hint
(1)의 끝에서는, 모든 $A_i$와 직교하는 행렬과 직교하는 행렬은 $A_1, \dots, A_m$의 일차결합이라는 것을 씁니다.
:::

:::proof
아래에서 "뿔 항목"은 [[cone-of-positive-semidefinite-matrices|양의 준정부호 행렬의 뿔]]을, "정의 항목"은 준정부호 계획과 쌍대 문제를 가리킨다. 뿔 항목의 (3)의 (v)를 $m = 1$로 쓰면서 $\mathbb{R}^1$의 원소를 실수로 적는다. 곧 $\mathcal{G} \subseteq \mathrm{Sym}_n(\mathbb{R}) \times \mathbb{R}$가 볼록이고 $(O, r) \notin \mathcal{G}$이면, 둘 다 영은 아닌 $G \in \mathrm{Sym}_n(\mathbb{R})$와 실수 $\alpha$가 있어 모든 $(M, s) \in \mathcal{G}$에서
$$
\langle G, M \rangle + \alpha s \le \alpha r
$$
이다. 다음 두 가지도 쓴다.

(가) $N \in \mathrm{Sym}_n(\mathbb{R})$이고, $\langle N, X \rangle$가 $X \succeq O$에서 갖는 값의 집합이 아래로 유계이면 $N \succeq O$이다. 그렇지 않다면 뿔 항목의 (5)의 (iii)에 의해 $\langle N, X \rangle < 0$인 $X \succeq O$가 있고, $t \ge 0$에서 $tX \succeq O$이고 $\langle N, tX \rangle = t\langle N, X \rangle$이므로 아래로 유계가 아니다.

(나) $\gamma \in \mathbb{R}^k$와 실수 $\delta$, $\beta$가 있어 모든 $y \in \mathbb{R}^k$에서 $\langle \gamma, y \rangle + \delta \le \beta$이면 $\gamma = 0$이다. $y = t\gamma$로 두면 모든 $t > 0$에서 $t\lVert \gamma \rVert^2 \le \beta - \delta$이기 때문이다.

**(1)의 증명.** $X_0$이 엄격히 가능한 점이고 $p = \inf E_P$라 하자. $\mathcal{L} = \{Y \in \mathrm{Sym}_n(\mathbb{R}) : \text{모든 } i \text{에서 } \langle A_i, Y \rangle = b_i\}$로 두고
$$
\begin{aligned}
\mathcal{G} = \{&(X - Y, s) : X \succeq O,\ Y \in \mathcal{L}, \\
&s > \langle C, X \rangle\}
\end{aligned}
$$
라 하자. $\mathrm{Sym}_n^+(\mathbb{R})$와 $\mathcal{L}$이 볼록이고 $\langle C, X \rangle$가 $X$에 대하여 선형이므로 $\mathcal{G}$는 볼록이다. $(O, p) \in \mathcal{G}$라면 $X = Y$는 (P)의 가능한 점이고 $\langle C, X \rangle < p$이므로 $p$가 하한이라는 것에 어긋난다. 따라서 $(O, p) \notin \mathcal{G}$이고, 둘 다 영은 아닌 $G$와 $\alpha$가 있어 모든 $X \succeq O$, $Y \in \mathcal{L}$, $s > \langle C, X \rangle$에서
$$
\langle G, X - Y \rangle + \alpha s \le \alpha p
$$
이다. 이 부등식을 (다)라 하자.

*$\alpha < 0$이다.* $X$와 $Y$를 고정하고 $s$를 얼마든지 크게 할 수 있으므로 $\alpha \le 0$이다. $\alpha = 0$이라 하자. 그러면 $G \ne O$이고, (다)에서 $Y = X_0$으로 두면 모든 $X \succeq O$에서 $\langle G, X - X_0 \rangle \le 0$이다. $X_0$은 양의 정부호이므로 뿔 항목의 (4)에 의해 $\mathrm{Sym}_n^+(\mathbb{R})$의 내부의 점이고, 충분히 작은 양수 $t$에서 $X = X_0 + tG \succeq O$이다. 그러면 $t\lVert G \rVert_F^2 \le 0$이 되어 $G \ne O$에 어긋난다.

*$y$를 얻는다.* (다)를 $-\alpha > 0$으로 나누고 $G$를 $(-\alpha)^{-1}G$로 바꾸어 쓰면 $\alpha = -1$로 둘 수 있다. $s$는 $\langle C, X \rangle$보다 큰 아무 수나 되므로, 모든 $X \succeq O$와 $Y \in \mathcal{L}$에서 $\langle G, X - Y \rangle - \langle C, X \rangle \le -p$, 곧
$$
\langle C - G, X \rangle + \langle G, Y \rangle \ge p
$$
이다. 이 부등식을 (라)라 하자. $Y = X_0$으로 고정하면 (가)에 의해 $C - G \succeq O$이다. $X = O$로 두면 모든 $Y \in \mathcal{L}$에서 $\langle G, Y \rangle \ge p$이다. $N \in \mathrm{Sym}_n(\mathbb{R})$가 모든 $i$에서 $\langle A_i, N \rangle = 0$이면 모든 실수 $t$에서 $X_0 + tN \in \mathcal{L}$이므로 $\langle G, X_0 \rangle + t\langle G, N \rangle \ge p$이고, 따라서 $\langle G, N \rangle = 0$이다. 곧 $E = \operatorname{span}(A_1, \dots, A_m)$이라 하면 $G \in (E^\perp)^\perp$이고, [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $G \in E$이다. $G = \sum_{i=1}^{m} y_iA_i$인 $y \in \mathbb{R}^m$을 하나 잡으면 $Z(y) = C - G \succeq O$이므로 $y$는 (D)의 가능한 점이고
$$
\begin{aligned}
\langle b, y \rangle &= \sum_{i=1}^{m} y_i\langle A_i, X_0 \rangle \\
&= \langle G, X_0 \rangle \ge p
\end{aligned}
$$
이다. 정의 항목의 (3)에 의해 $E_D$의 모든 원소는 $p$ 이하이므로 $\langle b, y \rangle = p$이고, $y$는 (D)의 최적해이며 $\max E_D = p$이다. 둘째 문장은 정의 항목의 (3)이다.

**(2)의 증명.** $y_0$이 엄격히 가능한 점이고 $d = \sup E_D$라 하자.
$$
\begin{aligned}
\mathcal{G} = \{&(Z(y) - W, s) : y \in \mathbb{R}^m, \\
&W \succeq O,\ s < \langle b, y \rangle\}
\end{aligned}
$$
라 하자. $Z((1 - t)y + ty') = (1 - t)Z(y) + tZ(y')$이므로 $\mathcal{G}$는 볼록이다. $(O, d) \in \mathcal{G}$라면 $Z(y) = W \succeq O$이고 $d < \langle b, y \rangle$인 $y$가 있어 $d$가 상한이라는 것에 어긋난다. 따라서 둘 다 영은 아닌 $X \in \mathrm{Sym}_n(\mathbb{R})$와 실수 $\alpha$가 있어 모든 $y \in \mathbb{R}^m$, $W \succeq O$, $s < \langle b, y \rangle$에서
$$
\langle X, Z(y) - W \rangle + \alpha s \le \alpha d
$$
이다. 이 부등식을 (마)라 하자.

*$X \succeq O$이고 $\alpha > 0$이다.* $y$와 $s$를 고정하면 $\langle X, W \rangle$는 $W \succeq O$에서 아래로 유계이므로 (가)에 의해 $X \succeq O$이다. $y$와 $W$를 고정하고 $s$를 얼마든지 작게 할 수 있으므로 $\alpha \ge 0$이다. $\alpha = 0$이라 하자. 그러면 $X \ne O$이고, (마)에서 $y = y_0$, $W = O$로 두면 $\langle X, Z(y_0) \rangle \le 0$이다. $Z(y_0)$은 양의 정부호이고 $X \succeq O$, $X \ne O$이므로 뿔 항목의 (5)의 (ii)에 어긋난다.

*$X$가 최적해이다.* (마)를 $\alpha$로 나누고 $X$를 $\alpha^{-1}X$로 바꾸어 쓰면 $\alpha = 1$로 둘 수 있다. $W = O$로 두면 $s$는 $\langle b, y \rangle$보다 작은 아무 수나 되므로, 모든 $y \in \mathbb{R}^m$에서
$$
\langle X, Z(y) \rangle + \langle b, y \rangle \le d,
$$
곧
$$
\begin{aligned}
&\langle C, X \rangle \\
&\quad + \sum_{i=1}^{m} y_i(b_i - \langle A_i, X \rangle) \le d
\end{aligned}
$$
이다. (나)에 의해 모든 $i$에서 $\langle A_i, X \rangle = b_i$이므로 $X$는 (P)의 가능한 점이고, $\langle C, X \rangle \le d$이다. 정의 항목의 (3)에 의해 $E_P$의 모든 원소는 $d$ 이상이므로 $\langle C, X \rangle = d$이고, $X$는 (P)의 최적해이며 $\min E_P = d$이다. 둘째 문장은 정의 항목의 (3)이다.

**(3)의 증명.** 엄격히 가능한 점은 가능한 점이므로 두 문제가 모두 가능하고, (1)과 (2)의 가정이 모두 성립한다. (1)에 의해 (D)에 최적해가 있고 (2)에 의해 (P)에 최적해가 있으며 $\min E_P = \inf E_P = \max E_D$이다.

**(4)의 증명.** (i) $Z(y)X = O$인 가능한 점 $y$가 있으면 정의 항목의 (2)에 의해 $X$는 최적해이다. 거꾸로 $X$가 최적해이면 $E_P$는 아래로 유계이고, (1)에 의해 $\langle b, y \rangle = \inf E_P = \langle C, X \rangle$인 (D)의 가능한 점 $y$가 있다. 정의 항목의 (2)에 의해 $Z(y)X = O$이다. (ii)는 (1)을 (2)로 바꾸어 같은 방법으로 보인다.
:::

## 예시와 반례

:::example[대각성분을 고정한 문제는 둘 다 엄격히 가능하다]
$A_i$를 $(i, i)$ 성분만 $1$인 행렬이라 하고 $m = n$, $b = (1, \dots, 1)$이라 합시다. (P)는 대각성분이 모두 $1$인 양의 준정부호 행렬에서 $\langle C, X \rangle$를 최소화하는 문제입니다. $I_n$은 양의 정부호인 가능한 점입니다. $t > 0$이고 $y = (-t, \dots, -t)$이면 $Z(y) = C + tI_n$이고, $t$가 $\lVert C \rVert_F$보다 크면 모든 $x \ne 0$에서 $q_{Z(y)}(x) \ge (t - \lVert C \rVert_F)\lVert x \rVert^2 > 0$입니다. 그래서 $C$가 무엇이든 (3)에 의해 두 문제는 최적해를 갖고 최적값이 같습니다.
:::

:::example[최적해의 판정으로 문제 풀기]
$x_{1,1} = 1$, $x_{2,2} = 4$인 $2 \times 2$ 행렬 $X \succeq O$에서 $2x_{1,2}$를 최소화하는 문제를 (4)의 (i)로 풀어 봅시다. 가능한 점 $\begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$가 양의 정부호이므로 (P)는 엄격히 가능합니다. 최적해 $X$에는 $Z(y)X = O$인 $y$가 있어야 합니다. $Z(y) = \begin{pmatrix} -y_1 & 1 \\ 1 & -y_2 \end{pmatrix}$는 영행렬이 아니므로 $X$는 가역일 수 없고, $\det X = 4 - x_{1,2}^2 = 0$입니다. $x_{1,2} = 2$이면 $Z(y)X$의 첫째 행은 $(-y_1 + 2, -2y_1 + 4)$이므로 $y_1 = 2$이고, $Z(y)$의 대각성분 $-2$가 음수가 되어 $y$는 가능한 점이 아닙니다. 남는 것은 $x_{1,2} = -2$이고, $y = (-2, -\tfrac{1}{2})$가 $Z(y)X = O$인 가능한 점입니다.
:::

:::counterexample[엄격히 가능한 점이 없으면]
$n = 2$에서 $x_{1,1} = 0$이고 $x_{2,2} = 1$인 $X \succeq O$에서 $2x_{1,2}$를 최소화합시다. 대각성분이 $0$이면 그 행이 $0$이므로 가능한 점은 $\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ 하나이고 최적값은 $0$입니다. 이 점은 양의 정부호가 아닙니다. 쌍대 문제는 $\begin{pmatrix} -y_1 & 1 \\ 1 & -y_2 \end{pmatrix} \succeq O$에서 $y_2$를 최대화하는 문제입니다. $y_2 = 0$이면 대각성분이 $0$인 행에 $1$이 있어 양의 준정부호가 아니므로 가능한 점에서는 $y_2 < 0$입니다. $t > 0$이면 $y = (-t, -\tfrac{1}{t})$는 가능한 점이고 값은 $-\tfrac{1}{t}$입니다. (D)의 값의 상한은 $0$이지만 최적해가 없습니다. (1)의 결론 가운데 최적해가 있다는 부분이 깨졌습니다.
:::

## 확인 질문

:::check[(P)가 엄격히 가능하면 (P)에도 최적해가 있는가?]
그렇다고 말할 수 없습니다. $x_{1,2} = 1$인 $2 \times 2$ 행렬 $X \succeq O$에서 $x_{1,1}$을 최소화하는 문제는 $\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이라는 양의 정부호인 가능한 점을 갖지만, 값의 집합은 양수 전체라서 최적해가 없습니다. (1)이 보장하는 것은 쌍대 문제의 최적해입니다. 여기서 쌍대 문제의 최적값은 $0$입니다.
:::

:::check[증명의 (1)에서 $X_0$이 양의 정부호라는 것은 어디에 쓰였는가?]
$\alpha = 0$인 경우를 없앨 때 썼습니다. $X_0$이 뿔의 내부에 있어야 $X_0 + tG$도 뿔에 들고, 그래서 $G = O$라는 모순을 얻습니다. 그 뒤에는 $X_0$이 등식을 만족한다는 것만 씁니다.
:::
