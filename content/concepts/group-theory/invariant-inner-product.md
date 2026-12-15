---
title: 불변 내적
title_en: Invariant Inner Product
aliases: [G-불변 복소 내적, 평균한 내적, 유니터리 구조, 표현의 유니터리성, invariant inner product, G-invariant Hermitian form, unitary structure, unitary representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현 V 위의 아무 복소 내적을 군의 원소마다 옮겨 평균한 ⟨v, w⟩_ρ = (1/|G|) Σ ⟨ρ(g)v, ρ(g)w⟩ 는 다시 복소 내적이고, 모든 ρ(g) 가 이 내적에 관한 유니터리 사상이다. 그래서 모든 표현에는 G-불변 복소 내적이 있다. 그런 내적에서 ρ(g) 의 수반사상은 ρ(g⁻¹) 이고 정규직교 기저에 관한 ρ(g) 의 행렬은 유니터리 행렬이며, G-불변 부분공간의 직교 여공간은 다시 G-불변이라 공간을 둘로 나눈다. 이것이 마슈케 정리의 다른 증명이다.
requires: [group, complex-field, complex-conjugate, vector-space-over-a-field, modules-vector-spaces-and-abelian-groups, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrix-in-bases-over-a-field, internal-direct-sum-of-submodules, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, complex-inner-product-space, standard-complex-inner-product, complex-inner-product-examples, norm-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-gram-schmidt-process, complex-orthogonal-complement, complex-adjoint-map, unitary-map, conjugate-transpose, unitary-matrix, representation-of-a-group, representation-examples, subrepresentation, averaging-over-a-group]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "3장 Maschke's Theorem, Remark 3.8 (p.20), Exercise 3.15 (p.21)"
    checked: original
    note: "출처 Exercise 3.15(p.21)는 V = ℂⁿ 의 표준 내적 ⟨,⟩ 와 표현 ρ 에 대하여 H(z, w) = (1/|G|) Σ_{g∈G} ⟨ρ(g)z, ρ(g)w⟩ 가 inner product 이고 G-invariant, 곧 H(z, w) = H(ρ(x)z, ρ(x)w) 이며, G-불변 부분공간 W 에서 W^⊥ 도 G-불변이고 V = W ⊕ W^⊥ 임을 보이라고 하고, 이것이 마슈케 정리의 다른 증명이라고 쓴다. 증명은 출처에 없다. 이 항목의 ⟨,⟩_ρ 가 그 H 를 아무 복소 내적에서 만든 것이고, (2)와 (4)가 그 진술이다. Remark 3.8(p.20)은 마슈케 정리의 증명에서 대칭 쌍선형 형식을 평균하면 여공간이 직교 부분공간이 된다고 쓴다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.6절 Unitary representations. Another proof of Maschke's theorem for complex representations, Definition 3.10 (p.38), Theorem 3.11 (p.39), Theorem 3.12 (p.39); 3.7절 Orthogonality of matrix elements (p.39)"
    checked: original
    note: "출처 Definition 3.10(p.38)은 G-불변인 양의 정부호 에르미트 형식을 갖고 ρ_V(g) 가 유니터리 연산자인 유한차원 복소 표현을 unitary representation 이라 하고, 각주에서 에르미트 형식은 첫째 자리에 선형이라고 약속한다. 이 사이트의 복소 내적과 같은 약속이다. 이 항목은 그 형식을 'G-불변 복소 내적' 이라 부르고 unitary representation 이라는 이름을 두지 않는다. Theorem 3.11(p.39)은 유한군의 모든 유한차원 표현에 unitary structure 가 있고, 기약이면 그것이 양의 실수배를 빼고 하나뿐이라고 진술한다. 증명은 B̄(v, w) = Σ_{g∈G} B(ρ_V(g)v, ρ_V(g)w) 로 둔다. 1/|G| 이 없는 점만 (2)의 ⟨,⟩_ρ 와 다르다. 이 항목은 앞 부분만 진술하고, 기약일 때의 유일성은 싣지 않는다. Theorem 3.12(p.39)는 유니터리 표현이 완전가약이라는 진술이고, 그 증명은 W^⊥ 를 \"a subrepresentation of W\" 라고 쓴다. W^⊥ 는 V 의 부분공간이고, (4)는 그것을 V 의 G-불변 부분공간으로 진술한다. (4)가 그 증명의 진술이다. 출처는 이어서 Theorem 3.11 과 3.12 가 복소 표현에 대한 마슈케 정리를 준다고 쓴다. 3.7절(p.39)은 기약 표현 V 의 불변 에르미트 형식에 대한 정규직교 기저 v₁, …, v_n 을 잡아 행렬 성분을 (ρ_V(x)v_i, v_j) 로 쓴다. (3)의 (ii)의 정규직교 기저가 그것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$는 $G$의 [[representation-of-a-group|표현]]이다. 복소 내적과 그 조건 (i)–(iv), 읽는 약속은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이고, 유니터리 사상은 [[unitary-map|유니터리 사상]], 수반사상 $T^*$는 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 직교 여공간 $W^\perp$는 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]], 유니터리 행렬과 켤레전치 $Q^*$는 [[unitary-matrix|유니터리 행렬]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 이 항목에서 $V$ 위의 복소 내적을 하나 줄 때마다 $V$를 그 내적으로 복소 내적공간으로 보고, $T^*$, $W^\perp$, 정규직교 기저는 그 내적에 관한 것이다. $G$-불변 부분공간은 [[subrepresentation|부분표현]]의 것이고, $\frac{1}{|G|}$은 [[averaging-over-a-group|군에 대한 평균]]의 (1)의 복소수 $\iota(|G|)^{-1}$이다.

**불변 내적.** $V$ 위의 복소 내적 $\langle \cdot, \cdot \rangle$이 ($\rho$에 대하여) **$G$-불변**($G$-invariant)인 것은 정확히 모든 $g \in G$와 $v, w \in V$에서
$$
\langle \rho(g)v, \rho(g)w \rangle = \langle v, w \rangle
$$
일 때, 곧 모든 $g \in G$에서 $\rho(g)$가 복소 내적공간 $V$에서 $V$로의 유니터리 사상일 때이다.

**평균한 내적.** $\langle \cdot, \cdot \rangle$이 $V$ 위의 복소 내적이면, $v, w \in V$에 대하여
$$
\langle v, w \rangle_\rho = \frac{1}{|G|} \sum_{g \in G} \langle \rho(g)v, \rho(g)w \rangle
$$
로 쓴다. 합은 $g$에서의 값이 $\langle \rho(g)v, \rho(g)w \rangle$인 함수 $G \to \mathbb{C}$의 합([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]])이다. 아래첨자 $\rho$는 이 내적이 표현 $\rho$로 평균한 것임을 나타내며, 처음 내적 $\langle \cdot, \cdot \rangle$에 따라 달라진다.

