---
title: 유한생성 볼록 뿔
title_en: Finitely Generated Convex Cone
aliases: [볼록 뿔, 음이 아닌 결합, 다면체인 볼록 뿔, convex cone, finitely generated convex cone, conic combination, polyhedral cone]
kind: definition
field: convex-geometry
msc: ["52A20", "15A39"]
level: undergrad
summary: 0 을 품고 합과 0 이상인 배수에 닫힌 ℝⁿ 의 부분집합을 볼록 뿔이라 하고, 유한 개의 벡터에 0 이상인 수를 곱해 더한 것 전체를 그 벡터들이 생성하는 볼록 뿔 cone(w₁, …, w_p) 라 한다. 이것이 그 벡터들을 품는 가장 작은 볼록 뿔이고, 유한 개의 동차 일차부등식 Bx ≤ 0 으로 적히며, 따라서 닫힌집합이라는 것을 증명한다. 생성하는 벡터가 무한히 많으면 닫혀 있지 않을 수 있다.
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-vectors, mathematical-induction, matrix, matrix-vector-product, transpose, system-of-linear-equations, standard-inner-product, componentwise-order-on-rn, rn-identifications-and-concatenation, convex-set, closed-set, polyhedron, fourier-motzkin-elimination, farkas-lemma]
sources:
  - ref: nathanson-polytopes-farkas
    loc: "4. Convex cones, pp.5–7 (정의와 Theorem 2, Theorem 3, p.5; Lemma 2, p.6; Theorem 4 (Weyl), pp.6–7)"
    checked: original
    note: "출처는 공집합이 아니고 λ ≥ 0 인 배수에 닫힌 집합을 cone, 볼록인 cone 을 convex cone 이라 하며, 이런 집합이 0 을 품는다는 것과 볼록인 것이 합에 닫힌 것과 같다는 것을 p.5 에서 보인다. (1)의 (i), (ii)가 그 내용이고, 이 항목은 0 을 품고 합과 0 이상인 배수에 닫힌 것을 볼록 뿔의 정의로 삼았다. 출처는 벡터의 집합 W 가 생성하는 cone(W) 를 W 의 유한열의 conic combination 전체로 정하고, 공집합이 생성하는 것을 {0} 으로 둔다. 이 항목은 길이가 1 이상인 유한열에 대해서만 기호를 정한다. p.5 는 원점을 지나는 서로 다른 두 직선의 합집합이 볼록이 아닌 cone 이라는 예를 드는데, 첫째 확인 질문의 집합이 그런 합집합이다. (3)은 Lemma 2, (4)는 Theorem 4 이다. Theorem 4 의 증명은 Wy = x, y ≥ 0 을 x 와 y 의 일차부등식계로 적고 y 를 소거하는 것이며 이 항목의 증명도 같다."
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Definition 3.2, p.25; Remark 와 Proposition 3.12, p.31"
    checked: original
    note: "출처의 Definition 3.2 는 점 x 를 중심으로 하는 비율 λ > 0 의 확대로 변하지 않는 볼록집합을 'convex cone with vertex x' 라 하므로 x 가 들지 않아도 된다. 이 항목의 볼록 뿔은 늘 0 을 품는다. cone(A₁, …, Aₙ) 의 정의는 p.31 의 Remark 에 있다. Proposition 3.12 는 닫힌 볼록 뿔과 그 밖의 점을 가르는 정리이다."
  - ref: kager-farkas-closed-cones
    loc: "p.1, 본문과 Lemma"
    checked: original
    note: "출처의 Lemma 는 {Ax : x 의 성분이 0 이상} 이 닫혀 있다는 것으로 (4)의 마지막 문장과 같고, 0 이 아닌 성분의 개수가 가장 적은 벡터와 볼차노–바이어슈트라스 정리로 증명한다. 출처는 닫힌 볼록집합 {(x, y) : −1 < x < 1, y ≤ ln(1 − x²)} 가 생성하는 볼록 뿔이 열린 아래쪽 반평면에 0 을 더한 것이라 닫혀 있지 않다는 예를 든다. 반례 '원점에서 축에 접하는 원판이 생성하는 볼록 뿔'은 같은 현상을 원판으로 보인다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$, $p$, $m$은 자연수이다. 벡터 사이의 $\le$와 $\ge$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이고 영벡터는 $0$으로 쓴다. 볼록집합은 [[convex-set|볼록집합]], 다면체는 [[polyhedron|다면체]], [[closed-set|닫힌집합]]은 $\mathbb{R}^n$의 유클리드 거리의 거리위상에 대한 것이다.

