---
title: 복소 내적공간의 정규직교 기저
title_en: Orthonormal Basis of a Complex Inner Product Space
aliases: [정규직교 기저, 복소 정규직교 기저, 푸리에 전개, 파스발 항등식, orthonormal basis, Fourier expansion, Parseval's identity]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간에서 정규직교 열이면서 기저인 열을 정규직교 기저라 한다. 차원이 d 인 공간에서 길이 d 인 정규직교 열은 정규직교 기저이다. 정규직교 기저에 관한 v 의 좌표는 ⟨v, bₖ⟩ 이고(자리를 바꾼 ⟨bₖ, v⟩ 는 그 켤레이다), 두 벡터의 내적은 첫째 좌표와 둘째 좌표의 켤레를 곱해 더한 것이며, 노름의 제곱은 좌표의 절댓값의 제곱의 합이다. ℂⁿ 의 표준기저와, ℝⁿ 의 정규직교 기저를 복소수로 옮긴 것은 ℂⁿ 의 정규직교 기저이다.
requires: [function, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, real-function-space, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, matrix-over-a-ring, matrix-in-bases-over-a-field, standard-inner-product, orthonormal-list, orthonormal-basis, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 2절, 2.1 Orthogonal and orthonormal bases 의 Definition 2.7, 식 (2.1), p.127; 식 (2.2), Remark 2.8, p.128; 2절 연습문제 2.3, pp.128–129; 7절 Theorem 7.1 의 증명, pp.152–153. 8장 2.3 Biorthogonal systems and orthonormal bases, p.227
    checked: original
    note: "정의는 출처 Definition 2.7(p.127)이다. (1)의 둘째 문장은 출처 p.127 의 'in dim V = n then any orthogonal system of n non-zero vectors is an orthogonal basis' 를 정규직교 열에 대해 적은 것이고, 출처는 이 문장을 증명 없이 'It is clear that' 로 시작해 적는다. (2)는 출처의 식 (2.2) v = Σ (v, v_k)v_k(p.128, 출처는 abstract orthogonal Fourier decomposition 의 baby version 이라 부른다)이고, 출처는 그것을 직교 기저의 좌표 공식 (2.1) α_k = (x, v_k)/‖v_k‖²(p.127)에서 얻는다. (3)은 출처 연습문제 2.3(pp.128–129)의 a) (x, y) = Σ α_k β̄_k 와 b) 파스발 항등식이고, 출처 Remark 2.8(p.128)은 정규직교 기저의 좌표로 내적을 ℂⁿ 의 표준내적처럼 계산할 수 있다고 적는다. '푸리에 전개'와 '파스발 항등식'이라는 이름은 출처의 abstract orthogonal Fourier decomposition 과 Parseval's identity 를 옮긴 것이다. 선형대수 3 의 '정규직교 기저' 항목 (4)의 행렬의 성분은 이 항목에 두지 않았다. 예시 'ℂ² 의 정규직교 기저 (3/5, 4i/5), (4/5, −3i/5) 에서 좌표를 구하기'는 출처 연습문제 2.3 b) 의 파스발 항등식을 구체적인 벡터에서 확인한다. 반례 '정규화하지 않은 직교 기저에서 (2)의 식이 맞지 않는 예'는 출처의 식 (2.1)(p.127)이 직교 기저의 좌표를 (x, v_k) 를 ‖v_k‖² 으로 나눈 값으로 주는 것과 같은 내용을 보인다. 출처 연습문제 2.3 c)(p.129)는 정규직교가 아닌 직교 기저에서 파스발 항등식을 어떻게 쓰는지 묻는다. 출처 5장 7절 Theorem 7.1 의 증명(pp.152–153)도 차원이 n 인 공간의 정규직교계 n 개가 정규직교 기저라는 것((1)의 둘째 문장)과 식 (2.2)를 쓴다. 출처 8장 2.3절(p.227)은 정규직교 기저가 자기 자신의 쌍대라는 것으로 (2)의 식 v = Σ (v, e_k)e_k 를 다시 얻는다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(피타고라스 역의 복소 반례, 출처 오식 주장 대조). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. 직교하는 열과 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 것이다. 생성 $\operatorname{span}_{\mathbb{C}}$와 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 차원 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]에서 $F = \mathbb{C}$로 둔 것이다. $n \ge 0$이 정수이고 $b_1, \dots, b_n$이 $V$의 길이 $n$인 벡터의 열일 때, 이 열이 $V$의 **정규직교 기저**(orthonormal basis)인 것은 정확히 이 열이 정규직교 열이고 $V$의 기저일 때이다. 기저를 $\mathcal{B} = b_1, \dots, b_n$처럼 이름 붙여 쓴다.

다음이 성립한다.

1. (길이와 기저) $V$가 유한차원이고 $\dim_{\mathbb{C}} V = d$라 하자. $V$의 모든 정규직교 열의 길이는 $d$ 이하이다. 길이 $d$인 $V$의 정규직교 열은 $V$의 정규직교 기저이다. $V$의 정규직교 기저의 길이는 $d$이다. $d = 0$, 곧 $V = \{0_V\}$이면 빈 열이 $V$의 하나뿐인 정규직교 기저이다. 또 ($V$가 유한차원인지와 상관없이) $V$를 생성하는 정규직교 열은 $V$의 정규직교 기저이다.
2. (푸리에 전개와 좌표) $\mathcal{B} = b_1, \dots, b_n$이 $V$의 정규직교 기저이고 $v \in V$이면
   $$
   v = \sum_{k=1}^{n} \langle v, b_k \rangle b_k
   $$
   이다. 곧 $\mathcal{B}$에 관한 $v$의 좌표는 $\langle v, b_1 \rangle, \dots, \langle v, b_n \rangle$이다. 자리를 바꾼 $\langle b_k, v \rangle$는 $k$번째 좌표의 켤레 $\overline{\langle v, b_k \rangle}$이다. $n \ge 1$이면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 좌표벡터 $[v]_{\mathcal{B}}$는 $k$번째 값이 $\langle v, b_k \rangle$인 $\mathbb{C}^n$의 원소이다.
3. (좌표로 계산하는 내적) $\mathcal{B} = b_1, \dots, b_n$이 $V$의 정규직교 기저이고 $v, w \in V$의 $\mathcal{B}$에 관한 좌표가 각각 $\alpha_1, \dots, \alpha_n$과 $\beta_1, \dots, \beta_n$이면
   $$
   \langle v, w \rangle = \sum_{k=1}^{n} \alpha_k \overline{\beta_k}
   $$
   이다. 곧
   $$
   \langle v, w \rangle = \sum_{k=1}^{n} \langle v, b_k \rangle \langle b_k, w \rangle
   $$
   이고(**파스발 항등식**, Parseval's identity), 특히 $\lVert v \rVert^2 = \sum_{k=1}^{n} |\langle v, b_k \rangle|^2$이다(오른쪽은 환 $\mathbb{R}$에서의 합). $n \ge 1$이면 $\langle v, w \rangle = \langle [v]_{\mathcal{B}}, [w]_{\mathcal{B}} \rangle$이고, 오른쪽은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]이다.
4. ($\mathbb{C}^n$의 표준기저와 $\mathbb{C}$) $n$이 자연수이면 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 표준기저 $e_1, \dots, e_n$은 표준내적을 준 $\mathbb{C}^n$의 정규직교 기저이다. [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적공간 $\mathbb{C}$에서, 복소수 $c$ 하나로 된 길이 $1$인 열이 정규직교 기저인 것은 정확히 $|c| = 1$일 때이다.
5. (부분공간의 정규직교 기저) $E$가 $V$의 부분공간이고 $E$를 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적으로 복소 내적공간으로 보자. 모든 항이 $E$에 속하는 $V$의 벡터의 열 $b_1, \dots, b_n$이 복소 내적공간 $E$의 정규직교 기저인 것은 정확히 $b_1, \dots, b_n$이 $V$의 정규직교 열이고 $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_n) = E$일 때이다. 거꾸로 $V$의 정규직교 열 $b_1, \dots, b_n$의 생성이 $E$이면 그 항은 모두 $E$에 속한다.
6. (실수의 경우) $n$이 자연수이고 $x_1, \dots, x_n$이 [[standard-inner-product|ℝⁿ 의 표준내적]]을 준 $\mathbb{R}^n$의 [[orthonormal-basis|정규직교 기저]]이면, $k$번째 항이 $\iota(x_k)$인 열은 표준내적을 준 $\mathbb{C}^n$의 정규직교 기저이다. 여기서 $\iota(x_k)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (8)의 복소수로 옮긴 열이다.
:::

:::english
Let $V$ be a complex inner product space, and follow the reading convention of that entry. Orthogonal and orthonormal sequences are those of orthogonality and orthogonal sequences in a complex inner product space. The span $\operatorname{span}_{\mathbb{C}}$ and linear independence are those of span and independence over a field, bases and coordinates those of bases over a field, and finite dimension and the dimension $\dim_{\mathbb{C}}$ those of dimension over a field, each with $F = \mathbb{C}$. For an integer $n \ge 0$ and a sequence $b_1, \dots, b_n$ of vectors of $V$ of length $n$, the sequence is an **orthonormal basis** of $V$ exactly when it is an orthonormal sequence and a basis of $V$. We name bases as in $\mathcal{B} = b_1, \dots, b_n$.

The following hold.

1. (Length and bases) Let $V$ be finite-dimensional with $\dim_{\mathbb{C}} V = d$. Every orthonormal sequence of $V$ has length at most $d$. An orthonormal sequence of $V$ of length $d$ is an orthonormal basis of $V$. Every orthonormal basis of $V$ has length $d$. If $d = 0$, that is, $V = \{0_V\}$, the empty sequence is the only orthonormal basis of $V$. Moreover (whether or not $V$ is finite-dimensional), an orthonormal sequence that spans $V$ is an orthonormal basis of $V$.
2. (Fourier expansion and coordinates) If $\mathcal{B} = b_1, \dots, b_n$ is an orthonormal basis of $V$ and $v \in V$, then
   $$
   v = \sum_{k=1}^{n} \langle v, b_k \rangle b_k.
   $$
   That is, the coordinates of $v$ with respect to $\mathcal{B}$ are $\langle v, b_1 \rangle, \dots, \langle v, b_n \rangle$. The value $\langle b_k, v \rangle$ with the slots exchanged is the conjugate $\overline{\langle v, b_k \rangle}$ of the $k$-th coordinate. If $n \ge 1$, the coordinate vector $[v]_{\mathcal{B}}$ of matrices with respect to bases over a field is the element of $\mathbb{C}^n$ whose $k$-th value is $\langle v, b_k \rangle$.
3. (Inner products computed from coordinates) If $\mathcal{B} = b_1, \dots, b_n$ is an orthonormal basis of $V$ and the coordinates of $v, w \in V$ with respect to $\mathcal{B}$ are $\alpha_1, \dots, \alpha_n$ and $\beta_1, \dots, \beta_n$, then
   $$
   \langle v, w \rangle = \sum_{k=1}^{n} \alpha_k \overline{\beta_k}.
   $$
   That is,
   $$
   \langle v, w \rangle = \sum_{k=1}^{n} \langle v, b_k \rangle \langle b_k, w \rangle
   $$
   (**Parseval's identity**); in particular $\lVert v \rVert^2 = \sum_{k=1}^{n} |\langle v, b_k \rangle|^2$ (the right-hand side being a sum in the ring $\mathbb{R}$). If $n \ge 1$, then $\langle v, w \rangle = \langle [v]_{\mathcal{B}}, [w]_{\mathcal{B}} \rangle$, where the right-hand side is the standard inner product on $\mathbb{C}^n$.
4. (The standard basis of $\mathbb{C}^n$, and $\mathbb{C}$) If $n$ is a natural number, the standard basis $e_1, \dots, e_n$ of (4) of bases over a field is an orthonormal basis of $\mathbb{C}^n$ with the standard inner product. In the complex inner product space $\mathbb{C}$ of (4) of the standard inner product on $\mathbb{C}^n$, the sequence of length $1$ consisting of one complex number $c$ is an orthonormal basis exactly when $|c| = 1$.
5. (Orthonormal bases of subspaces) Let $E$ be a subspace of $V$, regarded as a complex inner product space with the inner product of (5) of complex inner product spaces. A sequence $b_1, \dots, b_n$ of vectors of $V$ all of whose terms belong to $E$ is an orthonormal basis of the complex inner product space $E$ exactly when $b_1, \dots, b_n$ is an orthonormal sequence of $V$ and $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_n) = E$. Conversely, if the span of an orthonormal sequence $b_1, \dots, b_n$ of $V$ is $E$, then all of its terms belong to $E$.
6. (The real case) If $n$ is a natural number and $x_1, \dots, x_n$ is an orthonormal basis of $\mathbb{R}^n$ with the standard inner product on $\mathbb{R}^n$, then the sequence whose $k$-th term is $\iota(x_k)$ is an orthonormal basis of $\mathbb{C}^n$ with the standard inner product. Here $\iota(x_k)$ is the sequence carried to complex numbers in (8) of matrices over a ring.
:::

## 직관

정규직교 기저는 서로 직교하는 단위벡터로 된 기저입니다. 일반적인 기저에서 좌표를 구하려면 보통 연립일차방정식을 풀어야 하지만, 정규직교 기저에서는 내적 하나로 좌표가 나옵니다((2)). 비유로, 서로 수직인 자를 몇 개 대어 놓고 벡터의 그림자 길이를 각 자에서 읽는 것과 같습니다. 비유가 맞아떨어지는 곳은 각 좌표가 다른 자와 상관없이 그 자 하나와의 내적 $\langle v, b_k \rangle$로 정해진다는 점입니다.

복소수에서는 자리 순서를 지켜야 합니다. 좌표는 $\langle v, b_k \rangle$이고, $\langle b_k, v \rangle$는 그 켤레여서 좌표가 실수가 아니면 다른 값입니다. 두 벡터의 내적을 좌표로 계산할 때도 둘째 벡터의 좌표에 켤레가 붙습니다((3)). 이것은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]이 둘째 벡터의 성분에 켤레를 붙이는 것과 같은 모양이고, 그래서 정규직교 기저를 하나 고정하면 $V$의 내적 계산을 $\mathbb{C}^n$의 표준내적 계산으로 옮길 수 있습니다.

## 성질의 증명

:::proof
아래에서 "직교의 ($n$)"은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "생성의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "기저의 ($n$)"은 [[basis-over-a-field|체 위의 기저와 좌표]], "차원의 ($n$)"은 [[dimension-over-a-field|체 위의 차원]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓰고, $\iota$는 같은 항목의 (2)에 의해 단사인 [[ring-homomorphism|환 준동형]]이다.

**(1)의 증명.** 직교의 (8)에 의해 정규직교 열은 일차독립이다. 차원의 (5)의 (i)에 의해 그 길이는 $d$ 이하이다. 길이 $d$인 정규직교 열은 일차독립이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $V$의 기저이고, 따라서 정규직교 기저이다. 정규직교 기저는 기저이므로 차원의 (4)에 의해 그 길이는 $d$이다. $d = 0$이면 차원의 (6)에 의해 $V = \{0_V\}$이고, 기저의 (2)에 의해 빈 열은 $V$의 기저이며, 빈 열은 정규직교 열이므로 정규직교 기저이다. 정규직교 기저는 길이가 $0$이고, 길이 $0$인 열은 정의역이 공집합인 함수 하나뿐이므로 빈 열뿐이다. 마지막 문장: $V$를 생성하는 정규직교 열은 직교의 (8)에 의해 일차독립이므로 기저의 정의에 의해 기저이다.

**(2)의 증명.** $\mathcal{B}$는 기저이므로 기저의 정의에 의해 $v = \sum_{k=1}^{n} \alpha_k b_k$인 스칼라의 열 $\alpha$가 있고, 그것이 $v$의 좌표이다. $\mathcal{B}$는 정규직교 열이므로 직교의 (7)에 의해 모든 $k$에서 $\alpha_k = \langle v, b_k \rangle$이다. 따라서 식과 둘째 문장이 성립한다. 내적의 조건 (i)에 의해 $\langle b_k, v \rangle = \overline{\langle v, b_k \rangle}$이다. $n \ge 1$이면 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)에 의해 $k$에서의 값이 $\langle v, b_k \rangle$인 함수 $x \in \mathbb{C}^n$이 있고, $v = \sum_{k} x_k b_k$이므로 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬]]의 (1)에 의해 $[v]_{\mathcal{B}} = x$이다.

