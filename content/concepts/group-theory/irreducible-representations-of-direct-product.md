---
title: 직곱의 기약 표현
title_en: Irreducible Representations of a Direct Product
aliases: [직곱의 기약 지표, 두 군의 직곱의 기약 표현, irreducible representations of a direct product, irreducible characters of a direct product, representations of products]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G, G′ 의 기약 표현 둘의 외부 텐서곱은 직곱 G × G′ 의 기약 표현이고, 기약 지표의 쌍 (χ, χ′) 을 χ ⊠ χ′ 으로 보내는 함수는 Irr(G) × Irr(G′) 에서 Irr(G × G′) 으로의 전단사이다. 따라서 직곱의 모든 기약 표현은 두 군의 기약 표현의 외부 텐서곱과 동형이다. 증명은 내적이 두 내적의 곱으로 갈라진다는 것과 차원의 제곱의 합으로 한다.
requires: [group, external-direct-product, finite-set, cartesian-product, injective-surjective-bijective, complex-field, complex-conjugate, sum-over-a-finite-set-in-an-abelian-group, representation-of-a-group, intertwining-map, irreducible-representation, character-of-a-representation, class-function, character-determines-representation, irreducibility-criterion, irreducible-characters, regular-representation-decomposition, external-tensor-product-of-representations, tensor-product-of-representations, representation-examples, number-groups, roots-of-unity, linear-characters, character-table-of-s3]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.3 Characters of Direct Product, Proposition 12.18 (p.61–62), Exercise 12.19, Exercise 12.20 (p.62); 7.7 Decomposition of the Representation V ⊗ V (p.35–36); 19장 Fröbenius Reciprocity, Example 19.4 (p.88–89)"
    checked: original
    note: "출처 Proposition 12.18(p.61)은 ρ, ρ′ 이 G, G′ 의 기약 표현이면 ρ ⊗ ρ′ 이 G × G′ 의 기약 표현이라고 진술하고, ⟨χχ′, χχ′⟩ 을 G 위의 합과 G′ 위의 합의 곱으로 나눠 ⟨χ, χ⟩⟨χ′, χ′⟩ = 1 로 증명한다. 이 항목의 (1)과 (2)가 이것이다. 이어서(p.62) ρ_i ⊗ ρ′_j 가 기약 표현이라고 적고, 아벨군은 순환군의 곱이므로 'This section gives a complete method to writing down all representations for an Abelian group explicitly' 라고 적는다. (3)의 '이것이 기약 지표 전체이고 서로 다르다' 는 진술과 증명을 출처 Singh 에서 'all irreducible', 'every irreducible', 'direct product', 'G × G′' 로 찾고 12장의 연습문제(12.1–12.20)를 읽었으나 찾지 못했다. Exercise 12.19 는 원소가 25 개 이하인 아벨군의 지표표를 구하게 하고, Exercise 12.20 은 반직곱에서는 Proposition 12.18 이 성립하지 않을 수 있음을 이면체군으로 보이게 한다. 예시 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_2$의 기약 지표' 의 표는 출처 Example 19.4(p.89)의 클라인 4원군 V₄ = {e, a, b, c} 의 지표표와 같은 대상이고, a, b, c 를 x₁₀, x₀₁, x₁₁ 에 맞추면 네 행의 값이 같다. 반례 '대각으로 끌어올리면 기약이 아니게 되는 외부 텐서곱' 은 출처 7.7절(p.36)이 같은 군의 두 기약 표현의 텐서곱이 기약이 아닐 수 있다고 적는 것과 같은 내용이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.6절 Representations of products, Theorem 4.25 (p.54); 2.10절 Representations of tensor products, Theorem 2.26 (p.31–32); 3.9절 Computing tensor product multiplicities using character tables, Example 3.16 (p.42)"
    checked: original
    note: "출처 Theorem 4.25(p.54)는 G × H 의 기약 표현이 G 와 H 의 기약 표현 V_i, W_j 로 만든 V_i ⊗ W_j 라고 진술하고, 증명은 'This follows from Theorem 2.26' 한 줄이다. Theorem 2.26(p.31)은 두 대수 A, B 의 유한차원 기약 표현 V, W 에 대하여 (i) V ⊗ W 가 A ⊗ B 의 기약 표현이고 (ii) A ⊗ B 의 유한차원 기약 표현은 모두 이 꼴이며 V, W 가 하나로 정해진다는 정리이다. 출처는 체 k 를 따로 말하지 않으면 대수적으로 닫힌 체로 두고(1.2절 첫머리의 약속), Theorem 4.25 는 k 의 표수를 'of any characteristic' 이라 적는다. 이 항목의 (2), (3)이 ℂ 위에서 이 진술이다. 이 항목은 대수의 텐서곱을 쓰지 않고 (1)의 내적의 곱과 정칙 표현의 분해의 차원 셈으로 증명한다. 반례 '대각으로 끌어올리면 기약이 아니게 되는 외부 텐서곱' 의 S₃ 의 텐서곱은 출처 Example 3.16(p.42)의 S₃ 의 표가 C² ⊗ C² = C₊ ⊕ C₋ ⊕ C² 로 적는 것과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$와 $G'$은 유한군이고 $e$, $e'$이 각각 그 항등원이며, 직곱 $G \times G'$은 [[external-direct-product|외부 직곱]]의 (1)의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다(군 $G'$과 $G \times G'$에서는 그 항목들을 그 군에 쓴 것). 외부 텐서곱 $(V \otimes V', \rho \boxtimes \rho')$과 함수의 외부 곱 $f \boxtimes f'$은 [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 것이다.