**볼록 뿔.** $K \subseteq \mathbb{R}^n$이 **볼록 뿔**(convex cone)인 것은 정확히 다음 셋이 성립할 때이다.

- $0 \in K$이다.
- $u, v \in K$이면 $u + v \in K$이다.
- $u \in K$이고 $\lambda \ge 0$인 실수 $\lambda$이면 $\lambda u \in K$이다.

**유한생성 볼록 뿔.** $w_1, \dots, w_p$가 $\mathbb{R}^n$의 [[finite-sum-of-vectors|벡터의 열]]이고 $W$가 $k$번째 열이 $w_k$인 $n \times p$ [[matrix|행렬]]이라 하자.
$$
\begin{aligned}
&\operatorname{cone}(w_1, \dots, w_p) \\
&\quad = \{Wy : y \in \mathbb{R}^p,\ y \ge 0\}
\end{aligned}
$$
를 $w_1, \dots, w_p$가 **생성하는 볼록 뿔**이라 한다. 곧 $y_1, \dots, y_p \ge 0$인 $y_1w_1 + \cdots + y_pw_p$ 전체의 집합이다. $K \subseteq \mathbb{R}^n$이 **유한생성 볼록 뿔**(finitely generated convex cone)인 것은 정확히 어떤 자연수 $p$와 벡터의 열 $w_1, \dots, w_p$가 있어 $K = \operatorname{cone}(w_1, \dots, w_p)$일 때이다. 기호 $\operatorname{cone}$은 단체 호몰로지 입문에서 복합체의 뿔에 쓰는 기호 $\operatorname{Cone}_w(K)$와 다른 것이다.

다음이 성립한다. 아래에서 $W$는 위의 행렬이다.

1. (볼록 뿔과 볼록집합)
   - (i) 볼록 뿔은 볼록집합이다.
   - (ii) $K \subseteq \mathbb{R}^n$이 볼록 뿔인 것은 정확히 $K$가 공집합이 아닌 볼록집합이고, 모든 $u \in K$와 $\lambda \ge 0$에서 $\lambda u \in K$일 때이다.
2. (가장 작은 볼록 뿔) $\operatorname{cone}(w_1, \dots, w_p)$는 볼록 뿔이고 모든 $k$에서 $w_k$를 원소로 갖는다. $K$가 볼록 뿔이고 모든 $k$에서 $w_k \in K$이면 $\operatorname{cone}(w_1, \dots, w_p) \subseteq K$이다.
3. (다면체인 볼록 뿔) $A$가 $m \times n$ 행렬이면 $\{x \in \mathbb{R}^n : Ax \le 0\}$은 볼록 뿔이다. 거꾸로 $b \in \mathbb{R}^m$이고 $\{x \in \mathbb{R}^n : Ax \le b\}$가 볼록 뿔이면, 이 집합은 $\{x \in \mathbb{R}^n : Ax \le 0\}$과 같다.
4. (부등식으로 적기) 어떤 자연수 $q$와 $q \times n$ 행렬 $B$가 있어
   $$
   \begin{aligned}
   &\operatorname{cone}(w_1, \dots, w_p) \\
   &\quad = \{x \in \mathbb{R}^n : Bx \le 0\}
   \end{aligned}
   $$
   이다. 따라서 유한생성 볼록 뿔은 다면체이고 $\mathbb{R}^n$의 닫힌집합이다.
