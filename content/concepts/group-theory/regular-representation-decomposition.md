---
title: 정칙 표현의 분해
title_en: Decomposition of the Regular Representation
aliases: [정칙 표현은 모든 기약 표현을 차원만큼 품는다, 차원의 제곱의 합은 군의 위수, sum of squares of dimensions, regular representation contains every irreducible]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 정칙 표현에서 각 기약 표현의 기약 성분의 개수는 그 차원과 같다. 그래서 모든 기약 표현은 정칙 표현의 부분표현과 동형이고, 기약 지표들의 항등원에서의 값의 제곱의 합, 곧 기약 표현의 차원의 제곱의 합은 군의 원소의 개수와 같다. 이 등식은 찾은 기약 지표가 전부인지 판정하는 데 쓴다.
requires: [group, basis-extension-over-a-field, complex-field, complex-conjugate, complex-finite-sum, finite-set, subset-of-finite-set, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, integers-modulo-n, roots-of-unity, symmetric-group, sign-of-a-permutation, order-of-symmetric-group, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, complete-reducibility, permutation-representation, permutation-representation-splits, character-of-a-representation, class-function, character-of-permutation-representation, multiplicity-of-irreducible-representation, irreducibility-criterion, irreducible-characters, characters-span-class-functions]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.1절 Regular Representation, Exercise 11.1, Theorem 11.2, Exercise 11.3 (p.49); 12장 Examples, Proposition 12.1 (p.55), 12.2절, Example 12.6 (p.57), Example 12.10 (p.59–60)"
    checked: original
    note: "출처 Exercise 11.1(p.49)은 정칙 표현의 지표가 1 에서 |G|, 나머지에서 0 이라는 것이다. 이 항목은 이것을 순열 표현의 지표 항목에서 가져온다. Theorem 11.2(p.49)는 모든 기약 표현 W_i 가 정칙 표현에 그 차원 n_i 만큼 들어 있고 l = n_1χ_1 + ⋯ + n_hχ_h 라고 진술하며, 증명은 Theorem 10.4 로 ⟨l, χ_i⟩ = (1/|G|) l(1)χ_i(1) = n_i 를 계산한다. (1), (3)과 (2)의 첫 등식이 이것이고 증명의 길도 같다. Exercise 11.3(p.49)은 (1) Σ n_i² = |G| 와 (2) s ≠ 1 이면 Σ n_iχ_i(s) = 0 을 묻고, 힌트는 l 의 식에 s = 1 과 s ≠ 1 을 넣으라는 것이다. (2)의 Σ d_χ² = |G| 와 g ≠ e 에서의 Σ χ(e)χ(g) = 0 이 이것이고 증명의 길도 같다. 출처는 이 뒤 문단에서 이 관계들이 지표표를 정하는 데 쓰인다고 쓴다. (4)가 그 쓰임의 한 꼴이다. 12장 Proposition 12.1 (4)(p.55)가 차원의 제곱의 합을 요약에 다시 적는다. 예시 'S₃의 기약 지표를 차원의 제곱의 합으로 확정하기'는 Example 12.6(p.57)이 6 = 1 + 1 + n₃² 로 n₃ = 2 를 얻는 것과 같은 대상이고 같은 식을 쓴다. 확인 질문 '$S_4$에서 $u_G$, $\\operatorname{sgn}$, $\\mathbb{C}^4$의 합이 $0$인 부분의 지표 말고도 기약 지표가 있는가?'는 Example 12.10(p.59–60)과 같은 대상이다. 출처는 그 셋 다음에 χ₄ = χ₃χ₂ 와 2차원인 χ₅ 를 더 찾는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절 Maschke's Theorem, Theorem 3.1 (p.33); 3.3절 Examples, 둘째·넷째 예 (p.35–36)"
    checked: original
    note: "출처 Theorem 3.1(ii)(p.33)는 표수가 |G| 를 나누지 않는 체 k 에서 g 를 ⊕_i g|_{V_i} 로 보내는 대수 동형사상 k[G] → ⊕_i End V_i 가 있고, 따라서 정칙 표현 k[G] 가 ⊕_i dim(V_i)V_i 로 분해되며 |G| = Σ_i dim(V_i)² ('sum of squares formula') 라고 진술한다. (2)의 둘째 등식과 (3)이 이것이다. 출처의 증명은 (i)의 반단순성에서 Proposition 2.16 으로 (ii)를 얻고, 이 항목은 지표의 내적으로 한다. 3.3절의 둘째 예(p.35)는 S₃ 의 기약 표현의 차원을 d₁² + d₂² + d₃² = 6 으로 1, 1, 2 로 정한다. 예시 'S₃의 기약 지표를 차원의 제곱의 합으로 확정하기'와 같은 대상이고 같은 식을 쓴다. 넷째 예(p.36)는 S₄ 의 다섯 기약 표현의 차원의 제곱의 합이 24 이므로 자명·부호 표현 말고 차원 2, 3, 3 인 것이 있다고 적는다. 확인 질문 '$S_4$에서 $u_G$, $\\operatorname{sgn}$, $\\mathbb{C}^4$의 합이 $0$인 부분의 지표 말고도 기약 지표가 있는가?'와 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$는 [[permutation-representation|순열 표현과 정칙 표현]]의 (5), 그 지표 $\chi_{\rho_{\mathrm{reg}}}$와 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$와 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 부분표현은 [[subrepresentation|부분표현]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $\chi \in \operatorname{Irr}(G)$마다 기약 지표 전체의 (4)의 자연수를 $d_\chi$로 쓴다. 곧 $d_\chi$는 $\chi(e) = \iota(d_\chi)$인 자연수이고, $\chi_V = \chi$인 표현 $(V, \rho)$의 차원이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (정칙 표현과의 내적) 모든 $\chi \in \operatorname{Irr}(G)$에서 $\langle \chi_{\rho_{\mathrm{reg}}}, \chi \rangle_G = \langle \chi, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \chi(e) = \iota(d_\chi)$이다.
