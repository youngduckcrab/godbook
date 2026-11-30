---
title: 정규사상의 고유벡터
title_en: Eigenvectors of Normal Maps
aliases: [정규사상의 고유벡터, 정규행렬의 고유벡터, eigenvectors of a normal operator, eigenvectors of normal matrices]
kind: theorem
field: linear-algebra
msc: ["15A18", "47B15"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 정규사상 T 에서 Tv = λv 인 것은 정확히 T*v = λ̄v 인 것과 같다. 그래서 T 의 고유벡터는 T* 의 고유벡터이고, 서로 다른 고윳값에 속하는 고유벡터는 직교하며, 고유공간은 T 와 T* 에 대하여 불변이다. 고유벡터 v 가 생성하는 직선의 직교 여공간은 T 와 T* 에 대하여 불변이고 차원이 하나 작으며, T 를 그것으로 제한한 사상은 다시 정규이다.
requires: [complex-conjugate, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, complex-eigenvalue-examples, complex-inner-product-space, standard-complex-inner-product, orthogonality-in-complex-inner-product-space, complex-orthogonal-complement, conjugate-transpose, complex-adjoint-map, invariant-subspace-and-complex-adjoint, normal-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "5장 6절 연습문제 6.1, p.150, 6.7 c), d), 6.9 의 힌트, p.151. 6장 2절 Spectral theorem for self-adjoint and normal operators 의 Proposition 2.3 과 그 증명, p.167; Theorem 2.4 와 Remark, p.167; 2절 연습문제 2.4, p.169"
    checked: original
    note: "(1)의 한 경우는 출처 5장 연습문제 6.9 b) 의 힌트(p.151)가 3 × 3 직교행렬 U 의 고유벡터 v₁ 이 U* 의 고유벡터이기도 하다는 것을 '(why?)' 로 독자에게 묻는 것이다. (2)는 출처 6장 Proposition 2.3(p.167)이 자기수반 연산자에 대해 서로 다른 고윳값의 고유벡터가 직교한다고 보이는 계산을 정규사상으로 옮긴 것이고, 출처의 계산은 고윳값이 실수라는 것을 쓰는 자리에서 이 항목은 (1)의 T*v = μ̄v 를 쓴다. 출처 Theorem 2.4(p.167)는 정규 연산자가 고유벡터로 된 정규직교 기저를 갖는다고 진술하고 그 증명(p.168)은 슈어 삼각화와 '위삼각인 정규행렬은 대각행렬'로 한다. 이 항목의 (3)은 그 정리를 고유벡터 하나와 그 직교 여공간으로 차원을 하나씩 줄여 가는 길에 쓰도록 적은 것이다. 예시 '3 × 3 정규행렬에서 고유벡터 하나를 떼어 내기'는 출처 5장 연습문제 6.9 b)(p.151)와 그 힌트가 고유벡터 v₁ 을 첫 기저 벡터로 두어 행렬을 1 × 1 블록과 회전 꼴의 2 × 2 블록으로 나누는 것과 같은 발상이고, 그 A₀ 은 출처 5장 연습문제 6.7 c), d)(p.151)의 왼쪽 행렬 (0 1 0; −1 0 0; 0 0 1) 과 같이 왼쪽 위에 회전 꼴의 2 × 2 블록, 오른쪽 아래에 실수 하나를 둔 3 × 3 실행렬이다. 확인 질문 '$2 \\times 2$ 정규행렬 $A$가 $(1, 1)$을 고유벡터로 갖고 다른 고윳값도 가지면, 그 고윳값에 속하는 고유벡터는 어떤 꼴인가?'의 두 방향 (1, 1), (1, −1) 은 출처 5장 연습문제 6.1(p.150)의 첫째 행렬 (1 2; 2 1) 과 6장 연습문제 2.4(p.169)의 행렬 (3 2; 2 3) 을 직교 대각화할 때 나오는 고유벡터의 방향이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 유니터리·정규 판정 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$가 [[normal-map|정규사상과 정규행렬]]의 뜻에서 정규라 하자. 읽는 약속은 복소 내적공간의 것이다. $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 고윳값, 고유벡터, 고유공간, $T - \lambda i_V$는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], 직교 여공간 $S^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다. $V$의 부분공간은 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 본다.

1. ($T$와 $T^*$의 고유벡터) 모든 $v \in V$와 $\lambda \in \mathbb{C}$에서, $Tv = \lambda v$인 것은 정확히 $T^* v = \overline{\lambda}\, v$일 때이다. 따라서 $\operatorname{Ker}(T - \lambda i_V) = \operatorname{Ker}(T^* - \overline{\lambda}\, i_V)$이고, $v$가 $\lambda$에 속하는 $T$의 고유벡터인 것은 정확히 $v$가 $\overline{\lambda}$에 속하는 $T^*$의 고유벡터일 때이며, $\lambda$가 $T$의 고윳값인 것은 정확히 $\overline{\lambda}$가 $T^*$의 고윳값일 때이다.
2. (고유공간의 직교) $\lambda, \mu \in \mathbb{C}$이고 $\lambda \ne \mu$이면 $\operatorname{Ker}(T - \lambda i_V) \subseteq \operatorname{Ker}(T - \mu i_V)^\perp$이다. 곧 모든 $u \in \operatorname{Ker}(T - \lambda i_V)$와 $w \in \operatorname{Ker}(T - \mu i_V)$에서 $\langle u, w \rangle = 0$이다. 특히 서로 다른 고윳값에 속하는 $T$의 두 고유벡터는 직교한다.
3. (고유벡터의 직교 여공간) $v$가 $T$의 고유벡터이고 $L = \operatorname{span}_{\mathbb{C}}(v)$라 하자. 그러면 $L$과 $L^\perp$는 둘 다 $T$-불변이고 $T^*$-불변이며, $\dim_{\mathbb{C}} L^\perp = \dim_{\mathbb{C}} V - 1$이다. 또 $L^\perp$는 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고, $T|_{L^\perp} \in L(L^\perp, L^\perp)$의 수반사상은 $T^*|_{L^\perp}$이며, $T|_{L^\perp}$는 정규이다.
4. (고유공간의 불변성) 모든 $\lambda \in \mathbb{C}$에서 고유공간 $\operatorname{Ker}(T - \lambda i_V)$는 $T$-불변이고 $T^*$-불변이다.
:::

:::english
Let $V$ be a complex inner product space finite-dimensional over $\mathbb{C}$ in the sense of dimension over a field, and let $T \in L(V, V)$ be normal in the sense of normal maps and normal matrices. The reading convention is that of complex inner product spaces. $T^*$ is the adjoint between complex inner product spaces; eigenvalues, eigenvectors, eigenspaces and $T - \lambda i_V$ are those of eigenvalues over a field; the span $\operatorname{span}_{\mathbb{C}}$ is that of span and independence over a field; $T$-invariant subspaces and restrictions $T|_E$ are those of invariant subspaces over a field; the orthogonal complement $S^\perp$ is that of complex inner product spaces. Subspaces of $V$ are regarded as complex inner product spaces with the inner product of item (5) of complex inner product spaces.

1. (Eigenvectors of $T$ and $T^*$) For all $v \in V$ and $\lambda \in \mathbb{C}$, $Tv = \lambda v$ exactly when $T^* v = \overline{\lambda}\, v$. Hence $\operatorname{Ker}(T - \lambda i_V) = \operatorname{Ker}(T^* - \overline{\lambda}\, i_V)$; $v$ is an eigenvector of $T$ belonging to $\lambda$ exactly when $v$ is an eigenvector of $T^*$ belonging to $\overline{\lambda}$; and $\lambda$ is an eigenvalue of $T$ exactly when $\overline{\lambda}$ is an eigenvalue of $T^*$.
2. (Orthogonality of eigenspaces) If $\lambda, \mu \in \mathbb{C}$ and $\lambda \ne \mu$, then $\operatorname{Ker}(T - \lambda i_V) \subseteq \operatorname{Ker}(T - \mu i_V)^\perp$; that is, $\langle u, w \rangle = 0$ for all $u \in \operatorname{Ker}(T - \lambda i_V)$ and $w \in \operatorname{Ker}(T - \mu i_V)$. In particular, two eigenvectors of $T$ belonging to different eigenvalues are orthogonal.
3. (Orthogonal complement of an eigenvector) Let $v$ be an eigenvector of $T$ and $L = \operatorname{span}_{\mathbb{C}}(v)$. Then $L$ and $L^\perp$ are both $T$-invariant and $T^*$-invariant, and $\dim_{\mathbb{C}} L^\perp = \dim_{\mathbb{C}} V - 1$. Moreover, $L^\perp$ is a complex inner product space finite-dimensional over $\mathbb{C}$, the adjoint of $T|_{L^\perp} \in L(L^\perp, L^\perp)$ is $T^*|_{L^\perp}$, and $T|_{L^\perp}$ is normal.
4. (Invariance of eigenspaces) For every $\lambda \in \mathbb{C}$, the eigenspace $\operatorname{Ker}(T - \lambda i_V)$ is $T$-invariant and $T^*$-invariant.
:::

## 직관

정규사상에서는 $T$와 $T^*$가 같은 고유벡터를 나눠 갖고, 고윳값은 서로 켤레입니다((1)). 까닭은 [[normal-map|정규사상과 정규행렬]]의 (2)와 (3)에 있습니다. $T - \lambda i_V$가 다시 정규이므로 모든 $v$에서 $\lVert (T - \lambda i_V)v \rVert = \lVert (T^* - \overline{\lambda}\, i_V)v \rVert$이고, 한쪽이 $0$이면 다른 쪽도 $0$입니다. 비유하면 정규사상과 그 수반사상은 같은 축들을 따라 늘이고 돌리는 한 쌍이고, 돌리는 방향만 서로 반대입니다.

고유벡터를 나눠 가지면 직교가 따라옵니다((2)). $Tu = \lambda u$, $Tw = \mu w$이면 $\langle Tu, w \rangle$를 한 번은 $\lambda \langle u, w \rangle$로, 한 번은 $\langle u, T^* w \rangle = \langle u, \overline{\mu} w \rangle = \mu \langle u, w \rangle$로 계산할 수 있어서, $\lambda \ne \mu$이면 $\langle u, w \rangle = 0$이어야 합니다. 정규가 아닌 사상에서는 $T^* w$가 $w$의 배수가 아닐 수 있어 이 계산이 막힙니다(아래 반례).

(3)은 고유벡터 하나를 떼어 내고 나머지 공간으로 내려가는 발판입니다. 고유벡터 $v$가 $T^*$의 고유벡터이기도 하므로, 5단원의 [[invariant-subspace-and-complex-adjoint|불변 부분공간과 수반사상]]의 (4)에 의해 $v$와 직교하는 벡터 전체가 $T$와 $T^*$ 모두에 대하여 불변이고, 그 위에서도 $T$는 정규입니다. 차원이 하나 작은 공간에서 같은 일을 되풀이할 수 있습니다.

## 증명

:::idea
$T - \lambda i_V$가 정규이고 그 수반사상이 $T^* - \overline{\lambda}\, i_V$라는 것과, 정규사상의 핵이 그 수반사상의 핵과 같다는 것을 합치면 (1)이 나온다. 나머지는 (1)을 내적 계산과 불변 부분공간의 성질에 넣은 것이다.
:::

:::hint
$(T - \lambda i_V)v = 0_V$와 $(T^* - \overline{\lambda}\, i_V)v = 0_V$를 각각 핵의 원소라는 말로 바꿔 보세요.
:::

:::hint
(3)에서 $T|_{L^\perp}$가 정규라는 것은 $L^\perp$의 원소 $x$마다 $T^*(Tx)$와 $T(T^* x)$를 비교하면 됩니다.
:::

:::proof
아래에서 "정규의 ($n$)"은 [[normal-map|정규사상과 정규행렬]], "고윳값의 ($n$)"은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], "불변의 ($n$)"은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 번호이다.

**(1)의 증명.** $\lambda \in \mathbb{C}$라 하자. 정규의 (3)에 의해 $P = T - \lambda i_V$는 정규이고 $P^* = T^* - \overline{\lambda}\, i_V$이다. 정규의 (4)를 $P$에 쓰면 $\operatorname{Ker} P = \operatorname{Ker} P^*$이고, 이것이 첫째 등식이다. 고윳값의 (1)의 (i)을 $T$와 $T^*$에 쓰면 모든 $v$에서 $Pv = Tv - \lambda v$이고 $P^* v = T^* v - \overline{\lambda} v$이다. 따라서 [[vector-space-over-a-field|체 위의 벡터공간]]에서 $Tv - \lambda v = 0_V$인 것은 정확히 $Tv = \lambda v$일 때이므로, $Tv = \lambda v$인 것은 정확히 $v \in \operatorname{Ker} P$일 때이고, 같은 까닭으로 $T^* v = \overline{\lambda} v$인 것은 정확히 $v \in \operatorname{Ker} P^*$일 때이다. 두 핵이 같으므로 첫 문장이 성립한다.

고유벡터의 정의에 의해 $v$가 $\lambda$에 속하는 $T$의 고유벡터인 것은 정확히 $Tv = \lambda v$이고 $v \ne 0_V$일 때이고, $v$가 $\overline{\lambda}$에 속하는 $T^*$의 고유벡터인 것은 정확히 $T^* v = \overline{\lambda} v$이고 $v \ne 0_V$일 때이다. 첫 문장에 의해 두 조건은 같다. 고윳값은 그 고윳값에 속하는 고유벡터가 있는 것이므로 마지막 문장도 성립한다.

**(2)의 증명.** $u \in \operatorname{Ker}(T - \lambda i_V)$이고 $w \in \operatorname{Ker}(T - \mu i_V)$라 하자. 고윳값의 (1)의 (i)에 의해 $Tu = \lambda u$이고 $Tw = \mu w$이며, (1)에 의해 $T^* w = \overline{\mu}\, w$이다. [[complex-inner-product-space|복소 내적공간]]의 (1)과 수반사상의 정의, 그리고 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{\overline{\mu}} = \mu$에 의해
$$
\begin{aligned}
\lambda \langle u, w \rangle &= \langle Tu, w \rangle = \langle u, T^* w \rangle \\
&= \langle u, \overline{\mu}\, w \rangle = \mu \langle u, w \rangle
\end{aligned}
$$
이다. 따라서 $(\lambda - \mu)\langle u, w \rangle = 0$이고 $\lambda - \mu \ne 0$이므로 체 $\mathbb{C}$에서 $\langle u, w \rangle = 0$이다. [[complex-orthogonal-complement|직교 여공간]]의 정의에 의해 이것은 $u \in \operatorname{Ker}(T - \mu i_V)^\perp$라는 뜻이다. 두 고유벡터가 각각 $\lambda$와 $\mu$에 속하면 고윳값의 (1)의 (i)에 의해 그 고유공간의 원소이므로 직교한다([[orthogonality-in-complex-inner-product-space|직교]]의 정의).

**(3)의 증명.** $v$가 $\lambda$에 속하는 $T$의 고유벡터라 하자. (1)에 의해 $v$는 $\overline{\lambda}$에 속하는 $T^*$의 고유벡터이다. 따라서 [[invariant-subspace-and-complex-adjoint|불변 부분공간과 수반사상]]의 (4)에 의해 $L$과 $L^\perp$는 둘 다 $T$-불변이고 $T^*$-불변이며, $\dim_{\mathbb{C}} L^\perp = \dim_{\mathbb{C}} V - 1$이고 $L^\perp$에서 $(T|_{L^\perp})^* = T^*|_{L^\perp}$이다. 같은 항목의 (2)를 $E = L^\perp$에 쓰면 $L^\perp$는 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고, 불변의 (3)의 (i)에 의해 $T|_{L^\perp}$와 $T^*|_{L^\perp}$는 $L(L^\perp, L^\perp)$의 원소이다.

$x \in L^\perp$라 하자. 제한한 사상의 정의에 의해 $T|_{L^\perp} x = Tx$이고 $T^*|_{L^\perp} x = T^* x$이며, $L^\perp$가 두 사상에 대하여 불변이므로 $Tx$, $T^* x$는 $L^\perp$의 원소이다. 따라서
$$
\begin{aligned}
&(T^*|_{L^\perp} \circ T|_{L^\perp}) x \\
&\quad = T^*(Tx) = (T^* \circ T) x, \\
&(T|_{L^\perp} \circ T^*|_{L^\perp}) x \\
&\quad = T(T^* x) = (T \circ T^*) x
\end{aligned}
$$
이고, $T$가 정규이므로 두 값은 같다. 모든 $x \in L^\perp$에서 값이 같으므로 두 합성은 같은 함수이고, $(T|_{L^\perp})^* = T^*|_{L^\perp}$이므로 $T|_{L^\perp}$는 정규이다.

**(4)의 증명.** $E = \operatorname{Ker}(T - \lambda i_V)$는 불변의 (1)의 (iii)에 의해 $T$-불변이다. $x \in E$이면 (1)에 의해 $T^* x = \overline{\lambda}\, x$이고, 고윳값의 (1)의 (i)에 의해 $E$는 부분공간이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 부분공간의 정의에 의해 $\overline{\lambda}\, x \in E$이다. 따라서 $E$는 $T^*$-불변이다. $\blacksquare$
:::

## 예시와 반례

:::example[3 × 3 정규행렬에서 고유벡터 하나를 떼어 내기]
실행렬 $A_0 = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 2 \end{pmatrix}$에서 $A_0^T A_0$와 $A_0 A_0^T$는 둘 다 $\operatorname{diag}(1, 1, 4)$이므로 [[normal-map|정규사상과 정규행렬]]의 (8)에 의해 $A = \iota(A_0)$는 정규이고, 그 (6)에 의해 $T = T_A$는 정규입니다. $Ae_3 = 2e_3$이므로 $e_3$은 $2$에 속하는 고유벡터이고, [[conjugate-transpose|켤레전치]]의 (6)에 의해 $A^* = \iota(A_0^T)$이므로 (1)대로 $A^* e_3$은 $A_0^T$의 셋째 열을 옮긴 $2e_3$입니다. $L = \operatorname{span}_{\mathbb{C}}(e_3)$이면 $L^\perp$는 셋째 값이 $0$인 벡터 전체이고, (3)대로 $T$는 $L^\perp$를 $L^\perp$로 보냅니다. $A(z_1, z_2, 0) = (-z_2, z_1, 0)$이기 때문입니다. $L^\perp$의 정규직교 기저 $e_1, e_2$에 관한 $T|_{L^\perp}$의 행렬은 [[complex-eigenvalue-examples|복소 고윳값의 예]]의 (1)의 $\iota(J)$이고, 그 고유벡터 $(1, -i)$, $(1, i)$에 $0$을 셋째 값으로 붙인 $(1, -i, 0)$, $(1, i, 0)$이 $A$의 고유벡터입니다. 두 벡터는 $\langle (1, -i, 0), (1, i, 0) \rangle = 1 + (-i)(-i) = 0$으로 (2)대로 직교합니다.
:::

:::counterexample[정규가 아닌 행렬의 고유벡터와 수반]
$K = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 [[conjugate-transpose|켤레전치]]의 (1)에 의해 $K^* = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이고 $K^* K = \operatorname{diag}(0, 1)$, $K K^* = \operatorname{diag}(1, 0)$이어서 $K$는 정규가 아닙니다. $Ke_1 = 0 = 0 \cdot e_1$이므로 $e_1$은 $0$에 속하는 $K$의 고유벡터이지만, $K^* e_1 = e_2$는 $\overline{0}\, e_1 = 0$이 아닙니다. 그래서 정규라는 가정이 없으면 (1)이 성립하지 않을 수 있습니다. 실제로 $\operatorname{span}_{\mathbb{C}}(e_1)^\perp = \operatorname{span}_{\mathbb{C}}(e_2)$인데 $Ke_2 = e_1$이므로 이 직교 여공간은 $K$-불변이 아니고, (3)도 이 $K$에서는 성립하지 않습니다.
:::

## 확인 질문

:::check[정규사상 $T$의 고윳값이 $i$와 $2$뿐이면 $T^*$의 고윳값은 무엇인가?]
(1)에 의해 $\mu$가 $T^*$의 고윳값인 것은 정확히 $\overline{\mu}$가 $T$의 고윳값일 때입니다([[normal-map|정규사상]]의 (1)의 (iv)에 의해 $T^*$도 정규이고 $(T^*)^* = T$이므로, (1)을 $T^*$에 써도 됩니다). $\overline{\mu} = i$이면 $\mu = -i$이고 $\overline{\mu} = 2$이면 $\mu = 2$이므로, $T^*$의 고윳값은 $-i$와 $2$뿐입니다.
:::

:::check[$2 \times 2$ 정규행렬 $A$가 $(1, 1)$을 고유벡터로 갖고 다른 고윳값도 가지면, 그 고윳값에 속하는 고유벡터는 어떤 꼴인가?]
(2)에 의해 다른 고윳값에 속하는 고유벡터 $z = (z_1, z_2)$는 $(1, 1)$과 직교하므로 $\langle z, (1, 1) \rangle = z_1 + z_2 = 0$, 곧 $z = z_1 (1, -1)$입니다. 고유벡터는 $0$이 아니므로 $z_1 \ne 0$이고, 그 고유벡터는 $(1, -1)$의 $0$이 아닌 복소수배입니다.
:::
