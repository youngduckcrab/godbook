---
title: 레지스터와 상태공간
title_en: Registers and Their State Spaces
aliases: [register, state space, qubit, 큐비트, "n 큐비트", 레지스터의 상태공간, 작용소의 성분, 정규직교 족, 정규직교 기저 족, ket, 켓]
kind: definition
field: quantum-theory
msc: ["81P68", "15A63"]
level: undergrad
summary: "공집합이 아닌 유한집합 X 를 레지스터라 하고, X 에서 복소수로의 함수 전체의 공간에 내적을 준 것을 그 상태공간이라 한다. 한 점의 함수들은 정규직교 기저이고, 상태공간 사이의 선형사상은 성분으로 계산하며, 전단사는 유니터리 사상을 준다. X 가 원소를 둘 가진 ℤ₂ 이면 큐비트이다."
requires: [function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sum-over-a-finite-set, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-adjoint-map, complex-gram-schmidt-process, unitary-map, trace-of-linear-map-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, complex-conjugate, modulus-of-complex-number, complex-field, integers-modulo-n, number-of-functions, number-of-elements-is-unique, finite-set, inverse-function, function, injective-surjective-bijective, recursion-theorem]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 1, Classical states and probability vectors, p.4; Quantum state vectors, pp.12–16; Unitary operations, pp.18–19; Lesson 2, Unitary operations, pp.57–58; The swap operation, pp.60–61; Lesson 3, Inner products, pp.73–76; Orthogonal and orthonormal sets, pp.76–77; Orthonormal sets and unitary matrices, pp.77–79"
    checked: original
    note: "출처는 유한하고 비어 있지 않은 고전 상태의 집합을 두고, 그 원소로 자리를 매긴 복소수의 열벡터를 쓴다. 이 항목은 열벡터 대신 집합 위의 함수를 쓴다. 출처의 내적 ⟨u|v⟩ 은 첫째 자리에 켤레가 붙는다. 이 항목의 ⟨u, v⟩ 는 둘째 자리에 켤레가 붙으므로, 출처의 ⟨u|v⟩ 은 이 항목의 ⟨v, u⟩ 이다. 출처의 |a⟩ 는 이 항목의 e_a 이다. pp.77–79 는 정사각행렬이 유니터리인 것과 열이 정규직교 기저인 것이 같다고 하고 열의 내적을 성분으로 가진 행렬로 설명한다. (3)의 (i)과 이어진다. p.79 는 정규직교 집합을 처음 몇 열로 가진 유니터리 행렬이 있다고 적는다. (3)의 (iv)와 이어진다. p.19 는 정사각이 아닌 행렬에서는 M†M 이 항등행렬이어도 MM† 는 아닐 수 있다고 경고한다. '유니터리 사상이지만 TT* 가 항등사상이 아닌 경우'가 그런 예이다. p.13 은 큐비트를 고전 상태의 집합이 {0, 1} 인 시스템으로 정한다. pp.57–58 은 결정적이면서 유니터리인 연산이 치환행렬이고 켤레전치가 그 역이라고 적는다. (4)와 이어진다. pp.60–61 은 두 시스템의 내용을 맞바꾸는 연산을 정하고 두 큐비트일 때의 행렬을 적는다. '두 큐비트의 자리를 맞바꾸기'와 같은 사상이다."
  - ref: de-wolf-quantum-computing
    loc: "1.2.1절 Superposition, p.3; 1.3절 Qubits and quantum memory, p.7; 부록 A.3, p.194; 부록 A.4, pp.194–195"
    checked: original
    note: "1.2.1절은 서로 구별되는 N 개의 고전 상태를 정규직교 기저로 하는 N 차원 공간의 벡터로 상태를 적는다. 부록 A.3 의 내적은 첫째 자리에 켤레가 붙고, p.194 의 각주가 수학에서는 둘째 자리에 붙이는 일이 많다고 알린다. 부록 A.4 는 정사각행렬이 유니터리인 것의 동치 조건을 내적과 노름으로 적는다. 1.3절은 큐비트 하나의 상태를 ℂ² 의 벡터로 적고 n 큐비트의 기저가 2ⁿ 개라고 적는다. (1)의 (ii)와 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F = \mathbb{C}$로 둔 함수의 공간 $\mathbb{C}^X$와 한 점의 함수 $e_x$는 [[function-space-on-a-finite-set|유한집합 위의 함수의 공간]]의 것이고, 유한집합 위의 합과 나열은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 복소 내적은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이고, 복소수 자리에 쓴 실수는 그 항목의 약속대로 읽는다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 노름과 단위벡터는 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 것이다. $L(V, W)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 유니터리 사상은 [[unitary-map|유니터리 사상]], $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**레지스터와 상태공간.** 공집합이 아닌 [[finite-set|유한집합]]을 **레지스터**(register)라 한다. $X$가 레지스터일 때 $u, v \in \mathbb{C}^X$에 대하여
