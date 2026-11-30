---
title: 복소 수반사상의 핵과 상
title_en: Kernel and Range of the Adjoint on Complex Inner Product Spaces
aliases: [복소 수반사상의 핵과 상, 기본 부분공간의 직교 관계, 네 기본 부분공간, fundamental subspaces, kernel and range of the adjoint, complex rank theorem]
kind: theorem
field: linear-algebra
msc: ["15A04", "15A63"]
level: undergrad
summary: 유한차원 복소 내적공간 사이의 ℂ-선형사상 T 에 대하여 T* 의 핵은 T 의 상의 직교 여공간이고, T 의 핵은 T* 의 상의 직교 여공간이며, 직교 여공간을 한 번 더 취한 두 등식도 성립한다. 그래서 T 와 T* 의 계수가 같고, T 가 단사인 것은 T* 가 전사일 때이다. T*∘T 의 핵은 T 의 핵과 같다. 행렬에서는 켤레전치로 같은 등식이 성립하고 A 와 A* 와 A*A 의 계수가 같다.
requires: [complex-conjugate, linear-maps-over-a-field, basis-over-a-field, dimension-over-a-field, matrices-and-linear-maps-over-a-field, rank-nullity-over-a-field, invertible-matrix-over-a-field, complex-inner-product-space, standard-complex-inner-product, complex-orthogonal-complement, conjugate-transpose, complex-adjoint-map, complex-eigenvalue-examples]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 5절 5.2 Relation between fundamental subspaces 의 Theorem 5.1 과 그 증명, pp.143–144; 5.3 The 'essential' part of a linear transformation, pp.144–145; 5.2절 Theorem 5.1 뒤의 Remark, p.143; 5절 연습문제 5.3, p.145, 5.4, p.146. 5장 4절 4.2 Formula for the orthogonal projection 의 Theorem 4.1, p.138. 5장 2절 연습문제 2.2, p.128, 2.5, p.129
    checked: original
    note: "(1)–(4)는 출처 Theorem 5.1(p.143)이다. 출처의 증명(p.144)은 (E^⊥)^⊥ = E 로 1 과 3, 2 와 4 가 같은 말임을 보이고 2 를 A* 에 쓴 1 로 얻은 뒤, 1 을 'matrix' 증명과 'coordinate-free' 증명 두 가지로 보인다. 이 항목의 (1)의 증명은 Lemma 1.4 를 쓰는 'coordinate-free' 증명과 같은 길이다. (5)의 rank T* = rank T 는 출처 5.3절(p.145)의 'complex' rank theorem rank A = rank A* 이다. 출처는 그것을 Ran A* 에서 Ran A 로의 제한이 동형사상이라는 것과, 켤레를 취해도 행렬의 계수가 바뀌지 않는다는 것에서 얻고, 이 항목은 (4)와 직교 여공간의 차원 공식과 차원 정리로 얻었다. (7)의 Ker(T*∘T) = Ker T 는 출처 4.2절의 Theorem 4.1(p.138)과 연습문제 5.3(p.145)이고, 출처는 증명을 연습문제로 두며 ‖Ax‖² = (A*Ax, x) 를 쓰라고 적는다. (7)과 (8)의 rank(A*A) = rank A 는 출처 연습문제 5.4 a)(p.146)이다. 확인 질문 '$A \\in M_{3 \\times 2}(\\mathbb{C})$의 두 열이 일차독립이면 $A^* A$는 가역인가?'는 출처 Theorem 4.1 앞의 문장(p.138)이 m × n 행렬 A 에서 A*A 가 가역인 것은 rank A = n 일 때라고 적는 것과 같은 내용이고, 연습문제 5.4 b)(p.146)와 같은 발상이다. (8)의 Ker T_{A*} = (Ran T_A)^⊥ 는 출처 2절 연습문제 2.2, 2.5(pp.128–129)가 실행렬 A 에서 (Ran A)^⊥ 를 묘사하라고 하는 것과 같은 물음이다. 출처 Theorem 5.1 뒤의 Remark(p.143)는 2장 7절에서 Aᵀ 로 정의한 기본 부분공간이 실행렬에서는 A* 로 쓴 것과 차이가 없다고 적는다. 반례 '복소 대칭행렬 M 의 전치행렬의 핵이 열공간의 직교 여공간이 아닌 예'는 성분이 실수가 아닌 행렬에서는 그렇지 않을 수 있다는 것을 보인다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 증명의 x/y 오식 대조, 실행렬 경계의 설명 문장). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$, $W$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이고 $T \in L(V, W)$라 하자. 읽는 약속은 복소 내적공간의 것이다. $T^* \in L(W, V)$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]이고, $L(V, W)$와 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 핵 $\operatorname{Ker}$, 상 $\operatorname{Ran}$, 단사와 전사는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 직교 여공간 $S^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], 계수 $\operatorname{rank}$와 퇴화차수 $\operatorname{nullity}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이다.

