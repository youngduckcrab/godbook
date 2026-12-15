---
title: 기약 지표 전체
title_en: The Set of Irreducible Characters
aliases: [기약 지표의 집합, Irr(G), 지표표, irreducible characters, set of irreducible characters, character table]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 기약 표현의 지표가 되는 함수 전체의 집합을 Irr(G) 로 쓴다. 표현을 모으지 않고 함수를 모으므로, 동형인 기약 표현들은 원소 하나를 준다. Irr(G) 의 원소는 류함수이고 서로 정규직교하며, Irr(G) 는 원소가 켤레류의 개수 이하인 유한집합이다. 모든 표현의 지표는 기약 지표들의 일차결합이고, 그 계수는 기약 성분의 개수이다. Irr(G) × 𝒦 위의 함수로 지표표를 정의한다.
requires: [group, complex-field, complex-conjugate, complex-finite-sum, complex-inner-product-space, orthogonality-in-complex-inner-product-space, span-and-independence-over-a-field, dimension-over-a-field, vector-space-over-a-field, finite-set, subset-of-finite-set, function-space-on-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, conjugacy-class, number-groups, integers-modulo-n, roots-of-unity, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, complete-reducibility, permutation-representation, permutation-representation-splits, character-of-a-representation, class-function, orthogonality-of-irreducible-characters, character-of-permutation-representation, multiplicity-of-irreducible-representation, character-determines-representation, irreducibility-criterion]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "10장 Orthogonality Relations, 첫 문단, Corollary 10.2 (p.45); 11장 Main Theorem of Character Theory, 11.4절 Exercises on Character Table 첫 문단 (p.52); 12장 Examples, 첫 문단 (p.55), 12.2절, Example 12.5 (p.57); 2장, Example 2.17, Exercise 2.19 (p.14); 10장, Exercise 10.8 (p.47)"
    checked: original
    note: "출처 10장 첫 문단(p.45)은 기약 표현의 지표를 irreducible characters 라 부르고, 그 개수가 유한하며 켤레류의 개수와 같다는 것을 뒤에서 증명한다고 적는다. 출처는 기약 지표를 χ₁, χ₂, … 로 늘어놓아 쓰고 그 집합에 기호를 두지 않는다. Irr(G) 는 이 사이트가 쓰는 기호이다. Corollary 10.2(p.45)는 기약 지표가 C[G] 에서 일차독립이고 개수가 유한하다(C[G] 의 차원 |G| 이하)고 진술한다. (3)은 같은 논법을 류함수의 공간에 써서 |𝒦| 이하라고 진술하고, 서로 다른 원소의 열을 하나씩 늘리는 귀납으로 Irr(G) 가 유한집합임을 보인다. 11.4절 첫 문단(p.52)은 지표표를 켤레류의 개수 h 를 크기로 하는 복소 정사각행렬 X 로 생각할 수 있다고 적는다. 이 항목은 기약 지표와 켤레류를 늘어놓지 않고 Irr(G) × 𝒦 위의 함수로 정의한다. 12장 첫 문단(p.55)은 지표표를 행에 기약 지표, 열에 켤레류를 둔 h × h 행렬로 그리고, 첫 행 χ₁ 의 값을 모두 1, 항등원의 열을 차원 n_i 로 적는다. 예시 'ℤₙ의 기약 지표 전체와 ℤ₃의 지표표'는 Example 12.5(p.57)의 Z/nZ 의 지표 χ_r(s) = e^{2πirs/n} 과 같은 대상이고, 2장 Exercise 2.19(p.14)는 Z/nZ 의 1차원 표현이 정확히 n 개라는 것을 보이게 한다. 반례 '원소가 둘 이상인 군에서 정칙 표현의 지표는 Irr(G)의 원소가 아니다'는 2장 Example 2.17(p.14)의 '|G| ≥ 2 이면 정칙 표현은 기약이 아니다' 와 10장 Exercise 10.8(p.47)과 같은 결론이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples (p.35); 3.8절 Character tables, examples (p.40)"
    checked: original
    note: "출처 3.8절 첫 문단(p.40)은 기약 표현의 지표를 켤레류를 열로, 지표를 행으로 하는 지표표로 늘어놓고, 자명한 표현의 행은 모두 1 이며 항등원의 열은 기약 표현의 차원이라고 적는다. (1)의 u_G ∈ Irr(G) 와 (4)가 이 두 관찰에 해당한다. 3.3절(p.35)의 첫 예(Finite abelian groups)는 유한 아벨군에서 원소마다 켤레류이므로 기약 표현의 개수가 |G| 라 하고, ℤ_n 의 기약 표현이 ρ(m) = e^{2πim/n} 의 거듭제곱 ρ^k(k = 0, …, n − 1)들이라고 쓴다. 예 'ℤₙ의 기약 지표 전체와 ℤ₃의 지표표'는 같은 결론을 (3)의 개수 비교로 얻은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$, 기약 지표, $u_G$는 [[character-of-a-representation|표현의 지표]], 류함수, 내적 $\langle \cdot, \cdot \rangle_G$, 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. $\mathbb{C}^G$와 그 연산은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 합 $\sum_{\chi \in A}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**기약 지표 전체.** $f \in \mathbb{C}^G$ 가운데 $f = \chi_V$인 $G$의 기약 표현 $(V, \rho)$가 있는 것 전체의 집합을
