---
title: 슈어 보조정리의 따름
title_en: Consequences of Schur's Lemma
aliases: [기약 표현 위의 평균, 평균은 대각합의 스칼라배, 켤레류의 합은 스칼라배, 중심의 원소는 스칼라배, averaging over irreducible representations, class sums act by scalars, central elements act by scalars]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 동형이 아닌 두 기약 표현 사이의 아무 선형사상의 평균은 영사상이고, 기약 표현 V 위의 선형사상 T 의 평균은 (tr T / dim V)·i_V 이며, 동형인 두 기약 표현 사이에서는 동형사상 R 의 (tr(R⁻¹ ∘ T) / dim V)배이다. 켤레 아래에서 변하지 않는 계수로 만든 합 Σ f(g)ρ(g) 는 얽힘 사상이고 기약 표현에서는 스칼라배이며, 그 스칼라를 대각합으로 읽는다. 특히 켤레류의 원소에 대한 ρ(g) 의 합과 중심의 원소 z 에 대한 ρ(z) 는 기약 표현에서 스칼라배이다.
requires: [group, complex-field, field, splitting-fields-in-complex-numbers, modules-vector-spaces-and-abelian-groups, vector-space-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, trace-of-linear-map-over-a-field, conjugacy-class, subgroup-examples, order-of-an-element, roots-of-unity, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, permutation-representation, permutation-representation-splits, averaging-over-a-group, schur-lemma]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "8장 Matrix Elements, Theorem 8.1 의 증명 (p.42); 11장 Main Theorem of Character Theory, Lemma 11.6 과 그 증명 (p.50); 15장 Central Characters, Proposition 15.3 과 그 증명 (p.69–70); 12.2절 Character Table of Some Groups, Example 12.6 (p.57), Example 12.10 (p.59)"
    checked: original
    note: "출처 Theorem 8.1 의 증명(p.42)은 두 기약 표현 사이의 선형사상 T 의 평균 T⁰ 를 만들어, 동형이 아니면 Schur's Lemma 4.3 으로 T⁰ = 0 이고, 같은 표현이면 Corollary 4.5 로 T⁰ = λ.Id, n.λ = tr(T⁰) = tr(T) 라 쓴다. (1)과 (2)가 이 두 단계를 진술로 둔 것이고, 평균의 합성 순서는 군에 대한 평균 항목의 것을 따른다. Lemma 11.6(p.50)은 류함수 f 와 차수 n 인 기약 표현 (ρ, V) 에서 ρ_f = Σ_{t∈G} f(t)ρ(t) 가 G-map 이고 Corollary 4.5 로 λ.Id 이며, 양변의 대각합으로 λ.n = Σ_{t∈G} f(t)χ(t) 임을 보인다. (4)가 이것이고, 기호 ρ_f 와 지표 χ 대신 합과 tr ρ(g) 를 그대로 적었다. 출처의 진술은 λ 를 (|G|/n) 과 내적의 곱으로 적고, 그 내적은 LaTeX 원본(Rep-Theory-22.tex)에서 ⟨f, χ̄⟩ 이다(PDF 를 텍스트로 옮긴 판에서는 켤레 막대가 보이지 않는다). Proposition 15.3(p.69–70)은 기약 표현 ρ 와 군대수의 중심의 원소 z = Σ α_g g 에서 ρ̃(z) = λ.I 이고 λ = Tr(ρ̃(z))/dim(ρ) 라 진술하고, 증명은 α_g = α_{sgs⁻¹} 로 ρ̃(z) 가 G-map 임을 보인 뒤 Corollary 4.5 를 쓴다. 이 항목은 군대수를 두지 않으므로 계수를 켤레 아래에서 변하지 않는 함수 f 로 적은 (4)가 이것에 해당하고, 켤레류 하나의 합인 (5)는 출처가 그 뒤(p.70)에서 ρ̃_i(c_{g_j}) = λ_{ij} I 로 쓰는 류합의 경우이다. 예시 'S₃의 2차원 기약 표현 위의 평균과 켤레류의 합' 에서 쓰는 대각합 tr ρ((1 2)) = 0, tr ρ((1 2 3)) = −1 은 Example 12.6(p.57)이 구하는 S₃ 의 2차원 지표의 값 a = 0, b = −1 과 같고, 그 기저 e₁ − e₂, e₂ − e₃ 은 Example 12.10(p.59)이 S₄ 에서 쓰는 기저와 같은 꼴이다. 류합의 스칼라 −1 과 0 은 출처의 λ_{ij} = r_j χ_i(g_j)/n_i 에 이 값을 넣은 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Problem 1.21 (p.10); 3.5절 Orthogonality of characters, Theorem 3.8 뒤의 Exercise (p.38); 3.8절 Character tables, examples (p.40)"
    checked: original
    note: "출처 Problem 1.21 (a)(p.10)는 대수 A 의 유한차원 기약 표현 V 에서 중심 Z(A) 의 원소 z 가 V 에 스칼라 χ_V(z) 배로 작용함을 보이게 하고, χ_V 를 central character 라 부른다. 군의 중심의 원소 z 는 군대수의 중심에 들므로, (6)은 이 문제를 군의 원소에 대해 진술한 것이다. Theorem 3.8 뒤의 Exercise(p.38)는 ψ_i = (dim V_i/|G|) Σ_{g∈G} χ_{V_i}(g)·g⁻¹ 가 V_j 에 항등이나 영으로 작용함을 보이게 하고, 힌트는 ψ_i 가 얽힘 사상이라 Corollary 1.17 로 스칼라이며 그 스칼라를 대각합으로 구하라고 한다. 켤레 아래에서 변하지 않는 계수 g ↦ χ_{V_i}(g⁻¹) 에 대한 (4)와 같은 발상이다. 3.8절(p.40)의 S₃ 지표표의 C₂ 행 2, 0, −1 은 예시 'S₃의 2차원 기약 표현 위의 평균과 켤레류의 합' 의 대각합과 같은 값이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Thm 8.1 합성 순서 오식 원문 대조, 경계 경우(V = {0}, 자명군) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 얽힘 사상과 표현의 동형사상, $(V, \rho) \cong (W, \rho')$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 평균 $\operatorname{Av}$는 [[averaging-over-a-group|군에 대한 평균]]의 것이다. $L(V, W)$와 그 연산, 합성, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 합 $\sum_{g \in G}$와 $\sum_{g \in C}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다(모두 $F = \mathbb{C}$로 둔 것). 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5), 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 정수배 $q \cdot z$는 덧셈군에서의 $q$배이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 자연수 $n$에 대하여 $\frac{z}{n}$은 복소수 $\iota(n)^{-1}z$이다.