다음이 성립한다.

1. (내적이 갈라진다) $f_1, f_2 \in \mathbb{C}^G$이고 $f_1', f_2' \in \mathbb{C}^{G'}$이면
   $$
   \begin{aligned}
   &\langle f_1 \boxtimes f_1', f_2 \boxtimes f_2' \rangle_{G \times G'} \\
   &\quad = \langle f_1, f_2 \rangle_G\, \langle f_1', f_2' \rangle_{G'}
   \end{aligned}
   $$
   이다.
2. (기약 표현의 외부 텐서곱) $(V, \rho)$가 $G$의 기약 표현이고 $(V', \rho')$이 $G'$의 기약 표현이면 $(V \otimes V', \rho \boxtimes \rho')$은 $G \times G'$의 기약 표현이다. 따라서 $\chi \in \operatorname{Irr}(G)$이고 $\chi' \in \operatorname{Irr}(G')$이면 $\chi \boxtimes \chi' \in \operatorname{Irr}(G \times G')$이고 $d_{\chi \boxtimes \chi'} = d_\chi\, d_{\chi'}$이다.
3. (기약 지표 전체) $(\chi, \chi')$에서의 값이 $\chi \boxtimes \chi'$인 함수
   $$
   \operatorname{Irr}(G) \times \operatorname{Irr}(G') \to \operatorname{Irr}(G \times G')
   $$
   는 전단사이다. 따라서 $|\operatorname{Irr}(G \times G')| = |\operatorname{Irr}(G)| \cdot |\operatorname{Irr}(G')|$이고, $G \times G'$의 모든 기약 표현 $(U, \tau)$에 대하여 $G$의 기약 표현 $(V, \rho)$와 $G'$의 기약 표현 $(V', \rho')$으로서 $(U, \tau) \cong (V \otimes V', \rho \boxtimes \rho')$인 것이 있다.
4. (거꾸로) $(V, \rho)$가 $G$의 표현이고 $(V', \rho')$이 $G'$의 표현이며 $(V \otimes V', \rho \boxtimes \rho')$이 $G \times G'$의 기약 표현이면, $(V, \rho)$와 $(V', \rho')$은 둘 다 기약 표현이다.
:::

:::english
Let $G$ and $G'$ be finite groups with identities $e$, $e'$, and $G \times G'$ their direct product. Representations, irreducible representations, $\cong$, characters $\chi_V$, the inner product $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$ and $d_\chi$ are those of the corresponding entries (applied to $G'$ and $G \times G'$ as well). The external tensor product $(V \otimes V', \rho \boxtimes \rho')$ and the external product $f \boxtimes f'$ of functions are those of the entry on external tensor products.

1. (The inner product splits) For $f_1, f_2 \in \mathbb{C}^G$ and $f_1', f_2' \in \mathbb{C}^{G'}$, $\langle f_1 \boxtimes f_1', f_2 \boxtimes f_2' \rangle_{G \times G'} = \langle f_1, f_2 \rangle_G \langle f_1', f_2' \rangle_{G'}$.
2. (External tensor products of irreducibles) If $(V, \rho)$ and $(V', \rho')$ are irreducible representations of $G$ and $G'$, then $(V \otimes V', \rho \boxtimes \rho')$ is an irreducible representation of $G \times G'$. Hence for $\chi \in \operatorname{Irr}(G)$ and $\chi' \in \operatorname{Irr}(G')$, $\chi \boxtimes \chi' \in \operatorname{Irr}(G \times G')$ and $d_{\chi \boxtimes \chi'} = d_\chi d_{\chi'}$.
3. (All irreducible characters) The function $\operatorname{Irr}(G) \times \operatorname{Irr}(G') \to \operatorname{Irr}(G \times G')$ sending $(\chi, \chi')$ to $\chi \boxtimes \chi'$ is bijective. Hence $|\operatorname{Irr}(G \times G')| = |\operatorname{Irr}(G)| \cdot |\operatorname{Irr}(G')|$, and every irreducible representation of $G \times G'$ is isomorphic to $(V \otimes V', \rho \boxtimes \rho')$ for some irreducible representations $(V, \rho)$ of $G$ and $(V', \rho')$ of $G'$.
4. (Conversely) If $(V, \rho)$ and $(V', \rho')$ are representations of $G$ and $G'$ and $(V \otimes V', \rho \boxtimes \rho')$ is irreducible, then both $(V, \rho)$ and $(V', \rho')$ are irreducible.
:::

## 직관

직곱 $G \times G'$의 원소는 두 군의 원소를 따로 고른 쌍이고, 그 위의 합은 $G$ 위의 합과 $G'$ 위의 합을 곱한 것입니다. 그래서 외부 곱 꼴의 두 함수의 내적은 두 내적의 곱으로 갈라집니다((1)). 기약 지표는 내적이 $1$인 지표이므로, 기약 지표 둘의 외부 곱도 내적이 $1 \cdot 1 = 1$이고 기약입니다((2)).

이렇게 만든 기약 지표가 전부라는 것은 개수가 아니라 차원으로 셉니다. 기약 지표 전체의 차원의 제곱의 합은 군의 원소의 개수이고, 외부 곱의 차원은 두 차원의 곱이므로 $(d_\chi d_{\chi'})^2$을 모두 더하면 $|G| \cdot |G'| = |G \times G'|$이 됩니다. 남는 자리가 없으므로 다른 기약 지표는 없습니다((3)).

## 증명

:::idea
(1)은 곱집합 위의 합을 반복 합으로 바꾸고 두 합의 곱으로 묶는 계산입니다. (2)는 (1)과 기약 판정입니다. (3)의 단사는 서로 다른 두 쌍의 외부 곱의 내적이 (1)에 의해 $0$이라는 것이고, 전사는 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)의 "찾은 것이 전부일 판정"에 차원의 제곱의 합을 넣는 것입니다. (4)는 (1)로 내적이 $1$인 정수 두 개의 곱이라는 것을 봅니다.
:::

:::hint[1단계]
(1)에서 $\overline{f_2(g)f_2'(g')} = \overline{f_2(g)}\,\overline{f_2'(g')}$이므로 합할 함수가 "$g$만의 함수 곱하기 $g'$만의 함수"의 꼴입니다.
:::

:::hint[2단계]
(3)에서 $\chi \boxtimes \chi'$과 $\psi \boxtimes \psi'$이 같은 함수이면 그 내적은 $1$이어야 합니다. (1)로 그 내적을 계산해 보세요.
:::

:::hint[3단계]
(3)의 전사는 상 $A$에 대하여 $\sum_{\theta \in A} d_\theta^2 = |G \times G'|$을 보이면 됩니다. 단사이므로 이 합은 쌍 $(\chi, \chi')$ 위의 합으로 옮길 수 있습니다.
:::

