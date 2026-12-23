---
title: 쿠란트–피셔 정리
title_en: Courant–Fischer Theorem
aliases: [쿠란트-피셔 정리, 고윳값의 최소최대 원리, 최소최대 정리(고윳값), Courant–Fischer minimax theorem, min-max theorem for eigenvalues]
kind: theorem
field: linear-algebra
msc: ["15A18", "15A42"]
level: undergrad
summary: 자기수반사상의 k번째로 큰 고윳값을 부분공간 위에서 이차식이 갖는 값의 최대·최소로 나타낸다. 차원이 k인 부분공간 하나에서 이차식을 어림하면 k번째 고윳값의 어림이 된다는 꼴을 따로 진술하고, 부분공간으로 줄인 사상도 정의한다.
requires: [set-operations, finite-set, real-number-arithmetic, order-properties-of-reals, real-order-axioms, upper-bound-and-supremum, finite-sum-of-vectors, basis, dimension, dimension-of-subspace, subspace, subspace-intersection-and-sum, linear-combination-and-span, linear-map, function-composition, linear-maps-form-a-vector-space, composition-of-linear-maps, rank-nullity-theorem, rank-and-nullity, kernel-and-range, inner-product-space, norm-in-inner-product-space, orthonormal-basis, orthonormal-basis-exists, orthogonal-vectors, orthogonal-projection, orthogonal-complement, self-adjoint-map, invariant-subspaces-of-self-adjoint-map, ordered-eigenvalues]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "7장 4절 Positive definite forms. Minimax characterization of eigenvalues and the Sylvester’s criterion of positivity, Theorem 4.3, p.211; 증명 p.212"
    checked: original
    note: "Theorem 4.3 이 이 항목의 (4)이다. 출처는 둘째 표현을 여차원이 k − 1 인 부분공간으로 적으며, 이것은 차원이 n − k + 1 이라는 것과 같다. 증명은 두 부분공간의 차원의 합이 n 보다 커서 공통의 단위벡터가 있다는 것과, 처음 k 개의 고유벡터와 k 번째부터의 고유벡터가 생성하는 두 부분공간을 쓰며, 이 항목의 증명도 그 길이다. 안쪽의 최대와 최소가 있다는 것은 정리 뒤의 Remark(p.211)가 콤팩트성, 또는 부분공간 위의 이차형식의 행렬로 설명한다. 이 항목은 뒤의 것을 부분공간으로 줄인 사상으로 적었다."
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues 의 Eigenvalues of symmetric matrices: Courant - Fischer, Theorem 11.1, p.74; 증명 pp.74–75"
    checked: original
    note: "식 (7)이 이 항목의 (4), 식 (8)이 (2)와 (3)의 둘째 문장에 해당한다. 출처는 이 절에서 고윳값을 작은 것부터 센다. 그래서 출처의 k 번째 고윳값은 이 항목의 λ^↑_k 이고 (5)가 그 차례의 어림이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
크기순 고윳값 $\lambda^\downarrow_k$, $\lambda^\uparrow_k$와 크기순 고윳값 기저는 [[ordered-eigenvalues|크기순 고윳값]], 자기수반은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 직교사영 $\operatorname{proj}_U$는 [[orthogonal-projection|직교사영]], 차원은 [[dimension|유한차원과 차원]]의 것이다. 부분공간은 [[inner-product-space|내적과 내적공간]]의 (4)의 내적으로 내적공간으로 본다. $E$는 유한차원 내적공간이고 $n = \dim E \ge 1$이며 $T : E \to E$는 자기수반이다.

**부분공간으로 줄인 사상.** $U$가 $E$의 부분공간이라 하자. $x \in U$에서의 값이 $\operatorname{proj}_U(Tx)$인 함수를 $T_U : U \to U$로 쓴다. $T_U$는 자기수반인 선형사상이고, 모든 $x, y \in U$에서 $\langle T_U x, y \rangle = \langle Tx, y \rangle$이다. $U$가 $T$-불변이면 $T_U$는 제한한 사상 $T|_U$와 같다.

$1 \le k \le n$이고 $c$가 실수이며, $u_1, \dots, u_n$이 $T$의 크기순 고윳값 기저라 하자. 다음이 성립한다.

