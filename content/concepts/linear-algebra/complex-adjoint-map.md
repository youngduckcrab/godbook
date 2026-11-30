---
title: 복소 내적공간 사이의 수반사상
title_en: Adjoint of a Linear Map between Complex Inner Product Spaces
aliases: [복소 수반사상, 수반사상, 수반 사상, adjoint, adjoint map, adjoint operator, Hermitian adjoint of an operator]
kind: definition
field: linear-algebra
msc: ["15A04", "47A05"]
level: undergrad
summary: 유한차원 복소 내적공간 사이의 ℂ-선형사상 T 에 대하여, 모든 v, w 에서 ⟨Tv, w⟩ = ⟨v, Sw⟩ 인 함수 S 를 T 의 수반사상 T* 라 한다. 복소 리스 표현 정리로 수반사상은 정확히 하나 있고 ℂ-선형이며, 스칼라배는 켤레가 되어 (αT)* = ᾱT* 이다. 표준내적에서 행렬 A 의 사상의 수반사상은 켤레전치 A* 의 사상이고, 정규직교 기저에 관한 T 의 행렬의 (j, k) 성분은 ⟨Tbₖ, cⱼ⟩ 이며 수반사상의 행렬은 그 켤레전치이다.
requires: [function, inverse-function, injective-surjective-bijective, complex-field, complex-conjugate, vector-space-over-a-field, linear-maps-over-a-field, dimension-over-a-field, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, complex-inner-product-space, standard-complex-inner-product, complex-inner-product-examples, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-riesz-representation, conjugate-transpose, standard-inner-product, adjoint-map]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 5절 5.1.1 Uniqueness of the adjoint, p.142; 5.1.2 Adjoint transformation in abstract setting 와 5.1.3 Useful formulas, p.143. 8장 3절 3.1.3 A coordinate-free way to define the dual transformation, p.229; Remark 3.3, p.230; 3절 연습문제 3.2, p.231
    checked: original
    note: "정의는 출처 5.1.2절(p.143)이 내적공간 사이의 사상 A : V → W 에 대하여 모든 x, y 에서 (Ax, y) = (x, A*y) 인 사상으로 정하는 것이다. 출처는 그 존재를 두 공간의 정규직교 기저에 관한 행렬 [A*]_{𝒜ℬ} = ([A]_{ℬ𝒜})* 로 만들고(PDF 그림으로 확인), 그것이 수반사상임의 증명을 독자에게 맡긴다. 이 항목은 존재를 복소 리스 표현 정리로 보였다. 이것은 출처 8장 3.1.3절(p.229)이 쌍대사상을 기저 없이 정하는 논법이고, 출처 Remark 3.3(p.230)과 연습문제 3.2(p.231)가 리스 표현 정리와 이 논법을 합쳐 수반사상을 기저 없이 정의하라고 독자에게 맡긴 것이다. (1)의 선형성 계산은 출처 3.1.3절의 B 의 선형성 계산과 같은 꼴이고, 복소수에서는 둘째 자리의 계수가 켤레로 나왔다가 다시 켤레로 들어간다. 유일성은 출처 5.1.1절(p.142)의 논법이다. (2)는 출처 5.1.3절의 5 (y, Ax) = (A*y, x) 이고, (3)의 (i)–(iii)은 출처 5.1.3절의 1–4 를 사상에 쓴 것이다. 출처는 5.1.3 의 증명을 독자에게 맡긴다. 이 항목은 V, W 가 유한차원이라고 진술에서 가정한다. (5)의 (ii)는 출처 5.1.2절의 [A*]_{𝒜ℬ} = ([A]_{ℬ𝒜})* 를 수반사상의 정의에서 증명한 것이다. (4)는 켤레전치 항목의 (4)를 사상으로 옮긴 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 증명의 x/y 오식 대조, 실행렬 경계의 설명 문장). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$, $W$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. $L(V, W)$와 그 덧셈과 스칼라배, 영사상 $o$, $T_A$, $[T]$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $\mathbb{C}$-선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $T \in L(V, W)$라 하자. [[function|함수]] $S : W \to V$가 $T$의 **수반사상**(adjoint)인 것은 정확히 모든 $v \in V$와 모든 $w \in W$에서
