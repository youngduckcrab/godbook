---
title: 아벨군의 기약 표현
title_en: Irreducible Representations of Abelian Groups
aliases: [아벨군의 기약 표현은 1차원, 동시 대각화, 표현의 동시 대각화, 한 원소의 대각 기저, irreducible representations of abelian groups, simultaneous diagonalization]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한 아벨군 G 의 표현에서 모든 ρ(g) 는 얽힘 사상이고, 따라서 슈어 보조정리에 의해 기약 표현은 정확히 1차원 표현이다. 아벨군의 표현에는 모든 ρ(g) 를 함께 대각행렬로 만드는 기저가 있다. 아무 유한군에서도 원소 g 하나에 대해서는 ρ(g) 를 대각행렬로 만드는 기저가 있고, 대각성분은 1 의 ord g 제곱근이며 ρ(g⁻¹) 의 대각성분은 그 켤레이다.
requires: [group, subgroup, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, complex-field, complex-conjugate, unit-circle-parametrization, roots-of-unity, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, permutation-representation, permutation-representation-splits, maschke-theorem, complete-reducibility, schur-lemma]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "5장 Representation Theory of Finite Abelian Groups over C, Proposition 5.1 과 Exercise 5.2 (p.25), Proposition 5.3 과 그 증명 (p.25), Corollary 5.4 와 그 증명 (p.25–26), Remark 5.5 (p.26), Theorem 5.10 (p.27), Exercise 5.6 (p.26); 9장, Proposition 9.6 의 증명 (p.44); 7장, Theorem 7.15 의 증명 (p.37); 11장, Exercise 11.25 의 힌트 (p.53); 15장, Lemma 15.6 의 증명 (p.71); 2장, Example 2.16 (p.14); 12.2절, Example 12.10 (p.59)"
    checked: original
    note: "출처 Proposition 5.1(p.25)은 \"Let k = C and G be a finite Abelian group. Let (ρ, V) be an irreducible representation of G. Then, dim(V) = 1\" 이라 진술하고, 증명은 Exercise 5.2 의 네 단계(ρ(g) 가 G-map 이다, ρ(g) = λ.Id, 모든 원소가 스칼라 사상이다, 1차원 부분공간 아무것이나 G-불변이므로 dim V = 1)로 남긴다. 이 항목의 (1)이 첫 단계이고 (2)의 ⇒ 방향이 나머지이며, 마지막 단계는 공통 고유벡터를 가진 2차원 이상의 표현이 기약이 아니라는 것으로 쓴다. Proposition 5.3(p.25)은 아벨군의 표현에서 \"we can choose a basis of V such that ρ(G) is contained in diagonal matrices\" 이고, 증명은 마슈케 정리로 V = W₁ ⊕ … ⊕ W_r 로 쓰고 슈어 보조정리로 dim W_i = 1 이라 하여 W_i 마다 벡터를 하나씩 고른다. 이 항목의 (3)은 같은 내용을 기약 부분표현 하나와 그 불변 여공간으로 나누는 차원에 대한 귀납법으로 보이며, 가정을 '기약인 G-불변 부분공간은 모두 1차원' 으로 넓혀 (i)에 둔다. Corollary 5.4(p.25)는 \"Let G be a finite group (possibly non-commutative)\" 에서 g ∈ G 마다 ρ(g) 의 행렬이 대각행렬이 되는 기저가 있다고 진술하고, 증명(p.26)은 H = ⟨g⟩ 로 제한해 Proposition 5.3 을 쓴다. (4)의 첫 문장과 증명의 길이 이것이다. Remark 5.5(p.26)는 선형대수의 동시 대각화 정리와 이 명제를 견준다. Theorem 5.10(p.27)은 Proposition 5.1 의 역까지 합쳐 \"Every irreducible representation of G over C is 1 dimensional if and only if G is an Abelian group\" 이라 진술하고 역 방향을 정칙 표현으로 증명한다. 이 항목은 아벨군 쪽 방향만 진술한다. 대각성분이 1 의 ord g 제곱근이고 ρ(g⁻¹) 에서 켤레가 된다는 (4)의 나머지는 Proposition 9.6 (2)의 증명(p.44)이 Corollary 5.4 로 ρ(t) 를 diag{ω₁, …, ω_n} 으로 놓고 ω_j^d = 1, ω_j⁻¹ = ω̄_j 를 써서 χ(t⁻¹) = χ̄(t) 를 얻는 단계와 같다. 같은 방식이 7장 Theorem 7.15 의 증명(p.37, 최소다항식이 X^d − 1 을 나누므로 대각화 가능), 11장 Exercise 11.25 의 힌트(p.53), 15장 Lemma 15.6 의 증명(p.71)에도 나온다. Exercise 5.6(p.26)은 준동형 χ : G → C* 의 값이 절댓값 1 이고 1 의 거듭제곱근임을 보이게 한다. (4)의 대각성분이 1 의 거듭제곱근이라는 것을 1차원 표현에서 말한 것이다. 예시 'S₃의 3-순환치환 하나를 대각화하는 기저' 와 반례 'S₃의 2차원 기약 표현에는 모든 ρ(g)를 함께 대각화하는 기저가 없다' 의 V 는 Example 2.16(p.14)이 기약이라고 쓰는 n = 3 의 좌표의 합이 0 인 부분공간이고, 반례의 기저 e₁ − e₂, e₂ − e₃ 은 Example 12.10(p.59)이 S₄ 에서 쓰는 기저와 같은 꼴이다. 예시 'ℤ₂의 정칙 표현을 대각화하는 기저' 의 b₁ = (1, 1), b₂ = (1, −1) 은 Example 2.16 에서 n = 2 로 둔 두 불변 부분공간을 생성한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Corollary 1.18 과 그 뒤의 Remark, 증명 (p.9); 3.3절 Examples, 1번과 2번 (p.35); 3.4절 Duals and tensor products of representations (p.36)"
    checked: original
    note: "출처 Corollary 1.18(p.9)은 가환 대수 A 의 유한차원 기약 표현이 모두 1차원이라 진술하고, 바로 뒤의 Remark 는 \"a 1-dimensional representation of any algebra is automatically irreducible\" 이라 적는다. 증명은 ρ(a)ρ(b)v = ρ(ab)v = ρ(ba)v = ρ(b)ρ(a)v 로 ρ(a) 가 얽힘 사상이고 슈어 보조정리에 의해 스칼라 사상이므로 모든 부분공간이 부분표현이라는 것이다. 이 항목의 (1)과 (2)가 이 따름정리와 Remark 를 유한 아벨군의 표현에 대해 진술한 것이다. 3.3절 Examples 의 1번(p.35)은 유한 아벨군의 복소 기약 표현이 1차원이라는 것을 다시 적고 ℤ_n 의 기약 표현을 ρ(m) = e^{2πim/n} 의 거듭제곱으로 나열한다. 3.4절(p.36)은 χ_V(g) 가 g 의 고윳값 λ_i 의 합이고 ρ(g)^{|G|} = Id 이므로 λ_i 가 1 의 거듭제곱근이며 χ_V(g⁻¹) = Σλ_i⁻¹ = Σλ̄_i 라 적는다. (4)는 고윳값을 ord g 제곱근으로 잡고 대각 기저와 함께 진술한다. 3.3절 Examples 의 2번(p.35)은 S₃ 의 2차원 표현이 기약임을 ρ((12)) 와 ρ((123)) 의 고유벡터가 서로 다르다는 것으로 보인다. 반례 'S₃의 2차원 기약 표현에는 모든 ρ(g)를 함께 대각화하는 기저가 없다' 가 ρ((1 2)) 와 ρ((2 3)) 의 고유벡터를 비교하는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$는 $G$의 [[representation-of-a-group|표현]]이고 $n = \dim_{\mathbb{C}} V$이다. 아벨군과 군의 거듭제곱은 [[group|군]], 부분군은 [[subgroup|부분군]], 순환 부분군 $\langle g \rangle$는 [[cyclic-subgroup|순환 부분군]], 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 얽힘 사상은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현과 "기약인 $G$-불변 부분공간"은 [[irreducible-representation|기약 표현]]의 것이다. 생성 $\operatorname{span}_{\mathbb{C}}$, 기저, 고유벡터, 기저 $\mathcal{B}$에 관한 행렬 $[T]_{\mathcal{B}}$, 대각행렬 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$, 대각합 $\operatorname{tr}$, 항등함수 $i_V$는 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], [[dimension-over-a-field|체 위의 차원]], [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다(모두 $F = \mathbb{C}$로 둔 것). 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다.