$$
\begin{aligned}
\operatorname{Irr}(G) = \{&f \in \mathbb{C}^G : \text{어떤 기약} \\
&\text{표현 } (V, \rho) \text{에서 } f = \chi_V\}
\end{aligned}
$$
로 쓰고 $G$의 **기약 지표 전체**(set of irreducible characters)라 한다. 그 원소는 표현의 지표의 뜻에서 기약 지표이고, 거꾸로 모든 기약 지표는 $\operatorname{Irr}(G)$의 원소이다. $\operatorname{Irr}(G)$는 표현의 집합이 아니라 함수의 집합이다.

**지표표.** $(\chi, C) \in \operatorname{Irr}(G) \times \mathcal{K}$에서의 값이 $\chi(a)$($a$는 $C$의 아무 원소)인 함수 $\operatorname{Irr}(G) \times \mathcal{K} \to \mathbb{C}$를 $G$의 **지표표**(character table)라 한다. 아래 (1)에 의해 $\chi$는 류함수이므로 이 값은 $a$의 선택에 따라 달라지지 않는다.

다음이 성립한다.

1. (류함수와 정규직교) $\operatorname{Irr}(G)$의 원소는 류함수이다. $\chi, \psi \in \operatorname{Irr}(G)$이면 $\langle \chi, \psi \rangle_G$는 $\chi = \psi$일 때 $1$이고 $\chi \ne \psi$일 때 $0$이다. $u_G \in \operatorname{Irr}(G)$이다.
2. (기약 지표를 갖는 표현) $(V, \rho)$가 $G$의 표현이고 $\chi_V \in \operatorname{Irr}(G)$이면 $(V, \rho)$는 기약 표현이다. 기약 표현 $(V, \rho)$, $(W, \rho')$에 대하여 $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\chi_V = \chi_W$일 때이다.
3. (유한집합) $r$가 $0$ 이상인 정수이고 $\chi_1, \dots, \chi_r$이 $\operatorname{Irr}(G)$의 원소의 열로서 $i \ne j$이면 $\chi_i \ne \chi_j$라 하자. 그러면 이 열은 $\langle \cdot, \cdot \rangle_G$에 대한 정규직교 열이고 $\mathbb{C}^G$에서 일차독립이며 $r \le |\mathcal{K}|$이다. 따라서 $\operatorname{Irr}(G)$는 유한집합이고 $1 \le |\operatorname{Irr}(G)| \le |\mathcal{K}|$이다.
4. (차원) $\chi \in \operatorname{Irr}(G)$이면 $\chi(e) = \iota(d)$인 자연수 $d$가 정확히 하나 있고, $\chi_V = \chi$인 $G$의 모든 표현 $(V, \rho)$에서 $\dim_{\mathbb{C}} V = d$이다.
5. (지표의 전개) $(V, \rho)$가 $G$의 표현이면
   $$
   \chi_V = \sum_{\chi \in \operatorname{Irr}(G)} \langle \chi_V, \chi \rangle_G\, \chi
   $$
   이다. 각 $\chi \in \operatorname{Irr}(G)$에서 $\langle \chi_V, \chi \rangle_G = \iota(m_\chi)$이고, 여기서 $m_\chi$는 $\chi_U = \chi$인 아무 기약 표현 $(U, \sigma)$에 대하여 $(V, \rho)$에서 $(U, \sigma)$의 기약 성분의 개수이다. 또
   $$
   \langle \chi_V, \chi_V \rangle_G = \sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)^2
   $$
   이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Representations and their dimension, isomorphism $\cong$ of representations, irreducible representations, the character $\chi_V$, irreducible characters, $u_G$, class functions, the inner product $\langle \cdot, \cdot \rangle_G$, the set $\mathcal{K}$ of conjugacy classes and multiplicities are those of the corresponding entries. $\mathbb{C}^G$ and its operations, orthonormal lists, linear independence and sums $\sum_{\chi \in A}$ are those of the corresponding entries. Real numbers written in place of complex numbers follow the reading convention (3) of the entry on the complex field.