1. $\operatorname{Ker} T^* = (\operatorname{Ran} T)^\perp$이다. ($W$의 부분집합끼리의 같음이다.)
2. $\operatorname{Ker} T = (\operatorname{Ran} T^*)^\perp$이다. ($V$의 부분집합끼리의 같음이다.)
3. $\operatorname{Ran} T = (\operatorname{Ker} T^*)^\perp$이다.
4. $\operatorname{Ran} T^* = (\operatorname{Ker} T)^\perp$이다.
5. (계수) $\operatorname{rank} T^* = \operatorname{rank} T$이고 $\operatorname{nullity} T^* = \dim_{\mathbb{C}} W - \operatorname{rank} T$이다.
6. (단사와 전사) $T$가 단사인 것은 정확히 $T^* : W \to V$가 전사일 때이다. $T : V \to W$가 전사인 것은 정확히 $T^*$가 단사일 때이다.
7. ($T^* \circ T$와 $T \circ T^*$) $\operatorname{Ker}(T^* \circ T) = \operatorname{Ker} T$이고 $\operatorname{Ker}(T \circ T^*) = \operatorname{Ker} T^*$이다. 또 $\operatorname{rank}(T^* \circ T) = \operatorname{rank}(T \circ T^*) = \operatorname{rank} T$이다.
8. (행렬) $m$, $n$이 자연수이고 $A \in M_{m \times n}(\mathbb{C})$이며, $\mathbb{C}^n$, $\mathbb{C}^m$에 [[standard-complex-inner-product|표준내적]]을 주자. $A^*$는 [[conjugate-transpose|켤레전치]]이고, $\operatorname{rank} A$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)의 행렬의 계수이다. 그러면
   $$
   \begin{aligned}
   \operatorname{Ker} T_{A^*} &= (\operatorname{Ran} T_A)^\perp, \\
   \operatorname{Ker} T_A &= (\operatorname{Ran} T_{A^*})^\perp, \\
   \operatorname{Ran} T_A &= (\operatorname{Ker} T_{A^*})^\perp, \\
   \operatorname{Ran} T_{A^*} &= (\operatorname{Ker} T_A)^\perp
   \end{aligned}
   $$
   이고, $\operatorname{Ran} T_A$는 $A$의 열이 생성하는 부분공간이다. 또 $\operatorname{rank} A^* = \operatorname{rank} A$이고, $\operatorname{Ker} T_{A^* A} = \operatorname{Ker} T_A$이며 $\operatorname{rank}(A^* A) = \operatorname{rank} A$이다.
:::

:::english
Let $V$, $W$ be complex inner product spaces that are finite-dimensional over $\mathbb{C}$, and let $T \in L(V, W)$. The reading convention is that of complex inner product spaces. $T^* \in L(W, V)$ is the adjoint between complex inner product spaces; $L(V, W)$ and $T_A$ are those of matrices and linear maps over a field; the kernel $\operatorname{Ker}$, the range $\operatorname{Ran}$, injectivity and surjectivity are those of linear maps over a field; the orthogonal complement $S^\perp$ is that of complex inner product spaces; rank and nullity are those of the rank–nullity theorem over a field.