다음이 성립한다.

1. (얽힘 사상) $G$가 아벨군이면, 모든 $g \in G$에서 $\rho(g)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다.
2. (아벨군의 기약 표현은 $1$차원) $G$가 아벨군이면, $(V, \rho)$가 기약 표현인 것은 정확히 $n = 1$일 때이다.
3. (함께 대각화하는 기저) $n \ge 1$이라 하자.
   - (i) $V$의 기약인 $G$-불변 부분공간이 모두 $1$차원이면, $V$의 기저 $\mathcal{B} = b_1, \dots, b_n$으로서 모든 $g \in G$와 모든 $k \in \{1, \dots, n\}$에서 $\rho(g)b_k \in \operatorname{span}_{\mathbb{C}}(b_k)$인 것이 있다. 곧 모든 $b_k$가 모든 $\rho(g)$의 고유벡터이고, 모든 $g \in G$에서 $[\rho(g)]_{\mathcal{B}}$는 대각행렬이다.
   - (ii) 특히 $G$가 아벨군이면 그런 기저 $\mathcal{B}$가 있다.
4. (원소 하나의 대각 기저) $G$는 아무 유한군이고 $n \ge 1$이며, $g \in G$이고 $m = \operatorname{ord}(g)$라 하자. 그러면 $V$의 기저 $\mathcal{B} = b_1, \dots, b_n$과 $\mu_m$의 원소 $\lambda_1, \dots, \lambda_n$(같은 것이 거듭 나와도 된다)으로서, 모든 $k$에서 $\rho(g)b_k = \lambda_k b_k$이고 $\rho(g^{-1})b_k = \overline{\lambda_k}\, b_k$인 것이 있다. 따라서
   $$
   \begin{aligned}
   [\rho(g)]_{\mathcal{B}} &= \operatorname{diag}(\lambda_1, \dots, \lambda_n), \\
   [\rho(g^{-1})]_{\mathcal{B}} &= \operatorname{diag}(\overline{\lambda_1}, \dots, \overline{\lambda_n})
   \end{aligned}
   $$
   이고 $\operatorname{tr} \rho(g) = \sum_{k=1}^{n} \lambda_k$, 곧 $\operatorname{tr} \rho(g)$는 $\mu_m$의 원소 $n$개(같은 것이 거듭 나와도 된다)의 합이다.