**The set of irreducible characters.** The set of those $f \in \mathbb{C}^G$ for which there is an irreducible representation $(V, \rho)$ of $G$ with $f = \chi_V$ is written
$$
\begin{aligned}
\operatorname{Irr}(G) = \{&f \in \mathbb{C}^G : f = \chi_V \text{ for} \\
&\text{some irreducible} \\
&\text{representation } (V, \rho)\}
\end{aligned}
$$
and called the **set of irreducible characters** of $G$. Its elements are irreducible characters in the sense of the entry on characters, and conversely every irreducible character is an element of $\operatorname{Irr}(G)$. $\operatorname{Irr}(G)$ is a set of functions, not a set of representations.

**Character table.** The function $\operatorname{Irr}(G) \times \mathcal{K} \to \mathbb{C}$ whose value at $(\chi, C)$ is $\chi(a)$ ($a$ any element of $C$) is called the **character table** of $G$. By (1) below $\chi$ is a class function, so this value does not depend on the choice of $a$.

The following hold.

1. (Class functions, orthonormality) The elements of $\operatorname{Irr}(G)$ are class functions. If $\chi, \psi \in \operatorname{Irr}(G)$, then $\langle \chi, \psi \rangle_G$ is $1$ when $\chi = \psi$ and $0$ when $\chi \ne \psi$. $u_G \in \operatorname{Irr}(G)$.
2. (Representations with an irreducible character) If $(V, \rho)$ is a representation of $G$ with $\chi_V \in \operatorname{Irr}(G)$, then $(V, \rho)$ is irreducible. For irreducible representations $(V, \rho)$ and $(W, \rho')$, $(V, \rho) \cong (W, \rho')$ exactly when $\chi_V = \chi_W$.
3. (A finite set) Let $r$ be an integer with $r \ge 0$ and let $\chi_1, \dots, \chi_r$ be a list of elements of $\operatorname{Irr}(G)$ with $\chi_i \ne \chi_j$ whenever $i \ne j$. Then this list is orthonormal for $\langle \cdot, \cdot \rangle_G$, it is linearly independent in $\mathbb{C}^G$, and $r \le |\mathcal{K}|$. Hence $\operatorname{Irr}(G)$ is a finite set and $1 \le |\operatorname{Irr}(G)| \le |\mathcal{K}|$.
4. (Dimension) If $\chi \in \operatorname{Irr}(G)$, there is exactly one natural number $d$ with $\chi(e) = \iota(d)$, and $\dim_{\mathbb{C}} V = d$ for every representation $(V, \rho)$ of $G$ with $\chi_V = \chi$.
5. (Expansion of a character) If $(V, \rho)$ is a representation of $G$, then
   $$
   \chi_V = \sum_{\chi \in \operatorname{Irr}(G)} \langle \chi_V, \chi \rangle_G\, \chi.
   $$
   For each $\chi \in \operatorname{Irr}(G)$ we have $\langle \chi_V, \chi \rangle_G = \iota(m_\chi)$, where $m_\chi$ is the multiplicity of $(U, \sigma)$ in $(V, \rho)$ for any irreducible representation $(U, \sigma)$ with $\chi_U = \chi$. Moreover
   $$
   \langle \chi_V, \chi_V \rangle_G = \sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)^2.
   $$