1. $\operatorname{Ker} T^* = (\operatorname{Ran} T)^\perp$ (an equality of subsets of $W$).
2. $\operatorname{Ker} T = (\operatorname{Ran} T^*)^\perp$ (an equality of subsets of $V$).
3. $\operatorname{Ran} T = (\operatorname{Ker} T^*)^\perp$.
4. $\operatorname{Ran} T^* = (\operatorname{Ker} T)^\perp$.
5. (Rank) $\operatorname{rank} T^* = \operatorname{rank} T$ and $\operatorname{nullity} T^* = \dim_{\mathbb{C}} W - \operatorname{rank} T$.
6. (Injective and surjective) $T$ is injective exactly when $T^* : W \to V$ is surjective. $T : V \to W$ is surjective exactly when $T^*$ is injective.
7. ($T^* \circ T$ and $T \circ T^*$) $\operatorname{Ker}(T^* \circ T) = \operatorname{Ker} T$ and $\operatorname{Ker}(T \circ T^*) = \operatorname{Ker} T^*$. Moreover $\operatorname{rank}(T^* \circ T) = \operatorname{rank}(T \circ T^*) = \operatorname{rank} T$.
8. (Matrices) Let $m$, $n$ be natural numbers, $A \in M_{m \times n}(\mathbb{C})$, and give $\mathbb{C}^n$, $\mathbb{C}^m$ the standard inner products. Let $A^*$ be the conjugate transpose and $\operatorname{rank} A$ the rank of a matrix in item (3) of the rank–nullity theorem over a field. Then
   $$
   \begin{aligned}
   \operatorname{Ker} T_{A^*} &= (\operatorname{Ran} T_A)^\perp, \\
   \operatorname{Ker} T_A &= (\operatorname{Ran} T_{A^*})^\perp, \\
   \operatorname{Ran} T_A &= (\operatorname{Ker} T_{A^*})^\perp, \\
   \operatorname{Ran} T_{A^*} &= (\operatorname{Ker} T_A)^\perp,
   \end{aligned}
   $$
   and $\operatorname{Ran} T_A$ is the subspace spanned by the columns of $A$. Moreover $\operatorname{rank} A^* = \operatorname{rank} A$, $\operatorname{Ker} T_{A^* A} = \operatorname{Ker} T_A$, and $\operatorname{rank}(A^* A) = \operatorname{rank} A$.
:::

## 직관

$T$와 $T^*$가 만드는 네 부분공간, 곧 $T$의 핵과 상, $T^*$의 핵과 상 사이의 관계입니다. 실내적공간의 [[kernel-and-range-of-adjoint|수반사상의 핵과 상]]과 같은 꼴이고, 증명도 같은 생각입니다. $w$가 $T^*$의 핵에 드는 것은 모든 $v$에서 $\langle v, T^* w \rangle = 0$, 곧 $\langle Tv, w \rangle = 0$이라는 것이고, 이것은 $w$가 $T$의 모든 값과 직교한다는 말입니다. 비유하면 내적을 "$w$를 기준으로 재는 측정"으로 볼 때, $T^*$가 영벡터로 보내는 기준 $w$는 $T$의 어떤 값을 재어도 $0$이 나오는 기준과 같다는 것입니다.

복소수에서 이 관계를 행렬로 쓸 때는 전치행렬이 아니라 [[conjugate-transpose|켤레전치]]를 써야 합니다((8)). 실수의 경우 $\operatorname{Ker} T_{A^T}$가 열공간의 직교 여공간이었지만, 복소 행렬에서는 전치행렬의 핵이 열공간의 직교 여공간이 아닐 수 있습니다(아래 반례).

