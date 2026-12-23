---
title: 절댓값의 합이 정하는 볼록체
title_en: The Convex Body of a Sum of Absolute Values
aliases: [노름을 누르는 볼록체, 민코프스키 한계의 볼록체, 실좌표와 평면 좌표의 볼록체, convex body for the norm bound, mousetrap]
kind: definition
field: real-analysis
msc: ["52A20", "28A75", "11H06"]
level: undergrad
summary: "실수 좌표 r 개와 평면 좌표 s 개를 갖는 공간에서, 실수 좌표의 절댓값과 평면 좌표의 길이의 두 배를 모두 더한 값이 t 이하인 점의 집합을 정한다. 이 집합은 콤팩트이고 볼록이며 원점에 대해 대칭이고 조르당 가측이다. 그 안에서는 좌표의 곱이 (t/n)ⁿ 이하이다. 좌표마다 양수를 곱해 늘인 집합도 같은 성질을 갖는다."
proof: full
requires: [set, subset, function, image-and-preimage, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, finite-sum-of-vectors, finite-product-of-reals, real-function-space, vector-space, norm-in-inner-product-space, weighted-am-gm-inequality, linear-map, matrix-vector-product, matrix-of-a-linear-map, determinant, determinant-of-triangular-matrix, diagonalizable, continuity-of-sum-and-product, power-function-is-continuous, composition-of-continuous-maps, continuity-agrees-with-analysis, continuity-of-maps-into-rn, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, compact-metric-closed-and-bounded, continuous-image-of-compact, heine-borel-in-rn, convex-set, rn-identifications-and-concatenation, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, region-between-two-graphs, volume-under-linear-map, minkowski-convex-body-theorem]
sources:
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The trap box 절, alg-NT/classgrp.tex:457–467 의 정의, 502–519 의 설명과 Lemma [Effect of the mousetrap], 520–526 의 Lemma [Size of the mousetrap]"
    checked: original
    note: "출처는 실수 r₁ 개와 복소수 r₂ 개로 된 점에 대해 같은 집합을 정하고, 수체의 매장으로 옮긴 원소가 이 집합에 들면 노름이 작다는 것을 산술–기하 평균 부등식으로 얻는다. 그 부등식이 (3)에 해당한다. 둘째 Lemma 는 이 집합이 'a convex, compact, centrally symmetric set' 이고 그 부피가 얼마인지를 말하며, 증명 대신 'This is again some geometry I won't do' 라고 적는다. 이 항목은 수체 없이 정수의 쌍 (r, s) 만으로 집합을 정한다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "16장 Computing the Ideal-Class Group in Quadratic Fields, Fact 3 뒤의 집합 C (p.97)"
    checked: original
    note: "출처의 C 는 이 항목의 집합에서 t = n 인 경우이다. 출처는 C 가 콤팩트이고 볼록이며 대칭임을 어렵지 않다고만 하고, 산술–기하 평균 부등식을 평면 좌표의 길이를 두 번씩 넣은 열에 쓴다. 이 항목의 (3)의 증명도 같은 열을 쓴다. 출처의 기호 ρ 는 좌표의 곱이고, 이 항목의 ρ 는 절댓값의 합이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/CanonicalEmbedding/ConvexBody.lean, convexBodySumFun (261–263줄) 과 그 성질 (265–313줄), convexBodySum (315–317줄), convexBodySum_neg_mem, convexBodySum_convex, convexBodySum_isBounded, convexBodySum_compact (339–363줄), exists_ne_zero_mem_ideal_of_norm_le 의 증명 끝의 산술–기하 평균 부등식 (605–612줄)"
    checked: original
    note: "형식 증명은 합을 convexBodySumFun 이라는 함수로 두고 삼각부등식과 동차성을 보인 뒤 볼록과 콤팩트를 얻는다. 이 항목의 (1)도 같은 순서이다. (3)의 부등식은 따로 진술하지 않고, 노름이 작은 원소를 찾는 정리의 증명 안에서 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "20장 Exercises, 31 의 (a) (pp.205–206)"
    checked: original
    note: "연습문제의 S 는 이 항목의 집합에서 t = 1 인 경우이고, 실수부를 모두 적은 뒤 허수부를 모두 적는 좌표를 쓴다. (a)는 S 가 볼록이라는 것과 좌표의 곱의 최댓값이 n⁻ⁿ 이라는 것을 보이라는 문제로, (1)의 볼록과 (3)에 t = 1 을 넣은 것에 해당한다. 힌트는 볼록에 삼각부등식을, 곱에 산술–기하 평균 부등식을 쓰라고 하며, 이 항목도 그렇게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$r$와 $s$는 $0$ 이상이고 $r + s \ge 1$인 정수이며 $n = r + 2s$이다. $\mathbb{R}^n$의 거리와 노름은 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 것이고, 볼록집합은 [[convex-set|볼록집합]], 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 원점에 대해 대칭이라는 말은 [[minkowski-convex-body-theorem|민코프스키 볼록체 정리]]의 것이다. 실수의 열의 합과 곱은 [[finite-sum-of-vectors|벡터의 유한 합]]과 [[finite-product-of-reals|실수의 유한 곱]]의 것이고 빈 합은 $0$, 빈 곱은 $1$이다. $\operatorname{diag}$는 [[diagonalizable|대각화 가능]]의 것이다.

