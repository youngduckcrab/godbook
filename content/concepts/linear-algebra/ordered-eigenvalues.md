---
title: 크기순 고윳값
title_en: Eigenvalues in Decreasing Order
aliases: [크기순 고윳값, 중복도만큼 늘어놓은 고윳값, 둘째 고윳값, 고윳값의 크기순 나열, ordered eigenvalues, eigenvalues in decreasing order, second largest eigenvalue]
kind: definition
field: linear-algebra
msc: ["15A18", "15A42"]
level: undergrad
summary: 유한차원 내적공간의 자기수반사상에서 고윳값을 고유공간의 차원만큼 되풀이해 큰 것부터 늘어놓은 열을 정의하고, 그 열이 사상만으로 정해진다는 것을 증명한다. 이차식의 범위, 상수를 곱하고 더할 때의 변화, 거듭제곱의 대각합, 고유벡터 하나를 떼어 낼 때의 열, 이차식의 어림이 노름의 어림이 되는 것도 증명한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, real-order-axioms, absolute-value, power-of-a-real-number, sum-over-a-finite-set, maximum-of-finite-set, finite-sum-of-vectors, basis, dimension, dimension-of-subspace, isomorphism-and-bases, linear-combination-and-span, linear-independence, linear-map, kernel-and-range, linear-maps-form-a-vector-space, matrix, matrix-vector-product, trace, determinant-and-trace-of-linear-map, power-of-linear-map, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, orthogonal-vectors, orthonormal-list, orthonormal-basis, orthogonal-complement, standard-inner-product, self-adjoint-map, invariant-subspaces-of-self-adjoint-map, symmetric-matrix-has-eigenvalue, spectral-theorem, symmetric-weight-operators]
sources:
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 크기순 표기, p.47; 10절 Largest eigenvalues 의 Extremal eigenvalues of symmetric matrices, Theorem 10.1 과 그 증명, p.61; 11절 More eigenvalues 의 Eigenvalues of symmetric matrices: Cauchy and Weyl, Proposition 11.9, p.78"
    checked: original
    note: "출처 p.47 은 스펙트럼 정리를 떠올린 뒤 인접행렬의 고윳값은 큰 것부터, 라플라스 행렬의 고윳값은 작은 것부터 번호를 붙인다. 이 항목의 두 기호 λ^↓, λ^↑ 는 이 두 차례를 나누어 적은 것이다. Theorem 10.1 은 대칭행렬의 가장 작은 고윳값과 가장 큰 고윳값이 0 이 아닌 벡터의 레일리 몫의 최솟값과 최댓값이고 그 값은 대응하는 고유벡터에서만 나온다는 것으로, 이 항목의 (3)에 해당한다. 증명은 이 항목처럼 고유벡터의 정규직교 기저로 전개한다. 차수가 모두 d 인 그래프에서 두 고윳값의 합이 d 라는 p.47 의 식 α_k + λ_k = d 가 이 항목의 (4)의 (iii)에서 그래프의 무게를 둔 경우이다. Proposition 11.9 는 차수가 고르지 않아도 α_k + λ_k 가 최소 차수와 최대 차수 사이에 있다고 말하고, 예시 '꼭짓점 셋을 한 줄로 이은 그래프'의 세 합 √2, 1, 3 − √2 가 그 범위 안에 있다."
  - ref: treil-linear-algebra-done-wrong
    loc: "6장 2절 Spectral theorem for self-adjoint and normal operators, Theorem 2.1, p.166; 7장 4절 Positive definite forms. Minimax characterization of eigenvalues and the Sylvester’s criterion of positivity, Theorem 4.3 의 첫 문장, p.211"
    checked: original
    note: "Theorem 4.3 은 자기수반인 행렬의 고윳값을 큰 것부터 늘어놓은 λ_1 ≥ … ≥ λ_n 으로 시작한다. 고유벡터로 된 정규직교 기저의 존재는 Theorem 2.1 이다. 이 항목의 (1)은 그 기저를 고윳값이 큰 차례로 얻는다."
  - ref: richey-shutty-stover-alon-boppana
    loc: "1 Introduction, pp.1–2"
    checked: original
    note: "k-정칙 그래프의 인접 고윳값을 큰 것부터 번호 0 에서 시작해 적고, 라플라스 스펙트럼을 k − μ_j 로 적는다. (4)의 (iii)의 그래프의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
내적공간과 노름은 [[inner-product-space|내적과 내적공간]]과 [[norm-in-inner-product-space|내적공간의 노름]], 자기수반은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 정규직교 기저는 [[orthonormal-basis|정규직교 기저]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]], 직교 여공간 $U^\perp$는 [[orthogonal-complement|직교 여공간]], 선형사상의 거듭제곱은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. $i$는 항등함수이다. 내적공간의 부분공간은 내적과 내적공간의 (4)의 내적으로 내적공간으로 보고, $T$를 불변인 부분공간 $U$로 제한한 사상 $T|_U : U \to U$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 것이다.

