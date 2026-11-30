---
title: 복소 그람–슈미트 과정과 정규직교 기저의 존재
title_en: The Complex Gram–Schmidt Process and the Existence of Orthonormal Bases
aliases: [복소 그람–슈미트 과정, 그람–슈미트 과정, 정규직교 기저의 존재, 정규직교 기저로 늘리기, complex Gram–Schmidt process, Gram–Schmidt orthogonalization]
kind: theorem
field: linear-algebra
msc: ["15A63", "65F25"]
level: undergrad
summary: 복소 내적공간의 일차독립인 열 x₁, …, xᵣ 에서, 각 항에서 앞의 항들이 생성하는 부분공간으로의 직교사영을 빼는 식으로 영벡터가 없는 직교하는 열을 하나로 정하고 정규화하면, 모든 k 에서 처음 k 개의 생성이 x 의 처음 k 개의 생성과 같은 정규직교 열이 나온다. 계수는 새 벡터를 내적의 첫째 자리에 두고 앞에서 만든 벡터의 노름의 제곱으로 나눈 것이다. 그래서 유한차원 복소 내적공간에는 정규직교 기저가 있고, 모든 정규직교 열은 정규직교 기저로 늘릴 수 있으며, 유한차원 부분공간으로의 직교사영은 언제나 있다.
requires: [function, finite-product-in-a-group, well-ordering-principle, mathematical-induction, real-number-arithmetic, square-root-exists, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, complex-inner-product-space, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-projection]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 3절, 3.1 Gram-Schmidt orthogonalization algorithm, pp.131–132; 3.2절 끝의 Remark, p.133; 2절 Remark 2.8, p.128; 3절 연습문제 3.1, 3.2, p.133; 연습문제 3.3, pp.133–134
    checked: original
    note: "(1)의 식은 출처 3.1절(pp.131–132)의 Step r + 1 의 v_{r+1} := x_{r+1} − P_{E_r} x_{r+1} = x_{r+1} − Σ_{k=1}^{r} (x_{r+1}, v_k)/‖v_k‖² v_k 이다. 출처는 단계를 Step 1, 2, 3 으로 적은 뒤 '. . .'(p.131, p.132)로 넘어가고 'x_{r+1} ∉ E_r so v_{r+1} ≠ 0' 이라고 적는다. 이 항목은 열을 귀납으로 정하고, 그런 열이 하나뿐이라는 것과 생성이 같다는 것을 귀납으로 증명했다. (3)은 출처의 'x_{r+1} ∉ E_r' 를 증명한 것이다. (2)의 정규화는 출처 3.2절 끝의 Remark(p.133)가 그람–슈미트로 얻은 벡터를 노름으로 나누면 정규직교계가 된다고 적는 것이다. (6)은 출처 Remark 2.8(p.128)의 'As it will be shown below in Section 3 any finite-dimensional inner product space has an orthonormal basis' 를 명제로 적은 것이다. (7)은 출처 연습문제 3.3(pp.133–134)이 'Can you describe how to complete an orthogonal system to an orthogonal basis in general situation of ℝⁿ or ℂⁿ?' 라고 묻는 것과 같은 내용이다. (4), (5)와 (8)은 선형대수 3 의 '그람–슈미트 과정' 항목의 (4), (5)의 첫 문장, '정규직교 기저의 존재와 확장' 항목의 (3), (4)를 복소 내적공간에서 다시 적은 것이다. 예시 'ℂ³ 의 두 벡터에 과정을 쓰기'는 출처 3.2절(p.132)의 실수 벡터의 예와 같은 계산(앞 단계의 벡터로의 사영을 빼기)을 복소 성분의 벡터에서 한 것이고, 확인 질문 '표준내적을 준 $\\mathbb{C}^2$에서 $x_1 = (1, 1)$, $x_2 = (i, 0)$에 과정을 쓰면 $v_2$는 무엇인가?'는 출처 연습문제 3.1, 3.2(p.133)가 주어진 벡터에 그람–슈미트를 쓰라고 하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(피타고라스 역의 복소 반례, 출처 오식 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. 생성 $\operatorname{span}_{\mathbb{C}}$, 일차독립, 덧붙인 열은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]에서 $F = \mathbb{C}$로 둔 것이고, 열의 처음 $k$개는 [[finite-product-in-a-group|군의 유한 곱]]의 것이다. 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 직교하는 열, 정규직교 열, 정규화한 열, 이어 붙인 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 직교사영과 $\operatorname{proj}_E$는 [[complex-orthogonal-projection|복소 내적공간의 직교사영]]의 것이다. 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]의 것이고, 부분공간의 유한차원과 차원은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]에서처럼 제한한 연산의 벡터공간으로서 말한다.