**(3)의 증명.** $v = \sum_{j=1}^{n} \alpha_j b_j$이고 $w = \sum_{k=1}^{n} \beta_k b_k$이다. 내적의 (3)의 (ii)에 의해
$$
\begin{aligned}
\langle v, w \rangle &= \sum_{j=1}^{n} \sum_{k=1}^{n} \alpha_j \overline{\beta_k} \langle b_j, b_k \rangle
\end{aligned}
$$
이다. $j$를 고정하면 안쪽 합에서 $k \ne j$인 항은 $\langle b_j, b_k \rangle = 0$이어서 $0$이고 $k = j$인 항은 $\langle b_j, b_j \rangle = 1$이어서 $\alpha_j \overline{\beta_j}$이므로, 합의 (6)의 (v)에 의해 안쪽 합은 $\alpha_j \overline{\beta_j}$이다. 따라서 첫 식이 성립한다. (2)에 의해 $\alpha_k = \langle v, b_k \rangle$이고 $\overline{\beta_k} = \overline{\langle w, b_k \rangle} = \langle b_k, w \rangle$이므로(내적의 조건 (i)) 둘째 식이 성립한다.

$w = v$이면 $\beta = \alpha$이고, 절댓값의 (2)에 의해 $\alpha_k \overline{\alpha_k} = \iota(|\alpha_k|^2)$이다. $\iota$는 덧셈군의 준동형이므로 합의 (7)에 의해 $\langle v, v \rangle = \iota\bigl(\sum_{k} |\alpha_k|^2\bigr)$이다. 노름의 (2)에 의해 $\langle v, v \rangle = \iota(\lVert v \rVert^2)$이고 $\iota$가 단사이므로 $\lVert v \rVert^2 = \sum_k |\langle v, b_k \rangle|^2$이다.