**평면 좌표.** $x \in \mathbb{R}^n$과 $j \in \{1, \dots, s\}$에 대하여
$$
z_j(x) = (x_{r+2j-1},\ x_{r+2j}) \in \mathbb{R}^2
$$
로 두고 $x$의 $j$번째 **평면 좌표**라 한다. $\lVert z_j(x) \rVert$는 $\sqrt{x_{r+2j-1}^2 + x_{r+2j}^2}$이다. $x_1, \dots, x_r$를 $x$의 **실수 좌표**라 한다.

**볼록체 $\mathsf{X}_{r,s}(t)$.** $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\rho_{r,s}(x) = {}&|x_1| + \cdots + |x_r| \\
&+ 2\lVert z_1(x) \rVert + \cdots \\
&+ 2\lVert z_s(x) \rVert
\end{aligned}
$$
로 두고, $0$ 이상인 실수 $t$에 대하여
$$
\begin{aligned}
&\mathsf{X}_{r,s}(t) \\
&\quad = \{x \in \mathbb{R}^n : \rho_{r,s}(x) \le t\}
\end{aligned}
$$
로 둔다.

**늘인 볼록체.** $\lambda = (\lambda_1, \dots, \lambda_{r+s})$가 양수의 열이라 하자. $x$의 실수 좌표 $x_i$에 $\lambda_i$를, 평면 좌표 $z_j(x)$의 두 성분에 $\lambda_{r+j}$를 곱한 점을 $T_\lambda x$로 쓴다. $T_\lambda : \mathbb{R}^n \to \mathbb{R}^n$은 선형사상이고 그 행렬은
$$
\begin{aligned}
\operatorname{diag}(&\lambda_1, \dots, \lambda_r, \\
&\lambda_{r+1}, \lambda_{r+1}, \dots, \\
&\lambda_{r+s}, \lambda_{r+s})
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&P_\lambda = \lambda_1 \cdots \lambda_r \\
&\quad \cdot \lambda_{r+1}^2 \cdots \lambda_{r+s}^2, \\
&\mathsf{X}_{r,s}^{\lambda}(t) = T_\lambda\bigl(\mathsf{X}_{r,s}(t)\bigr)
\end{aligned}
$$
로 둔다.

다음이 성립한다. 아래에서 $x, y \in \mathbb{R}^n$이고 $c$는 실수이며 $t$는 $0$ 이상인 실수이다.

