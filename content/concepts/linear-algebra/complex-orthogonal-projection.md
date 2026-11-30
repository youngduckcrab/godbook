---
title: 복소 내적공간의 직교사영
title_en: Orthogonal Projection in a Complex Inner Product Space
aliases: [복소 직교사영, 직교사영, 베셀 부등식, orthogonal projection, Bessel's inequality]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간 V 의 부분공간 E 와 v ∈ V 에 대해, E 에 속하고 v − w 가 E 와 직교하는 w 를 v 의 E 로의 직교사영이라 한다. 직교사영은 있으면 하나뿐이고 E 의 원소 가운데 v 에 가장 가까운 것과 같다. E 가 영벡터가 없는 직교하는 열 u₁, …, uᵣ 로 생성되면 직교사영은 계수가 ⟨v, uₖ⟩ 를 ‖uₖ‖² 으로 나눈 일차결합이다. 모든 v 에 직교사영이 있으면 그것을 값으로 하는 사영 사상은 ℂ-선형이고, 직교사영의 노름은 v 의 노름 이하이다(베셀 부등식).
requires: [function, inverse-function, absolute-value, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, orthogonal-projection, complex-inner-product-space, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 3절 Orthogonal projection and Gram-Schmidt orthogonalization 의 Definition 3.1, Theorem 3.2, pp.129–130; Proposition 3.3, Remark 3.4, p.130; Proposition 3.3 의 증명, p.131; 3절 연습문제 3.4, 3.5, 3.6, p.134; 4절 4.1.1 Geometric approach, p.136
    checked: original
    note: "정의는 출처 Definition 3.1(p.129)이다. 출처는 직교사영을 P_E v 로 쓰고, 이 항목은 선형대수 3 의 '직교사영' 항목과 같은 기호 proj_E 를 쓴다. (2)의 정방향(가장 가까운 원소이고, 같은 거리이면 같은 원소)은 출처 Theorem 3.2(pp.129–130)이고 출처의 증명도 피타고라스 식의 정방향만 쓴다. 출처는 Theorem 3.2 를 유일성의 근거로 들고, 이 항목은 유일성을 (1)에서 내적으로 증명했다. (2)의 '정확히 ~일 때'는 출처 4.1.1절(p.136)이 최소제곱에서 ‖Ax − b‖ 가 최소인 것은 정확히 Ax = P_{Ran A} b 일 때라고 적는 것과 같은 내용이다. 출처는 그것을 직교사영의 존재와 Theorem 3.2 에 기대어 적고, 이 항목은 역방향(가장 가까운 원소이면 직교사영)을 직교사영의 존재를 가정하지 않고 w + ty 와 비교해 증명했다. (3)은 출처 Proposition 3.3 과 그 증명(p.131)이고, 출처는 직교 기저로 진술한 뒤 p.130 에서 직교계(기저가 아닌 것)에 쓴 식이 그 생성으로의 사영을 준다고 적는다. 출처의 증명(p.131)은 'v − w ⊥ v_k, k = 1, 2, . . . , n' 이라 적고, 바로 다음 계산은 k = 1, 2, . . . , r 에 대해 한다. (4)의 선형성은 출처 Remark 3.4(p.130)이고, 출처는 식 (3.1)로 보는 길과 정의와 유일성으로 보는 길을 둘 다 적는다. 출처는 둘째 길의 식을 'αx + βy − (αP_E x − βP_E y)' 로 적고, 결론은 P_E(αx + βy) = αP_E x + βP_E y 로 적는다. (5)는 출처의 Theorem 3.2 증명과 같은 피타고라스 식에서 나온다. 예시 'ℂ³ 의 벡터를 두 벡터의 생성으로 사영하기'는 출처 연습문제 3.5(p.134)가 서로 직교하는 두 실수 벡터의 생성으로의 사영을 구하라고 하는 것과 같은 발상이다. 확인 질문 '정규직교 열 $u_1, u_2$와 $v$에서 $\\langle v, u_1 \\rangle = 1 + i$, $\\langle v, u_2 \\rangle = 1$, $\\lVert v \\rVert^2 = 5$이면 $v$에서 $\\operatorname{span}_{\\mathbb{C}}(u_1, u_2)$까지의 가장 짧은 거리의 제곱은 무엇인가?'는 출처 연습문제 3.6(p.134)이 사영을 구하지 않고 거리를 구할 수 있는지 묻는 것과 같은 발상이고, 연습문제 3.4(p.134)도 사영이 아니라 거리만 구하라고 한다. 출처 Remark 3.5(p.130)의 사영행렬 Σ ‖v_k‖⁻² v_k v_k* 는 켤레전치가 필요해 이 항목에 두지 않았다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(피타고라스 역의 복소 반례, 출처 오식 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이고 $E$가 $V$의 부분공간이며 $v \in V$라 하자. 읽는 약속은 복소 내적공간의 것이다. 부분공간과 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]에서 $F = \mathbb{C}$로 둔 것이고, 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 직교 $\perp$, 직교하는 열, 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 것이다. $w \in V$가 **$v$의 $E$로의 직교사영**(orthogonal projection of $v$ onto $E$)인 것은 정확히 $w \in E$이고 $v - w \perp E$일 때이다.

다음이 성립한다. 아래에서 $v$는 $V$의 임의의 원소이다.

1. (판정과 유일성) $w \in E$일 때, $v - w \perp E$인 것은 정확히 모든 $y \in E$에서 $\langle w, y \rangle = \langle v, y \rangle$일 때이다. $u_1, \dots, u_r$이 $V$의 벡터의 열이고 $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$이면, 이것은 또 정확히 모든 $k \in \{1, \dots, r\}$에서 $\langle w, u_k \rangle = \langle v, u_k \rangle$일 때이다. $v$의 $E$로의 직교사영은 있으면 하나뿐이다. $v \in E$이면 $v$의 $E$로의 직교사영이 있고 그것은 $v$ 자신이다. 거꾸로 $v$의 $E$로의 직교사영이 있고 $v$와 같으면 $v \in E$이다.
2. (가장 가까운 원소) $w \in E$라 하자. $w$가 $v$의 $E$로의 직교사영인 것은 정확히 $E$의 모든 원소 $x$에서 $\lVert v - w \rVert \le \lVert v - x \rVert$일 때이다. $w$가 직교사영이면 $E$의 모든 원소 $x$에서
   $$
   \begin{aligned}
   \lVert v - x \rVert^2 &= \lVert v - w \rVert^2 \\
   &\quad + \lVert x - w \rVert^2
   \end{aligned}
   $$
   이고, $x \in E$이면서 $\lVert v - x \rVert = \lVert v - w \rVert$이면 $x = w$이다.
3. (직교하는 열로 생성될 때) $r \ge 0$이 정수이고 $u_1, \dots, u_r$이 모든 항이 영벡터가 아닌 직교하는 열이며 $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$이라 하자. 그러면 $V$의 모든 $v$에 $E$로의 직교사영이 있고, 그것은
   $$
   \sum_{k=1}^{r} \langle v, u_k \rangle \lVert u_k \rVert^{-2}\, u_k
   $$
   이다. 계수 $\langle v, u_k \rangle \lVert u_k \rVert^{-2}$는 $\langle v, u_k \rangle\, \iota\bigl((\lVert u_k \rVert^2)^{-1}\bigr)$이고, 첫째 자리가 $v$이다. $u_1, \dots, u_r$이 정규직교 열이면 직교사영은 $\sum_{k=1}^{r} \langle v, u_k \rangle u_k$이다. $r = 0$, 곧 $E = \{0_V\}$이면 직교사영은 $0_V$이다. 특히 $E$를 복소 내적공간으로 볼 때 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]를 가지면 모든 $v$에 $E$로의 직교사영이 있다.
4. (사상 $\operatorname{proj}_E$) $V$의 모든 $v$에 $E$로의 직교사영이 있다고 하자. (1)에 의해 그것은 $v$마다 하나로 정해지므로 $v$에서의 값이 $v$의 $E$로의 직교사영인 함수 $V \to V$가 있다. 이 함수를 $\operatorname{proj}_E$로 쓴다. 기호 $\operatorname{proj}_E$는 모든 $v$에 직교사영이 있을 때만 쓰고, [[orthogonal-projection|직교사영]]의 실내적공간의 $\operatorname{proj}_E$와 같은 글자이지만 $E$가 복소 내적공간의 부분공간이면 이 항목의 뜻이다. 다음이 성립한다.
   - (i) $\operatorname{proj}_E$는 [[linear-maps-over-a-field|체 위의 선형사상]]의 뜻에서 $\mathbb{C}$-선형사상이다.
   - (ii) 모든 $v$에서 $\operatorname{proj}_E v \in E$이고 $v - \operatorname{proj}_E v \perp E$이다. $\operatorname{proj}_E$의 상은 $E$이다.
   - (iii) $\operatorname{proj}_E v = v$인 것은 정확히 $v \in E$일 때이다. 특히 $E$의 모든 원소 $x$에서 $\operatorname{proj}_E x = x$이다.
5. (베셀 부등식) $w$가 $v$의 $E$로의 직교사영이면 $\lVert v \rVert^2 = \lVert w \rVert^2 + \lVert v - w \rVert^2$이고 $\lVert w \rVert \le \lVert v \rVert$이다. $\lVert w \rVert = \lVert v \rVert$인 것은 정확히 $v \in E$일 때이다. 따라서 $u_1, \dots, u_r$이 $V$의 정규직교 열이면
   $$
   \sum_{k=1}^{r} |\langle v, u_k \rangle|^2 \le \lVert v \rVert^2
   $$
   이고(**베셀 부등식**, Bessel's inequality. 왼쪽은 환 $\mathbb{R}$에서의 합), 등호는 정확히 $v \in \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$일 때 성립한다.
6. (두 끝의 경우) 모든 $v$에서 $v$의 $\{0_V\}$로의 직교사영은 $0_V$이고, $v$의 $V$로의 직교사영은 $v$이다. 곧 $\operatorname{proj}_{\{0_V\}}$는 모든 값이 $0_V$인 함수이고 $\operatorname{proj}_V$는 [[inverse-function|항등함수]] $i_V$이다.
:::

:::english
Let $V$ be a complex inner product space, $E$ a subspace of $V$, and $v \in V$. The reading convention is that of complex inner product spaces. Subspaces and the span $\operatorname{span}_{\mathbb{C}}$ are those of span and independence over a field with $F = \mathbb{C}$; the norm is that of the norm in a complex inner product space, and orthogonality $\perp$, orthogonal sequences and orthonormal sequences are those of orthogonality and orthogonal sequences in a complex inner product space. An element $w \in V$ is the **orthogonal projection of $v$ onto $E$** exactly when $w \in E$ and $v - w \perp E$.

The following hold. Below, $v$ is an arbitrary element of $V$.

1. (Criterion and uniqueness) For $w \in E$, $v - w \perp E$ exactly when $\langle w, y \rangle = \langle v, y \rangle$ for every $y \in E$. If $u_1, \dots, u_r$ is a sequence of vectors of $V$ and $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$, this happens also exactly when $\langle w, u_k \rangle = \langle v, u_k \rangle$ for every $k \in \{1, \dots, r\}$. The orthogonal projection of $v$ onto $E$, if it exists, is unique. If $v \in E$, the orthogonal projection of $v$ onto $E$ exists and is $v$ itself. Conversely, if the orthogonal projection of $v$ onto $E$ exists and equals $v$, then $v \in E$.
2. (The closest element) Let $w \in E$. Then $w$ is the orthogonal projection of $v$ onto $E$ exactly when $\lVert v - w \rVert \le \lVert v - x \rVert$ for every element $x$ of $E$. If $w$ is the orthogonal projection, then for every element $x$ of $E$
   $$
   \begin{aligned}
   \lVert v - x \rVert^2 &= \lVert v - w \rVert^2 \\
   &\quad + \lVert x - w \rVert^2,
   \end{aligned}
   $$
   and if $x \in E$ and $\lVert v - x \rVert = \lVert v - w \rVert$, then $x = w$.
3. (When $E$ is spanned by an orthogonal sequence) Let $r \ge 0$ be an integer, $u_1, \dots, u_r$ an orthogonal sequence none of whose terms is the zero vector, and $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$. Then every $v$ in $V$ has an orthogonal projection onto $E$, namely
   $$
   \sum_{k=1}^{r} \langle v, u_k \rangle \lVert u_k \rVert^{-2}\, u_k.
   $$
   The coefficient $\langle v, u_k \rangle \lVert u_k \rVert^{-2}$ is $\langle v, u_k \rangle\, \iota\bigl((\lVert u_k \rVert^2)^{-1}\bigr)$, with $v$ in the first slot. If $u_1, \dots, u_r$ is orthonormal, the orthogonal projection is $\sum_{k=1}^{r} \langle v, u_k \rangle u_k$. If $r = 0$, that is, $E = \{0_V\}$, the orthogonal projection is $0_V$. In particular, if $E$, regarded as a complex inner product space, has an orthonormal basis, then every $v$ has an orthogonal projection onto $E$.
4. (The map $\operatorname{proj}_E$) Suppose every $v$ in $V$ has an orthogonal projection onto $E$. By (1) it is determined uniquely by $v$, so there is a function $V \to V$ whose value at $v$ is the orthogonal projection of $v$ onto $E$. We write this function as $\operatorname{proj}_E$. The symbol $\operatorname{proj}_E$ is used only when every $v$ has an orthogonal projection, and although it is the same glyph as $\operatorname{proj}_E$ for real inner product spaces in orthogonal projection, it has the meaning of this entry when $E$ is a subspace of a complex inner product space. The following hold.
   - (i) $\operatorname{proj}_E$ is a $\mathbb{C}$-linear map in the sense of linear maps over a field.
   - (ii) For every $v$, $\operatorname{proj}_E v \in E$ and $v - \operatorname{proj}_E v \perp E$. The range of $\operatorname{proj}_E$ is $E$.
   - (iii) $\operatorname{proj}_E v = v$ exactly when $v \in E$. In particular, $\operatorname{proj}_E x = x$ for every element $x$ of $E$.
5. (Bessel's inequality) If $w$ is the orthogonal projection of $v$ onto $E$, then $\lVert v \rVert^2 = \lVert w \rVert^2 + \lVert v - w \rVert^2$ and $\lVert w \rVert \le \lVert v \rVert$. Moreover, $\lVert w \rVert = \lVert v \rVert$ exactly when $v \in E$. Hence if $u_1, \dots, u_r$ is an orthonormal sequence of $V$, then
   $$
   \sum_{k=1}^{r} |\langle v, u_k \rangle|^2 \le \lVert v \rVert^2
   $$
   (**Bessel's inequality**; the left-hand side is a sum in the ring $\mathbb{R}$), with equality exactly when $v \in \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$.
6. (The two extreme cases) For every $v$, the orthogonal projection of $v$ onto $\{0_V\}$ is $0_V$, and the orthogonal projection of $v$ onto $V$ is $v$. That is, $\operatorname{proj}_{\{0_V\}}$ is the function all of whose values are $0_V$, and $\operatorname{proj}_V$ is the identity function $i_V$.
:::

## 직관

정의와 성질은 실내적공간의 [[orthogonal-projection|직교사영]]과 같은 꼴입니다. $v$에서 $E$로 수선을 내린 발이 직교사영이고, 그 발이 $E$에서 $v$에 가장 가까운 점입니다((2)). 비유로, 방 안의 한 점에서 바닥에 가장 가까운 곳은 그 점의 바로 아래이고, 그 아래로 내린 선은 바닥의 모든 방향과 수직이라는 것입니다. 비유가 맞아떨어지는 곳은 정의의 "$v - w$가 $E$의 모든 원소와 직교한다"입니다.

복소수에서 눈여겨볼 것은 (3)의 식의 자리 순서입니다. 계수는 $\langle v, u_k \rangle$를 $\lVert u_k \rVert^2$으로 나눈 것이고, $v$가 첫째 자리에 있습니다. 이 순서는 [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 (7)에서 계수를 꺼내는 식과 같습니다. 직교사영 $w$는 $E$의 원소이므로 $w = \sum c_k u_k$로 쓰이고, $\langle w, u_k \rangle = \langle v, u_k \rangle$이어야 하므로(정의를 (1)로 바꾼 것) 계수를 꺼내는 식이 곧 사영의 식입니다.

최소 거리 (2)의 정방향은 피타고라스 식의 정방향만 씁니다. 그 방향은 복소 내적공간에서도 참이므로(역이 거짓이라는 [[orthogonality-in-complex-inner-product-space|직교]]의 (5)의 (iv)와 상관없이) 증명이 실수의 경우와 같습니다. 역방향은 $w$를 $E$의 다른 원소 $w + ty$와 견주어 보입니다. 증명은 복소수 $t = \langle v - w, y \rangle \lVert y \rVert^{-2}$를 써서, 내적 $\langle v - w, y \rangle$의 실수부와 허수부가 $0$이라는 것을 한 번에 얻습니다.

## 성질의 증명

:::proof
아래에서 "직교의 ($n$)"은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "생성의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "벡터공간의 ($n$)"은 [[vector-space-over-a-field|체 위의 벡터공간]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체의 법칙과 [[ring-basic-properties|환의 기본 성질]]을, 실수끼리의 계산에는 [[real-number-arithmetic|실수의 계산 법칙]]을 쓴다. $\iota$는 같은 항목의 (2)에 의해 단사인 [[ring-homomorphism|환 준동형]]이다. $(V, +)$는 아벨군이므로 $V$의 원소 $g_1$, $g_2$, $g_3$에 대하여 $(g_1 - g_2) + (g_2 - g_3) = g_1 - g_3$이고 $g_2 + (g_1 - g_2) = g_1$이다. 부분공간 $E$는 생성의 부분공간의 정의 (ii), (iii)과 벡터공간의 (1)의 (iii)에 의해 차 $g_1 - g_2 = g_1 + (-1)g_2$에 대해 닫혀 있다.

**(1)의 증명.** $w \in E$라 하자. $v - w \perp E$는 모든 $y \in E$에서 $\langle v - w, y \rangle = 0$이라는 것이다. 내적의 (2)에 의해 $\langle v - w, y \rangle = \langle v, y \rangle - \langle w, y \rangle$이고, 이것이 $0$인 것은 정확히 $\langle w, y \rangle = \langle v, y \rangle$일 때이다. $E = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$이면 직교의 (4)에 의해 $v - w \perp E$인 것은 정확히 모든 $k$에서 $v - w \perp u_k$일 때이고, 같은 계산으로 이것은 정확히 모든 $k$에서 $\langle w, u_k \rangle = \langle v, u_k \rangle$일 때이다.

유일성: $w$와 $w'$이 둘 다 $v$의 $E$로의 직교사영이라 하자. 앞 문단에 의해 모든 $y \in E$에서 $\langle w, y \rangle = \langle v, y \rangle = \langle w', y \rangle$이다. $z = w - w'$은 $E$에 속하므로 $y = z$로 두면 내적의 (2)에 의해 $\langle z, z \rangle = \langle w, z \rangle - \langle w', z \rangle = 0$이다. 내적의 (4)에 의해 $z = 0_V$이고, 따라서 $w = w'$이다.

$v \in E$이면 $v - v = 0_V$이고 직교의 (2)에 의해 $0_V \perp E$이므로, $v$ 자신이 $v$의 직교사영이다. 거꾸로 $v$의 직교사영 $w$가 있고 $w = v$이면 정의에 의해 $v = w \in E$이다.

**(2)의 증명.** 먼저 $w$가 직교사영이고 $x \in E$라 하자. $z = w - x$는 $E$에 속하므로 $v - w \perp z$이고, $v - x = (v - w) + z$이다. 직교의 (5)의 (i)에 의해 $\lVert v - x \rVert^2 = \lVert v - w \rVert^2 + \lVert z \rVert^2$이고, 노름의 (3)에 의해 $\lVert z \rVert = \lVert x - w \rVert$이다. 이것이 둘째 문장의 등식이다. 노름의 (1)과 순서의 (4)의 (iv)에 의해 $0 \le \lVert x - w \rVert^2$이므로 순서의 (2)의 (i)에 의해 $\lVert v - w \rVert^2 \le \lVert v - x \rVert^2$이고, 노름의 (2)에 의해 $\lVert v - w \rVert \le \lVert v - x \rVert$이다. 또 $\lVert v - x \rVert = \lVert v - w \rVert$이면 두 제곱이 같으므로 등식에서 $\lVert x - w \rVert^2 = 0$이고, 노름의 (2)와 (1)에 의해 $\langle x - w, x - w \rangle = 0$이어서 $x - w = 0_V$, 곧 $x = w$이다.

거꾸로 $w \in E$이고 $E$의 모든 원소 $x$에서 $\lVert v - w \rVert \le \lVert v - x \rVert$라 하자. $a = v - w$로 둔다. (1)에 의해 모든 $y \in E$에서 $p = \langle a, y \rangle$가 $0$임을 보이면 된다. $y \in E$라 하자. $y = 0_V$이면 내적의 (2)에 의해 $p = 0$이다. $y \ne 0_V$이면 노름의 (1)에 의해 $0 < \lVert y \rVert$이고, $c = \lVert y \rVert^2$로 두면 순서의 (5)의 (i)에 의해 $0 < c$이다. 복소수 $t = p\, \iota(c^{-1})$로 두면 $x = w + ty$는 $E$에 속하고 $v - x = a - ty$이다. 노름의 (5)의 둘째 식, (3), 내적의 (1)에 의해
$$
\begin{aligned}
\lVert a - ty \rVert^2 &= \lVert a \rVert^2 + |t|^2 c \\
&\quad - 2 \operatorname{Re} \langle a, ty \rangle, \\
\langle a, ty \rangle &= \overline{t}\, p
\end{aligned}
$$
이다. 켤레의 (2), (4)에 의해 $\overline{t} = \overline{p}\, \iota(c^{-1})$이므로, 절댓값의 (2)에 의해 $\overline{t} p = \iota(|p|^2)\, \iota(c^{-1}) = \iota(|p|^2 c^{-1})$이고 [[complex-field|복소수체]]의 (2)의 (ii)에 의해 $\operatorname{Re}(\overline{t} p) = |p|^2 c^{-1}$이다. 절댓값의 (3)과 (5)에 의해 $|t| = |p|\, c^{-1}$이고(순서의 (6)의 (i)에 의해 $0 < c^{-1}$이므로 [[absolute-value|실수의 절댓값]]의 정의에 의해 $|c^{-1}| = c^{-1}$), 따라서 $|t|^2 c = |p|^2 c^{-1}$이다. $q = |p|^2 c^{-1}$로 두면
$$
\begin{aligned}
\lVert a - ty \rVert^2 &= \lVert a \rVert^2 + q - 2q \\
&= \lVert a \rVert^2 - q
\end{aligned}
$$
이다. 가정과 노름의 (2)에 의해 $\lVert a \rVert^2 \le \lVert a - ty \rVert^2 = \lVert a \rVert^2 - q$이므로 순서의 (2)의 (ii)에 의해 $0 \le -q$이고, 순서의 (3)의 (iii)에 의해 $q \le 0$이다. 한편 절댓값의 (1)과 순서의 (4)의 (iv)에 의해 $0 \le q$이므로 순서의 (1)의 (ii)에 의해 $q = 0$이다. $c^{-1} \ne 0$이므로 (K10)에 의해 $|p|^2 = 0$이고, 다시 (K10)에 의해 $|p| = 0$이며, 절댓값의 (1)에 의해 $p = 0$이다. 따라서 $w$는 직교사영이다.

**(3)의 증명.** 모든 $k$에서 $u_k \ne 0_V$이므로 노름의 (1)에 의해 $\lVert u_k \rVert^2 \ne 0$이고 계수가 정해진다. 계수의 열을 $c_k = \langle v, u_k \rangle\, \iota\bigl((\lVert u_k \rVert^2)^{-1}\bigr)$로 두고(각 $k$에서 식으로 정해진 복소수의 열) $w = \sum_{k=1}^{r} c_k u_k$라 하자. 생성의 정의에 의해 $w \in E$이다. 직교의 (7)에 의해 모든 $k$에서
$$
\langle w, u_k \rangle = c_k\, \iota(\lVert u_k \rVert^2) = \langle v, u_k \rangle
$$
이므로, (1)의 둘째 문장에 의해 $w$는 $v$의 $E$로의 직교사영이다. 정규직교 열이면 모든 $k$에서 $\lVert u_k \rVert^2 = 1$이고 $\iota(1^{-1}) = 1$이므로 $c_k = \langle v, u_k \rangle$이다. $r = 0$이면 생성의 정의에 의해 $E = \{0_V\}$이고 $w$는 빈 합 $0_V$이다. 마지막 문장: $E$의 정규직교 기저를 $b_1, \dots, b_e$라 하면 [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (5)에 의해 이것은 $V$의 정규직교 열이고 그 생성이 $E$이다. 정규직교 열의 항은 단위벡터여서 영벡터가 아니므로(노름의 (4)) 앞의 문장들이 이 열에 쓰인다.

**(4)의 증명.** 각 $v$에 $V$의 원소 하나가 정해지므로 $v$에서의 값이 그 원소인 함수 $V \to V$가 있다. (ii)의 첫 문장은 직교사영의 정의이다.

(i) $x, x' \in V$라 하자. $s = \operatorname{proj}_E x + \operatorname{proj}_E x'$은 $E$에 속하고, $y \in E$이면 내적의 (1)과 (1)의 판정에 의해 $\langle s, y \rangle = \langle \operatorname{proj}_E x, y \rangle + \langle \operatorname{proj}_E x', y \rangle = \langle x, y \rangle + \langle x', y \rangle = \langle x + x', y \rangle$이다. (1)에 의해 $s$는 $x + x'$의 직교사영이고, 유일성에 의해 $\operatorname{proj}_E(x + x') = s$이다. 복소수 $\alpha$에 대해서도 $\alpha \operatorname{proj}_E x \in E$이고 $\langle \alpha \operatorname{proj}_E x, y \rangle = \alpha \langle \operatorname{proj}_E x, y \rangle = \alpha \langle x, y \rangle = \langle \alpha x, y \rangle$이므로(내적의 조건 (ii)) $\operatorname{proj}_E(\alpha x) = \alpha \operatorname{proj}_E x$이다. 선형사상의 정의에 의해 $\operatorname{proj}_E$는 $\mathbb{C}$-선형사상이다.

(ii)의 둘째 문장: 모든 값이 $E$에 속하므로 상은 $E$에 포함된다. $x \in E$이면 (1)에 의해 $\operatorname{proj}_E x = x$이므로 $x$는 상에 속한다.

(iii) $v \in E$이면 (1)과 유일성에 의해 $\operatorname{proj}_E v = v$이다. 거꾸로 $\operatorname{proj}_E v = v$이면 (ii)에 의해 $v \in E$이다.

**(5)의 증명.** $w \in E$이고 $v - w \perp E$이므로 $v - w \perp w$이고, 직교의 (1)에 의해 $w \perp v - w$이다. $v = w + (v - w)$이므로 직교의 (5)의 (i)에 의해 $\lVert v \rVert^2 = \lVert w \rVert^2 + \lVert v - w \rVert^2$이다. $0 \le \lVert v - w \rVert^2$이므로 (2)의 증명에서와 같이 $\lVert w \rVert^2 \le \lVert v \rVert^2$이고 노름의 (2)에 의해 $\lVert w \rVert \le \lVert v \rVert$이다. $\lVert w \rVert = \lVert v \rVert$이면 두 제곱이 같으므로 $\lVert v - w \rVert^2 = 0$이어서 $v - w = 0_V$, 곧 $v = w \in E$이다. 거꾸로 $v \in E$이면 (1)과 유일성에 의해 $w = v$이다.

정규직교 열 $u_1, \dots, u_r$에 대해서는 $E' = \operatorname{span}_{\mathbb{C}}(u_1, \dots, u_r)$로 두자. 생성의 (2)의 (i)에 의해 $E'$은 부분공간이고, 정규직교 열의 항은 영벡터가 아니다(노름의 (4)). (3)에 의해 $w = \sum_{k} \langle v, u_k \rangle u_k$는 $v$의 $E'$으로의 직교사영이고, 직교의 (9)에 의해 $\lVert w \rVert^2 = \sum_{k} |\langle v, u_k \rangle|^2$이다. 앞 문단을 $E'$에 쓰면 이 값은 $\lVert v \rVert^2$ 이하이다. 등호는 노름의 (2)에 의해 정확히 $\lVert w \rVert = \lVert v \rVert$일 때이고, 앞 문단에 의해 이것은 정확히 $v \in E'$일 때이다.

**(6)의 증명.** 생성의 (1)의 (iii)에 의해 $\{0_V\}$와 $V$는 부분공간이다. $0_V \in \{0_V\}$이고 $v - 0_V = v$이며, $\{0_V\}$의 원소는 $0_V$뿐이고 직교의 (2)에 의해 $v \perp 0_V$이므로 $v - 0_V \perp \{0_V\}$이다. 따라서 $0_V$가 $v$의 $\{0_V\}$로의 직교사영이다. $v \in V$이므로 (1)에 의해 $v$의 $V$로의 직교사영은 $v$이고, $\operatorname{proj}_V$는 모든 $v$에서 값이 $v$인 함수, 곧 $i_V$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ³ 의 벡터를 두 벡터의 생성으로 사영하기]
표준내적을 준 $\mathbb{C}^3$에서 $u_1 = (1, i, 0)$, $u_2 = (0, 0, 1)$, $E = \operatorname{span}_{\mathbb{C}}(u_1, u_2)$, $v = (2, 0, 3i)$라 합시다. $\langle u_1, u_2 \rangle = 0$이므로 $u_1$, $u_2$는 영벡터가 없는 직교하는 열이고 $\lVert u_1 \rVert^2 = 2$, $\lVert u_2 \rVert^2 = 1$입니다. $\langle v, u_1 \rangle = 2 \cdot 1 + 0 \cdot \overline{i} + 3i \cdot 0 = 2$이고 $\langle v, u_2 \rangle = 3i$이므로 (3)에 의해 직교사영은 $w = \tfrac{2}{2} u_1 + 3i\, u_2 = (1, i, 3i)$입니다. $v - w = (1, -i, 0)$이고 $\langle v - w, u_1 \rangle = 1 + (-i)\overline{i} = 1 + (-i)(-i) = 1 - 1 = 0$, $\langle v - w, u_2 \rangle = 0$이므로 정의대로 $v - w \perp E$입니다. (5)도 맞습니다. $\lVert v \rVert^2 = 4 + 9 = 13$, $\lVert w \rVert^2 = 1 + 1 + 9 = 11$, $\lVert v - w \rVert^2 = 2$입니다.
:::

:::counterexample[(3)의 계수에서 자리를 바꾼 식이 직교사영이 아닌 예]
위 예시에서 계수를 $\langle u_k, v \rangle \lVert u_k \rVert^{-2}$로 바꾸면 $\langle u_1, v \rangle = \overline{2} = 2$, $\langle u_2, v \rangle = \overline{3i} = -3i$이므로 $w' = u_1 - 3i\, u_2 = (1, i, -3i)$가 나옵니다. $v - w' = (1, -i, 6i)$이고 $\langle v - w', u_2 \rangle = 6i \ne 0$이어서 $w'$은 직교사영이 아닙니다. 실제로 $\lVert v - w' \rVert^2 = 1 + 1 + 36 = 38$로 $\lVert v - w \rVert^2 = 2$보다 큽니다.
:::

## 확인 질문

:::check[복소 내적공간 $\mathbb{C}^2$에서 $E = \operatorname{span}_{\mathbb{C}}((1, i))$이면 $v = (0, 1)$의 $E$로의 직교사영은 무엇인가?]
$u = (1, i)$에서 $\langle v, u \rangle = 0 \cdot 1 + 1 \cdot \overline{i} = -i$이고 $\lVert u \rVert^2 = 2$이므로 (3)에 의해 직교사영은 $-\tfrac{i}{2}(1, i) = (-\tfrac{i}{2}, \tfrac{1}{2})$입니다. $v$에서 빼면 $(\tfrac{i}{2}, \tfrac{1}{2})$이고, 이것과 $u$의 내적은 $\tfrac{i}{2} + \tfrac{1}{2}\overline{i} = \tfrac{i}{2} - \tfrac{i}{2} = 0$입니다.
:::

:::check[정규직교 열 $u_1, u_2$와 $v$에서 $\langle v, u_1 \rangle = 1 + i$, $\langle v, u_2 \rangle = 1$, $\lVert v \rVert^2 = 5$이면 $v$에서 $\operatorname{span}_{\mathbb{C}}(u_1, u_2)$까지의 가장 짧은 거리의 제곱은 무엇인가?]
(3)에 의해 직교사영은 $w = (1 + i)u_1 + u_2$이고 [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 (9)에 의해 $\lVert w \rVert^2 = |1 + i|^2 + 1 = 3$입니다. (5)에 의해 $\lVert v - w \rVert^2 = 5 - 3 = 2$이고, (2)에 의해 이것이 가장 짧은 거리의 제곱입니다.
:::