다음이 성립한다.

1. (내적이 있다) $V$ 위에는 복소 내적이 있다.
2. (평균한 내적은 불변 내적) $\langle \cdot, \cdot \rangle$이 $V$ 위의 복소 내적이면, $(v, w)$에서의 값이 $\langle v, w \rangle_\rho$인 함수 $V \times V \to \mathbb{C}$는 $V$ 위의 복소 내적이고 $G$-불변이다. $\langle \cdot, \cdot \rangle$이 이미 $G$-불변이면 모든 $v, w$에서 $\langle v, w \rangle_\rho = \langle v, w \rangle$이다. 따라서 $V$ 위에는 $G$-불변 복소 내적이 있다.
3. (유니터리) $\langle \cdot, \cdot \rangle$이 $V$ 위의 $G$-불변 복소 내적이라 하자.
   - (i) 모든 $g \in G$에서 $\rho(g)^* = \rho(g)^{-1} = \rho(g^{-1})$이다.
   - (ii) $n = \dim_{\mathbb{C}} V \ge 1$이면 $V$에는 길이 $n$인 정규직교 기저가 있다. $\mathcal{B}$가 $V$의 정규직교 기저이면, 모든 $g \in G$에서 $[\rho(g)]_{\mathcal{B}}$는 유니터리 행렬이고 $[\rho(g^{-1})]_{\mathcal{B}} = \bigl([\rho(g)]_{\mathcal{B}}\bigr)^*$이다.
