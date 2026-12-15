---
title: 슈어 보조정리
title_en: Schur's Lemma
aliases: [슈어의 보조정리, 기약 표현 사이의 얽힘 사상, 기약 표현 위의 얽힘 사상은 스칼라배, Schur's lemma, Schur lemma]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 정의역이 기약 표현이면 얽힘 사상은 영사상이거나 단사이고, 공역이 기약 표현이면 영사상이거나 전사이다. 따라서 두 기약 표현 사이의 얽힘 사상은 영사상이거나 표현의 동형사상이고, 동형이 아닌 두 기약 표현 사이의 얽힘 사상은 영사상뿐이다. 스칼라가 복소수이므로 기약 표현 V 에서 V 로의 얽힘 사상은 고윳값을 가져 λ i_V 꼴이고 (dim V)·λ = tr T 이다. 동형인 두 기약 표현 사이의 얽힘 사상은 한 동형사상의 스칼라배이다.
requires: [group, complex-field, field, splitting-fields-in-complex-numbers, modules-vector-spaces-and-abelian-groups, injective-surjective-bijective, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, eigenvalue-over-a-field, complex-matrices-have-eigenvalues, trace-of-linear-map-over-a-field, representation-of-a-group, representation-examples, number-groups, roots-of-unity, subrepresentation, intertwining-map, irreducible-representation, permutation-representation, permutation-representation-splits]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "4장 Schur's Lemma, Proposition 4.3 과 그 증명 (p.23–24), Exercise 4.4 (p.24), Corollary 4.5 와 그 증명 (p.24), Exercise 4.6 (p.24); 6장, Proposition 6.9 (p.30), Exercise 6.11 (p.30); 8장 Matrix Elements, Theorem 8.1 의 증명 (p.42); 2장, Example 2.16 (p.14); 12.2절 Character Table of Some Groups, Example 12.10 (p.59)"
    checked: original
    note: "출처 Proposition 4.3(p.23)은 두 기약 표현 (ρ, V), (ρ′, V′) 사이의 G-map T 에 대하여 \"either T = 0 or T is an isomorphism\" 이라 진술하고, 이어 \"if T is non-zero then T is an isomorphism if and only if the two representations are equivalent\" 라 쓴다. 증명(p.23–24)은 ker(T) 가 G-불변이라 0 이거나 V 이고, ker(T) = 0 이면 Im(T) 가 G-불변이고 0 이 아니라 V′ 이라는 것이다. (1)은 이 두 단계를 정의역과 공역에 하나씩 나눈 것이고, (2)가 Proposition 4.3 이다. Exercise 4.4(p.24)는 ℂ 위의 선형사상에는 T 가 불변으로 두는 1차원 부분공간이 있음을 보이고 ℝ 위에서는 그렇지 않은 예를 들라고 하며, 힌트는 고윳값과 고유벡터이다. Corollary 4.5(p.24)는 \"Let (ρ, V) be an irreducible representation of G over C. Let T : V → V be a G-map. Then, T = λ.Id for some λ ∈ C\" 이고, 증명은 고윳값 λ 를 하나 잡고 W = ker(T − λ.Id) 가 G-불변이며 0 이 아니라 V 라는 것이다. (3)의 첫 문장이 이 따름정리이고 증명의 길도 같다. 증명 뒤의 문단(p.24)은 기약 표현의 G-linear map 전체 End_G(V) 가 나눗셈환이고 k = ℂ 이면 스칼라뿐이라고 적는다. Exercise 4.6(p.24)은 두 G-map 의 합의 핵이 G-불변임을 보이게 하며, 이 항목은 그 사실을 얽힘 사상의 공간이 부분공간이라는 것으로 쓴다. 6장 Proposition 6.9(p.30)는 같은 보조정리를 가군의 말로 \"Let M, M′ be two non-isomorphic simple R modules. Then Hom_R(M, M′) = {0}. Moreover, Hom_R(M, M) is a division ring\" 이라 진술하고 증명을 연습으로 남기며, Exercise 6.11(p.30)은 ℂ 위의 유한차원 대수의 유한차원 단순 가군 M 에서 Hom_R(M, M) ≅ ℂ 임을 보이게 한다. (3)의 대각합 등식 (dim V)·λ = tr S 는 출처 8장 Theorem 8.1 의 증명(p.42)이 T⁰ = λ.Id 에서 n.λ = tr(T⁰) 를 쓰는 것과 같은 등식이다. 예시 'S₃의 2차원 기약 표현 위의 얽힘 사상' 의 V 는 Example 2.16(p.14)이 기약이라고 쓰는 n = 3 의 좌표의 합이 0 인 부분공간이고, 그 기저 e₁ − e₂, e₂ − e₃ 은 Example 12.10(p.59)이 S₄ 에서 쓰는 기저 {e1 − e2, e2 − e3, e3 − e4} 와 같은 꼴이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Proposition 1.16 과 그 증명 (p.8–9), Corollary 1.17 과 그 뒤의 Remark, 증명 (p.9); 3.5절 Orthogonality of characters, Theorem 3.8 (p.37)"
    checked: original
    note: "출처 Proposition 1.16(p.8–9)은 아무 체 위의 대수의 표현 V₁, V₂ 와 영이 아닌 준동형 φ : V₁ → V₂ 에 대하여 \"(i) If V₁ is irreducible, φ is injective; (ii) If V₂ is irreducible, φ is surjective. Thus, if both V₁ and V₂ are irreducible, φ is an isomorphism\" 이라 진술한다. 이 항목의 (1), (2)는 이것을 유한군의 복소 표현에 대해 진술한 것이고, 증명도 핵과 상이 부분표현이라는 같은 길이다. Corollary 1.17(p.9)은 대수적으로 닫힌 체 위의 유한차원 기약 표현 V 와 얽힘 사상 φ : V → V 에서 φ = λ·Id 라 진술하고, 증명은 φ − λId 가 얽힘 사상이며 행렬식이 0 이라 동형사상이 아니므로 Proposition 1.16 에 의해 0 이라는 것이다. 이 항목의 (3)은 같은 결론을 고유공간 Ker(T − λ i_V) 가 G-불변이라는 것으로 보이며 행렬식을 쓰지 않는다. 출처는 Corollary 1.17 뒤의 Remark(p.9)에서 이 따름정리가 실수체 위에서는 거짓이라 하고, ℝ-대수로 본 A = ℂ 와 V = A 를 예로 든다. 3.5절 Theorem 3.8(p.37)은 표현 V, W 에서 (χ_V, χ_W) = dim Hom_G(W, V) 이고 기약 표현 V, W 에서는 V ≅ W 이면 이 값이 1 이라 진술한다. 두 등식을 합친 '동형인 두 기약 표현 사이의 얽힘 사상 전체는 1차원' 이 (4)와 같은 내용이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 [[representation-of-a-group|표현]]이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $G$-불변 부분공간은 [[subrepresentation|부분표현]], 얽힘 사상과 표현의 동형사상, $(V, \rho) \cong (W, \rho')$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]]의 것이다. 선형사상, 핵 $\operatorname{Ker}$과 상 $\operatorname{Ran}$, 단사와 전사는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]과 [[injective-surjective-bijective|단사, 전사, 전단사]], $L(V, W)$와 그 연산, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다(모두 $F = \mathbb{C}$로 둔 것). 정수배 $q \cdot \lambda$는 덧셈군 $\mathbb{C}$에서의 $q$배이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 자연수 $n$에 대하여 $\frac{z}{n}$은 복소수 $\iota(n)^{-1}z$이다.

다음이 성립한다. $T : V \to W$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상이다.

1. (한쪽이 기약 표현)
   - (i) $(V, \rho)$가 기약 표현이면 $T = o$이거나 $T$는 단사이다.
   - (ii) $(W, \rho')$이 기약 표현이면 $T = o$이거나 $T : V \to W$는 전사이다.
2. (두 기약 표현) $(V, \rho)$와 $(W, \rho')$이 기약 표현이면 $T = o$이거나 $T$는 표현의 동형사상이다. 따라서 두 기약 표현이 표현으로서 동형이 아니면 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상은 $o$뿐이다. 또 두 기약 표현이 표현으로서 동형인 것은 정확히 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 가운데 $o$가 아닌 것이 있을 때이다.
3. (기약 표현에서 자신으로) $(V, \rho)$가 기약 표현이고 $S : V \to V$가 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이면, $S = \lambda\,i_V$인 $\lambda \in \mathbb{C}$가 정확히 하나 있고
   $$
   (\dim_{\mathbb{C}} V) \cdot \lambda = \operatorname{tr} S
   $$
   이다. $\dim_{\mathbb{C}} V \ge 1$이므로 $\lambda = \frac{\operatorname{tr} S}{\dim_{\mathbb{C}} V}$이다. 따라서 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상 전체의 집합은 $\{\lambda\,i_V : \lambda \in \mathbb{C}\}$이다.
4. (동형인 두 기약 표현) $(V, \rho)$와 $(W, \rho')$이 기약 표현이고 $R : V \to W$가 표현의 동형사상이면, $T = c\,R$인 $c \in \mathbb{C}$가 정확히 하나 있고 $(\dim_{\mathbb{C}} V) \cdot c = \operatorname{tr}(R^{-1} \circ T)$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ and $(W, \rho')$ be representations of $G$. Representations and their dimensions, $G$-invariant subspaces, intertwining maps, isomorphisms of representations and $(V, \rho) \cong (W, \rho')$, and irreducible representations are those of the corresponding entries. Linear maps, kernels $\operatorname{Ker}$ and ranges $\operatorname{Ran}$, injectivity and surjectivity, $L(V, W)$ with its operations, the zero map $o$, the identity $i_V$, eigenvalues, and the trace $\operatorname{tr}$ are those of the corresponding entries with $F = \mathbb{C}$. An integer multiple $q \cdot \lambda$ is the $q$-fold multiple in the additive group $\mathbb{C}$. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers, and for a natural number $n$, $\frac{z}{n}$ is the complex number $\iota(n)^{-1}z$.

The following hold, where $T : V \to W$ is an intertwining map from $(V, \rho)$ to $(W, \rho')$.

1. (One side irreducible)
   - (i) If $(V, \rho)$ is irreducible, then $T = o$ or $T$ is injective.
   - (ii) If $(W, \rho')$ is irreducible, then $T = o$ or $T : V \to W$ is surjective.
2. (Two irreducible representations) If $(V, \rho)$ and $(W, \rho')$ are irreducible, then $T = o$ or $T$ is an isomorphism of representations. Hence if two irreducible representations are not isomorphic, the only intertwining map from $(V, \rho)$ to $(W, \rho')$ is $o$. Moreover, two irreducible representations are isomorphic exactly when there is an intertwining map from $(V, \rho)$ to $(W, \rho')$ other than $o$.
3. (From an irreducible representation to itself) If $(V, \rho)$ is irreducible and $S : V \to V$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$, then there is exactly one $\lambda \in \mathbb{C}$ with $S = \lambda\,i_V$, and
   $$
   (\dim_{\mathbb{C}} V) \cdot \lambda = \operatorname{tr} S.
   $$
   Since $\dim_{\mathbb{C}} V \ge 1$, $\lambda = \frac{\operatorname{tr} S}{\dim_{\mathbb{C}} V}$. Hence the set of all intertwining maps from $(V, \rho)$ to $(V, \rho)$ is $\{\lambda\,i_V : \lambda \in \mathbb{C}\}$.
4. (Two isomorphic irreducible representations) If $(V, \rho)$ and $(W, \rho')$ are irreducible and $R : V \to W$ is an isomorphism of representations, then there is exactly one $c \in \mathbb{C}$ with $T = c\,R$, and $(\dim_{\mathbb{C}} V) \cdot c = \operatorname{tr}(R^{-1} \circ T)$.
:::

## 직관

얽힘 사상의 핵과 상은 늘 부분표현입니다. 기약 표현에는 부분표현이 $\{0\}$과 자신뿐이므로, 정의역이 기약이면 핵이 전부이거나(영사상) 아무것도 아니고(단사), 공역이 기약이면 상이 아무것도 아니거나(영사상) 전부입니다(전사). 두 쪽이 모두 기약이면 영사상이 아닌 얽힘 사상은 단사이면서 전사, 곧 표현의 동형사상입니다. 기약 표현 사이에서는 얽힘 사상이 "전부 아니면 전무"입니다.

같은 기약 표현에서 자신으로 가는 얽힘 사상 $S$는 더 좁혀집니다. 스칼라가 복소수이므로 $S$에는 고윳값 $\lambda$가 있습니다. $S - \lambda\,i_V$도 얽힘 사상이고 그 핵, 곧 고유공간은 영이 아닌 부분표현이므로 $V$ 전체입니다. 그래서 $S$는 $V$의 모든 벡터를 $\lambda$배하는 사상입니다. 평면의 직각 회전처럼 실수 위의 선형사상에는 고윳값이 없을 수 있으므로, 이 단계는 스칼라가 복소수라는 것을 씁니다.

$\lambda$는 대각합으로 읽힙니다. $\lambda\,i_V$의 대각합은 $\lambda$를 차원만큼 더한 것이기 때문입니다((3)). 동형인 두 기약 표현 사이에서는 동형사상 하나 $R$를 잡아 두면, 다른 얽힘 사상은 $R$를 되돌려 자기 자신으로 가는 얽힘 사상으로 바꿀 수 있으므로 모두 $R$의 스칼라배입니다((4)).

## 증명

:::idea
얽힘 사상의 핵과 상이 $G$-불변이라는 것에 기약의 정의를 쓰면 (1)과 (2)가 나옵니다. (3)은 고윳값 $\lambda$ 하나를 잡아 고유공간 $\operatorname{Ker}(S - \lambda\,i_V)$에 같은 논법을 쓰고, (4)는 $R^{-1} \circ T$에 (3)을 씁니다.
:::

:::hint
- 핵과 상이 $G$-불변이라는 것은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)입니다.
- 고윳값이 있다는 것은 [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)입니다. 여기에 $\dim_{\mathbb{C}} V \ge 1$이 필요합니다.
- $\operatorname{tr}(\lambda\,i_V)$는 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)입니다.
:::

:::proof
**1의 증명.** (i) [[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)에 의해 $\operatorname{Ker} T$는 $V$의 $G$-불변 부분공간이다. $(V, \rho)$가 기약 표현이므로 $\operatorname{Ker} T = V$이거나 $\operatorname{Ker} T = \{0_V\}$이다. 앞의 경우 모든 $v$에서 $Tv = 0_W$이므로 $T = o$이다. 뒤의 경우 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $T$는 단사이다.

(ii) 같은 (2)에 의해 $\operatorname{Ran} T$는 $W$의 $G$-불변 부분공간이다. $(W, \rho')$이 기약 표현이므로 $\operatorname{Ran} T = \{0_W\}$이거나 $\operatorname{Ran} T = W$이다. 앞의 경우 $T = o$이고, 뒤의 경우 $T : V \to W$는 전사이다.

**2의 증명.** $T \ne o$이면 (1)의 (i)에 의해 $T$는 단사이고 (ii)에 의해 전사이므로 [[injective-surjective-bijective|단사, 전사, 전단사]]의 (3)에 의해 전단사이다. 따라서 얽힘 사상의 정의에 의해 $T$는 표현의 동형사상이다. 두 기약 표현이 동형이 아니면 표현의 동형사상이 없으므로, 모든 얽힘 사상은 $o$이다.

마지막 문장: $o$가 아닌 얽힘 사상이 있으면 방금 보인 것에 의해 그것이 표현의 동형사상이므로 $(V, \rho) \cong (W, \rho')$이다. 거꾸로 표현의 동형사상 $R$가 있으면 $R$는 얽힘 사상이다. $(V, \rho)$가 기약 표현이므로 $V \ne \{0_V\}$이고 $v \ne 0_V$인 $v \in V$가 있다. $R$가 단사이고 $R0_V = 0_W$이므로([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)) $Rv \ne 0_W$이고, 따라서 $R \ne o$이다.

**3의 증명.** $(V, \rho)$가 기약 표현이므로 $V \ne \{0_V\}$이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $n = \dim_{\mathbb{C}} V \ge 1$이다. [[complex-matrices-have-eigenvalues|복소 행렬과 복소 선형사상의 고윳값]]의 (4)에 의해 $S$는 고윳값 $\lambda \in \mathbb{C}$를 갖는다. 얽힘 사상과 표현의 동형의 (1)에 의해 $\lambda\,i_V$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고, 얽힘 사상의 합과 스칼라배는 얽힘 사상이므로 $S - \lambda\,i_V = S + (-1)(\lambda\,i_V)$도 얽힘 사상이다. 그 (2)에 의해 $E = \operatorname{Ker}(S - \lambda\,i_V)$는 $G$-불변 부분공간이고, [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (ii)에 의해 $E \ne \{0_V\}$이다. $(V, \rho)$가 기약 표현이므로 $E = V$이다. 따라서 모든 $v \in V$에서 $(S - \lambda\,i_V)v = 0_V$이고, 고윳값과 대각화의 (1)의 (i)에 의해 $Sv = \lambda v = (\lambda\,i_V)v$이다. 곧 $S = \lambda\,i_V$이다.

$\mu \in \mathbb{C}$도 $S = \mu\,i_V$를 만족한다고 하자. $v \ne 0_V$인 $v \in V$에서 $\lambda v = \mu v$이므로 $(\lambda - \mu)v = 0_V$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (iv), (ii)에 의해 $\lambda - \mu = 0$이다. 곧 $\lambda$는 하나뿐이다.

[[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (iii)에 의해 $\operatorname{tr} S = \operatorname{tr}(\lambda\,i_V) = n \cdot \lambda$이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (v)와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$ 자신에 쓰면 $n \cdot \lambda = (n \cdot 1)\lambda = \iota(n)\lambda$이다. [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이므로 $\lambda = \iota(n)^{-1}\operatorname{tr} S = \frac{\operatorname{tr} S}{n}$이다. 마지막 문장: 얽힘 사상은 이렇게 $\lambda\,i_V$ 꼴이고, 거꾸로 모든 $\lambda\,i_V$는 얽힘 사상과 표현의 동형의 (1)에 의해 얽힘 사상이다.

**4의 증명.** 얽힘 사상과 표현의 동형의 (3)의 (i)에 의해 $R^{-1} : W \to V$는 $(W, \rho')$에서 $(V, \rho)$로의 표현의 동형사상이고, 그 (1)에 의해 $R^{-1} \circ T$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다. (3)에 의해 $R^{-1} \circ T = c\,i_V$이고 $n \cdot c = \operatorname{tr}(R^{-1} \circ T)$인 $c \in \mathbb{C}$가 있다. 왼쪽에 $R$를 합성하면 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (ii), (iii)에 의해
$$
T = R \circ (c\,i_V) = c\,(R \circ i_V) = c\,R
$$
이다. $c' \in \mathbb{C}$도 $T = c'R$를 만족하면 $R^{-1}$을 왼쪽에 합성해 $c'\,i_V = R^{-1} \circ T = c\,i_V$이고, (3)의 유일성에서 본 것과 같이 $c' = c$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤₙ의 서로 다른 두 1차원 표현 사이의 얽힘 사상]
$n$이 자연수이고 $0 \le k, k' \le n - 1$, $k \ne k'$이라 합시다. $\mathbb{C}^1$ 위의 $\mathbb{Z}_n$의 표현으로 $\rho([j]) = \omega_n^{jk}\,i_{\mathbb{C}^1}$인 것과 $\rho'([j]) = \omega_n^{jk'}\,i_{\mathbb{C}^1}$인 것을 생각합니다([[representation-examples|표현의 예]]의 (4)). 둘 다 $1$차원이라 기약 표현이고([[irreducible-representation|기약 표현]]의 (1)), [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (ii)에 의해 표현으로서 동형이 아닙니다. 그래서 (2)에 의해 둘 사이의 얽힘 사상은 영사상뿐입니다.

직접 확인할 수도 있습니다. 선형사상 $T : \mathbb{C}^1 \to \mathbb{C}^1$은 $T = t\,i_{\mathbb{C}^1}$ 꼴이고, $j = 1$에서 얽힘 사상의 조건은 $t\,\omega_n^{k} = \omega_n^{k'}\,t$입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (1)과 (2)에 의해 $0 \le k, k' \le n - 1$이고 $k \ne k'$이면 $\omega_n^{k} \ne \omega_n^{k'}$이므로 $t = 0$입니다.
:::

:::example[S₃의 2차원 기약 표현 위의 얽힘 사상]
$G = S_3$이 $\{1, 2, 3\}$ 위의 순열 표현 $\rho_X(\sigma)e_k = e_{\sigma(k)}$로 $\mathbb{C}^3$에 작용하고, $V = \{(a, b, c) \in \mathbb{C}^3 : a + b + c = 0\}$을 그 $G$-불변 부분공간([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (2)), $\rho$를 $V$ 위의 부분표현의 준동형 $(\rho_X)_V$라 합시다. $V$의 기저 $\mathcal{B} = b_1, b_2$($b_1 = e_1 - e_2$, $b_2 = e_2 - e_3$)에 관한 행렬은
$$
\begin{aligned}
[\rho((1\ 2))]_{\mathcal{B}} &= \begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}, \\
[\rho((2\ 3))]_{\mathcal{B}} &= \begin{pmatrix} 1 & 0 \\ 1 & -1 \end{pmatrix}
\end{aligned}
$$
입니다. 첫 행렬의 고유벡터는 $(1, 0)$의 $0$이 아닌 배수($-1$에 속하는 것)와 $(1, 2)$의 $0$이 아닌 배수($1$에 속하는 것)뿐인데, 둘째 행렬은 $(1, 0)$을 $(1, 1)$로, $(1, 2)$를 $(1, -1)$로 보내므로 어느 것도 둘째 행렬의 고유벡터가 아닙니다. 그래서 $V$의 $1$차원 부분공간은 $G$-불변이 아니고([[subrepresentation|부분표현]]의 (9)), $V$는 $2$차원 기약 표현입니다.

(3)에 의해 $V$에서 $V$로의 얽힘 사상은 $\lambda\,i_V$뿐입니다. 예를 들어 $\rho((1\ 2))$는 $(1\ 2)$와 $(2\ 3)$이 교환하지 않으므로 얽힘 사상이 아닙니다. 실제로 위의 두 행렬의 곱은 순서에 따라 $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$과 $\begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix}$로 다릅니다. $V$와 $\mathbb{C}^1$ 위의 자명한 표현은 차원이 달라 동형이 아니므로, (2)에 의해 그 사이의 얽힘 사상은 영사상뿐입니다.
:::

:::counterexample[ℤ₂의 정칙 표현 위의 스칼라배가 아닌 얽힘 사상]
$\mathbb{Z}_2$의 정칙 표현에서 $\mathbb{C}^{\mathbb{Z}_2}$의 원소를 $(a, b)$로 적으면 $\rho([1])$은 $(a, b)$를 $(b, a)$로 보냅니다. 사상 $P(a, b) = \bigl(\frac{a + b}{2}, \frac{a + b}{2}\bigr)$는 $\rho([1])$과 순서를 바꿔도 되므로 이 표현에서 자신으로의 얽힘 사상이지만, $P(1, 1) = (1, 1)$이고 $P(1, -1) = (0, 0)$이라 스칼라배가 아닙니다. 정칙 표현은 $\operatorname{span}_{\mathbb{C}}((1, 1))$이라는 영도 전체도 아닌 $G$-불변 부분공간을 가져 기약 표현이 아니므로([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (5)의 (ii)), (3)의 가정 "기약 표현"이 빠진 경우입니다. 이 $P$는 핵이 $\operatorname{span}_{\mathbb{C}}((1, -1))$인 얽힘 사상이라 (1)의 "영사상이거나 단사"도 성립하지 않습니다.
:::

## 확인 질문

:::check[(1)의 (i)에서 공역이 기약이 아니면 영이 아닌 얽힘 사상이 전사가 아닐 수 있는가?]
그렇습니다. $\mathbb{Z}_2$의 정칙 표현의 불변 벡터 $(1, 1)$이 생성하는 $1$차원 부분표현은 자명한 표현이고 기약입니다. 그 원소를 그대로 정칙 표현으로 보내는 포함 사상은 얽힘 사상이고([[intertwining-map|얽힘 사상과 표현의 동형]]의 (2)의 (iii)) 영사상이 아니며 단사이지만, 상이 $1$차원이라 $2$차원 공간으로의 전사가 아닙니다.
:::

:::check[$G$가 자명군이면 (3)은 무엇을 말하는가?]
$\rho(e) = i_V$이므로 모든 선형사상이 얽힘 사상이고, 모든 부분공간이 $G$-불변입니다. 그래서 기약 표현은 정확히 $1$차원 표현이고([[irreducible-representation|기약 표현]]의 (5)), (3)은 $1$차원 공간 위의 선형사상이 모두 스칼라배라는 것([[representation-examples|표현의 예]]의 (2)의 (i))과 같은 말입니다. 이때 $\operatorname{tr}(\lambda\,i_V) = \lambda$입니다.
:::

:::check[(4)에서 $W = V$이고 $R = i_V$이면 무엇이 되는가?]
$R^{-1} \circ T = T$이므로 (4)는 $T = c\,i_V$이고 $(\dim_{\mathbb{C}} V) \cdot c = \operatorname{tr} T$라는 것, 곧 (3)과 같은 말입니다.
:::