아래에서 $E$는 유한차원 내적공간이고 $n = \dim E \ge 1$이며 $T : E \to E$는 자기수반이다.

**크기순 고윳값 기저.** $E$의 정규직교 기저 $u_1, \dots, u_n$과 실수의 열 $\mu_1, \dots, \mu_n$이 있어 $\mu_1 \ge \mu_2 \ge \cdots \ge \mu_n$이고 모든 $k$에서 $T u_k = \mu_k u_k$일 때, 기저 $u_1, \dots, u_n$을 $T$의 **크기순 고윳값 기저**라 하자. 아래 (1)에 의해 이런 기저가 있고, (2)의 (i)에 의해 열 $\mu_1, \dots, \mu_n$은 기저를 어떻게 잡아도 같다.

**크기순 고윳값.** $1 \le k \le n$일 때 이 열의 $k$번째 항 $\mu_k$를 $T$의 **$k$번째로 큰 고윳값**이라 하고 $\lambda^\downarrow_k(T)$로 쓴다. 또
$$
\lambda^\uparrow_k(T) = \lambda^\downarrow_{n + 1 - k}(T)
$$
를 **$k$번째로 작은 고윳값**이라 한다. 고윳값마다 고유공간의 차원만큼 되풀이해 센다. $A$가 $n \times n$ 대칭행렬이면 [[standard-inner-product|표준내적]]을 준 $\mathbb{R}^n$ 위의 사상 $T_A$로 $\lambda^\downarrow_k(A) = \lambda^\downarrow_k(T_A)$, $\lambda^\uparrow_k(A) = \lambda^\uparrow_k(T_A)$로 쓴다.

다음이 성립한다. $u_1, \dots, u_n$은 $T$의 크기순 고윳값 기저이고, $\lambda_k = \lambda^\downarrow_k(T)$로 줄여 쓴다.

1. (존재) $T$의 크기순 고윳값 기저가 있다.
2. (유일성)
   - (i) 모든 실수 $\mu$에서 $\lambda_k = \mu$인 $k$의 개수는 $\dim \operatorname{Ker}(T - \mu i)$이다. 이것은 크기순 고윳값 기저를 어떻게 잡아도 성립하고, 따라서 열 $\lambda_1, \dots, \lambda_n$은 $T$만으로 정해진다.
   - (ii) $E'$도 유한차원 내적공간이고 $T' : E' \to E'$이 자기수반이며, 전단사인 선형사상 $R : E \to E'$이 $R \circ T = T' \circ R$을 만족하면, $\dim E' = n$이고 모든 $k$에서 $\lambda^\downarrow_k(T') = \lambda^\downarrow_k(T)$이다. $R$이 내적을 보존한다는 가정은 필요 없다.
3. (이차식의 범위) $\lambda_1$은 $T$의 가장 큰 고윳값이고 $\lambda_n$은 가장 작은 고윳값이다. 모든 $x \in E$에서
   $$
   \lambda_n \lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda_1 \lVert x \rVert^2
   $$
   이다. 오른쪽에서 등호인 것은 정확히 $Tx = \lambda_1 x$일 때이고, 왼쪽에서 등호인 것은 정확히 $Tx = \lambda_n x$일 때이다. 특히 $\lambda_1$과 $\lambda_n$은 $\lVert x \rVert = 1$인 $x \in E$에서 $\langle Tx, x \rangle$가 갖는 값의 최댓값과 최솟값이다.
4. (상수를 곱하고 더하기) $b$, $c$가 실수이면 $cT + bi$는 자기수반이고, $1 \le k \le n$인 모든 $k$에서 다음이 성립한다.
   - (i) $c \ge 0$이면 $\lambda^\downarrow_k(cT + bi) = c \lambda^\downarrow_k(T) + b$이고 $\lambda^\uparrow_k(cT + bi) = c \lambda^\uparrow_k(T) + b$이다.
   - (ii) $c \le 0$이면 $\lambda^\downarrow_k(cT + bi) = c \lambda^\uparrow_k(T) + b$이고 $\lambda^\uparrow_k(cT + bi) = c \lambda^\downarrow_k(T) + b$이다. 특히 $\lambda^\downarrow_k(-T) = -\lambda^\uparrow_k(T)$이다.
   - (iii) $a$가 공집합이 아닌 유한집합 $V$ 위의 [[symmetric-weight-operators|대칭 무게]]이고 $d$가 실수이며 모든 $x \in V$에서 $a_x = d$이면, $1 \le k \le |V|$인 모든 $k$에서 $\lambda^\uparrow_k(\mathrm{L}_a) = d - \lambda^\downarrow_k(\mathrm{M}_a)$이다.
