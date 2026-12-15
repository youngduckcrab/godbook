---
title: 기약 지표는 류함수 공간을 펼친다
title_en: Irreducible Characters Span the Class Functions
aliases: [기약 지표는 류함수의 정규직교 기저, 기약 표현의 개수는 켤레류의 개수, 지표 이론의 기본 정리, irreducible characters form an orthonormal basis of class functions, number of irreducible representations equals number of conjugacy classes]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 류함수가 모든 기약 지표와 직교하면 영함수이다. 그래서 기약 지표들은 류함수 전체의 정규직교 기저이고, 모든 류함수는 기약 지표와의 내적을 계수로 하는 일차결합이다. 특히 기약 지표의 개수는 켤레류의 개수와 같다. 두 표현이 동형인 것은 기약 성분의 개수가 모두 같을 때이고, 두 원소가 켤레인 것은 모든 기약 지표의 값이 같을 때이다.
requires: [group, intertwining-map, complex-field, complex-conjugate, complex-finite-sum, complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, vector-space-over-a-field, span-and-independence-over-a-field, finite-set, subset-of-finite-set, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, conjugacy-class, symmetric-group, sign-of-a-permutation, order-of-symmetric-group, modules-vector-spaces-and-abelian-groups, internal-direct-sum-of-submodules, representation-of-a-group, representation-examples, subrepresentation, irreducible-representation, complete-reducibility, schur-lemma-consequences, permutation-representation, permutation-representation-splits, character-of-a-representation, class-function, character-of-inverse, character-of-permutation-representation, multiplicity-of-irreducible-representation, character-determines-representation, irreducibility-criterion, irreducible-characters]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.2절 The Number of Irreducible Representations, Theorem 11.4, Proposition 11.5, Lemma 11.6 (p.50); 11.4절 Exercises on Character Table, Exercise 11.20, Exercise 11.21 (p.52); 12장 Examples, Proposition 12.1 (p.55), 12.1절, Theorem 12.2 의 증명 (p.56), 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "출처 Theorem 11.4(Main Theorem, p.50)는 기약 표현의 개수(동형인 것을 하나로 셈)가 켤레류의 개수와 같다고 진술하고, Proposition 11.5(p.50)는 기약 지표가 류함수 공간의 정규직교 기저라고 진술한다. (3)과 (2)가 이것이다. 출처의 증명은 Lemma 11.6(ρ_f = Σ f(t)ρ(t) = (|G|/n)⟨f, χ̄⟩ Id)을 쓰고, ⟨f, χ_i⟩ = 0 에서 ⟨f, χ̄_i⟩ = 0 을 끌어낸다. 이 단계는 χ̄_i 도 기약 지표라는 것(Exercise 10.7, 쌍대 표현)에 기댄다. 이 항목은 쌍대 표현을 쓰지 않으려고 f 대신 그 켤레 f̄ 의 계수로 Σ f̄(g)ρ(g) 를 만들어 이 단계를 거치지 않는다. 기약 표현이 아닌 표현으로 넓히는 단계와 정칙 표현의 e 에서의 값으로 f = 0 을 얻는 마지막 단계는 출처와 같다. Exercise 11.20(p.52)은 두 원소가 켤레인 것이 정확히 모든 (기약) 지표의 값이 같을 때라는 문제이고, 힌트는 켤레류마다 1 인 류함수와 기약 지표의 생성이다. (6)이 이것이고 증명의 길도 같다. Exercise 11.21(p.52)은 g 와 g⁻¹ 이 켤레인 원소의 류와 실수 값만 갖는 기약 지표의 개수가 같다는 문제이다. 확인 질문 '$g \\in G$에서 모든 기약 지표의 값이 실수인 것은 언제인가?'는 같은 실수성을 원소 하나에서 묻는다. 12장 Proposition 12.1 (1), (5)(p.55)가 (3)과 (2)를 요약에 다시 적는다. 예시 'S₃의 기약 지표는 셋이 전부이다'는 Example 12.6(p.57)과 같은 대상이다. 확인 질문 '$G$가 아벨군이면 $\\operatorname{Irr}(G)$의 원소는 몇 개인가?'의 답 |G| 는 Theorem 12.2 의 증명(p.56)이 아벨군에서 h = |G| 로 쓰는 것과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.2절 Characters, Theorem 3.5, Corollary 3.6 (p.34); 3.3절 Examples, 첫째·둘째 예 (p.35)"
    checked: original
    note: "출처 Theorem 3.5(p.34)는 표수가 |G| 를 나누지 않으면 기약 표현의 지표가 류함수 공간 F_c(G, k) 의 기저를 이룬다고 진술하고, Corollary 3.6(p.34)은 기약 표현의 동형류의 개수가 켤레류의 개수와 같다고 진술한다. 출처의 증명은 군대수 k[G] 가 반단순이라는 것과 (A/[A, A])* 의 기저로 한다. 이 항목은 군대수를 쓰지 않고 슈어 보조정리의 따름과 정칙 표현으로 증명한다. 3.3절의 첫 예(p.35)는 유한 아벨군에서 원소마다 켤레류이므로 기약 표현의 개수가 |G| 라고 적는다. 확인 질문 '$G$가 아벨군이면 $\\operatorname{Irr}(G)$의 원소는 몇 개인가?'와 같은 결론이다. 3.3절의 둘째 예(p.35)는 S₃ 의 켤레류가 셋이므로 기약 표현이 셋이라고 적는다. 예시 'S₃의 기약 지표는 셋이 전부이다'와 같은 대상·같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현은 [[representation-of-a-group|군의 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 류함수, 내적 $\langle \cdot, \cdot \rangle_G$, 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], 켤레류 $\operatorname{cl}(g)$는 [[conjugacy-class|켤레류]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]]의 것이다. $\mathbb{C}^G$와 그 영벡터는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 합 $\sum_{\chi \in \operatorname{Irr}(G)}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $G$ 위의 류함수 전체는 류함수와 그 내적의 (4)의 내적으로 복소 내적공간으로 본다.