5. (내적으로 판정) $x \in \mathbb{R}^n$이라 하자. $x \in \operatorname{cone}(w_1, \dots, w_p)$인 것은 정확히, 모든 $k \in \{1, \dots, p\}$에서 $\langle w_k, v \rangle \ge 0$인 모든 $v \in \mathbb{R}^n$에 대하여 $\langle x, v \rangle \ge 0$일 때이다.
:::

:::english
Here $n$, $p$, $m$ are natural numbers, $\le$ and $\ge$ between vectors refer to the componentwise order, and $0$ also denotes the zero vector. Closed sets are closed in the metric topology of the Euclidean metric of $\mathbb{R}^n$.

**Convex cones.** A set $K \subseteq \mathbb{R}^n$ is a **convex cone** exactly when $0 \in K$, $u + v \in K$ for all $u, v \in K$, and $\lambda u \in K$ for all $u \in K$ and real $\lambda \ge 0$.

**Finitely generated convex cones.** Let $w_1, \dots, w_p$ be a sequence of vectors in $\mathbb{R}^n$ and let $W$ be the $n \times p$ matrix whose $k$-th column is $w_k$. The set
$$
\begin{aligned}
&\operatorname{cone}(w_1, \dots, w_p) \\
&\quad = \{Wy : y \in \mathbb{R}^p,\ y \ge 0\}
\end{aligned}
$$
is the convex cone **generated by** $w_1, \dots, w_p$. It consists of all $y_1w_1 + \cdots + y_pw_p$ with $y_1, \dots, y_p \ge 0$. A set $K \subseteq \mathbb{R}^n$ is a **finitely generated convex cone** exactly when $K = \operatorname{cone}(w_1, \dots, w_p)$ for some natural number $p$ and some $w_1, \dots, w_p$. The symbol $\operatorname{cone}$ is not the symbol $\operatorname{Cone}_w(K)$ used for the cone of a simplicial complex.

1. (Convex cones and convex sets) (i) A convex cone is a convex set. (ii) $K \subseteq \mathbb{R}^n$ is a convex cone exactly when $K$ is a nonempty convex set and $\lambda u \in K$ for all $u \in K$ and $\lambda \ge 0$.
2. (Smallest convex cone) $\operatorname{cone}(w_1, \dots, w_p)$ is a convex cone containing every $w_k$. If $K$ is a convex cone containing every $w_k$, then $\operatorname{cone}(w_1, \dots, w_p) \subseteq K$.
3. (Convex cones that are polyhedra) If $A$ is an $m \times n$ matrix, then $\{x \in \mathbb{R}^n : Ax \le 0\}$ is a convex cone. Conversely, if $b \in \mathbb{R}^m$ and $\{x \in \mathbb{R}^n : Ax \le b\}$ is a convex cone, then this set equals $\{x \in \mathbb{R}^n : Ax \le 0\}$.
4. (Description by inequalities) There are a natural number $q$ and a $q \times n$ matrix $B$ with
   $$
   \begin{aligned}
   &\operatorname{cone}(w_1, \dots, w_p) \\
   &\quad = \{x \in \mathbb{R}^n : Bx \le 0\}.
   \end{aligned}
   $$
   Hence a finitely generated convex cone is a polyhedron and a closed subset of $\mathbb{R}^n$.
5. (Test by inner products) Let $x \in \mathbb{R}^n$. Then $x \in \operatorname{cone}(w_1, \dots, w_p)$ exactly when $\langle x, v \rangle \ge 0$ for every $v \in \mathbb{R}^n$ such that $\langle w_k, v \rangle \ge 0$ for all $k \in \{1, \dots, p\}$.
:::

## 직관

평면에서 원점을 끝점으로 하는 반직선 두 개 사이의 부채꼴 모양을 떠올리면 됩니다. 그 안의 점은 두 반직선의 방향으로 각각 얼마씩 가서 닿을 수 있고, 뒤로 가는 것(음수를 곱하는 것)은 허락되지 않습니다. 부분공간은 아무 실수나 곱해 더하는 것에 닫혀 있고, 볼록 뿔은 $0$ 이상인 수를 곱해 더하는 것에 닫혀 있습니다. 그래서 부분공간은 모두 볼록 뿔이고, 볼록 뿔이면서 부분공간이 아닌 것이 많습니다.