5. (거듭제곱) $j$가 $0$ 이상인 정수이고 $x \in E$이면
   $$
   \begin{aligned}
   T^j x &= \sum_{k=1}^{n} \lambda_k^j \langle x, u_k \rangle u_k, \\
   \operatorname{tr} T^j &= \sum_{k=1}^{n} \lambda_k^j
   \end{aligned}
   $$
   이다. 여기서 $0^0 = 1$이다.
6. (고유벡터 하나를 떼기) $u \in E$가 $\lVert u \rVert = 1$이고 $Tu = \mu u$인 벡터이고, $U = \operatorname{span}(u)^\perp$, $T' = T|_U$라 하자. $\dim U = n - 1$이고 $T'$은 자기수반이다.
   - (i) $\nu$가 실수이면, $\nu \ne \mu$일 때 $\dim \operatorname{Ker}(T' - \nu i) = \dim \operatorname{Ker}(T - \nu i)$이고, $\nu = \mu$일 때 $\dim \operatorname{Ker}(T' - \mu i) = \dim \operatorname{Ker}(T - \mu i) - 1$이다.
   - (ii) $n \ge 2$이고 $\mu = \lambda_j$이면, $1 \le k < j$인 $k$에서 $\lambda^\downarrow_k(T') = \lambda_k$이고 $j \le k \le n - 1$인 $k$에서 $\lambda^\downarrow_k(T') = \lambda_{k+1}$이다.
   - (iii) $n \ge 2$이고 $\mu = \lambda_1$이면 $\langle x, u \rangle = 0$인 모든 $x \in E$에서 $\lambda_n \lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda_2 \lVert x \rVert^2$이고, $\lambda_2$는 $\langle x, u \rangle = 0$이고 $\lVert x \rVert = 1$인 $x$에서 $\langle Tx, x \rangle$의 최댓값이다.
   - (iv) $n \ge 2$이고 $\mu = \lambda_n$이면 $\langle x, u \rangle = 0$인 모든 $x \in E$에서 $\langle Tx, x \rangle \ge \lambda^\uparrow_2(T) \lVert x \rVert^2$이고, $\lambda^\uparrow_2(T)$는 $\langle x, u \rangle = 0$이고 $\lVert x \rVert = 1$인 $x$에서 $\langle Tx, x \rangle$의 최솟값이다.
7. (이차식의 어림과 노름의 어림) $r$이 실수이면 다음 셋은 서로 동치이다.
   - (i) 모든 $k$에서 $|\lambda_k| \le r$이다.
   - (ii) 모든 $x \in E$에서 $|\langle Tx, x \rangle| \le r \lVert x \rVert^2$이다.
   - (iii) 모든 $x \in E$에서 $\lVert Tx \rVert \le r \lVert x \rVert$이다.
:::

:::english
Inner product spaces and norms, self-adjoint maps, orthonormal bases, eigenvalues and eigenvectors, orthogonal complements $U^\perp$ and powers of linear maps are as in the entries on those notions. The identity map is $i$. A subspace of an inner product space is regarded as an inner product space with the inner product of item (4) of the entry on inner products, and the restriction $T|_U : U \to U$ to an invariant subspace $U$ is as in the entry on eigenvectors and invariant subspaces of self-adjoint maps.

Below, $E$ is a finite-dimensional inner product space, $n = \dim E \ge 1$, and $T : E \to E$ is self-adjoint.

**Ordered eigenbases.** If there are an orthonormal basis $u_1, \dots, u_n$ of $E$ and real numbers $\mu_1, \dots, \mu_n$ with $\mu_1 \ge \mu_2 \ge \cdots \ge \mu_n$ and $T u_k = \mu_k u_k$ for all $k$, we call the basis $u_1, \dots, u_n$ an **ordered eigenbasis** of $T$. By (1) below such a basis exists, and by (2)(i) the sequence $\mu_1, \dots, \mu_n$ is the same for every choice of the basis.

**Ordered eigenvalues.** For $1 \le k \le n$ the $k$th term $\mu_k$ of this sequence is called the **$k$th largest eigenvalue** of $T$ and is written $\lambda^\downarrow_k(T)$. Further,
$$
\lambda^\uparrow_k(T) = \lambda^\downarrow_{n + 1 - k}(T)
$$
is called the **$k$th smallest eigenvalue**. Each eigenvalue is repeated as many times as the dimension of its eigenspace. For an $n \times n$ symmetric matrix $A$ we write $\lambda^\downarrow_k(A) = \lambda^\downarrow_k(T_A)$ and $\lambda^\uparrow_k(A) = \lambda^\uparrow_k(T_A)$, using the map $T_A$ on $\mathbb{R}^n$ with the standard inner product.