$r \ge 0$이 정수이고 $x_1, \dots, x_r$이 $V$의 일차독립인 벡터의 열이라 하자. $0 \le k \le r$인 정수 $k$마다 $E_k = \operatorname{span}_{\mathbb{C}}(x_1, \dots, x_k)$로 쓴다($E_0 = \{0_V\}$).

1. (직교하는 열) 모든 항이 영벡터가 아닌 직교하는 열 $v_1, \dots, v_r$로서, $0 \le k < r$인 모든 정수 $k$에서
   $$
   \begin{aligned}
   v_{k+1} &= x_{k+1} - \sum_{i=1}^{k} c_{k,i} v_i, \\
   c_{k,i} &= \langle x_{k+1}, v_i \rangle \lVert v_i \rVert^{-2}
   \end{aligned}
   $$
   ($1 \le i \le k$)인 것이 정확히 하나 있다. $c_{k,i}$는 $\langle x_{k+1}, v_i \rangle\, \iota\bigl((\lVert v_i \rVert^2)^{-1}\bigr)$이고, 첫째 자리가 $x_{k+1}$이다. $k = 0$이면 합은 빈 합 $0_V$이어서 $v_1 = x_1$이다. 이 열에서 $0 \le k \le r$인 모든 $k$에서 $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) = E_k$이고, $k < r$이면 식의 합 $\sum_{i=1}^{k} c_{k,i} v_i$는 $x_{k+1}$의 $E_k$로의 직교사영이다.
2. (정규직교 열) (1)의 열을 정규화한 열, 곧 $k$번째 항이 $u_k = \lVert v_k \rVert^{-1} v_k$인 열 $u_1, \dots, u_r$은 정규직교 열이고, $0 \le k \le r$인 모든 $k$에서 $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_k) = E_k$이다. $0 \le k < r$이면
   $$
   v_{k+1} = x_{k+1} - \sum_{i=1}^{k} \langle x_{k+1}, u_i \rangle u_i
   $$
   이다. 따라서 일차독립인 모든 열 $x_1, \dots, x_r$에 대하여, 모든 $k$에서 처음 $k$개의 생성이 $E_k$인 정규직교 열 $u_1, \dots, u_r$이 있다. (1)의 $v$와 (2)의 $u$를 $x_1, \dots, x_r$에 **그람–슈미트 과정**(Gram–Schmidt process)을 쓴 결과라 한다.
