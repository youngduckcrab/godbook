---
title: 불변 부분공간과 수반사상
title_en: Invariant Subspaces and the Adjoint
aliases: [불변 부분공간의 직교 여공간, 수반사상과 불변 부분공간, invariant subspace and adjoint, orthogonal complement of an invariant subspace]
kind: proposition
field: linear-algebra
msc: ["15A04", "47A15"]
level: undergrad
summary: 유한차원 복소 내적공간 위의 ℂ-선형사상 T 에 대하여, 부분공간 E 가 T-불변인 것은 정확히 E 의 직교 여공간이 T*-불변일 때이다. E 가 T 와 T* 에 대하여 둘 다 불변이면 E 로 제한한 T 의 수반사상은 T* 를 E 로 제한한 것이다. T* 의 고유벡터의 직교 여공간은 T-불변이고 차원이 하나 작으며, 자기수반사상의 불변 부분공간의 직교 여공간은 다시 불변이고 제한한 사상도 자기수반이다.
requires: [complex-conjugate, span-and-independence-over-a-field, dimension-over-a-field, standard-complex-inner-product, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-complement, conjugate-transpose, complex-adjoint-map, complex-self-adjoint-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 9장 3절 3.1 Invariant subspaces 의 정의와 제한 A|_E, p.259. 6장 1절 Theorem 1.1 과 그 증명, pp.163–164, 그 뒤의 첫 Remark, p.164. 5장 6절 연습문제 6.9 의 힌트, p.151. 6장 5절 Structure of orthogonal matrices 의 Theorem 5.1(p.187)의 증명, pp.188–189
    checked: original
    note: "T-불변 부분공간과 제한한 사상의 정의는 체 위의 불변 부분공간 항목의 것이고, 출처 9장 3.1절(p.259)의 'A-invariant' 와 'restriction A|_E' 와 같다. 출처 6장 Theorem 1.1(슈어, p.163)의 증명(p.164)은 A 의 고유벡터 u₁ 의 직교 여공간 E = u₁^⊥ 를 쓰고, 바로 뒤의 Remark 가 'E 는 A-불변이 아닐 수 있다', 'AE ⊂ E 인 것은 첫째 행의 λ₁ 오른쪽 성분이 모두 0 일 때' 라고 적는다. (3)은 이 자리에 A 대신 A* 의 고유벡터를 쓰면 그 직교 여공간이 A-불변이 된다는 것이다. 출처 연습문제 6.9(p.151)의 힌트는 3 × 3 직교행렬 U 의 고유벡터 v₁ 이 'U* 의 고유벡터이기도 하다(왜?)'를 써서 첫째 행의 나머지 성분이 0 이라고 보이라고 하고, 출처 Theorem 5.1 의 증명(p.189)은 U Eλ = Eλ 에서 U*Eλ = U⁻¹Eλ = Eλ 를 얻어 블록 대각 꼴을 얻는다. 둘 다 (4)와 같은 발상이다. 반례 '고유벡터 e₁ 의 직교 여공간이 T-불변이 아닌 예'는 출처 Theorem 1.1 뒤의 첫 Remark 가 적는 현상을 구체적인 행렬로 보인 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(예의 고윳값·고유벡터·A*A 재계산). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, V)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 자기수반은 [[complex-self-adjoint-map|복소 자기수반사상과 에르미트 행렬]], 부분공간과 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], 고유벡터는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 직교 여공간 $E^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다. $V$의 부분공간은 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 본다. 아래에서 $E$는 $V$의 부분공간이다.

1. (직교 여공간의 불변성) $E$가 $T$-불변이면 $E^\perp$는 $T^*$-불변이다. 거꾸로 $E^\perp$가 $T^*$-불변이면 $E$는 $T$-불변이다. 같은 것을 $T$와 $T^*$의 자리를 바꾸어 쓰면, $E$가 $T^*$-불변인 것은 정확히 $E^\perp$가 $T$-불변일 때이다.
2. (두 사상에 대하여 불변인 부분공간) $E$가 $T$-불변이고 $T^*$-불변이라 하자. 그러면 $E$는 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고, $E$에서 $(T|_E)^* = T^*|_E$이다. 또 $E^\perp$도 $T$-불변이고 $T^*$-불변이며, $E^\perp$에서 $(T|_{E^\perp})^* = T^*|_{E^\perp}$이다.
3. ($T^*$의 고유벡터의 직교 여공간) $v$가 $T^*$의 고유벡터이면 $\operatorname{span}_{\mathbb{C}}(v)^\perp$는 $T$-불변이고 $\dim_{\mathbb{C}} \operatorname{span}_{\mathbb{C}}(v)^\perp = \dim_{\mathbb{C}} V - 1$이다.
4. (공통 고유벡터) $v$가 $T$의 고유벡터이면서 $T^*$의 고유벡터이면, $L = \operatorname{span}_{\mathbb{C}}(v)$와 $L^\perp$는 둘 다 $T$-불변이고 $T^*$-불변이며, $\dim_{\mathbb{C}} L^\perp = \dim_{\mathbb{C}} V - 1$이고 $L^\perp$에서 $(T|_{L^\perp})^* = T^*|_{L^\perp}$이다.
5. (자기수반사상) $T$가 자기수반이라 하자.
   - (i) $E$가 $T$-불변이면 $E^\perp$도 $T$-불변이고, $T|_E$와 $T|_{E^\perp}$는 자기수반이다.
   - (ii) $v$가 $T$의 고유벡터이면 $\operatorname{span}_{\mathbb{C}}(v)^\perp$는 $T$-불변이고, 그 차원은 $\dim_{\mathbb{C}} V - 1$이며, $T$를 그것으로 제한한 사상은 자기수반이다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$, and let $T \in L(V, V)$. The reading convention is that of complex inner product spaces. $T^*$ is the adjoint between complex inner product spaces; self-adjointness is that of self-adjoint maps on complex inner product spaces; subspaces and $\operatorname{span}_{\mathbb{C}}$ are those of span and independence over a field; $T$-invariant subspaces and the restriction $T|_E$ are those of invariant subspaces over a field; eigenvectors are those of eigenvalues over a field; and $E^\perp$ is the orthogonal complement in a complex inner product space. Subspaces of $V$ are regarded as complex inner product spaces with the inner product of item (5) of complex inner product spaces. Below, $E$ is a subspace of $V$.

1. (Invariance of the orthogonal complement) If $E$ is $T$-invariant, then $E^\perp$ is $T^*$-invariant. Conversely, if $E^\perp$ is $T^*$-invariant, then $E$ is $T$-invariant. Writing the same with $T$ and $T^*$ interchanged, $E$ is $T^*$-invariant exactly when $E^\perp$ is $T$-invariant.
2. (Subspaces invariant under both maps) Let $E$ be $T$-invariant and $T^*$-invariant. Then $E$ is a complex inner product space finite-dimensional over $\mathbb{C}$, and $(T|_E)^* = T^*|_E$ on $E$. Moreover $E^\perp$ is also $T$-invariant and $T^*$-invariant, and $(T|_{E^\perp})^* = T^*|_{E^\perp}$ on $E^\perp$.
3. (Orthogonal complement of an eigenvector of $T^*$) If $v$ is an eigenvector of $T^*$, then $\operatorname{span}_{\mathbb{C}}(v)^\perp$ is $T$-invariant and $\dim_{\mathbb{C}} \operatorname{span}_{\mathbb{C}}(v)^\perp = \dim_{\mathbb{C}} V - 1$.
4. (Common eigenvectors) If $v$ is an eigenvector of $T$ and also an eigenvector of $T^*$, then $L = \operatorname{span}_{\mathbb{C}}(v)$ and $L^\perp$ are both $T$-invariant and $T^*$-invariant, $\dim_{\mathbb{C}} L^\perp = \dim_{\mathbb{C}} V - 1$, and $(T|_{L^\perp})^* = T^*|_{L^\perp}$ on $L^\perp$.
5. (Self-adjoint maps) Let $T$ be self-adjoint.
   - (i) If $E$ is $T$-invariant, then $E^\perp$ is also $T$-invariant, and $T|_E$ and $T|_{E^\perp}$ are self-adjoint.
   - (ii) If $v$ is an eigenvector of $T$, then $\operatorname{span}_{\mathbb{C}}(v)^\perp$ is $T$-invariant, its dimension is $\dim_{\mathbb{C}} V - 1$, and the restriction of $T$ to it is self-adjoint.
:::

## 직관

$E$가 $T$-불변이라는 것은 $T$가 $E$의 벡터를 $E$ 밖으로 내보내지 않는다는 것입니다. 그러면 $E$와 직교하는 벡터는 $T^*$가 $E$와 직교하는 채로 둡니다. $f \perp E$이고 $e \in E$이면 $\langle T^* f, e \rangle = \langle f, Te \rangle$인데 $Te$가 $E$에 있으므로 이 값이 $0$이기 때문입니다. 비유하면 방 $E$의 문을 $T$가 안에서 잠그면, 방 밖의 복도 $E^\perp$는 $T^*$가 잠근다는 것입니다. 비유가 맞아떨어지는 곳은 수반사상의 정의 하나뿐이고, 같은 복도를 $T$ 자신도 잠근다고는 할 수 없습니다(아래 반례).

그래서 $T$의 고유벡터 대신 $T^*$의 고유벡터를 쓰면, 그 직교 여공간은 $T$-불변인 차원 하나 작은 부분공간입니다((3)). $T$와 $T^*$가 같은 고유벡터를 가지면 직교 여공간이 두 사상 모두에 대해 불변이고, 거기로 제한한 사상의 수반사상이 $T^*$의 제한이 됩니다((4)). 자기수반사상에서는 $T = T^*$이므로 이 둘이 저절로 성립합니다((5)). 이것은 강의 "선형대수 3"의 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 불변 부분공간]]의 (3)–(5)와 같은 꼴입니다.

