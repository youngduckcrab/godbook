---
title: 지표표의 열 직교 관계
title_en: Column Orthogonality of the Character Table
aliases: [열 직교 관계, 둘째 직교 관계, 지표의 둘째 직교 관계, column orthogonality relations, second orthogonality relation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 두 원소 g, h 에서, 모든 기약 지표 χ 에 걸쳐 χ(g) 와 χ(h) 의 켤레의 곱을 더하면 g 와 h 가 켤레일 때 g 의 중심화 부분군의 원소의 개수가 되고, 켤레가 아닐 때 0 이 된다. 지표표의 두 열은 켤레류가 다르면 직교한다. 행의 직교 관계와 함께 지표표의 빈칸을 채우는 데 쓴다.
requires: [group, subgroup, complex-field, complex-conjugate, complex-finite-sum, finite-set, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, conjugacy-class, centralizer-and-normalizer, lagrange-theorem, sums-over-a-finite-group, symmetric-group, sign-of-a-permutation, order-of-symmetric-group, representation-examples, irreducible-representation, character-of-a-representation, class-function, character-of-inverse, orthogonality-of-irreducible-characters, irreducible-characters, characters-span-class-functions, regular-representation-decomposition]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "11장 Main Theorem of Character Theory, 11.2절 The Number of Irreducible Representations, Proposition 11.7 (p.51); 11.4절 Exercises on Character Table, Exercise 11.22 (pp.52–53), Exercise 11.23 (p.53); 12장 Examples, Proposition 12.1 (p.55–56), 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "출처 Proposition 11.7(p.51)은 s 의 켤레류의 원소의 개수를 r_s 라 할 때 Σ χ_i(s) conj χ_i(s) = |G|/r_s 이고, s 와 켤레가 아닌 t 에서 Σ χ_i(s) conj χ_i(t) = 0 이라고 진술한다. 증명은 t 의 켤레류에서 1, 나머지에서 0 인 류함수 f_t 를 Proposition 11.5 로 기약 지표로 펴고 계수 (1/|G|) r_t conj χ_i(t) 를 계산한다. (1)이 이것이고 증명의 길도 같다. 이 항목은 |G|/r_s 를 켤레류의 원소의 개수 공식과 라그랑주 정리로 |C_G(g)| 로 바꿔 쓴다. Exercise 11.22(pp.52–53)는 지표표의 행렬식을 묻고, 힌트는 열 직교 관계로 X^t conj X 가 대각성분 |G|/r_i 인 대각행렬이라고 쓰며 그 곱을 |Z_G(g_i)| 의 곱으로 적는다. (3)은 그 대각행렬의 성분을 지표표의 함수로 적은 것이다. Exercise 11.23(p.53)의 힌트는 켤레 작용의 표현의 지표가 τ(g) = |Z_G(g)| 라고 쓴다. 중심화 부분군의 원소의 개수가 이 항목의 (1)의 값과 같은 수로 나온다. 12장 Proposition 12.1 (6)(p.56)이 같은 두 식을 지표표의 열이 직교한다는 말로 다시 적는다. 예시 '열 직교 관계로 S₃의 2차원 기약 지표의 값 구하기'는 Example 12.6(p.57)과 같은 대상·같은 결론이다. 출처는 행의 직교 관계 ⟨χ₃, χ₁⟩ = ⟨χ₃, χ₂⟩ = 0 으로 a = 0, b = −1 을 구한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절 Orthogonality of characters, Theorem 3.9와 그 뒤 Remark (p.38); 3.8절 Character tables, examples (p.40)"
    checked: original
    note: "출처 Theorem 3.9(p.38)는 모든 기약 표현 V 에 걸친 합 Σ χ_V(g) conj χ_V(h) 가 g 와 h 가 켤레이면 |Z_g|, 아니면 0 이라고 진술한다. (1)이 이것이다. 출처의 증명은 V ⊗ V* 와 C[G] 위의 사상 x ↦ gxh⁻¹ 의 대각합으로 하고, 이 항목은 류함수의 전개로 한다. 그 뒤 Remark(p.38)는 성분이 χ_V(g)/√|Z_g| 인 행렬 U 의 행이 정규직교라 U 가 유니터리이고 따라서 열도 정규직교라는 다른 증명을 적는다. 3.8절 첫 문단(p.40)은 Theorem 3.8 과 3.9 에 의해 지표표의 행과 열이 정규직교라고 적는다. (3)이 열 쪽이다. 예시 '열 직교 관계로 S₃의 2차원 기약 지표의 값 구하기'가 구하는 값은 3.8절(p.40)의 S₃ 지표표의 C₂ 행과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Irr(G) 유한성의 귀납 증명 통독(선택 없음), Singh Lemma 11.6 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 켤레류 $\operatorname{cl}(g)$는 [[conjugacy-class|켤레류]], 중심화 부분군 $C_G(g)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]], 내적 $\langle \cdot, \cdot \rangle_G$와 켤레류 전체의 집합 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (열 직교 관계) $g, h \in G$이면
   $$
   \begin{aligned}
   &\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(h)} \\
   &\quad = \sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi(g)}\,\chi(h)
   \end{aligned}
   $$
   이고, 이 값은 $h \in \operatorname{cl}(g)$이면 $\iota(|C_G(g)|)$, $h \notin \operatorname{cl}(g)$이면 $0$이다. 여기서 $|C_G(g)| \cdot |\operatorname{cl}(g)| = |G|$이다.