볼록 뿔 하나를 적는 방법은 두 가지입니다. 하나는 생성하는 벡터를 늘어놓는 것이고, 다른 하나는 만족하는 부등식을 늘어놓는 것입니다. 앞의 방법은 원소를 만들어 내기에 좋고, 뒤의 방법은 주어진 점이 원소인지 확인하기에 좋습니다. (4)는 유한 개로 생성한 것이면 유한 개의 부등식으로도 적을 수 있다는 말입니다. $x = Wy$, $y \ge 0$을 $x$와 $y$의 일차부등식계로 보고 $y$를 모두 없애면 $x$만의 부등식이 남습니다.

(4)에서 닫힌집합이라는 것도 함께 나옵니다. 거저 얻은 것 같지만 유한 개로 생성했다는 가정이 있어야 합니다. 이 사실은 파르카스 보조정리를 분리 정리로 증명하는 길에서 꼭 필요한 부분입니다. 그 길에서는 $b$가 $K = \operatorname{cone}(w_1, \dots, w_p)$에 들지 않을 때 $K$에서 $b$에 가장 가까운 점을 잡아 $b$와 $K$를 가르는 벡터를 얻는데, 가장 가까운 점이 있으려면 $K$가 닫혀 있어야 합니다. 이 항목에서는 소거로 부등식을 먼저 얻었으므로 닫혀 있다는 것이 결과로 따라옵니다.

(5)는 파르카스 보조정리의 (2)를 볼록 뿔의 말로 다시 적은 것입니다. $x$가 $K$에 드는지를 알려면 $K$ 전체와 둔각을 이루지 않는 방향 $v$들에서 $x$도 그러한지만 보면 됩니다.

## 증명

:::idea
(1)–(3)은 정의를 확인하는 것이다. (4)는 $Wy = x$, $y \ge 0$을 우변이 $0$인 일차부등식계로 적어 $y$를 소거한다. 우변이 $0$이므로 소거한 뒤의 우변도 $0$이다. (5)는 파르카스 보조정리의 (2)이다.
:::

:::hint
(3)의 역에서 $x$가 볼록 뿔 $\{x : Ax \le b\}$의 점이면 $\lambda x$도 모두 그 점입니다. $(Ax)_i > 0$이면 $\lambda$가 커질 때 $\lambda(Ax)_i \le b_i$는 어떻게 됩니까?
:::

:::proof
**(1)의 증명.** (i) $K$가 볼록 뿔이고 $x, y \in K$, $0 \le t \le 1$이면 $(1 - t)x \in K$이고 $ty \in K$이므로 $(1 - t)x + ty \in K$이다.

(ii) $K$가 볼록 뿔이면 $0 \in K$이므로 공집합이 아니고, (i)에 의해 볼록이며, 마지막 조건은 정의에 있다. 거꾸로 $K$가 뒤의 조건을 만족한다고 하자. $u \in K$가 있으므로 $0 = 0u \in K$이다. $u, v \in K$이면 $\frac{1}{2}u + \frac{1}{2}v \in K$이고, 여기에 $2$를 곱한 $u + v$도 $K$의 원소이다. 따라서 $K$는 볼록 뿔이다.

**(2)의 증명.** $K_0 = \operatorname{cone}(w_1, \dots, w_p)$라 하자. $W0 = 0$이므로 $0 \in K_0$이다. $y, y' \ge 0$이고 $\lambda \ge 0$이면 성분별 순서의 (2)의 (i), (ii)에 의해 $y + y' \ge 0$, $\lambda y \ge 0$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $Wy + Wy' = W(y + y')$, $\lambda(Wy) = W(\lambda y)$이다. 따라서 $K_0$은 볼록 뿔이다. $\mathbb{R}^p$의 $e_k$는 $0$ 이상이고 $We_k = w_k$이므로 $w_k \in K_0$이다.