## 증명

:::idea
(1)은 수반사상의 정의 $\langle T^* f, e \rangle = \langle f, Te \rangle$ 하나로 나오고, 역은 직교 여공간을 두 번 취하면 제자리라는 것과 $(T^*)^* = T$로 나온다. 나머지는 (1)을 $T$, $T^*$, 한 벡터의 생성에 쓴 것이다.
:::

:::hint
$f \in E^\perp$와 $e \in E$에서 $\langle T^* f, e \rangle$를 수반사상의 자리를 바꾼 꼴로 고쳐 써 보십시오.
:::

:::hint
$v$가 $T^*$의 고유벡터이면 $\operatorname{span}_{\mathbb{C}}(v)$는 $T^*$-불변입니다. 여기에 (1)의 마지막 문장을 쓰십시오.
:::

:::proof
아래에서 "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], "불변의 ($n$)"은 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]], "여공간의 ($n$)"은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 번호이다. 수반의 (1)에 의해 $T^* \in L(V, V)$이고, 수반의 (3)의 (iii)에 의해 $(T^*)^* = T$이다. 여공간의 (4)에 의해 $V$의 모든 부분공간은 유한차원이다.

**(1)의 증명.** $E$가 $T$-불변이고 $f \in E^\perp$라 하자. $e \in E$이면 $Te \in E$이므로 직교 여공간의 정의에 의해 $\langle f, Te \rangle = 0$이고, 수반의 (2)에 의해 $\langle T^* f, e \rangle = \langle f, Te \rangle = 0$이다. 모든 $e \in E$에서 그러므로 $T^* f \in E^\perp$이다. 따라서 $E^\perp$는 $T^*$-불변이다.