:::proof
**1의 증명.** [[external-direct-product|외부 직곱]]의 (3)에 의해 $|G \times G'| = |G| \cdot |G'|$이다. [[complex-conjugate|켤레복소수]]의 곱의 켤레에 의해 모든 $(g, g')$에서
$$
\begin{aligned}
&(f_1 \boxtimes f_1')(g, g')\,\overline{(f_2 \boxtimes f_2')(g, g')} \\
&\quad = f_1(g)\overline{f_2(g)} \cdot f_1'(g')\overline{f_2'(g')}
\end{aligned}
$$
이다. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)로 곱집합 위의 합을 반복 합으로 바꾸고 그 (10)으로 두 합의 곱으로 묶으면
$$
\begin{aligned}
&\sum_{(g, g') \in G \times G'} f_1(g)\overline{f_2(g)}\, f_1'(g')\overline{f_2'(g')} \\
&\quad = \Bigl(\sum_{g \in G} f_1(g)\overline{f_2(g)}\Bigr) \\
&\qquad \cdot \Bigl(\sum_{g' \in G'} f_1'(g')\overline{f_2'(g')}\Bigr)
\end{aligned}
$$
이다. 양쪽을 $|G \times G'| = |G| \cdot |G'|$로 나누면 [[class-function|류함수와 그 내적]]의 내적의 정의에 의해 (1)이 나온다.