(1)과 (2)에 직교 여공간을 한 번 더 취하면 (3)과 (4)가 나오고, 여기에 직교 여공간의 차원 공식을 쓰면 $T$와 $T^*$의 계수가 같다는 것이 나옵니다. (7)은 $\langle T^*(Tx), x \rangle$가 $\langle Tx, Tx \rangle$라는 데서 나옵니다. $T^*(Tx) = 0$이면 $Tx$의 "자기 자신과의 내적"이 $0$이어서 $Tx$가 영벡터가 됩니다.

## 증명

:::idea
(1)은 수반사상의 정의와 "모든 벡터와 직교하는 벡터는 영벡터"에서 바로 나온다. (2)는 (1)을 $T^*$에 쓴 것이고, (3)과 (4)는 직교 여공간을 두 번 취하면 제자리라는 것에서 나온다.
:::

:::hint
$w \in \operatorname{Ker} T^*$를 "모든 $v$에서 $\langle v, T^* w \rangle = 0$"으로 바꿔 써 보십시오.
:::

:::hint
$(T^*)^* = T$이므로 $T$에 대해 보인 것은 $T^*$에도 쓸 수 있습니다.
:::

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "수반의 ($n$)"은 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], "여공간의 ($n$)"은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], "차원 정리의 ($n$)"은 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 번호이다. 수반의 (1)에 의해 $T^* \in L(W, V)$이므로 $T^*$에도 이 항목의 가정이 성립한다.

**(1)의 증명.** $w \in W$라 하자. 내적의 (6)의 첫 문장을 자리를 바꾼 꼴로 쓰면, $T^* w = 0_V$인 것은 정확히 모든 $v \in V$에서 $\langle v, T^* w \rangle = 0$일 때이다. 수반사상의 정의에 의해 이것은 모든 $v$에서 $\langle Tv, w \rangle = 0$이라는 것이다. 내적의 조건 (i)에 의해 $\langle w, Tv \rangle = \overline{\langle Tv, w \rangle}$이고, [[complex-conjugate|켤레복소수]]의 (2)와 (4)에 의해 복소수 $c$가 $0$인 것은 정확히 $\overline{c}$가 $0$일 때이므로($c \ne 0$이면 $\overline{c} \ne 0$이고 $\overline{0} = 0$), 이것은 또 모든 $v$에서 $\langle w, Tv \rangle = 0$이라는 것이다. $\operatorname{Ran} T = \{Tv : v \in V\}$이므로 직교 여공간의 정의에 의해 이것은 정확히 $w \in (\operatorname{Ran} T)^\perp$일 때이다. 따라서 두 집합은 같다.

**(2)의 증명.** (1)을 $T^* \in L(W, V)$에 쓰면 $\operatorname{Ker}(T^*)^* = (\operatorname{Ran} T^*)^\perp$이고, 수반의 (3)의 (iii)에 의해 $(T^*)^* = T$이다.

**(3)의 증명.** 선형사상의 (2)에 의해 $\operatorname{Ran} T$는 $W$의 부분공간이고, 차원 정리의 (1)에 의해 유한차원이다. 여공간의 (5)에 의해 $((\operatorname{Ran} T)^\perp)^\perp = \operatorname{Ran} T$이다. (1)의 양쪽의 직교 여공간을 취하면 $(\operatorname{Ker} T^*)^\perp = ((\operatorname{Ran} T)^\perp)^\perp = \operatorname{Ran} T$이다.

**(4)의 증명.** (3)을 $T^*$에 쓰고 $(T^*)^* = T$를 쓴다.

**(5)의 증명.** 선형사상의 (2)에 의해 $\operatorname{Ker} T$는 $V$의 부분공간이다. (4)와 여공간의 (4)에 의해 $\dim_{\mathbb{C}} \operatorname{Ran} T^* = \dim_{\mathbb{C}} (\operatorname{Ker} T)^\perp = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} \operatorname{Ker} T$이다. 차원 정리의 (2)의 (i)에 의해 이것은 $\operatorname{rank} T$이다. 차원 정리의 (2)의 (i)을 $T^* : W \to V$에 쓰면 $\operatorname{nullity} T^* = \dim_{\mathbb{C}} W - \operatorname{rank} T^* = \dim_{\mathbb{C}} W - \operatorname{rank} T$이다.