:::

## 직관

기약 표현은 공간과 사상을 마음대로 바꾸어 얼마든지 많이 만들 수 있지만, 동형인 것끼리는 [[character-of-a-representation|표현의 지표]]가 같습니다. 그래서 기약 표현을 모으는 대신 그 지표, 곧 $\mathbb{C}^G$의 함수를 모으면, 동형인 표현들은 모두 같은 원소 하나가 됩니다. 책장의 같은 책 여러 권을 제목 하나로 적는 것과 비슷합니다. 제목만 보고도 어떤 책인지 알 수 있듯이, [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]에 의해 함수만 보고도 기약 표현이 동형인 것까지 정해집니다.

이 함수들은 서로 정규직교이므로 일차독립이고, 류함수의 공간은 켤레류의 개수만큼의 차원을 가지므로 $\operatorname{Irr}(G)$는 그보다 많은 원소를 가질 수 없습니다. 그리고 모든 표현의 지표는 이 함수들의 합으로 쓰이며, 그 계수가 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]입니다. 다음 항목은 이 개수가 켤레류의 개수와 정확히 같다는 것을 보입니다.

## 증명

:::idea
(1)은 기약 지표의 직교 관계를 함수의 말로 옮긴 것입니다. (3)에서 유한집합임을 보일 때는 서로 다른 원소의 열을 하나씩 늘려 가다가, 늘릴 수 없으면 그때까지의 원소가 전부이고, 길이 $|\mathcal{K}| + 1$까지 늘어나면 일차독립과 차원이 어긋난다는 것을 씁니다. (5)는 기약 분해의 조각을 그 지표로 나누어 더합니다.
:::

:::hint
- 류함수 전체가 $|\mathcal{K}|$차원이라는 것은 [[class-function|류함수와 그 내적]]의 (2)이고, 일차독립인 열의 길이가 차원 이하라는 것은 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)입니다.
- (5)에서 조각을 지표로 나누는 것은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)입니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리킨다. [[class-function|류함수와 그 내적]]의 (4)에 의해 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$ 위의 복소 내적이다. 정의의 두 문장(원소는 기약 지표이고, 기약 지표는 원소이다)은 기약 지표가 기약 표현의 지표라는 [[character-of-a-representation|표현의 지표]]의 정의 그대로이다.

**1의 증명.** $\chi \in \operatorname{Irr}(G)$이면 $\chi = \chi_V$인 표현이 있으므로 류함수와 그 내적의 (1)에 의해 $\chi$는 류함수이다. $\chi = \chi_V$, $\psi = \chi_W$인 기약 표현 $(V, \rho)$, $(W, \rho')$을 잡자. [[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]의 (3)에 의해 $\langle \chi, \psi \rangle_G$는 $(V, \rho) \cong (W, \rho')$이면 $1$, 아니면 $0$이고, 같은 항목의 (4)에 의해 $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\chi = \psi$일 때이다. $\mathbb{C}^1$ 위의 자명한 표현은 $1$차원이므로 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약이고, 그 지표는 표현의 지표의 (5)의 (ii)에 의해 $u_G$이므로 $u_G \in \operatorname{Irr}(G)$이다.