1. (볼록체)
   - (i) $\rho_{r,s}(x + y) \le \rho_{r,s}(x) + \rho_{r,s}(y)$이고 $\rho_{r,s}(cx) = |c|\,\rho_{r,s}(x)$이며 $\lVert x \rVert \le \rho_{r,s}(x) \le n\lVert x \rVert$이다.
   - (ii) $\mathsf{X}_{r,s}(t)$는 $0$을 원소로 갖고, 콤팩트이고 볼록이며 원점에 대해 대칭이다.
2. (크기 바꾸기) $\mathsf{X}_{r,s}(0) = \{0\}$이고, $t > 0$이면 $\mathsf{X}_{r,s}(t) = \{tx : x \in \mathsf{X}_{r,s}(1)\}$이다.
3. (좌표의 곱) $x \in \mathsf{X}_{r,s}(t)$이면 모든 $i \in \{1, \dots, r\}$에서 $|x_i| \le t$, 모든 $j \in \{1, \dots, s\}$에서 $\lVert z_j(x) \rVert \le \frac{t}{2}$이고
   $$
   \begin{aligned}
   &|x_1| \cdots |x_r| \\
   &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2 \\
   &\quad \le \Bigl(\frac{t}{n}\Bigr)^{n}
   \end{aligned}
   $$
   이다.
4. (조르당 가측) $\mathsf{X}_{r,s}(t)$는 조르당 가측이다.
5. (늘인 볼록체) $\lambda$가 길이 $r + s$인 양수의 열이라 하자.
   - (i) $\mathsf{X}_{r,s}^{\lambda}(t)$는 $0$을 원소로 갖고, 콤팩트이고 볼록이며 원점에 대해 대칭이다.
   - (ii) $\mathsf{X}_{r,s}^{\lambda}(t)$는 조르당 가측이고
     $$
     \begin{aligned}
     &\operatorname{vol}\bigl(\mathsf{X}_{r,s}^{\lambda}(t)\bigr) \\
     &\quad = P_\lambda \operatorname{vol}\bigl(\mathsf{X}_{r,s}(t)\bigr)
     \end{aligned}
     $$
     이다. 특히 $P_\lambda = 1$이면 두 부피는 같다.
   - (iii) $x \in \mathsf{X}_{r,s}^{\lambda}(t)$이면 모든 $i \in \{1, \dots, r\}$에서 $|x_i| \le \lambda_i t$, 모든 $j \in \{1, \dots, s\}$에서 $\lVert z_j(x) \rVert \le \frac{1}{2}\lambda_{r+j} t$이고
     $$
     \begin{aligned}
     &|x_1| \cdots |x_r| \\
     &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2 \\
     &\quad \le P_\lambda \Bigl(\frac{t}{n}\Bigr)^{n}
     \end{aligned}
     $$
     이다.
:::

:::english
$r$ and $s$ are integers with $r, s \ge 0$ and $r + s \ge 1$, and $n = r + 2s$. The metric and norm of $\mathbb{R}^n$, convex sets, Jordan measurability, $\operatorname{vol}$, symmetry about the origin, finite sums and products of reals (the empty sum is $0$ and the empty product is $1$) and $\operatorname{diag}$ are as in the corresponding entries.

**Planar coordinates.** For $x \in \mathbb{R}^n$ and $j \in \{1, \dots, s\}$ put
$$
z_j(x) = (x_{r+2j-1},\ x_{r+2j}) \in \mathbb{R}^2,
$$
the $j$-th **planar coordinate** of $x$. Thus $\lVert z_j(x) \rVert$ is $\sqrt{x_{r+2j-1}^2 + x_{r+2j}^2}$. The numbers $x_1, \dots, x_r$ are the **real coordinates** of $x$.