다음이 성립한다.

1. (모든 기약 지표와 직교하는 류함수) $f$가 $G$ 위의 류함수이고 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle f, \chi \rangle_G = 0$이면 $f$는 $\mathbb{C}^G$의 영벡터이다.
2. (류함수의 전개) $G$ 위의 모든 류함수 $f$는
   $$
   f = \sum_{\chi \in \operatorname{Irr}(G)} \langle f, \chi \rangle_G\, \chi
   $$
   이다. 거꾸로 $c : \operatorname{Irr}(G) \to \mathbb{C}$이고 $f = \sum_{\chi \in \operatorname{Irr}(G)} c(\chi)\,\chi$이면 모든 $\chi \in \operatorname{Irr}(G)$에서 $c(\chi) = \langle f, \chi \rangle_G$이다. $r = |\operatorname{Irr}(G)|$이고 $h : \{1, \dots, r\} \to \operatorname{Irr}(G)$가 전단사이면, 열 $h(1), \dots, h(r)$은 $G$ 위의 류함수 전체의 정규직교 기저이다.
3. (개수) $|\operatorname{Irr}(G)| = |\mathcal{K}|$이다.
4. (찾은 것이 전부일 판정) $A \subseteq \operatorname{Irr}(G)$이고 $|A| = |\mathcal{K}|$이면 $A = \operatorname{Irr}(G)$이다.
5. (표현의 판정) $(V, \rho)$와 $(W, \rho')$이 $G$의 표현이면 다음 셋은 서로 같다.
   - (i) $(V, \rho) \cong (W, \rho')$이다.
   - (ii) 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle \chi_V, \chi \rangle_G = \langle \chi_W, \chi \rangle_G$이다.
   - (iii) $G$의 모든 기약 표현 $(U, \sigma)$에서, $(V, \rho)$에서 $(U, \sigma)$의 기약 성분의 개수와 $(W, \rho')$에서 $(U, \sigma)$의 기약 성분의 개수가 같다.
6. (켤레의 판정) $g, h \in G$이면, $h \in \operatorname{cl}(g)$인 것은 정확히 모든 $\chi \in \operatorname{Irr}(G)$에서 $\chi(h) = \chi(g)$일 때이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, isomorphism $\cong$ of representations, irreducible representations, the character $\chi_V$, class functions, the inner product $\langle \cdot, \cdot \rangle_G$, the set $\mathcal{K}$ of conjugacy classes, the conjugacy class $\operatorname{cl}(g)$, multiplicities and $\operatorname{Irr}(G)$ are those of the corresponding entries. $\mathbb{C}^G$ and its zero vector, orthonormal bases and sums $\sum_{\chi \in \operatorname{Irr}(G)}$ are those of the corresponding entries. The class functions on $G$ form a complex inner product space with the inner product of (4) of the entry on class functions.

The following hold.

1. (A class function orthogonal to all irreducible characters) If $f$ is a class function on $G$ and $\langle f, \chi \rangle_G = 0$ for every $\chi \in \operatorname{Irr}(G)$, then $f$ is the zero vector of $\mathbb{C}^G$.
2. (Expansion of class functions) Every class function $f$ on $G$ satisfies
   $$
   f = \sum_{\chi \in \operatorname{Irr}(G)} \langle f, \chi \rangle_G\, \chi.
   $$
   Conversely, if $c : \operatorname{Irr}(G) \to \mathbb{C}$ and $f = \sum_{\chi \in \operatorname{Irr}(G)} c(\chi)\,\chi$, then $c(\chi) = \langle f, \chi \rangle_G$ for every $\chi \in \operatorname{Irr}(G)$. If $r = |\operatorname{Irr}(G)|$ and $h : \{1, \dots, r\} \to \operatorname{Irr}(G)$ is a bijection, then the list $h(1), \dots, h(r)$ is an orthonormal basis of the space of class functions on $G$.
3. (Number) $|\operatorname{Irr}(G)| = |\mathcal{K}|$.
4. (A test that all have been found) If $A \subseteq \operatorname{Irr}(G)$ and $|A| = |\mathcal{K}|$, then $A = \operatorname{Irr}(G)$.
5. (Test for representations) If $(V, \rho)$ and $(W, \rho')$ are representations of $G$, the following three are equivalent.
   - (i) $(V, \rho) \cong (W, \rho')$.
   - (ii) $\langle \chi_V, \chi \rangle_G = \langle \chi_W, \chi \rangle_G$ for every $\chi \in \operatorname{Irr}(G)$.
   - (iii) For every irreducible representation $(U, \sigma)$ of $G$, the multiplicity of $(U, \sigma)$ in $(V, \rho)$ equals the multiplicity of $(U, \sigma)$ in $(W, \rho')$.
6. (Test for conjugacy) If $g, h \in G$, then $h \in \operatorname{cl}(g)$ exactly when $\chi(h) = \chi(g)$ for every $\chi \in \operatorname{Irr}(G)$.
:::

## 직관

[[irreducible-characters|기약 지표 전체]]의 원소들은 류함수의 공간 안에서 정규직교이므로, 남은 질문은 "빠진 방향이 있는가"입니다. 빠진 방향이 있다면 모든 기약 지표와 직교하는 영이 아닌 류함수 $f$가 있을 것입니다. (1)은 그런 $f$가 없다고 말합니다.

그 이유는 $f$를 표현에 "먹여" 보는 데 있습니다. 표현마다 $\overline{f(g)}$를 계수로 $\rho(g)$들을 더한 사상을 만들면, $f$가 류함수이므로 이 사상은 얽힘 사상이고, 기약 표현에서는 [[schur-lemma-consequences|슈어 보조정리의 따름]]에 의해 스칼라배인데, 그 스칼라는 $f$와 지표의 내적이라 $0$입니다. 모든 표현은 기약 표현으로 나뉘므로 이 사상은 모든 표현에서 $0$입니다. 정칙 표현에서 이 사상이 항등원 자리의 함수 $e_e$를 보내는 곳이 바로 $\overline{f}$ 자신이므로 $f = 0$입니다.

기저가 되면 원소의 개수는 차원과 같으므로, 기약 지표의 개수는 켤레류의 개수입니다. 이것은 기약 지표를 찾을 때의 멈춤 신호가 됩니다. 켤레류의 개수만큼 서로 다른 기약 지표를 찾았다면 그것이 전부입니다.

## 증명

:::idea
모든 표현 $(V, \rho)$에서 $T_V = \sum_{g} \overline{f(g)}\,\rho(g)$를 생각합니다. 기약이면 [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (4)의 (ii)에 의해 $T_V$는 $\langle f, \chi_V \rangle_G$의 켤레에 비례하는 스칼라배이므로 $0$이고, 정칙 표현을 기약 조각으로 나누면 정칙 표현에서도 $0$입니다. 그런데 정칙 표현에서 $T e_e = \overline{f}$입니다.
:::

:::hint
- $\overline{f}$, 곧 $g$에서의 값이 $\overline{f(g)}$인 함수도 류함수입니다. 슈어 보조정리의 따름의 (4)를 이 함수에 씁니다.
- (2)는 $f$에서 $\sum_\chi \langle f, \chi \rangle_G \chi$를 뺀 것이 모든 기약 지표와 직교한다는 것을 보이고 (1)을 씁니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리킨다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$와 류함수 전체 $\mathcal{U}$ 위의 복소 내적이고, 같은 항목의 (1)에 의해 $\mathcal{U}$는 $\mathbb{C}^G$의 부분공간이다. [[irreducible-characters|기약 지표 전체]]의 (1), (3)에 의해 $\operatorname{Irr}(G)$는 $\mathcal{U}$에 포함되는 유한집합이다.

**1의 증명.** $f$가 (1)의 가정을 만족한다고 하자. $\overline{f} \in \mathbb{C}^G$를 $g$에서의 값이 $\overline{f(g)}$인 함수로 둔다. 모든 $g, h$에서 $\overline{f}(hgh^{-1}) = \overline{f(hgh^{-1})} = \overline{f(g)}$이다. $G$의 표현 $(V, \rho)$마다
$$
T_V = \sum_{g \in G} \overline{f(g)}\,\rho(g) \in L(V, V)
$$
로 둔다.

*기약 표현.* $(V, \rho)$가 기약 표현이고 $n = \dim_{\mathbb{C}} V$라 하자. [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (4)의 (ii)를 함수 $\overline{f}$에 쓰면 $n \cdot T_V = s\,i_V$이고, 여기서 $s = \sum_{g \in G} \overline{f(g)}\,\chi_V(g)$이다. [[complex-conjugate|켤레복소수]]의 (6)에 의해 켤레를 취하는 함수는 환 동형사상이므로 합의 (5)의 (i)에 의해 합의 켤레는 켤레의 합이고, 켤레복소수의 (2)의 곱의 켤레와 (1)의 $\overline{\overline{z}} = z$, 류함수와 그 내적의 내적의 정의 $\langle f_1, f_2 \rangle_G = \frac{1}{|G|}\sum_{g} f_1(g)\overline{f_2(g)}$에 의해
$$
\begin{aligned}
\overline{s} &= \sum_{g \in G} f(g)\,\overline{\chi_V(g)} \\
&= \iota(|G|)\,\langle f, \chi_V \rangle_G
\end{aligned}
$$
이다. $\chi_V \in \operatorname{Irr}(G)$이므로 가정에 의해 $\langle f, \chi_V \rangle_G = 0$이고, 따라서 $\overline{s} = 0$, $s = \overline{\overline{s}} = 0$이다. 그러므로 $n \cdot T_V = o$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)와 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $n \cdot T_V = \iota(n)\,T_V$이고, 기약 표현이므로 $n \ge 1$이어서 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이다. 체 위의 벡터공간의 (1)의 (ii)에 의해 $T_V = o$이다.

*정칙 표현.* 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$([[permutation-representation|순열 표현과 정칙 표현]]의 (5))에서 $T = T_{\mathbb{C}^G}$로 쓰자. [[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 $\mathbb{C}^G$는 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$의 내부 직합이다. $w \in W_i$이면 합의 (6)의 (iii)과 [[subrepresentation|부분표현]]의 정의($\rho_{W_i}(g)w = \rho_{\mathrm{reg}}(g)w$)에 의해
$$
T w = \sum_{g \in G} \overline{f(g)}\,\rho_{W_i}(g) w = T_{W_i} w
$$
이고, 기약 표현 $(W_i, \rho_{W_i})$에 앞 단락을 쓰면 $T_{W_i} = o$이므로 $Tw = 0$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (2)의 (i)에 의해 모든 $v \in \mathbb{C}^G$는 $w_i \in W_i$의 합 $v = \sum_{i=1}^{k} w_i$이고, $T$가 선형이므로 $Tv = \sum_{i=1}^{k} T w_i = 0$이다. 곧 $T = o$이다.

한편 순열 표현과 정칙 표현의 (5)에 의해 $\rho_{\mathrm{reg}}(g)e_e = e_{ge} = e_g$이므로, 합의 (6)의 (iii)과 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (3)에 의해
$$
T e_e = \sum_{g \in G} \overline{f(g)}\,e_g = \overline{f}
$$
이다. $T = o$이므로 $\overline{f}$는 영벡터이고, 모든 $g$에서 $\overline{f(g)} = 0$이다. 켤레복소수의 (1)과 (2)에 의해 $f(g) = \overline{\overline{f(g)}} = \overline{0} = 0$이므로 $f$는 영벡터이다.

**2의 증명.** $r = |\operatorname{Irr}(G)|$로 두고 전단사 $h : \{1, \dots, r\} \to \operatorname{Irr}(G)$를 잡는다. 기약 지표 전체의 (3)에 의해 $h(1), \dots, h(r)$은 정규직교 열이다. $f \in \mathcal{U}$에 대하여 $x = \sum_{s=1}^{r} \langle f, h(s) \rangle_G\, h(s)$로 두면, 합의 정의에 의해 $x = \sum_{\chi \in \operatorname{Irr}(G)} \langle f, \chi \rangle_G\, \chi$이고 $x \in \mathcal{U}$이다. [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (7)에 의해 모든 $t$에서 $\langle x, h(t) \rangle_G = \langle f, h(t) \rangle_G$이다. 따라서 $f - x \in \mathcal{U}$는 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (2)에 의해 모든 $h(t)$, 곧 모든 $\chi \in \operatorname{Irr}(G)$와 직교하고, (1)에 의해 $f = x$이다. 이것이 첫 등식이다.

거꾸로 $f = \sum_{\chi} c(\chi)\,\chi$이면 합의 정의에 의해 $f = \sum_{s=1}^{r} c(h(s))\,h(s)$이고, 직교하는 열의 (7)에 의해 모든 $t$에서 $c(h(t)) = \langle f, h(t) \rangle_G$이다. $h$는 전사이므로 모든 $\chi$에서 $c(\chi) = \langle f, \chi \rangle_G$이다.

첫 등식에 의해 모든 $f \in \mathcal{U}$는 $h(1), \dots, h(r)$의 일차결합이므로 이 열은 $\mathcal{U}$를 생성한다. 모든 항이 $\mathcal{U}$에 들므로 직교하는 열의 (12)에 의해 $\mathcal{U}$에서도 정규직교 열이고, [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 (1)의 마지막 문장에 의해 $\mathcal{U}$의 정규직교 기저이다.

**3의 증명.** 류함수와 그 내적의 (2)에 의해 $\dim_{\mathbb{C}} \mathcal{U} = |\mathcal{K}|$이고, (2)의 기저의 길이는 $r$이므로 정규직교 기저의 (1)에 의해 $r = |\mathcal{K}|$이다.

**4의 증명.** (3)에 의해 $\operatorname{Irr}(G)$는 원소가 $|\mathcal{K}|$개인 유한집합이고, $A$는 그 부분집합으로 원소가 $|\mathcal{K}|$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $A = \operatorname{Irr}(G)$이다.

**5의 증명.** (i)이면 [[character-of-a-representation|표현의 지표]]의 (3)에 의해 $\chi_V = \chi_W$이므로 (ii)가 성립한다. (ii)를 가정하고 $f = \chi_V - \chi_W$로 두자. 류함수와 그 내적의 (1)에 의해 $f \in \mathcal{U}$이고, 복소 내적과 복소 내적공간의 (2)에 의해 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle f, \chi \rangle_G = 0$이다. (1)에 의해 $f$는 영벡터, 곧 $\chi_V = \chi_W$이고, [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 (i)이 성립한다.

(ii)와 (iii)이 같음을 보이자. 기약 표현 $(U, \sigma)$에 대하여 두 기약 성분의 개수를 $m$, $m'$이라 하면 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)에 의해 $\langle \chi_V, \chi_U \rangle_G = \iota(m)$, $\langle \chi_W, \chi_U \rangle_G = \iota(m')$이고, $\iota$가 단사이므로 $m = m'$인 것은 정확히 두 내적이 같을 때이다. $\operatorname{Irr}(G)$의 원소는 모두 어떤 기약 표현의 지표이고 기약 표현의 지표는 모두 $\operatorname{Irr}(G)$의 원소이므로, (ii)와 (iii)은 같은 것을 말한다.

**6의 증명.** $h \in \operatorname{cl}(g)$이면 $\operatorname{Irr}(G)$의 원소는 류함수이므로 류함수와 그 내적의 (1)에 의해 $\chi(h) = \chi(g)$이다. 거꾸로 모든 $\chi$에서 $\chi(h) = \chi(g)$라 하자. $C = \operatorname{cl}(g)$로 두고 $F = \sum_{x \in C} e_x$로 두면, 류함수와 그 내적의 (3)에 의해 $F$는 $C$의 원소에서 $1$, 나머지에서 $0$인 류함수이다. (2)와 유한집합 위의 함수 공간의 (2)에 의해
$$
\begin{aligned}
F(h) &= \sum_{\chi \in \operatorname{Irr}(G)} \langle F, \chi \rangle_G\, \chi(h) \\
&= \sum_{\chi \in \operatorname{Irr}(G)} \langle F, \chi \rangle_G\, \chi(g) = F(g)
\end{aligned}
$$
이다. [[conjugacy-class|켤레류]]의 (1)에 의해 $g \in C$이므로 $F(g) = 1$이고, 따라서 $F(h) = 1$, 곧 $h \in C$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 기약 지표는 셋이 전부이다]
$G = S_3$이라 합시다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6$이고, 원소는 항등치환 $e$, 호환 셋, 길이 $3$인 순환치환 둘입니다. [[conjugacy-class|켤레류]]의 (6)에 의해 호환 셋은 한 켤레류이고 길이 $3$인 순환치환 둘도 한 켤레류이며, (3)에 의해 $\operatorname{cl}(e) = \{e\}$입니다. 따라서 $|\mathcal{K}| = 3$입니다.

세 기약 지표를 찾습니다. $u_G \in \operatorname{Irr}(G)$이고([[irreducible-characters|기약 지표 전체]]의 (1)), 부호 표현([[representation-examples|표현의 예]]의 (3))은 $1$차원이라 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약이므로 그 지표 $\operatorname{sgn}$도 $\operatorname{Irr}(G)$의 원소입니다. 순열 표현 $\mathbb{C}^3$의 합이 $0$인 부분 $(\mathbb{C}^3)_0$([[permutation-representation-splits|순열 표현의 분해]]의 (3))의 지표는 [[character-of-permutation-representation|순열 표현의 지표]]의 (2)와 표현의 지표의 (4)의 (i), (5)의 (ii)에 의해 (고정점의 개수) $- 1$이고, 세 켤레류에서 $2$, $0$, $-1$입니다. 그 자기 자신과의 내적은 $\tfrac{1}{6}(4 + 3 \cdot 0 + 2 \cdot 1) = 1$이므로 [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 기약이고, 이 지표를 $\chi_2$라 하면 $\chi_2 \in \operatorname{Irr}(G)$입니다.

$u_G$와 $\operatorname{sgn}$은 호환에서 $1$, $-1$로 다르고([[sign-of-a-permutation|치환의 부호]]의 (4)), $\chi_2(e) = 2$는 다른 둘의 $e$에서의 값 $1$과 다르므로 세 함수는 서로 다릅니다. (4)에 의해 $\operatorname{Irr}(S_3) = \{u_G, \operatorname{sgn}, \chi_2\}$입니다.

이제 (2)로 호환 셋에서 $1$, 나머지에서 $0$인 류함수 $f$를 펴 봅시다. 류함수와 그 내적의 (5)로 계산하면 $\langle f, u_G \rangle_G = \tfrac{3}{6} = \tfrac{1}{2}$, $\langle f, \operatorname{sgn} \rangle_G = -\tfrac{1}{2}$, $\langle f, \chi_2 \rangle_G = 0$이므로
$$
f = \tfrac{1}{2}\,u_G - \tfrac{1}{2}\,\operatorname{sgn}
$$
입니다. 실제로 오른쪽은 $e$에서 $0$, 호환에서 $1$, 길이 $3$인 순환치환에서 $0$입니다.
:::

:::counterexample[류함수가 아닌 함수는 기약 지표의 일차결합이 아니다]
(2)는 류함수에 대한 진술입니다. 기약 지표는 모두 류함수이고 류함수 전체는 부분공간이므로([[class-function|류함수와 그 내적]]의 (1)), 기약 지표의 일차결합은 모두 류함수입니다. 그래서 류함수가 아닌 함수는 그렇게 쓸 수 없습니다. 예컨대 $G = S_3$에서 $e_{(1\ 2)}$는 $(1\ 2)$에서 $1$이지만 그것과 켤레인 $(1\ 3)$에서 $0$이므로 류함수가 아니고, 따라서 $\operatorname{Irr}(S_3)$의 원소들의 일차결합이 아닙니다. $\mathbb{C}^{S_3}$는 $6$차원인데 $\operatorname{Irr}(S_3)$는 원소가 $3$개뿐이라는 것과도 맞습니다.
:::

## 확인 질문

:::check[$G$가 아벨군이면 $\operatorname{Irr}(G)$의 원소는 몇 개인가?]
[[conjugacy-class|켤레류]]의 (3)에 의해 아벨군의 켤레류는 모두 원소가 하나이므로 $|\mathcal{K}| = |G|$이고, (3)에 의해 $|\operatorname{Irr}(G)| = |G|$입니다.
:::

:::check[$g \in G$에서 모든 기약 지표의 값이 실수인 것은 언제인가?]
정확히 $g^{-1} \in \operatorname{cl}(g)$일 때입니다. [[character-of-inverse|역원에서의 지표]]의 (1)에 의해 $\chi(g^{-1}) = \overline{\chi(g)}$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\chi(g)$가 실수인 것은 정확히 $\overline{\chi(g)} = \chi(g)$일 때이므로, 모든 기약 지표의 값이 $g$에서 실수인 것은 모든 $\chi$에서 $\chi(g^{-1}) = \chi(g)$인 것과 같습니다. (6)에 의해 이것은 $g^{-1} \in \operatorname{cl}(g)$와 같습니다.
:::