$$
\langle Tv, w \rangle = \langle v, Sw \rangle
$$
일 때이다. 왼쪽은 $W$의 내적이고 오른쪽은 $V$의 내적이다. 아래 (1)에 의해 $T$의 수반사상은 정확히 하나 있으며, 그것을 $T^*$로 쓴다. 기호 $T^*$는 [[adjoint-map|수반사상]]의 실내적공간 사이의 선형사상의 수반사상과 같은 글자이지만, 그 항목의 $T$는 실내적공간 사이의 선형사상이고 이 항목의 $T$는 복소 내적공간 사이의 $\mathbb{C}$-선형사상이다. 두 경우는 $T$의 정의역으로 구별한다.

다음이 성립한다.

1. (존재, 유일성, 선형성) $T$의 수반사상은 정확히 하나 있고, 그것은 $\mathbb{C}$-선형사상이다. 곧 $T^* \in L(W, V)$이다. 각 $w \in W$에서 $T^* w$는 $v$에서의 값이 $\langle Tv, w \rangle$인 $\mathbb{C}$-선형사상 $V \to \mathbb{C}$를 [[complex-riesz-representation|복소 리스 표현 정리]]의 (1)에서 나타내는 벡터이다.
2. (자리를 바꾼 꼴) 모든 $v \in V$와 $w \in W$에서 $\langle T^* w, v \rangle = \langle w, Tv \rangle$이다. 거꾸로 함수 $S : W \to V$가 모든 $v$, $w$에서 $\langle Sw, v \rangle = \langle w, Tv \rangle$를 만족하면 $S = T^*$이다.
3. (계산 법칙) $T_1, T_2 \in L(V, W)$이고 $\alpha \in \mathbb{C}$이며, $U$가 $\mathbb{C}$ 위에서 유한차원인 복소 내적공간이고 $R \in L(U, V)$라 하자.
   - (i) $(T_1 + T_2)^* = T_1^* + T_2^*$이고 $(\alpha T)^* = \overline{\alpha}\, T^*$이다.
   - (ii) $(T \circ R)^* = R^* \circ T^*$이다.
   - (iii) $T^* \in L(W, V)$의 수반사상은 $T$이다. 곧 $(T^*)^* = T$이다.
   - (iv) 항등함수 $i_V$의 수반사상은 $i_V$이다. 영사상 $o \in L(V, W)$의 수반사상은 영사상 $o \in L(W, V)$이다.
   - (v) $W = V$이고 $\lambda \in \mathbb{C}$라 하자. $T - \lambda i_V$를 $L(V, V)$에서의 차 $T + (-(\lambda i_V))$로 쓰면 $(\lambda i_V)^* = \overline{\lambda}\, i_V$이고 $(T - \lambda i_V)^* = T^* - \overline{\lambda}\, i_V$이다.
