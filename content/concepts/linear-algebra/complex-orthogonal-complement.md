---
title: 복소 내적공간의 직교 여공간
title_en: Orthogonal Complement in a Complex Inner Product Space
aliases: [복소 직교 여공간, 직교 여공간, 직교 분해, orthogonal complement, orthogonal decomposition]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간 V 의 부분집합 S 의 모든 원소와 직교하는 벡터 전체를 S 의 직교 여공간 S⊥ 라 한다. S⊥ 는 부분공간이고, 부분공간 E 와 E⊥ 의 공통 원소는 영벡터뿐이다. E 가 유한차원이면 모든 벡터가 E 의 원소와 E⊥ 의 원소의 합으로 단 한 가지로 쓰이고, E⊥ 의 직교 여공간은 E 이다. V 가 유한차원이면 dim E + dim E⊥ = dim V 이고, 특히 영벡터가 아닌 v 하나의 직교 여공간은 차원이 dim V − 1 이며, 그 정규직교 기저에 v 를 정규화해 덧붙이면 V 의 정규직교 기저가 된다.
requires: [subset, set-operations, function, finite-product-in-a-group, finite-sums-in-a-ring, ring, ring-basic-properties, field, complex-number, complex-field, complex-conjugate, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, orthogonal-complement, complex-inner-product-space, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-projection, complex-gram-schmidt-process]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 3절, 3.3 Orthogonal complement. Decomposition V = E ⊕ E⊥ 의 정의와 분해, Proposition 3.6, p.133; 3절 연습문제 3.7, 3.12, 3.13, pp.134–135; 2절 연습문제 2.1, p.128; 5절 연습문제 5.2, p.145
    checked: original
    note: "정의와 S^⊥ 가 부분공간이라는 것은 출처 3.3절(p.133)의 정의 E^⊥ := {x : x ⊥ E} 와 'can you see why?' 로 남긴 일차결합의 문장이다. 출처는 E 가 부분공간일 때만 정의하고, 이 항목은 아무 부분집합 S 에 대해 정의했다. (3)의 분해는 출처가 'By the definition of orthogonal projection any vector … admits a unique representation v = v₁ + v₂, v₁ ∈ E, v₂ ⊥ E' 라고 적고 V = E ⊕ E^⊥ 로 쓰는 것이다. 출처는 이것을 직교사영의 정의에서 나온다고 하지만 직교사영의 존재가 필요하므로, 이 항목은 E 가 유한차원이라는 가정을 두고 그람–슈미트로 얻은 사영의 존재를 썼다. (5)는 출처 Proposition 3.6(p.133)이고 출처는 증명을 연습문제 3.12(p.134)로 둔다. 연습문제 3.12 의 힌트(E 와 E^⊥ 가 직교하고, 분해 V = E ⊕ E^⊥ 를 쓴다)와 같은 길로 증명했다. (4)는 출처 연습문제 3.7(p.134)이 참·거짓을 묻는 등식 dim E + dim(E^⊥) = dim V 이다. (6)은 출처 연습문제 3.13 a)(pp.134–135)가 P + Q 를 묻는 것과 같은 내용이다. 출처 5절 연습문제 5.2(p.145)도 E 와 E^⊥ 로의 사영이 어떻게 이어지는지 떠올려 두 사영에서 나머지 둘을 얻으라고 한다. (7)은 (4)를 한 벡터의 생성에 쓴 것이다. 반례 '부분공간이 아닌 S 에서 직교 여공간을 두 번 취하면 더 커지는 예'는 출처 Proposition 3.6 의 등식이 부분공간이 아닌 집합에서는 깨질 수 있다는 것을 보인다(출처의 진술은 부분공간 E 에 대한 것이다). 예시 'ℂ³ 에서 한 벡터의 직교 여공간과 분해'는 출처 2절 연습문제 2.1(p.128)이 주어진 두 벡터와 직교하는 ℝ⁴ 의 벡터를 모두 구하라고 하는 것과 같은 발상(생성과 직교하는 벡터를 일차방정식으로 구하기)이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 주장 대조, 예 항목 메모의 부정 주장 삭제를 돌려보냄). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. 직교 $\perp$와 "$x \perp S$", 직교하는 열, 정규직교 열, 이어 붙인 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 것이고, 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 직교사영과 $\operatorname{proj}_E$는 [[complex-orthogonal-projection|복소 내적공간의 직교사영]]의 것이다. 부분공간, 생성 $\operatorname{span}_{\mathbb{C}}$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 유한차원과 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]]에서 $F = \mathbb{C}$로 둔 것이고, 부분공간의 유한차원과 차원은 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]에서처럼 제한한 연산의 벡터공간으로서 말한다. 부분공간을 복소 내적공간으로 볼 때는 [[complex-inner-product-space|복소 내적공간]]의 (5)의 내적을 쓴다. $S$가 $V$의 [[subset|부분집합]]일 때