1. (공통의 벡터) $U$, $W$가 $E$의 부분공간이면 $\dim(U \cap W) \ge \dim U + \dim W - n$이다. 특히 $\dim U + \dim W > n$이면 $U \cap W$에 영벡터가 아닌 벡터가 있다.
2. (아래에서 어림하기) $U$가 $\dim U \ge k$인 부분공간이고 모든 $x \in U$에서 $\langle Tx, x \rangle \ge c \lVert x \rVert^2$이면 $\lambda^\downarrow_k(T) \ge c$이다. $U = \operatorname{span}(u_1, \dots, u_k)$는 차원이 $k$이고 $c = \lambda^\downarrow_k(T)$에서 이 조건을 만족한다.
3. (위에서 어림하기) $W$가 $\dim W \ge n - k + 1$인 부분공간이고 모든 $x \in W$에서 $\langle Tx, x \rangle \le c \lVert x \rVert^2$이면 $\lambda^\downarrow_k(T) \le c$이다. $W = \operatorname{span}(u_k, \dots, u_n)$은 차원이 $n - k + 1$이고 $c = \lambda^\downarrow_k(T)$에서 이 조건을 만족한다.
4. (**쿠란트–피셔 정리**, Courant–Fischer theorem) 다음이 성립한다.
   $$
   \begin{aligned}
   &\lambda^\downarrow_k(T) \\
   &= \max_{\dim U = k}\ \min_{\substack{x \in U \\ \lVert x \rVert = 1}} \langle Tx, x \rangle \\
   &= \min_{\dim W = n - k + 1}\ \max_{\substack{x \in W \\ \lVert x \rVert = 1}} \langle Tx, x \rangle
   \end{aligned}
   $$
   $U$와 $W$는 적힌 차원을 갖는 $E$의 부분공간 전체에서 움직이고, 오른쪽의 최댓값과 최솟값은 모두 있다.
5. (작은 쪽에서 세기)
   - (i) $U$가 $\dim U \ge k$인 부분공간이고 모든 $x \in U$에서 $\langle Tx, x \rangle \le c \lVert x \rVert^2$이면 $\lambda^\uparrow_k(T) \le c$이다.
   - (ii) $W$가 $\dim W \ge n - k + 1$인 부분공간이고 모든 $x \in W$에서 $\langle Tx, x \rangle \ge c \lVert x \rVert^2$이면 $\lambda^\uparrow_k(T) \ge c$이다.
6. (엄격한 부등호) (2), (3), (5)는 조건을 "영벡터가 아닌 모든 $x$에서"로 읽고 가정과 결론의 부등호를 모두 엄격한 부등호로 바꾸어도 성립한다.
:::

:::english
The ordered eigenvalues $\lambda^\downarrow_k$, $\lambda^\uparrow_k$ and ordered eigenbases, self-adjoint maps, the orthogonal projection $\operatorname{proj}_U$, and dimensions are as in the entries on those notions. A subspace is regarded as an inner product space with the inner product of item (4) of the entry on inner products. Let $E$ be a finite-dimensional inner product space, $n = \dim E \ge 1$, and let $T : E \to E$ be self-adjoint.

**Compression to a subspace.** Let $U$ be a subspace of $E$. We write $T_U : U \to U$ for the function whose value at $x \in U$ is $\operatorname{proj}_U(Tx)$. It is a self-adjoint linear map, and $\langle T_U x, y \rangle = \langle Tx, y \rangle$ for all $x, y \in U$. If $U$ is $T$-invariant, then $T_U$ equals the restriction $T|_U$.

Let $1 \le k \le n$, let $c$ be a real number, and let $u_1, \dots, u_n$ be an ordered eigenbasis of $T$. The following hold.

1. (A common vector) If $U$, $W$ are subspaces of $E$, then $\dim(U \cap W) \ge \dim U + \dim W - n$. In particular, if $\dim U + \dim W > n$, then $U \cap W$ contains a nonzero vector.
2. (Bounding from below) If $U$ is a subspace with $\dim U \ge k$ and $\langle Tx, x \rangle \ge c \lVert x \rVert^2$ for all $x \in U$, then $\lambda^\downarrow_k(T) \ge c$. The subspace $U = \operatorname{span}(u_1, \dots, u_k)$ has dimension $k$ and satisfies this condition with $c = \lambda^\downarrow_k(T)$.
3. (Bounding from above) If $W$ is a subspace with $\dim W \ge n - k + 1$ and $\langle Tx, x \rangle \le c \lVert x \rVert^2$ for all $x \in W$, then $\lambda^\downarrow_k(T) \le c$. The subspace $W = \operatorname{span}(u_k, \dots, u_n)$ has dimension $n - k + 1$ and satisfies this condition with $c = \lambda^\downarrow_k(T)$.
4. (**Courant–Fischer theorem**) We have
   $$
   \begin{aligned}
   &\lambda^\downarrow_k(T) \\
   &= \max_{\dim U = k}\ \min_{\substack{x \in U \\ \lVert x \rVert = 1}} \langle Tx, x \rangle \\
   &= \min_{\dim W = n - k + 1}\ \max_{\substack{x \in W \\ \lVert x \rVert = 1}} \langle Tx, x \rangle .
   \end{aligned}
   $$
   Here $U$ and $W$ range over all subspaces of $E$ of the indicated dimension, and all the maxima and minima on the right exist.