$K$가 볼록 뿔이고 모든 $k$에서 $w_k \in K$라 하자. $y \ge 0$이면 $y_1w_1, \dots, y_pw_p$는 모두 $K$의 원소이다. 항이 모두 $K$의 원소인 벡터의 열의 합이 $K$의 원소라는 것은 열의 길이에 대한 [[mathematical-induction|수학적 귀납법]]으로 나온다. 길이가 $0$이면 합은 $0 \in K$이고, 길이가 하나 늘면 합에 $K$의 원소 하나를 더한다. 따라서 $Wy \in K$이다.

**(3)의 증명.** $A0 = 0 \le 0$이다. $Au \le 0$이고 $Av \le 0$, $\lambda \ge 0$이면 $A(u + v) = Au + Av \le 0$이고 $A(\lambda u) = \lambda(Au) \le 0$이다. 따라서 $\{x : Ax \le 0\}$은 볼록 뿔이다.

$P = \{x : Ax \le b\}$가 볼록 뿔이라 하자. $0 \in P$이므로 $0 \le b$이다. $Ax \le 0$이면 $Ax \le 0 \le b$이므로 $x \in P$이다. 거꾸로 $x \in P$라 하면 모든 $s \ge 0$에서 $0 + sx \in P$이다. $0 \in P$이므로 다면체의 (6)을 $x_0 = 0$, $z = x$에 쓰면 $Ax \le 0$이다.

**(4)의 증명.** $x \in \operatorname{cone}(w_1, \dots, w_p)$인 것은 정확히 $x = Wy$이고 $y \ge 0$인 $y \in \mathbb{R}^p$가 있을 때이다. 이 조건은 $x - Wy \le 0$, $-x + Wy \le 0$, $-y \le 0$을 합친 것이므로, 다면체의 (1)의 (ii)와 성분별 순서의 (7)에 의해
$$
\begin{pmatrix} I_n \\ -I_n \\ O \end{pmatrix} x + \begin{pmatrix} -W \\ W \\ -I_p \end{pmatrix} y \le 0
$$
이다. 여기서 $O$는 $p \times n$ 영행렬이다. 왼쪽의 두 행렬을 차례로 $C$, $D$라 하자. [[fourier-motzkin-elimination|푸리에–모츠킨 소거]]의 (2)를 $C$, $D$와 우변 $0$에 쓰면, $q \times (2n + p)$ 행렬 $M$이 있어 이런 $y$가 있는 것은 정확히 $(MC)x \le M0 = 0$일 때이다. $B = MC$로 두면 된다. 다면체의 (5)에 의해 이 집합은 닫힌집합이다.

**(5)의 증명.** 파르카스 보조정리의 (2)를 $n \times p$ 행렬 $W$와 우변 $x$에 쓰면, $x \in \operatorname{cone}(w_1, \dots, w_p)$인 것은 정확히 $W^T v \ge 0$이고 $\langle x, v \rangle < 0$인 $v \in \mathbb{R}^n$이 없을 때이다([[farkas-lemma|파르카스 보조정리]]). $W^T v$의 $k$번째 값은 $\langle w_k, v \rangle$이므로([[standard-inner-product|표준내적]]의 (3)) 이것이 (5)이다.
:::

## 예시와 반례

:::example[$\operatorname{cone}((1, 0), (1, 2))$를 부등식으로 적기]
$x = y_1(1, 0) + y_2(1, 2)$이면 $x_1 = y_1 + y_2$, $x_2 = 2y_2$이므로 $y_2 = \frac{x_2}{2}$, $y_1 = x_1 - \frac{x_2}{2}$입니다. 두 수가 $0$ 이상이라는 조건은 $-x_2 \le 0$과 $-2x_1 + x_2 \le 0$입니다. 따라서
$$
\begin{aligned}
&\operatorname{cone}((1, 0), (1, 2)) \\
&\quad = \left\{x \in \mathbb{R}^2 : \begin{pmatrix} 0 & -1 \\ -2 & 1 \end{pmatrix} x \le 0 \right\}
\end{aligned}
$$
입니다. 여기서는 두 생성하는 벡터가 $\mathbb{R}^2$의 기저라 $y$가 $x$로 정해졌고, 그 덕분에 소거를 하지 않고 바로 부등식을 얻었습니다.
:::