4. (행렬의 사상) $m$, $n$이 자연수이고 $A \in M_{m \times n}(\mathbb{C})$이며 $\mathbb{C}^n$, $\mathbb{C}^m$에 [[standard-complex-inner-product|표준내적]]을 주자. 그러면 $(T_A)^* = T_{A^*}$이다. 여기서 $A^*$는 [[conjugate-transpose|켤레전치]]이다. 따라서 $R \in L(\mathbb{C}^n, \mathbb{C}^m)$이면 $[R^*] = [R]^*$이다.
5. (정규직교 기저에 관한 행렬) $n$, $m$이 자연수이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]], $\mathcal{C} = c_1, \dots, c_m$이 $W$의 정규직교 기저라 하자. $[T]_{\mathcal{C}\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 것이다.
   - (i) 모든 $j \in \{1, \dots, m\}$, $k \in \{1, \dots, n\}$에서 $[T]_{\mathcal{C}\mathcal{B}}$의 $(j, k)$ 성분은 $\langle Tb_k, c_j \rangle$이다.
   - (ii) $[T^*]_{\mathcal{B}\mathcal{C}} = \bigl([T]_{\mathcal{C}\mathcal{B}}\bigr)^*$이다. 특히 $W = V$이고 $\mathcal{C} = \mathcal{B}$이면 $[T^*]_{\mathcal{B}} = ([T]_{\mathcal{B}})^*$이다.
6. (동형사상) $T$가 동형사상이면 $T^*$도 동형사상이고 $(T^*)^{-1} = (T^{-1})^*$이다.
7. (실수의 경우) $m$, $n$이 자연수이고 $A_0 \in M_{m \times n}(\mathbb{R})$이며 $\iota(A_0)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 복소수로 옮긴 행렬이라 하자. 그러면 $(T_{\iota(A_0)})^* = T_{\iota(A_0^T)}$이다. 또 [[standard-inner-product|표준내적]]을 준 실내적공간 $\mathbb{R}^n$, $\mathbb{R}^m$ 사이의 사상 $T_{A_0}$의 [[adjoint-map|수반사상]]의 행렬은 그 항목의 (4)에 의해 $A_0^T$이므로, $(T_{\iota(A_0)})^*$의 행렬은 실내적공간에서의 수반사상 $(T_{A_0})^*$의 행렬을 복소수로 옮긴 것이다.
:::

:::english
Let $V$, $W$ be complex inner product spaces that are finite-dimensional over $\mathbb{C}$, and follow the reading convention of complex inner product spaces. $L(V, W)$ with its sum and scalar multiplication, the zero map $o$, $T_A$ and $[T]$ are those of matrices and linear maps over a field, and $\mathbb{C}$-linear maps and isomorphisms are those of linear maps over a field. Let $T \in L(V, W)$. A function $S : W \to V$ is an **adjoint** of $T$ exactly when for all $v \in V$ and all $w \in W$
$$
\langle Tv, w \rangle = \langle v, Sw \rangle,
$$
where the left-hand side is the inner product of $W$ and the right-hand side that of $V$. By (1) below, $T$ has exactly one adjoint, written $T^*$. The symbol $T^*$ is the same letter as the adjoint of a linear map between real inner product spaces, but there $T$ is a linear map between real inner product spaces while here $T$ is a $\mathbb{C}$-linear map between complex inner product spaces; the two cases are distinguished by the domain of $T$.

The following hold.

1. (Existence, uniqueness, linearity) $T$ has exactly one adjoint, and it is $\mathbb{C}$-linear; that is, $T^* \in L(W, V)$. For each $w \in W$, $T^* w$ is the vector that represents, in the sense of item (1) of the Riesz representation theorem for complex inner product spaces, the $\mathbb{C}$-linear map $V \to \mathbb{C}$ whose value at $v$ is $\langle Tv, w \rangle$.
2. (Swapped form) For all $v \in V$ and $w \in W$, $\langle T^* w, v \rangle = \langle w, Tv \rangle$. Conversely, if a function $S : W \to V$ satisfies $\langle Sw, v \rangle = \langle w, Tv \rangle$ for all $v$, $w$, then $S = T^*$.
3. (Rules) Let $T_1, T_2 \in L(V, W)$ and $\alpha \in \mathbb{C}$, and let $U$ be a complex inner product space finite-dimensional over $\mathbb{C}$ and $R \in L(U, V)$.
   - (i) $(T_1 + T_2)^* = T_1^* + T_2^*$ and $(\alpha T)^* = \overline{\alpha}\, T^*$.
   - (ii) $(T \circ R)^* = R^* \circ T^*$.
   - (iii) The adjoint of $T^* \in L(W, V)$ is $T$; that is, $(T^*)^* = T$.
   - (iv) The adjoint of the identity function $i_V$ is $i_V$. The adjoint of the zero map $o \in L(V, W)$ is the zero map $o \in L(W, V)$.
   - (v) Let $W = V$ and $\lambda \in \mathbb{C}$. Writing $T - \lambda i_V$ for the difference $T + (-(\lambda i_V))$ in $L(V, V)$, we have $(\lambda i_V)^* = \overline{\lambda}\, i_V$ and $(T - \lambda i_V)^* = T^* - \overline{\lambda}\, i_V$.
4. (Maps of matrices) Let $m$, $n$ be natural numbers, let $A \in M_{m \times n}(\mathbb{C})$, and give $\mathbb{C}^n$, $\mathbb{C}^m$ the standard inner products. Then $(T_A)^* = T_{A^*}$, where $A^*$ is the conjugate transpose. Hence $[R^*] = [R]^*$ for $R \in L(\mathbb{C}^n, \mathbb{C}^m)$.
5. (Matrices with respect to orthonormal bases) Let $n$, $m$ be natural numbers, let $\mathcal{B} = b_1, \dots, b_n$ be an orthonormal basis of $V$ and $\mathcal{C} = c_1, \dots, c_m$ an orthonormal basis of $W$, and let $[T]_{\mathcal{C}\mathcal{B}}$ be the matrix with respect to bases over a field.
   - (i) For all $j \in \{1, \dots, m\}$ and $k \in \{1, \dots, n\}$, the $(j, k)$ entry of $[T]_{\mathcal{C}\mathcal{B}}$ is $\langle Tb_k, c_j \rangle$.
   - (ii) $[T^*]_{\mathcal{B}\mathcal{C}} = \bigl([T]_{\mathcal{C}\mathcal{B}}\bigr)^*$. In particular, if $W = V$ and $\mathcal{C} = \mathcal{B}$, then $[T^*]_{\mathcal{B}} = ([T]_{\mathcal{B}})^*$.
6. (Isomorphisms) If $T$ is an isomorphism, then so is $T^*$, and $(T^*)^{-1} = (T^{-1})^*$.
7. (The real case) Let $m$, $n$ be natural numbers, $A_0 \in M_{m \times n}(\mathbb{R})$, and let $\iota(A_0)$ be the transferred complex matrix of item (8) of matrices over a ring. Then $(T_{\iota(A_0)})^* = T_{\iota(A_0^T)}$. Moreover, by item (4) of the adjoint for real inner product spaces, the matrix of the adjoint of $T_{A_0}$ between the real inner product spaces $\mathbb{R}^n$, $\mathbb{R}^m$ with the standard inner products is $A_0^T$; hence the matrix of $(T_{\iota(A_0)})^*$ is the transfer to complex numbers of the matrix of the real adjoint $(T_{A_0})^*$.
:::

## 직관

수반사상은 실내적공간의 [[adjoint-map|수반사상]]처럼 내적 안에서 $T$를 첫째 자리에서 둘째 자리로 옮기는 사상입니다. $Tv$와 $w$를 내적하는 대신, $v$는 그대로 두고 $w$를 $T^*$로 $V$에 보낸 뒤 $V$에서 내적해도 값이 같습니다. 비유하면 내적이 "$w$를 기준으로 재는 측정"일 때, 물건 $v$를 $T$로 옮긴 뒤 재는 것과 기준 $w$를 $T^*$로 옮겨 놓고 물건을 제자리에서 재는 것이 모든 $v$와 모든 $w$에서 같은 값을 준다는 것입니다. 이 비유에서 "모든 $v$와 모든 $w$"는 정의의 두 한정 기호입니다.

복소수에서 달라지는 곳은 스칼라배입니다. 내적의 둘째 자리는 켤레선형이므로 $T$를 $\alpha$배하면 수반사상은 $\overline{\alpha}$배가 됩니다((3)의 (i)). 그래서 $V \ne \{0_V\}$이면 $(i)i_V$의 수반사상은 $(i)i_V$가 아니라 $(-i)i_V$입니다. 같은 까닭으로 행렬의 사상의 수반사상은 [[conjugate-transpose|켤레전치]]의 사상입니다((4)). 성분 가운데 실수가 아닌 것이 있는 행렬에서는 켤레전치가 전치행렬과 다르므로(켤레전치의 (6)), 수반사상이 전치행렬의 사상이 아닙니다.

존재는 복소 리스 표현 정리에서 옵니다. $w$를 하나 고정하면 $v$에서의 값이 $\langle Tv, w \rangle$인 함수는 내적이 첫째 자리에 대해 선형이므로 $\mathbb{C}$-선형 함수이고, 그것을 나타내는 벡터가 정확히 하나 있습니다. 그 벡터가 $T^* w$입니다. 수반사상은 하나뿐이므로, 어떤 함수가 정의의 등식을 만족하는지만 보면 그것이 수반사상입니다. (3)의 계산 법칙은 모두 이렇게 증명됩니다.

## 성질의 증명

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "사상의 ($n$)"은 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙을 쓴다. 정의역이 같은 두 함수가 같다는 것은 [[function|함수]]의 같음, 곧 모든 점에서 값이 같다는 것으로 보인다.

**(1)의 증명.** $w \in W$를 고정하자. 내적의 (1)의 둘째 문장에 의해 $x \in W$에서의 값이 $\langle x, w \rangle$인 함수 $W \to \mathbb{C}$는 $\mathbb{C}$-선형사상이고, 선형사상의 (1)에 의해 그것과 $T$의 합성, 곧 $v$에서의 값이 $\langle Tv, w \rangle$인 함수 $g_w : V \to \mathbb{C}$는 $\mathbb{C}$-선형사상이다. $V$는 유한차원이므로 [[complex-riesz-representation|복소 리스 표현 정리]]의 (1)에 의해 모든 $v \in V$에서 $g_w(v) = \langle v, u \rangle$인 $u \in V$가 정확히 하나 있다. 이것을 $u_w$라 하자. 각 $w \in W$에 $V$의 원소 $u_w$가 정확히 하나 정해지므로, 순서쌍 $(w, u_w)$ 전체의 집합은 함수의 정의에 의해 $W$에서 $V$로의 함수이다. 이 함수를 $S_0$이라 하면 모든 $v$, $w$에서 $\langle Tv, w \rangle = g_w(v) = \langle v, S_0 w \rangle$이므로 $S_0$은 $T$의 수반사상이다.

유일성: $S : W \to V$도 $T$의 수반사상이면, 각 $w$에서 $Sw$는 모든 $v$에서 $g_w(v) = \langle v, Sw \rangle$를 만족하므로 리스 표현 정리의 (1)의 유일성에 의해 $Sw = u_w = S_0 w$이다. 따라서 $S = S_0$이다.

선형성: $w, w' \in W$이고 $\alpha \in \mathbb{C}$라 하자. 모든 $v \in V$에서, 수반사상의 정의와 내적의 (1)의 첫 문장에 의해
$$
\begin{aligned}
&\langle v, S_0(w + w') \rangle \\
&= \langle Tv, w + w' \rangle \\
&= \langle Tv, w \rangle + \langle Tv, w' \rangle \\
&= \langle v, S_0 w \rangle + \langle v, S_0 w' \rangle \\
&= \langle v, S_0 w + S_0 w' \rangle
\end{aligned}
$$
이고
$$
\begin{aligned}
&\langle v, S_0(\alpha w) \rangle \\
&= \langle Tv, \alpha w \rangle = \overline{\alpha} \langle Tv, w \rangle \\
&= \overline{\alpha} \langle v, S_0 w \rangle \\
&= \langle v, \alpha S_0 w \rangle
\end{aligned}
$$
이다. 마지막 등식은 내적의 (1)의 $\langle y, \alpha x \rangle = \overline{\alpha} \langle y, x \rangle$이다. 모든 $v$에서 두 벡터와의 내적이 같으므로, 내적의 (7)의 첫 문장을 자리를 바꾼 등식으로 쓰면 $S_0(w + w') = S_0 w + S_0 w'$이고 $S_0(\alpha w) = \alpha S_0 w$이다. 따라서 $S_0$은 $\mathbb{C}$-선형사상이다. 마지막 문장은 $T^* = S_0$과 $u_w$의 정의이다.

**(2)의 증명.** 내적의 조건 (i)을 두 번 쓰면 $\langle T^* w, v \rangle = \overline{\langle v, T^* w \rangle} = \overline{\langle Tv, w \rangle} = \langle w, Tv \rangle$이다. 거꾸로 $S$가 모든 $v$, $w$에서 $\langle Sw, v \rangle = \langle w, Tv \rangle$를 만족하면, 같은 방식으로 $\langle v, Sw \rangle = \overline{\langle Sw, v \rangle} = \overline{\langle w, Tv \rangle} = \langle Tv, w \rangle$이므로 $S$는 $T$의 수반사상이고, (1)의 유일성에 의해 $S = T^*$이다.

**(3)의 증명.** 각 경우에 오른쪽의 함수가 왼쪽의 사상의 수반사상의 정의를 만족함을 보이면 (1)의 유일성에 의해 두 쪽이 같다. $v \in V$, $w \in W$, $x \in U$는 임의이다. 사상의 (1)에 의해 $L(V, W)$와 $L(W, V)$의 덧셈과 스칼라배는 값마다의 덧셈과 스칼라배이다.

(i) 내적의 (1)에 의해
$$
\begin{aligned}
&\langle (T_1 + T_2) v, w \rangle \\
&= \langle T_1 v, w \rangle + \langle T_2 v, w \rangle \\
&= \langle v, T_1^* w \rangle + \langle v, T_2^* w \rangle \\
&= \langle v, (T_1^* + T_2^*) w \rangle
\end{aligned}
$$
이다. 또 내적의 조건 (ii)와 내적의 (1), 켤레의 (1)의 $\overline{\overline{\alpha}} = \alpha$에 의해
$$
\begin{aligned}
&\langle (\alpha T) v, w \rangle \\
&= \alpha \langle Tv, w \rangle = \alpha \langle v, T^* w \rangle \\
&= \langle v, \overline{\alpha}\, T^* w \rangle \\
&= \langle v, (\overline{\alpha} T^*) w \rangle
\end{aligned}
$$
이다.

(ii) 사상의 (2)에 의해 $T \circ R \in L(U, W)$이고, $U$, $W$는 유한차원이므로 (1)에 의해 그 수반사상이 있다. $R$과 $T$의 수반사상의 정의를 차례로 쓰면 $\langle T(Rx), w \rangle = \langle Rx, T^* w \rangle = \langle x, R^*(T^* w) \rangle$이다.

(iii) (1)에 의해 $T^* \in L(W, V)$이므로 그 수반사상 $(T^*)^* : V \to W$는 모든 $w \in W$, $v \in V$에서 $\langle T^* w, v \rangle = \langle w, (T^*)^* v \rangle$인 하나뿐인 함수이다. (2)에 의해 $T$가 이 등식을 만족하므로 $(T^*)^* = T$이다.

(iv) $v, v' \in V$에서 $\langle i_V v, v' \rangle = \langle v, v' \rangle = \langle v, i_V v' \rangle$이다. 사상의 (1)의 영사상에 대하여 내적의 (2)에 의해 $\langle o v, w \rangle = \langle 0_W, w \rangle = 0 = \langle v, 0_V \rangle = \langle v, o w \rangle$이다.

(v) (i)과 (iv)에 의해 $(\lambda i_V)^* = \overline{\lambda} (i_V)^* = \overline{\lambda}\, i_V$이다. 사상의 (1)에 의해 $L(V, V)$는 $\mathbb{C}$ 위의 벡터공간이고 $-(\lambda i_V) = (-1)(\lambda i_V)$이다. (i)과, 켤레의 (2)의 $\overline{-z} = -\overline{z}$와 켤레의 (4)의 $\overline{\iota(1)} = \iota(1)$([[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(1) = 1$)에서 나오는 $\overline{-1} = -1$에 의해 $\bigl((-1)(\lambda i_V)\bigr)^* = (-1)(\overline{\lambda}\, i_V) = -(\overline{\lambda}\, i_V)$이다. 다시 (i)에 의해 $(T + (-(\lambda i_V)))^* = T^* + (-(\overline{\lambda}\, i_V)) = T^* - \overline{\lambda}\, i_V$이다.

**(4)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^n$, $\mathbb{C}^m$은 유한차원이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 표준내적은 복소 내적이다. 사상의 (3)의 (i)에 의해 $T_A$와 $T_{A^*}$는 $\mathbb{C}$-선형사상이다($A^*$는 $n \times m$ 행렬이다). [[conjugate-transpose|켤레전치]]의 (4)에 의해 모든 $z \in \mathbb{C}^n$, $w \in \mathbb{C}^m$에서 $\langle T_A z, w \rangle = \langle Az, w \rangle = \langle z, A^* w \rangle = \langle z, T_{A^*} w \rangle$이므로, (1)의 유일성에 의해 $(T_A)^* = T_{A^*}$이다. $R \in L(\mathbb{C}^n, \mathbb{C}^m)$이면 사상의 (4)에 의해 $R = T_{[R]}$이므로 $R^* = T_{[R]^*}$이고, 같은 항목의 (4)의 $[T_B] = B$에 의해 $[R^*] = [R]^*$이다.

**(5)의 증명.** (i) $H = [T]_{\mathcal{C}\mathcal{B}}$라 하자. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $Tb_k = \sum_{j=1}^{m} h_{j,k} c_j$이다. $\mathcal{C}$는 정규직교 열이므로 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (7)의 마지막 문장에 의해 모든 $j$에서 $h_{j,k} = \langle Tb_k, c_j \rangle$이다.

(ii) (1)에 의해 $T^* \in L(W, V)$이므로 $[T^*]_{\mathcal{B}\mathcal{C}}$는 $n \times m$ 행렬이고, $([T]_{\mathcal{C}\mathcal{B}})^*$도 $n \times m$ 행렬이다. $k \in \{1, \dots, n\}$, $j \in \{1, \dots, m\}$이라 하자. (i)을 $T^*$와 정의역의 정규직교 기저 $\mathcal{C}$, 공역의 정규직교 기저 $\mathcal{B}$에 쓰면 $[T^*]_{\mathcal{B}\mathcal{C}}$의 $(k, j)$ 성분은 $\langle T^* c_j, b_k \rangle$이다. (2)와 내적의 조건 (i)에 의해 이것은 $\langle c_j, Tb_k \rangle = \overline{\langle Tb_k, c_j \rangle}$이고, (i)에 의해 $[T]_{\mathcal{C}\mathcal{B}}$의 $(j, k)$ 성분의 켤레이며, 켤레전치의 (1)에 의해 $([T]_{\mathcal{C}\mathcal{B}})^*$의 $(k, j)$ 성분이다. 모든 성분이 같으므로 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 두 행렬은 같다. $W = V$, $\mathcal{C} = \mathcal{B}$이면 $[\,\cdot\,]_{\mathcal{B}}$는 $[\,\cdot\,]_{\mathcal{B}\mathcal{B}}$의 줄임이다.

**(6)의 증명.** 선형사상의 (4)에 의해 [[inverse-function|역함수]] $T^{-1} : W \to V$는 $\mathbb{C}$-선형사상이고, 역함수의 정의 뒤의 두 등식에 의해 $T^{-1} \circ T = i_V$, $T \circ T^{-1} = i_W$이다. (3)의 (ii)를 $T^{-1}$과 $R = T$에 쓰고 (iv)를 쓰면 $T^* \circ (T^{-1})^* = (T^{-1} \circ T)^* = (i_V)^* = i_V$이고, (ii)를 $T$와 $R = T^{-1}$에 쓰고 (iv)를 $W$에 쓰면 $(T^{-1})^* \circ T^* = (T \circ T^{-1})^* = (i_W)^* = i_W$이다. 첫 등식에 의해 모든 $v \in V$는 $T^*\bigl((T^{-1})^* v\bigr) = v$이므로 $T^* : W \to V$는 [[injective-surjective-bijective|전사]]이고, 둘째 등식에 의해 $T^* w = T^* w'$이면 $w = (T^{-1})^*(T^* w) = (T^{-1})^*(T^* w') = w'$이므로 $T^*$는 단사이다. 따라서 $T^*$는 전단사인 $\mathbb{C}$-선형사상, 곧 동형사상이다. 각 $v \in V$에서 $(T^*)^{-1}(v)$는 $T^* w = v$인 하나뿐인 $w$이고, 첫 등식에 의해 $w = (T^{-1})^* v$가 그것이므로 $(T^*)^{-1} = (T^{-1})^*$이다.

**(7)의 증명.** (4)와 켤레전치의 (6)에 의해 $(T_{\iota(A_0)})^* = T_{\iota(A_0)^*} = T_{\iota(A_0^T)}$이다. 사상의 (4)에 의해 그 행렬은 $\iota(A_0^T)$이다. [[adjoint-map|수반사상]]의 (4)에 의해 실내적공간 사이의 $T_{A_0}$의 수반사상은 $T_{A_0^T}$이고, 사상의 (6)에 의해 그 행렬은 $A_0^T$이다. 따라서 $(T_{\iota(A_0)})^*$의 행렬은 $(T_{A_0})^*$의 행렬 $A_0^T$를 복소수로 옮긴 $\iota(A_0^T)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ 에서 ℂ² 로의 사상의 수반사상]
[[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적 $z\overline{w}$를 준 $\mathbb{C}$와 표준내적을 준 $\mathbb{C}^2$를 봅시다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 두 공간은 유한차원입니다. 복소수 $t$에서의 값이 $t(1, i) = (t, it)$인 함수 $T : \mathbb{C} \to \mathbb{C}^2$는 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (ii)에 의해 $T(s + t) = Ts + Tt$, $T(\alpha t) = \alpha(Tt)$이므로 $\mathbb{C}$-선형사상입니다. $w = (w_1, w_2) \in \mathbb{C}^2$이면 켤레의 법칙으로
$$
\begin{aligned}
\langle Tt, w \rangle &= t\,\overline{w_1} + it\,\overline{w_2} \\
&= t\,\overline{w_1 - i w_2} = \langle t, w_1 - i w_2 \rangle
\end{aligned}
$$
입니다($\overline{w_1 - iw_2} = \overline{w_1} - \overline{i}\,\overline{w_2} = \overline{w_1} + i\overline{w_2}$). 따라서 정의에 의해 $T^* w = w_1 - i w_2$입니다. 계수에 $i$가 아니라 $-i$가 붙습니다. $T^*(Tt) = t - i \cdot it = 2t$이므로 $T^*$는 $T$의 역사상도 아닙니다.
:::

:::counterexample[가중치 (2, 1) 의 내적에서 수반사상이 켤레전치의 사상이 아닌 예]
$\mathbb{C}^2$에 [[complex-inner-product-examples|복소 내적공간의 예]]의 (1)의 가중치 $c = (2, 1)$을 곱한 합 $\langle z, w \rangle_c = 2 z_1 \overline{w_1} + z_2 \overline{w_2}$를 줍니다. 가중치가 모두 양수이므로 그 항목의 (1)의 (iii)에 의해 복소 내적입니다. $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$이면 $Az = (z_2, 0)$이고 $A^* = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$, $A^* w = (0, w_1)$입니다.

$w$에서의 값이 $(0, 2 w_1)$인 함수 $S$를 보면, 모든 $z$, $w$에서 $\langle Az, w \rangle_c = 2 z_2 \overline{w_1}$이고 $\langle z, Sw \rangle_c = 2 z_1 \overline{0} + z_2\, \overline{2 w_1} = 2 z_2 \overline{w_1}$이므로, 이 내적에 관한 $T_A$의 수반사상은 $S$입니다. 그런데 $z = w = (1, 1)$에서 $\langle z, A^* w \rangle_c = 0 + 1 = 1$이고 $\langle Az, w \rangle_c = 2$이므로 $T_{A^*}$는 이 내적에 관한 수반사상이 아닙니다. 이 내적에서는 $\langle e_1, e_1 \rangle_c = 2$이어서 표준기저가 정규직교 기저가 아니므로 (4), (5)와 어긋나지 않습니다.
:::

## 확인 질문

:::check[$V \ne \{0_V\}$이고 $T = (i)\,i_V$이면 $T^*$는 무엇이고, $T^* = T$인가?]
(3)의 (v)의 첫 등식(또는 (i)과 (iv))에 의해 $T^* = \overline{i}\, i_V = (-i)\, i_V$입니다. 정의로 보아도 $\langle iv, v' \rangle = i \langle v, v' \rangle = \langle v, -i v' \rangle$입니다. $v \ne 0_V$이면 $iv - (-i)v = 2iv \ne 0_V$이므로 $T^* \ne T$입니다.
:::

:::check[$b_1, b_2$가 $V$의 정규직교 기저이고 $Tb_1 = b_2$, $Tb_2 = 0_V$이면 $T^* b_1$과 $T^* b_2$는 무엇인가?]
(5)의 (i)에 의해 $\mathcal{B} = b_1, b_2$에 관한 $T$의 행렬의 $(j, k)$ 성분은 $\langle Tb_k, b_j \rangle$이므로 $[T]_{\mathcal{B}} = \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$이고, (5)의 (ii)에 의해 $[T^*]_{\mathcal{B}} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$입니다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (2)에 의해 $T^* b_1 = 0_V$이고 $T^* b_2 = b_1$입니다. 확인하면 $\langle Tb_1, b_2 \rangle = 1 = \langle b_1, T^* b_2 \rangle$입니다.
:::