3. ($v_{k+1}$이 영벡터가 아닌 까닭) $0 \le k \le r$이면 처음 $k$개 $x_1, \dots, x_k$는 일차독립이다. $0 \le k < r$이면 $x_{k+1} \notin E_k$이다.
4. (이미 직교하는 앞부분) $0 \le s \le r$인 정수 $s$에 대하여 처음 $s$개 $x_1, \dots, x_s$가 직교하는 열이면 모든 $i \le s$에서 $v_i = x_i$이다. 처음 $s$개가 정규직교 열이면 모든 $i \le s$에서 $u_i = x_i$이다. 특히 $x_1, \dots, x_r$이 정규직교 열이면 $u_1, \dots, u_r$은 $x_1, \dots, x_r$ 자신이다.
5. (일차종속인 열) 이 (5)에서는 $x_1, \dots, x_r$이 일차독립이라고 가정하지 않는다. $0 \le k < r$이고 처음 $k$개 $x_1, \dots, x_k$가 일차독립이라 하고, $v_1, \dots, v_k$를 $x_1, \dots, x_k$에 (1)을 쓴 열이라 하자. (1)과 같은 식으로 정한 벡터 $y = x_{k+1} - \sum_{i=1}^{k} c_{k,i} v_i$가 $0_V$인 것은 정확히 $x_1, \dots, x_{k+1}$이 일차종속일 때이고, 또 정확히 $x_{k+1} \in E_k$일 때이다.
6. (정규직교 기저의 존재) $V$가 유한차원이고 $\dim_{\mathbb{C}} V = d$이면 $V$에는 길이 $d$인 정규직교 기저가 있다. $d = 0$이면 그것은 빈 열이다.
7. (정규직교 기저로 늘리기) $V$가 유한차원이고 $\dim_{\mathbb{C}} V = d$이며 $a_1, \dots, a_q$가 $V$의 정규직교 열이라 하자. 그러면 $q \le d$이고, 길이 $d - q$인 $V$의 벡터의 열 $y_1, \dots, y_{d-q}$가 있어서 $a$와 $y$를 이어 붙인 열 $a_1, \dots, a_q, y_1, \dots, y_{d-q}$가 $V$의 정규직교 기저이다. ($q = d$이면 $y$는 빈 열이고 $a$ 자신이 정규직교 기저이다.)
8. (유한차원 부분공간) $E$가 $V$의 부분공간이고 유한차원이며 $\dim_{\mathbb{C}} E = e$라 하자($V$는 유한차원이 아니어도 된다). 그러면 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 본 복소 내적공간 $E$에는 길이 $e$인 정규직교 기저 $b_1, \dots, b_e$가 있고, 그런 열은 모두 $V$의 정규직교 열이며 $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_e) = E$이다. 모든 $v \in V$에 $v$의 $E$로의 직교사영이 있고, 따라서 사상 $\operatorname{proj}_E : V \to V$가 정해지며, 그것은 $\mathbb{C}$-선형사상이고 상이 $E$이며, 모든 $v \in V$에서
   $$
   \operatorname{proj}_E v = \sum_{k=1}^{e} \langle v, b_k \rangle b_k
   $$
   이다. $V$가 유한차원이면 $V$의 모든 부분공간이 유한차원이므로 이것이 모든 부분공간 $E$에 대하여 성립한다.
:::

:::english
Let $V$ be a complex inner product space, and follow the reading convention of that entry. The span $\operatorname{span}_{\mathbb{C}}$, linear independence and appended sequences are those of span and independence over a field with $F = \mathbb{C}$, and the first $k$ terms of a sequence are those of finite products in a group. The norm is that of the norm in a complex inner product space; orthogonal sequences, orthonormal sequences, normalizations and concatenations are those of orthogonality and orthogonal sequences in a complex inner product space; orthonormal bases are those of orthonormal bases of a complex inner product space; and orthogonal projections and $\operatorname{proj}_E$ are those of orthogonal projection in a complex inner product space. Finite dimension and $\dim_{\mathbb{C}}$ are those of dimension over a field, and the finite dimension and dimension of a subspace refer to the vector space with the restricted operations, as in extending and reducing to bases.

Let $r \ge 0$ be an integer and let $x_1, \dots, x_r$ be a linearly independent sequence of vectors of $V$. For each integer $k$ with $0 \le k \le r$ write $E_k = \operatorname{span}_{\mathbb{C}}(x_1, \dots, x_k)$ (so $E_0 = \{0_V\}$).

1. (Orthogonal sequence) There is exactly one orthogonal sequence $v_1, \dots, v_r$ none of whose terms is the zero vector such that for every integer $k$ with $0 \le k < r$
   $$
   \begin{aligned}
   v_{k+1} &= x_{k+1} - \sum_{i=1}^{k} c_{k,i} v_i, \\
   c_{k,i} &= \langle x_{k+1}, v_i \rangle \lVert v_i \rVert^{-2}
   \end{aligned}
   $$
   for $1 \le i \le k$.
   Here $c_{k,i}$ is $\langle x_{k+1}, v_i \rangle\, \iota\bigl((\lVert v_i \rVert^2)^{-1}\bigr)$, with $x_{k+1}$ in the first slot. If $k = 0$, the sum is the empty sum $0_V$, so $v_1 = x_1$. For this sequence, $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) = E_k$ for every $k$ with $0 \le k \le r$, and if $k < r$, the sum $\sum_{i=1}^{k} c_{k,i} v_i$ in the formula is the orthogonal projection of $x_{k+1}$ onto $E_k$.