The following hold. Here $u_1, \dots, u_n$ is an ordered eigenbasis of $T$, and we abbreviate $\lambda_k = \lambda^\downarrow_k(T)$.

1. (Existence) $T$ has an ordered eigenbasis.
2. (Uniqueness)
   - (i) For every real number $\mu$, the number of $k$ with $\lambda_k = \mu$ is $\dim \operatorname{Ker}(T - \mu i)$. This holds for every choice of the ordered eigenbasis, so the sequence $\lambda_1, \dots, \lambda_n$ is determined by $T$ alone.
   - (ii) Let $E'$ also be a finite-dimensional inner product space and $T' : E' \to E'$ self-adjoint. If a bijective linear map $R : E \to E'$ satisfies $R \circ T = T' \circ R$, then $\dim E' = n$ and $\lambda^\downarrow_k(T') = \lambda^\downarrow_k(T)$ for all $k$. It is not necessary to assume that $R$ preserves inner products.
3. (Range of the quadratic expression) $\lambda_1$ is the largest eigenvalue of $T$ and $\lambda_n$ is the smallest. For all $x \in E$
   $$
   \lambda_n \lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda_1 \lVert x \rVert^2 .
   $$
   Equality holds on the right exactly when $Tx = \lambda_1 x$, and on the left exactly when $Tx = \lambda_n x$. In particular $\lambda_1$ and $\lambda_n$ are the maximum and the minimum of the values of $\langle Tx, x \rangle$ over $x \in E$ with $\lVert x \rVert = 1$.
4. (Scaling and shifting) If $b$, $c$ are real numbers, then $cT + bi$ is self-adjoint, and the following hold for all $k$ with $1 \le k \le n$.
   - (i) If $c \ge 0$, then $\lambda^\downarrow_k(cT + bi) = c \lambda^\downarrow_k(T) + b$ and $\lambda^\uparrow_k(cT + bi) = c \lambda^\uparrow_k(T) + b$.
   - (ii) If $c \le 0$, then $\lambda^\downarrow_k(cT + bi) = c \lambda^\uparrow_k(T) + b$ and $\lambda^\uparrow_k(cT + bi) = c \lambda^\downarrow_k(T) + b$. In particular $\lambda^\downarrow_k(-T) = -\lambda^\uparrow_k(T)$.
   - (iii) If $a$ is a symmetric weight on a nonempty finite set $V$, $d$ is a real number, and $a_x = d$ for all $x \in V$, then $\lambda^\uparrow_k(\mathrm{L}_a) = d - \lambda^\downarrow_k(\mathrm{M}_a)$ for all $k$ with $1 \le k \le |V|$.
5. (Powers) If $j$ is a nonnegative integer and $x \in E$, then
   $$
   \begin{aligned}
   T^j x &= \sum_{k=1}^{n} \lambda_k^j \langle x, u_k \rangle u_k, \\
   \operatorname{tr} T^j &= \sum_{k=1}^{n} \lambda_k^j .
   \end{aligned}
   $$
   Here $0^0 = 1$.
6. (Splitting off one eigenvector) Let $u \in E$ satisfy $\lVert u \rVert = 1$ and $Tu = \mu u$, and put $U = \operatorname{span}(u)^\perp$, $T' = T|_U$. Then $\dim U = n - 1$ and $T'$ is self-adjoint.
   - (i) Let $\nu$ be a real number. If $\nu \ne \mu$, then $\dim \operatorname{Ker}(T' - \nu i) = \dim \operatorname{Ker}(T - \nu i)$; if $\nu = \mu$, then $\dim \operatorname{Ker}(T' - \mu i) = \dim \operatorname{Ker}(T - \mu i) - 1$.
   - (ii) If $n \ge 2$ and $\mu = \lambda_j$, then $\lambda^\downarrow_k(T') = \lambda_k$ for $1 \le k < j$ and $\lambda^\downarrow_k(T') = \lambda_{k+1}$ for $j \le k \le n - 1$.
   - (iii) If $n \ge 2$ and $\mu = \lambda_1$, then $\lambda_n \lVert x \rVert^2 \le \langle Tx, x \rangle \le \lambda_2 \lVert x \rVert^2$ for all $x \in E$ with $\langle x, u \rangle = 0$, and $\lambda_2$ is the maximum of $\langle Tx, x \rangle$ over $x$ with $\langle x, u \rangle = 0$ and $\lVert x \rVert = 1$.
   - (iv) If $n \ge 2$ and $\mu = \lambda_n$, then $\langle Tx, x \rangle \ge \lambda^\uparrow_2(T) \lVert x \rVert^2$ for all $x \in E$ with $\langle x, u \rangle = 0$, and $\lambda^\uparrow_2(T)$ is the minimum of $\langle Tx, x \rangle$ over $x$ with $\langle x, u \rangle = 0$ and $\lVert x \rVert = 1$.