**The convex body $\mathsf{X}_{r,s}(t)$.** For $x \in \mathbb{R}^n$ put
$$
\begin{aligned}
\rho_{r,s}(x) = {}&|x_1| + \cdots + |x_r| \\
&+ 2\lVert z_1(x) \rVert + \cdots \\
&+ 2\lVert z_s(x) \rVert,
\end{aligned}
$$
and for a real number $t \ge 0$ put
$$
\begin{aligned}
&\mathsf{X}_{r,s}(t) \\
&\quad = \{x \in \mathbb{R}^n : \rho_{r,s}(x) \le t\}.
\end{aligned}
$$

**Stretched convex bodies.** Let $\lambda = (\lambda_1, \dots, \lambda_{r+s})$ be a finite sequence of positive numbers. Write $T_\lambda x$ for the point obtained from $x$ by multiplying the real coordinate $x_i$ by $\lambda_i$ and both components of the planar coordinate $z_j(x)$ by $\lambda_{r+j}$. Then $T_\lambda : \mathbb{R}^n \to \mathbb{R}^n$ is a linear map with matrix
$$
\begin{aligned}
\operatorname{diag}(&\lambda_1, \dots, \lambda_r, \\
&\lambda_{r+1}, \lambda_{r+1}, \dots, \\
&\lambda_{r+s}, \lambda_{r+s}).
\end{aligned}
$$
Put
$$
\begin{aligned}
&P_\lambda = \lambda_1 \cdots \lambda_r \\
&\quad \cdot \lambda_{r+1}^2 \cdots \lambda_{r+s}^2, \\
&\mathsf{X}_{r,s}^{\lambda}(t) = T_\lambda\bigl(\mathsf{X}_{r,s}(t)\bigr).
\end{aligned}
$$

The following hold, where $x, y \in \mathbb{R}^n$, $c$ is a real number and $t \ge 0$ is a real number.

1. (Convex body)
   - (i) $\rho_{r,s}(x + y) \le \rho_{r,s}(x) + \rho_{r,s}(y)$, $\rho_{r,s}(cx) = |c|\,\rho_{r,s}(x)$ and $\lVert x \rVert \le \rho_{r,s}(x) \le n\lVert x \rVert$.
   - (ii) $\mathsf{X}_{r,s}(t)$ contains $0$ and is compact, convex and symmetric about the origin.
2. (Scaling) $\mathsf{X}_{r,s}(0) = \{0\}$, and $\mathsf{X}_{r,s}(t) = \{tx : x \in \mathsf{X}_{r,s}(1)\}$ if $t > 0$.
3. (Product of the coordinates) If $x \in \mathsf{X}_{r,s}(t)$, then $|x_i| \le t$ for every $i \in \{1, \dots, r\}$, $\lVert z_j(x) \rVert \le \frac{t}{2}$ for every $j \in \{1, \dots, s\}$, and
   $$
   \begin{aligned}
   &|x_1| \cdots |x_r| \\
   &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2 \\
   &\quad \le \Bigl(\frac{t}{n}\Bigr)^{n}.
   \end{aligned}
   $$
4. (Jordan measurability) $\mathsf{X}_{r,s}(t)$ is Jordan measurable.
5. (Stretched convex bodies) Let $\lambda$ be a sequence of positive numbers of length $r + s$.
   - (i) $\mathsf{X}_{r,s}^{\lambda}(t)$ contains $0$ and is compact, convex and symmetric about the origin.
   - (ii) $\mathsf{X}_{r,s}^{\lambda}(t)$ is Jordan measurable and
     $$
     \begin{aligned}
     &\operatorname{vol}\bigl(\mathsf{X}_{r,s}^{\lambda}(t)\bigr) \\
     &\quad = P_\lambda \operatorname{vol}\bigl(\mathsf{X}_{r,s}(t)\bigr).
     \end{aligned}
     $$
     In particular the two volumes are equal if $P_\lambda = 1$.
   - (iii) If $x \in \mathsf{X}_{r,s}^{\lambda}(t)$, then $|x_i| \le \lambda_i t$ for every $i \in \{1, \dots, r\}$, $\lVert z_j(x) \rVert \le \frac{1}{2}\lambda_{r+j} t$ for every $j \in \{1, \dots, s\}$, and
     $$
     \begin{aligned}
     &|x_1| \cdots |x_r| \\
     &\quad \cdot \lVert z_1(x) \rVert^2 \cdots \lVert z_s(x) \rVert^2 \\
     &\quad \le P_\lambda \Bigl(\frac{t}{n}\Bigr)^{n}.
     \end{aligned}
     $$