2. (같은 원소) $g \in G$이면 $\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(g)} = \iota(|C_G(g)|)$이다. 특히 $g = e$이면 이 값은 $\iota(|G|)$이다.
3. (지표표의 열) $X$가 $G$의 지표표이고 $C, C' \in \mathcal{K}$, $a \in C$이면
   $$
   \sum_{\chi \in \operatorname{Irr}(G)} X(\chi, C)\,\overline{X(\chi, C')}
   $$
   는 $C = C'$이면 $\iota(|C_G(a)|)$, $C \ne C'$이면 $0$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Conjugacy classes $\operatorname{cl}(g)$, centralizers $C_G(g)$, the inner product $\langle \cdot, \cdot \rangle_G$, the set $\mathcal{K}$ of conjugacy classes, $\operatorname{Irr}(G)$ and the character table, and sums are those of the corresponding entries. Real numbers in complex positions follow the convention of (3) of the entry on the complex field.

The following hold.

1. (Column orthogonality) If $g, h \in G$, then
   $$
   \begin{aligned}
   &\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(h)} \\
   &\quad = \sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi(g)}\,\chi(h),
   \end{aligned}
   $$
   and this value is $\iota(|C_G(g)|)$ if $h \in \operatorname{cl}(g)$ and $0$ if $h \notin \operatorname{cl}(g)$. Here $|C_G(g)| \cdot |\operatorname{cl}(g)| = |G|$.