$$
S^\perp = \{x \in V : x \perp S\}
$$
를 $S$의 **직교 여공간**(orthogonal complement)이라 한다. 곧 $x \in V$가 $S^\perp$의 원소인 것은 정확히 $S$의 모든 원소 $s$에서 $\langle x, s \rangle = 0$일 때이다. $S^\perp$의 직교 여공간은 $(S^\perp)^\perp$로 쓴다. 기호 $S^\perp$는 [[orthogonal-complement|직교 여공간]]의 실내적공간의 것과 같은 글자이지만, $S$가 복소 내적공간의 부분집합이면 이 항목의 뜻이다.

다음이 성립한다. 아래에서 $S$, $T$는 $V$의 부분집합이고 $E$는 $V$의 부분공간이다.

1. (부분공간과 기본 성질) $S^\perp$는 $V$의 부분공간이다. $S \subseteq T$이면 $T^\perp \subseteq S^\perp$이다. $S \subseteq (S^\perp)^\perp$이다. $\emptyset^\perp = V$, $\{0_V\}^\perp = V$이고 $V^\perp = \{0_V\}$이다. $u_1, \dots, u_m$이 $V$의 길이 $m \ge 0$인 벡터의 열이면, $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_m)^\perp$는 모든 $k \in \{1, \dots, m\}$에서 $x \perp u_k$인 $x \in V$ 전체의 집합이다.
2. (공통 원소와 직교사영) $E \cap E^\perp = \{0_V\}$이다. 따라서 $e, e' \in E$이고 $f, f' \in E^\perp$이며 $e + f = e' + f'$이면 $e = e'$이고 $f = f'$이다. 또 $v, w \in V$이면, $w$가 $v$의 $E$로의 직교사영인 것은 정확히 $w \in E$이고 $v - w \in E^\perp$일 때이다.
3. (분해) $E$가 유한차원이라 하자($V$는 유한차원이 아니어도 된다). 그러면 모든 $v \in V$에 대하여 $v = e + f$인 $e \in E$와 $f \in E^\perp$가 있고, (2)에 의해 그런 $e$와 $f$는 하나뿐이다. 그것은 $e = \operatorname{proj}_E v$와 $f = v - \operatorname{proj}_E v$이다. 따라서 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 두 부분공간의 합 $E + E^\perp$는 $V$이다.
4. (차원) $V$가 유한차원이고 $\dim_{\mathbb{C}} V = d$라 하자. 그러면 $E$와 $E^\perp$는 유한차원이고 $\dim_{\mathbb{C}} E + \dim_{\mathbb{C}} E^\perp = d$이다. 더 자세히, $k = \dim_{\mathbb{C}} E$이고 $b_1, \dots, b_k$가 $V$의 정규직교 열로서 $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k) = E$이며, $y_1, \dots, y_{d-k}$가 $V$의 벡터의 열로서 $b$와 $y$를 이어 붙인 열이 $V$의 정규직교 기저이면, $y_1, \dots, y_{d-k}$는 복소 내적공간 $E^\perp$의 정규직교 기저이고 $E^\perp = \operatorname{span}_{\mathbb{C}}(y_1, \dots, y_{d-k})$이다.
5. (두 번 취한 직교 여공간) $E$가 유한차원이면 $(E^\perp)^\perp = E$이다.
6. ($E^\perp$로의 직교사영) $E$가 유한차원이면 모든 $v \in V$에 $v$의 $E^\perp$로의 직교사영이 있고, 그것은 $v - \operatorname{proj}_E v$이다. 따라서 사상 $\operatorname{proj}_{E^\perp} : V \to V$가 정해지고, 모든 $v \in V$에서 $\operatorname{proj}_{E^\perp} v = v - \operatorname{proj}_E v$이다.
7. (한 벡터의 직교 여공간) $V$가 유한차원이고 $\dim_{\mathbb{C}} V = d$이며 $v \in V$가 $v \ne 0_V$라 하자. $L = \operatorname{span}_{\mathbb{C}}(v)$로 두면 $d \ge 1$이고 $\dim_{\mathbb{C}} L^\perp = d - 1$이다. 또 $u_1, \dots, u_{d-1}$이 복소 내적공간 $L^\perp$의 정규직교 기저이면, 그것에 $\lVert v \rVert^{-1} v$를 덧붙인 열 $u_1, \dots, u_{d-1}, \lVert v \rVert^{-1} v$는 $V$의 정규직교 기저이다. 이런 $L^\perp$의 정규직교 기저는 언제나 있다.
:::