2. (Orthonormal sequence) The normalization of the sequence of (1), that is, the sequence $u_1, \dots, u_r$ with $k$-th term $u_k = \lVert v_k \rVert^{-1} v_k$, is an orthonormal sequence, and $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_k) = E_k$ for every $k$ with $0 \le k \le r$. If $0 \le k < r$, then
   $$
   v_{k+1} = x_{k+1} - \sum_{i=1}^{k} \langle x_{k+1}, u_i \rangle u_i.
   $$
   Hence for every linearly independent sequence $x_1, \dots, x_r$ there is an orthonormal sequence $u_1, \dots, u_r$ whose first $k$ terms span $E_k$ for every $k$. The $v$ of (1) and the $u$ of (2) are called the results of applying the **Gram–Schmidt process** to $x_1, \dots, x_r$.
3. (Why $v_{k+1}$ is not the zero vector) If $0 \le k \le r$, the first $k$ terms $x_1, \dots, x_k$ are linearly independent. If $0 \le k < r$, then $x_{k+1} \notin E_k$.
4. (An already orthogonal beginning) For an integer $s$ with $0 \le s \le r$, if the first $s$ terms $x_1, \dots, x_s$ form an orthogonal sequence, then $v_i = x_i$ for every $i \le s$. If the first $s$ terms form an orthonormal sequence, then $u_i = x_i$ for every $i \le s$. In particular, if $x_1, \dots, x_r$ is orthonormal, then $u_1, \dots, u_r$ is $x_1, \dots, x_r$ itself.
5. (Dependent sequences) In this (5) we do not assume that $x_1, \dots, x_r$ is linearly independent. Let $0 \le k < r$, suppose the first $k$ terms $x_1, \dots, x_k$ are linearly independent, and let $v_1, \dots, v_k$ be the sequence obtained by applying (1) to $x_1, \dots, x_k$. The vector $y = x_{k+1} - \sum_{i=1}^{k} c_{k,i} v_i$ defined by the same formula as in (1) is $0_V$ exactly when $x_1, \dots, x_{k+1}$ is linearly dependent, and also exactly when $x_{k+1} \in E_k$.
6. (Existence of orthonormal bases) If $V$ is finite-dimensional and $\dim_{\mathbb{C}} V = d$, then $V$ has an orthonormal basis of length $d$. If $d = 0$, it is the empty sequence.
7. (Extending to an orthonormal basis) Let $V$ be finite-dimensional with $\dim_{\mathbb{C}} V = d$, and let $a_1, \dots, a_q$ be an orthonormal sequence of $V$. Then $q \le d$, and there is a sequence $y_1, \dots, y_{d-q}$ of vectors of $V$ of length $d - q$ such that the concatenation $a_1, \dots, a_q, y_1, \dots, y_{d-q}$ of $a$ and $y$ is an orthonormal basis of $V$. (If $q = d$, then $y$ is the empty sequence and $a$ itself is an orthonormal basis.)
8. (Finite-dimensional subspaces) Let $E$ be a finite-dimensional subspace of $V$ with $\dim_{\mathbb{C}} E = e$ ($V$ need not be finite-dimensional). Then the complex inner product space $E$, with the inner product of (5) of complex inner product spaces, has an orthonormal basis $b_1, \dots, b_e$ of length $e$; every such sequence is an orthonormal sequence of $V$ and $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_e) = E$. Every $v \in V$ has an orthogonal projection onto $E$, so the map $\operatorname{proj}_E : V \to V$ is defined; it is a $\mathbb{C}$-linear map with range $E$, and for every $v \in V$
   $$
   \operatorname{proj}_E v = \sum_{k=1}^{e} \langle v, b_k \rangle b_k.
   $$
   If $V$ is finite-dimensional, every subspace of $V$ is finite-dimensional, so this holds for every subspace $E$.
:::

## 직관

과정은 실내적공간의 [[gram-schmidt-process|그람–슈미트 과정]]과 같습니다. 새 벡터 $x_{k+1}$에서, 지금까지 만든 직교하는 벡터들의 생성 $E_k$로의 그림자(직교사영)를 빼면 $E_k$와 직교하는 부분만 남습니다. 비유로, 이미 세운 기둥들과 나란한 성분을 깎아 내고 수직인 성분만 새 기둥으로 세우는 것입니다. 비유가 맞아떨어지는 곳은 (1)의 마지막 문장, 곧 빼는 벡터가 정확히 $x_{k+1}$의 $E_k$로의 직교사영이라는 것입니다.