**(6)의 증명.** 선형사상의 (2)에 의해 $T$가 단사인 것은 정확히 $\operatorname{Ker} T = \{0_V\}$일 때이고, $T^* : W \to V$가 전사인 것은 정확히 $\operatorname{Ran} T^* = V$일 때이다. $\operatorname{Ker} T = \{0_V\}$이면 (4)와 여공간의 (1)의 $\{0_V\}^\perp = V$에 의해 $\operatorname{Ran} T^* = V$이다. 거꾸로 $\operatorname{Ran} T^* = V$이면 (2)와 여공간의 (1)의 $V^\perp = \{0_V\}$에 의해 $\operatorname{Ker} T = \{0_V\}$이다. 둘째 문장은 첫 문장을 $T^*$에 쓰고 $(T^*)^* = T$를 쓴 것이다.

**(7)의 증명.** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)에 의해 $T^* \circ T \in L(V, V)$이고 $T \circ T^* \in L(W, W)$이다. $x \in \operatorname{Ker} T$이면 선형사상의 (1)에 의해 $T^*(Tx) = T^* 0_W = 0_V$이다. 거꾸로 $T^*(Tx) = 0_V$이면 수반사상의 정의와 내적의 (2)에 의해 $\langle Tx, Tx \rangle = \langle x, T^*(Tx) \rangle = \langle x, 0_V \rangle = 0$이고, 내적의 (4)에 의해 $Tx = 0_W$이다. 따라서 $\operatorname{Ker}(T^* \circ T) = \operatorname{Ker} T$이다. 이것을 $T^*$에 쓰고 $(T^*)^* = T$를 쓰면 $\operatorname{Ker}(T \circ T^*) = \operatorname{Ker} T^*$이다. 차원 정리의 (2)의 (i)을 두 번 쓰면 $\operatorname{rank}(T^* \circ T) = \dim_{\mathbb{C}} V - \operatorname{nullity}(T^* \circ T) = \dim_{\mathbb{C}} V - \operatorname{nullity} T = \operatorname{rank} T$이고, 같은 방식으로 $\operatorname{rank}(T \circ T^*) = \dim_{\mathbb{C}} W - \operatorname{nullity} T^* = \operatorname{rank} T^*$이며, (5)에 의해 이것은 $\operatorname{rank} T$이다.

**(8)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^n$, $\mathbb{C}^m$은 유한차원이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 표준내적은 복소 내적이다. 체 위의 행렬과 선형사상의 (3)의 (i)에 의해 $T_A \in L(\mathbb{C}^n, \mathbb{C}^m)$이고, 수반의 (4)에 의해 $(T_A)^* = T_{A^*}$이다. 네 등식은 (1)–(4)를 $T = T_A$에 쓴 것이다. $\operatorname{Ran} T_A$가 열의 생성이라는 것은 체 위의 행렬과 선형사상의 (3)의 (ii)이다. 차원 정리의 (3)에 의해 $\operatorname{rank} A^* = \operatorname{rank} T_{A^*} = \operatorname{rank} (T_A)^*$이고, (5)에 의해 이것은 $\operatorname{rank} T_A = \operatorname{rank} A$이다. 체 위의 행렬과 선형사상의 (5)에 의해 $T_{A^* A} = T_{A^*} \circ T_A = (T_A)^* \circ T_A$이므로, (7)에 의해 $\operatorname{Ker} T_{A^* A} = \operatorname{Ker} T_A$이고 $\operatorname{rank}(A^* A) = \operatorname{rank} T_{A^* A} = \operatorname{rank} T_A = \operatorname{rank} A$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1 × 3 행렬의 핵과 켤레전치의 열]
$A = \begin{pmatrix} 1 & i & 0 \end{pmatrix} \in M_{1 \times 3}(\mathbb{C})$이면 $\operatorname{Ker} T_A = \{z \in \mathbb{C}^3 : z_1 + i z_2 = 0\}$이고, $A^* = \begin{pmatrix} 1 \\ -i \\ 0 \end{pmatrix}$이므로 $\operatorname{Ran} T_{A^*}$는 $(1, -i, 0)$이 생성합니다. (4)를 확인하면, 모든 $z$에서 $\langle z, (1, -i, 0) \rangle = z_1 + z_2\, \overline{-i} = z_1 + i z_2$이므로 $z \in \operatorname{Ker} T_A$인 것은 정확히 $z \perp (1, -i, 0)$일 때입니다. 그래서 $\operatorname{Ker} T_A = (\operatorname{Ran} T_{A^*})^\perp$이고, 직교 여공간을 한 번 더 취하면 $\operatorname{Ran} T_{A^*} = (\operatorname{Ker} T_A)^\perp$입니다.