2. (Same element) If $g \in G$, then $\sum_{\chi \in \operatorname{Irr}(G)} \chi(g)\,\overline{\chi(g)} = \iota(|C_G(g)|)$. In particular, for $g = e$ this value is $\iota(|G|)$.
3. (Columns of the character table) If $X$ is the character table of $G$, $C, C' \in \mathcal{K}$ and $a \in C$, then
   $$
   \sum_{\chi \in \operatorname{Irr}(G)} X(\chi, C)\,\overline{X(\chi, C')}
   $$
   is $\iota(|C_G(a)|)$ if $C = C'$ and $0$ if $C \ne C'$.
:::

## 직관

[[orthogonality-of-irreducible-characters|기약 지표의 직교 관계]]는 지표표의 행끼리의 관계입니다. 두 행을 켤레류의 크기로 가중해 곱하고 더하면, 같은 행이면 $|G|$, 다른 행이면 $0$입니다. 이 항목은 열끼리의 관계입니다. 지표표는 행과 열의 개수가 같으므로([[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)) 정사각형이고, 가중치를 알맞게 넣으면 "행이 정규직교이면 열도 정규직교"라는 정사각행렬의 성질이 됩니다.

이 항목의 증명은 행렬을 쓰지 않고 한 켤레류에서만 $1$인 류함수를 기약 지표로 펴서 합니다. 그 펼침의 계수가 바로 한 열의 값이고, 펼친 식을 다른 원소에서 계산하면 두 열의 곱의 합이 나옵니다. 열 직교 관계는 지표표를 만들 때 빈칸을 채우는 데 씁니다. 특히 $h = e$로 두면 한 열과 차원의 열이 직교한다는 식이 됩니다.

## 증명

:::idea
$C = \operatorname{cl}(g)$에서만 $1$인 류함수 $F$를 [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (2)로 펴면 $\chi$의 계수는 $\tfrac{|C|}{|G|}\overline{\chi(g)}$입니다. 이 식을 $h$에서 계산하고 $|G| / |C| = |C_G(g)|$를 씁니다.
:::

:::hint
- $\chi$는 $C$ 위에서 상수이므로 $\sum_{x \in C} \overline{\chi(x)} = |C| \cdot \overline{\chi(g)}$입니다.
- $|C| = [G : C_G(g)]$이고 라그랑주 정리로 $|G| = [G : C_G(g)] \cdot |C_G(g)|$입니다.
:::

:::proof
아래에서 그냥 "합의 ($k$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($k$)를 가리킨다. [[irreducible-characters|기약 지표 전체]]의 (1), (3)에 의해 $\operatorname{Irr}(G)$는 류함수들의 유한집합이다.

**1의 증명.** $C = \operatorname{cl}(g)$로 두고, [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]에 의해 $C_G(g)$가 $G$의 부분군이므로 $c = |C_G(g)|$로 둔다. [[conjugacy-class|켤레류]]의 (2)에 의해 $|C| = [G : C_G(g)]$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해
$$
|G| = [G : C_G(g)] \cdot c = |C| \cdot c
$$
이다. 이것이 (1)의 마지막 문장이다. 특히 $|C| \ge 1$이다($g \in C$, 켤레류의 (1)).

$F = \sum_{x \in C} e_x$로 두면 [[class-function|류함수와 그 내적]]의 (3)에 의해 $F$는 $C$의 원소에서 $1$, 나머지에서 $0$인 류함수이다. $\chi \in \operatorname{Irr}(G)$이면 내적의 정의와 합의 (7)의 (iii)에 의해
$$
\begin{aligned}
\langle F, \chi \rangle_G &= \frac{1}{|G|} \sum_{x \in G} F(x)\,\overline{\chi(x)} \\
&= \frac{1}{|G|} \sum_{x \in C} \overline{\chi(x)}
\end{aligned}
$$
이다. $\chi$는 류함수이므로 류함수와 그 내적의 (1)에 의해 $C$ 위에서 값이 $\chi(g)$이고, 합의 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $\sum_{x \in C} \overline{\chi(x)} = \iota(|C|)\,\overline{\chi(g)}$이다. 따라서
$$
\langle F, \chi \rangle_G = \frac{\iota(|C|)}{\iota(|G|)}\, \overline{\chi(g)}
$$
이다. [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (2)와 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (2)에 의해 $h \in G$에서
$$
\begin{aligned}
F(h) &= \sum_{\chi \in \operatorname{Irr}(G)} \langle F, \chi \rangle_G\, \chi(h) \\
&= \frac{\iota(|C|)}{\iota(|G|)} \sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi(g)}\, \chi(h)
\end{aligned}
$$
이다(둘째 등호는 합의 (6)의 (i)). [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 $\iota(|G|) = \iota(|C|)\,\iota(c)$이고, $\iota(|C|) \ne 0$이다. 양변에 $\iota(|G|)/\iota(|C|) = \iota(c)$를 곱하면
$$
\sum_{\chi \in \operatorname{Irr}(G)} \overline{\chi(g)}\, \chi(h) = \iota(c)\, F(h)
$$
이다. $F(h)$는 $h \in C$이면 $1$, 아니면 $0$이므로 오른쪽은 $h \in C$이면 $\iota(c)$, 아니면 $0$이다.

남은 것은 왼쪽의 두 합이 같다는 것이다. [[complex-conjugate|켤레복소수]]의 (6)에 의해 켤레를 취하는 함수는 환 동형사상이므로 합의 (5)의 (i)과 켤레복소수의 (2), (1)에 의해
$$
\overline{\sum_{\chi} \overline{\chi(g)}\, \chi(h)} = \sum_{\chi} \chi(g)\, \overline{\chi(h)}
$$
이다. 왼쪽의 합은 $\iota(c)$나 $0$이고, 켤레복소수의 (4)에 의해 둘 다 켤레를 취해도 그대로이므로 두 합은 같은 값이다.

**2의 증명.** 켤레류의 (1)에 의해 $g \in \operatorname{cl}(g)$이므로 (1)에서 $h = g$로 둔다. $g = e$이면 $C_G(e) = G$이다(모든 원소가 $e$와 교환된다).

**3의 증명.** $b \in C'$를 잡는다. 지표표의 정의에 의해 $X(\chi, C) = \chi(a)$, $X(\chi, C') = \chi(b)$이다. 켤레류의 (1)에 의해 켤레류 전체는 $G$의 분할이므로, $b \in \operatorname{cl}(a)$인 것은 정확히 $C' = \operatorname{cl}(b) = \operatorname{cl}(a) = C$일 때이다. (1)을 $g = a$, $h = b$에 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[열 직교 관계로 S₃의 2차원 기약 지표의 값 구하기]
$G = S_3$이라 합시다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_3| = 6$이고, [[conjugacy-class|켤레류]]의 (3), (6)에 의해 켤레류는 $\{e\}$, 호환 셋, 길이 $3$인 순환치환 둘의 세 개입니다. [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (3)에 의해 $|\operatorname{Irr}(S_3)| = 3$입니다.

두 기약 지표를 압니다. $u_G$([[irreducible-characters|기약 지표 전체]]의 (1))와, $1$차원이라 [[irreducible-representation|기약 표현]]의 (1)에 의해 기약인 부호 표현([[representation-examples|표현의 예]]의 (3))의 지표 $\operatorname{sgn}$입니다. 호환에서 $1$과 $-1$이므로([[sign-of-a-permutation|치환의 부호]]의 (4)) 서로 다릅니다. 따라서 셋째 기약 지표 $\psi$가 정확히 하나 남습니다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)에 의해 $1 + 1 + d_\psi^2 = 6$이므로 $d_\psi = 2$, 곧 $\psi(e) = 2$입니다.

$\psi$의 나머지 값은 $h = e$로 둔 (1)로 정해집니다. $g$가 호환이면 $e \notin \operatorname{cl}(g)$이므로
$$
\begin{aligned}
0 &= u_G(g)\,\overline{u_G(e)} + \operatorname{sgn}(g)\,\overline{\operatorname{sgn}(e)} \\
&\quad + \psi(g)\,\overline{\psi(e)} \\
&= 1 - 1 + 2\psi(g)
\end{aligned}
$$
이고 $\psi(g) = 0$입니다. $g$가 길이 $3$인 순환치환이면 부호가 $1$이므로 $0 = 1 + 1 + 2\psi(g)$이고 $\psi(g) = -1$입니다.

(2)로 맞는지 봅시다. 호환 $g$에서 $1 + 1 + 0 = 2$이고 $|\operatorname{cl}(g)| = 3$이므로 $|C_G(g)| = 6/3 = 2$와 같습니다. 길이 $3$인 순환치환에서 $1 + 1 + 1 = 3 = 6/2$입니다. 호환 $g$와 길이 $3$인 순환치환 $h$의 두 열에서는 $1 \cdot 1 + (-1) \cdot 1 + 0 \cdot (-1) = 0$입니다.
:::

:::counterexample[기약 지표의 일부에서만 더하면 (1)이 성립하지 않는다]
(1)의 합은 $\operatorname{Irr}(G)$ 전체에 걸친 것이어야 합니다. $A \subseteq \operatorname{Irr}(G)$이고 $A \ne \operatorname{Irr}(G)$이면 $g = h = e$에서 $\sum_{\chi \in A} \chi(e)\,\overline{\chi(e)} = \iota\bigl(\sum_{\chi \in A} d_\chi^2\bigr)$이고, [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 $\sum_{\chi \in A} d_\chi^2 < |G| = |C_G(e)|$입니다. 예컨대 $S_3$에서 $A = \{u_G, \operatorname{sgn}\}$이면 $e$에서의 합은 $2$이고 $6$이 아닙니다. $e$와 길이 $3$인 순환치환의 두 열에서도 합은 $1 + 1 = 2$이고 $0$이 아닙니다. 한편 호환 $g$에서는 $1 + 1 = 2 = |C_G(g)|$로 우연히 맞으므로, 한 열만 보아서는 빠진 지표를 알아챌 수 없을 때가 있습니다.
:::

## 확인 질문

:::check[$g$가 $G$의 중심 $Z(G)$의 원소이면 $\sum_{\chi} \chi(g)\overline{\chi(g)}$는 얼마인가?]
$|G|$입니다. [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(g) = \{g\}$이므로 (1)의 마지막 문장에서 $|C_G(g)| = |G|$이고, (2)에 의해 합은 $\iota(|G|)$입니다. 아벨군이면 모든 원소가 그렇습니다.
:::

:::check[(1)로 $g$와 $g^{-1}$이 켤레인지 판정할 수 있는가?]
있습니다. [[character-of-inverse|역원에서의 지표]]의 (1)에 의해 $\overline{\chi(g^{-1})} = \chi(g)$이므로 (1)에서 $h = g^{-1}$로 두면 합은 $\sum_{\chi} \chi(g)^2$입니다. 이 값은 $g^{-1} \in \operatorname{cl}(g)$이면 $\iota(|C_G(g)|) \ne 0$이고, 아니면 $0$입니다.
:::
