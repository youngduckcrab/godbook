---
title: 행렬 성분의 직교 관계
title_en: Orthogonality of Matrix Coefficients
aliases: [행렬 원소의 직교 관계, 슈어 직교 관계, 행렬 계수의 직교성, orthogonality of matrix elements, Schur orthogonality relations, orthogonality of matrix coefficients]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 기약 표현을 기저에 관한 행렬로 쓰면, 그 성분은 원소 g 의 복소숫값 함수가 된다. 동형이 아닌 두 기약 표현의 성분 a(g) 와 b(g⁻¹) 의 곱을 G 위에서 더하면 0 이고, 같은 기약 표현에서는 그 평균이 1/n 이나 0 이다. 기저를 불변 내적의 정규직교 기저로 잡으면 이것은 행렬 성분들이 류함수의 내적으로 서로 직교하고 제곱 노름이 1/n 이라는 말이 된다. 슈어 보조정리의 따름정리를 기저로 옮긴 것이다.
requires: [group, complex-field, complex-conjugate, complex-inner-product-space, field, finite-sums-in-a-ring, matrix-over-a-ring, representation-examples, permutation-representation-splits, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, trace-over-a-field, trace-of-linear-map-over-a-field, conjugate-transpose, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, intertwining-map, irreducible-representation, averaging-over-a-group, schur-lemma-consequences, invariant-inner-product, class-function]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "8장 Matrix Elements, Theorem 8.1 (p.41)과 그 증명 (p.42), Exercise 8.4 (p.42)"
    checked: original
    note: "출처 Theorem 8.1(p.41)은 동형이 아닌 두 기약 표현의 행렬 성분 a_ij, b_ij 에 대하여 (a_il, b_mj) = 0 이고 (a_il, a_mj) 가 i = j, l = m 일 때 1/n, 아니면 0 이라고 진술한다. 여기서 (·,·) 는 8장 첫 문단의 (f₁, f₂) = (1/|G|) Σ f₁(t) f₂(t⁻¹) 이다. 이것이 이 항목의 (1), (2)이다. 출처의 증명(p.42)은 T : V → V′ 를 아무 선형사상으로 두고 T⁰ = (1/|G|) Σ ρ(t) T (ρ′(t))⁻¹ 의 (i, j) 성분을 T 의 성분 x_lm 의 식으로 쓴 뒤, x_lm 을 '부정원처럼' 보고 계수를 비교한다. 이 식이 뜻을 가지려면 T 는 V′ 에서 V 로 가야 한다. 이 항목은 방향을 L(W, V) 로 두고, 계수 비교 대신 (l, m) 성분만 1 인 행렬을 갖는 T 하나씩에 슈어 보조정리의 따름정리 (1), (2)를 쓴다. 출처 Exercise 8.4(p.42)는 기저를 바꾸면 행렬이 닮음 [a_ij(g)] = P[a′_ij(g)]P⁻¹ 로 바뀐다는 것을 써서 행렬 성분이 생성하는 ℂ[G] 의 부분공간이 기저에 무관함을 보이게 한다. 이 항목의 성분 함수 하나하나는 기저에 따라 달라지고, (1), (2)는 모든 기저에서 성립한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.7절 Orthogonality of matrix elements, Proposition 3.14와 그 증명 (p.39–40)"
    checked: original
    note: "출처 3.7절(p.39)은 불변 에르미트 형식의 정규직교 기저 v₁, …, v_n 에 대하여 행렬 성분을 t^V_ij(x) = (ρ_V(x)v_i, v_j) 로 정하고, Proposition 3.14 에서 동형이 아닌 기약 표현의 행렬 성분은 (f, g) = (1/|G|) Σ f(x) conj g(x) 에 대해 직교하고 (t^V_ij, t^V_i′j′) = δ_ii′ δ_jj′ / dim V 라 진술한다. 이 항목의 (3)이 이것이다. 출처의 t^V_ij 는 이 항목의 a_{j,i} 이다(첨자 순서가 바뀐다). 출처의 증명(p.39–40)은 V ⊗ W* 와 그 위의 사영 P = (1/|G|) Σ x 를 쓴다. 이 항목은 텐서곱 없이 (2)와 켤레전치로 (3)을 얻는다. 출처 Proposition 3.14 의 마지막 문장(행렬 성분이 Fun(G, C) 의 직교 기저를 이룬다)은 이 항목에 없다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형과 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기저에 관한 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다($F = \mathbb{C}$). 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 함수의 공간 $\mathbb{C}^G$와 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 자연수 $n$에 대하여 $\frac{1}{n}$은 복소수 $\iota(n)^{-1}$이다.

