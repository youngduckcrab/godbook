---
title: 브라우어 고정점 정리의 따름정리
title_en: Consequences of the Brouwer Fixed Point Theorem
aliases: [성분의 합이 1 인 벡터의 집합의 고정점, 음이 아닌 행렬의 고유벡터, 전이행렬의 고정 확률벡터의 존재, 공 위의 벡터장의 영점, eigenvectors of nonnegative matrices, zeros of vector fields on a ball]
kind: corollary
proof: full
field: algebraic-topology
msc: ["55M20", "15B48", "60J10"]
level: undergrad
summary: 성분이 0 이상이고 합이 1 인 벡터 전체에서 자기 자신으로 가는 연속함수는 고정점을 갖는다. 그래서 성분이 0 이상인 정사각행렬은 성분이 0 이상인 고유벡터를, 모든 전이행렬은 고정 확률벡터를 갖는다. 닫힌 공에서 0 이 되지 않는 연속 벡터장은 경계의 어떤 점에서 똑바로 바깥을, 어떤 점에서 똑바로 안쪽을 향한다.
requires: [brouwer-fixed-point-theorem, retraction, open-ball, unit-sphere-in-rn, euclidean-metric-on-rn, subspace-topology, subspace-and-continuity, composition-of-continuous-maps, continuity-of-maps-into-rn, continuity-of-sum-and-product, continuity-in-metric-spaces, continuity-agrees-with-analysis, absolute-value, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, sum-over-a-finite-set, matrix, matrix-vector-product, matrix-product, transpose, eigenvalue-and-eigenvector, stochastic-matrix, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, linear-map]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.3절 Ergodic Markov Chains, 소절 Fixed Vectors, Definition 11.6, p.435; 11.3절 연습문제 8, p.443"
    checked: original
    note: "(3)의 고정 확률벡터에 관한 것이다. 출처의 Definition 11.6 은 wP = w 인 행벡터를 고정 행벡터라 한다. 반례 '고정 확률벡터가 여럿인 전이행렬' 은 연습문제 8 이 고정 확률벡터가 둘 이상인 3 × 3 전이행렬을 보이게 하는 것과 같은 발상이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절, Theorem 4.1.31, p.68"
    checked: original
    note: "이 항목이 쓰는 브라우어 고정점 정리이다."
  - ref: bjorner-brouwer
    loc: "1.2절, Theorem 1.4 의 (Br2)와 그 증명, p.8; 1장 연습문제 1, p.12"
    checked: original
    note: "(4)의 증명과 관계있다. 출처의 (Br2)는 연속함수 B^d → S^{d−1} 이 고정점을 갖는다는 것이다. (4)는 벡터장을 노름으로 나눈 함수와 그것에 −1 을 곱한 함수에 이것을 쓴 것이다. 연습문제 1 은 저은 커피의 평평한 표면에 속도가 0 인 점이 늘 있음을 보이게 한다. 벡터장의 영점을 묻는다는 점에서 (5)와 관계있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이다. $C(0, 1)$은 [[open-ball|열린 공]]에서 정한 $\mathbb{R}^n$의 닫힌 공 $\{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$이고, $\mathbb{S}^{n-1} \subseteq C(0, 1)$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 고정점은 [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]의 뜻이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|ℝⁿ 의 표준내적]]이다. 행렬은 [[matrix|행렬]]의 것, $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다.
$$
\begin{aligned}
\Delta = \{x \in \mathbb{R}^n :{} &\text{모든 } i \text{에서 } x_i \ge 0, \\
&x_1 + \cdots + x_n = 1\}
\end{aligned}
$$
로 둔다. $\Delta$는 이 항목 안에서만 쓰는 이름이다.

1. (성분의 합이 $1$인 벡터) $\varphi : \Delta \to \Delta$가 연속이면 $\varphi$는 고정점을 갖는다. 더 자세히, $\Delta \subseteq C(0, 1)$이고 $\Delta$는 [[retraction|수축사상]]의 뜻에서 $C(0, 1)$의 수축이다.
2. (성분이 $0$ 이상인 행렬) $A$가 모든 성분이 $0$ 이상인 $n \times n$ 행렬이라 하자.
   - (i) $Ax = \lambda x$인 $x \in \Delta$와 실수 $\lambda \ge 0$이 있다. $x \ne 0$이므로 $\lambda$는 $A$의 고윳값이고 $x$는 $\lambda$에 속하는 고유벡터이다.
   - (ii) $A$의 모든 열에 양수인 성분이 있고 $x \in \Delta$, $Ax = \lambda x$이면 $\lambda > 0$이다.
   - (iii) $A$의 모든 성분이 양수이고 $x \in \Delta$, $Ax = \lambda x$이면 $\lambda > 0$이고 $x$의 모든 성분은 양수이다.