$n \ge 1$이면 (2)에 의해 $[v]_{\mathcal{B}}$와 $[w]_{\mathcal{B}}$의 $k$번째 값은 $\alpha_k$와 $\beta_k$이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 정의에 의해 $\langle [v]_{\mathcal{B}}, [w]_{\mathcal{B}} \rangle = \sum_k \alpha_k \overline{\beta_k}$이다. 이것은 첫 식에 의해 $\langle v, w \rangle$이다.

**(4)의 증명.** 기저의 (4)에 의해 $e_1, \dots, e_n$은 $\mathbb{C}^n$의 기저이고, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (2)에 의해 $\langle e_j, e_k \rangle$는 $j = k$일 때 $1$, $j \ne k$일 때 $0$이므로 정규직교 열이다. 둘째 문장: 그 항목의 (4)에 의해 $\langle c, c \rangle = c\overline{c}$이고, 절댓값의 (2)에 의해 이것은 $\iota(|c|^2)$이다. 길이 $1$인 열은 직교하는 열이므로, 그것이 정규직교 열인 것은 정확히 $\iota(|c|^2) = 1 = \iota(1)$, 곧 $|c|^2 = 1$일 때이다. 절댓값의 (1)에 의해 $0 \le |c|$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iv)와 $1 \cdot 1 = 1$, $0 \le 1$에 의해 이것은 정확히 $|c| = 1$일 때이다. $|c| = 1$이면 절댓값의 (1)에 의해 $c \ne 0$이고, 차원의 (6)에 의해 $\mathbb{C}$는 $1$차원이다. 영이 아닌 $c$ 하나로 된 열은 생성의 (3)의 (iii)에 의해 일차독립이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 기저이다. 따라서 $|c| = 1$이면 정규직교 기저이고, 거꾸로 정규직교 기저이면 정규직교 열이므로 $|c| = 1$이다.