거꾸로 $E^\perp$가 $T^*$-불변이라 하자. 여공간의 (1)에 의해 $E^\perp$는 $V$의 부분공간이므로, 앞 문단을 $T^*$와 부분공간 $E^\perp$에 쓰면 $(E^\perp)^\perp$는 $(T^*)^* = T$에 대하여 불변이다. $E$는 유한차원이므로 여공간의 (5)에 의해 $(E^\perp)^\perp = E$이고, 따라서 $E$는 $T$-불변이다. 마지막 문장은 앞의 두 문장을 $T$ 대신 $T^*$에 쓰고 $(T^*)^* = T$를 쓴 것이다.

**(2)의 증명.** $E$는 유한차원이고 내적의 (5)에 의해 복소 내적공간이다. 불변의 (3)의 (i)에 의해 $T|_E$와 $T^*|_E$는 $L(E, E)$의 원소이다. $x, y \in E$이면 $E$의 내적은 $V$의 내적의 제한이므로, 수반사상의 정의에 의해
$$
\begin{aligned}
\langle T|_E\, x, y \rangle &= \langle Tx, y \rangle \\
&= \langle x, T^* y \rangle = \langle x, T^*|_E\, y \rangle
\end{aligned}
$$
이다. 따라서 함수 $T^*|_E : E \to E$는 $T|_E$의 수반사상의 정의를 만족하고, 수반의 (1)의 유일성에 의해 $(T|_E)^* = T^*|_E$이다.

$E$가 $T^*$-불변이므로 (1)의 마지막 문장에 의해 $E^\perp$는 $T$-불변이고, $E$가 $T$-불변이므로 (1)에 의해 $E^\perp$는 $T^*$-불변이다. 여공간의 (1)에 의해 $E^\perp$는 부분공간이므로, 앞 문단을 $E^\perp$에 쓰면 $(T|_{E^\perp})^* = T^*|_{E^\perp}$이다.

**(3)의 증명.** $v$는 고유벡터이므로 $v \ne 0_V$이고, 불변의 (1)의 (iv)를 $T^*$에 쓰면 $\operatorname{span}_{\mathbb{C}}(v)$는 $T^*$-불변이다. (1)의 마지막 문장에 의해 $\operatorname{span}_{\mathbb{C}}(v)^\perp$는 $T$-불변이다. 차원은 여공간의 (7)이다.