3. (전이행렬) $r$이 자연수이고 $P$가 [[stochastic-matrix|확률벡터와 전이행렬]]의 뜻에서 $r \times r$ 전이행렬이면 $P$는 고정 확률벡터를 갖는다. 곧 $vP = v$인 확률벡터 $v$가 있다. 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이다. $P$가 정칙 연쇄이면 그 항목의 (3)에 의해, 에르고딕 연쇄이면 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 고정 확률벡터는 하나뿐이다. 여기서는 $P$에 다른 가정이 없고, 하나뿐이라는 것을 주장하지 않는다.
4. (공 위의 벡터장) $V : C(0, 1) \to \mathbb{R}^n$이 연속이고 모든 $x \in C(0, 1)$에서 $V(x) \ne 0$이면 다음이 성립한다.
   - (i) $V(x) = \lambda x$인 $x \in \mathbb{S}^{n-1}$과 $\lambda > 0$이 있다.
   - (ii) $V(y) = -\mu y$인 $y \in \mathbb{S}^{n-1}$과 $\mu > 0$이 있다.
5. (영점) $V : C(0, 1) \to \mathbb{R}^n$이 연속이고, 모든 $x \in \mathbb{S}^{n-1}$에서 $\langle V(x), x \rangle \ge 0$이거나 모든 $x \in \mathbb{S}^{n-1}$에서 $\langle V(x), x \rangle \le 0$이면, $V(x) = 0$인 $x \in C(0, 1)$이 있다.
:::

:::english
Let $n \ge 1$ be an integer, $C(0, 1) = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$ and $\mathbb{S}^{n-1} \subseteq C(0, 1)$ the unit sphere, with the topologies coming from the Euclidean metric. Put $\Delta = \{x \in \mathbb{R}^n : x_i \ge 0 \text{ for all } i,\ x_1 + \cdots + x_n = 1\}$; this name is used only in this entry.

1. (Vectors with coordinate sum $1$) Every continuous $\varphi : \Delta \to \Delta$ has a fixed point. In detail, $\Delta \subseteq C(0, 1)$, and $\Delta$ is a retract of $C(0, 1)$.
2. (Matrices with nonnegative entries) Let $A$ be an $n \times n$ matrix all of whose entries are $\ge 0$.
   - (i) There are $x \in \Delta$ and a real number $\lambda \ge 0$ with $Ax = \lambda x$. Since $x \ne 0$, $\lambda$ is an eigenvalue of $A$ and $x$ is an eigenvector belonging to $\lambda$.
   - (ii) If every column of $A$ has a positive entry and $x \in \Delta$, $Ax = \lambda x$, then $\lambda > 0$.
   - (iii) If all entries of $A$ are positive and $x \in \Delta$, $Ax = \lambda x$, then $\lambda > 0$ and all coordinates of $x$ are positive.
3. (Transition matrices) If $r$ is a natural number and $P$ is an $r \times r$ transition matrix, then $P$ has a fixed probability vector: there is a probability vector $v$ with $vP = v$. If $P$ is a regular chain, or an ergodic chain, the fixed probability vector is unique by the entries on fixed vectors of such chains. Here nothing more is assumed about $P$, and uniqueness is not claimed.
4. (Vector fields on the ball) Let $V : C(0, 1) \to \mathbb{R}^n$ be continuous with $V(x) \ne 0$ for all $x \in C(0, 1)$.
   - (i) There are $x \in \mathbb{S}^{n-1}$ and $\lambda > 0$ with $V(x) = \lambda x$.
   - (ii) There are $y \in \mathbb{S}^{n-1}$ and $\mu > 0$ with $V(y) = -\mu y$.
5. (Zeros) Let $V : C(0, 1) \to \mathbb{R}^n$ be continuous, and suppose that $\langle V(x), x \rangle \ge 0$ for all $x \in \mathbb{S}^{n-1}$, or that $\langle V(x), x \rangle \le 0$ for all $x \in \mathbb{S}^{n-1}$. Then $V(x) = 0$ for some $x \in C(0, 1)$.
:::

## 직관

고정점 정리를 쓰는 방법은 풀고 싶은 식을 $\varphi(x) = x$ 꼴로 고치는 것입니다. 이 항목은 그런 예를 모은 것입니다.