5. (Counting from the small end)
   - (i) If $U$ is a subspace with $\dim U \ge k$ and $\langle Tx, x \rangle \le c \lVert x \rVert^2$ for all $x \in U$, then $\lambda^\uparrow_k(T) \le c$.
   - (ii) If $W$ is a subspace with $\dim W \ge n - k + 1$ and $\langle Tx, x \rangle \ge c \lVert x \rVert^2$ for all $x \in W$, then $\lambda^\uparrow_k(T) \ge c$.
6. (Strict inequalities) Items (2), (3) and (5) remain true if the condition is read as "for all nonzero $x$" and the inequalities in both the hypothesis and the conclusion are made strict.
:::

## 직관

가장 큰 고윳값은 단위벡터에서 이차식이 갖는 가장 큰 값입니다. $k$번째 고윳값은 그렇게 간단하지 않습니다. 앞의 $k - 1$개 고유벡터에 직교하는 벡터만 보면 되지만, 그러려면 그 고유벡터를 알아야 합니다. 쿠란트–피셔 정리는 고유벡터를 모르고도 $k$번째 고윳값을 말하는 방법입니다.

핵심은 (1)의 차원 셈입니다. $u_k, \dots, u_n$이 생성하는 부분공간에서 이차식은 $\lambda^\downarrow_k(T) \lVert x \rVert^2$ 이하이고 차원은 $n - k + 1$입니다. 차원이 $k$인 부분공간 $U$를 어떻게 잡아도 두 차원의 합이 $n + 1$이라 둘은 영벡터가 아닌 벡터를 함께 갖습니다. 그 벡터에서 이차식을 두 방향으로 읽으면 "$U$ 전체에서 크다"는 것이 $\lambda^\downarrow_k(T)$의 아래 어림이 됩니다.

뒤에서 쓰는 것은 대부분 (4)의 등식이 아니라 (2), (3), (5)입니다. 고윳값을 아래에서 어림하고 싶으면 이차식이 큰 부분공간 하나를 만들고, 위에서 어림하고 싶으면 이차식이 작은 부분공간 하나를 만듭니다. 부분공간의 차원이 몇 번째 고윳값에 대한 말인지를 정합니다.

## 증명

:::idea
(1)은 직교사영의 핵을 차원 정리로 센 것이다. (2)와 (3)은 주어진 부분공간과 고유벡터 몇 개가 생성하는 부분공간이 만나는 벡터에서 이차식을 견준다. (4)는 둘을 합치고, (5)는 $\lambda^\uparrow_k = \lambda^\downarrow_{n+1-k}$로 옮긴 것이다.
:::

:::hint
(1)에서 $\operatorname{proj}_{W^\perp}$를 $U$로 제한한 사상의 핵이 무엇인지 보십시오.
:::

:::hint
(4)의 안쪽 최솟값은 크기순 고윳값의 (3)을 $T_U$에 쓰면 있다는 것이 나옵니다.
:::