:::

## 직관

이 도형이 쓰이는 곳은 수체입니다. 수체의 원소를 실수로 가는 매장 $r$개와 켤레끼리 묶은 복소수로 가는 매장 $s$쌍의 값으로 적으면, 원소는 실수 좌표 $r$개와 평면 좌표 $s$개를 갖는 점이 됩니다. 원소의 노름의 절댓값은 그 매장의 값들의 절댓값을 모두 곱한 것이고, 복소수 매장은 켤레가 짝으로 있으므로 $\lVert z_j(x) \rVert$가 두 번 곱해집니다.

노름이 작은 원소를 찾으려면 그 곱이 작은 점들의 집합에 민코프스키 정리를 쓰고 싶습니다. 하지만 곱이 작다는 조건은 볼록집합을 주지 않습니다. 그래서 곱 대신 합을 누릅니다. 합이 $t$ 이하인 점들은 볼록집합을 이루고, 산술–기하 평균 부등식에 의해 합이 작으면 곱도 작습니다. 평면 좌표에 $2$를 곱해 더하는 까닭은 곱에서 두 번 나오기 때문입니다.

늘인 볼록체는 한 좌표를 작게 누르는 대신 다른 좌표에 여유를 줍니다. $P_\lambda = 1$이면 부피도, 좌표의 곱에 대한 어림도 그대로입니다. 어느 좌표가 작은 점을 얻을지를 이렇게 고릅니다.

## 증명

:::idea
$\rho_{r,s}$는 노름의 성질을 가지므로 볼록과 콤팩트는 바로 나옵니다. 조르당 가측은 마지막 좌표를 나머지 좌표의 연속함수 두 개 사이에 끼워 보입니다. 늘인 볼록체는 선형사상의 상입니다.
:::

:::hint
(4)에서 $x \in \mathsf{X}_{r,s}(t)$인 조건을 마지막 좌표 $x_n$에 대해 풀어 보십시오. 나머지 좌표가 이미 너무 크면 남는 폭을 $0$으로 둡니다.
:::