2. (정칙 표현의 지표의 전개)
   $$
   \chi_{\rho_{\mathrm{reg}}} = \sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\, \chi
   $$
   이다. 따라서 $\sum_{\chi \in \operatorname{Irr}(G)} \chi(e)^2 = |G|$이고, 같은 말로 자연수의 합으로
   $$
   \sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 = |G|
   $$
   이다. 또 $g \in G$이고 $g \ne e$이면 $\sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\,\chi(g) = 0$이다.
3. (모든 기약 표현이 들어 있다) $(U, \sigma)$가 $G$의 기약 표현이면, 정칙 표현에서 $(U, \sigma)$의 기약 성분의 개수는 $\dim_{\mathbb{C}} U$이다. 특히 $(U, \sigma)$는 정칙 표현의 어떤 기약 부분표현과 동형이다.
4. (찾은 것이 전부일 판정) $A \subseteq \operatorname{Irr}(G)$이고 $\sum_{\chi \in A} d_\chi^2 = |G|$이면 $A = \operatorname{Irr}(G)$이다. $A \subseteq \operatorname{Irr}(G)$이고 $A \ne \operatorname{Irr}(G)$이면 $\sum_{\chi \in A} d_\chi^2 < |G|$이다.
5. (차원의 어림) 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi^2 \le |G|$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. The regular representation $(\mathbb{C}^G, \rho_{\mathrm{reg}})$, its character $\chi_{\rho_{\mathrm{reg}}}$, characters $\chi_V$, the inner product $\langle \cdot, \cdot \rangle_G$, the set $\mathcal{K}$ of conjugacy classes, irreducible representations, isomorphism $\cong$, subrepresentations, multiplicities, $\operatorname{Irr}(G)$ and sums are those of the corresponding entries. For $\chi \in \operatorname{Irr}(G)$ write $d_\chi$ for the natural number of (4) of the entry on the set of irreducible characters; that is, $d_\chi$ is the natural number with $\chi(e) = \iota(d_\chi)$, the dimension of any representation $(V, \rho)$ with $\chi_V = \chi$. Real numbers in complex positions follow the convention of (3) of the entry on the complex field.