:::english
Let $V$ be a complex inner product space, and follow the reading convention of that entry. Orthogonality $\perp$ and "$x \perp S$", orthogonal sequences, orthonormal sequences and concatenations are those of orthogonality and orthogonal sequences in a complex inner product space; orthonormal bases are those of orthonormal bases of a complex inner product space; orthogonal projections and $\operatorname{proj}_E$ are those of orthogonal projection in a complex inner product space. Subspaces and the span $\operatorname{span}_{\mathbb{C}}$ are those of span and independence over a field, and finite dimension and $\dim_{\mathbb{C}}$ those of dimension over a field, with $F = \mathbb{C}$; the finite dimension and dimension of a subspace refer to the vector space with the restricted operations, as in extending and reducing to bases. A subspace regarded as a complex inner product space carries the inner product of (5) of complex inner product spaces. For a subset $S$ of $V$,
$$
S^\perp = \{x \in V : x \perp S\}
$$
is called the **orthogonal complement** of $S$. That is, $x \in V$ belongs to $S^\perp$ exactly when $\langle x, s \rangle = 0$ for every element $s$ of $S$. The orthogonal complement of $S^\perp$ is written $(S^\perp)^\perp$. The symbol $S^\perp$ is the same glyph as for real inner product spaces in orthogonal complement, but when $S$ is a subset of a complex inner product space it has the meaning of this entry.

The following hold. Below, $S$, $T$ are subsets of $V$ and $E$ is a subspace of $V$.