:::proof
"거리 ($n$)"은 [[euclidean-metric-on-rn]], "노름 ($n$)"은 [[norm-in-inner-product-space]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "좌표 연속 ($n$)"은 [[continuity-of-maps-into-rn]], "영역 ($n$)"은 [[region-between-two-graphs]], "부피 0 ($n$)"은 [[set-of-content-zero]], "조르당 ($n$)"은 [[jordan-measurable-set]], "연산 ($n$)"은 [[jordan-measurable-set-operations]]의 번호이다. 증명에서 $\rho = \rho_{r,s}$로 쓴다.

**1의 증명.** (i) $z_j(x + y) = z_j(x) + z_j(y)$이고 $z_j(cx) = cz_j(x)$이므로, 앞의 두 말은 절댓값의 삼각부등식과 $\mathbb{R}^2$의 노름의 삼각부등식, 그리고 $|cx_i| = |c||x_i|$와 노름 (3)을 항마다 쓴 것이다. $\lVert x \rVert^2$은 $x_i^2$들과 $\lVert z_j(x) \rVert^2$들의 합이고, $0$ 이상인 수들의 제곱의 합은 그 합의 제곱 이하이므로 $\lVert x \rVert \le \rho(x)$이다. $|x_i| \le \lVert x \rVert$이고 $\lVert z_j(x) \rVert \le \lVert x \rVert$이므로 $\rho(x) \le r\lVert x \rVert + 2s\lVert x \rVert = n\lVert x \rVert$이다.

(ii) $\rho(0) = 0 \le t$이다. $\rho(-x) = \rho(x)$이므로 원점에 대해 대칭이다. $x, y \in \mathsf{X}_{r,s}(t)$이고 $0 \le c \le 1$이면 (i)에 의해
$$
\begin{aligned}
&\rho\bigl((1 - c)x + cy\bigr) \\
&\quad \le (1 - c)\rho(x) + c\rho(y) \le t
\end{aligned}
$$
이므로 볼록이다. (i)에 의해 $\mathsf{X}_{r,s}(t)$의 모든 점에서 $\lVert x \rVert \le t$이므로 유계이다. $\rho(x) > t$라 하고 $\varepsilon = (\rho(x) - t)/n$이라 하자. $\lVert x - y \rVert < \varepsilon$이면 $\rho(y) \ge \rho(x) - \rho(x - y) \ge \rho(x) - n\lVert x - y \rVert > t$이다. 곧 여집합이 열린집합이므로 $\mathsf{X}_{r,s}(t)$는 닫힌집합이다. 하이네–보렐 (3)에 의해 콤팩트이다.

**2의 증명.** $\rho(x) \le 0$이면 (1)의 (i)에 의해 $\lVert x \rVert \le 0$이므로 $x = 0$이다. $t > 0$이면 $\rho(x) \le t$인 것은 정확히 $\rho(t^{-1}x) \le 1$일 때이다.

**3의 증명.** $\rho(x)$의 모든 항은 $0$ 이상이고 합이 $t$ 이하이므로 각 항이 $t$ 이하이다. 앞의 두 부등식은 이것이다. 길이 $n$인 열
$$
\begin{aligned}
&|x_1|, \dots, |x_r|, \\
&\lVert z_1(x) \rVert, \lVert z_1(x) \rVert, \dots, \\
&\lVert z_s(x) \rVert, \lVert z_s(x) \rVert
\end{aligned}
$$
의 합은 $\rho(x)$이고 곱은 진술의 왼쪽이다. [[weighted-am-gm-inequality|산술–기하 평균 부등식]]의 (2)에 의해 곱은 $(\rho(x)/n)^n \le (t/n)^n$ 이하이다.

**4의 증명.** $t = 0$이면 (2)에 의해 점 하나이므로 부피 0 (1)의 (iii)과 조르당 (3)에 의해 조르당 가측이다. $t > 0$이라 하자.

$n = 1$이면 $r = 1$, $s = 0$이고 $\mathsf{X}_{1,0}(t) = \{ue_1 : -t \le u \le t\}$는 닫힌 상자이므로 조르당 (4)에 의해 조르당 가측이다.

$n \ge 2$라 하자. $\mathbb{R}^n$의 점을 $x = x' \frown ue_1$로 쓴다. $x' \in \mathbb{R}^{n-1}$은 처음 $n - 1$개의 좌표이고 $u$는 마지막 좌표이다([[rn-identifications-and-concatenation|이어 붙인 벡터]]의 (4)). $B$를 모든 좌표의 절댓값이 $t$ 이하인 $\mathbb{R}^{n-1}$의 점 전체의 닫힌 상자라 하자. $\rho(x)$에서 마지막 좌표가 드는 항을 뺀 합을 $\sigma(x')$으로 쓴다. 곧 $s = 0$이면 $\sigma(x') = |x_1| + \cdots + |x_{n-1}|$이고, $s \ge 1$이면 $\rho(x) = \sigma(x') + 2\lVert z_s(x) \rVert$이며 $\sigma(x')$은 처음 $n - 2$개의 좌표로만 정해진다. 실수 $a$에 대하여 $a_+$를 $a$와 $0$ 가운데 작지 않은 것, 곧 $\frac{1}{2}(a + |a|)$라 하고, 함수 $h : B \to \mathbb{R}$를
$$
\begin{gathered}
h(x') = \bigl(t - \sigma(x')\bigr)_+ \\
\text{($s = 0$일 때)}, \\
h(x') = \sqrt{\Bigl(\tfrac{1}{4}\bigl(t - \sigma(x')\bigr)_+^{\,2} - x_{n-1}^2\Bigr)_+} \\
\text{($s \ge 1$일 때)}
\end{gathered}
$$
로 정하자. 좌표 함수와 상수함수는 연속이고, 연속인 실숫값 함수의 합과 곱은 연속이다(좌표 연속 (1), (2)). $\mathbb{R}$ 위의 절댓값 함수는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해, $0$ 이상인 실수 위의 제곱근 함수는 [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (2)에 의해 연속이다. $\sigma(x')$과 $h$는 이 함수들을 더하고 곱하고 합성한 것이므로 [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)에 의해 $h$는 연속이고, 값은 $0$ 이상이다. 영역 (1)에 의해
$$
\begin{aligned}
W = \{&x' \frown ue_1 : x' \in B, \\
&-h(x') \le u \le h(x')\}
\end{aligned}
$$
는 조르당 가측이다.

$\mathsf{X}_{r,s}(t) \subseteq W$임을 보인다. $x = x' \frown ue_1 \in \mathsf{X}_{r,s}(t)$라 하자. (3)에 의해 모든 좌표의 절댓값이 $t$ 이하이므로 $x' \in B$이다. $\sigma(x') \le \rho(x) \le t$이므로 $(t - \sigma(x'))_+ = t - \sigma(x')$이다. $s = 0$이면 $\sigma(x') + |u| \le t$이므로 $|u| \le h(x')$이다. $s \ge 1$이면 $2\lVert z_s(x) \rVert \le t - \sigma(x')$이고, 양변이 $0$ 이상이므로 제곱하여 $x_{n-1}^2 + u^2 \le \frac{1}{4}(t - \sigma(x'))^2$이다. 따라서 $u^2 \le h(x')^2$이고 $|u| \le h(x')$이다.

$x = x' \frown ue_1 \in W$이고 $x \notin \mathsf{X}_{r,s}(t)$이면 $u = 0$임을 보인다. $h(x') > 0$이라 하자. $s = 0$이면 $t - \sigma(x') = h(x') \ge |u|$이므로 $\rho(x) \le t$이다. $s \ge 1$이면 $\frac{1}{4}(t - \sigma(x'))_+^{\,2} > x_{n-1}^2 \ge 0$이므로 $t - \sigma(x') > 0$이고, $u^2 \le h(x')^2 = \frac{1}{4}(t - \sigma(x'))^2 - x_{n-1}^2$에서 $\lVert z_s(x) \rVert \le \frac{1}{2}(t - \sigma(x'))$, 곧 $\rho(x) \le t$이다. 어느 쪽이든 $x \in \mathsf{X}_{r,s}(t)$이다. 그러므로 $x \notin \mathsf{X}_{r,s}(t)$이면 $h(x') = 0$이고 $u = 0$이다.

따라서 $W - \mathsf{X}_{r,s}(t)$는 $\{x' \frown 0e_1 : x' \in B\}$에 포함된다. 뒤의 집합은 마지막 변의 길이가 $0$인 퇴화 닫힌 상자이므로, 부피 0 (1)의 (i), (iv)에 의해 $W - \mathsf{X}_{r,s}(t)$는 부피가 $0$이다. $\mathsf{X}_{r,s}(t)$는 $W$에서 이 집합을 뺀 것이므로 연산 (6)에 의해 조르당 가측이다.

**5의 증명.** $\lambda_i$가 모두 양수이므로 $T_\lambda$는 가역이다. [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (5)에 의해 $\det [T_\lambda] = P_\lambda > 0$이다.

(i) $T_\lambda 0 = 0$이다. 좌표 연속 (4)의 (iii)에 의해 $T_\lambda$는 연속이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 콤팩트이다. 볼록집합의 (2)의 (iii)에 의해 볼록이고, $T_\lambda(-x) = -T_\lambda x$이므로 원점에 대해 대칭이다.

(ii) (4)와 [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)이다.

(iii) $x = T_\lambda y$, $y \in \mathsf{X}_{r,s}(t)$라 하자. $|x_i| = \lambda_i|y_i|$이고 $\lVert z_j(x) \rVert = \lambda_{r+j}\lVert z_j(y) \rVert$이므로, $y$에 (3)을 쓰고 $\lambda_i$들을 곱하면 된다.
:::

## 예시와 반례

:::example[평면에 놓인 두 가지]
$n = 2$인 쌍은 $(2, 0)$과 $(0, 1)$ 둘입니다. $\mathsf{X}_{2,0}(t)$는 $|x_1| + |x_2| \le t$인 마름모이고, $\mathsf{X}_{0,1}(t)$는 $2\sqrt{x_1^2 + x_2^2} \le t$, 곧 반지름이 $\frac{t}{2}$인 닫힌 원판입니다. 같은 $\mathbb{R}^2$ 안이지만 (3)이 어림하는 것이 다릅니다. 마름모에서는 $|x_1||x_2| \le \frac{t^2}{4}$이고 원판에서는 $x_1^2 + x_2^2 \le \frac{t^2}{4}$입니다.
:::

:::example[$\mathbb{R}^3$의 두 원뿔 $\mathsf{X}_{1,1}(1)$]
$\mathsf{X}_{1,1}(1)$은 $|x_1| + 2\sqrt{x_2^2 + x_3^2} \le 1$인 점 전체입니다. $x_1$을 고정하면 반지름이 $\frac{1}{2}(1 - |x_1|)$인 원판이 남습니다. 그래서 반지름이 $\frac{1}{2}$이고 높이가 $1$인 원뿔 두 개를 밑면끼리 붙인 모양입니다. 점 $(\frac{1}{3}, \frac{1}{3}, 0)$은 $\frac{1}{3} + \frac{2}{3} = 1$이므로 이 도형에 들고, $|x_1|\lVert z_1(x) \rVert^2 = \frac{1}{27}$로 (3)의 부등식에서 등호가 됩니다.
:::

:::counterexample[볼록이 아닌 $\{x \in \mathbb{R}^2 : |x_1||x_2| \le 1\}$]
$(4, 0)$과 $(0, 4)$는 이 집합에 들지만 그 중점 $(2, 2)$는 $2 \cdot 2 = 4$여서 들지 않습니다. 유계도 아닙니다. 좌표의 곱을 직접 누르는 집합에는 민코프스키 볼록체 정리를 그대로 쓸 수 없고, 그 안에 드는 볼록집합 $\mathsf{X}_{2,0}(2)$를 씁니다.
:::

## 확인 질문

:::check[(3)의 부등식에서 등호는 언제 성립하는가?]
산술–기하 평균 부등식에서 등호는 열의 항이 모두 같을 때 성립합니다. 여기서는 모든 $|x_i|$와 모든 $\lVert z_j(x) \rVert$가 같고 $\rho_{r,s}(x) = t$일 때, 곧 이 수들이 모두 $\frac{t}{n}$일 때입니다.
:::

:::check[늘인 볼록체 $\mathsf{X}_{2,0}^{\lambda}(1)$에서 $\lambda = (10, \frac{1}{10})$이면 무엇이 달라지는가?]
$P_\lambda = 1$이므로 넓이와 $|x_1||x_2| \le \frac{1}{4}$이라는 어림은 그대로입니다. 좌표마다의 어림은 $|x_1| \le 10$, $|x_2| \le \frac{1}{10}$으로 바뀝니다. 길고 납작한 마름모가 되어, 여기에 드는 격자의 점은 둘째 좌표가 작습니다.
:::