4. (직교 여공간) $\langle \cdot, \cdot \rangle$이 $V$ 위의 $G$-불변 복소 내적이고 $W$가 $V$의 $G$-불변 부분공간이면, $W^\perp$도 $G$-불변 부분공간이고 $V$는 $W$, $W^\perp$의 내부 직합이다. 여기서 내부 직합은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)로 $\mathbb{C}$-가군으로 본 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 것이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ be a representation of $G$. Complex inner products with their conditions (i)–(iv) and the reading convention are those of the entry on complex inner products; unitary maps, adjoints $T^*$, orthonormal bases, orthogonal complements $W^\perp$, unitary matrices with the conjugate transpose $Q^*$, and matrices $[T]_{\mathcal{B}}$ in a basis are those of the corresponding entries. Whenever a complex inner product on $V$ is given in this entry, $V$ is viewed as a complex inner product space with that inner product, and $T^*$, $W^\perp$ and orthonormal bases refer to it. $G$-invariant subspaces are those of the entry on subrepresentations, and $\frac{1}{|G|}$ is the complex number $\iota(|G|)^{-1}$ of (1) of the entry on averaging over a group.

**Invariant inner product.** A complex inner product $\langle \cdot, \cdot \rangle$ on $V$ is **$G$-invariant** (with respect to $\rho$) exactly when
$$
\langle \rho(g)v, \rho(g)w \rangle = \langle v, w \rangle
$$
for all $g \in G$ and $v, w \in V$; that is, when $\rho(g)$ is a unitary map from the complex inner product space $V$ to $V$ for every $g \in G$.

**Averaged inner product.** If $\langle \cdot, \cdot \rangle$ is a complex inner product on $V$, write, for $v, w \in V$,
$$
\langle v, w \rangle_\rho = \frac{1}{|G|} \sum_{g \in G} \langle \rho(g)v, \rho(g)w \rangle.
$$
The sum is that of the function $G \to \mathbb{C}$ whose value at $g$ is $\langle \rho(g)v, \rho(g)w \rangle$. The subscript $\rho$ indicates that this inner product is averaged by the representation $\rho$; it depends on the original inner product $\langle \cdot, \cdot \rangle$.

The following hold.

1. (An inner product exists) There is a complex inner product on $V$.
2. (The averaged inner product is invariant) If $\langle \cdot, \cdot \rangle$ is a complex inner product on $V$, then the function $V \times V \to \mathbb{C}$ whose value at $(v, w)$ is $\langle v, w \rangle_\rho$ is a complex inner product on $V$ and is $G$-invariant. If $\langle \cdot, \cdot \rangle$ is already $G$-invariant, then $\langle v, w \rangle_\rho = \langle v, w \rangle$ for all $v, w$. Hence there is a $G$-invariant complex inner product on $V$.
3. (Unitarity) Let $\langle \cdot, \cdot \rangle$ be a $G$-invariant complex inner product on $V$.
   - (i) $\rho(g)^* = \rho(g)^{-1} = \rho(g^{-1})$ for every $g \in G$.
   - (ii) If $n = \dim_{\mathbb{C}} V \ge 1$, then $V$ has an orthonormal basis of length $n$. If $\mathcal{B}$ is an orthonormal basis of $V$, then for every $g \in G$ the matrix $[\rho(g)]_{\mathcal{B}}$ is unitary and $[\rho(g^{-1})]_{\mathcal{B}} = \bigl([\rho(g)]_{\mathcal{B}}\bigr)^*$.