1. (Subspace and basic properties) $S^\perp$ is a subspace of $V$. If $S \subseteq T$, then $T^\perp \subseteq S^\perp$. $S \subseteq (S^\perp)^\perp$. $\emptyset^\perp = V$, $\{0_V\}^\perp = V$ and $V^\perp = \{0_V\}$. If $u_1, \dots, u_m$ is a sequence of vectors of $V$ of length $m \ge 0$, then $\operatorname{span}_{\mathbb{C}}(u_1, \dots, u_m)^\perp$ is the set of all $x \in V$ with $x \perp u_k$ for every $k \in \{1, \dots, m\}$.
2. (Common elements and orthogonal projection) $E \cap E^\perp = \{0_V\}$. Hence if $e, e' \in E$, $f, f' \in E^\perp$ and $e + f = e' + f'$, then $e = e'$ and $f = f'$. Moreover, for $v, w \in V$, $w$ is the orthogonal projection of $v$ onto $E$ exactly when $w \in E$ and $v - w \in E^\perp$.
3. (Decomposition) Let $E$ be finite-dimensional ($V$ need not be). Then for every $v \in V$ there are $e \in E$ and $f \in E^\perp$ with $v = e + f$, and by (2) such $e$ and $f$ are unique; they are $e = \operatorname{proj}_E v$ and $f = v - \operatorname{proj}_E v$. Hence the sum $E + E^\perp$ of two subspaces, in the sense of sums and intersections of subspaces over a field, is $V$.
4. (Dimension) Let $V$ be finite-dimensional with $\dim_{\mathbb{C}} V = d$. Then $E$ and $E^\perp$ are finite-dimensional and $\dim_{\mathbb{C}} E + \dim_{\mathbb{C}} E^\perp = d$. More precisely, if $k = \dim_{\mathbb{C}} E$, $b_1, \dots, b_k$ is an orthonormal sequence of $V$ with $\operatorname{span}_{\mathbb{C}}(b_1, \dots, b_k) = E$, and $y_1, \dots, y_{d-k}$ is a sequence of vectors of $V$ such that the concatenation of $b$ and $y$ is an orthonormal basis of $V$, then $y_1, \dots, y_{d-k}$ is an orthonormal basis of the complex inner product space $E^\perp$ and $E^\perp = \operatorname{span}_{\mathbb{C}}(y_1, \dots, y_{d-k})$.
5. (The complement taken twice) If $E$ is finite-dimensional, then $(E^\perp)^\perp = E$.
6. (Orthogonal projection onto $E^\perp$) If $E$ is finite-dimensional, then every $v \in V$ has an orthogonal projection onto $E^\perp$, namely $v - \operatorname{proj}_E v$. Hence the map $\operatorname{proj}_{E^\perp} : V \to V$ is defined and $\operatorname{proj}_{E^\perp} v = v - \operatorname{proj}_E v$ for every $v \in V$.
7. (The complement of one vector) Let $V$ be finite-dimensional with $\dim_{\mathbb{C}} V = d$, and let $v \in V$ with $v \ne 0_V$. Put $L = \operatorname{span}_{\mathbb{C}}(v)$. Then $d \ge 1$ and $\dim_{\mathbb{C}} L^\perp = d - 1$. Moreover, if $u_1, \dots, u_{d-1}$ is an orthonormal basis of the complex inner product space $L^\perp$, then the sequence $u_1, \dots, u_{d-1}, \lVert v \rVert^{-1} v$ obtained by appending $\lVert v \rVert^{-1} v$ is an orthonormal basis of $V$. Such an orthonormal basis of $L^\perp$ always exists.
:::

## 직관

직교 여공간은 주어진 집합의 모든 원소와 직교하는 벡터를 모은 것입니다. 정의와 성질은 실내적공간의 [[orthogonal-complement|직교 여공간]]과 같은 꼴입니다. 비유로, 방바닥이 $E$라면 바닥의 모든 방향과 수직인 방향 전체, 곧 수직선이 $E^\perp$입니다. 비유가 맞아떨어지는 곳은 정의의 "모든 원소와"입니다. 바닥의 한두 방향과만 수직인 방향은 $E^\perp$에 들지 않을 수 있습니다.

$E$가 유한차원이면 모든 벡터는 $E$ 쪽 부분과 $E^\perp$ 쪽 부분으로 하나뿐인 방법으로 나뉩니다((3)). $E$ 쪽 부분이 직교사영이고, 나머지가 $E^\perp$ 쪽 부분입니다. 그래서 $E^\perp$로의 직교사영은 $v$에서 $E$로의 직교사영을 뺀 것입니다((6)).

차원 공식 (4)는 정규직교 기저로 봅니다. $E$의 정규직교 기저를 $V$의 정규직교 기저로 늘리면, 덧붙인 벡터들이 바로 $E^\perp$의 정규직교 기저입니다. 영벡터가 아닌 벡터 하나의 직교 여공간은 차원이 하나 작고, 그 정규직교 기저에 그 벡터를 정규화해 덧붙이면 다시 $V$의 정규직교 기저가 됩니다((7)). 차원에 대한 귀납으로 무엇을 증명할 때, 한 벡터를 떼어 내고 나머지 공간에서 귀납 가정을 쓴 뒤 다시 붙이는 데 (7)을 쓸 수 있습니다.

## 성질의 증명