:::

:::english
Let $G$ be a finite group with identity $e$, let $(V, \rho)$ be a representation of $G$, and let $n = \dim_{\mathbb{C}} V$. Abelian groups and powers, subgroups, the cyclic subgroup $\langle g \rangle$, and the order $\operatorname{ord}$ are those of the corresponding entries. Representations and their dimensions, $G$-invariant subspaces and subrepresentations $(W, \rho_W)$, intertwining maps, irreducible representations and "irreducible $G$-invariant subspaces" are those of the corresponding entries. Spans $\operatorname{span}_{\mathbb{C}}$, bases, eigenvectors, the matrix $[T]_{\mathcal{B}}$ with respect to a basis $\mathcal{B}$, diagonal matrices $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$, the trace $\operatorname{tr}$ and the identity $i_V$ are those of the corresponding entries with $F = \mathbb{C}$. The complex conjugate $\overline{z}$ and $\mu_m$ are those of the entries on complex conjugates and on roots of unity.

The following hold.

1. (Intertwining maps) If $G$ is abelian, then $\rho(g)$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$ for every $g \in G$.
2. (Irreducible representations of abelian groups are $1$-dimensional) If $G$ is abelian, then $(V, \rho)$ is irreducible if and only if $n = 1$.
3. (A basis diagonalizing all at once) Let $n \ge 1$.
   - (i) If every irreducible $G$-invariant subspace of $V$ is $1$-dimensional, then there is a basis $\mathcal{B} = b_1, \dots, b_n$ of $V$ with $\rho(g)b_k \in \operatorname{span}_{\mathbb{C}}(b_k)$ for all $g \in G$ and all $k \in \{1, \dots, n\}$. That is, every $b_k$ is an eigenvector of every $\rho(g)$, and $[\rho(g)]_{\mathcal{B}}$ is diagonal for every $g \in G$.
   - (ii) In particular, such a basis $\mathcal{B}$ exists if $G$ is abelian.