**2의 증명.** $\chi_V = \chi_U$인 기약 표현 $(U, \sigma)$가 있다. [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $(V, \rho) \cong (U, \sigma)$이고, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (ii)와 기약 표현의 (2)에 의해 $(V, \rho)$는 기약 표현이다. 둘째 문장은 기약 지표의 직교 관계의 (4)이다.

**3의 증명.** 열 $\chi_1, \dots, \chi_r$에서 (1)에 의해 $\langle \chi_i, \chi_j \rangle_G$는 $i = j$이면 $1$, $i \ne j$이면($\chi_i \ne \chi_j$이므로) $0$이다. 따라서 이 열은 정규직교 열이고, [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]]의 (8)에 의해 $\mathbb{C}^G$에서 일차독립이다. (1)에 의해 모든 $\chi_i$는 류함수 전체의 부분공간 $U$에 들고, $U$는 벡터공간이며([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)) 같은 항목의 (5)에 의해 이 열은 $U$에서도 일차독립이다. 류함수와 그 내적의 (2)에 의해 $\dim_{\mathbb{C}} U = |\mathcal{K}|$이므로 [[dimension-over-a-field|체 위의 차원]]의 (5)의 (i)에 의해 $r \le |\mathcal{K}|$이다.

유한집합임을 보이자. $m \ge 0$인 정수마다 명제 $Q_m$을 "$\operatorname{Irr}(G)$의 원소의 열로서 길이가 $m$이고 서로 다른 첨자에서 값이 다른 것이 있거나, $\operatorname{Irr}(G)$는 원소가 $m$개보다 적은 유한집합이다"로 두고 $m$에 대한 귀납으로 모든 $Q_m$을 보인다. $Q_0$은 빈 열이 있으므로 참이다. $Q_m$이 참이라 하자. 둘째 경우이면 원소가 $m + 1$개보다도 적으므로 $Q_{m+1}$이 참이다. 첫째 경우이면 그런 열 $\chi_1, \dots, \chi_m$을 잡고 $R = \{\chi_1, \dots, \chi_m\}$으로 두자. $i$를 $\chi_i$로 보내는 함수 $\{1, \dots, m\} \to R$는 전단사이므로 $R$는 원소가 $m$개인 유한집합이다([[finite-set|유한집합과 원소의 개수]]). $R = \operatorname{Irr}(G)$이면 $\operatorname{Irr}(G)$는 원소가 $m$개, 곧 $m + 1$개보다 적은 유한집합이다. $R \ne \operatorname{Irr}(G)$이면 $R$에 들지 않는 $\psi \in \operatorname{Irr}(G)$가 있고, 열 $\chi_1, \dots, \chi_m, \psi$는 길이가 $m + 1$이고 서로 다른 첨자에서 값이 다르다. 어느 경우든 $Q_{m+1}$이 참이다.

이제 $m = |\mathcal{K}| + 1$로 두면, 앞 문단에 의해 길이 $|\mathcal{K}| + 1$인 그런 열은 없으므로 $Q_m$의 둘째 경우가 성립한다. 곧 $\operatorname{Irr}(G)$는 원소가 $|\mathcal{K}| + 1$개보다 적은 유한집합이고, $|\operatorname{Irr}(G)| \le |\mathcal{K}|$이다. (1)에 의해 $u_G \in \operatorname{Irr}(G)$이므로 $\operatorname{Irr}(G) \ne \emptyset$이고 $|\operatorname{Irr}(G)| \ge 1$이다.

**4의 증명.** $\chi = \chi_W$인 기약 표현 $(W, \rho')$을 잡고 $d = \dim_{\mathbb{C}} W$로 두자. 기약 표현은 $W \ne \{0_W\}$이므로 $d \ge 1$이고, 표현의 지표의 (1)에 의해 $\chi(e) = \iota(d)$이다. $(V, \rho)$가 $\chi_V = \chi$인 표현이면 같은 (1)에 의해 $\iota(\dim_{\mathbb{C}} V) = \chi_V(e) = \iota(d)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이므로 $\dim_{\mathbb{C}} V = d$이고, 같은 이유로 $\chi(e) = \iota(d')$인 정수 $d'$은 $d$뿐이다.