:::proof
아래에서 "직교의 ($n$)"은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], "사영의 ($n$)"은 [[complex-orthogonal-projection|복소 내적공간의 직교사영]], "과정의 ($n$)"은 [[complex-gram-schmidt-process|복소 그람–슈미트 과정과 정규직교 기저의 존재]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "생성의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이다. $(V, +)$는 아벨군이고, 부분공간은 생성의 부분공간의 정의 (ii), (iii)과 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iii)에 의해 차에 대해 닫혀 있다.

**(1)의 증명.** 직교의 (3)에 의해 $S$와 직교하는 원소 전체의 집합 $S^\perp$는 부분공간이다. $S \subseteq T$이고 $x \in T^\perp$이면 $S$의 모든 원소는 $T$의 원소이므로 $x$와 직교하고, $x \in S^\perp$이다. $s \in S$이고 $x \in S^\perp$이면 $x \perp s$이고 직교의 (1)에 의해 $s \perp x$이다. $x$는 $S^\perp$의 임의의 원소였으므로 $s \perp S^\perp$, 곧 $s \in (S^\perp)^\perp$이다. 직교의 (2)에 의해 공집합과는 모든 $x$가 직교하고, 모든 $x$에서 $x \perp 0_V$이므로 $\emptyset^\perp = V$, $\{0_V\}^\perp = V$이다. 같은 항목의 (2)에 의해 $x \perp V$인 것은 정확히 $x = 0_V$일 때이므로 $V^\perp = \{0_V\}$이다. 마지막 문장은 직교의 (4)이다.

**(2)의 증명.** $x \in E \cap E^\perp$이면 $x \in E$이고 $x \perp E$이므로 $x \perp x$이고, 직교의 (2)에 의해 $x = 0_V$이다. (1)에 의해 $E^\perp$는 부분공간이므로 $0_V \in E \cap E^\perp$이다. $e + f = e' + f'$이면 아벨군의 계산으로 $e - e' = f' - f$이고, 왼쪽은 $E$에, 오른쪽은 $E^\perp$에 속하므로 이 원소는 $0_V$이다. 따라서 $e = e'$이고 $f = f'$이다. 마지막 문장: 직교사영의 정의의 조건 $v - w \perp E$는 $S^\perp$의 정의에 의해 정확히 $v - w \in E^\perp$이다.

**(3)의 증명.** 과정의 (8)에 의해 모든 $v \in V$에 $E$로의 직교사영이 있고 사상 $\operatorname{proj}_E$가 정해진다. $e = \operatorname{proj}_E v$, $f = v - e$로 두면 사영의 (4)의 (ii)에 의해 $e \in E$이고 $f \perp E$, 곧 $f \in E^\perp$이며, $e + f = v$이다. 유일성은 (2)이다. [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 정의에 의해 $E + E^\perp$는 $e + f$ ($e \in E$, $f \in E^\perp$) 꼴의 원소 전체의 집합이고, (1)에 의해 $E^\perp$가 부분공간이므로 이 합이 정의된다. 그 원소는 모두 $V$에 속하고, 앞 문단에 의해 $V$의 모든 원소가 그 꼴이므로 $E + E^\perp = V$이다.

**(4)의 증명.** [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $E$는 유한차원이다. 둘째 문장을 먼저 보인다. 이어 붙인 열을 $c_1, \dots, c_d$라 하자. 곧 $i \le k$에서 $c_i = b_i$이고 $1 \le j \le d - k$에서 $c_{k+j} = y_j$이다. 이 열은 정규직교 열이므로 직교의 (11)에 의해 $y$는 정규직교 열이고 모든 $i$, $j$에서 $y_j \perp b_i$이다. (1)의 마지막 문장에 의해 $y_j \in \operatorname{span}_{\mathbb{C}}(b)^\perp = E^\perp$이고, $E^\perp$가 부분공간이므로 생성의 (2)의 (ii)에 의해 $\operatorname{span}_{\mathbb{C}}(y) \subseteq E^\perp$이다. 거꾸로 $x \in E^\perp$라 하자. 정규직교 기저의 (2)에 의해 $x = \sum_{i=1}^{d} \langle x, c_i \rangle c_i$이다. $i \le k$이면 생성의 (2)의 (i)에 의해 $b_i \in E$이므로 $\langle x, c_i \rangle = \langle x, b_i \rangle = 0$이다. 합의 (4)로 이 합을 처음 $k$개 항과 나머지로 쪼개면, 앞의 합은 모든 항이 $0_V$여서 합의 (6)의 (iv)에 의해 $0_V$이고, 뒤의 합은 합의 (5)에 의해 $\sum_{j=1}^{d-k} \langle x, y_j \rangle y_j$이다. 따라서 $x \in \operatorname{span}_{\mathbb{C}}(y)$이다. 그러므로 $E^\perp = \operatorname{span}_{\mathbb{C}}(y)$이고, 정규직교 기저의 (5)에 의해 $y$는 $E^\perp$의 정규직교 기저이다. 기저의 길이가 $d - k$이므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $E^\perp$는 유한차원이고 $\dim_{\mathbb{C}} E^\perp = d - k$이다.

첫 문장: 과정의 (8)에 의해 $E$에는 길이 $k$인 정규직교 기저 $b_1, \dots, b_k$가 있고, 그것은 $V$의 정규직교 열이며 그 생성이 $E$이다. 과정의 (7)에 의해 $b$와 이어 붙인 열이 $V$의 정규직교 기저가 되는 길이 $d - k$인 열 $y$가 있다. 둘째 문장에 의해 $\dim_{\mathbb{C}} E^\perp = d - k$이므로 $\dim_{\mathbb{C}} E + \dim_{\mathbb{C}} E^\perp = k + (d - k) = d$이다.

**(5)의 증명.** (1)에 의해 $E \subseteq (E^\perp)^\perp$이다. 거꾸로 $x \in (E^\perp)^\perp$라 하자. (3)에 의해 $x = e + f$인 $e \in E$, $f \in E^\perp$가 있다. $x \perp E^\perp$이므로 $\langle x, f \rangle = 0$이고, $f \perp E$이므로 $\langle f, e \rangle = 0$이며 직교의 (1)에 의해 $\langle e, f \rangle = 0$이다. 내적의 (2)에 의해 $\langle f, f \rangle = \langle x - e, f \rangle = \langle x, f \rangle - \langle e, f \rangle = 0$이므로 내적의 (4)에 의해 $f = 0_V$이고, $x = e \in E$이다.

**(6)의 증명.** $v \in V$이고 $w = v - \operatorname{proj}_E v$라 하자. (3)에 의해 $w \in E^\perp$이다. $v - w = \operatorname{proj}_E v$는 $E$에 속하고, (1)에 의해 $E \subseteq (E^\perp)^\perp$이므로 $v - w \perp E^\perp$이다. 따라서 $w$는 $v$의 $E^\perp$로의 직교사영이다. 모든 $v$에 직교사영이 있으므로 사영의 (4)에 의해 사상 $\operatorname{proj}_{E^\perp}$가 정해지고, 사영의 (1)의 유일성에 의해 그 값은 $w$이다.

**(7)의 증명.** 생성의 (3)의 (iii)에 의해 길이 $1$인 열 $v$는 일차독립이고, $L$을 생성하므로 [[basis-over-a-field|체 위의 기저]]의 정의에 의해 $L$의 기저이다. [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_{\mathbb{C}} L = 1$이다. 기저로 늘리기와 줄이기의 (5)에 의해 $1 \le d$이고, (4)에 의해 $\dim_{\mathbb{C}} L^\perp = d - 1$이다.

$u_1, \dots, u_{d-1}$이 $L^\perp$의 정규직교 기저라 하자. 정규직교 기저의 (5)에 의해 이 열은 $V$의 정규직교 열이고 모든 항이 $L^\perp$에 속한다. 노름의 (4)에 의해 $u_d = \lVert v \rVert^{-1} v$는 단위벡터이므로 길이 $1$인 열 $u_d$는 정규직교 열이다. $i \le d - 1$이면 $u_i \in L^\perp$이고 생성의 (2)의 (i)에 의해 $v \in L$이므로 $u_i \perp v$이고, 직교의 (3)에 의해 $u_i \perp u_d$이다. 덧붙인 열은 길이 $1$인 열 $u_d$를 이어 붙인 열이므로 직교의 (11)에 의해 $u_1, \dots, u_d$는 길이 $d$인 정규직교 열이고, 정규직교 기저의 (1)에 의해 $V$의 정규직교 기저이다. 마지막 문장: $L^\perp$는 차원이 $d - 1$인 부분공간이므로 과정의 (8)에 의해 정규직교 기저를 갖는다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ³ 에서 한 벡터의 직교 여공간과 분해]
표준내적을 준 $\mathbb{C}^3$에서 $u = (1, i, 0)$, $L = \operatorname{span}_{\mathbb{C}}(u)$라 합시다. $x = (a, b, c)$가 $L^\perp$에 속하는 것은 (1)에 의해 정확히 $\langle x, u \rangle = a + b\,\overline{i} = a - ib = 0$, 곧 $a = ib$일 때이므로 $L^\perp = \{(ib, b, c)\} = \operatorname{span}_{\mathbb{C}}((i, 1, 0), (0, 0, 1))$이고 차원이 $2 = 3 - 1$입니다((7)). $v = (1, 0, 0)$을 나누면, $\langle v, u \rangle = 1$, $\lVert u \rVert^2 = 2$이므로 $\operatorname{proj}_L v = \tfrac{1}{2}(1, i, 0)$이고 $v - \operatorname{proj}_L v = (\tfrac{1}{2}, -\tfrac{i}{2}, 0) = -\tfrac{i}{2}(i, 1, 0) \in L^\perp$입니다((3)).
:::

:::counterexample[부분공간이 아닌 S 에서 직교 여공간을 두 번 취하면 더 커지는 예]
$\mathbb{C}^2$에서 $S = \{(1, i)\}$라 합시다. $(a, b) \in S^\perp$인 것은 $a + b\,\overline{i} = a - ib = 0$일 때이므로 $S^\perp = \{b(i, 1)\}$입니다. $(a, b)$가 $(i, 1)$과 직교하는 것은 $a\,\overline{i} + b = -ia + b = 0$, 곧 $b = ia$일 때이므로 $(S^\perp)^\perp = \{a(1, i)\} = \operatorname{span}_{\mathbb{C}}((1, i))$입니다. 이것은 $2(1, i)$와 $i(1, i)$도 포함하므로 $S$보다 큽니다. (5)는 $S$가 부분공간일 때의 등식이고, 여기서는 (1)의 포함 $S \subseteq (S^\perp)^\perp$만 성립합니다.
:::

## 확인 질문

:::check[표준내적을 준 $\mathbb{C}^3$의 부분공간 $E$에서 $E^\perp = \operatorname{span}_{\mathbb{C}}((1, 1, 1))$이면 $E$는 무엇인가?]
$\mathbb{C}^3$은 유한차원이므로 $E$도 유한차원이고, (5)에 의해 $E = (E^\perp)^\perp$입니다. (1)에 의해 이것은 $(1, 1, 1)$과 직교하는 $(a, b, c)$ 전체, 곧 $a + b + c = 0$인 벡터 전체입니다. (4)에 의해 $\dim_{\mathbb{C}} E = 3 - 1 = 2$입니다.
:::

:::check[표준내적을 준 $\mathbb{C}^2$에서 $E = \operatorname{span}_{\mathbb{C}}((1, i))$이면 $\operatorname{proj}_{E^\perp}(1, 0)$은 무엇인가?]
$\langle (1, 0), (1, i) \rangle = 1$이고 $\lVert (1, i) \rVert^2 = 2$이므로 $\operatorname{proj}_E (1, 0) = \tfrac{1}{2}(1, i)$입니다. (6)에 의해 $\operatorname{proj}_{E^\perp}(1, 0) = (1, 0) - \tfrac{1}{2}(1, i) = (\tfrac{1}{2}, -\tfrac{i}{2})$입니다. 이것과 $(1, i)$의 내적은 $\tfrac{1}{2} - \tfrac{i}{2}\,\overline{i} = \tfrac{1}{2} - \tfrac{1}{2} = 0$입니다.
:::