**2의 증명.** $(V, \rho)$와 $(V', \rho')$이 기약 표현이라 하자. [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 (2)에 의해 $\chi_{\rho \boxtimes \rho'} = \chi_V \boxtimes \chi_{V'}$이다. [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $\langle \chi_V, \chi_V \rangle_G = 1$이고 $\langle \chi_{V'}, \chi_{V'} \rangle_{G'} = 1$이므로, (1)에 의해
$$
\langle \chi_{\rho \boxtimes \rho'}, \chi_{\rho \boxtimes \rho'} \rangle_{G \times G'} = 1 \cdot 1 = 1
$$
이고, 다시 기약 판정의 (3)에 의해 $(V \otimes V', \rho \boxtimes \rho')$은 $G \times G'$의 기약 표현이다.

$\chi \in \operatorname{Irr}(G)$이고 $\chi' \in \operatorname{Irr}(G')$이라 하자. [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi_V = \chi$인 $G$의 기약 표현 $(V, \rho)$와 $\chi_{V'} = \chi'$인 $G'$의 기약 표현 $(V', \rho')$이 있다. 앞 문단에 의해 $(V \otimes V', \rho \boxtimes \rho')$은 기약 표현이고 그 지표는 $\chi \boxtimes \chi'$이므로 $\chi \boxtimes \chi' \in \operatorname{Irr}(G \times G')$이다. 그 $(e, e')$에서의 값은 $\chi(e)\chi'(e') = \iota(d_\chi)\,\iota(d_{\chi'}) = \iota(d_\chi d_{\chi'})$이므로, 기약 지표 전체의 (4)의 $d$가 하나뿐이라는 것에 의해 $d_{\chi \boxtimes \chi'} = d_\chi d_{\chi'}$이다.

**3의 증명.** 이 함수를 $\Phi$라 하자. (2)에 의해 $\Phi$의 값은 $\operatorname{Irr}(G \times G')$에 든다.

*단사.* $(\chi, \chi')$과 $(\psi, \psi')$이 $\operatorname{Irr}(G) \times \operatorname{Irr}(G')$의 서로 다른 원소라 하자. 그러면 $\chi \ne \psi$이거나 $\chi' \ne \psi'$이고, [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \chi, \psi \rangle_G$와 $\langle \chi', \psi' \rangle_{G'}$ 가운데 적어도 하나는 $0$이다. (1)에 의해
$$
\begin{aligned}
&\langle \chi \boxtimes \chi', \psi \boxtimes \psi' \rangle_{G \times G'} \\
&\quad = \langle \chi, \psi \rangle_G \langle \chi', \psi' \rangle_{G'} = 0
\end{aligned}
$$
이다. 만약 $\chi \boxtimes \chi' = \psi \boxtimes \psi'$이면 이 내적은 (2)의 원소 $\chi \boxtimes \chi'$과 자기 자신의 내적이므로 기약 지표 전체의 (1)에 의해 $1$이어야 한다. 이것은 모순이므로 $\chi \boxtimes \chi' \ne \psi \boxtimes \psi'$이고, $\Phi$는 단사이다.

*전사.* $A$를 $\Phi$의 상이라 하자. $\Phi$는 $\operatorname{Irr}(G) \times \operatorname{Irr}(G')$에서 $A$로의 전단사이므로 아벨군 값의 유한집합 위의 합의 (3)에 의해
$$
\begin{aligned}
&\sum_{\theta \in A} d_\theta^2 \\
&\quad = \sum_{(\chi, \chi') \in \operatorname{Irr}(G) \times \operatorname{Irr}(G')} d_{\chi \boxtimes \chi'}^2 \\
&\quad = \sum_{(\chi, \chi')} d_\chi^2\, d_{\chi'}^2
\end{aligned}
$$
이다(둘째 등호는 (2)). 합의 (9)와 (10)을 정수의 환에서 쓰면 마지막 합은 $\bigl(\sum_{\chi \in \operatorname{Irr}(G)} d_\chi^2\bigr) \cdot \bigl(\sum_{\chi' \in \operatorname{Irr}(G')} d_{\chi'}^2\bigr)$이고, [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)를 $G$와 $G'$에 쓰면 이것은 $|G| \cdot |G'| = |G \times G'|$이다. 정칙 표현의 분해의 (4)를 $G \times G'$에 쓰면 $A = \operatorname{Irr}(G \times G')$이다. 따라서 $\Phi$는 전사이다.

$\Phi$가 전단사이므로 아벨군 값의 유한집합 위의 합의 (3)과 (9)에 의해 $|\operatorname{Irr}(G \times G')| = |\operatorname{Irr}(G) \times \operatorname{Irr}(G')| = |\operatorname{Irr}(G)| \cdot |\operatorname{Irr}(G')|$이다. $(U, \tau)$가 $G \times G'$의 기약 표현이면 $\chi_U \in \operatorname{Irr}(G \times G')$이므로 $\chi_U = \chi \boxtimes \chi'$인 $\chi \in \operatorname{Irr}(G)$, $\chi' \in \operatorname{Irr}(G')$이 있다. 기약 지표 전체의 정의에 의해 $\chi_V = \chi$인 $G$의 기약 표현 $(V, \rho)$와 $\chi_{V'} = \chi'$인 $G'$의 기약 표현 $(V', \rho')$이 있고, 외부 텐서곱의 (2)에 의해 $\chi_{\rho \boxtimes \rho'} = \chi \boxtimes \chi' = \chi_U$이다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $(U, \tau) \cong (V \otimes V', \rho \boxtimes \rho')$이다.

**4의 증명.** [[irreducibility-criterion|기약 판정]]의 (1)에 의해 $\langle \chi_V, \chi_V \rangle_G = \iota(N)$이고 $\langle \chi_{V'}, \chi_{V'} \rangle_{G'} = \iota(N')$인 $0$ 이상인 정수 $N$, $N'$이 있다. 외부 텐서곱의 (2)와 (1)에 의해 $\langle \chi_{\rho \boxtimes \rho'}, \chi_{\rho \boxtimes \rho'} \rangle_{G \times G'} = \iota(N)\iota(N') = \iota(NN')$이고, 외부 텐서곱이 기약이므로 기약 판정의 (3)에 의해 이것은 $1$이다. $0$ 이상인 두 정수의 곱이 $1$이면 둘 다 $1$이므로 $N = N' = 1$이고, 기약 판정의 (3)에 의해 $(V, \rho)$와 $(V', \rho')$은 기약 표현이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}_2$의 기약 지표]
[[representation-examples|표현의 예]]의 (4)의 $\lambda_0, \lambda_1 : \mathbb{Z}_2 \to \mathbb{C}^{\times}$는 1차원 지표이고 그 (4)의 (ii)에 의해 서로 다르며, [[linear-characters|1차원 지표]]의 (3)에 의해 둘 다 $\operatorname{Irr}(\mathbb{Z}_2)$의 원소이고 $d$가 $1$이다. $d^2$의 합이 $1 + 1 = 2 = |\mathbb{Z}_2|$이므로 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 $\operatorname{Irr}(\mathbb{Z}_2) = \{\lambda_0, \lambda_1\}$이다. 값은 $\lambda_0([0]) = \lambda_0([1]) = 1$, $\lambda_1([0]) = 1$, $\lambda_1([1]) = \omega_2 = -1$이다([[roots-of-unity|1 의 거듭제곱근]]의 (2), (5)에 의해 $\omega_2 \ne 1$이고 $\omega_2 \in \mu_2 = \{1, -1\}$). (3)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 기약 지표는 정확히 네 함수 $\lambda_j \boxtimes \lambda_k$($j, k \in \{0, 1\}$)이고, 그 값은 다음과 같다. 표에서 $x_{jk}$는 원소 $([j], [k])$이다.

| | $x_{00}$ | $x_{10}$ | $x_{01}$ | $x_{11}$ |
|---|---|---|---|---|
| $\lambda_0 \boxtimes \lambda_0$ | $1$ | $1$ | $1$ | $1$ |
| $\lambda_1 \boxtimes \lambda_0$ | $1$ | $-1$ | $1$ | $-1$ |
| $\lambda_0 \boxtimes \lambda_1$ | $1$ | $1$ | $-1$ | $-1$ |
| $\lambda_1 \boxtimes \lambda_1$ | $1$ | $-1$ | $-1$ | $1$ |
:::

:::example[$S_3 \times S_3$의 기약 지표의 차원]
[[character-table-of-s3|S₃ 의 지표표]]에 의해 $\operatorname{Irr}(S_3)$는 차원이 $1$, $1$, $2$인 세 지표이다. (2)와 (3)에 의해 $\operatorname{Irr}(S_3 \times S_3)$는 $3 \cdot 3 = 9$개의 지표이고 차원은 두 차원의 곱, 곧 $1$, $1$, $2$, $1$, $1$, $2$, $2$, $2$, $4$이다. 그 제곱의 합은 $1 + 1 + 4 + 1 + 1 + 4 + 4 + 4 + 16 = 36 = |S_3 \times S_3|$이다.
:::

:::counterexample[대각으로 끌어올리면 기약이 아니게 되는 외부 텐서곱]
$S_3$의 2차원 기약 표현 $(V, \rho)$(지표 $\chi$의 값은 $\{i\}$, $T$, $C$에서 $2$, $0$, $-1$)에서, (2)에 의해 $(V \otimes V, \rho \boxtimes \rho)$는 $S_3 \times S_3$의 기약 표현이다. 그런데 [[external-tensor-product-of-representations|직곱 위의 외부 텐서곱]]의 (4)에 의해 이것을 $g$에서의 값이 $(g, g)$인 준동형 $S_3 \to S_3 \times S_3$을 따라 끌어올린 $S_3$의 표현은 텐서곱 $(V \otimes V, \rho \otimes \rho)$이고, 그 지표 $\chi^2$의 값은 $4$, $0$, $1$이다([[tensor-product-of-representations|표현의 텐서곱]]의 (2)). 켤레류의 크기 $1$, $3$, $2$로
$$
\begin{aligned}
&\langle \chi^2, \chi^2 \rangle_{S_3} \\
&\quad = \frac{1}{6}(1 \cdot 16 + 3 \cdot 0 + 2 \cdot 1) = 3
\end{aligned}
$$
이므로 [[irreducibility-criterion|기약 판정]]의 (3)에 의해 이 $S_3$의 표현은 기약이 아니다. 직곱의 기약 표현이라도 대각 부분군 $\{(g, g) : g \in S_3\}$ 쪽으로 옮기면 기약이 아닐 수 있다.
:::

## 확인 질문

:::check[$G'$이 원소가 하나인 군이면 (3)은 무엇을 말하는가?]
$G' = \{e'\}$이면 [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $u_{G'} \in \operatorname{Irr}(G')$이고 $d_{u_{G'}} = 1 = |G'|$이므로, [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 $\operatorname{Irr}(G') = \{u_{G'}\}$이다. (3)에 의해 $\chi$를 $\chi \boxtimes u_{G'}$로 보내는 함수가 $\operatorname{Irr}(G)$에서 $\operatorname{Irr}(G \times \{e'\})$로의 전단사이고, $(\chi \boxtimes u_{G'})(g, e') = \chi(g)$이다.
:::

:::check[$\operatorname{Irr}(G \times G')$의 원소 $\theta$에서 $\chi$와 $\chi'$을 값으로 되찾을 수 있는가?]
그렇다. $\theta = \chi \boxtimes \chi'$이라 하고, $g \in G$에서의 값이 $\theta(g, e')$인 함수를 $\theta_1 \in \mathbb{C}^G$라 하자. $\chi'(e') = d_{\chi'}$이므로 $\theta_1 = d_{\chi'}\chi$이고, [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \theta_1, \theta_1 \rangle_G = d_{\chi'}^2$이다. 따라서 $d_{\chi'}$은 이 내적의 양의 제곱근이고 $\chi = \theta_1 / d_{\chi'}$이다. $\chi'$도 $g'$에서의 값이 $\theta(e, g')$인 함수로 같은 방법으로 되찾는다.
:::

:::check[외부 텐서곱이 기약이면 두 인자는 기약인가?]
그렇다. (4)이다. 내적이 (1)에 의해 $0$ 이상인 두 정수의 곱이 되고, 그 곱이 $1$이면 두 정수가 모두 $1$이다.
:::