**5의 증명.** [[complete-reducibility|기약 표현으로의 분해]]의 (2)에 의해 $V$는 기약인 $G$-불변 부분공간 $W_1, \dots, W_k$의 내부 직합이고, 표현의 지표의 (4)의 (i)에 의해 $\chi_V = \sum_{i=1}^{k} \chi_{W_i}$이다. 각 $\chi_{W_i}$는 $\operatorname{Irr}(G)$의 원소이므로 함수 $p : \{1, \dots, k\} \to \operatorname{Irr}(G)$, $p(i) = \chi_{W_i}$가 있다. $\chi \in \operatorname{Irr}(G)$마다 $X_\chi = \{i : \chi_{W_i} = \chi\}$로 두면, (3)에 의해 $\operatorname{Irr}(G)$는 유한집합이므로 합의 (8)과 (4)의 (iii)에 의해
$$
\chi_V = \sum_{\chi \in \operatorname{Irr}(G)} \sum_{i \in X_\chi} \chi = \sum_{\chi \in \operatorname{Irr}(G)} |X_\chi| \cdot \chi
$$
이다(열의 합은 합의 (2)의 (i)로 $\{1, \dots, k\}$ 위의 합으로 본다). [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)와 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $|X_\chi| \cdot \chi = \iota(|X_\chi|)\,\chi$이다.

$(U, \sigma)$가 $\chi_U = \chi$인 기약 표현이면, 기약 지표의 직교 관계의 (4)에 의해 $\chi_{W_i} = \chi$인 것은 정확히 $(W_i, \rho_{W_i}) \cong (U, \sigma)$일 때이므로, $X_\chi$는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (1)의 $E$와 같다. 따라서 $|X_\chi| = m_\chi$이고, 기약 성분의 개수의 (2)에 의해 $\iota(m_\chi) = \langle \chi_V, \chi_U \rangle_G = \langle \chi_V, \chi \rangle_G$이다. 이것으로 첫 등식과 둘째 문장이 나온다.