켤레를 붙이지 않은 행 $(1, i, 0)$은 핵과 직교하지 않습니다. $(-i, 1, 0)$은 $-i + i \cdot 1 = 0$이므로 핵에 들지만 $\langle (-i, 1, 0), (1, i, 0) \rangle = -i + \overline{i} = -2i$입니다. 계수는 $\operatorname{rank} A = 1 = \operatorname{rank} A^*$이고 $\operatorname{nullity} T_A = 2$입니다.
:::

:::counterexample[복소 대칭행렬 M 의 전치행렬의 핵이 열공간의 직교 여공간이 아닌 예]
[[complex-eigenvalue-examples|복소 행렬의 고윳값의 예]]의 (4)의 $M = \begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$은 $M^T = M$입니다. 둘째 열은 $(i, -1) = i(1, i)$이므로 $\operatorname{Ran} T_M$은 $(1, i)$가 생성합니다. 한편 $M(1, i) = (1 + i \cdot i,\ i - i) = (0, 0)$이므로 $(1, i) \in \operatorname{Ker} T_{M^T}$입니다. 그런데 $\langle (1, i), (1, i) \rangle = 1 + 1 = 2 \ne 0$이므로 $(1, i) \notin (\operatorname{Ran} T_M)^\perp$입니다. 따라서 $\operatorname{Ker} T_{M^T} \ne (\operatorname{Ran} T_M)^\perp$입니다. (8)이 말하는 대로 켤레전치 $M^* = \begin{pmatrix} 1 & -i \\ -i & -1 \end{pmatrix}$을 쓰면 $M^*(i, 1) = (i - i,\ 1 - 1) = (0, 0)$이고 $\langle (i, 1), (1, i) \rangle = i + \overline{i} = 0$이어서, 핵 $\operatorname{Ker} T_{M^*}$을 생성하는 $(i, 1)$이 $\operatorname{Ran} T_M$과 직교합니다.
:::

## 확인 질문

:::check[$T \in L(\mathbb{C}^4, \mathbb{C}^2)$가 전사이면 $\operatorname{Ker} T^*$와 $\operatorname{rank} T^*$는 무엇인가?]
(6)에 의해 $T^*$는 단사이므로 $\operatorname{Ker} T^* = \{0\}$입니다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (iii)에 의해 $\operatorname{rank} T = \dim_{\mathbb{C}} \mathbb{C}^2 = 2$이고, (5)에 의해 $\operatorname{rank} T^* = 2$입니다.
:::

:::check[$A \in M_{3 \times 2}(\mathbb{C})$의 두 열이 일차독립이면 $A^* A$는 가역인가?]
가역입니다. 두 열은 일차독립이고 그 생성을 생성하므로 그 생성의 [[basis-over-a-field|기저]]이고, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 그 생성의 차원은 $2$입니다. [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (3)에 의해 $\operatorname{rank} A = 2$입니다. (8)에 의해 $\operatorname{rank}(A^* A) = 2$이므로 $T_{A^* A} : \mathbb{C}^2 \to \mathbb{C}^2$는 차원 정리의 (4)의 (iii)에 의해 전사이고, [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $2 \times 2$ 행렬 $A^* A$는 가역입니다.
:::
