---
title: 1차원 지표를 곱한 표현
title_en: Twisting a Representation by a One-Dimensional Character
aliases: [1차원 지표로 비틀기, 비튼 표현, 지표에 1차원 지표를 곱하기, twisting by a linear character, twisted representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 표현 (V, ρ) 와 1차원 지표 λ 에 대하여 g 를 λ(g)ρ(g) 로 보내면 같은 공간 위의 표현이 되고, 그 지표는 λ 와 원래 지표의 점마다의 곱이다. 불변 부분공간이 그대로라서 기약성도 그대로이고, 기약 지표에 λ 를 곱하는 것은 기약 지표 전체 위의 전단사이며 차원과 내적을 바꾸지 않는다.
requires: [group, group-homomorphism, complex-field, complex-conjugate, matrices-and-linear-maps-over-a-field, general-linear-group-of-a-vector-space, trace-of-linear-map-over-a-field, function-space-on-a-finite-set, representation-of-a-group, subrepresentation, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, permutation-representation, character-of-permutation-representation, number-groups, integers-modulo-n, representation-examples, roots-of-unity, power-of-a-complex-number, linear-characters]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.7 (2) (p.26); 9장 Character Theory, Proposition 9.9 (p.44); 10장 Orthogonality Relations, Exercise 10.9 (p.47); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.10 (p.59–60)"
    checked: original
    note: "출처 Exercise 10.9(p.47)는 \"Let ρ be an irreducible representation and τ be a 1-dimensional representation. Show that ρ ⊗ τ is irreducible\" 이다. 이 항목의 (3)과 (5)가 이것에 답한다. 출처는 텐서곱 ρ ⊗ τ 로 적고, 이 항목은 같은 공간 V 위에서 g 를 λ(g)ρ(g) 로 보내는 표현으로 정의한다. 이 표현이 텐서곱과 동형이라는 것은 표현의 텐서곱의 (6)이다. Proposition 9.9 (2)(p.44)는 두 표현의 텐서곱의 지표가 지표의 곱이라 하고 증명을 'simple exercise involving matrices' 로 남긴다. 이 항목의 (2)가 그 가운데 한쪽이 1차원인 경우이고, 대각합의 선형성으로 보인다. Example 12.10(p.60)은 S4 의 3차원 기약 지표 χ3 에 부호 지표 χ2 를 곱한 χ4 = χ3·χ2 를 'Perm ⊗ sgn' 의 지표로 두고, 다른 지표와 다르며 ⟨χ4, χ4⟩ = 1 이라 기약이라고 적는다. (2)와 (5)를 이 경우에 쓴 것과 같다. Exercise 5.7 (2)(p.26)의 χ_k = χ_1^k 는 예시 'ℤₙ에서는 곱하면 첨자가 더해진다' 와 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 1번 (p.35), 4번 (p.36); 3.4절 Duals and tensor products of representations (p.37); 3.8절 Character tables, examples (p.42)"
    checked: original
    note: "출처 3.3절 Examples 의 4번(p.36)은 S₄ 의 3차원 기약 표현 C₃₋ 를 \"the product of C3+ with the sign representation\" 이라 적고, 3.8절(p.42)은 \"the character of C3− is found by multiplying the character of C3+ by the character of the sign representation\" 이라 적는다. 이 항목의 (2)가 이 계산이고 (5)가 곱한 것이 다시 기약 지표라는 것이다. 출처는 곱한 표현이 기약이라는 것을 따로 증명하지 않는다. 3.4절(p.37)은 χ_{V⊗W}(g) = χ_V(g)χ_W(g) 를 적는다. (2)가 W 가 1차원인 경우이다. 3.3절 Examples 의 1번(p.35)의 ℤ_n∨ = {ρ^k : k = 0, …, n − 1} 와 ℤ_n∨ ≅ ℤ_n 은 예시 'ℤₙ에서는 곱하면 첨자가 더해진다' 와 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], $L(V, V)$와 선형사상의 스칼라배는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]에서 $F = \mathbb{C}$로 둔 것, $G$-불변 부분공간은 [[subrepresentation|부분표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$와 $\chi_\rho$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다. 1차원 지표, $\mathbb{C}^G$의 원소의 점마다의 곱 $f_1 f_2$와 켤레 $\overline{f}$, $u_G$는 [[linear-characters|1차원 지표]]의 것이다.

**1차원 지표를 곱한 표현.** $(V, \rho)$가 $G$의 표현이고 $\lambda$가 $G$의 1차원 지표이면, $g \in G$에서의 값이 $\lambda(g)\rho(g)$인 함수 $G \to L(V, V)$를 $\lambda\rho$로 쓴다. 아래 (1)에 의해 표현인 $(V, \lambda\rho)$를 $(V, \rho)$에 $\lambda$를 **곱한 표현**이라 한다.

다음이 성립한다. (1)–(3)에서 $(V, \rho)$는 $G$의 표현이고 $\lambda$는 $G$의 1차원 지표이다.

1. (표현) 모든 $g, h \in G$에서 $(\lambda\rho)(gh) = (\lambda\rho)(g) \circ (\lambda\rho)(h)$이고 $(\lambda\rho)(e) = i_V$이다. 모든 $g$에서 $(\lambda\rho)(g) \in GL(V)$이고 그 역함수는 $(\lambda\rho)(g^{-1})$이다. 따라서 $(V, \lambda\rho)$는 $G$의 표현이고 그 차원은 $\dim_{\mathbb{C}} V$이다.
2. (지표) $(V, \lambda\rho)$의 지표는 $\lambda\chi_\rho$이다. 곧 모든 $g \in G$에서 $\chi_{\lambda\rho}(g) = \lambda(g)\chi_\rho(g)$이다.
3. (불변 부분공간과 기약성) $V$의 부분공간 $W$가 $(V, \rho)$에서 $G$-불변인 것은 정확히 $(V, \lambda\rho)$에서 $G$-불변일 때이다. 따라서 $(V, \lambda\rho)$가 기약 표현인 것은 정확히 $(V, \rho)$가 기약 표현일 때이다.
4. (내적) $\lambda$가 $G$의 1차원 지표이면 모든 $f_1, f_2 \in \mathbb{C}^G$에서 $\langle \lambda f_1, \lambda f_2 \rangle_G = \langle f_1, f_2 \rangle_G$이다.
5. (기약 지표) $\lambda$가 $G$의 1차원 지표이고 $\chi \in \operatorname{Irr}(G)$이면 $\lambda\chi \in \operatorname{Irr}(G)$이고 $d_{\lambda\chi} = d_\chi$이다. $\chi$를 $\lambda\chi$로 보내는 함수 $\operatorname{Irr}(G) \to \operatorname{Irr}(G)$는 전단사이고, 그 역함수는 $\chi$를 $\overline{\lambda}\chi$로 보내는 함수이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations, $GL(V)$, $i_V$, $L(V, V)$ with scalar multiples of linear maps, $G$-invariant subspaces, irreducible representations, characters $\chi_V$ and $\chi_\rho$, the inner product $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$, $d_\chi$, one-dimensional characters, the pointwise product $f_1 f_2$ and conjugate $\overline{f}$ of elements of $\mathbb{C}^G$, and $u_G$ are those of the corresponding entries.

**Representation multiplied by a one-dimensional character.** If $(V, \rho)$ is a representation of $G$ and $\lambda$ is a one-dimensional character of $G$, we write $\lambda\rho$ for the function $G \to L(V, V)$ with value $\lambda(g)\rho(g)$ at $g \in G$. The representation $(V, \lambda\rho)$ (a representation by (1) below) is called the representation obtained by **multiplying** $(V, \rho)$ by $\lambda$.

The following hold. In (1)–(3), $(V, \rho)$ is a representation of $G$ and $\lambda$ is a one-dimensional character of $G$.

1. (A representation) For all $g, h \in G$, $(\lambda\rho)(gh) = (\lambda\rho)(g) \circ (\lambda\rho)(h)$ and $(\lambda\rho)(e) = i_V$. For every $g$, $(\lambda\rho)(g) \in GL(V)$ with inverse $(\lambda\rho)(g^{-1})$. Hence $(V, \lambda\rho)$ is a representation of $G$ of dimension $\dim_{\mathbb{C}} V$.
2. (Character) The character of $(V, \lambda\rho)$ is $\lambda\chi_\rho$; that is, $\chi_{\lambda\rho}(g) = \lambda(g)\chi_\rho(g)$ for all $g \in G$.
3. (Invariant subspaces and irreducibility) A subspace $W$ of $V$ is $G$-invariant for $(V, \rho)$ if and only if it is $G$-invariant for $(V, \lambda\rho)$. Hence $(V, \lambda\rho)$ is irreducible if and only if $(V, \rho)$ is irreducible.
4. (Inner products) If $\lambda$ is a one-dimensional character of $G$, then $\langle \lambda f_1, \lambda f_2 \rangle_G = \langle f_1, f_2 \rangle_G$ for all $f_1, f_2 \in \mathbb{C}^G$.
5. (Irreducible characters) If $\lambda$ is a one-dimensional character of $G$ and $\chi \in \operatorname{Irr}(G)$, then $\lambda\chi \in \operatorname{Irr}(G)$ and $d_{\lambda\chi} = d_\chi$. The map $\operatorname{Irr}(G) \to \operatorname{Irr}(G)$ sending $\chi$ to $\lambda\chi$ is a bijection, whose inverse sends $\chi$ to $\overline{\lambda}\chi$.
:::

## 직관

$\lambda(g)$는 $0$이 아닌 복소수이므로 $\lambda(g)\rho(g)$는 $\rho(g)$에 수 하나를 곱한 것일 뿐입니다. 곱이 지켜지는 것은 $\lambda$도 $\rho$도 곱을 지키고 스칼라는 선형사상과 자유롭게 자리를 바꾸기 때문입니다((1)). 대각합은 스칼라를 밖으로 꺼내므로 지표는 $\lambda\chi_\rho$입니다((2)). 그리고 부분공간은 $0$이 아닌 수를 곱해도 그대로이므로, $\rho(g)$로 불변인 것과 $\lambda(g)\rho(g)$로 불변인 것이 같습니다((3)).

$|\lambda(g)| = 1$이라 내적의 각 항에서 $\lambda(g)\overline{\lambda(g)} = 1$이 상쇄되므로 내적도 그대로입니다((4)). 그래서 1차원 지표를 곱하는 것은 지표표의 행들을 서로 바꾸어 놓기만 하고, 이미 아는 기약 지표에서 새 기약 지표를 만드는 손쉬운 방법이 됩니다((5)). 다만 곱해서 같은 지표가 다시 나올 수도 있어서, 새것인지는 값을 비교해 확인해야 합니다.

## 증명

:::idea
(1)은 $\lambda$와 $\rho$가 준동형이라는 것과 스칼라배와 합성의 법칙입니다. (2)는 대각합의 선형성, (3)은 $\lambda(g) \ne 0$이라는 것, (4)는 $\lambda\overline{\lambda} = u_G$입니다. (5)는 (1)–(3)을 기약 표현에 쓰고, $\overline{\lambda}$를 곱하면 되돌아온다는 것으로 전단사를 봅니다.
:::

:::proof
**1의 증명.** $g, h \in G$라 하자. $\lambda$는 준동형이므로 $\lambda(gh) = \lambda(g)\lambda(h)$이고, [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(gh) = \rho(g) \circ \rho(h)$이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (2)의 (ii)를 두 번 쓰고 (1)의 벡터공간 $L(V, V)$의 스칼라배의 성질을 쓰면
$$
\begin{aligned}
&(\lambda(g)\rho(g)) \circ (\lambda(h)\rho(h)) \\
&\quad = \lambda(g)\bigl(\rho(g) \circ (\lambda(h)\rho(h))\bigr) \\
&\quad = \lambda(g)\bigl(\lambda(h)(\rho(g) \circ \rho(h))\bigr) \\
&\quad = (\lambda(g)\lambda(h))\rho(gh) \\
&\quad = \lambda(gh)\rho(gh)
\end{aligned}
$$
이다. [[linear-characters|1차원 지표]]의 (1)에 의해 $\lambda(e) = 1$이고 군의 표현의 (1)에 의해 $\rho(e) = i_V$이므로 $(\lambda\rho)(e) = i_V$이다. 앞의 등식을 $(g, g^{-1})$과 $(g^{-1}, g)$에 쓰면 $(\lambda\rho)(g) \circ (\lambda\rho)(g^{-1}) = (\lambda\rho)(e) = i_V$이고 $(\lambda\rho)(g^{-1}) \circ (\lambda\rho)(g) = i_V$이다. [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (1)에 의해 $(\lambda\rho)(g) \in GL(V)$이고 그 역함수는 $(\lambda\rho)(g^{-1})$이다. 따라서 $\lambda\rho$는 군 $G$에서 군 $GL(V)$로의 준동형이고, $(V, \lambda\rho)$는 공간이 $V$인 표현이다.

**2의 증명.** [[character-of-a-representation|표현의 지표]]의 정의와 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (i)에 의해 $\chi_{\lambda\rho}(g) = \operatorname{tr}(\lambda(g)\rho(g)) = \lambda(g)\operatorname{tr}\rho(g) = \lambda(g)\chi_\rho(g)$이다.

**3의 증명.** $g \in G$이고 $w \in W$라 하자. 부분공간은 스칼라배에 대해 닫혀 있으므로 $\rho(g)w \in W$이면 $\lambda(g)\rho(g)w \in W$이다. 거꾸로 [[linear-characters|1차원 지표]]의 정의에 의해 $\lambda(g) \in \mathbb{C}^{\times}$, 곧 $\lambda(g) \ne 0$이므로 $\lambda(g)\rho(g)w \in W$이면 $\rho(g)w = \lambda(g)^{-1}(\lambda(g)\rho(g)w) \in W$이다. 따라서 [[subrepresentation|부분표현]]의 정의에 의해 첫 문장이 성립한다. 두 표현은 공간이 같고 불변 부분공간 전체가 같으므로, [[irreducible-representation|기약 표현]]의 정의에 의해 둘째 문장이 성립한다.

**4의 증명.** $g \in G$이면 [[complex-conjugate|켤레복소수]]의 (2)에 의해 $\overline{\lambda(g)f_2(g)} = \overline{\lambda(g)}\,\overline{f_2(g)}$이고, 1차원 지표의 (5)에 의해 $\lambda(g)\overline{\lambda(g)} = (\lambda\overline{\lambda})(g) = u_G(g) = 1$이다. 따라서 [[class-function|류함수와 그 내적]]의 정의의 합의 각 항에서
$$
\begin{aligned}
&(\lambda f_1)(g)\,\overline{(\lambda f_2)(g)} \\
&\quad = \lambda(g)\overline{\lambda(g)}\, f_1(g)\overline{f_2(g)} \\
&\quad = f_1(g)\overline{f_2(g)}
\end{aligned}
$$
이고, 두 내적은 같은 항의 합에 $1/|G|$을 곱한 것이다.

**5의 증명.** $\chi \in \operatorname{Irr}(G)$이면 [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\chi = \chi_\rho$인 기약 표현 $(V, \rho)$가 있다. (3)에 의해 $(V, \lambda\rho)$는 기약 표현이고 (2)에 의해 그 지표는 $\lambda\chi$이므로 $\lambda\chi \in \operatorname{Irr}(G)$이다. 기약 지표 전체의 (4)에 의해 $d_{\lambda\chi}$와 $d_\chi$는 모두 $\dim_{\mathbb{C}} V$이다.

1차원 지표의 (5)에 의해 $\overline{\lambda}$도 $G$의 1차원 지표이므로, 앞 문단에 의해 $\chi$를 $\overline{\lambda}\chi$로 보내는 함수도 $\operatorname{Irr}(G)$에서 $\operatorname{Irr}(G)$로 간다. $\mathbb{C}$의 곱셈은 결합법칙과 교환법칙을 만족하므로 점마다의 곱도 그렇고, 1차원 지표의 (5)에 의해 $\overline{\lambda}(\lambda\chi) = (\lambda\overline{\lambda})\chi = u_G\chi = \chi$이며 같은 까닭으로 $\lambda(\overline{\lambda}\chi) = \chi$이다. 따라서 두 함수는 서로의 역함수이고, $\chi$를 $\lambda\chi$로 보내는 함수는 전단사이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤₙ에서는 곱하면 첨자가 더해진다]
$n$이 자연수이고 $\omega = \omega_n$이라 하자. $(\mathbb{Z}_n, +)$의 1차원 표현 $(\mathbb{C}^1, \rho)$의 지표가 $\lambda_j$이면, (2)에 의해 $\lambda_k$를 곱한 표현의 지표는 $\lambda_k\lambda_j$이고 그 $[m]$에서의 값은 [[representation-examples|표현의 예]]의 (4)의 (i)에 의해 $\omega^{mk}\omega^{mj} = \omega^{m(j+k)} = \lambda_{j+k}([m])$입니다. 곧 $\lambda_k\lambda_j = \lambda_{j+k}$이고, 같은 항목의 (4)의 (ii)에 의해 이것은 $j + k$를 $n$으로 나눈 나머지 $r$에 대한 $\lambda_r$입니다. 예를 들어 $n = 3$이면 $\lambda_1$에 $\lambda_2$를 곱하면 $\lambda_0 = u_{\mathbb{Z}_3}$가 됩니다. (5)의 전단사는 여기서 "첨자에 $k$를 더하고 $n$으로 나눈 나머지를 잡는" 함수입니다.
:::

:::counterexample[1차원 지표가 아닌 함수를 곱하면 표현이 되지 않는다]
$\lambda$ 자리에 $f = 2u_G$, 곧 늘 값이 $2$인 함수를 놓으면 $(f\rho)(e) = 2\rho(e) = 2i_V$입니다. $V \ne \{0_V\}$이면 이것은 $i_V$가 아니므로 $f\rho$는 준동형이 아니고, $(V, f\rho)$는 표현이 아닙니다. (1)의 증명에서 $\lambda(e) = 1$과 $\lambda(gh) = \lambda(g)\lambda(h)$가 둘 다 쓰입니다.
:::

:::counterexample[1차원 지표를 곱해도 지표가 바뀌지 않을 수 있다]
$\lambda \ne u_G$여도 $\lambda\chi = \chi$일 수 있습니다. 정칙 표현 $(\mathbb{C}^G, \rho_{\mathrm{reg}})$의 지표는 [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (i)에 의해 $e$에서만 $0$이 아니므로, $\lambda(e) = 1$인 어떤 1차원 지표를 곱해도 $\lambda\chi_{\rho_{\mathrm{reg}}} = \chi_{\rho_{\mathrm{reg}}}$입니다. 그래서 (5)로 새 기약 지표를 얻으려면, 곱한 것이 이미 아는 것과 다른지를 값으로 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$\lambda = u_G$이면 $(V, \lambda\rho)$는 무엇인가?]
모든 $g$에서 $(\lambda\rho)(g) = 1 \cdot \rho(g) = \rho(g)$이므로 $(V, \rho)$ 자신입니다.
:::

:::check[$(V, \rho)$가 자명한 $1$차원 표현이면 $\lambda$를 곱한 표현의 지표는 무엇인가?]
자명한 $1$차원 표현의 지표는 $u_G$이므로 (2)에 의해 $\lambda u_G = \lambda$입니다. 곧 모든 1차원 지표는 자명한 지표에 그 1차원 지표를 곱한 것입니다.
:::

:::check[$V = \{0_V\}$이면 (3)은 무엇을 말하는가?]
불변 부분공간은 $\{0_V\}$ 하나뿐이고 양쪽 모두 같습니다. 기약 표현의 정의는 $V \ne \{0_V\}$를 요구하므로 두 표현 모두 기약이 아니고, 둘째 문장도 성립합니다.
:::