$Ax = \lambda x$는 $x$의 방향이 $A$로 바뀌지 않는다는 말입니다. 성분이 $0$ 이상이고 영벡터가 아닌 벡터의 방향은 성분의 합이 $1$인 벡터 하나로 나타낼 수 있으므로, $Ax$를 그 성분의 합으로 나누는 함수의 고정점이 고유벡터가 됩니다. 성분이 $0$ 이상이라는 가정은 $Ax$의 성분이 다시 $0$ 이상이 되어 나눈 벡터가 $\Delta$로 돌아오는 데 쓰입니다. 전이행렬에서는 성분의 합이 그대로이므로 나눌 필요도 없습니다.

(4)에서 $V(x)$를 점 $x$에 붙인 화살표로 그리면, 구면의 점 $x$에서 $x$의 방향은 공의 바깥을 똑바로 향하는 방향입니다. 화살표가 어디서도 사라지지 않으면 구면의 어떤 점에서는 화살표가 똑바로 바깥을, 어떤 점에서는 똑바로 안쪽을 향합니다. (5)는 이것을 뒤집어 읽은 것입니다. 구면의 어느 점에서도 화살표가 안쪽으로 기울지 않거나 어느 점에서도 바깥쪽으로 기울지 않으면, 화살표는 공 어디에선가 사라집니다.

## 증명

:::idea
(1)은 공을 $\Delta$로 줄이는 수축사상을 식으로 적고 [[brouwer-fixed-point-theorem|브라우어 고정점 정리]]의 (3)을 쓴다. (2)와 (3)은 (1)의 $\varphi$를 정하는 것이고, (4)는 $V$를 노름으로 나눈 함수를 공에서 공으로의 함수로 본다.
:::

:::hint
(1)의 수축사상을 만들 때, 음수인 성분을 $0$으로 바꾼 뒤 성분의 합이 $1$보다 크면 합으로 나누고, 작으면 모자란 만큼을 $n$개의 성분에 똑같이 나누어 준다.
:::

:::proof
$z \in \mathbb{R}^n$에 대하여 $\sigma(z) = z_1 + \cdots + z_n$으로 두자. $c = (1, \dots, 1)$이면 $\sigma(z) = \langle z, c \rangle$이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $\sigma : \mathbb{R}^n \to \mathbb{R}$는 연속이고, 모든 실수 $\alpha$에서 $\sigma(\alpha z) = \alpha\sigma(z)$이다.

**(1)** $x \in \Delta$이면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 모든 $i$에서 $0 \le x_i \le 1$이고, 따라서 $x_i^2 \le x_i$이다. 더하면 $\lVert x \rVert^2 \le \sigma(x) = 1$이고, [[norm-in-inner-product-space|내적공간의 노름]]의 (2)에 의해 $\lVert x \rVert \le 1$이므로 $x \in C(0, 1)$이다.

