---
title: 에르미트 상수
title_en: Hermite's Constant
aliases: [에르미트 불변량, 격자의 에르미트 불변량, 양의 정부호 이차형식의 최솟값, Hermite constant, Hermite invariant, minimum of a positive definite quadratic form]
kind: definition
field: convex-geometry
msc: ["11H50", "11H31", "11H55"]
level: undergrad
summary: "격자의 가장 짧은 벡터의 노름의 제곱을 여부피의 2/n 제곱으로 나눈 수는 배율에 따르지 않고 n 이하이다. n차원 격자 전체에 걸친 이 수의 상한이 에르미트 상수이다. 양의 정부호 이차형식이 0 이 아닌 정수점에서 갖는 최솟값과 행렬식의 비로도 읽는다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, matrix-vector-product, positive-definite-matrix, lattice-in-rn, successive-minima, real-power, upper-bound-and-supremum, volume-of-the-n-ball, gram-matrix-of-a-lattice, lattice-in-a-subspace, quadratic-form, minkowski-bound-for-shortest-vector, nth-root, lattice-examples, least-upper-bound-property, root-lattices-a-and-d]
sources:
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Theorem 3.9, pp.36–38"
    checked: original
    note: "계수가 n 인 모든 격자에서 μ₁ ≤ γ_n·(det)^{1/n} 인 상수 γ_n 을 에르미트 상수라 부른다. 출처의 μ₁ 은 Q(x) = ‖x‖²/2 의 최솟값이고 det 는 내적을 2 로 나눈 형식의 그람 행렬의 행렬식이므로, 둘의 비는 이 항목의 에르미트 불변량과 같다. 증명에서 차원에 대한 귀납으로 (4/3)^{(n−1)/2} 을 그런 상수로 얻는다. 이 항목은 γ_n 을 그런 상수 가운데 가장 작은 것, 곧 상한으로 정하고, 유한하다는 것은 민코프스키의 볼록체 정리에서 얻은 한계로 보인다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.4절 Extreme forms and sphere packings, Theorem 3.34, p.47"
    checked: original
    note: "첫 성분이 1 인 축소 행렬 가운데 행렬식이 가장 작은 것이 있음을 콤팩트성으로 증명한다. 상한이 어떤 격자에서 이루어진다는 뜻이다. 이 항목은 이것을 다루지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 격자와 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이고, $\lambda_1(\mathfrak{L})$과 가장 짧은 벡터는 [[successive-minima|연속 최소]]의 것이다. 그 항목의 (6)의 (i)에 의해 $\lambda_1(\mathfrak{L})$은 $\mathfrak{L}$의 가장 짧은 벡터의 노름이다. 양수 $a$의 실수 거듭제곱 $a^y$는 [[real-power|양수의 실수 거듭제곱]], 상한은 [[upper-bound-and-supremum|상계와 상한]], 단위공의 부피 $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 것이다.

**에르미트 불변량.** $\mathfrak{L}$이 $\mathbb{R}^n$의 격자일 때
$$
\gamma(\mathfrak{L}) = \frac{\lambda_1(\mathfrak{L})^2}{\operatorname{covol}(\mathfrak{L})^{2/n}}
$$
을 $\mathfrak{L}$의 **에르미트 불변량**(Hermite invariant)이라 한다.

**에르미트 상수.** $\mathbb{R}^n$의 격자 $\mathfrak{L}$ 전체에 걸친 $\gamma(\mathfrak{L})$의 상한을 $\gamma_n$으로 쓰고 $n$차원의 **에르미트 상수**(Hermite's constant)라 한다. 아래 (1)에 의해 이 상한은 있다.

다음이 성립한다.

1. (유한하다) $\mathbb{R}^n$의 모든 격자 $\mathfrak{L}$에서 $0 < \gamma(\mathfrak{L}) \le 4\kappa_n^{-2/n} \le n$이고 $\gamma(\mathbb{Z}^n) = 1$이다. 따라서 $\gamma_n$은 있고 $1 \le \gamma_n \le 4\kappa_n^{-2/n} \le n$이다. 실수 $g$에 대하여, 모든 $\mathbb{R}^n$의 격자 $\mathfrak{L}$에서 $\lambda_1(\mathfrak{L})^2 \le g \operatorname{covol}(\mathfrak{L})^{2/n}$인 것은 정확히 $g \ge \gamma_n$일 때이다.
2. (변하지 않는 것) $\mathfrak{L}$이 $\mathbb{R}^n$의 격자라 하자. $c$가 $0$이 아닌 실수이면 $\gamma(c\mathfrak{L}) = \gamma(\mathfrak{L})$이다. $\mathfrak{L}'$이 $\mathfrak{L}$과 [[gram-matrix-of-a-lattice|등거리 동치]]인 $\mathbb{R}^n$의 격자이면 $\gamma(\mathfrak{L}') = \gamma(\mathfrak{L})$이다.
3. (부분공간의 격자) $W$가 $\mathbb{R}^n$의 부분공간이고 $k = \dim W \ge 1$이며 $M$이 $W$의 [[lattice-in-a-subspace|격자]]라 하자. $v$가 $M$의 가장 짧은 벡터이면
   $$
   \lVert v \rVert^2 \le \gamma_k \operatorname{covol}_W(M)^{2/k}
   $$
   이다.