$(V, \rho)$와 $(W, \rho')$이 $G$의 기약 표현이고 $n = \dim_{\mathbb{C}} V$, $n' = \dim_{\mathbb{C}} W$라 하자(기약 표현이므로 $n, n' \ge 1$). $\mathcal{B} = v_1, \dots, v_n$이 $V$의 기저이고 $\mathcal{C} = w_1, \dots, w_{n'}$이 $W$의 기저일 때, $g \in G$에서 $[\rho(g)]_{\mathcal{B}}$의 $(i, j)$ 성분을 $a_{i,j}(g)$, $[\rho'(g)]_{\mathcal{C}}$의 $(i, j)$ 성분을 $b_{i,j}(g)$로 쓴다. 곧 $a_{i,j}$($1 \le i, j \le n$)와 $b_{i,j}$($1 \le i, j \le n'$)는 $\mathbb{C}^G$의 원소이고, 이것을 $\mathcal{B}$, $\mathcal{C}$에 관한 **행렬 성분**(matrix coefficient)이라 한다.

다음이 성립한다.

1. (동형이 아닌 두 기약 표현) $(V, \rho) \cong (W, \rho')$이 아니면, 모든 $i, l \in \{1, \dots, n\}$과 $m, j \in \{1, \dots, n'\}$에서
   $$
   \sum_{g \in G} a_{i,l}(g)\, b_{m,j}(g^{-1}) = 0
   $$
   이다.
2. (같은 기약 표현) 모든 $i, l, m, j \in \{1, \dots, n\}$에서
   $$
   \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, a_{m,j}(g^{-1})
   $$
   은 $i = j$이고 $l = m$이면 $\frac{1}{n}$이고, 아니면 $0$이다.
3. (정규직교 기저에서) $V$ 위의 $G$-불변 복소 내적 하나에 대하여 $\mathcal{B}$가 정규직교 기저라 하자([[invariant-inner-product|불변 내적]]의 (2), (3)의 (ii)에 의해 그런 내적과 기저가 있다).
   - (i) 모든 $g \in G$와 $i, j \in \{1, \dots, n\}$에서 $a_{i,j}(g^{-1}) = \overline{a_{j,i}(g)}$이다.
   - (ii) 모든 $i, l, m, j \in \{1, \dots, n\}$에서 $\langle a_{i,l}, a_{m,j} \rangle_G$는 $i = m$이고 $l = j$이면 $\frac{1}{n}$이고, 아니면 $0$이다.
   - (iii) $W$ 위의 $G$-불변 복소 내적 하나에 대하여 $\mathcal{C}$도 정규직교 기저이고 $(V, \rho) \cong (W, \rho')$이 아니면, 모든 $i, l \in \{1, \dots, n\}$과 $m, j \in \{1, \dots, n'\}$에서 $\langle a_{i,l}, b_{m,j} \rangle_G = 0$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, irreducible representations, isomorphism of representations and $\cong$, and matrices in bases $[T]_{\mathcal{B}}$ are those of the corresponding entries (with $F = \mathbb{C}$). The conjugate $\overline{z}$, the space $\mathbb{C}^G$ with the inner product $\langle \cdot, \cdot \rangle_G$, and the sum $\sum_{g \in G}$ are those of the corresponding entries. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers, and for a natural number $n$, $\frac{1}{n}$ is the complex number $\iota(n)^{-1}$.

Let $(V, \rho)$ and $(W, \rho')$ be irreducible representations of $G$, with $n = \dim_{\mathbb{C}} V$ and $n' = \dim_{\mathbb{C}} W$ (so $n, n' \ge 1$). For a basis $\mathcal{B} = v_1, \dots, v_n$ of $V$ and a basis $\mathcal{C} = w_1, \dots, w_{n'}$ of $W$, write $a_{i,j}(g)$ for the $(i, j)$ entry of $[\rho(g)]_{\mathcal{B}}$ and $b_{i,j}(g)$ for the $(i, j)$ entry of $[\rho'(g)]_{\mathcal{C}}$. Thus $a_{i,j}$ ($1 \le i, j \le n$) and $b_{i,j}$ ($1 \le i, j \le n'$) are elements of $\mathbb{C}^G$, called the **matrix coefficients** with respect to $\mathcal{B}$ and $\mathcal{C}$.

The following hold.

1. (Two non-isomorphic irreducible representations) If $(V, \rho) \cong (W, \rho')$ fails, then for all $i, l \in \{1, \dots, n\}$ and $m, j \in \{1, \dots, n'\}$,
   $$
   \sum_{g \in G} a_{i,l}(g)\, b_{m,j}(g^{-1}) = 0.
   $$
2. (The same irreducible representation) For all $i, l, m, j \in \{1, \dots, n\}$,
   $$
   \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, a_{m,j}(g^{-1})
   $$
   equals $\frac{1}{n}$ if $i = j$ and $l = m$, and $0$ otherwise.
3. (In orthonormal bases) Suppose $\mathcal{B}$ is an orthonormal basis for some $G$-invariant complex inner product on $V$ (such an inner product and basis exist by (2) and (3)(ii) of the entry on invariant inner products).
   - (i) $a_{i,j}(g^{-1}) = \overline{a_{j,i}(g)}$ for all $g \in G$ and $i, j \in \{1, \dots, n\}$.
   - (ii) For all $i, l, m, j \in \{1, \dots, n\}$, $\langle a_{i,l}, a_{m,j} \rangle_G$ equals $\frac{1}{n}$ if $i = m$ and $l = j$, and $0$ otherwise.
   - (iii) If moreover $\mathcal{C}$ is an orthonormal basis for some $G$-invariant complex inner product on $W$ and $(V, \rho) \cong (W, \rho')$ fails, then $\langle a_{i,l}, b_{m,j} \rangle_G = 0$ for all $i, l \in \{1, \dots, n\}$ and $m, j \in \{1, \dots, n'\}$.
:::

## 직관

슈어 보조정리의 따름정리는 선형사상 $T$를 군 위에서 평균하면 (동형이 아닌 두 기약 표현 사이에서는) $o$가 되고 (같은 기약 표현 위에서는) 스칼라배 $\frac{\operatorname{tr} T}{n} i_V$가 된다고 말합니다. 이것은 사상 하나에 대한 말이고, 이 항목은 그것을 성분의 식으로 풉니다.

$T$를 성분 하나만 $1$인 행렬을 갖는 사상으로 잡으면, 평균한 사상의 성분은 정확히 $\frac{1}{|G|} \sum_{g} a_{i,l}(g)\, b_{m,j}(g^{-1})$ 꼴입니다. 동형이 아니면 평균이 $o$이니 이 합이 모두 $0$이고((1)), 같은 표현이면 평균이 대각행렬이고 그 대각성분이 $\frac{\operatorname{tr} T}{n}$이므로 "$i = j$"(대각성분)와 "$l = m$"($\operatorname{tr} T = 1$)일 때만 $\frac{1}{n}$이 남습니다((2)).

기저를 불변 내적의 정규직교 기저로 잡으면 $\rho(g^{-1})$의 행렬은 $\rho(g)$의 행렬의 켤레전치이므로, $g^{-1}$에서의 값을 켤레로 바꿀 수 있습니다. 그러면 (1), (2)는 행렬 성분들이 내적 $\langle \cdot, \cdot \rangle_G$로 서로 직교한다는 말이 됩니다((3)).

## 증명

:::idea
(1)과 (2)는 하나의 계산입니다. $(W, \rho')$에서 $(V, \rho)$로의 평균 $\operatorname{Av}(T)$를, $(l, m)$ 성분만 $1$인 행렬을 갖는 $T \in L(W, V)$에 대하여 기저 $\mathcal{C}$의 원소 $w_j$에 넣어 $\mathcal{B}$의 좌표로 풉니다. 그 좌표가 바로 구하는 합이고, [[schur-lemma-consequences|슈어 보조정리의 따름정리]]의 (1), (2)가 평균을 알려 줍니다. (3)은 (1), (2)에서 $g^{-1}$의 값을 켤레로 바꾼 것입니다.
:::

:::hint
- $(W, \rho')$에서 $(V, \rho)$로의 평균은 $\operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} \rho(g) \circ T \circ \rho'(g)^{-1}$입니다([[averaging-over-a-group|군에 대한 평균]]의 정의에서 두 표현의 자리를 바꾼 것).
- $[T]_{\mathcal{B}\mathcal{C}}$의 $k$번째 열이 $[Tw_k]_{\mathcal{B}}$라는 것은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)입니다.
:::

:::proof
**쓰는 사실.** 열의 합 $\sum_{k=1}^{n}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 합이고, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i)에 의해 $\{1, \dots, n\}$ 위의 합 $\sum_{k \in \{1, \dots, n\}}$과 같다. 아래에서 이 둘을 바꾸어 쓴다. 아래에서 그냥 "합의 ($k$)"는 이 아벨군 값의 합 항목의 ($k$)를 가리킨다.

**공통 계산.** $(V_1, \rho_1)$이 $(V, \rho)$나 $(W, \rho')$이고, 그 기저 $\mathcal{B}_1 = u_1, \dots, u_{n_1}$이 각각 $\mathcal{B}$나 $\mathcal{C}$이며, $[\rho_1(g)]_{\mathcal{B}_1}$의 $(k, j)$ 성분을 $c_{k,j}(g)$로 쓰자. $l \in \{1, \dots, n\}$, $m \in \{1, \dots, n_1\}$을 고정하고, $(l, m)$ 성분만 $1$이고 나머지 성분이 모두 $0$인 $E \in M_{n \times n_1}(\mathbb{C})$에 대하여
$$
T = C_{\mathcal{B}} \circ T_E \circ C_{\mathcal{B}_1}^{-1} \in L(V_1, V)
$$
로 두자($C_{\mathcal{B}}$, $C_{\mathcal{B}_1}$은 좌표 동형사상, $T_E$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (3)의 사상이다). 그러면 $C_{\mathcal{B}}^{-1} \circ T \circ C_{\mathcal{B}_1} = T_E$이므로, 기저에 관한 행렬의 정의와 체 위의 행렬과 선형사상의 (4)에 의해 $[T]_{\mathcal{B}\mathcal{B}_1} = [T_E] = E$이다. 따라서 체 위의 기저에 관한 행렬과 닮음의 (2)에 의해
$$
Tu_k = \sum_{i=1}^{n} E_{i,k}\, v_i
$$
이고, 이것은 $k = m$이면 $v_l$, $k \ne m$이면 $0$이다(합의 (4)의 (iv), (iii)).

$(V_1, \rho_1)$에서 $(V, \rho)$로의 평균 $\operatorname{Av}(T) = \frac{1}{|G|} \sum_{g \in G} \rho(g) \circ T \circ \rho_1(g)^{-1}$을 $u_j$에 넣자. $g \in G$를 고정하면 [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho_1(g)^{-1} = \rho_1(g^{-1})$이고, 체 위의 기저에 관한 행렬과 닮음의 (2)에 의해 $\rho_1(g^{-1}) u_j = \sum_{k=1}^{n_1} c_{k,j}(g^{-1})\, u_k$이다. $T$의 선형성([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1))과 위의 $Tu_k$, 합의 (4)의 (iv)에 의해
$$
T\bigl(\rho_1(g^{-1}) u_j\bigr) = c_{m,j}(g^{-1})\, v_l
$$
이다. 다시 $\rho(g) v_l = \sum_{i=1}^{n} a_{i,l}(g)\, v_i$와 $\rho(g)$의 선형성에 의해
$$
\begin{aligned}
&\bigl(\rho(g) \circ T \circ \rho_1(g)^{-1}\bigr) u_j \\
&\quad = \sum_{i=1}^{n} a_{i,l}(g)\, c_{m,j}(g^{-1})\, v_i
\end{aligned}
$$
이다. 이제 합의 (6)의 (iii), (ii)로 $g$에 대한 합과 $\frac{1}{|G|}$을 $u_j$에서의 값 안으로 넣고, 합의 (9)로 $g$와 $i$에 대한 합의 순서를 바꾸고, 합의 (6)의 (ii)로 $v_i$를 묶으면
$$
\begin{aligned}
\operatorname{Av}(T) u_j &= \sum_{i=1}^{n} s_{i,j}\, v_i, \\
s_{i,j} &= \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, c_{m,j}(g^{-1})
\end{aligned}
$$
이다. 좌표는 하나뿐이므로([[basis-over-a-field|체 위의 기저와 좌표]]), $\operatorname{Av}(T) u_j$의 $\mathcal{B}$에 관한 좌표의 $i$번째 성분이 $s_{i,j}$이다.

**1의 증명.** $(V_1, \rho_1) = (W, \rho')$, $\mathcal{B}_1 = \mathcal{C}$로 두자. $(V, \rho) \cong (W, \rho')$이 아니면 $(W, \rho') \cong (V, \rho)$도 아니다([[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (ii)). 따라서 슈어 보조정리의 따름정리의 (1)을 두 기약 표현 $(W, \rho')$, $(V, \rho)$에 쓰면 $\operatorname{Av}(T) = o$이고, 공통 계산에서 모든 $i$, $j$에 대하여 $s_{i,j} = 0$이다. [[averaging-over-a-group|군에 대한 평균]]의 (1)에 의해 $\iota(|G|) \ne 0$이므로 $s_{i,j}$에 $\iota(|G|)$를 곱하면 $\sum_{g \in G} a_{i,l}(g)\, b_{m,j}(g^{-1}) = 0$이다.

**2의 증명.** $(V_1, \rho_1) = (V, \rho)$, $\mathcal{B}_1 = \mathcal{B}$로 두자. 슈어 보조정리의 따름정리의 (2)에 의해 $\operatorname{Av}(T) = \frac{\operatorname{tr} T}{n}\, i_V$이다. 대각합의 정의([[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]])와 [[trace-over-a-field|체 위의 대각합]]의 정의에 의해 $\operatorname{tr} T = \operatorname{tr} E = \sum_{k=1}^{n} E_{k,k}$이고, 이것은 $l = m$이면 $1$, $l \ne m$이면 $0$이다(합의 (4)의 (iv), (iii)). 그러므로 $\operatorname{Av}(T) v_j = \frac{\operatorname{tr} T}{n} v_j$이고, 그 $\mathcal{B}$에 관한 좌표의 $i$번째 성분은 $i = j$이면 $\frac{\operatorname{tr} T}{n}$, $i \ne j$이면 $0$이다. 공통 계산의 $s_{i,j}$와 비교하면, $s_{i,j}$는 $i = j$이고 $l = m$이면 $\frac{1}{n}$이고 아니면 $0$이다.

**3의 증명.** (i) 불변 내적의 (3)의 (ii)에 의해 $[\rho(g^{-1})]_{\mathcal{B}} = \bigl([\rho(g)]_{\mathcal{B}}\bigr)^*$이고, [[conjugate-transpose|켤레전치]]의 (1)에 의해 그 $(i, j)$ 성분은 $\overline{a_{j,i}(g)}$이다.

(ii) 내적의 정의와 (i)에 의해
$$
\begin{aligned}
&\langle a_{i,l}, a_{m,j} \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, \overline{a_{m,j}(g)} \\
&\quad = \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, a_{j,m}(g^{-1})
\end{aligned}
$$
이다. (2)를 첨자 $(i, l, j, m)$에 쓰면, 이것은 $i = m$이고 $l = j$이면 $\frac{1}{n}$이고 아니면 $0$이다.

(iii) (i)을 $(W, \rho')$와 $\mathcal{C}$에 쓰면 $\overline{b_{m,j}(g)} = b_{j,m}(g^{-1})$이므로, (ii)와 같이
$$
\begin{aligned}
&\langle a_{i,l}, b_{m,j} \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} a_{i,l}(g)\, b_{j,m}(g^{-1})
\end{aligned}
$$
이고, (1)을 첨자 $(i, l, j, m)$에 쓰면 이것은 $0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1차원 표현의 행렬 성분]
$n = 1$이면 행렬 성분은 $a_{1,1}$ 하나이고, [[representation-examples|표현의 예]]의 (2)의 (ii)의 준동형 $\lambda$와 같습니다. 이때 (2)는 $\frac{1}{|G|} \sum_{g} \lambda(g) \lambda(g^{-1}) = \frac{1}{|G|} \sum_{g} \lambda(e) = 1$이라는 당연한 식입니다. 두 $1$차원 표현이 동형이 아니면 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 $\lambda \ne \lambda'$이고, (1)은 $\sum_{g} \lambda(g) \lambda'(g^{-1}) = 0$을 줍니다. $G = \mathbb{Z}_2$, $\lambda = $ 상수 $1$, $\lambda'([j]) = (-1)^j$이면 이 합은 $1 + (-1) = 0$입니다.
:::

:::example[S₃의 2차원 표현에서 행렬 성분의 평균]
[[permutation-representation-splits|순열 표현의 분해]]의 예 'S₃의 합이 0인 부분은 기약 표현이다'의 $2$차원 기약 표현 $V = \{(a, b, c) : a + b + c = 0\}$에 기저 $v_1 = (1, -1, 0)$, $v_2 = (0, 1, -1)$을 잡습니다. $\rho((1\ 2))(a, b, c) = (b, a, c)$이므로 $\rho((1\ 2))v_1 = -v_1$, $\rho((1\ 2))v_2 = (1, 0, -1) = v_1 + v_2$이고, 같은 계산으로
$$
\begin{aligned}
[\rho((1\ 2))]_{\mathcal{B}} &= \begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}, \\
[\rho((1\ 2\ 3))]_{\mathcal{B}} &= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 여섯 원소 $e$, $(1\ 2)$, $(1\ 3)$, $(2\ 3)$, $(1\ 2\ 3)$, $(1\ 3\ 2)$에서 $a_{1,1}$의 값은 차례로 $1$, $-1$, $0$, $1$, $0$, $-1$입니다. 호환은 자기 자신이 역원이고 $(1\ 2\ 3)^{-1} = (1\ 3\ 2)$이므로
$$
\begin{aligned}
&\sum_{g \in S_3} a_{1,1}(g)\, a_{1,1}(g^{-1}) \\
&\quad = 1 + 1 + 0 + 1 + 0 + 0 = 3
\end{aligned}
$$
이고, $6$으로 나누면 (2)가 말하는 $\frac{1}{2}$입니다.

이 기저는 정규직교 기저가 아니어서 (3)의 (i)은 성립하지 않습니다. $g = (1\ 2)$에서 $a_{1,2}(g^{-1}) = 1$인데 $\overline{a_{2,1}(g)} = 0$입니다. (1)과 (2)는 어느 기저에서나 성립합니다.
:::

:::counterexample[2차원 자명한 표현에서는 (2)가 깨진다]
기약이라는 가정은 빼면 안 됩니다. 기약이 아닌 표현에서 (2)가 깨지는 예를 하나 봅니다. $G$가 아무 유한군이고 $V = \mathbb{C}^2$ 위의 자명한 표현을 표준기저로 쓰면 모든 $g$에서 $[\rho(g)]$는 $I_2$이므로 $a_{1,1} = a_{2,2} = 1$(상수), $a_{1,2} = a_{2,1} = 0$입니다. 그러면 $\frac{1}{|G|} \sum_{g} a_{1,1}(g)\, a_{1,1}(g^{-1}) = 1$인데, $n = 2$이므로 (2)가 말하는 값은 $\frac{1}{2}$입니다. 또 $i = 1$, $l = 1$, $m = 2$, $j = 2$이면 $l \ne m$인데 같은 평균이 $1$입니다.
:::

## 확인 질문

:::check[(2)에서 $l = m$에 대하여 합하면 무엇이 되는가?]
$l = m$을 $1$부터 $n$까지 더하면, 각 $g$에서 $\sum_{l=1}^{n} a_{i,l}(g)\, a_{l,j}(g^{-1})$은 행렬의 곱 $[\rho(g)]_{\mathcal{B}} [\rho(g^{-1})]_{\mathcal{B}} = [\rho(e)]_{\mathcal{B}} = I_n$의 $(i, j)$ 성분입니다. 그래서 평균은 $i = j$이면 $1$, 아니면 $0$입니다. (2)로 계산해도 $i = j$이면 $\frac{1}{n}$이 $n$번 더해져 $1$이고, 아니면 $0$이어서 맞습니다.
:::

:::check[(3)의 (ii)에서 $\langle a_{1,1}, a_{1,1} \rangle_G$는 무엇인가? 이것이 $0$보다 크다는 것은 무엇과 맞는가?]
$i = l = m = j = 1$이므로 $\frac{1}{n}$입니다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 복소 내적이므로 $0$이 아닌 함수의 자기 내적은 양수이고, $a_{1,1}(e) = 1$이므로 $a_{1,1}$은 $0$이 아닙니다.
:::