The following hold.

1. (Inner product with the regular representation) For every $\chi \in \operatorname{Irr}(G)$, $\langle \chi_{\rho_{\mathrm{reg}}}, \chi \rangle_G = \langle \chi, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \chi(e) = \iota(d_\chi)$.
2. (Expansion of the regular character)
   $$
   \chi_{\rho_{\mathrm{reg}}} = \sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\, \chi.
   $$
   Hence $\sum_{\chi \in \operatorname{Irr}(G)} \chi(e)^2 = |G|$; equivalently, as a sum of natural numbers,
   $$
   \sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 = |G|.
   $$
   Also, if $g \in G$ and $g \ne e$, then $\sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\,\chi(g) = 0$.
3. (Every irreducible representation occurs) If $(U, \sigma)$ is an irreducible representation of $G$, its multiplicity in the regular representation is $\dim_{\mathbb{C}} U$. In particular $(U, \sigma)$ is isomorphic to some irreducible subrepresentation of the regular representation.
4. (A test that all have been found) If $A \subseteq \operatorname{Irr}(G)$ and $\sum_{\chi \in A} d_\chi^2 = |G|$, then $A = \operatorname{Irr}(G)$. If $A \subseteq \operatorname{Irr}(G)$ and $A \ne \operatorname{Irr}(G)$, then $\sum_{\chi \in A} d_\chi^2 < |G|$.
5. (Bound on dimensions) $d_\chi^2 \le |G|$ for every $\chi \in \operatorname{Irr}(G)$.
:::

## 직관

정칙 표현의 지표는 항등원에서만 $|G|$이고 나머지에서 $0$입니다. 그래서 어떤 지표 $\chi$와의 내적을 계산하면 항등원의 항 하나만 남아 $\chi(e)$, 곧 차원이 됩니다. [[multiplicity-of-irreducible-representation|기약 성분의 개수]]로 읽으면, 정칙 표현은 모든 기약 표현을 그 차원만큼씩 품고 있습니다. 기약 표현을 어디서 찾아야 할지 모를 때 정칙 표현을 나누면 모두 나온다는 뜻입니다.

양쪽의 차원을 세면 $|G| = \sum_\chi d_\chi \cdot d_\chi$입니다. 차원이 $d$인 기약 표현이 $d$번 나오기 때문입니다. 찾은 기약 지표들의 차원의 제곱을 더해 $|G|$가 되면 더 찾을 것이 없고, 모자라면 아직 찾지 못한 것이 있습니다.

## 증명

:::idea
[[character-of-permutation-representation|순열 표현의 지표]]의 (5)에서 정칙 표현의 지표와의 내적은 차원입니다. 이것을 [[irreducible-characters|기약 지표 전체]]의 (5)의 전개에 넣고 $e$와 $g \ne e$에서의 값을 비교합니다.
:::