$$
\langle u, v \rangle = \sum_{x \in X} u(x)\, \overline{v(x)}
$$
로 정한다. 아래 (1)에 의해 이것은 $\mathbb{C}^X$ 위의 복소 내적이다. 이 내적을 준 $\mathbb{C}^X$를 $X$의 **상태공간**(state space)이라 한다. $X$, $Y$, $Z$가 레지스터일 때 $L(\mathbb{C}^X, \mathbb{C}^Y)$의 원소를 $\mathbb{C}^X$에서 $\mathbb{C}^Y$로의 **작용소**라고도 한다. 작용소의 합성 $S \circ T$를 $ST$로 줄여 쓰고, $\mathbb{C}^X$의 항등함수를 $\mathsf{I}$로 쓴다. 공간을 밝혀야 하면 $\mathsf{I}_X$로 쓴다.

**성분.** $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$이고 $x \in X$, $y \in Y$일 때 복소수
$$
T(y, x) = (Te_x)(y)
$$
를 $T$의 $(y, x)$ **성분**(entry)이라 한다.

**정규직교 족.** $A$가 유한집합이고 $a \in A$마다 $b_a \in \mathbb{C}^X$가 정해져 있다고 하자. 모든 $a, a' \in A$에서 $\langle b_a, b_{a'} \rangle$가 $a = a'$일 때 $1$이고 $a \ne a'$일 때 $0$이면 $(b_a)_{a \in A}$를 **정규직교 족**(orthonormal family)이라 한다. $E$가 $\mathbb{C}^X$의 부분공간일 때, 정규직교 족 $(b_a)_{a \in A}$가 $E$의 **정규직교 기저 족**인 것은 정확히
$$
E = \Bigl\{ \sum_{a \in A} c(a)\, b_a : c \in \mathbb{C}^A \Bigr\}
$$
일 때이다. $A$는 공집합이어도 된다.

**큐비트.** [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$의 두 원소 $[0]$, $[1]$을 $0$, $1$로 쓴다. 레지스터 $\mathbb{Z}_2$를 **큐비트**(qubit)라 한다. $n$이 자연수일 때 $\{1, \dots, n\}$에서 $\mathbb{Z}_2$로의 함수 전체의 집합을 $\mathbb{Z}_2^n$으로 쓰고, 레지스터 $\mathbb{Z}_2^n$을 **$n$ 큐비트**라 한다. $x \in \mathbb{Z}_2^n$을 그 값을 늘어놓아 $x_1x_2 \cdots x_n$으로도 쓴다.

다음이 성립한다. 아래에서 $X$, $Y$, $Z$는 레지스터이다.

1. (내적과 기저)
   - (i) 위의 $\langle \cdot, \cdot \rangle$은 $\mathbb{C}^X$ 위의 복소 내적이고 $\lVert u \rVert^2 = \sum_{x \in X} |u(x)|^2$이다. $X = \{1, \dots, n\}$이면 이 내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]이다.
   - (ii) 모든 $u \in \mathbb{C}^X$와 $x \in X$에서 $\langle u, e_x \rangle = u(x)$이고 $\langle e_x, u \rangle = \overline{u(x)}$이다. $(e_x)_{x \in X}$는 $\mathbb{C}^X$의 정규직교 기저 족이고 $\dim_{\mathbb{C}} \mathbb{C}^X = |X| \ge 1$이다. 큐비트의 상태공간은 차원이 $2$이고 $n$ 큐비트의 상태공간은 차원이 $2^n$이다.
   - (iii) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 벡터의 족이고 $h$가 $A$의 나열이며 $r = |A|$라 하자. $(b_a)_{a \in A}$가 정규직교 족인 것은 정확히 $b_{h(1)}, \dots, b_{h(r)}$이 정규직교 열일 때이다. 정규직교 족 $(b_a)_{a \in A}$가 부분공간 $E$의 정규직교 기저 족인 것은 정확히 $b_{h(1)}, \dots, b_{h(r)}$이 $E$의 정규직교 기저일 때이고, 이때 $|A| = \dim_{\mathbb{C}} E$이다. $\mathbb{C}^X$의 정규직교 족은 $|A| \le |X|$이고, $\mathbb{C}^X$의 정규직교 기저 족인 것은 정확히 $|A| = |X|$일 때이다.
   - (iv) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이면 모든 $u, v \in \mathbb{C}^X$에서
     $$
     \begin{aligned}
     u &= \sum_{a \in A} \langle u, b_a \rangle\, b_a, \\
     \langle u, v \rangle &= \sum_{a \in A} \langle u, b_a \rangle\, \overline{\langle v, b_a \rangle}
     \end{aligned}
     $$
     이고, 특히 $\lVert u \rVert^2 = \sum_{a \in A} |\langle u, b_a \rangle|^2$이다.