**(5)의 증명.** 내적의 (5)에 의해 $E$는 복소 내적공간이다. 직교의 (12)에 의해 $b$가 $E$에서 정규직교 열인 것은 정확히 $V$에서 정규직교 열일 때이다. 생성의 (5)에 의해 $b$가 벡터공간 $E$에서 일차독립인 것은 정확히 $V$에서 일차독립일 때이고, $E$에서 계산한 생성은 $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_n)$이다. 따라서 $b$가 $E$의 정규직교 기저이면 $V$의 정규직교 열이고, $E$를 생성하므로 $\operatorname{span}_{\mathbb{C}}(b) = E$이다. 거꾸로 $b$가 $V$의 정규직교 열이고 $\operatorname{span}_{\mathbb{C}}(b) = E$이면, $E$에서도 정규직교 열이고 $E$를 생성하므로 (1)의 마지막 문장을 $E$에 쓰면 $E$의 정규직교 기저이다. 마지막 문장은 생성의 (2)의 (i)에 의해 각 $b_k$가 $\operatorname{span}_{\mathbb{C}}(b)$에 속한다는 것이다.

**(6)의 증명.** [[orthonormal-basis|정규직교 기저]]의 정의에 의해 $x_1, \dots, x_n$은 $\mathbb{R}^n$의 정규직교 열이고, 직교의 (13)에 의해 $\iota(x_1), \dots, \iota(x_n)$은 $\mathbb{C}^n$의 정규직교 열이다. 차원의 (6)에 의해 $\mathbb{C}^n$은 $n$차원이므로 (1)에 의해 이 열은 정규직교 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 정규직교 기저 (3/5, 4i/5), (4/5, −3i/5) 에서 좌표를 구하기]
표준내적을 준 $\mathbb{C}^2$에서 $b_1 = (\tfrac{3}{5}, \tfrac{4}{5}i)$, $b_2 = (\tfrac{4}{5}, -\tfrac{3}{5}i)$라 합시다. $\langle b_1, b_2 \rangle = \tfrac{3}{5} \cdot \tfrac{4}{5} + \tfrac{4}{5}i \cdot \overline{-\tfrac{3}{5}i} = \tfrac{12}{25} + \tfrac{4}{5}i \cdot \tfrac{3}{5}i = \tfrac{12}{25} - \tfrac{12}{25} = 0$이고, $\lVert b_1 \rVert^2 = \tfrac{9}{25} + \tfrac{16}{25} = 1$, $\lVert b_2 \rVert^2 = \tfrac{16}{25} + \tfrac{9}{25} = 1$이므로 정규직교 열입니다. $\mathbb{C}^2$는 $2$차원이므로 (1)에 의해 정규직교 기저입니다.