:::hint
- $\chi(e) = \iota(d_\chi)$는 실수인 복소수이므로 그 켤레는 자기 자신입니다.
- (4)는 $\operatorname{Irr}(G)$ 위의 합을 $A$ 위의 합과 나머지 위의 합으로 쪼개고, 나머지의 항이 모두 $1$ 이상이라는 것을 씁니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를, "실수의 합의 ($k$)"는 [[sum-over-a-finite-set|유한집합 위의 합]]의 ($k$)를 가리킨다. [[irreducible-characters|기약 지표 전체]]의 (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이다.

**1의 증명.** $\chi \in \operatorname{Irr}(G)$이면 $\chi = \chi_V$인 기약 표현 $(V, \rho)$가 있고, 기약 지표 전체의 (4)에 의해 $\dim_{\mathbb{C}} V = d_\chi$이다. [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (iii)에 의해 $\langle \chi_V, \chi_{\rho_{\mathrm{reg}}} \rangle_G = \langle \chi_{\rho_{\mathrm{reg}}}, \chi_V \rangle_G = \iota(d_\chi)$이고, $d_\chi$의 정의에 의해 이것은 $\chi(e)$이다.

**2의 증명.** 기약 지표 전체의 (5)를 정칙 표현에 쓰고 (1)을 넣으면 첫 등식
$$
\chi_{\rho_{\mathrm{reg}}} = \sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\, \chi
$$
를 얻는다. $g \in G$에서의 값을 비교하면, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (2)에 의해
$$
\chi_{\rho_{\mathrm{reg}}}(g) = \sum_{\chi \in \operatorname{Irr}(G)} \chi(e)\, \chi(g)
$$
이다. 순열 표현의 지표의 (5)의 (i)에 의해 왼쪽은 $g = e$이면 $\iota(|G|)$이고 $g \ne e$이면 $0$이다. $g \ne e$이면 이것이 마지막 등식이다.

$g = e$이면 $\iota(|G|) = \sum_{\chi} \chi(e)^2$이고, 이것이 둘째 등식이다. 자연수의 등식을 얻자. $\chi(e)^2 = \iota(d_\chi)^2 = \iota(d_\chi^2)$이다([[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형). 정수는 실수이므로 $\sum_{\chi} d_\chi^2$를 실수의 합으로 보고(합의 (2)의 (ii)), $\iota$가 덧셈군 $(\mathbb{R}, +)$에서 $(\mathbb{C}, +)$로의 준동형이므로 합의 (5)의 (i)에 의해
$$
\begin{aligned}
\iota(|G|) &= \sum_{\chi \in \operatorname{Irr}(G)} \iota(d_\chi^2) \\
&= \iota\Bigl(\sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2\Bigr)
\end{aligned}
$$
이다. 복소수체의 (2)에 의해 $\iota$는 단사이므로 $\sum_{\chi} d_\chi^2 = |G|$이다. 자연수만 더한 합은 정수이므로(합의 (5)의 (ii)를 부분군 $\mathbb{Z} \subseteq \mathbb{R}$에 쓴다) 이것은 자연수의 등식이다.

**3의 증명.** $\chi = \chi_U$로 두면 기약 지표 전체의 정의에 의해 $\chi \in \operatorname{Irr}(G)$이고, 기약 지표 전체의 (4)에 의해 $d_\chi = \dim_{\mathbb{C}} U$이다. 정칙 표현에서 $(U, \sigma)$의 기약 성분의 개수를 $m$이라 하면 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (2)와 (1)에 의해 $\iota(m) = \langle \chi_{\rho_{\mathrm{reg}}}, \chi_U \rangle_G = \iota(\dim_{\mathbb{C}} U)$이고, $\iota$가 단사이므로 $m = \dim_{\mathbb{C}} U$이다.

$U$는 기약이므로 $U \ne \{0_U\}$이고 $\dim_{\mathbb{C}} U \ge 1$이다. [[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 $\mathbb{C}^G$는 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$의 내부 직합이다. 기약 성분의 개수의 (1), (2)에 의해 $m$은 이 분해에서 $(W_i, (\rho_{\mathrm{reg}})_{W_i})$가 $(U, \sigma)$와 동형인 $i$ 전체의 집합 $E$의 원소의 개수이다. $|E| = m \ge 1$이므로 $E$는 공집합이 아니고, $i \in E$이면 $(U, \sigma)$는 기약 부분표현 $(W_i, (\rho_{\mathrm{reg}})_{W_i})$와 동형이다([[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (ii)).

**4의 증명.** $B = \operatorname{Irr}(G) - A$로 두자. 실수의 합의 (5)의 (ii)와 (2)에 의해
$$
|G| = \sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2 = \sum_{\chi \in A} d_\chi^2 + \sum_{\chi \in B} d_\chi^2
$$
이다. $A \ne \operatorname{Irr}(G)$이면 $B$는 공집합이 아니므로 $\psi \in B$를 잡을 수 있다. 모든 $\chi \in B$에서 $d_\chi^2 \ge 0$이므로 실수의 합의 (5)의 (iii)을 $\{\psi\} \subseteq B$에 쓰고 실수의 합의 (1)의 (iii)을 쓰면
$$
\sum_{\chi \in B} d_\chi^2 \ge \sum_{\chi \in \{\psi\}} d_\chi^2 = d_\psi^2 \ge 1
$$
이다($d_\psi$는 자연수). 따라서 $\sum_{\chi \in A} d_\chi^2 \le |G| - 1 < |G|$이다. 이것이 둘째 문장이다. 첫 문장은 그 대우이다. $A \subseteq \operatorname{Irr}(G)$이고 $\sum_{\chi \in A} d_\chi^2 = |G|$이면 $A \ne \operatorname{Irr}(G)$일 수 없으므로 $A = \operatorname{Irr}(G)$이다.

**5의 증명.** 모든 항이 $0$ 이상이므로 실수의 합의 (5)의 (iii)을 $\{\chi\} \subseteq \operatorname{Irr}(G)$에 쓰고 실수의 합의 (1)의 (iii)과 이 항목의 (2)를 쓰면 $d_\chi^2 = \sum_{\psi \in \{\chi\}} d_\psi^2 \le \sum_{\psi \in \operatorname{Irr}(G)} d_\psi^2 = |G|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 기약 지표를 차원의 제곱의 합으로 확정하기]
$G = S_3$이라 합시다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6$입니다. 세 기약 지표를 압니다. $u_G$([[irreducible-characters|기약 지표 전체]]의 (1)), 부호 표현([[representation-examples|표현의 예]]의 (3))의 지표 $\operatorname{sgn}$, 그리고 순열 표현 $\mathbb{C}^3$의 합이 $0$인 부분 $(\mathbb{C}^3)_0$([[permutation-representation-splits|순열 표현의 분해]]의 (3))의 지표 $\chi_2$입니다. $\chi_2$는 [[character-of-permutation-representation|순열 표현의 지표]]의 (2)와 [[character-of-a-representation|표현의 지표]]의 (4)의 (i), (5)의 (ii)에 의해 (고정점의 개수) $- 1$이므로 $e$, 호환, 길이 $3$인 순환치환에서 $2$, $0$, $-1$입니다. 호환은 셋, 길이 $3$인 순환치환은 둘이므로
$$
\langle \chi_2, \chi_2 \rangle_G = \tfrac{1}{6}\bigl(4 + 3 \cdot 0 + 2 \cdot 1\bigr) = 1
$$
이고 [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 $(\mathbb{C}^3)_0$는 기약입니다. 부호 표현은 $1$차원이라 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약입니다.

$e$에서의 값이 $1$, $1$, $2$이므로 $d_{u_G} = d_{\operatorname{sgn}} = 1$, $d_{\chi_2} = 2$입니다. $u_G$와 $\operatorname{sgn}$은 호환에서 $1$과 $-1$로 다르고([[sign-of-a-permutation|치환의 부호]]의 (4)), $\chi_2$는 $e$에서의 값이 달라 둘과 다릅니다. 따라서 $A = \{u_G, \operatorname{sgn}, \chi_2\}$는 원소가 셋이고
$$
\sum_{\chi \in A} d_\chi^2 = 1 + 1 + 4 = 6 = |S_3|
$$
이므로 (4)에 의해 $\operatorname{Irr}(S_3) = A$입니다. 이 결론은 켤레류를 세지 않고 얻은 것입니다.

(2)에 의해 $\chi_{\rho_{\mathrm{reg}}} = u_G + \operatorname{sgn} + 2\chi_2$입니다. 길이 $3$인 순환치환에서 오른쪽은 $1 + 1 + 2 \cdot (-1) = 0$이고, 호환에서 $1 - 1 + 2 \cdot 0 = 0$이며, $e$에서 $1 + 1 + 4 = 6$입니다. 정칙 표현의 지표의 값과 맞습니다.
:::

:::counterexample[2차원 자명한 표현은 ℤ₂의 정칙 표현의 부분표현과 동형이 아니다]
(3)은 기약 표현에 대한 진술입니다. 기약이 아닌 표현은 정칙 표현의 부분표현과 동형이 아닐 수 있습니다. $G = \mathbb{Z}_2$라 합시다. $\mathbb{C}^G$는 $2$차원이므로 [[basis-extension-over-a-field|기저의 확장과 부분공간의 차원]]의 (5)에 의해 $2$차원 부분공간은 $\mathbb{C}^G$ 자신뿐이고, $2$차원 부분표현은 정칙 표현 자신입니다. 그 지표는 [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (i)에 의해 $[1]$에서 $0$입니다. 한편 $\mathbb{C}^2$ 위의 자명한 표현의 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 $[1]$에서 $2$입니다. 지표가 다르므로 표현의 지표의 (3)에 의해 둘은 동형이 아닙니다. 차원이 다른 부분표현과는 [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (iii)에 의해 동형일 수 없습니다.
:::

## 확인 질문

:::check[$G = \mathbb{Z}_3$에서 (2)의 마지막 등식은 무엇을 말하는가?]
[[representation-examples|표현의 예]]의 (4)의 $\lambda_0, \lambda_1, \lambda_2$로 정해지는 $1$차원 표현의 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)에 의해 $\lambda_0, \lambda_1, \lambda_2$이고, $1$차원이라 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약이며, 표현의 예의 (4)의 (ii)에 의해 서로 다릅니다. 세 $d$가 모두 $1$이고 $1 + 1 + 1 = 3 = |\mathbb{Z}_3|$이므로 (4)에 의해 $\operatorname{Irr}(\mathbb{Z}_3) = \{\lambda_0, \lambda_1, \lambda_2\}$입니다. $\lambda_k([1]) = \omega_3^{\,k}$이므로 $g = [1]$에서 (2)의 마지막 등식은 $1 + \omega_3 + \omega_3^{\,2} = 0$입니다. 이것은 [[roots-of-unity|1 의 거듭제곱근]]의 (6)과 같은 등식입니다.
:::

:::check[$S_4$에서 $u_G$, $\operatorname{sgn}$, $\mathbb{C}^4$의 합이 $0$인 부분의 지표 말고도 기약 지표가 있는가?]
있습니다. 셋째 지표 $\chi$는 (고정점의 개수) $- 1$이고, 고정점이 $4$, $2$, $1$, $0$개인 치환이 각각 $1$, $6$, $8$, $9$개이므로 $\langle \chi, \chi \rangle_G = \tfrac{1}{24}(9 + 6 \cdot 1 + 8 \cdot 0 + 9 \cdot 1) = 1$이고, [[irreducibility-criterion|지표로 하는 기약 판정]]의 (3)에 의해 기약입니다. 세 지표의 $e$에서의 값은 $1$, $1$, $3$이고, $u_G$와 $\operatorname{sgn}$은 호환에서 $1$과 $-1$로 다르므로([[sign-of-a-permutation|치환의 부호]]의 (4)) 셋은 서로 다릅니다. 이 셋의 집합 $A$에서 $\sum_{\chi \in A} d_\chi^2 = 1 + 1 + 9 = 11$이고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_4| = 24$입니다. $A = \operatorname{Irr}(S_4)$라면 (2)에 의해 이 합이 $24$여야 하므로 $A \ne \operatorname{Irr}(S_4)$입니다. 남은 기약 지표들의 차원의 제곱의 합은 $24 - 11 = 13$입니다.
:::