2. (성분으로 하는 계산) $T, T' \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$이고 $\alpha \in \mathbb{C}$라 하자.
   - (i) $T(y, x) = \langle Te_x, e_y \rangle$이고, 모든 $u \in \mathbb{C}^X$와 $y \in Y$에서 $(Tu)(y) = \sum_{x \in X} T(y, x)\, u(x)$이다.
   - (ii) $T = T'$인 것은 정확히 모든 $x$, $y$에서 $T(y, x) = T'(y, x)$일 때이다. 함수 $t : Y \times X \to \mathbb{C}$마다 모든 $x$, $y$에서 $T(y, x) = t(y, x)$인 $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 정확히 하나 있다.
   - (iii) $(T + T')(y, x) = T(y, x) + T'(y, x)$이고 $(\alpha T)(y, x) = \alpha\, T(y, x)$이다. $\mathsf{I}(x', x)$는 $x' = x$일 때 $1$이고 $x' \ne x$일 때 $0$이다. $z \in Z$이면 $(ST)(z, x) = \sum_{y \in Y} S(z, y)\, T(y, x)$이다.
   - (iv) $T^*(x, y) = \overline{T(y, x)}$이다.
   - (v) $Y = X$이면 $\operatorname{tr} T = \sum_{x \in X} T(x, x)$이다.
   - (vi) $h$가 $X$의 나열이고 $g$가 $Y$의 나열이면, 기저 $e_{h(1)}, \dots, e_{h(|X|)}$과 $e_{g(1)}, \dots, e_{g(|Y|)}$에 관한 $T$의 [[matrix-in-bases-over-a-field|행렬]]의 $(j, k)$ 성분은 $T(g(j), h(k))$이다.
3. (유니터리 사상) $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$라 하자.
   - (i) 다음 셋은 서로 같다. (가) $T$는 유니터리 사상이다. (나) $(Te_x)_{x \in X}$는 $\mathbb{C}^Y$의 정규직교 족이다. (다) 모든 $x, x' \in X$에서 $\sum_{y \in Y} \overline{T(y, x)}\, T(y, x')$는 $x = x'$일 때 $1$이고 $x \ne x'$일 때 $0$이다.
   - (ii) $T$가 유니터리 사상이면 $T^*T = \mathsf{I}_X$이고 $|X| \le |Y|$이다. 여기에 $|X| = |Y|$이면 $T$는 동형사상이고 $T^{-1} = T^*$, $TT^* = \mathsf{I}_Y$이며 $T^*$도 유니터리 사상이다.
   - (iii) $(b_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 기저 족이고 $a \in A$마다 $w_a \in \mathbb{C}^Y$가 정해져 있으면, 모든 $a$에서 $Tb_a = w_a$인 $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 정확히 하나 있다. 이 $T$가 유니터리 사상인 것은 정확히 $(w_a)_{a \in A}$가 정규직교 족일 때이다.
   - (iv) $|X| = |Y|$이고 $(v_a)_{a \in A}$가 $\mathbb{C}^X$의 정규직교 족, $(w_a)_{a \in A}$가 $\mathbb{C}^Y$의 정규직교 족이면, 모든 $a \in A$에서 $Uv_a = w_a$인 유니터리 사상 $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 있다.
4. (전단사가 주는 사상) $\theta : X \to Y$가 전단사이면, 모든 $x \in X$에서 $U_\theta e_x = e_{\theta(x)}$인 $U_\theta \in L(\mathbb{C}^X, \mathbb{C}^Y)$가 정확히 하나 있다. $U_\theta$는 유니터리 사상이고 동형사상이며, 모든 $u \in \mathbb{C}^X$와 $y \in Y$에서 $(U_\theta u)(y) = u(\theta^{-1}(y))$이다. $\eta : Y \to Z$도 전단사이면 $U_{\eta \circ \theta} = U_\eta U_\theta$이고, $(U_\theta)^{-1} = (U_\theta)^* = U_{\theta^{-1}}$이다.
:::

:::english
The space $\mathbb{C}^X$ of functions and the functions $e_x$ are as in the entry on function spaces on a finite set. Inner products are linear in the first slot, and real numbers in place of complex numbers are read through $\iota$.

**Registers and state spaces.** A nonempty finite set is called a **register**. For a register $X$ and $u, v \in \mathbb{C}^X$ put $\langle u, v \rangle = \sum_{x \in X} u(x)\, \overline{v(x)}$. By (1) this is a complex inner product, and $\mathbb{C}^X$ with it is the **state space** of $X$. For registers $X$, $Y$, $Z$ the elements of $L(\mathbb{C}^X, \mathbb{C}^Y)$ are also called **operators** from $\mathbb{C}^X$ to $\mathbb{C}^Y$. The composition $S \circ T$ is abbreviated $ST$, and the identity of $\mathbb{C}^X$ is written $\mathsf{I}$, or $\mathsf{I}_X$.

**Entries.** For $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $x \in X$, $y \in Y$, the number $T(y, x) = (Te_x)(y)$ is the $(y, x)$ **entry** of $T$.

**Orthonormal families.** Let $A$ be a finite set and $b_a \in \mathbb{C}^X$ for each $a \in A$. The family $(b_a)_{a \in A}$ is **orthonormal** if $\langle b_a, b_{a'} \rangle$ is $1$ for $a = a'$ and $0$ for $a \ne a'$. An orthonormal family is an **orthonormal basis family** of a subspace $E$ exactly when $E$ is the set of all $\sum_{a \in A} c(a)\, b_a$ with $c \in \mathbb{C}^A$. The set $A$ may be empty.

**Qubits.** The elements $[0]$, $[1]$ of $\mathbb{Z}_2$ are written $0$, $1$. The register $\mathbb{Z}_2$ is called a **qubit**. For a natural number $n$ the set of all functions from $\{1, \dots, n\}$ to $\mathbb{Z}_2$ is written $\mathbb{Z}_2^n$, and this register is called **$n$ qubits**. An element $x$ is also written $x_1x_2 \cdots x_n$.

Let $X$, $Y$, $Z$ be registers.

1. (Inner product and basis)
   - (i) $\langle \cdot, \cdot \rangle$ is a complex inner product on $\mathbb{C}^X$ and $\lVert u \rVert^2 = \sum_{x \in X} |u(x)|^2$. For $X = \{1, \dots, n\}$ it is the standard inner product of $\mathbb{C}^n$.
   - (ii) $\langle u, e_x \rangle = u(x)$ and $\langle e_x, u \rangle = \overline{u(x)}$ for all $u$ and $x$. The family $(e_x)_{x \in X}$ is an orthonormal basis family of $\mathbb{C}^X$, and $\dim_{\mathbb{C}} \mathbb{C}^X = |X| \ge 1$. The state space of a qubit has dimension $2$, that of $n$ qubits has dimension $2^n$.
   - (iii) Let $(b_a)_{a \in A}$ be a family of vectors of $\mathbb{C}^X$, $h$ an enumeration of $A$ and $r = |A|$. The family is orthonormal exactly when $b_{h(1)}, \dots, b_{h(r)}$ is an orthonormal sequence. An orthonormal family is an orthonormal basis family of a subspace $E$ exactly when $b_{h(1)}, \dots, b_{h(r)}$ is an orthonormal basis of $E$, and then $|A| = \dim_{\mathbb{C}} E$. An orthonormal family in $\mathbb{C}^X$ has $|A| \le |X|$, and it is an orthonormal basis family of $\mathbb{C}^X$ exactly when $|A| = |X|$.
   - (iv) If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$, then $u = \sum_{a \in A} \langle u, b_a \rangle\, b_a$ and $\langle u, v \rangle = \sum_{a \in A} \langle u, b_a \rangle\, \overline{\langle v, b_a \rangle}$ for all $u$, $v$; in particular $\lVert u \rVert^2 = \sum_{a \in A} |\langle u, b_a \rangle|^2$.
2. (Computing with entries) Let $T, T' \in L(\mathbb{C}^X, \mathbb{C}^Y)$, $S \in L(\mathbb{C}^Y, \mathbb{C}^Z)$ and $\alpha \in \mathbb{C}$.
   - (i) $T(y, x) = \langle Te_x, e_y \rangle$, and $(Tu)(y) = \sum_{x \in X} T(y, x)\, u(x)$ for all $u$ and $y$.
   - (ii) $T = T'$ exactly when $T(y, x) = T'(y, x)$ for all $x$, $y$. For each function $t : Y \times X \to \mathbb{C}$ there is exactly one $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$ with $T(y, x) = t(y, x)$ for all $x$, $y$.
   - (iii) $(T + T')(y, x) = T(y, x) + T'(y, x)$ and $(\alpha T)(y, x) = \alpha\, T(y, x)$. The entry $\mathsf{I}(x', x)$ is $1$ for $x' = x$ and $0$ for $x' \ne x$. For $z \in Z$, $(ST)(z, x) = \sum_{y \in Y} S(z, y)\, T(y, x)$.
   - (iv) $T^*(x, y) = \overline{T(y, x)}$.
   - (v) If $Y = X$, then $\operatorname{tr} T = \sum_{x \in X} T(x, x)$.
   - (vi) If $h$ is an enumeration of $X$ and $g$ one of $Y$, the $(j, k)$ entry of the matrix of $T$ with respect to the bases $e_{h(1)}, \dots, e_{h(|X|)}$ and $e_{g(1)}, \dots, e_{g(|Y|)}$ is $T(g(j), h(k))$.
3. (Unitary maps) Let $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$.
   - (i) The following are equivalent. (a) $T$ is a unitary map. (b) $(Te_x)_{x \in X}$ is an orthonormal family in $\mathbb{C}^Y$. (c) For all $x, x' \in X$ the sum $\sum_{y \in Y} \overline{T(y, x)}\, T(y, x')$ is $1$ for $x = x'$ and $0$ for $x \ne x'$.
   - (ii) If $T$ is unitary, then $T^*T = \mathsf{I}_X$ and $|X| \le |Y|$. If moreover $|X| = |Y|$, then $T$ is an isomorphism, $T^{-1} = T^*$, $TT^* = \mathsf{I}_Y$, and $T^*$ is unitary.
   - (iii) If $(b_a)_{a \in A}$ is an orthonormal basis family of $\mathbb{C}^X$ and $w_a \in \mathbb{C}^Y$ for each $a \in A$, there is exactly one $T \in L(\mathbb{C}^X, \mathbb{C}^Y)$ with $Tb_a = w_a$ for all $a$. This $T$ is unitary exactly when $(w_a)_{a \in A}$ is an orthonormal family.
   - (iv) If $|X| = |Y|$, $(v_a)_{a \in A}$ is an orthonormal family in $\mathbb{C}^X$ and $(w_a)_{a \in A}$ is one in $\mathbb{C}^Y$, there is a unitary map $U \in L(\mathbb{C}^X, \mathbb{C}^Y)$ with $Uv_a = w_a$ for all $a \in A$.
4. (The map of a bijection) If $\theta : X \to Y$ is a bijection, there is exactly one $U_\theta \in L(\mathbb{C}^X, \mathbb{C}^Y)$ with $U_\theta e_x = e_{\theta(x)}$ for all $x \in X$. It is a unitary map and an isomorphism, and $(U_\theta u)(y) = u(\theta^{-1}(y))$ for all $u$ and $y$. If $\eta : Y \to Z$ is also a bijection, then $U_{\eta \circ \theta} = U_\eta U_\theta$, and $(U_\theta)^{-1} = (U_\theta)^* = U_{\theta^{-1}}$.
:::

## 직관

동전은 앞면이거나 뒷면입니다. 이런 장치가 놓일 수 있는 자리를 모두 모은 집합이 레지스터입니다. 양자 정보에서는 장치를 자리 하나로 나타내지 않고, 자리마다 복소수를 하나씩 적은 표로 나타냅니다. 표 하나가 함수 $u : X \to \mathbb{C}$이고, 자리 $x$에만 $1$을 적은 표가 $e_x$입니다.

표를 숫자의 열로 쓰지 않고 함수로 쓰는 까닭은 자리에 순서가 없기 때문입니다. 자리가 $00, 01, 10, 11$이든 카드의 무늬든, 순서를 정하지 않고도 내적과 합성을 계산할 수 있습니다. 순서를 정하면 (2)의 (vi)대로 보통의 행렬이 나옵니다.

양자 정보의 책에서는 $e_x$를 $|x\rangle$로 쓰고 켓이라고 읽습니다. 이 강의에서는 이미 배운 기호 $e_x$를 그대로 씁니다. 또 많은 책이 내적의 첫째 자리에 켤레를 붙이지만, 이 강의의 내적은 앞 강의들과 같이 둘째 자리에 켤레를 붙입니다. 책의 식을 옮길 때는 두 벡터의 자리를 바꾸어 읽으면 됩니다.

(4)는 자리의 이름을 바꾸는 일이 상태공간에서는 유니터리 사상이라는 뜻입니다. 자리를 섞기만 하고 적힌 수는 건드리지 않으므로 길이가 그대로입니다.

## 증명

:::idea
$X$의 나열 $h$를 하나 잡으면 $u$에 $u \circ h$를 대응시켜 $\mathbb{C}^X$의 계산을 $\mathbb{C}^n$의 표준내적의 계산으로 옮길 수 있다. 작용소에 관한 식은 모두 $e_x$에서의 값을 비교해 얻는다.
:::

:::hint
(1)의 (i)은 $\langle u, v \rangle$이 $u \circ h$와 $v \circ h$의 표준내적이라는 것에서 나온다.
:::

:::hint
(3)의 (iii)에서 $T$는 $v$를 $\sum_{a} \langle v, b_a \rangle\, w_a$로 보내는 함수이다.
:::

:::proof
**(1)** (i) $n = |X|$라 하고 $h : \{1, \dots, n\} \to X$를 나열이라 하자. $X \ne \emptyset$이므로 $n \ge 1$이다. $u \in \mathbb{C}^X$이면 $u \circ h \in \mathbb{C}^n$이고, 유한집합 위의 합의 정의에 의해
$$
\langle u, v \rangle = \sum_{k=1}^{n} u(h(k))\, \overline{v(h(k))}
$$
는 $u \circ h$와 $v \circ h$의 표준내적이다. 연산이 값마다 정해지므로 $(\alpha u + \beta v) \circ h = \alpha(u \circ h) + \beta(v \circ h)$이다. 표준내적은 ℂⁿ 의 표준내적의 (1)에 의해 복소 내적의 조건 (i)–(iv)를 만족하므로, $\langle \cdot, \cdot \rangle$도 (i)–(iii)을 만족한다. $\langle u, u \rangle = 0$이면 $u \circ h$가 영벡터이고, $h$가 전사이므로 $u$의 모든 값이 $0$이다. 곧 (iv)도 성립한다. 같은 항목의 (1)에 의해 $\langle u, u \rangle = \iota\bigl(\sum_{k=1}^{n} |u(h(k))|^2\bigr)$이고, 괄호 안은 [[sum-over-a-finite-set|유한집합 위의 합]]의 정의에 의해 $\sum_{x \in X} |u(x)|^2$이다. 복소 내적공간의 노름의 (2)에 의해 이것은 $\lVert u \rVert^2$이다. $X = \{1, \dots, n\}$이면 $h$를 항등함수로 잡는다. 이때 $\mathbb{C}^X$는 유한집합 위의 함수의 공간의 (5)에 의해 $\mathbb{C}^n$이다.

(ii) $\langle u, e_x \rangle = \sum_{x' \in X} u(x')\, \overline{e_x(x')}$에서 $x' \ne x$인 항은 모두 $0$이고 $x' = x$인 항은 $u(x)$이다. 아벨군 값의 유한집합 위의 합의 (4)의 (iv)에 의해 합은 $u(x)$이다. 켤레대칭에 의해 $\langle e_x, u \rangle = \overline{u(x)}$이다. $u = e_{x'}$으로 두면 $\langle e_{x'}, e_x \rangle = e_{x'}(x)$이므로 $(e_x)_{x \in X}$는 정규직교 족이다. 유한집합 위의 함수의 공간의 (3)에 의해 모든 $u$는 $\sum_{x \in X} u(x)\, e_x$이므로 이 족은 $\mathbb{C}^X$의 정규직교 기저 족이다. 같은 항목의 (4)에 의해 차원은 $|X|$이고, $X \ne \emptyset$이므로 $|X| \ge 1$이다. 법 $n$의 정수의 (1)에 의해 $|\mathbb{Z}_2| = 2$이고, [[number-of-functions|함수의 개수]]의 (3)에 의해 $|\mathbb{Z}_2^n| = 2^n$이다.

(iii) $h$가 전단사이므로 $i \ne j$인 것은 정확히 $h(i) \ne h(j)$일 때이다. 따라서 정규직교 열의 정의와 정규직교 족의 정의는 같은 조건이다. $c \in \mathbb{C}^A$이면 $\sum_{a \in A} c(a)\, b_a = \sum_{k=1}^{r} c(h(k))\, b_{h(k)}$이고, 길이 $r$인 스칼라의 열은 모두 $c \circ h$ 꼴이므로, 정의의 오른쪽 집합은 $\operatorname{span}_{\mathbb{C}}(b_{h(1)}, \dots, b_{h(r)})$이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]). 복소 내적공간의 정규직교 기저의 (5)에 의해 둘째 문장이 나오고, 기저의 길이가 [[dimension-over-a-field|차원]]이므로 $|A| = \dim_{\mathbb{C}} E$이다. 셋째 문장은 $\dim_{\mathbb{C}} \mathbb{C}^X = |X|$와 정규직교 기저의 (1)에서 나온다.

(iv) (iii)에 의해 나열한 열은 $\mathbb{C}^X$의 정규직교 기저이다. 정규직교 기저의 (2), (3)을 이 열에 쓰고, 합을 $A$ 위의 합으로 적으면 된다. (3)의 $\langle b_a, v \rangle$는 $\overline{\langle v, b_a \rangle}$이다.

**(2)** (i) (1)의 (ii)에 의해 $\langle Te_x, e_y \rangle = (Te_x)(y) = T(y, x)$이다. $u = \sum_{x \in X} u(x)\, e_x$에 유한집합 위의 함수의 공간의 (6)을 쓰면 $Tu = \sum_{x \in X} u(x)\, Te_x$이고, 그 (2)로 $y$에서의 값을 취하면 둘째 식이다.

(ii) 성분이 모두 같으면 모든 $x$에서 $Te_x = T'e_x$이므로 유한집합 위의 함수의 공간의 (6)에 의해 $T = T'$이다. $t$가 주어지면 $y$에서의 값이 $t(y, x)$인 $w(x) \in \mathbb{C}^Y$를 잡고([[recursion-theorem|재귀 정리]]의 (1)) 같은 (6)으로 모든 $x$에서 $Te_x = w(x)$인 선형사상 $T$를 얻는다.

(iii) $(T + T')e_x = Te_x + T'e_x$, $(\alpha T)e_x = \alpha\, Te_x$, $\mathsf{I}e_x = e_x$의 값을 보면 앞의 세 식이다. $(STe_x)(z)$는 (i)을 $S$와 $u = Te_x$에 쓴 것이므로 $\sum_{y \in Y} S(z, y)\, T(y, x)$이다.

(iv) (i)을 $T^*$에 쓰고 복소 내적공간 사이의 수반사상의 (2)를 쓰면
$$
\begin{aligned}
T^*(x, y) &= \langle T^*e_y, e_x \rangle \\
&= \langle e_y, Te_x \rangle = \overline{T(y, x)}
\end{aligned}
$$
이다.

(vi) (1)의 (iii)에 의해 두 열은 정규직교 기저이다. 복소 내적공간 사이의 수반사상의 (5)의 (i)에 의해 $(j, k)$ 성분은 $\langle Te_{h(k)}, e_{g(j)} \rangle = T(g(j), h(k))$이다.

(v) (vi)에서 $Y = X$, $g = h$로 두면 대각합의 정의에 의해 $\operatorname{tr} T = \sum_{k=1}^{|X|} T(h(k), h(k)) = \sum_{x \in X} T(x, x)$이다.

**(3)** (i) $h$를 $X$의 나열이라 하자. $e_{h(1)}, \dots, e_{h(|X|)}$은 $\mathbb{C}^X$의 정규직교 기저이므로, 유니터리 사상의 (3)에 의해 $T$가 유니터리 사상인 것은 정확히 $Te_{h(1)}, \dots, Te_{h(|X|)}$이 정규직교 열일 때이다. (1)의 (iii)에 의해 이것은 (나)와 같다. $\langle Te_{x'}, Te_x \rangle = \sum_{y \in Y} T(y, x')\, \overline{T(y, x)}$이므로 (나)와 (다)는 같은 조건이다.

(ii) 유니터리 사상의 (5)에 의해 $T^*T = \mathsf{I}_X$이고, (4)에 의해 $|X| \le |Y|$이다. $|X| = |Y|$이면 나머지는 유니터리 사상의 (6)이다.

(iii) $v \in \mathbb{C}^X$에서의 값이 $\sum_{a \in A} \langle v, b_a \rangle\, w_a$인 함수를 $T$라 하자. 내적이 첫째 자리에 대하여 선형이므로 $T$는 선형사상이고, 정규직교 족의 정의에 의해 $Tb_a = w_a$이다. $T'$도 그런 선형사상이면 (1)의 (iv)에 의해 $T'v = \sum_{a \in A} \langle v, b_a \rangle\, T'b_a = Tv$이다. $A$의 나열 $h$에 대하여 $b_{h(1)}, \dots, b_{h(|A|)}$은 $\mathbb{C}^X$의 정규직교 기저이므로, 유니터리 사상의 (3)에 의해 $T$가 유니터리 사상인 것은 정확히 $w_{h(1)}, \dots, w_{h(|A|)}$이 정규직교 열일 때이다.

(iv) $n = |X| = |Y|$, $r = |A|$라 하고 $h$를 $A$의 나열이라 하자. [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (7)에 의해 $r \le n$이고, $v_{h(1)}, \dots, v_{h(r)}$로 시작하는 $\mathbb{C}^X$의 정규직교 기저 $b_1, \dots, b_n$과 $w_{h(1)}, \dots, w_{h(r)}$로 시작하는 $\mathbb{C}^Y$의 정규직교 기저 $c_1, \dots, c_n$이 있다. 모든 $k$에서 $Ub_k = c_k$인 $U$는 (iii)에 의해 유니터리 사상이고, $k \le r$이면 $Uv_{h(k)} = w_{h(k)}$이다.

**(4)** 유한집합 위의 함수의 공간의 (6)에 의해 $U_\theta$가 정확히 하나 있다. $\theta$가 단사이므로 $(e_{\theta(x)})_{x \in X}$는 정규직교 족이고, (3)의 (i)에 의해 $U_\theta$는 유니터리 사상이다. $|X| = |Y|$이므로 (3)의 (ii)에 의해 동형사상이고 역은 $(U_\theta)^*$이다. $y \in Y$이면 $U_\theta u = \sum_{x \in X} u(x)\, e_{\theta(x)}$의 $y$에서의 값에서 $\theta(x) = y$, 곧 $x = \theta^{-1}(y)$인 항만 남으므로 $(U_\theta u)(y) = u(\theta^{-1}(y))$이다. $U_\eta U_\theta e_x = e_{\eta(\theta(x))}$이므로 (2)의 (ii)에 의해 $U_\eta U_\theta = U_{\eta \circ \theta}$이다. $\eta = \theta^{-1}$로 두면 $U_{\theta^{-1}} U_\theta$는 모든 $e_x$를 그대로 두므로 $\mathsf{I}_X$이고, 따라서 $U_{\theta^{-1}} = (U_\theta)^{-1}$이다.
:::

## 예시와 반례

:::example[큐비트에서의 성분]
$T \in L(\mathbb{C}^{\mathbb{Z}_2}, \mathbb{C}^{\mathbb{Z}_2})$가 $Te_0 = e_0 + ie_1$, $Te_1 = 2e_1$로 정해졌다고 합시다. 성분은 $T(0, 0) = 1$, $T(1, 0) = i$, $T(0, 1) = 0$, $T(1, 1) = 2$입니다. $0$, $1$의 순서로 늘어놓으면 행렬
$$
\begin{pmatrix} 1 & 0 \\ i & 2 \end{pmatrix}
$$
이 되고, $Te_0$이 첫째 열입니다. (2)의 (iv)에 의해 $T^*(0, 1) = \overline{T(1, 0)} = -i$이므로 $T^*e_1 = -ie_0 + 2e_1$입니다. 대각합은 $1 + 2 = 3$입니다. $\lVert Te_1 \rVert = 2$이므로 $T$는 유니터리 사상이 아닙니다.
:::

:::example[두 큐비트의 자리를 맞바꾸기]
$X = \mathbb{Z}_2^2 = \{00, 01, 10, 11\}$에서 $\theta(x_1x_2) = x_2x_1$은 전단사입니다. $U_\theta$는 $e_{01}$과 $e_{10}$을 맞바꾸고 $e_{00}$과 $e_{11}$을 그대로 둡니다. $\theta \circ \theta$가 항등함수이므로 (4)에 의해 $U_\theta U_\theta = \mathsf{I}$이고 $(U_\theta)^* = U_\theta$입니다. 대각합은 $\theta(x) = x$인 $x$의 개수인 $2$입니다.
:::

:::example[원소가 하나인 레지스터]
$X = \{a\}$이면 상태공간은 차원이 $1$이고 모든 벡터는 $u = u(a)\, e_a$입니다. 노름은 $|u(a)|$입니다. 작용소도 성분 $T(a, a)$ 하나로 정해지고, $T$가 유니터리 사상인 것은 정확히 $|T(a, a)| = 1$일 때입니다.
:::

:::counterexample[유니터리 사상이지만 TT* 가 항등사상이 아닌 경우]
$X = \{a\}$이고 $Y = \mathbb{Z}_2$이며 $Te_a = e_0$이라 합시다. $(Te_a)$는 정규직교 족이므로 $T$는 유니터리 사상이고 $T^*T = \mathsf{I}_X$입니다. 그러나 $TT^*e_1$을 계산하면 $T^*e_1 = \overline{T(1, a)}\, e_a = 0$이므로 $TT^*e_1 = 0$입니다. 따라서 $TT^* \ne \mathsf{I}_Y$입니다. (3)의 (ii)에서 $|X| = |Y|$라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$X = \mathbb{Z}_2$이고 $u = e_0 + ie_1$, $v = e_0 - ie_1$일 때 내적 $\langle u, v \rangle$는 얼마일까요?]
$u(0)\overline{v(0)} + u(1)\overline{v(1)} = 1 \cdot 1 + i \cdot \overline{(-i)} = 1 + i \cdot i = 0$입니다. 켤레를 빠뜨리면 $1 + i \cdot (-i) = 2$라는 틀린 값이 나옵니다.
:::

:::check[$S$, $T$가 상태공간 $\mathbb{C}^X$의 작용소일 때, 성분끼리 곱한 $S(y, x)T(y, x)$를 $ST$의 성분이라 해도 될까요?]
안 됩니다. (2)의 (iii)에 의해 $(ST)(y, x) = \sum_{x' \in X} S(y, x')\, T(x', x)$로, 가운데 자리 $x'$에 대하여 모두 더해야 합니다. 예컨대 $X = \mathbb{Z}_2$에서 $S = T$가 $e_0$과 $e_1$을 맞바꾸는 작용소이면 $ST = \mathsf{I}$여서 $(ST)(0, 0) = 1$이지만 $S(0, 0)T(0, 0) = 0$입니다.
:::