**(4)의 증명.** 불변의 (1)의 (iv)에 의해 $L$은 $T$-불변이고 $T^*$-불변이다. (2)에 의해 $L^\perp$도 $T$-불변이고 $T^*$-불변이며 $(T|_{L^\perp})^* = T^*|_{L^\perp}$이다. $v \ne 0_V$이므로 차원은 여공간의 (7)이다.

**(5)의 증명.** $T^* = T$이므로 $T$-불변인 것과 $T^*$-불변인 것은 같은 말이다. (i) $E$가 $T$-불변이면 (1)에 의해 $E^\perp$는 $T^* = T$에 대하여 불변이다. $E$는 $T$와 $T^*$에 대하여 둘 다 불변이므로 (2)에 의해 $(T|_E)^* = T^*|_E = T|_E$이고 $(T|_{E^\perp})^* = T|_{E^\perp}$이다. 곧 두 제한한 사상은 자기수반이다. (ii) $v$는 $T^* = T$의 고유벡터이므로 (4)를 쓰면 $L^\perp$는 $T$-불변이고 차원이 $\dim_{\mathbb{C}} V - 1$이며 $(T|_{L^\perp})^* = T^*|_{L^\perp} = T|_{L^\perp}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[T* 의 고유벡터 e₂ 의 직교 여공간]
표준내적을 준 $\mathbb{C}^2$에서 $A = \begin{pmatrix} 3 & i \\ 0 & 1 \end{pmatrix}$, $T = T_A$라 합시다. [[conjugate-transpose|켤레전치]]의 (1)에 의해 $A^* = \begin{pmatrix} 3 & 0 \\ -i & 1 \end{pmatrix}$이고, [[complex-adjoint-map|수반사상]]의 (4)에 의해 $T^* = T_{A^*}$입니다. $A^* e_2 = (0, 1) = e_2$이므로 $e_2$는 $1$에 속하는 $T^*$의 고유벡터입니다. 표준내적에서 $z \perp e_2$인 것은 $z_2 = 0$일 때이므로 $\operatorname{span}_{\mathbb{C}}(e_2)^\perp = \operatorname{span}_{\mathbb{C}}(e_1)$이고, (3)이 말하는 대로 $Ae_1 = (3, 0) = 3e_1$이어서 이 직선은 $T$-불변이며 차원은 $2 - 1 = 1$입니다.
:::

:::counterexample[고유벡터 e₁ 의 직교 여공간이 T-불변이 아닌 예]
위 예시의 $T = T_A$에서 $e_1$은 $3$에 속하는 $T$의 고유벡터입니다. 그러나 $\operatorname{span}_{\mathbb{C}}(e_1)^\perp = \operatorname{span}_{\mathbb{C}}(e_2)$이고 $Ae_2 = (i, 1)$은 $e_2$의 복소수배가 아니므로, 이 직교 여공간은 $T$-불변이 아닙니다. (1)에 의해 $\operatorname{span}_{\mathbb{C}}(e_2)$는 $T^*$-불변이고, 실제로 $A^* e_2 = e_2$입니다. $e_1$은 $T^*$의 고유벡터가 아니므로($A^* e_1 = (3, -i)$) (4)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[$b_1, b_2$가 $V$의 정규직교 기저이고 $Tb_1 = b_1$, $Tb_2 = b_1 + b_2$이면 $\operatorname{span}_{\mathbb{C}}(b_2)$는 $T$-불변인가? $T^*$-불변인가?]
$\operatorname{span}_{\mathbb{C}}(b_1)$은 $T$-불변이므로 (1)에 의해 그 직교 여공간 $\operatorname{span}_{\mathbb{C}}(b_2)$는 $T^*$-불변입니다. 실제로 [[complex-adjoint-map|수반사상]]의 (5)에 의해 $[T]_{\mathcal{B}} = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $[T^*]_{\mathcal{B}} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$이므로 [[matrix-in-bases-over-a-field|기저에 관한 행렬]]의 (2)에 의해 $T^* b_2 = b_2$입니다. 그러나 $Tb_2 = b_1 + b_2$는 $b_2$의 복소수배가 아니므로 $\operatorname{span}_{\mathbb{C}}(b_2)$는 $T$-불변이 아닙니다.
:::

:::check[$E = \{0_V\}$와 $E = V$에 (1)을 쓰면 무엇을 말하는가?]
[[complex-orthogonal-complement|직교 여공간]]의 (1)에 의해 $\{0_V\}^\perp = V$이고 $V^\perp = \{0_V\}$입니다. [[invariant-subspace-over-a-field|불변 부분공간]]의 (1)의 (i)에 의해 $\{0_V\}$와 $V$는 모든 사상에 대하여 불변이므로, (1)은 이 두 경우에 "$V$와 $\{0_V\}$는 $T^*$-불변이다"라는, 이미 아는 것을 말합니다.
:::