4. (A diagonal basis for one element) Let $G$ be any finite group, $n \ge 1$, $g \in G$ and $m = \operatorname{ord}(g)$. Then there are a basis $\mathcal{B} = b_1, \dots, b_n$ of $V$ and elements $\lambda_1, \dots, \lambda_n$ of $\mu_m$ (repetitions allowed) with $\rho(g)b_k = \lambda_k b_k$ and $\rho(g^{-1})b_k = \overline{\lambda_k}\, b_k$ for every $k$. Hence
   $$
   \begin{aligned}
   [\rho(g)]_{\mathcal{B}} &= \operatorname{diag}(\lambda_1, \dots, \lambda_n), \\
   [\rho(g^{-1})]_{\mathcal{B}} &= \operatorname{diag}(\overline{\lambda_1}, \dots, \overline{\lambda_n}),
   \end{aligned}
   $$
   and $\operatorname{tr} \rho(g) = \sum_{k=1}^{n} \lambda_k$; that is, $\operatorname{tr} \rho(g)$ is a sum of $n$ elements of $\mu_m$ (repetitions allowed).
:::

## 직관

아벨군에서는 $\rho(g)$와 $\rho(h)$의 순서를 바꿔도 되므로, 각 $\rho(g)$가 그 표현에서 자신으로 가는 얽힘 사상입니다. 기약 표현이면 [[schur-lemma|슈어 보조정리]]에 의해 이런 사상은 스칼라배뿐이므로, 모든 $\rho(g)$가 스칼라배가 되고 $V$의 모든 부분공간이 $G$-불변입니다. $V$가 $2$차원 이상이면 영도 전체도 아닌 부분공간이 있으니 기약일 수 없고, 남는 것은 $1$차원뿐입니다((2)).

기약이 아닌 표현은 [[maschke-theorem|마슈케 정리]]로 기약 조각과 그 나머지로 나눌 수 있습니다. 아벨군이면 기약 조각은 $1$차원이니, 조각마다 벡터를 하나씩 모으면 모든 $\rho(g)$가 함께 대각행렬이 되는 기저가 됩니다((3)).

아벨군이 아니어도 원소 하나 $g$만 보면 $\langle g \rangle$가 아벨군이므로 같은 논법이 통합니다. 이렇게 얻은 대각성분 $\lambda$는 $\rho(g)^m = i_V$에서 $\lambda^m = 1$을 만족하므로 $1$ 의 $m$제곱근이고, 절댓값이 $1$이라 역수가 켤레입니다((4)).

## 증명

:::idea
(1)은 교환법칙을 그대로 쓰고, (2)는 (1)과 슈어 보조정리를 합칩니다. (3)은 차원에 대한 귀납법으로, 기약인 $G$-불변 부분공간 하나와 그 불변 여공간으로 나눕니다. (4)는 $\langle g \rangle$로 제한해 (3)을 쓰고, 대각성분은 $\rho(g)^m = i_V$로 정합니다.
:::

:::hint
- 기약 표현에서 자신으로 가는 얽힘 사상은 스칼라배라는 것은 [[schur-lemma|슈어 보조정리]]의 (3)입니다.
- 공통 고유벡터가 있으면 $2$차원 이상의 표현은 기약이 아니라는 것은 [[irreducible-representation|기약 표현]]의 (6)입니다.
- 기약인 $G$-불변 부분공간이 있다는 것은 [[complete-reducibility|기약 표현으로의 분해]]의 (1), 불변 여공간은 [[maschke-theorem|마슈케 정리]]의 (1), 두 기저를 이어 붙이는 것은 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (ii)입니다.
- 부분군으로의 제한은 [[representation-examples|표현의 예]]의 (5)의 (i)입니다.
:::