복소수에서는 계수의 자리 순서가 중요합니다. 빼는 성분의 계수는 $\langle x_{k+1}, v_i \rangle$를 $\lVert v_i \rVert^2$으로 나눈 것이고, 새 벡터 $x_{k+1}$이 첫째 자리에 옵니다. 이것은 [[complex-orthogonal-projection|직교사영]]의 (3)의 식이 $v$를 첫째 자리에 두는 것과 같은 까닭입니다. 자리를 바꾸면 계수가 켤레가 되어 남은 벡터가 $E_k$와 직교하지 않을 수 있습니다(아래 반례).

과정의 결과로 유한차원 복소 내적공간에는 정규직교 기저가 있고((6)), 이미 있는 정규직교 열은 그대로 둔 채 정규직교 기저로 늘릴 수 있습니다((7)). (7)은 먼저 아무 기저로 늘린 다음 과정을 쓰는데, (4)에 의해 앞부분의 정규직교 열은 과정에서 바뀌지 않습니다.

## 증명

:::idea
열을 귀납으로 만든다. 처음 $k$개가 영벡터가 없는 직교하는 열이고 생성이 $E_k$이면, 직교사영의 (3)에 의해 식의 합은 $x_{k+1}$의 $E_k$로의 직교사영이고, $x_{k+1}$에서 그것을 뺀 것은 $E_k$와 직교한다. $x_{k+1} \notin E_k$이므로 그것은 영벡터가 아니다. 존재 (6)–(8)은 아무 기저에 과정을 쓰고 정규직교 기저의 (1)로 기저임을 본다.
:::

:::hint
$v_{k+1}$이 $v_1, \dots, v_k$와 모두 직교한다는 것은 $v_{k+1} \perp E_k$와 $v_i \in E_k$에서 나옵니다. 생성의 등식은 $x_{k+1} = v_{k+1} + (\text{사영})$을 써서 두 방향의 포함으로 보입니다.
:::

:::hint
(7)에서는 $a$를 먼저 [[basis-extension-over-a-field|기저로 늘리기]]의 (2)로 아무 기저로 늘리고, 그 기저에 과정을 씁니다. (4)가 앞의 $q$개가 그대로라고 알려 줍니다.
:::

:::proof
아래에서 "직교의 ($n$)"은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], "사영의 ($n$)"은 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "생성의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "벡터공간의 ($n$)"은 [[vector-space-over-a-field|체 위의 벡터공간]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이다. 정수의 순서는 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)과 (L1)–(L3)을 쓴다. 생성의 덧붙인 열의 정의에 의해, 길이 $k + 1$인 열의 처음 $k + 1$개는 처음 $k$개에 $(k+1)$번째 항을 덧붙인 열이고, 덧붙인 열은 길이 $1$인 열을 이어 붙인 열이다. $(V, +)$는 아벨군이므로 $g, h \in V$에서 $(g - h) + h = g$이다.

**(3)의 증명.** 생성의 (3)의 (v)에 의해 일차독립인 열의 처음 $k$개는 일차독립이다. $k < r$이면 처음 $k + 1$개는 처음 $k$개에 $x_{k+1}$을 덧붙인 열이고 일차독립이므로, 생성의 (4)의 (i)에 의해 $x_{k+1} \notin E_k$이다.

**(1)의 존재.** $0 \le k \le r$인 정수 $k$에 대한 명제 $P_k$를 다음으로 둔다. "모든 항이 영벡터가 아닌 길이 $k$인 직교하는 열 $v_1, \dots, v_k$가 있어서, $0 \le j < k$인 모든 $j$에서 (1)의 식이 성립하고 $0 \le j \le k$인 모든 $j$에서 $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_j) = E_j$이다." 식 $v_{j+1} = \cdots$의 오른쪽은 $x_{j+1}$과 $v_1, \dots, v_j$만 쓰므로, 이 조건은 열의 처음 $j + 1$개만 보고 정해진다. [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 $k \le r$에서 $P_k$를 보인다.

$P_0$: 빈 열은 직교하는 열이고 영벡터인 항이 없으며, 식의 조건은 $j$가 없어 참이고, 생성의 정의에 의해 빈 열의 생성은 $\{0_V\} = E_0$이다.

$0 \le k < r$에서 $P_k$가 참이라 하고 그 열을 $v_1, \dots, v_k$라 하자. $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) = E_k$이고 $v$는 영벡터가 없는 직교하는 열이므로, 사영의 (3)에 의해 $w = \sum_{i=1}^{k} c_{k,i} v_i$는 $x_{k+1}$의 $E_k$로의 직교사영이다. $v_{k+1} = x_{k+1} - w$로 두고 덧붙인 열 $v_1, \dots, v_{k+1}$을 생각한다.