실수 $a$에 대하여 $\max\{a, 0\} = \tfrac{1}{2}(a + |a|)$이므로([[absolute-value|절댓값]]의 (1)) $a$를 $\max\{a, 0\}$으로 보내는 함수 $\mathbb{R} \to \mathbb{R}$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)과 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 연속이다. $x \in \mathbb{R}^n$에 대하여 $u(x) \in \mathbb{R}^n$을 $i$번째 성분이 $\max\{x_i, 0\}$인 원소라 하고 $s(x) = \sigma(u(x)) \ge 0$으로 둔다.
$$
\begin{aligned}
&q(x)_i = \\
&\quad \frac{\max\{x_i, 0\} + \tfrac{1}{n}\max\{1 - s(x), 0\}}{1 + \max\{s(x) - 1, 0\}}
\end{aligned}
$$
로 $q(x) \in \mathbb{R}^n$을 정한다. 분모는 $1$ 이상이다. 좌표 함수와 $\sigma$가 연속이므로 분자와 분모는 $x$의 연속함수이고(ℝᵐ 값 함수의 연속의 (1), (2), (4)의 (i)와 [[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)), $0$이 아닌 실수를 역수로 보내는 함수도 연속함수의 합·곱·몫의 (3)과 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 연속이므로 $q : \mathbb{R}^n \to \mathbb{R}^n$은 연속이다.

$q(x)$의 성분은 $0$ 이상이다. 분자를 $i = 1, \dots, n$에서 더하면 $s(x) + \max\{1 - s(x), 0\}$이고, 이것은 $s(x) \ge 1$이면 $s(x)$, $s(x) < 1$이면 $1$이다. 분모도 각각 $s(x)$와 $1$이므로 $\sigma(q(x)) = 1$이다. 따라서 $q(x) \in \Delta$이다. $x \in \Delta$이면 $u(x) = x$이고 $s(x) = 1$이므로 $q(x) = x$이다. $q$를 $C(0, 1)$로 제한해 $\Delta$로의 함수로 본 것은 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 (3)의 (i)에 의해 연속이므로 $C(0, 1)$에서 $\Delta$로의 수축사상이다. 이제 브라우어 고정점 정리의 (3)에서 $X = C(0, 1)$, $A = \Delta$로 두면 된다.

**(2)** 행렬과 벡터의 곱의 (1)에 의해 $(Ax)_j = a_{j,1}x_1 + \cdots + a_{j,n}x_n$이므로, $x \in \Delta$이면 $Ax$의 성분은 $0$ 이상이고 $\sigma(Ax) \ge 0$이다. $x \in \Delta$이고 $Ax = \lambda x$이면
$$
\sigma(Ax) = \lambda\sigma(x) = \lambda
$$
이다.

(i) $Ax = 0$인 $x \in \Delta$가 있으면 $\lambda = 0$으로 두면 된다. 그런 $x$가 없다고 하자. $x \in \Delta$이면 $Ax$의 성분은 $0$ 이상이고 그 가운데 양수가 있으므로 $\sigma(Ax) > 0$이고, $\varphi(x) = \sigma(Ax)^{-1}Ax$의 성분은 $0$ 이상이며 $\sigma(\varphi(x)) = 1$이다. $x$를 $Ax$로 보내는 함수는 [[linear-map|선형사상]]이라 ℝᵐ 값 함수의 연속의 (4)의 (iii)에 의해 연속이고, 그 (3)에 의해 $\varphi : \Delta \to \Delta$는 연속이다. (1)에 의해 $\varphi(x) = x$인 $x \in \Delta$가 있고, $\lambda = \sigma(Ax) > 0$으로 두면 $Ax = \lambda x$이다. $\sigma(x) = 1$이므로 $x \ne 0$이고, 고윳값과 고유벡터의 정의에 의해 마지막 말이 따른다.

(ii) $\sigma(x) = 1$이므로 $x_k > 0$인 $k$가 있고, 가정에 의해 $a_{j,k} > 0$인 $j$가 있다. $(Ax)_j \ge a_{j,k}x_k > 0$이므로 $\lambda = \sigma(Ax) > 0$이다.

(iii) 모든 열에 양수인 성분이 있으므로 (ii)에 의해 $\lambda > 0$이다. $x_k > 0$인 $k$를 (ii)에서와 같이 잡으면 모든 $j$에서 $\lambda x_j = (Ax)_j \ge a_{j,k}x_k > 0$이므로 $x_j > 0$이다.

**(3)** $n = r$로 둔다. $x \in \mathbb{R}^r$에 대하여 $j$번째 성분이 $x_j$인 $1 \times r$ 행렬을 $x'$으로 쓰면, $x \in \Delta$인 것은 정확히 $x'$이 확률벡터일 때이다. [[matrix-product|행렬의 곱]]의 정의에 의해 $(x'P)_j$는 $k$번째 항이 $x_k p_{k,j}$인 합이고, 이것은 [[transpose|전치행렬]] $P^T$와 $x$의 곱의 $j$번째 성분 $(P^T x)_j$와 같다. $x \in \Delta$이면 [[stochastic-matrix|확률벡터와 전이행렬]]의 (3)에 의해 $x'P$는 확률벡터이므로 $P^T x \in \Delta$이다. $x$를 $P^T x$로 보내는 함수 $\Delta \to \Delta$는 (2)에서와 같이 연속이므로 (1)에 의해 $P^T x = x$인 $x \in \Delta$가 있다. $v = x'$은 확률벡터이고 $vP = v$이다. 정칙 연쇄와 에르고딕 연쇄에 관한 말은 인용한 두 항목이 진술한다.

**(4)** $\rho$를 단위구면의 (2)의 연속함수 $\mathbb{R}^n - \{0\} \to \mathbb{S}^{n-1}$이라 하자. $V$의 값이 $0$이 아니므로 $x$를 $\rho(V(x))$로 보내는 함수 $C(0, 1) \to \mathbb{S}^{n-1}$은 연속이고, 이것을 $C(0, 1)$로의 함수로 보면 브라우어 고정점 정리의 (1)에 의해 $\rho(V(x)) = x$인 $x \in C(0, 1)$이 있다. 왼쪽이 $\mathbb{S}^{n-1}$의 원소이므로 $x \in \mathbb{S}^{n-1}$이고, $\lambda = \lVert V(x) \rVert > 0$으로 두면 $V(x) = \lambda x$이다. 이것이 (i)이다. $-V$도 연속이고 $0$이 되지 않으므로 (i)을 $-V$에 쓰면 $-V(y) = \mu y$인 $y \in \mathbb{S}^{n-1}$과 $\mu > 0$이 있다. 이것이 (ii)이다.

**(5)** $V$가 $0$이 되는 점이 없다고 하자. (4)의 $x$, $\lambda$와 $y$, $\mu$에서
$$
\begin{aligned}
\langle V(x), x \rangle &= \lambda\langle x, x \rangle = \lambda > 0, \\
\langle V(y), y \rangle &= -\mu\langle y, y \rangle = -\mu < 0
\end{aligned}
$$
이므로 두 가정 가운데 어느 것도 성립하지 않는다.
:::

## 예시와 반례

:::example[성분이 모두 양수인 $2 \times 2$ 행렬]
$A$의 첫째 행이 $(1, 2)$, 둘째 행이 $(3, 2)$라 하자. $x = \bigl(\tfrac{2}{5}, \tfrac{3}{5}\bigr) \in \Delta$에서
$$
Ax = \bigl(\tfrac{8}{5}, \tfrac{12}{5}\bigr) = 4x
$$
이다. $\lambda = 4$는 $Ax$의 성분의 합이고, $x$의 성분은 (2)의 (iii)이 말하는 대로 모두 양수이다. $A$의 다른 고윳값은 $-1$이고 그 고유벡터는 $(1, -1)$의 $0$이 아닌 실수배이다($A(1, -1) = (-1, 1)$). 이 벡터들의 두 성분은 부호가 달라 $\Delta$에 들지 않는다.
:::

:::counterexample[양수인 성분이 없는 열이 있는 행렬]
$A$의 첫째 행이 $(0, 1)$, 둘째 행이 $(0, 0)$이라 하자. $Ax = (x_2, 0)$이므로 $x \in \Delta$이고 $Ax = \lambda x$이면 $\lambda x_2 = 0$이고 $\lambda x_1 = x_2$이다. $x_2 \ne 0$이면 $\lambda = 0$이고 $x_2 = 0$이 되어 어긋나므로 $x_2 = 0$, $x = e_1$이고 $\lambda = 0$이다. 이 $A$에서 (2)의 (i)이 주는 고윳값은 $0$뿐이다. 첫째 열에 양수인 성분이 없어 (ii)의 가정이 성립하지 않는다.
:::

:::counterexample[고정 확률벡터가 여럿인 전이행렬]
세 행이 차례로 $(0, 1, 0)$, $(1, 0, 0)$, $(0, 0, 1)$인 $3 \times 3$ 전이행렬 $P$에서 $vP = (v_2, v_1, v_3)$이다. 따라서 고정 확률벡터는 $0 \le s \le 1$인 실수 $s$에 대한
$$
v = \bigl(\tfrac{s}{2}, \tfrac{s}{2}, 1 - s\bigr)
$$
전체이다. (3)의 고정 확률벡터가 하나뿐이라는 것은 일반적으로 성립하지 않는다.
:::

## 확인 질문

:::check[(2)의 (iii)에서 "모든 성분이 양수"를 (ii)의 가정으로 바꾸면 $x$의 성분이 모두 양수라는 결론이 남는가?]
남지 않는다. $A = I_2$이면 모든 열에 양수인 성분이 있고 $e_1 = (1, 0) \in \Delta$에서 $Ae_1 = e_1$이지만 $e_1$의 둘째 성분은 $0$이다. (iii)의 증명은 $x_k > 0$인 $k$ 하나로 모든 $j$에서 $a_{j,k} > 0$이라는 것을 쓰는데, (ii)의 가정은 어떤 $j$에서만 그렇다고 말한다.
:::

:::check[$F : C(0, 1) \to \mathbb{R}^n$이 연속이고 모든 $x \in \mathbb{S}^{n-1}$에서 $\lVert F(x) - x \rVert \le 1$이면 $F(x) = 0$인 점이 있는가?]
있다. $x \in \mathbb{S}^{n-1}$이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\langle F(x), x \rangle &= \langle F(x) - x, x \rangle + 1 \\
&\ge -\lVert F(x) - x \rVert + 1 \ge 0
\end{aligned}
$$
이므로 (5)를 쓸 수 있다. 상수 $1$은 더 큰 수로 바꿀 수 없다. $\varepsilon > 0$이고 $F$가 모든 값이 $\varepsilon e_1$인 상수함수이면 $\lVert F(x) - x \rVert \le 1 + \varepsilon$이지만 $F$는 $0$이 되지 않는다.
:::