4. (Orthogonal complement) If $\langle \cdot, \cdot \rangle$ is a $G$-invariant complex inner product on $V$ and $W$ is a $G$-invariant subspace of $V$, then $W^\perp$ is also a $G$-invariant subspace and $V$ is the internal direct sum of $W$ and $W^\perp$. Here internal direct sums are those of the entry on internal direct sums of submodules, viewing vector spaces over $\mathbb{C}$ as $\mathbb{C}$-modules.
:::

## 직관

내적은 길이와 각도를 재는 자입니다. 군의 원소 $\rho(g)$가 이 자로 잰 길이를 바꾸지 않으면, 곧 유니터리이면, 군의 작용은 공간을 늘이거나 찌그러뜨리지 않고 길이와 각도를 지키며 움직입니다. 아무 자나 군의 작용과 맞는 것은 아니지만, 원소마다 옮겨 잰 값을 평균한 자는 어느 원소로 옮겨 재도 같은 값을 줍니다. 옮겨 재는 것은 평균에 들어가는 항의 순서를 바꾸는 것일 뿐이기 때문입니다((2)). 평균한 값이 양수로 남는 것은 $g = e$인 항이 처음 내적 그대로이고 나머지 항이 $0$ 이상이기 때문입니다.

자가 군의 작용과 맞으면, 군의 작용으로 닫힌 부분공간 $W$에 수직인 방향들도 군의 작용으로 닫힙니다. 길이와 각도를 지키는 사상은 수직을 수직으로 보내고, $W$를 $W$ 안으로 보내기 때문입니다((4)). 그래서 $W^\perp$가 마슈케 정리의 불변 여공간 하나가 됩니다. 이 길은 여공간을 사영의 평균으로 만드는 대신 내적의 평균으로 만듭니다.

자명군이면 평균한 내적은 처음 내적 그대로입니다. 영공간 위의 내적은 하나뿐이고 그것이 $G$-불변입니다.

## 증명

:::idea
평균한 내적의 켤레대칭과 첫째 자리 선형성은 항마다 성립하는 성질을 합과 상수배로 옮긴 것이고, 양수인 것은 $g = e$인 항이 처음 내적이고 다른 항이 $0$ 이상이기 때문입니다. 불변성은 군 위의 합에서 첨자를 오른쪽 곱으로 옮기는 것입니다. 직교 여공간이 불변인 것은 $\rho(g)$를 반대쪽 자리로 넘기면 $\rho(g^{-1})$이 되는 데서 나옵니다.
:::

:::hint
- 처음 내적은 기저로 $\mathbb{C}^n$의 표준내적을 옮겨 만듭니다([[complex-inner-product-examples|복소 내적의 예]]의 (2)).
- 실수인 복소수의 합은 실수의 합을 $\iota$로 옮긴 것입니다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)).
- 첨자를 옮기는 것은 [[sums-over-a-finite-group|유한군 위의 합]]의 (1)입니다.
- $\rho(g)$가 유니터리이면 $\langle \rho(g)x, w \rangle = \langle x, \rho(g^{-1})w \rangle$입니다.
:::