- 직교사영의 정의에 의해 $w \in E_k$이고 $v_{k+1} \perp E_k$이다. $i \le k$이면 생성의 (2)의 (i)에 의해 $v_i \in E_k$이므로 $v_{k+1} \perp v_i$이고, 직교의 (1)에 의해 $v_i \perp v_{k+1}$이다. 길이 $1$인 열 $v_{k+1}$은 직교하는 열이므로 직교의 (11)에 의해 $v_1, \dots, v_{k+1}$은 직교하는 열이다.
- $v_{k+1} = 0_V$이면 $x_{k+1} = 0_V + w = w \in E_k$가 되어 (3)에 어긋난다. 따라서 $v_{k+1} \ne 0_V$이다.
- $j < k$에서 식과 $j \le k$에서 생성의 등식은 처음 $k$개가 그대로이므로 $P_k$에서 성립하고, $j = k$에서 식은 $v_{k+1}$의 정의이다.
- $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_{k+1}) = E_{k+1}$: 생성의 (2)의 (iv)에 의해 $E_k \subseteq E_{k+1}$이다. $i \le k$이면 $v_i \in E_k \subseteq E_{k+1}$이고, $x_{k+1} \in E_{k+1}$(생성의 (2)의 (i))과 $w \in E_{k+1}$이므로 부분공간 $E_{k+1}$이 차에 대해 닫혀 있다는 것(생성의 부분공간의 정의 (ii), (iii)과 벡터공간의 (1)의 (iii))에 의해 $v_{k+1} \in E_{k+1}$이다. 생성의 (2)의 (ii)에 의해 $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_{k+1}) \subseteq E_{k+1}$이다. 거꾸로 $U = \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_{k+1})$이라 하면 생성의 (2)의 (iv)에 의해 $E_k = \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) \subseteq U$이므로 $i \le k$에서 $x_i \in U$이고, $x_{k+1} = v_{k+1} + w$인데 $v_{k+1} \in U$와 $w \in E_k \subseteq U$이므로 $x_{k+1} \in U$이다. 생성의 (2)의 (ii)에 의해 $E_{k+1} \subseteq U$이다.

따라서 $P_{k+1}$이 참이다. 귀납법에 의해 $P_r$이 참이고, 그 열이 (1)의 열이다. 마지막 문장은 위에서 본 대로 사영의 (3)이다.

**(1)의 유일성.** $v$와 $v'$이 둘 다 모든 항이 영벡터가 아니고 (1)의 식을 만족하는 길이 $r$인 열이라 하자. $0 \le k \le r$에서 "처음 $k$개가 같다"를 귀납으로 보인다. $k = 0$이면 둘 다 빈 열이다. $k < r$이고 처음 $k$개가 같으면, 모든 $i \le k$에서 $c_{k,i}$와 $c'_{k,i}$는 같은 식으로 같은 값이고, 합의 (3)에 의해 두 열의 $(k+1)$번째 항은 같다. 따라서 처음 $k + 1$개가 같고, $k = r$에서 $v = v'$이다.

**(2)의 증명.** (1)의 열은 영벡터가 없는 직교하는 열이므로 직교의 (10)에 의해 $u$는 정규직교 열이다. $k \le r$이면 직교의 (11)에 의해 $v$의 처음 $k$개도 영벡터가 없는 직교하는 열이고, 그것을 정규화한 열은 $u$의 처음 $k$개이므로 직교의 (10)에 의해 $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_k) = \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) = E_k$이다. $k < r$이면 $u_1, \dots, u_k$는 정규직교 열이고(직교의 (11)) 그 생성이 $E_k$이므로, 사영의 (3)에 의해 $\sum_{i=1}^{k} \langle x_{k+1}, u_i \rangle u_i$는 $x_{k+1}$의 $E_k$로의 직교사영이다. 사영의 (1)의 유일성에 의해 이것은 (1)의 합과 같으므로 둘째 문장의 식이 성립한다. 셋째 문장은 (1)과 앞 문장들에서 나온다.