$v = (1, 1)$의 좌표는 (2)에 의해 $\langle v, b_1 \rangle = \tfrac{3}{5} + \overline{\tfrac{4}{5}i} = \tfrac{3}{5} - \tfrac{4}{5}i$와 $\langle v, b_2 \rangle = \tfrac{4}{5} + \overline{-\tfrac{3}{5}i} = \tfrac{4}{5} + \tfrac{3}{5}i$입니다. 실제로 $(\tfrac{3}{5} - \tfrac{4}{5}i) b_1 = (\tfrac{9 - 12i}{25}, \tfrac{16 + 12i}{25})$이고 $(\tfrac{4}{5} + \tfrac{3}{5}i) b_2 = (\tfrac{16 + 12i}{25}, \tfrac{9 - 12i}{25})$이어서 더하면 $(1, 1)$입니다. (3)의 파스발 항등식도 맞습니다. $|\tfrac{3}{5} - \tfrac{4}{5}i|^2 + |\tfrac{4}{5} + \tfrac{3}{5}i|^2 = 1 + 1 = 2 = \lVert v \rVert^2$입니다.
:::

:::counterexample[자리를 바꾼 내적을 좌표로 쓰면 원래 벡터가 나오지 않는 예]
위 예시의 $b_1$, $b_2$, $v = (1, 1)$에서 자리를 바꾼 값 $\langle b_1, v \rangle = \tfrac{3}{5} + \tfrac{4}{5}i$와 $\langle b_2, v \rangle = \tfrac{4}{5} - \tfrac{3}{5}i$를 계수로 쓰면 $(\tfrac{3}{5} + \tfrac{4}{5}i) b_1 + (\tfrac{4}{5} - \tfrac{3}{5}i) b_2 = (\tfrac{9 + 12i}{25} + \tfrac{16 - 12i}{25}, \tfrac{12i - 16}{25} + \tfrac{-12i - 9}{25}) = (1, -1)$이 나와 $v$가 아닙니다. 좌표는 하나로 정해지므로(기저의 정의), 좌표 가운데 실수가 아닌 것이 하나라도 있으면 그 켤레를 계수로 쓴 합은 $v$가 아닙니다.
:::