:::proof
**1의 증명.** $g, h \in G$이면 $G$가 아벨군이므로 $gh = hg$이고, [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(g) \circ \rho(h) = \rho(gh) = \rho(hg) = \rho(h) \circ \rho(g)$이다. $h$는 아무것이었으므로 $\rho(g)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다.

**2의 증명.** $n = 1$이면 [[irreducible-representation|기약 표현]]의 (1)에 의해 $(V, \rho)$는 기약 표현이다. 거꾸로 $(V, \rho)$가 기약 표현이라 하자. 기약 표현의 정의에 의해 $V \ne \{0_V\}$이므로 체 위의 차원의 (6)에 의해 $n \ge 1$이고, $v \ne 0_V$인 $v \in V$가 있다. 각 $g \in G$에서 (1)에 의해 $\rho(g)$는 얽힘 사상이므로, [[schur-lemma|슈어 보조정리]]의 (3)에 의해 $\rho(g) = \lambda_g\,i_V$인 $\lambda_g \in \mathbb{C}$가 있고 $\rho(g)v = \lambda_g v$이다. 곧 $v$는 모든 $g \in G$에서 $\rho(g)$의 고유벡터이다. $n \ge 2$라면 기약 표현의 (6)에 의해 $(V, \rho)$는 기약 표현이 아니어서 가정과 어긋난다. 따라서 $n = 1$이다.

**3의 증명.** (i) 다음 명제를 자연수 $d$에 대한 귀납법으로 보인다: "$(W, \sigma)$가 $G$의 표현이고 $\dim_{\mathbb{C}} W = d$이며 $W$의 기약인 $G$-불변 부분공간이 모두 $1$차원이면, $W$의 기저 $w_1, \dots, w_d$로서 모든 $g \in G$와 모든 $k$에서 $\sigma(g)w_k \in \operatorname{span}_{\mathbb{C}}(w_k)$인 것이 있다."

$d = 1$이면 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $W \ne \{0_W\}$이므로 $w_1 \ne 0_W$인 $w_1 \in W$가 있고, 이것은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 일차독립이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 $W$의 기저이므로 $\operatorname{span}_{\mathbb{C}}(w_1) = W$이다. 따라서 모든 $g$에서 $\sigma(g)w_1 \in \operatorname{span}_{\mathbb{C}}(w_1)$이다.

$d \ge 2$이고 $d - 1$에서 명제가 성립한다고 하자. [[complete-reducibility|기약 표현으로의 분해]]의 (1)에 의해 $W$의 기약인 $G$-불변 부분공간 $U$가 있고, 가정에 의해 $\dim_{\mathbb{C}} U = 1$이다. 위와 같이 $u \ne 0_W$인 $u \in U$를 잡으면 $u$는 $U$의 기저이고 $\operatorname{span}_{\mathbb{C}}(u) = U$이다. $U$는 $G$-불변이므로 모든 $g$에서 $\sigma(g)u \in U = \operatorname{span}_{\mathbb{C}}(u)$이다. [[maschke-theorem|마슈케 정리]]의 (1)에 의해 $W$가 $U$, $U'$의 내부 직합인 $G$-불변 부분공간 $U'$이 있고 $\dim_{\mathbb{C}} U' = d - 1$이다. [[subrepresentation|부분표현]]의 (1)에 의해 $(U', \sigma_{U'})$은 $G$의 표현이다. $Y$가 $(U', \sigma_{U'})$의 기약인 $G$-불변 부분공간이면, 부분표현의 (6)에 의해 $Y$는 $(W, \sigma)$의 $G$-불변 부분공간이고 $(\sigma_{U'})_Y = \sigma_Y$이므로 $(W, \sigma)$의 기약인 $G$-불변 부분공간이며, 가정에 의해 $1$차원이다. 따라서 귀납 가정에 의해 $U'$의 기저 $w_1, \dots, w_{d-1}$로서 모든 $g$와 $k$에서 $\sigma(g)w_k = \sigma_{U'}(g)w_k \in \operatorname{span}_{\mathbb{C}}(w_k)$인 것이 있다. $U \cap U' = \{0_W\}$이고 $U + U' = W$이므로, [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (ii)에 의해 이어 붙인 열 $u, w_1, \dots, w_{d-1}$은 $W$의 기저이고, 그 모든 항이 원하는 성질을 갖는다.

$(V, \rho)$에 이 명제를 $d = n$으로 쓰면 기저 $\mathcal{B}$를 얻는다. 기저의 항은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 $0_V$가 아니므로, $\rho(g)b_k = \lambda_k b_k$인 $\lambda_k \in \mathbb{C}$가 있다는 것은 $b_k$가 $\rho(g)$의 고유벡터라는 것이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (4)에 의해 $[\rho(g)]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이다.

(ii) $G$가 아벨군이고 $U$가 $V$의 기약인 $G$-불변 부분공간이면, $(U, \rho_U)$는 아벨군 $G$의 기약 표현이므로 (2)에 의해 $1$차원이다. 따라서 (i)의 가정이 성립한다.

**4의 증명.** $H = \langle g \rangle$라 하자. [[cyclic-subgroup|순환 부분군]]의 (1), (3)에 의해 $H$는 $g$를 원소로 갖는 $G$의 부분군이고 아벨군이며, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4), (3)에 의해 $m$은 유한하고 $H$는 유한군이다. [[representation-examples|표현의 예]]의 (5)의 (i)에 의해 $(V, \rho|_H)$는 $H$의 표현이다. 이것에 (3)의 (ii)를 쓰면($G$ 자리에 $H$), $V$의 기저 $\mathcal{B} = b_1, \dots, b_n$으로서 모든 $k$에서 $\rho(g)b_k = \lambda_k b_k$인 $\lambda_k \in \mathbb{C}$가 있는 것을 얻는다.