4. (이차형식의 최솟값) $A$가 [[positive-definite-matrix|양의 정부호]]인 $n \times n$ 대칭행렬이고 $q_A$가 그 [[quadratic-form|이차형식]]이라 하자.
   - (i) $0$이 아닌 $x \in \mathbb{Z}^n$에 걸친 $q_A(x)$의 최솟값 $\mu(A)$가 있다. $A$가 $\mathbb{R}^n$의 격자 $\mathfrak{L}$의 [[gram-matrix-of-a-lattice|그람 행렬]]이면 $\mu(A) = \lambda_1(\mathfrak{L})^2$이고 $\mu(A)(\det A)^{-1/n} = \gamma(\mathfrak{L})$이다.
   - (ii) $\mu(A) \le \gamma_n (\det A)^{1/n}$이고, $\gamma_n$은 양의 정부호인 $n \times n$ 대칭행렬 $A$ 전체에 걸친 $\mu(A)(\det A)^{-1/n}$의 상한이다.
5. ($n = 1$) $\mathbb{R}^1$의 모든 격자 $\mathfrak{L}$에서 $\gamma(\mathfrak{L}) = 1$이다. 따라서 $\gamma_1 = 1$이다.
:::

:::english
$n$ is a natural number. Lattices, the covolume, $\lambda_1(\mathfrak{L})$ and shortest vectors, real powers, suprema and the volume $\kappa_n$ of the unit ball are as in the corresponding entries; $\lambda_1(\mathfrak{L})$ is the norm of a shortest vector of $\mathfrak{L}$.

**Hermite invariant.** For a lattice $\mathfrak{L}$ in $\mathbb{R}^n$, the number
$$
\gamma(\mathfrak{L}) = \frac{\lambda_1(\mathfrak{L})^2}{\operatorname{covol}(\mathfrak{L})^{2/n}}
$$
is the **Hermite invariant** of $\mathfrak{L}$.

**Hermite's constant.** The supremum of $\gamma(\mathfrak{L})$ over all lattices $\mathfrak{L}$ in $\mathbb{R}^n$ is denoted $\gamma_n$ and called **Hermite's constant** in dimension $n$. It exists by (1) below.

The following hold.

1. (Finiteness) For every lattice $\mathfrak{L}$ in $\mathbb{R}^n$ we have $0 < \gamma(\mathfrak{L}) \le 4\kappa_n^{-2/n} \le n$, and $\gamma(\mathbb{Z}^n) = 1$. Hence $\gamma_n$ exists and $1 \le \gamma_n \le 4\kappa_n^{-2/n} \le n$. For a real number $g$, the inequality $\lambda_1(\mathfrak{L})^2 \le g \operatorname{covol}(\mathfrak{L})^{2/n}$ holds for all lattices $\mathfrak{L}$ in $\mathbb{R}^n$ if and only if $g \ge \gamma_n$.
2. (Invariance) Let $\mathfrak{L}$ be a lattice in $\mathbb{R}^n$. If $c$ is a nonzero real number, then $\gamma(c\mathfrak{L}) = \gamma(\mathfrak{L})$. If $\mathfrak{L}'$ is a lattice in $\mathbb{R}^n$ isometric to $\mathfrak{L}$, then $\gamma(\mathfrak{L}') = \gamma(\mathfrak{L})$.
3. (Lattices in subspaces) Let $W$ be a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$ and let $M$ be a lattice in $W$. If $v$ is a shortest vector of $M$, then
   $$
   \lVert v \rVert^2 \le \gamma_k \operatorname{covol}_W(M)^{2/k}.
   $$
4. (Minima of quadratic forms) Let $A$ be a positive definite symmetric $n \times n$ matrix with quadratic form $q_A$.
   - (i) The minimum $\mu(A)$ of $q_A(x)$ over nonzero $x \in \mathbb{Z}^n$ exists. If $A$ is a Gram matrix of a lattice $\mathfrak{L}$ in $\mathbb{R}^n$, then $\mu(A) = \lambda_1(\mathfrak{L})^2$ and $\mu(A)(\det A)^{-1/n} = \gamma(\mathfrak{L})$.
   - (ii) $\mu(A) \le \gamma_n (\det A)^{1/n}$, and $\gamma_n$ is the supremum of $\mu(A)(\det A)^{-1/n}$ over all positive definite symmetric $n \times n$ matrices $A$.