:::proof
**부분공간으로 줄인 사상.** $E$가 유한차원이므로 $U$에 정규직교 기저가 있고([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (1)), 직교사영의 (3)에 의해 $\operatorname{proj}_U : E \to E$가 정해진다. 직교사영의 (4)에 의해 이것은 선형이고 값이 $U$에 속하므로 $T_U$는 $U$에서 $U$로의 선형사상이다. $x, y \in U$이면 직교사영의 (1)에 의해 $\langle \operatorname{proj}_U(Tx), y \rangle = \langle Tx, y \rangle$이다. 따라서 $\langle T_U x, y \rangle = \langle Tx, y \rangle = \langle x, Ty \rangle = \langle x, T_U y \rangle$이고, $T_U$는 자기수반이다. $U$가 $T$-불변이면 $Tx \in U$이므로 $\operatorname{proj}_U(Tx) = Tx$이다.

**(1).** $P = \operatorname{proj}_{W^\perp}$를 $U$로 제한한 선형사상 $U \to E$를 $S$라 하자. $x \in U$에서 $Sx = 0$인 것은 정확히 $x \perp W^\perp$일 때, 곧 [[orthogonal-complement|직교 여공간]]에 의해 $x \in (W^\perp)^\perp = W$일 때이다. 따라서 $\operatorname{Ker} S = U \cap W$이다. $\operatorname{Ran} S \subseteq W^\perp$이므로 $\operatorname{rank} S \le \dim W^\perp = n - \dim W$이다. [[rank-nullity-theorem|차원 정리]]에 의해 $\dim(U \cap W) = \dim U - \operatorname{rank} S \ge \dim U + \dim W - n$이다. 오른쪽이 양수이면 $U \cap W \ne \{0\}$이다.

이제 $\lambda_j = \lambda^\downarrow_j(T)$로 쓴다. $x = \sum_{j=1}^{n} \langle x, u_j \rangle u_j$이면
$$
\begin{aligned}
\langle Tx, x \rangle &= \sum_{j=1}^{n} \lambda_j \langle x, u_j \rangle^2, \\
\lVert x \rVert^2 &= \sum_{j=1}^{n} \langle x, u_j \rangle^2
\end{aligned}
$$
이다([[orthonormal-basis|정규직교 기저]]의 (2), (3)). $U_0 = \operatorname{span}(u_1, \dots, u_k)$, $W_0 = \operatorname{span}(u_k, \dots, u_n)$이라 하자. 정규직교 열은 일차독립이므로 두 차원은 $k$와 $n - k + 1$이다. $x \in U_0$이면 $j > k$에서 $\langle x, u_j \rangle = 0$이므로 $\langle Tx, x \rangle \ge \lambda_k \lVert x \rVert^2$이다. $x \in W_0$이면 $j < k$에서 $\langle x, u_j \rangle = 0$이므로 $\langle Tx, x \rangle \le \lambda_k \lVert x \rVert^2$이다. 이것으로 (2)와 (3)의 둘째 문장이 성립한다.

**(2).** $\dim U + \dim W_0 \ge n + 1$이므로 (1)에 의해 $U \cap W_0$에 $x \ne 0$이 있다. 이 $x$에서 $c \lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda_k \lVert x \rVert^2$이고 $\lVert x \rVert^2 > 0$이므로 $c \le \lambda_k$이다.

**(3).** $\dim U_0 + \dim W \ge n + 1$이므로 $U_0 \cap W$에 $x \ne 0$이 있고, $\lambda_k \lVert x \rVert^2 \le \langle Tx, x \rangle \le c \lVert x \rVert^2$에서 $\lambda_k \le c$이다.

**(4).** $U$가 차원이 $k$인 부분공간이라 하자. $T_U$는 자기수반이고 $\langle T_U x, x \rangle = \langle Tx, x \rangle$이므로, 크기순 고윳값의 (3)에 의해 $\lVert x \rVert = 1$인 $x \in U$에서 $\langle Tx, x \rangle$의 최솟값 $m(U)$가 있다. $x \in U$가 영벡터가 아니면 $\lVert x \rVert^{-1} x$에 이것을 쓰고, $x = 0$이면 양변이 $0$이므로, 모든 $x \in U$에서 $\langle Tx, x \rangle \ge m(U) \lVert x \rVert^2$이다. (2)에 의해 $m(U) \le \lambda_k$이다. $U = U_0$이면 $m(U_0) \ge \lambda_k$이므로 $m(U_0) = \lambda_k$이다. 곧 $\lambda_k$는 $m(U)$들의 최댓값이다. 둘째 등식은 최댓값과 (3), $W_0$으로 같은 방법으로 얻는다.

**(5).** $k' = n + 1 - k$라 하면 $1 \le k' \le n$이고 $\lambda^\uparrow_k(T) = \lambda_{k'}$이다. $k = n - k' + 1$이므로 (i)은 $k'$에 대한 (3)이고, $n - k + 1 = k'$이므로 (ii)는 $k'$에 대한 (2)이다.

**(6).** (2)의 증명에서 $U$의 조건이 $x \ne 0$에서 $c \lVert x \rVert^2 < \langle Tx, x \rangle$이면 $c \lVert x \rVert^2 < \lambda_k \lVert x \rVert^2$이므로 $c < \lambda_k$이다. (3)도 같고, (5)는 (2), (3)에서 나온다.
:::

## 예시와 반례

:::example[축마다 곱하는 수가 다른 사상]
$\mathbb{R}^3$에서 $T(x, y, z) = (3x, 2y, -z)$이면 $\lambda^\downarrow_1(T) = 3$, $\lambda^\downarrow_2(T) = 2$, $\lambda^\downarrow_3(T) = -1$입니다. $U = \{(x, y, z) : z = 0\}$에서 $\langle Tv, v \rangle = 3x^2 + 2y^2 \ge 2 \lVert v \rVert^2$이고 $\dim U = 2$이므로 (2)로 $\lambda^\downarrow_2(T) \ge 2$입니다. $U$를 $\operatorname{span}((1, 0, 1), (0, 1, 0))$으로 바꾸면 $(s, t, s)$에서 $\langle Tv, v \rangle = 3s^2 + 2t^2 - s^2 = 2s^2 + 2t^2$, $\lVert v \rVert^2 = 2s^2 + t^2$이라 단위벡터에서의 최솟값이 $(1, 0, 1)$ 방향의 $1$입니다. 이 $U$는 $\lambda^\downarrow_2(T) \ge 1$만 알려 줍니다. 최댓값 $2$는 앞의 $U$가 줍니다.
:::

:::example[양 끝의 번호]
$k = 1$이면 $\dim U = 1$이고 $W = E$입니다. 그래서 (4)의 두 식은 모두 단위벡터에서의 최댓값이고, 크기순 고윳값의 (3)과 같습니다. $k = n$이면 $U = E$이고 $\dim W = 1$이라 두 식이 모두 최솟값입니다. $n = 1$이면 부분공간이 $E$ 하나로 정해져서 정리는 $\langle Tx, x \rangle = \lambda \lVert x \rVert^2$이라는 말입니다.
:::

:::counterexample[차원이 하나 모자란 부분공간]
$\mathbb{R}^2$에서 $T(x, y) = (x, -y)$이면 $\lambda^\downarrow_2(T) = -1$입니다. $U = \operatorname{span}((1, 0))$에서는 $\langle Tv, v \rangle = \lVert v \rVert^2$이지만 $\lambda^\downarrow_2(T) \ge 1$은 거짓입니다. $\dim U = 1$이라 (2)는 $k = 1$에서만 쓸 수 있습니다.
:::

:::counterexample[불변이 아닌 부분공간으로 줄인 사상의 고윳값]
$\mathbb{R}^2$에서 $T(x, y) = (y, x)$이고 $U = \operatorname{span}((1, 0))$이면 $\langle T_U e_1, e_1 \rangle = \langle (0, 1), (1, 0) \rangle = 0$이므로 $T_U$는 영사상이고 고윳값은 $0$입니다. $T$의 고윳값은 $1$과 $-1$이라 $0$은 $T$의 고윳값이 아닙니다. $U$가 $T$-불변일 때와 달리 $T_U$의 고윳값은 $T$의 고윳값이 아닐 수 있습니다.
:::

## 확인 질문

:::check[차원이 $k$인 부분공간 $U$에서 $x \ne 0$이면 늘 $\langle Tx, x \rangle > 0$이다. $T$의 양수인 고윳값은 되풀이를 세어 몇 개 이상인가?]
$k \ge 1$이면 (6)의 (2)에 $c = 0$을 넣어 $\lambda^\downarrow_k(T) > 0$입니다. $\lambda^\downarrow_1(T) \ge \cdots \ge \lambda^\downarrow_k(T) > 0$이므로 $k$개 이상입니다.
:::

:::check[$\langle x, u \rangle = 0$인 모든 $x$에서 $\langle Tx, x \rangle \le c \lVert x \rVert^2$이면, $u$가 고유벡터가 아니어도 $\lambda^\downarrow_2(T) \le c$인가?($n \ge 2$, $u \ne 0$)]
그렇습니다. $W = \operatorname{span}(u)^\perp$의 차원이 $n - 1 = n - 2 + 1$이므로 (3)에 $k = 2$를 넣으면 됩니다. $u$가 $\lambda^\downarrow_1(T)$에 속하는 고유벡터이면 가장 작은 $c$가 $\lambda^\downarrow_2(T)$ 자신이지만, 다른 $u$에서는 더 클 수 있습니다.
:::