**(4)의 증명.** $0 \le j \le s$에서 "모든 $i \le j$에서 $v_i = x_i$"를 $j$에 대한 귀납으로 보인다. $j = 0$이면 참이다. $j < s$이고 모든 $i \le j$에서 $v_i = x_i$라 하자. $i \le j$이면 $i \le j < j + 1 \le s$이므로 $i \ne j + 1$이고, 처음 $s$개가 직교하는 열이므로 $\langle x_{j+1}, v_i \rangle = \langle x_{j+1}, x_i \rangle = 0$이다. 따라서 $c_{j,i} = 0$이고 합의 각 항은 벡터공간의 (1)의 (i)에 의해 $0_V$이므로 합의 (6)의 (iv)에 의해 합은 $0_V$이다. $v_{j+1} = x_{j+1} - 0_V = x_{j+1}$이다. 처음 $s$개가 정규직교 열이면 $i \le s$에서 $\lVert x_i \rVert = 1$이므로 $u_i = \iota(1^{-1}) x_i = 1 x_i = x_i$이다(벡터공간의 스칼라배의 조건 (iv)). $s = r$이면 마지막 문장이다.

**(5)의 증명.** 처음 $k$개는 일차독립이므로 (1)을 $x_1, \dots, x_k$에 쓸 수 있고, $\operatorname{span}_{\mathbb{C}}(v_1, \dots, v_k) = E_k$이다. 사영의 (3)에 의해 $w = \sum_{i=1}^{k} c_{k,i} v_i$는 $x_{k+1}$의 $E_k$로의 직교사영이고 $y = x_{k+1} - w$이다. $y = 0_V$인 것은 정확히 $x_{k+1} = w$일 때이다. $x_{k+1} = w$이면 $x_{k+1} \in E_k$이다. 거꾸로 $x_{k+1} \in E_k$이면 사영의 (1)에 의해 $x_{k+1}$ 자신이 $x_{k+1}$의 직교사영이므로 유일성에 의해 $w = x_{k+1}$이다. 또 처음 $k + 1$개는 처음 $k$개에 $x_{k+1}$을 덧붙인 열이므로 생성의 (4)의 (i)에 의해, 그것이 일차종속인 것은 정확히 $x_{k+1} \in E_k$일 때이다.