5. ($n = 1$) Every lattice $\mathfrak{L}$ in $\mathbb{R}^1$ has $\gamma(\mathfrak{L}) = 1$. Hence $\gamma_1 = 1$.
:::

## 직관

격자를 두 배로 늘이면 가장 짧은 벡터도 두 배로 길어집니다. 그래서 "가장 짧은 벡터가 얼마나 길 수 있는가"는 크기를 정해 놓고 물어야 합니다. 여부피가 그 크기입니다. $n$차원에서 여부피는 길이의 $n$제곱처럼 변하므로, 길이의 제곱과 견주려면 $\frac{2}{n}$제곱을 해야 합니다. 이렇게 만든 비가 에르미트 불변량이고, 늘이거나 돌려도 그대로입니다.

나무를 심는 일에 견줄 수 있습니다. 한 그루가 차지하는 땅의 넓이를 정해 두고(여부피), 가장 가까운 두 나무 사이를 되도록 멀리 벌리려 합니다(가장 짧은 벡터). 에르미트 상수는 격자 모양의 배치로 벌릴 수 있는 거리의 한계를 알려 줍니다.

상한으로 정했기 때문에, 그 값을 실제로 갖는 격자가 있는지는 정의만으로 알 수 없습니다. 이 항목은 있다고 말하지 않습니다. 낮은 차원에서는 값을 갖는 격자를 직접 보여 상한을 구합니다.

## 증명

:::idea
위쪽 한계는 [[minkowski-bound-for-shortest-vector|격자의 가장 짧은 벡터의 한계]]를 제곱한 것입니다. (3)과 (4)는 격자를 등거리 동치인 격자나 그람 행렬로 바꾸어 읽은 것입니다.
:::

:::hint
$\mathbb{Z}$-기저를 열로 하는 행렬 $B$에 대하여 $\lVert Bx \rVert^2$을 $B^T B$로 적어 보십시오.
:::

:::proof
**1의 증명.** $\mathfrak{L}$이 $\mathbb{R}^n$의 격자라 하자. 여부피와 $\lambda_1(\mathfrak{L})$은 양수이므로 $\gamma(\mathfrak{L}) > 0$이다. [[minkowski-bound-for-shortest-vector|격자의 가장 짧은 벡터의 한계]]의 (2)를 실수 거듭제곱으로 쓰면([[nth-root|n제곱근]]의 (3)의 (iii))
$$
\begin{aligned}
\lambda_1(\mathfrak{L}) &\le 2\kappa_n^{-1/n}\operatorname{covol}(\mathfrak{L})^{1/n} \\
&\le \sqrt{n}\,\operatorname{covol}(\mathfrak{L})^{1/n}
\end{aligned}
$$
이다. 모든 항이 양수이므로 제곱하고 $\operatorname{covol}(\mathfrak{L})^{2/n}$으로 나누면 $\gamma(\mathfrak{L}) \le 4\kappa_n^{-2/n} \le n$이다. $\mathbb{Z}^n$의 여부피는 $1$이고 [[lattice-examples|격자의 예]]의 (1)에 의해 가장 짧은 벡터의 노름은 $1$이므로 $\gamma(\mathbb{Z}^n) = 1$이다. 따라서 $\gamma(\mathfrak{L})$ 전체의 집합은 공집합이 아니고 위로 유계이며, [[least-upper-bound-property|최소상계 성질]]에 의해 상한 $\gamma_n$이 있고 적은 부등식을 만족한다. 마지막 문장은 $g$가 이 집합의 상계인 것이 정확히 $g \ge \gamma_n$일 때라는 것이며, 상계와 상한의 정의와 그 항목의 (4)이다.

**2의 증명.** 연속 최소의 (5)의 (ii)에 의해 $c > 0$이면 $\lambda_1(c\mathfrak{L}) = c\lambda_1(\mathfrak{L})$이고, $-\mathfrak{L} = \mathfrak{L}$이므로 $c < 0$이면 $c\mathfrak{L} = |c|\mathfrak{L}$이다. [[lattice-in-a-subspace|부분공간의 격자]]의 (2)와 (3)의 (iii)에 의해 $\operatorname{covol}(c\mathfrak{L}) = |c|^n\operatorname{covol}(\mathfrak{L})$이다. 따라서 분자와 분모에 모두 $c^2$이 곱해진다. 등거리 동치이면 격자의 그람 행렬의 (4)의 (v)에 의해 여부피가 같고 노름의 제곱이 $r$인 원소의 개수가 모든 $r$에서 같으므로 $\lambda_1$도 같다.