다음이 성립한다. (2)–(6)에서 $(V, \rho)$가 기약 표현일 때 $n = \dim_{\mathbb{C}} V$로 쓰고, 이때 $n \ge 1$이다.

1. (동형이 아닌 두 기약 표현) $(V, \rho)$와 $(W, \rho')$이 기약 표현이고 표현으로서 동형이 아니면, 모든 $T \in L(V, W)$에서 $\operatorname{Av}(T) = o$이다.
2. (같은 기약 표현) $(V, \rho)$가 기약 표현이면, 모든 $T \in L(V, V)$에서 $(V, \rho)$와 $(V, \rho)$에 대한 평균은
   $$
   \operatorname{Av}(T) = \frac{\operatorname{tr} T}{n}\, i_V
   $$
   이다. 곧 $n \cdot \operatorname{Av}(T) = (\operatorname{tr} T)\, i_V$이다.
3. (동형인 두 기약 표현) $(V, \rho)$와 $(W, \rho')$이 기약 표현이고 $R : V \to W$가 표현의 동형사상이면, 모든 $T \in L(V, W)$에서
   $$
   \operatorname{Av}(T) = \frac{\operatorname{tr}(R^{-1} \circ T)}{n}\, R
   $$
   이다.
4. (켤레 아래에서 변하지 않는 계수의 합) $f : G \to \mathbb{C}$가 모든 $g, h \in G$에서 $f(hgh^{-1}) = f(g)$를 만족한다고 하자.
   - (i) $\sum_{g \in G} f(g)\rho(g) \in L(V, V)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다.
   - (ii) $(V, \rho)$가 기약 표현이면
     $$
     \begin{aligned}
     &n \cdot \sum_{g \in G} f(g)\rho(g) \\
     &\quad = \Bigl(\sum_{g \in G} f(g) \operatorname{tr} \rho(g)\Bigr)\, i_V
     \end{aligned}
     $$
     이다.
5. (켤레류의 합) $a \in G$이고 $C = \operatorname{cl}(a)$라 하자.
   - (i) $\sum_{g \in C} \rho(g)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이다.
   - (ii) 모든 $b \in C$에서 $\operatorname{tr} \rho(b) = \operatorname{tr} \rho(a)$이다.
   - (iii) $(V, \rho)$가 기약 표현이면
     $$
     \begin{aligned}
     &n \cdot \sum_{g \in C} \rho(g) \\
     &\quad = \bigl(|C| \cdot \operatorname{tr} \rho(a)\bigr)\, i_V
     \end{aligned}
     $$
     이다.
6. (중심의 원소) $z \in Z(G)$이고 $(V, \rho)$가 기약 표현이면, $\rho(z) = \lambda\,i_V$인 $\lambda \in \mathbb{C}$가 정확히 하나 있고 $n \cdot \lambda = \operatorname{tr} \rho(z)$이며 $\lambda \in \mu_{\operatorname{ord}(z)}$이다.
:::

:::english
Let $G$ be a finite group with identity $e$, and let $(V, \rho)$ and $(W, \rho')$ be representations of $G$. Representations and their dimensions, intertwining maps, isomorphisms of representations and $(V, \rho) \cong (W, \rho')$, irreducible representations, and the average $\operatorname{Av}$ are those of the corresponding entries. $L(V, W)$ with its operations, composition, the zero map $o$, the identity $i_V$, the trace $\operatorname{tr}$, and the sums $\sum_{g \in G}$ and $\sum_{g \in C}$ are those of the corresponding entries with $F = \mathbb{C}$. Conjugacy classes $\operatorname{cl}(a)$, the center $Z(G)$ (item (5) of the examples of subgroups), the order $\operatorname{ord}$ of an element, and $\mu_m$ are those of the corresponding entries. An integer multiple $q \cdot z$ is the $q$-fold multiple in the additive group. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers, and for a natural number $n$, $\frac{z}{n}$ is the complex number $\iota(n)^{-1}z$.

The following hold. In (2)–(6), when $(V, \rho)$ is irreducible we write $n = \dim_{\mathbb{C}} V$; then $n \ge 1$.

1. (Two non-isomorphic irreducible representations) If $(V, \rho)$ and $(W, \rho')$ are irreducible and not isomorphic, then $\operatorname{Av}(T) = o$ for every $T \in L(V, W)$.
2. (The same irreducible representation) If $(V, \rho)$ is irreducible, then for every $T \in L(V, V)$ the average with respect to $(V, \rho)$ and $(V, \rho)$ is
   $$
   \operatorname{Av}(T) = \frac{\operatorname{tr} T}{n}\, i_V,
   $$
   that is, $n \cdot \operatorname{Av}(T) = (\operatorname{tr} T)\, i_V$.
3. (Two isomorphic irreducible representations) If $(V, \rho)$ and $(W, \rho')$ are irreducible and $R : V \to W$ is an isomorphism of representations, then for every $T \in L(V, W)$
   $$
   \operatorname{Av}(T) = \frac{\operatorname{tr}(R^{-1} \circ T)}{n}\, R.
   $$
4. (Sums with conjugation-invariant coefficients) Let $f : G \to \mathbb{C}$ satisfy $f(hgh^{-1}) = f(g)$ for all $g, h \in G$.
   - (i) $\sum_{g \in G} f(g)\rho(g) \in L(V, V)$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$.
   - (ii) If $(V, \rho)$ is irreducible, then
     $$
     \begin{aligned}
     &n \cdot \sum_{g \in G} f(g)\rho(g) \\
     &\quad = \Bigl(\sum_{g \in G} f(g) \operatorname{tr} \rho(g)\Bigr)\, i_V.
     \end{aligned}
     $$
5. (Class sums) Let $a \in G$ and $C = \operatorname{cl}(a)$.
   - (i) $\sum_{g \in C} \rho(g)$ is an intertwining map from $(V, \rho)$ to $(V, \rho)$.
   - (ii) $\operatorname{tr} \rho(b) = \operatorname{tr} \rho(a)$ for every $b \in C$.
   - (iii) If $(V, \rho)$ is irreducible, then
     $$
     \begin{aligned}
     &n \cdot \sum_{g \in C} \rho(g) \\
     &\quad = \bigl(|C| \cdot \operatorname{tr} \rho(a)\bigr)\, i_V.
     \end{aligned}
     $$
6. (Central elements) If $z \in Z(G)$ and $(V, \rho)$ is irreducible, then there is exactly one $\lambda \in \mathbb{C}$ with $\rho(z) = \lambda\,i_V$, and $n \cdot \lambda = \operatorname{tr} \rho(z)$ and $\lambda \in \mu_{\operatorname{ord}(z)}$.
:::

## 직관

평균 $\operatorname{Av}(T)$는 늘 얽힘 사상입니다. 그런데 슈어 보조정리는 기약 표현 사이의 얽힘 사상을 거의 다 정해 줍니다. 동형이 아닌 두 기약 표현 사이에는 영사상뿐이고, 같은 기약 표현에서 자신으로는 스칼라배뿐입니다. 그래서 아무 선형사상 $T$를 평균하면, 동형이 아닌 두 기약 표현 사이에서는 $T$가 무엇이든 결과가 영사상이고((1)), 같은 기약 표현 위에서는 결과가 $\lambda\,i_V$ 꼴입니다. 평균은 대각합을 바꾸지 않으므로 $\lambda$는 $T$의 대각합을 차원으로 나눈 값입니다((2)).

평균을 한 번 하는 대신 $\rho(g)$들을 계수 $f(g)$로 섞어 더해도 같은 일이 일어납니다. 계수가 켤레 아래에서 변하지 않으면, 원소 $h$로 비틀어 $\rho(h) \circ \rho(g) \circ \rho(h)^{-1} = \rho(hgh^{-1})$로 바꾼 합은 항들을 다시 늘어놓은 것일 뿐이라 처음 합과 같습니다. 그래서 합은 얽힘 사상이고, 기약 표현에서는 스칼라배입니다((4)). 켤레류 하나의 원소만 더한 합((5))과, 모든 원소와 교환하는 중심의 원소 하나((6))가 그 특별한 경우입니다.

## 증명

:::idea
(1)–(3)은 평균이 얽힘 사상이라는 것에 슈어 보조정리를 쓰고 대각합으로 스칼라를 읽습니다. (4)는 켤레에 대한 합의 첨자 바꾸기로 얽힘 사상임을 보이고, 같은 방법으로 스칼라를 대각합으로 읽습니다. (5)는 켤레류 위에서 $1$, 밖에서 $0$인 계수에 (4)를 씁니다.
:::

:::hint
- 평균이 얽힘 사상이라는 것과 대각합을 바꾸지 않는다는 것은 [[averaging-over-a-group|군에 대한 평균]]의 (2), (5)입니다.
- 켤레에 대한 첨자 바꾸기는 [[sums-over-a-finite-group|유한군 위의 합]]의 (3)입니다.
- 켤레인 원소의 대각합이 같다는 것은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (4)입니다.
:::

:::proof
**쓰는 사실.** $n$이 자연수이고 $\lambda \in \mathbb{C}$이면 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (v)와 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $n \cdot \lambda = \iota(n)\lambda$이고, [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이다. 또 $L(V, V)$의 원소 $S$에서 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)에 의해 $n \cdot (\lambda S) = (n \cdot \lambda) S$이다. 기약 표현이면 $V \ne \{0_V\}$이므로 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $n \ge 1$이다.

**1의 증명.** [[averaging-over-a-group|군에 대한 평균]]의 (2)에 의해 $\operatorname{Av}(T)$는 $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상이다. [[schur-lemma|슈어 보조정리]]의 (2)에 의해 동형이 아닌 두 기약 표현 사이의 얽힘 사상은 $o$뿐이므로 $\operatorname{Av}(T) = o$이다.

**2의 증명.** 평균의 (2)에 의해 $\operatorname{Av}(T)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고, 슈어 보조정리의 (3)에 의해 $\operatorname{Av}(T) = \lambda\,i_V$이고 $n \cdot \lambda = \operatorname{tr} \operatorname{Av}(T)$인 $\lambda \in \mathbb{C}$가 있다. 평균의 (5)에 의해 $\operatorname{tr} \operatorname{Av}(T) = \operatorname{tr} T$이다. 따라서 $\iota(n)\lambda = \operatorname{tr} T$, 곧 $\lambda = \frac{\operatorname{tr} T}{n}$이고 $\operatorname{Av}(T) = \frac{\operatorname{tr} T}{n}\, i_V$이다. 쓰는 사실에 의해 $n \cdot \operatorname{Av}(T) = (n \cdot \lambda)\, i_V = (\operatorname{tr} T)\, i_V$이다.

**3의 증명.** [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (i)에 의해 $R^{-1}$은 $(W, \rho')$에서 $(V, \rho)$로의 표현의 동형사상이고, 특히 얽힘 사상이다. 평균의 (4)의 (ii)를 $S = R^{-1}$에 쓰면, $(V, \rho)$와 $(V, \rho)$에 대한 $R^{-1} \circ T$의 평균은 $R^{-1} \circ \operatorname{Av}(T)$이다. (2)에 의해 그 평균은 $c\,i_V$이다. 여기서 $c = \frac{\operatorname{tr}(R^{-1} \circ T)}{n}$이다. 따라서 $R^{-1} \circ \operatorname{Av}(T) = c\,i_V$이고, 왼쪽에 $R$를 합성하면 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (ii), (iii)에 의해 $\operatorname{Av}(T) = R \circ (c\,i_V) = c\,R$이다.

**4의 증명.** (i) $A = \sum_{g \in G} f(g)\rho(g)$로 두자. 체 위의 행렬과 선형사상의 (1)에 의해 $A \in L(V, V)$이다. $h \in G$를 고정하고, $k \in G$에서의 값이 $f(k)\rho(k)$인 함수 $F : G \to L(V, V)$를 생각한다. [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(hgh^{-1}) = \rho(h) \circ \rho(g) \circ \rho(h)^{-1}$이므로, $f$의 가정과 체 위의 행렬과 선형사상의 (2)의 (ii)에 의해 모든 $g$에서
$$
\begin{aligned}
F(hgh^{-1}) &= f(g)\,\rho(hgh^{-1}) \\
&= \rho(h) \circ F(g) \circ \rho(h)^{-1}
\end{aligned}
$$
이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (6)의 (iii)과 체 위의 행렬과 선형사상의 (2)의 (ii)에 의해 합성은 합과 스칼라배를 지나가므로 $\sum_{g \in G} F(hgh^{-1}) = \rho(h) \circ A \circ \rho(h)^{-1}$이다. [[sums-over-a-finite-group|유한군 위의 합]]의 (3)에 의해 왼쪽은 $\sum_{g \in G} F(g) = A$이다. 따라서 $\rho(h) \circ A \circ \rho(h)^{-1} = A$이고, 오른쪽에 $\rho(h)$를 합성해 $\rho(h) \circ A = A \circ \rho(h)$이다. $h$는 아무것이었으므로 $A$는 얽힘 사상이다.

(ii) 슈어 보조정리의 (3)에 의해 $A = \lambda\,i_V$이고 $n \cdot \lambda = \operatorname{tr} A$인 $\lambda$가 있다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (i)에 의해 $\operatorname{tr} A = \sum_{g \in G} f(g) \operatorname{tr} \rho(g)$이다. 쓰는 사실에 의해 $n \cdot A = (n \cdot \lambda)\, i_V = (\operatorname{tr} A)\, i_V$이다.

**5의 증명.** (ii) $b \in C$이면 [[conjugacy-class|켤레류]]의 (1)에 의해 $b$와 $a$는 켤레이므로 $b = hah^{-1}$인 $h \in G$가 있다. 군의 표현의 (1)에 의해 $\rho(b) = \rho(h) \circ \rho(a) \circ \rho(h)^{-1}$이고, $\rho(h)$는 동형사상이므로 대각합의 (4)에 의해 $\operatorname{tr} \rho(b) = \operatorname{tr} \rho(a)$이다.

(i), (iii) $f : G \to \mathbb{C}$를 $g \in C$에서 $1$, $g \notin C$에서 $0$인 함수라 하자. $g, h \in G$이면 켤레류의 (1)에 의해 $hgh^{-1}$과 $g$는 같은 켤레류에 들므로, $hgh^{-1} \in C$인 것은 정확히 $g \in C$일 때이고 $f(hgh^{-1}) = f(g)$이다. $g \notin C$이면 $f(g)\rho(g) = 0\rho(g) = o$이고 $g \in C$이면 $f(g)\rho(g) = \rho(g)$이므로, 합의 (7)의 (iii)에 의해 $\sum_{g \in G} f(g)\rho(g) = \sum_{g \in C} \rho(g)$이다. (4)의 (i)에 의해 이것은 얽힘 사상이다. 같은 이유로 $\sum_{g \in G} f(g) \operatorname{tr} \rho(g) = \sum_{g \in C} \operatorname{tr} \rho(g)$이고, (ii)에 의해 이 합의 항은 모두 $\operatorname{tr} \rho(a)$이므로 합의 (4)의 (iii)에 의해 $|C| \cdot \operatorname{tr} \rho(a)$이다. (4)의 (ii)에 넣으면 (iii)이 나온다.

**6의 증명.** $z \in Z(G)$이면 모든 $g$에서 $zg = gz$이므로 군의 표현의 (1)에 의해 $\rho(z) \circ \rho(g) = \rho(zg) = \rho(gz) = \rho(g) \circ \rho(z)$이다. 곧 $\rho(z)$는 $(V, \rho)$에서 $(V, \rho)$로의 얽힘 사상이고, 슈어 보조정리의 (3)에 의해 $\rho(z) = \lambda\,i_V$이고 $n \cdot \lambda = \operatorname{tr} \rho(z)$인 $\lambda$가 정확히 하나 있다. $m = \operatorname{ord}(z)$라 하자. $k$에 대한 귀납법으로 모든 자연수 $k$에서 $\rho(z)^k = \lambda^k\,i_V$이다($k = 1$이면 그대로이고, $\rho(z)^{k+1} = \rho(z)^k \circ \rho(z) = (\lambda^k\,i_V) \circ (\lambda\,i_V) = \lambda^{k+1}\,i_V$). 군의 표현의 (1)에 의해 $\rho(z)^m = i_V$이므로 $\lambda^m\,i_V = i_V$이고, $v \ne 0_V$인 $v$에서 $(\lambda^m - 1)v = 0_V$이므로 체 위의 벡터공간의 (1)의 (ii), (iv)에 의해 $\lambda^m = 1$, 곧 $\lambda \in \mu_m$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 2차원 기약 표현 위의 평균과 켤레류의 합]
$G = S_3$이 $\{1, 2, 3\}$ 위의 순열 표현 $\rho_X(\sigma)e_k = e_{\sigma(k)}$로 $\mathbb{C}^3$에 작용하고, $V = \{(a, b, c) \in \mathbb{C}^3 : a + b + c = 0\}$을 그 $G$-불변 부분공간([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (2)), $\rho = (\rho_X)_V$라 합시다. 기저 $\mathcal{B} = b_1, b_2$($b_1 = e_1 - e_2$, $b_2 = e_2 - e_3$)에 관한 행렬은
$$
\begin{aligned}
[\rho((1\ 2))]_{\mathcal{B}} &= \begin{pmatrix} -1 & 1 \\ 0 & 1 \end{pmatrix}, \\
[\rho((2\ 3))]_{\mathcal{B}} &= \begin{pmatrix} 1 & 0 \\ 1 & -1 \end{pmatrix}, \\
[\rho((1\ 3))]_{\mathcal{B}} &= \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}, \\
[\rho((1\ 2\ 3))]_{\mathcal{B}} &= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}, \\
[\rho((1\ 3\ 2))]_{\mathcal{B}} &= \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix}
\end{aligned}
$$
이고, 항등치환은 단위행렬입니다. 첫 행렬의 고유벡터는 $(1, 0)$과 $(1, 2)$의 $0$이 아닌 배수뿐인데 둘째 행렬은 이 둘을 $(1, 1)$과 $(1, -1)$로 보내므로, 공통 고유벡터가 없고 $V$는 $2$차원 기약 표현입니다([[subrepresentation|부분표현]]의 (9)).

- 평균: 기저에 관한 행렬이 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$인 $T$의 평균을 여섯 항으로 계산하면 행렬이 $\begin{pmatrix} 1/2 & 0 \\ 0 & 1/2 \end{pmatrix}$이고, $\operatorname{tr} T = 1$, $n = 2$이므로 (2)와 맞습니다. 행렬이 $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$인 $T$의 평균은 영사상이고, 대각합이 $0$이므로 역시 (2)와 맞습니다.
- 켤레류의 합: 세 호환의 행렬을 더하면 영행렬이고, 호환의 대각합이 $0$이므로 (5)의 (iii)의 오른쪽 $3 \cdot 0$과 맞습니다. 두 $3$-순환치환의 행렬을 더하면 $-I_2$이고, $\operatorname{tr} \rho((1\ 2\ 3)) = -1$이므로 $2 \cdot (-I_2) = (2 \cdot (-1))\, I_2$로 (5)의 (iii)과 맞습니다.
:::

:::example[아벨군의 원소는 모두 중심에 든다]
$G$가 아벨군이면 $Z(G) = G$이므로 (6)에 의해 기약 표현 $(V, \rho)$에서 모든 $\rho(g)$가 스칼라배이고, 그 스칼라는 $1$ 의 $\operatorname{ord}(g)$제곱근입니다. 예를 들어 $\mathbb{Z}_4$의 $1$차원 표현 $\rho([j]) = \omega_4^{j}\,i_{\mathbb{C}^1}$([[representation-examples|표현의 예]]의 (4)에서 $n = 4$, $k = 1$)에서 $\rho([1])$의 스칼라는 $\omega_4$이고, $\operatorname{ord}([1]) = 4$이며 $\omega_4 \in \mu_4$입니다([[roots-of-unity|1 의 거듭제곱근]]의 (2)).
:::

:::counterexample[ℤ₂의 정칙 표현에서 스칼라배가 아닌 평균]
$\mathbb{Z}_2$의 정칙 표현에서 $\mathbb{C}^{\mathbb{Z}_2}$의 원소를 $(a, b)$로 적고 $S(a, b) = (b, a)$를 $\rho([1])$이라 합시다. $T(a, b) = (b, 0)$이면 $S \circ T \circ S$는 $(a, b)$를 $(0, a)$로 보내므로
$$
\begin{aligned}
\operatorname{Av}(T)(a, b) &= \frac{1}{2}\bigl((b, 0) + (0, a)\bigr) \\
&= \frac{1}{2}(b, a)
\end{aligned}
$$
입니다. 곧 $\operatorname{Av}(T) = \frac{1}{2}S$이고 스칼라배가 아닙니다. $\operatorname{tr} T = 0$이므로 (2)의 식대로라면 영사상이어야 하지만, 정칙 표현은 기약 표현이 아니어서([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (5)의 (ii)) (2)의 가정이 빠진 경우입니다.
:::

## 확인 질문

:::check[$(V, \rho)$가 $1$차원 표현이면 (2)는 무엇을 말하는가?]
$1$차원 표현은 기약 표현이고([[irreducible-representation|기약 표현]]의 (1)), $L(V, V)$의 원소는 모두 $t\,i_V$ 꼴이며 얽힘 사상입니다. 그래서 평균의 (3)에 의해 $\operatorname{Av}(T) = T$이고, (2)의 오른쪽도 $\operatorname{tr}(t\,i_V) = t$이므로 $t\,i_V = T$입니다. 두 쪽이 같은 말입니다.
:::

:::check[(5)에서 $C = \{e\}$이면 무엇이 되는가?]
$\operatorname{cl}(e) = \{e\}$이고 $\rho(e) = i_V$이므로 (5)의 (iii)은 $n \cdot i_V = (1 \cdot \operatorname{tr} i_V)\, i_V$, 곧 $\operatorname{tr} i_V = n \cdot 1$이라는 대각합의 성질과 같습니다.
:::

:::check[(4)에서 $f$가 늘 $1$인 함수이면 무엇이 되는가?]
$\sum_{g \in G} \rho(g)$는 $|G|$배의 $P_\rho$([[averaging-over-a-group|군에 대한 평균]]의 정의)이고, (4)의 (ii)는 기약 표현에서 $n \cdot \sum_{g \in G} \rho(g) = \bigl(\sum_{g \in G} \operatorname{tr} \rho(g)\bigr)\, i_V$라는 것입니다. 기약 표현의 $V^G$는 $\{0_V\}$이거나, $V$가 $1$차원 자명한 표현일 때 $V$ 자신이므로([[irreducible-representation|기약 표현]]의 (4)), 평균의 (6)의 (ii)에 의해 $P_\rho$는 영사상이거나 $i_V$이고, 그 (iv)에 의해 오른쪽의 합 $\sum_{g \in G} \operatorname{tr} \rho(g)$는 앞의 경우 $0$, 뒤의 경우 $|G| \cdot 1$입니다.
:::