7. (Bounds for the quadratic expression and for the norm) For a real number $r$ the following three conditions are equivalent.
   - (i) $|\lambda_k| \le r$ for all $k$.
   - (ii) $|\langle Tx, x \rangle| \le r \lVert x \rVert^2$ for all $x \in E$.
   - (iii) $\lVert Tx \rVert \le r \lVert x \rVert$ for all $x \in E$.
:::

## 직관

[[spectral-theorem|스펙트럼 정리]]에 의해 자기수반사상은 알맞은 직교축을 잡으면 축마다 수를 하나씩 곱하는 사상입니다. 이 항목은 그 수들을 큰 것부터 한 줄로 세웁니다. 같은 수가 여러 축에 있으면 그 횟수만큼 되풀이해 적습니다. 그러면 차원이 $n$인 공간의 사상마다 수가 꼭 $n$개 생기고, 두 사상을 "$k$번째 수끼리" 견줄 수 있습니다.

축을 고르는 방법은 하나가 아닙니다. 고유공간의 차원이 $2$ 이상이면 그 안에서 축을 돌려도 되기 때문입니다. 그래도 수의 열은 달라지지 않습니다. 수마다 되풀이되는 횟수가 고유공간의 차원이고, 고유공간은 축과 상관없이 정해지기 때문입니다.

$x$를 이 축으로 전개하면 $\langle Tx, x \rangle$는 고윳값에 $\langle x, u_k \rangle^2$이라는 무게를 주어 더한 것입니다. 무게의 합이 $\lVert x \rVert^2$이므로 $\lVert x \rVert = 1$일 때의 값은 가장 작은 고윳값과 가장 큰 고윳값 사이에 있습니다. (6)은 가장 큰 고윳값의 축에 직교하는 벡터만 보면 그 자리를 둘째 고윳값이 이어받는다고 말합니다. 모든 차수가 같은 그래프의 인접 사상에서는 상수함수를 그 축으로 잡을 수 있어서, 둘째 고윳값이 상수함수에 직교하는 부분의 이차식을 위에서 어림합니다.

화살표는 어느 쪽부터 세는지를 나타냅니다. 인접 사상은 큰 쪽부터, 라플라스 사상은 작은 쪽부터 세는 것이 편해서 둘을 다 씁니다. 모든 $a_x$가 같으면 (4)의 (iii)으로 두 차례가 맞물립니다.

## 성질의 증명

:::proof
**(E0) 줄어드는 열은 값마다의 개수로 정해진다.** $\mu_1 \ge \cdots \ge \mu_m$과 $\mu'_1 \ge \cdots \ge \mu'_m$이 길이 $m$인 실수의 열이고 모든 실수 $\mu$에서 $\mu_k = \mu$인 $k$의 개수와 $\mu'_k = \mu$인 $k$의 개수가 같으면, 모든 $k$에서 $\mu_k = \mu'_k$이다. 실제로 실수 $t$에 대하여 $\mu_k \ge t$인 $k$의 개수를 $N(t)$라 하면, 이 개수는 열에 나오는 값 가운데 $t$ 이상인 것마다 그 값의 개수를 더한 것이므로 두 열에서 같다. 열이 줄어들므로 $\mu_k \ge t$인 $k$는 $1, \dots, N(t)$이고, 따라서 $\mu_k \ge t$인 것은 정확히 $k \le N(t)$일 때이다. $\mu'$도 그렇다. $t = \mu_k$로 두면 $\mu'_k \ge \mu_k$이고, $t = \mu'_k$로 두면 $\mu_k \ge \mu'_k$이다.