:::example[부분공간인 유한생성 볼록 뿔]
$\operatorname{cone}(0) = \{0\}$이고, $w \in \mathbb{R}^n$이면 $\operatorname{cone}(w, -w) = \{(y_1 - y_2)w : y_1, y_2 \ge 0\}$은 $w$의 실수배 전체입니다. 또
$$
\begin{aligned}
&\operatorname{cone}(e_1, \dots, e_n, \\
&\qquad -e_1, \dots, -e_n) = \mathbb{R}^n
\end{aligned}
$$
입니다. 성분별 순서의 (8)에 의해 모든 $x$가 $0$ 이상인 두 벡터의 차이기 때문입니다. 유한생성 볼록 뿔을 생성하는 벡터들은 하나로 정해지지 않습니다. $\mathbb{R}^2$는 $e_1$, $e_2$, $-e_1 - e_2$로도 생성됩니다.
:::

:::counterexample[원점에서 축에 접하는 원판이 생성하는 볼록 뿔]
$D = \{x \in \mathbb{R}^2 : \lVert x - e_2 \rVert \le 1\}$은 닫힌 볼록집합입니다. $D$를 품는 가장 작은 볼록 뿔은
$$
\begin{aligned}
K &= \{\lambda x : \lambda \ge 0,\ x \in D\} \\
&= \{x \in \mathbb{R}^2 : x_2 > 0\} \cup \{0\}
\end{aligned}
$$
이고, 이것은 닫혀 있지 않습니다. 자연수 $j$마다 $(1, j^{-1}) \in K$이지만 그 극한 $(1, 0)$은 $K$의 원소가 아닙니다.

두 집합이 같다는 것을 확인합시다. $x \in D$인 것은 $x_1^2 + (x_2 - 1)^2 \le 1$, 곧 $\lVert x \rVert^2 \le 2x_2$라는 것입니다. 그래서 $D$의 $0$이 아닌 점은 $x_2 > 0$입니다. 거꾸로 $x_2 > 0$이면 $\mu = 2x_2 \lVert x \rVert^{-2} > 0$에서 $\lVert \mu x \rVert^2 = \mu^2 \lVert x \rVert^2 = 2\mu x_2$이므로 $\mu x \in D$이고 $x = \mu^{-1}(\mu x) \in K$입니다. 뒤의 꼴에서 보듯 $K$는 볼록 뿔이고, $D$를 품는 볼록 뿔은 $D$의 점에 $0$ 이상인 수를 곱한 것을 모두 품으므로 $K$가 가장 작습니다.

(4)에 의해 $K$는 유한생성 볼록 뿔이 아닙니다. 닫힌집합의 원소를 생성하는 벡터로 삼아도, 그 원소가 무한히 많으면 볼록 뿔이 닫혀 있지 않을 수 있다는 예입니다.
:::

## 확인 질문

:::check[$\{x \in \mathbb{R}^2 : x_1x_2 = 0\}$은 볼록 뿔입니까?]
아닙니다. $0$을 품고 $0$ 이상인 배수(실은 모든 실수배)에 닫혀 있지만, $e_1$과 $e_2$의 합 $(1, 1)$은 원소가 아닙니다. 합에 닫혀 있다는 조건이 깨지므로 (1)의 (ii)에 의해 볼록집합도 아닙니다.
:::

:::check[(5)를 $\operatorname{cone}((1, 0), (1, 2))$와 $x = (1, 3)$에 쓰면 어떤 $v$로 $x$가 원소가 아님을 보일 수 있습니까?]
$v = (2, -1)$입니다. $\langle (1, 0), v \rangle = 2 \ge 0$, $\langle (1, 2), v \rangle = 0 \ge 0$인데 $\langle x, v \rangle = 2 - 3 = -1 < 0$입니다. 첫째 예에서 얻은 부등식 $-2x_1 + x_2 \le 0$을 $x$가 어긴다는 것과 같은 말입니다.
:::