마지막 등식을 보이자. $r = |\operatorname{Irr}(G)|$로 두고 $\operatorname{Irr}(G)$의 나열 $h : \{1, \dots, r\} \to \operatorname{Irr}(G)$를 하나 잡으면, 합의 정의에 의해 $\chi_V = \sum_{s=1}^{r} \iota(m_{h(s)})\, h(s)$이다. [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (3)의 (ii)와 (1)에 의해
$$
\begin{aligned}
&\langle \chi_V, \chi_V \rangle_G \\
&\quad = \sum_{s=1}^{r} \sum_{t=1}^{r} \iota(m_{h(s)})\, \overline{\iota(m_{h(t)})} \\
&\qquad\quad \cdot \langle h(s), h(t) \rangle_G
\end{aligned}
$$
이다. $h$는 단사이므로 $\langle h(s), h(t) \rangle_G$는 $s = t$일 때 $1$, $s \ne t$일 때 $0$이다. 안쪽 합은 [[complex-finite-sum|복소수의 유한 합]]을 합의 (2)의 (iii)으로 집합 위의 합으로 보고 합의 (4)의 (iv)를 쓰면 $t = s$인 항 하나만 남는다. [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{\iota(m)} = \iota(m)$이므로 합은 $\sum_{s=1}^{r} \iota(m_{h(s)})^2$이고, 합의 정의에 의해 이것은 $\sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)^2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤₙ의 기약 지표 전체와 ℤ₃의 지표표]
$n$이 자연수이고 $G = \mathbb{Z}_n$([[number-groups|수로 이루어진 군]]의 (4))이라 합시다. $0 \le k \le n - 1$마다 [[representation-examples|표현의 예]]의 (4)의 $\lambda_k$로 정한 $\mathbb{C}^1$ 위의 $1$차원 표현은 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약이고, 그 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)에 의해 함수 $\lambda_k$ 자신입니다. 따라서 $\lambda_0, \dots, \lambda_{n-1} \in \operatorname{Irr}(G)$입니다. 표현의 예의 (4)의 (ii)에 의해 $0 \le k < k' \le n - 1$이면 $n \nmid k' - k$이므로 $\lambda_k \ne \lambda_{k'}$이고, 이 $n$개는 서로 다릅니다.

$\mathbb{Z}_n$은 아벨군이므로 [[conjugacy-class|켤레류]]의 (3)에 의해 켤레류는 모두 원소가 하나이고, $g$를 $\{g\}$로 보내는 전단사로 $|\mathcal{K}| = n$입니다([[integers-modulo-n|법 n의 정수]]). (3)에 의해 $|\operatorname{Irr}(G)| \le n$이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\operatorname{Irr}(\mathbb{Z}_n) = \{\lambda_0, \dots, \lambda_{n-1}\}$입니다.

$n = 3$, $\omega = \omega_3$이면 [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\omega^3 = 1$이고, 지표표의 값 $\lambda_k([j]) = \omega^{jk}$를 행 $\lambda_0, \lambda_1, \lambda_2$, 열 $\{[0]\}, \{[1]\}, \{[2]\}$로 늘어놓으면

| | $\{[0]\}$ | $\{[1]\}$ | $\{[2]\}$ |
|---|---|---|---|
| $\lambda_0$ | $1$ | $1$ | $1$ |
| $\lambda_1$ | $1$ | $\omega$ | $\omega^2$ |
| $\lambda_2$ | $1$ | $\omega^2$ | $\omega$ |

입니다($\omega^4 = \omega$). 표의 줄과 칸의 순서는 늘어놓기 위해 정한 것이고, 지표표 자체는 순서가 없는 함수입니다.
:::

:::counterexample[원소가 둘 이상인 군에서 정칙 표현의 지표는 Irr(G)의 원소가 아니다]
모든 표현의 지표가 $\operatorname{Irr}(G)$에 드는 것은 아닙니다. $|G| \ge 2$이면 [[permutation-representation-splits|순열 표현의 분해]]의 (5)의 (ii)에 의해 정칙 표현([[permutation-representation|순열 표현과 정칙 표현]]의 (5))은 기약 표현이 아니므로, (2)에 의해 그 지표 $\chi_{\mathrm{reg}}$는 $\operatorname{Irr}(G)$의 원소가 아닙니다. [[character-of-permutation-representation|순열 표현의 지표]]의 (5)의 (ii)로 계산하면 $\langle \chi_{\mathrm{reg}}, \chi_{\mathrm{reg}} \rangle_G = |G| \ne 1$이어서 (1)과도 맞습니다. $|G| = 1$이면 정칙 표현은 $1$차원 자명한 표현이고 그 지표는 $u_G \in \operatorname{Irr}(G)$입니다.
:::

## 확인 질문

:::check[$G$가 원소가 하나인 군이면 $\operatorname{Irr}(G)$는 무엇인가?]
켤레류는 $\{e\}$ 하나이므로 $|\mathcal{K}| = 1$이고, (3)에 의해 $|\operatorname{Irr}(G)| \le 1$입니다. (1)에 의해 $u_G \in \operatorname{Irr}(G)$이므로 $\operatorname{Irr}(G) = \{u_G\}$입니다.
:::

:::check[$\chi \in \operatorname{Irr}(G)$이면 $2\chi$도 $\operatorname{Irr}(G)$의 원소인가?]
아닙니다. 내적의 두 자리의 선형성과 켤레선형성으로 $\langle 2\chi, 2\chi \rangle_G = 4 \langle \chi, \chi \rangle_G = 4$이지만, (1)에 의해 $\operatorname{Irr}(G)$의 원소는 자기 자신과의 내적이 $1$입니다. $2\chi$는 기약 표현의 직합 $V \oplus V$($\chi_V = \chi$)의 지표이긴 합니다.
:::