**(E1) 고유벡터로 된 정규직교 기저에서 고유공간의 차원.** $v_1, \dots, v_n$이 $E$의 정규직교 기저이고 모든 $k$에서 $Tv_k = \mu_k v_k$이면(열 $\mu$가 줄어들지 않아도 된다), 모든 실수 $\mu$에서 $\mu_k = \mu$인 $k$의 개수는 $\dim \operatorname{Ker}(T - \mu i)$이다. 실제로 $x \in E$를 정규직교 기저의 (2)로 전개하면 $T$가 선형이므로
$$
\begin{aligned}
&Tx - \mu x \\
&\quad = \sum_{k=1}^{n} (\mu_k - \mu) \langle x, v_k \rangle v_k
\end{aligned}
$$
이다. 기저의 일차결합의 계수는 하나로 정해지므로, $x \in \operatorname{Ker}(T - \mu i)$인 것은 정확히 $\mu_k \ne \mu$인 모든 $k$에서 $\langle x, v_k \rangle = 0$일 때이다. 이것은 $x$가 $\mu_k = \mu$인 $v_k$들의 일차결합이라는 것과 같다. 그런 $v_k$들은 정규직교 열이라 [[orthonormal-list|일차독립]]이므로, 고유공간의 차원은 그 개수이다([[dimension-of-subspace|부분공간의 차원]]의 (4)). $\mu_k = \mu$인 $k$가 없으면 고유공간은 $\{0\}$이고 차원은 $0$이다.

**(1).** $n$에 대한 귀납이다. [[symmetric-matrix-has-eigenvalue|대칭행렬의 실고윳값]]의 (5)에 의해 $T$에는 다른 모든 고윳값 이상인 고윳값 $\mu_1$이 있다. $\mu_1$에 속하는 고유벡터를 노름으로 나누어 $\lVert u_1 \rVert = 1$이고 $Tu_1 = \mu_1 u_1$인 $u_1$을 얻는다. $n = 1$이면 정규직교 기저의 (1)에 의해 $u_1$이 $E$의 정규직교 기저이므로 끝난다.

$n \ge 2$이고 차원이 $n - 1$일 때 성립한다고 하자. 자기수반사상의 고유벡터와 불변 부분공간의 (5)에 의해 $U = \operatorname{span}(u_1)^\perp$는 $T$-불변이고 차원이 $n - 1$이며 $T|_U$는 자기수반이다. 귀납 가정에 의해 $U$의 정규직교 기저 $u_2, \dots, u_n$과 $\mu_2 \ge \cdots \ge \mu_n$이 있어 $Tu_k = \mu_k u_k$이다. $u_2, \dots, u_n$은 $u_1$에 직교하므로 $u_1, \dots, u_n$은 길이 $n$인 정규직교 열이고, 정규직교 기저의 (1)에 의해 $E$의 정규직교 기저이다. $\mu_2$는 $T$의 고윳값이므로 $\mu_1 \ge \mu_2$이다.

**(2).** (i) 첫 문장은 (E1)이다. 두 크기순 고윳값 기저가 주는 두 열은 값마다의 개수가 모두 $\dim \operatorname{Ker}(T - \mu i)$이므로 (E0)에 의해 같다.