**(6)의 증명.** [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $V$에는 길이 $d$인 기저 $x_1, \dots, x_d$가 있고, [[basis-over-a-field|체 위의 기저]]의 정의에 의해 이 열은 일차독립이다. (2)에 의해 길이 $d$인 정규직교 열 $u_1, \dots, u_d$가 있고, 정규직교 기저의 (1)에 의해 이 열은 $V$의 정규직교 기저이다. $d = 0$이면 같은 항목의 (1)에 의해 정규직교 기저는 빈 열이다.

**(7)의 증명.** 직교의 (8)에 의해 $a$는 일차독립이다. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 $q \le d$이고, 처음 $q$개가 $a_1, \dots, a_q$인 길이 $d$인 $V$의 기저 $z_1, \dots, z_d$가 있다. 이 기저는 일차독립이므로 (2)를 쓸 수 있고, 그 결과인 정규직교 열을 $u'_1, \dots, u'_d$라 하자. $z$의 처음 $q$개는 정규직교 열 $a$이므로 (4)에 의해 모든 $i \le q$에서 $u'_i = a_i$이다. $1 \le j \le d - q$에서 $y_j = u'_{q+j}$로 두면, $u'$과 $a$, $y$를 이어 붙인 열은 길이가 $d$로 같고 모든 자리의 항이 같으므로 같은 열이다. $u'$은 길이 $d$인 정규직교 열이므로 정규직교 기저의 (1)에 의해 $V$의 정규직교 기저이다.

**(8)의 증명.** 내적의 (5)에 의해 $E$는 복소 내적공간이고, 유한차원이며 $\dim_{\mathbb{C}} E = e$이므로 (6)을 복소 내적공간 $E$에 쓰면 길이 $e$인 정규직교 기저가 있다. 정규직교 기저의 (5)에 의해 $E$의 정규직교 기저는 모두 $V$의 정규직교 열이고 그 생성이 $E$이다. 그 항은 단위벡터여서 영벡터가 아니므로(노름의 (4)) 사영의 (3)에 의해 모든 $v \in V$에 $E$로의 직교사영이 있고 그것은 $\sum_{k} \langle v, b_k \rangle b_k$이다. 사영의 (4)에 의해 $\operatorname{proj}_E$는 $\mathbb{C}$-선형사상이고 상이 $E$이다. $V$가 유한차원이면 기저로 늘리기와 줄이기의 (5)에 의해 $V$의 모든 부분공간이 유한차원이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ³ 의 두 벡터에 과정을 쓰기]
표준내적을 준 $\mathbb{C}^3$에서 $x_1 = (1, i, 0)$, $x_2 = (0, 1, 1)$이라 합시다. $v_1 = x_1$이고 $\lVert v_1 \rVert^2 = 2$입니다. $\langle x_2, v_1 \rangle = 0 \cdot 1 + 1 \cdot \overline{i} + 1 \cdot 0 = -i$이므로 $c_{1,1} = -\tfrac{i}{2}$이고
$$
\begin{aligned}
v_2 &= x_2 + \tfrac{i}{2} x_1 \\
&= \bigl(\tfrac{i}{2}, 1 - \tfrac{1}{2}, 1\bigr) = \bigl(\tfrac{i}{2}, \tfrac{1}{2}, 1\bigr)
\end{aligned}
$$
입니다. $\langle v_2, v_1 \rangle = \tfrac{i}{2} + \tfrac{1}{2} \cdot \overline{i} + 0 = \tfrac{i}{2} - \tfrac{i}{2} = 0$이어서 직교합니다. $\lVert v_2 \rVert^2 = \tfrac{1}{4} + \tfrac{1}{4} + 1 = \tfrac{3}{2}$이므로 정규화하면 $u_1 = \tfrac{1}{\sqrt{2}}(1, i, 0)$, $u_2 = \tfrac{1}{\sqrt{6}}(i, 1, 2)$입니다. 실제로 $\lVert (i, 1, 2) \rVert^2 = 1 + 1 + 4 = 6$입니다.
:::

:::counterexample[계수에서 자리를 바꾸면 직교하지 않는 벡터가 남는 예]
위 예시에서 계수를 $\langle v_1, x_2 \rangle \lVert v_1 \rVert^{-2} = \tfrac{i}{2}$로 바꾸면 $x_2 - \tfrac{i}{2} x_1 = (-\tfrac{i}{2}, \tfrac{3}{2}, 1)$이 남습니다. 이것과 $v_1$의 내적은 $-\tfrac{i}{2} + \tfrac{3}{2} \cdot \overline{i} = -\tfrac{i}{2} - \tfrac{3i}{2} = -2i \ne 0$이어서 $v_1$과 직교하지 않습니다.
:::

## 확인 질문

:::check[표준내적을 준 $\mathbb{C}^2$에서 $x_1 = (1, 1)$, $x_2 = (i, 0)$에 과정을 쓰면 $v_2$는 무엇인가?]
$v_1 = (1, 1)$, $\lVert v_1 \rVert^2 = 2$이고 $\langle x_2, v_1 \rangle = i$이므로 $c_{1,1} = \tfrac{i}{2}$입니다. $v_2 = (i, 0) - \tfrac{i}{2}(1, 1) = (\tfrac{i}{2}, -\tfrac{i}{2})$이고, $\langle v_2, v_1 \rangle = \tfrac{i}{2} - \tfrac{i}{2} = 0$입니다.
:::

:::check[$\mathbb{C}^2$의 열 $x_1 = (1, i)$, $x_2 = (i, -1)$에 (1)과 같은 식을 쓰면 둘째 단계에서 무엇이 나오는가?]
$\langle x_2, x_1 \rangle = i \cdot 1 + (-1) \cdot \overline{i} = i + i = 2i$이고 $\lVert x_1 \rVert^2 = 2$이므로 계수는 $i$이며, $x_2 - i x_1 = (i, -1) - (i, -1) = (0, 0)$입니다. $x_2 = i x_1$이어서 두 벡터는 일차종속이고, (5)대로 영벡터가 나옵니다.
:::