:::counterexample[정규화하지 않은 직교 기저에서 (2)의 식이 맞지 않는 예]
$\mathbb{C}^2$에서 $c_1 = (1, i)$, $c_2 = (1, -i)$는 $\langle c_1, c_2 \rangle = 1 + i \cdot \overline{-i} = 1 + i \cdot i = 0$인 직교하는 열이고 영벡터가 없으므로 [[orthogonality-in-complex-inner-product-space|직교하는 열]]의 (8)에 의해 일차독립이며, 길이가 $2$이므로 기저입니다. 그러나 $\lVert c_1 \rVert^2 = \lVert c_2 \rVert^2 = 2$이어서 정규직교 기저가 아닙니다. $x = (1, 0)$에서 $\langle x, c_1 \rangle c_1 + \langle x, c_2 \rangle c_2 = (1, i) + (1, -i) = (2, 0) \ne x$입니다. 같은 항목의 (7)대로 $\lVert c_k \rVert^2 = 2$로 나눈 $\tfrac{1}{2}$, $\tfrac{1}{2}$가 좌표입니다.
:::

## 확인 질문

:::check[$b_1, b_2$가 정규직교 기저이고 $\langle v, b_1 \rangle = 1 + i$, $\langle v, b_2 \rangle = 2$, $\langle w, b_1 \rangle = i$, $\langle w, b_2 \rangle = 1 - i$이면 $\langle v, w \rangle$는 무엇인가?]
(3)에 의해 $\langle v, w \rangle = (1 + i)\overline{i} + 2\,\overline{1 - i} = (1 + i)(-i) + 2(1 + i) = (-i + 1) + (2 + 2i) = 3 + i$입니다. 켤레를 빼고 곱한 $(1 + i)i + 2(1 - i) = (i - 1) + (2 - 2i) = 1 - i$는 $\langle v, w \rangle$가 아닙니다.
:::

:::check[복소 내적공간 $\mathbb{C}$에서 $\tfrac{3}{5} + \tfrac{4}{5}i$ 하나로 된 열은 정규직교 기저인가? $2i$ 하나로 된 열은?]
(4)에 의해 정확히 절댓값이 $1$인 복소수 하나로 된 열이 정규직교 기저입니다. $|\tfrac{3}{5} + \tfrac{4}{5}i|^2 = \tfrac{9}{25} + \tfrac{16}{25} = 1$이므로 앞의 것은 정규직교 기저이고, $|2i| = 2$이므로 뒤의 것은 기저이지만 정규직교 기저가 아닙니다.
:::