(ii) [[isomorphism-and-bases|동형사상과 기저]]의 (3)에 의해 $\dim E' = n$이다. $x \in E$이면 $R(Tx - \mu x) = T'(Rx) - \mu Rx$이고 $R$이 단사이므로, $x \in \operatorname{Ker}(T - \mu i)$인 것은 정확히 $Rx \in \operatorname{Ker}(T' - \mu i)$일 때이다. $R$은 전사이므로 두 고유공간 사이의 전단사인 선형사상을 주고, 두 고유공간의 차원이 같다. (i)과 (E0)에 의해 두 열이 같다.

**(3).** (E1)에 의해 $T$의 고윳값은 $\lambda_1, \dots, \lambda_n$에 나오는 수들이므로 $\lambda_1$이 가장 크고 $\lambda_n$이 가장 작다. $x \in E$라 하자. $Tx = \sum_{k=1}^{n} \lambda_k \langle x, u_k \rangle u_k$이므로 파스발 항등식(정규직교 기저의 (3))에 의해
$$
\begin{aligned}
&\lambda_1 \lVert x \rVert^2 - \langle Tx, x \rangle \\
&\quad = \sum_{k=1}^{n} (\lambda_1 - \lambda_k) \langle x, u_k \rangle^2
\end{aligned}
$$
이고 모든 항이 $0$ 이상이다. 이것이 $0$인 것은 정확히 모든 항이 $0$일 때, 곧 $\lambda_k \ne \lambda_1$인 모든 $k$에서 $\langle x, u_k \rangle = 0$일 때이고, (E1)의 증명에 의해 이것은 $Tx = \lambda_1 x$와 같다. $\langle Tx, x \rangle - \lambda_n \lVert x \rVert^2 = \sum_{k=1}^{n} (\lambda_k - \lambda_n) \langle x, u_k \rangle^2$로 왼쪽도 같다. $x = u_1$과 $x = u_n$에서 값이 $\lambda_1$과 $\lambda_n$이므로 마지막 문장이 성립한다.

**(4).** $cT + bi$가 자기수반이라는 것은 자기수반사상과 대칭행렬의 (4)이다. $(cT + bi)u_k = (c\lambda_k + b)u_k$이다. $c \ge 0$이면 열 $c\lambda_1 + b, \dots, c\lambda_n + b$가 줄어들므로 $u_1, \dots, u_n$은 $cT + bi$의 크기순 고윳값 기저이고, (i)의 첫 등식이 성립한다. $c \le 0$이면 $u_n, \dots, u_1$이 크기순 고윳값 기저이고 그 $k$번째 값은 $c\lambda_{n+1-k} + b = c\lambda^\uparrow_k(T) + b$이다. $\lambda^\uparrow$의 두 식은 $k$를 $n + 1 - k$로 바꾼 것이다. (iii)은 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{L}_a = d\, i - \mathrm{M}_a$이므로 (ii)에 $c = -1$, $b = d$를 넣은 것이다.

**(5).** $j$에 대한 귀납으로 $T^j u_k = \lambda_k^j u_k$이다: $j = 0$이면 $u_k = 1 \cdot u_k$이고, $T^{j+1} u_k = T(\lambda_k^j u_k) = \lambda_k^{j+1} u_k$이다. $x$를 전개하고 선형인 $T^j$를 쓰면 첫째 식이다. 기저 $u_1, \dots, u_n$에 관한 $T^j$의 행렬의 $k$번째 대각성분은 정규직교 기저의 (4)에 의해 $\langle T^j u_k, u_k \rangle = \lambda_k^j$이므로 둘째 식이 성립한다([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]의 (1)).

**(6).** $\lVert u \rVert = 1$이므로 $u \ne 0$이고 $u$는 고유벡터이다. $\dim U = n - 1$이고 $T'$이 자기수반이라는 것은 자기수반사상의 고유벡터와 불변 부분공간의 (5)이다.

(i) $n = 1$이면 $U = \{0\}$이고 $E = \operatorname{span}(u)$이므로, $\dim \operatorname{Ker}(T - \nu i)$는 $\nu = \mu$일 때 $1$, 아니면 $0$이고 $T'$ 쪽은 모두 $0$이다. $n \ge 2$라 하고 $v_1, \dots, v_{n-1}$을 $T'$의 크기순 고윳값 기저라 하자. $u, v_1, \dots, v_{n-1}$은 $T$의 고유벡터로 된 $E$의 정규직교 기저이다. (E1)을 $T$와 $T'$에 쓰면, $\dim \operatorname{Ker}(T - \nu i)$는 $\dim \operatorname{Ker}(T' - \nu i)$에 $\nu = \mu$일 때만 $u$의 몫 $1$을 더한 것이다.