**3의 증명.** 부분공간의 격자의 (3)의 (i)과 (ii)에 의해 동형사상인 직교사상 $T : W \to \mathbb{R}^k$가 있고 $T(M)$은 $\mathbb{R}^k$의 격자이며 여부피는 $\operatorname{covol}_W(M)$이다. 연속 최소의 (6)의 (ii)에 의해 $Tv$는 $T(M)$의 가장 짧은 벡터이고 $\lVert Tv \rVert = \lVert v \rVert$이다. $T(M)$에 (1)을 쓴다.

**4의 증명.** (i) 격자의 그람 행렬의 (3)에 의해 $A$를 그람 행렬로 갖는 $\mathbb{R}^n$의 격자가 있다. $\mathfrak{L}$이 그런 격자이고 $A = G^T G$이며 $G$의 열이 $\mathfrak{L}$의 $\mathbb{Z}$-기저라 하자. $\mathfrak{L} = \{Gx : x \in \mathbb{Z}^n\}$이고, $G$의 열이 일차독립이므로 $Gx = 0$인 것은 정확히 $x = 0$일 때이다. 격자의 그람 행렬의 (1)에 의해 $\lVert Gx \rVert^2 = q_A(x)$이다. 따라서 $0$이 아닌 $x \in \mathbb{Z}^n$에서의 $q_A(x)$는 $0$이 아닌 $\mathfrak{L}$의 원소의 노름의 제곱과 같은 수들이고, 최솟값은 $\lambda_1(\mathfrak{L})^2$이다. 같은 (1)에 의해 $\det A = \operatorname{covol}(\mathfrak{L})^2$이므로 $(\det A)^{1/n} = \operatorname{covol}(\mathfrak{L})^{2/n}$이다.

(ii) (i)에 의해 $\mu(A)(\det A)^{-1/n}$은 어떤 격자의 에르미트 불변량이다. 거꾸로 모든 격자는 그람 행렬 $A$를 가지고 그 행렬은 양의 정부호이므로 모든 에르미트 불변량이 이 꼴이다. 두 집합이 같으므로 상한도 같다.

**5의 증명.** $\mathbb{R}^1$의 격자는 $0$이 아닌 $b$로 $\{mb : m \in \mathbb{Z}\}$의 꼴이다. 가장 짧은 벡터의 노름과 여부피가 모두 $\lVert b \rVert$이므로 $\gamma(\mathfrak{L}) = \lVert b \rVert^2 / \lVert b \rVert^2 = 1$이다.
:::

## 예시와 반례

:::example[육각 격자]
$L$이 $\mathbb{R}^2$의 육각 격자이고 가장 짧은 벡터의 노름이 $c$이면 [[lattice-examples|격자의 예]]의 (3)의 (i)에 의해 여부피는 $\frac{\sqrt{3}}{2}c^2$입니다. $n = 2$이면 $\frac{2}{n} = 1$이므로 $\gamma(L) = \frac{2}{\sqrt{3}} \approx 1.155$입니다. $c$는 남지 않습니다. (1)의 위쪽 한계는 $n = 2$에서 $\frac{4}{\pi} \approx 1.273$입니다.
:::

:::counterexample[길쭉한 격자의 에르미트 불변량]
$\gamma_n \ge 1$이지만 격자마다 $\gamma(\mathfrak{L}) \ge 1$인 것은 아닙니다. $t \ge 1$이고 $\mathfrak{L}$이 $e_1$과 $te_2$가 정하는 격자이면 $\lambda_1(\mathfrak{L}) = 1$이고 여부피는 $t$이므로 $\gamma(\mathfrak{L}) = \frac{1}{t}$입니다. $t$를 키우면 $0$에 얼마든지 가까워집니다. 에르미트 상수는 위쪽 한계에 대한 수입니다.
:::

## 확인 질문

:::check[$n \ge 2$일 때 근 격자 $\mathfrak{L}(\mathrm{D}_n)$의 에르미트 불변량은 얼마인가?]
[[root-lattices-a-and-d|근 격자]]의 (2)와 (3)에 의해 여부피는 $2$이고 가장 짧은 벡터의 노름의 제곱은 $2$입니다. 따라서 $\frac{2}{2^{2/n}} = 2^{1 - 2/n}$입니다. $n = 2$이면 $1$이고, $n$이 커지면 $2$에 가까워지지만 $2$보다 작습니다.
:::

:::check[이차형식 $5x_1^2 + 4x_1x_2 + 5x_2^2$은 $0$이 아닌 정수점에서 얼마 이하의 값을 갖는가?]
행렬은 $\begin{pmatrix} 5 & 2 \\ 2 & 5 \end{pmatrix}$이고 행렬식은 $21$입니다. (1)의 $\gamma_2 \le \frac{4}{\pi}$와 (4)의 (ii)에 의해 $\frac{4}{\pi}\sqrt{21} < 5.84$ 이하인 값이 있고, 정수이므로 $5$ 이하입니다. 실제로 $(1, 0)$에서 $5$입니다.
:::