$j$에 대한 귀납법으로 모든 자연수 $j$에서 $\rho(g)^j b_k = \lambda_k^j b_k$이다($j = 1$이면 그대로이고, $\rho(g)^{j+1}b_k = \rho(g)(\lambda_k^j b_k) = \lambda_k^j \lambda_k b_k$). 군의 표현의 (1)에 의해 $\rho(g)^m = i_V$이므로 $b_k = \lambda_k^m b_k$, 곧 $(\lambda_k^m - 1)b_k = 0_V$이다. $b_k \ne 0_V$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii), (iv)에 의해 $\lambda_k^m = 1$, 곧 $\lambda_k \in \mu_m$이다. 특히 $\lambda_k \ne 0$이다.

군의 표현의 (1)에 의해 $\rho(g^{-1}) = \rho(g)^{-1}$이다. $\rho(g)(\lambda_k^{-1} b_k) = \lambda_k^{-1}\lambda_k b_k = b_k$이므로 양쪽에 $\rho(g)^{-1}$을 합성하면 $\rho(g^{-1})b_k = \lambda_k^{-1} b_k$이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\lambda_k \in \mu_m \subseteq \mathbb{T}$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\lambda_k^{-1} = \overline{\lambda_k}$이다.

[[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (4)에 의해 두 행렬은 적힌 대각행렬이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 정의에 의해 $\operatorname{tr} \rho(g) = \operatorname{tr} [\rho(g)]_{\mathcal{B}}$이고, [[trace-over-a-field|체 위의 대각합]]의 (2)에 의해 이것은 $\sum_{k=1}^{n} \lambda_k$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₂의 정칙 표현을 대각화하는 기저]
$\mathbb{Z}_2$의 정칙 표현([[permutation-representation|순열 표현과 정칙 표현]])에서 $\mathbb{C}^{\mathbb{Z}_2}$의 원소를 $(a, b)$로 적으면 $\rho([1])$은 $(a, b)$를 $(b, a)$로 보내고 $\rho([0]) = i_V$입니다. $b_1 = (1, 1)$, $b_2 = (1, -1)$이라 하면 $\rho([1])b_1 = b_1$, $\rho([1])b_2 = -b_2$입니다. $(a, b) = \frac{a + b}{2} b_1 + \frac{a - b}{2} b_2$이므로 둘은 $\mathbb{C}^{\mathbb{Z}_2}$를 생성하고, $\alpha b_1 + \beta b_2 = 0$이면 $\alpha + \beta = 0$, $\alpha - \beta = 0$에서 $\alpha = \beta = 0$이므로 일차독립입니다. 그래서 $\mathcal{B} = b_1, b_2$는 기저이고
$$
[\rho([1])]_{\mathcal{B}} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$
입니다. 대각성분 $1$, $-1$은 $\mu_2 = \{1, -1\}$의 원소이고([[roots-of-unity|1 의 거듭제곱근]]의 (5)), $[1]^{-1} = [1]$이며 두 성분이 실수라 켤레가 자신이므로 (4)의 둘째 행렬도 같습니다. $\operatorname{tr} \rho([1]) = 1 + (-1) = 0$입니다.
:::

:::example[S₃의 3-순환치환 하나를 대각화하는 기저]
$G = S_3$이 $\{1, 2, 3\}$ 위의 순열 표현 $\rho_X(\sigma)e_k = e_{\sigma(k)}$로 $\mathbb{C}^3$에 작용하고, $V = \{(a, b, c) \in \mathbb{C}^3 : a + b + c = 0\}$, $\rho = (\rho_X)_V$라 합시다([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (2), (3)에 의해 $V$는 $2$차원 $G$-불변 부분공간입니다). $g = (1\ 2\ 3)$이면 $\rho(g)(a, b, c) = (c, a, b)$이고 $m = \operatorname{ord}(g) = 3$입니다. $\omega = \omega_3$이라 하면
$$
\begin{aligned}
\rho(g)(1, \omega^2, \omega) &= \omega\,(1, \omega^2, \omega), \\
\rho(g)(1, \omega, \omega^2) &= \omega^2\,(1, \omega, \omega^2)
\end{aligned}
$$
이고, $1 + \omega + \omega^2 = 0$([[roots-of-unity|1 의 거듭제곱근]]의 (6))이므로 두 벡터는 $V$에 듭니다. $\omega \ne \omega^2$이므로 두 벡터는 서로 다른 고윳값에 속하는 고유벡터여서 일차독립이고([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (3)의 (ii)), $\dim_{\mathbb{C}} V = 2$이므로 기저입니다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)). 이 기저에 관한 행렬은 $[\rho(g)] = \operatorname{diag}(\omega, \omega^2)$이고, $g^{-1} = (1\ 3\ 2)$에서는 $\operatorname{diag}(\omega^2, \omega) = \operatorname{diag}(\overline{\omega}, \overline{\omega^2})$입니다. $\operatorname{tr} \rho(g) = \omega + \omega^2 = -1$입니다. $S_3$은 아벨군이 아니지만 (4)는 원소 하나에 대한 진술이라 그대로 씁니다.
:::

:::counterexample[S₃의 2차원 기약 표현에는 모든 ρ(g)를 함께 대각화하는 기저가 없다]
앞 예의 $(V, \rho)$에서 기저 $b_1 = e_1 - e_2$, $b_2 = e_2 - e_3$에 관한 행렬은
$$
\begin{aligned}
[\rho((1\ 2))] &= \begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}, \\
[\rho((2\ 3))] &= \begin{pmatrix} 1 & 0 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 첫 행렬의 고유벡터는 $(1, 0)$과 $(1, 2)$의 $0$이 아닌 배수뿐인데 둘째 행렬은 이 둘을 $(1, 1)$과 $(1, -1)$로 보내므로, $\rho((1\ 2))$와 $\rho((2\ 3))$의 공통 고유벡터가 없습니다. 그래서 $V$는 $2$차원 기약 표현이고([[subrepresentation|부분표현]]의 (9)), 모든 $\rho(g)$를 함께 대각행렬로 만드는 기저도 없습니다(그런 기저의 첫 항이 공통 고유벡터가 됩니다). (2)와 (3)의 (ii)의 가정 "아벨군"이 빠지면 둘 다 성립하지 않는 경우입니다.
:::