(ii) 열 $\lambda_1, \dots, \lambda_n$에서 $j$번째 항을 뺀 길이 $n - 1$인 열은 줄어들고, 값 $\nu$가 나오는 횟수는 (2)의 (i)에 의해 $\dim \operatorname{Ker}(T - \nu i)$에서 $\nu = \mu$일 때만 $1$을 뺀 것이다. (i)에 의해 이것은 $\dim \operatorname{Ker}(T' - \nu i)$이므로, (E0)에 의해 이 열은 $\lambda^\downarrow_1(T'), \dots, \lambda^\downarrow_{n-1}(T')$이다.

(iii) $\langle x, u \rangle = 0$인 $x$ 전체가 $U$이고 $x \in U$이면 $\langle Tx, x \rangle = \langle T'x, x \rangle$이다. (ii)에 $j = 1$을 넣으면 $\lambda^\downarrow_1(T') = \lambda_2$이고 $\lambda^\downarrow_{n-1}(T') = \lambda_n$이므로 (3)을 $T'$에 쓰면 된다. (iv)도 같다: $j = n$이면 $\lambda^\downarrow_{n-1}(T') = \lambda_{n-1} = \lambda^\uparrow_2(T)$이다.

**(7).** (i)이면 $r \ge |\lambda_1| \ge 0$이고, 파스발 항등식에 의해
$$
\begin{aligned}
\lVert Tx \rVert^2 &= \sum_{k=1}^{n} \lambda_k^2 \langle x, u_k \rangle^2 \\
&\le r^2 \sum_{k=1}^{n} \langle x, u_k \rangle^2 = r^2 \lVert x \rVert^2
\end{aligned}
$$
이므로 (iii)이다. (iii)이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $|\langle Tx, x \rangle| \le \lVert Tx \rVert \lVert x \rVert \le r \lVert x \rVert^2$이므로 (ii)이다. (ii)에 $x = u_k$를 넣으면 $|\lambda_k| \le r$이므로 (i)이다.
:::

## 예시와 반례

:::example[항등함수의 실수배]
$T = bi$이면 모든 정규직교 기저가 크기순 고윳값 기저이고 $\lambda^\downarrow_1(T) = \cdots = \lambda^\downarrow_n(T) = b$입니다. 고윳값은 $b$ 하나이지만 열에는 $n$번 나옵니다. $n = 1$이면 자기수반사상은 모두 이 꼴이고, 이때 $\lambda^\downarrow_1(T) = \lambda^\uparrow_1(T)$입니다.
:::

:::example[꼭짓점 셋을 한 줄로 이은 그래프]
변이 $\{1, 2\}$, $\{2, 3\}$인 그래프에서 $\mathrm{M} = \mathrm{M}_{a^G}$는 $(p, q, r)$를 $(q, p + r, q)$로 보냅니다. $(1, \sqrt{2}, 1)$, $(1, 0, -1)$, $(1, -\sqrt{2}, 1)$은 둘씩 직교하는 고유벡터이고 고윳값은 차례로 $\sqrt{2}$, $0$, $-\sqrt{2}$입니다. 그래서 $\lambda^\downarrow_1(\mathrm{M}) = \sqrt{2}$, $\lambda^\downarrow_2(\mathrm{M}) = 0$, $\lambda^\downarrow_3(\mathrm{M}) = -\sqrt{2}$입니다. (5)로 $\operatorname{tr} \mathrm{M}^2 = 2 + 0 + 2 = 4$이고, 이것은 변의 개수 $2$의 $2$배입니다.

$\mathrm{L} = \mathrm{L}_{a^G}$에서는 $(1, 1, 1)$, $(1, 0, -1)$, $(1, -2, 1)$이 고유벡터이고 고윳값은 $0$, $1$, $3$입니다. 곧 $\lambda^\uparrow_1(\mathrm{L}) = 0$, $\lambda^\uparrow_2(\mathrm{L}) = 1$, $\lambda^\uparrow_3(\mathrm{L}) = 3$입니다. 차수가 $1, 2, 1$로 고르지 않아서 (4)의 (iii)을 쓸 수 없고, 실제로 $\lambda^\uparrow_k(\mathrm{L}) + \lambda^\downarrow_k(\mathrm{M})$은 $\sqrt{2}$, $1$, $3 - \sqrt{2}$로 서로 다릅니다.
:::

:::counterexample[가장 큰 고윳값의 축이 아닌 벡터에 직교하는 벡터]
$\mathbb{R}^2$에서 $T(x, y) = (3x, y)$이면 $\lambda_1 = 3$, $\lambda_2 = 1$입니다. $u = (0, 1)$은 고윳값 $1$에 속하는 고유벡터이고, $u$에 직교하는 $x = (1, 0)$에서 $\langle Tx, x \rangle = 3$이어서 $\lambda_2 \lVert x \rVert^2 = 1$을 넘습니다. (6)의 (iii)에서 $u$는 $\lambda_1$에 속하는 고유벡터여야 합니다.
:::

:::counterexample[자기수반이 아닌 사상에서 이차식과 노름의 어림]
$\mathbb{R}^2$에서 $T(x, y) = (-y, x)$이면 모든 벡터에서 $\langle Tv, v \rangle = -xy + xy = 0$이지만 $\lVert Tv \rVert = \lVert v \rVert$입니다. $r = 0$에서 (7)의 (ii)는 성립하고 (iii)은 성립하지 않습니다. (7)에는 $T$가 자기수반이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$\lambda^\downarrow_1(T) = \lambda^\downarrow_2(T)$이면 (6)의 (iii)은 무엇을 말하는가?]
$n \ge 2$이고 $\lambda_1 = \lambda_2$이면 $u$에 직교하는 벡터에서도 $\langle Tx, x \rangle$의 최댓값이 $\lambda_1$입니다. 고유공간 $\operatorname{Ker}(T - \lambda_1 i)$의 차원이 $2$ 이상이라서 $u$에 직교하는 고유벡터가 그 안에 남아 있기 때문입니다. 고유벡터 하나를 떼도 가장 큰 고윳값은 그대로입니다.
:::

:::check[$T$의 고윳값이 $2, -5, 2$일 때(되풀이를 센 것) $\lambda^\downarrow_k(T)$, $\lambda^\uparrow_k(T)$와 $\lambda^\downarrow_k(-T)$는?]
$\lambda^\downarrow$는 $2, 2, -5$이고 $\lambda^\uparrow$는 $-5, 2, 2$입니다. $\lambda^\downarrow_k(-T) = -\lambda^\uparrow_k(T)$는 $5, -2, -2$입니다. (7)이 성립하는 가장 작은 $r$은 $5$로, 절댓값이 가장 큰 고윳값이 음수 쪽에 있습니다.
:::