:::proof
**1의 증명.** $n = \dim_{\mathbb{C}} V$라 하자. $n = 0$이면 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $V = \{0_V\}$이고, [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (8)에 의해 복소 내적이 있다. $n \ge 1$이면 차원의 (4)에 의해 $V$의 기저 $b_1, \dots, b_n$이 있고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)에 의해 $x$를 $\sum_{k=1}^{n} x_k b_k$로 보내는 $C : \mathbb{C}^n \to V$는 동형사상이며, 그 (4)에 의해 $C^{-1} : V \to \mathbb{C}^n$은 선형인 동형사상이므로 단사이다. [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (1)에 의해 $\mathbb{C}^n$은 표준내적으로 복소 내적공간이고, [[complex-inner-product-examples|복소 내적의 예]]의 (2)에 의해 $(u, u')$에서의 값이 $\langle C^{-1}u, C^{-1}u' \rangle$인 함수는 $V$ 위의 복소 내적이다.

**2의 증명.** 각 항 $\langle \rho(g)v, \rho(g)w \rangle$을 $f_{v,w}(g)$로 쓰자.

(조건 (ii)) $x, y, z \in V$이고 $\alpha, \beta \in \mathbb{C}$이면, $\rho(g)$가 선형이므로 처음 내적의 조건 (ii)에 의해 $f_{\alpha x + \beta y, z}(g) = \alpha f_{x,z}(g) + \beta f_{y,z}(g)$이다. 합의 (4)의 (i)과 (6)의 (i)을 환 $\mathbb{C}$에 쓰면 $\sum_g f_{\alpha x + \beta y, z}(g) = \alpha \sum_g f_{x,z}(g) + \beta \sum_g f_{y,z}(g)$이고, $\iota(|G|)^{-1}$을 곱하면 $\langle \alpha x + \beta y, z \rangle_\rho = \alpha \langle x, z \rangle_\rho + \beta \langle y, z \rangle_\rho$이다.

(조건 (i)) [[complex-conjugate|켤레복소수]]의 (6)에 의해 켤레를 취하는 함수는 환 준동형이므로 덧셈군의 준동형이고, 합의 (5)의 (i)에 의해 합의 켤레는 켤레의 합이다. 처음 내적의 조건 (i)에 의해 $\overline{f_{w,v}(g)} = f_{v,w}(g)$이고, 켤레복소수의 (4)에 의해 $\overline{\iota(|G|)^{-1}} = \iota(|G|)^{-1}$이므로, 켤레복소수의 (2)에 의해 $\overline{\langle w, v \rangle_\rho} = \iota(|G|)^{-1} \sum_g f_{v,w}(g) = \langle v, w \rangle_\rho$이다.

(조건 (iii), (iv)) $v \in V$라 하고 $r(g) = \operatorname{Re} f_{v,v}(g)$로 두자. 복소 내적과 복소 내적공간의 (4)에 의해 모든 $g$에서 $f_{v,v}(g) = \iota(r(g))$이고 $0 \le r(g)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 덧셈군 $(\mathbb{R}, +)$에서 $(\mathbb{C}, +)$로의 준동형이므로 합의 (5)의 (i)과 (2)의 (ii)에 의해 $\sum_g f_{v,v}(g) = \iota(s)$이고, 여기서 $s = \sum_{g \in G} r(g)$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 실수의 합이다. 유한집합 위의 합의 (4)의 (ii)에 의해 $0 \le s$이다. 복소수체의 (2)의 (i)에 의해 $\langle v, v \rangle_\rho = \iota(1/|G|)\iota(s) = \iota(s/|G|)$이고 $0 \le s/|G|$이므로 조건 (iii)이 성립한다. $\langle v, v \rangle_\rho = 0$이면 $\iota$가 단사이므로 $s/|G| = 0$, 곧 $s = 0$이다. 유한집합 위의 합의 (5)의 (iii)을 $E = \{e\}$에 쓰고 (1)의 (iii)을 쓰면 $r(e) \le s = 0$이고 $0 \le r(e)$이므로 $r(e) = 0$이다. $\rho(e) = i_V$이므로 $\langle v, v \rangle = f_{v,v}(e) = \iota(0) = 0$이고, 처음 내적의 조건 (iv)에 의해 $v = 0_V$이다.

(불변성) $h \in G$이면 [[representation-of-a-group|군의 표현]]의 (1)에 의해 $f_{\rho(h)v, \rho(h)w}(g) = \langle \rho(gh)v, \rho(gh)w \rangle = f_{v,w}(gh)$이고, [[sums-over-a-finite-group|유한군 위의 합]]의 (1)에 의해 $\sum_g f_{v,w}(gh) = \sum_g f_{v,w}(g)$이다. 따라서 $\langle \rho(h)v, \rho(h)w \rangle_\rho = \langle v, w \rangle_\rho$이다.

처음 내적이 $G$-불변이면 모든 $g$에서 $f_{v,w}(g) = \langle v, w \rangle$이므로 [[averaging-over-a-group|군에 대한 평균]]의 (1)을 $U = \mathbb{C}$에 써서 $\langle v, w \rangle_\rho = \langle v, w \rangle$이다. 마지막 문장은 (1)과 앞의 것이다.

**3의 증명.** (i) $g \in G$이면 $\rho(g)$는 $V$에서 $V$로의 유니터리 사상이고 정의역과 공역의 차원이 같으므로, [[unitary-map|유니터리 사상]]의 (6)에 의해 $\rho(g)^{-1} = \rho(g)^*$이다. 군의 표현의 (1)에 의해 $\rho(g)^{-1} = \rho(g^{-1})$이다.

(ii) [[complex-gram-schmidt-process|복소 그람–슈미트 과정과 정규직교 기저의 존재]]의 (6)에 의해 길이 $n$인 정규직교 기저가 있다. $\mathcal{B}$가 정규직교 기저이면 그 길이는 차원의 (4)에 의해 $n$이다. [[unitary-matrix|유니터리 행렬]]의 (3)을 $W = V$, $\mathcal{C} = \mathcal{B}$, $T = \rho(g)$에 쓰면, $\rho(g)$가 유니터리 사상이므로 $M = [\rho(g)]_{\mathcal{B}}$는 $M^* M = I_n$을 만족하는 유니터리 행렬이다. (i)과 [[complex-adjoint-map|복소 내적공간 사이의 수반사상]]의 (5)의 (ii)에 의해 $[\rho(g^{-1})]_{\mathcal{B}} = [\rho(g)^*]_{\mathcal{B}} = \bigl([\rho(g)]_{\mathcal{B}}\bigr)^*$이다.

**4의 증명.** [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 (1)에 의해 $W^\perp$는 부분공간이다. $x \in W^\perp$, $g \in G$, $w \in W$라 하자. 군의 표현의 (1)에 의해 $w = \rho(g)(\rho(g^{-1})w)$이고, $\rho(g)$가 유니터리이므로
$$
\begin{aligned}
&\langle \rho(g)x, w \rangle \\
&\quad = \bigl\langle \rho(g)x, \rho(g)(\rho(g^{-1})w) \bigr\rangle \\
&\quad = \langle x, \rho(g^{-1})w \rangle
\end{aligned}
$$
이다. $W$가 $G$-불변이므로 $\rho(g^{-1})w \in W$이고, 오른쪽은 $0$이다. 따라서 $\rho(g)x \in W^\perp$이고 $W^\perp$는 $G$-불변이다. $V$가 유한차원이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $W$는 유한차원이고, 직교 여공간의 (3)에 의해 $W + W^\perp = V$, (2)에 의해 $W \cap W^\perp = \{0_V\}$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $V$는 $W$, $W^\perp$의 내부 직합이다. $\blacksquare$
:::

## 예시와 반례

:::example[표준내적이 불변이 아닌 ℤ₂의 표현]
$A = \begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}$이라 하면 $A^2 = I_2$이므로 $[0]$을 $I_2$로, $[1]$을 $A$로 보내는 함수 $\mathbb{Z}_2 \to GL_2(\mathbb{C})$는 준동형이고, [[representation-of-a-group|군의 표현]]의 (4)에 의해 $\rho([1]) = T_A$인 표현 $(\mathbb{C}^2, \rho)$가 있습니다. $\langle \cdot, \cdot \rangle$을 표준내적이라 합시다.

- 표준내적은 $G$-불변이 아닙니다. $Ae_2 = (1, -1)$이므로 $\langle Ae_2, Ae_2 \rangle = 2$인데 $\langle e_2, e_2 \rangle = 1$입니다.
- $A\,v = (v_1 + v_2, -v_2)$이므로 평균한 내적은
  $$
  \begin{aligned}
  &\langle v, w \rangle_\rho \\
  &\quad = \frac{1}{2}\bigl(\langle v, w \rangle + \langle A\,v, A\,w \rangle\bigr) \\
  &\quad = \frac{1}{2}\bigl(2v_1\overline{w_1} + v_1\overline{w_2} \\
  &\qquad\quad + v_2\overline{w_1} + 3v_2\overline{w_2}\bigr)
  \end{aligned}
  $$
  입니다.
- $Ae_1 = e_1$이므로 $W = \operatorname{span}_{\mathbb{C}}(e_1)$은 $G$-불변입니다. $\langle x, e_1 \rangle_\rho = \frac{1}{2}(2x_1 + x_2)$이므로 이 내적에 관한 $W^\perp$는 $x_2 = -2x_1$인 $x$ 전체, 곧 $\operatorname{span}_{\mathbb{C}}((1, -2))$입니다. $A(1, -2) = (-1, 2) = -(1, -2)$이므로 $W^\perp$는 $G$-불변입니다.
- $\langle e_1, e_1 \rangle_\rho = 1$이고 $\langle (1, -2), (1, -2) \rangle_\rho = 5$이므로 $e_1$과 $\frac{1}{\sqrt{5}}(1, -2)$는 평균한 내적의 정규직교 기저이고, 이 기저에 관한 $\rho([1])$의 행렬은 대각성분이 $1$, $-1$인 대각행렬로 유니터리 행렬입니다.
:::

:::counterexample[불변이 아닌 내적의 직교 여공간]
앞 예시의 표현에서 표준내적에 관한 $W = \operatorname{span}_{\mathbb{C}}(e_1)$의 직교 여공간은 $\operatorname{span}_{\mathbb{C}}(e_2)$입니다. $Ae_2 = (1, -1)$은 $e_2$의 배수가 아니므로 이 직교 여공간은 $G$-불변이 아닙니다. (4)에서 내적이 $G$-불변이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$1$차원 표현에서 (3)은 무엇을 말하는가?]
$1$차원 표현에서는 [[representation-examples|표현의 예]]의 (2)의 (ii)에 의해 $\rho(g) = \lambda(g)\,i_V$입니다. $G$-불변 복소 내적에서 이것이 유니터리 사상이고 $V \ne \{0_V\}$이므로 [[unitary-map|유니터리 사상]]의 (9)에 의해 $|\lambda(g)| = 1$입니다. (3)의 (i)은 $\overline{\lambda(g)}\,i_V = \lambda(g)^{-1} i_V$, 곧 $\overline{\lambda(g)} = \lambda(g^{-1})$를 말합니다.
:::

:::check[$G$가 자명군이면 평균한 내적은 무엇인가?]
합의 항이 $g = e$ 하나뿐이고 $\rho(e) = i_V$이므로 $\langle v, w \rangle_\rho = \langle v, w \rangle$입니다. 자명군에서는 모든 복소 내적이 $G$-불변입니다.
:::

:::check[(2)에서 $\frac{1}{|G|}$을 빼고 합만 쓰면 무엇이 달라지는가?]
합 $\sum_{g \in G} \langle \rho(g)v, \rho(g)w \rangle$도 복소 내적이고 $G$-불변입니다. 양의 실수 $|G|$를 곱한 것일 뿐이기 때문입니다. 다만 처음 내적이 이미 $G$-불변일 때 그 합은 처음 내적의 $|G|$배이고, 처음 내적과 같아지는 것은 $\frac{1}{|G|}$을 곱했을 때입니다.
:::