## 확인 질문

:::check[$G$가 자명군이면 (2)는 무엇을 말하는가?]
원소가 하나인 군은 아벨군이므로([[group|군]]의 (5)) (2)에 의해 기약 표현은 정확히 $1$차원 표현입니다. 자명군의 표현은 $\rho(e) = i_V$([[representation-of-a-group|군의 표현]]의 (1))뿐인 자명한 표현이므로, 이것은 [[irreducible-representation|기약 표현]]의 (5) "자명한 표현이 기약인 것은 정확히 $1$차원일 때"와 같은 말입니다.
:::

:::check[(4)에서 $g = e$이면 무엇이 되는가?]
$\operatorname{ord}(e) = 1$이고 $\mu_1 = \{1\}$이므로 대각성분은 모두 $1$이고 $[\rho(e)]_{\mathcal{B}} = \operatorname{diag}(1, \dots, 1)$입니다. $\rho(e) = i_V$이므로 이것은 아무 기저에서나 성립하고, $\operatorname{tr} \rho(e) = n \cdot 1$입니다.
:::

:::check[(3)과 (4)에 $n \ge 1$이 왜 붙는가?]
$V = \{0_V\}$이면 기저는 길이 $0$인 열뿐이어서 $b_1$ 같은 항이 없고, 대각행렬이 되는 기저를 말하는 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (4)도 $n \ge 1$일 때의 진술입니다. 그래서 진술은 $n \ge 1$로 둡니다. 이때 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 정의에 의해 $\operatorname{tr} \rho(g) = 0$입니다.
:::
