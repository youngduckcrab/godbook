---
title: 류함수와 그 내적
title_en: Class Functions and Their Inner Product
aliases: [류함수, 중심 함수, 켤레류 위에서 상수인 함수, G 위의 내적, class function, central function, inner product on functions on a group]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 위의 복소수값 함수 가운데 켤레인 원소에서 값이 같은 것을 류함수라 한다. 류함수 전체는 함수 공간의 부분공간이고, 켤레류 위의 함수와 하나씩 대응하므로 그 차원은 켤레류의 개수이며, 모든 류함수는 켤레류마다 그 위에서 1 인 함수들의 일차결합으로 하나로 쓰인다. G 위의 함수 두 개의 곱 f₁(g)·conj f₂(g) 의 평균은 복소 내적이고, 류함수끼리는 켤레류마다 원소의 개수를 곱해 더해서 계산한다.
requires: [group, complex-field, complex-conjugate, complex-finite-sum, field, finite-set, number-of-elements-is-unique, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, function-space-on-a-finite-set, complex-inner-product-space, complex-inner-product-examples, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, conjugacy-class, representation-of-a-group, character-of-a-representation]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "9장 Character Theory, 첫 문단의 내적과 Exercise 9.1 (p.43), Definition 9.7, Exercise 9.8 (p.44); 11장, Exercise 11.20 의 힌트 (p.52); 12장 Examples, Proposition 12.1 (p.55), 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "출처 9장 첫 문단(p.43)은 G 위의 복소수값 함수 전체 C[G] 위에 ⟨f₁, f₂⟩ = (1/|G|) Σ_{t∈G} f₁(t) conj f₂(t) 를 정의하고, Exercise 9.1 (1)이 이것이 내적임을 보이게 한다. (4)가 그 진술이다. 출처는 이 내적을 아래첨자 없이 ⟨f₁, f₂⟩ 로 쓴다. Definition 9.7(p.44)은 켤레류 위에서 상수인 함수를 class function 이라 하고 그 전체를 H 로 쓴다. 이 항목은 그 전체에 기호를 두지 않았다. Exercise 9.8(p.44)은 (1) H 가 부분공간이고 (2) 그 차원이 켤레류의 개수이며 (4) 지표가 H 에 든다는 것을 보이게 한다. (1)과 (2)가 이 셋을 진술로 두고 증명한 것이다. 같은 연습문제의 (3)은 군대수의 중심에 관한 것이고, 이 항목은 군대수를 두지 않는다. Exercise 11.20 의 힌트(p.52)는 켤레류 하나에서 1, 다른 곳에서 0 인 류함수 f_s 를 쓴다. (3)의 Σ_{g∈C} e_g 가 이 함수이다. 12장 Proposition 12.1 (5)(p.55)는 기약 지표에 대하여 Σ_{t∈G} χ_i(t) conj χ_j(t) = Σ_{g_l} r_l χ_i(g_l) conj χ_j(g_l)(r_l 은 켤레류의 원소의 개수)로 적는다. (5)가 같은 꼴의 식이다. 예시 'S₃의 류함수 공간'의 내적 계산은 Example 12.6(p.57)이 켤레류의 크기 1, 3, 2 를 곱해 ⟨χ₃, χ₁⟩ 을 적는 것과 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.2절 Characters, Theorem 3.5 (p.34); 3.5절 Orthogonality of characters, 첫 문단 (p.37); 3.3절 Examples, 첫 예 (p.35)"
    checked: original
    note: "출처 Theorem 3.5(p.34)는 class function 의 공간을 F_c(G, k) 로 쓰고, 그 증명 끝에서 이것을 f(gh) = f(hg) 인 함수 전체로 적는다. 이 조건은 g 를 hg 로 바꾸면 f(hgh⁻¹) = f(g) 와 같다. 3.5절 첫 문단(p.37)은 F_c(G, ℂ) 위에 (f₁, f₂) = (1/|G|) Σ_{g∈G} f₁(g) conj f₂(g) 를 positive definite Hermitian inner product 로 정의한다. 이 항목은 같은 식을 G 위의 모든 함수에 정의하고 류함수로의 제한도 복소 내적임을 (4)에 둔다. 예시 '아벨군에서는 모든 함수가 류함수다'의 '켤레류가 모두 원소 하나'는 3.3절의 첫 예(p.35)가 유한 아벨군에서 'Every element of G forms a conjugacy class' 라고 적는 것과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. $\mathbb{C}^G$와 그 연산, 한 점의 함수 $e_g$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원 $\dim_{\mathbb{C}}$는 [[dimension-over-a-field|체 위의 차원]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]], 켤레류 전체의 집합 $\mathcal{K}$와 표시 $a_C$는 [[sums-over-a-finite-group|유한군 위의 합]]의 (5), (6)의 것이고, 합 $\sum_{g \in G}$와 $\sum_{C \in \mathcal{K}}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 복소 내적은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 특히 아래의 $\frac{1}{|G|}$은 복소수 $\iota(|G|)^{-1}$이다($|G| \ge 1$이므로 $\iota(|G|) \ne 0$이다).

**류함수.** $f \in \mathbb{C}^G$가 모든 $g, h \in G$에서 $f(hgh^{-1}) = f(g)$를 만족하면 $f$를 $G$ 위의 **류함수**(class function)라 한다. $G$ 위의 류함수 전체의 집합에는 기호를 두지 않고 "$G$ 위의 류함수 전체"라 부른다.

**$G$ 위의 내적.** $f_1, f_2 \in \mathbb{C}^G$에 대하여
$$
\langle f_1, f_2 \rangle_G = \frac{1}{|G|} \sum_{g \in G} f_1(g)\,\overline{f_2(g)}
$$
로 쓴다. 아래첨자 $G$는 생략하지 않는다.

다음이 성립한다.

1. (부분공간) $f \in \mathbb{C}^G$가 류함수인 것은 정확히 $f$가 모든 켤레류 위에서 상수일 때, 곧 모든 $C \in \mathcal{K}$와 모든 $b, b' \in C$에서 $f(b) = f(b')$일 때이다. $G$ 위의 류함수 전체는 $\mathbb{C}^G$의 부분공간이다. 상수함수는 류함수이고, $G$의 모든 표현 $V$에서 지표 $\chi_V$는 류함수이다.
2. (켤레류 위의 함수와의 대응) $\mathcal{K}$는 유한집합이다. $w \in \mathbb{C}^{\mathcal{K}}$에서의 값이, $g \in G$에서의 값이 $w(\operatorname{cl}(g))$인 함수인 함수 $\mathbb{C}^{\mathcal{K}} \to \mathbb{C}^G$는 단사인 선형사상이고, 그 상은 $G$ 위의 류함수 전체이다. 따라서 $G$ 위의 류함수 전체는 $\mathbb{C}$ 위에서 $|\mathcal{K}|$차원이다.
3. (켤레류마다 $1$인 함수로 펴기) $C \in \mathcal{K}$이면 $\sum_{g \in C} e_g \in \mathbb{C}^G$는 $C$의 원소에서 $1$, 나머지 원소에서 $0$인 함수이고 류함수이다. 모든 류함수 $f$는
   $$
   f = \sum_{C \in \mathcal{K}} f(a_C) \sum_{g \in C} e_g
   $$
   이다. 거꾸로 $c \in \mathbb{C}^{\mathcal{K}}$이고 $f = \sum_{C \in \mathcal{K}} c(C) \sum_{g \in C} e_g$이면 모든 $C \in \mathcal{K}$와 $a \in C$에서 $c(C) = f(a)$이다.
4. (내적) $(f_1, f_2)$에서의 값이 $\langle f_1, f_2 \rangle_G$인 함수 $\mathbb{C}^G \times \mathbb{C}^G \to \mathbb{C}$는 $\mathbb{C}^G$ 위의 복소 내적이다. 그 $G$ 위의 류함수 전체로의 제한은 류함수 전체 위의 복소 내적이다.
5. (류함수의 내적을 켤레류마다 계산하기) $f_1$, $f_2$가 류함수이면
   $$
   \begin{aligned}
   &\langle f_1, f_2 \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{C \in \mathcal{K}} |C| \cdot f_1(a_C)\,\overline{f_2(a_C)}
   \end{aligned}
   $$
   이다. 오른쪽의 합은 $C$에서의 값이 $|C| \cdot f_1(a)\,\overline{f_2(a)}$($a$는 $C$의 아무 원소)인 함수 $\mathcal{K} \to \mathbb{C}$의 합이다.
:::

:::english
Let $G$ be a finite group with identity $e$. $\mathbb{C}^G$ with its operations and the point functions $e_g$ are those of the function space on a finite set with $F = \mathbb{C}$; subspaces, the dimension $\dim_{\mathbb{C}}$, and linear maps are those of the corresponding entries. Conjugacy classes $\operatorname{cl}(a)$, the set $\mathcal{K}$ of conjugacy classes and the notation $a_C$ are those of items (5), (6) of sums over a finite group, and the sums $\sum_{g \in G}$, $\sum_{C \in \mathcal{K}}$ are sums over finite sets. Complex inner products, the conjugate $\overline{z}$, characters $\chi_V$ and $u_G$ are those of the corresponding entries. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers; in particular $\frac{1}{|G|}$ below is the complex number $\iota(|G|)^{-1}$ (since $|G| \ge 1$, $\iota(|G|) \ne 0$).

**Class functions.** If $f \in \mathbb{C}^G$ satisfies $f(hgh^{-1}) = f(g)$ for all $g, h \in G$, then $f$ is called a **class function** on $G$. We give no symbol to the set of all class functions on $G$ and call it "the class functions on $G$".

**Inner product on $G$.** For $f_1, f_2 \in \mathbb{C}^G$ we write
$$
\langle f_1, f_2 \rangle_G = \frac{1}{|G|} \sum_{g \in G} f_1(g)\,\overline{f_2(g)}.
$$
The subscript $G$ is never omitted.

The following hold.

1. (Subspace) $f \in \mathbb{C}^G$ is a class function exactly when $f$ is constant on every conjugacy class, that is, $f(b) = f(b')$ for all $C \in \mathcal{K}$ and all $b, b' \in C$. The class functions on $G$ form a subspace of $\mathbb{C}^G$. Constant functions are class functions, and for every representation $V$ of $G$ the character $\chi_V$ is a class function.
2. (Correspondence with functions on conjugacy classes) $\mathcal{K}$ is a finite set. The map $\mathbb{C}^{\mathcal{K}} \to \mathbb{C}^G$ sending $w$ to the function whose value at $g \in G$ is $w(\operatorname{cl}(g))$ is an injective linear map whose image is the set of class functions on $G$. Hence the class functions on $G$ form a $|\mathcal{K}|$-dimensional space over $\mathbb{C}$.
3. (Expansion in class indicators) If $C \in \mathcal{K}$, then $\sum_{g \in C} e_g \in \mathbb{C}^G$ is the function that is $1$ on the elements of $C$ and $0$ elsewhere, and it is a class function. Every class function $f$ satisfies
   $$
   f = \sum_{C \in \mathcal{K}} f(a_C) \sum_{g \in C} e_g.
   $$
   Conversely, if $c \in \mathbb{C}^{\mathcal{K}}$ and $f = \sum_{C \in \mathcal{K}} c(C) \sum_{g \in C} e_g$, then $c(C) = f(a)$ for all $C \in \mathcal{K}$ and $a \in C$.
4. (Inner product) The function $\mathbb{C}^G \times \mathbb{C}^G \to \mathbb{C}$ whose value at $(f_1, f_2)$ is $\langle f_1, f_2 \rangle_G$ is a complex inner product on $\mathbb{C}^G$. Its restriction to the class functions on $G$ is a complex inner product on the class functions.
5. (Computing the inner product of class functions class by class) If $f_1$, $f_2$ are class functions, then
   $$
   \begin{aligned}
   &\langle f_1, f_2 \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{C \in \mathcal{K}} |C| \cdot f_1(a_C)\,\overline{f_2(a_C)}
   \end{aligned}
   $$
   holds. Here the sum is that of the function $\mathcal{K} \to \mathbb{C}$ whose value at $C$ is $|C| \cdot f_1(a)\,\overline{f_2(a)}$ ($a$ any element of $C$).
:::

## 직관

지표는 켤레인 원소에서 값이 같았습니다. 이런 함수를 따로 모은 것이 류함수입니다. 류함수는 켤레류마다 값 하나만 정하면 정해지므로, 켤레류 위의 함수와 같은 것이고 그 공간의 차원은 켤레류의 개수입니다. 켤레류 $C$ 위에서 $1$이고 밖에서 $0$인 함수들이 그 기저 구실을 합니다((3)).

내적 $\langle f_1, f_2 \rangle_G$는 $\mathbb{C}^n$의 표준내적을 $|G|$로 나눈 것과 같은 모양입니다. 원소 하나마다 좌표 하나를 두고, 둘째 함수에 켤레를 씌워 곱한 뒤 평균합니다. 이 평균 꼴은 다음 항목들에서 군의 원소에 대한 첨자 바꾸기와 잘 맞습니다. 류함수끼리는 한 켤레류의 원소에서 곱의 값이 모두 같으므로, 켤레류마다 그 값에 원소의 개수를 곱해 더하면 됩니다((5)).

## 증명

:::idea
(1)과 (2)는 켤레류가 $G$의 분할이라는 것에서 나옵니다. (3)은 (2)의 대응이 켤레류 하나에서만 $1$인 함수를 어디로 보내는지 계산한 것입니다. (4)는 $G$의 나열 하나로 좌표를 잡아 가중치가 모두 $\frac{1}{|G|}$인 $\mathbb{C}^n$ 위의 내적을 끌어오면 바로 이 식이 된다는 것으로 보입니다.
:::

:::hint
- $b \in \operatorname{cl}(a)$와 $\operatorname{cl}(b) = \operatorname{cl}(a)$가 같은 말이라는 것은 [[conjugacy-class|켤레류]]의 (1)입니다.
- 가중치를 곱한 합과 단사인 선형사상으로 끌어온 내적은 [[complex-inner-product-examples|복소 내적의 예]]의 (1), (2)입니다.
:::

:::proof
**1의 증명.** $f$가 류함수이면 [[sums-over-a-finite-group|유한군 위의 합]]의 (6)에 의해 $f$는 모든 켤레류 위에서 상수이다. 거꾸로 $f$가 모든 켤레류 위에서 상수라 하자. $g, h \in G$이면 [[conjugacy-class|켤레류]]의 정의와 (1)에 의해 $hgh^{-1}$과 $g$는 둘 다 $\operatorname{cl}(g)$의 원소이므로 $f(hgh^{-1}) = f(g)$이다.

부분공간: 모든 값이 $0$인 함수는 류함수이다. $f$, $f'$이 류함수이고 $\alpha \in \mathbb{C}$이면, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 연산의 정의에 의해 $(f + f')(hgh^{-1}) = f(hgh^{-1}) + f'(hgh^{-1}) = f(g) + f'(g) = (f + f')(g)$이고 같은 방법으로 $(\alpha f)(hgh^{-1}) = (\alpha f)(g)$이다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 부분공간의 정의의 조건이 성립한다. 상수함수는 정의에서 바로 류함수이고, 지표는 [[character-of-a-representation|표현의 지표]]의 (2)에 의해 류함수이다.

**2의 증명.** 유한군 위의 합의 (5)에 의해 $\mathcal{K}$는 유한집합이다. $w \in \mathbb{C}^{\mathcal{K}}$에 대하여 $g$에서의 값이 $w(\operatorname{cl}(g))$인 함수를 $\widetilde{w}$라 하자(이 증명 안에서만 쓰는 이름이다).

*값은 류함수이다.* $g, h \in G$이면 $hgh^{-1} \in \operatorname{cl}(g)$이므로 켤레류의 (1)에 의해 $\operatorname{cl}(hgh^{-1}) = \operatorname{cl}(g)$이고, $\widetilde{w}(hgh^{-1}) = \widetilde{w}(g)$이다.

*선형이다.* $w, w' \in \mathbb{C}^{\mathcal{K}}$, $\alpha \in \mathbb{C}$이면 모든 $g$에서 $\widetilde{w + w'}(g) = w(\operatorname{cl}(g)) + w'(\operatorname{cl}(g)) = (\widetilde{w} + \widetilde{w'})(g)$이고 $\widetilde{\alpha w}(g) = \alpha\,\widetilde{w}(g)$이므로, 유한집합 위의 함수 공간의 (1)에 의해 $\widetilde{w + w'} = \widetilde{w} + \widetilde{w'}$, $\widetilde{\alpha w} = \alpha\,\widetilde{w}$이다.

*단사이다.* $\widetilde{w}$가 영함수라 하자. $C \in \mathcal{K}$이면 $C = \operatorname{cl}(a)$인 $a \in G$가 있고 $w(C) = \widetilde{w}(a) = 0$이다. 따라서 $w$는 영함수이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 이 사상은 단사이다.

*상은 류함수 전체이다.* $f$가 류함수라 하자. (1)에 의해 $f$는 모든 켤레류 위에서 상수이고, 켤레류의 (1)에 의해 모든 $C \in \mathcal{K}$는 공집합이 아니다($a \in \operatorname{cl}(a)$). 그래서 $C$에서의 값이 $C$의 원소에서의 $f$의 값인 함수 $w_f \in \mathbb{C}^{\mathcal{K}}$가 정해진다. 모든 $g$에서 $g \in \operatorname{cl}(g)$이므로 $\widetilde{w_f}(g) = w_f(\operatorname{cl}(g)) = f(g)$, 곧 $\widetilde{w_f} = f$이다.

*차원.* 류함수 전체는 (1)에 의해 벡터공간이고, 위의 사상은 $\mathbb{C}^{\mathcal{K}}$에서 류함수 전체로의 전단사인 선형사상, 곧 동형사상이다. 유한집합 위의 함수 공간의 (4)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^{\mathcal{K}} = |\mathcal{K}|$이므로, 체 위의 선형사상과 핵의 (4)에 의해 류함수 전체의 차원도 $|\mathcal{K}|$이다.

**3의 증명.** $C \in \mathcal{K}$이고 $b \in G$라 하자. 유한집합 위의 함수 공간의 (2)에 의해 $\bigl(\sum_{g \in C} e_g\bigr)(b) = \sum_{g \in C} e_g(b)$이다. $b \in C$이면 $g = b$인 항만 $1$이고 나머지 항은 $0$이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iv)에 의해 합은 $1$이다. $b \notin C$이면 모든 항이 $0$이므로 그 (4)의 (iii)에 의해 합은 $0$이다. 한편 $\mathbb{C}^{\mathcal{K}}$의 한 점의 함수 $e_C$에 2의 증명의 사상을 쓰면 $\widetilde{e_C}(b)$는 $\operatorname{cl}(b) = C$일 때 $1$이고 아닐 때 $0$인데, 켤레류의 (1)에 의해 $\operatorname{cl}(b) = C$인 것은 정확히 $b \in C$일 때이다. 따라서 $\sum_{g \in C} e_g = \widetilde{e_C}$이고, (2)에 의해 류함수이다.

$f$가 류함수이면 2의 증명에서 $f = \widetilde{w_f}$이고, 유한집합 위의 함수 공간의 (3)을 $\mathbb{C}^{\mathcal{K}}$에 쓰면 $w_f = \sum_{C \in \mathcal{K}} w_f(C)\,e_C$이다. $w$에서의 값이 $\widetilde{w}$인 사상은 선형이므로 덧셈군의 준동형이고, 아벨군 값의 유한집합 위의 합의 (5)의 (i)에 의해 합을 지나가며 스칼라배도 지나간다. 따라서
$$
\begin{aligned}
f &= \sum_{C \in \mathcal{K}} w_f(C)\,\widetilde{e_C} \\
&= \sum_{C \in \mathcal{K}} f(a_C) \sum_{g \in C} e_g
\end{aligned}
$$
이다. 거꾸로 $f = \sum_{C \in \mathcal{K}} c(C) \sum_{g \in C} e_g$이면 같은 계산으로 $f = \widetilde{c}$이다. $f = \widetilde{w_f}$이기도 하므로 (2)의 단사성에 의해 $c = w_f$, 곧 $a \in C$이면 $c(C) = f(a)$이다.

**4의 증명.** $n = |G|$라 하자. $e \in G$이므로 $n \ge 1$이고, [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]에 의해 전단사 $h : \{1, \dots, n\} \to G$가 있다. 유한집합 위의 함수 공간의 (4)에 의해 $e_{h(1)}, \dots, e_{h(n)}$은 $\mathbb{C}^G$의 기저이고, $f$의 이 기저에 관한 좌표는 $f(h(1)), \dots, f(h(n))$이다. 체 위의 선형사상과 핵의 (7)과 (4)에 의해 $f$를 그 좌표 $S(f) = (f(h(1)), \dots, f(h(n))) \in \mathbb{C}^n$으로 보내는 함수 $S : \mathbb{C}^G \to \mathbb{C}^n$은 단사인 선형사상이다.

모든 $k$에서 $c_k = \frac{1}{n}$인 실수의 열에 대하여 $0 < c_k$이므로, [[complex-inner-product-examples|복소 내적의 예]]의 (1)의 (iii)에 의해 $\langle \cdot, \cdot \rangle_c$는 $\mathbb{C}^n$ 위의 복소 내적이고, 그 (2)에 의해 $\langle f_1, f_2 \rangle_S = \langle S(f_1), S(f_2) \rangle_c$는 $\mathbb{C}^G$ 위의 복소 내적이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 환 준동형이므로 $\iota(\frac{1}{n})\,\iota(n) = \iota(1) = 1$, 곧 $\iota(\frac{1}{n}) = \iota(n)^{-1}$이다. 따라서 [[complex-finite-sum|복소수의 유한 합]]의 (4)와 아벨군 값의 유한집합 위의 합의 (2)의 (iii)에 의해
$$
\begin{aligned}
&\langle f_1, f_2 \rangle_S \\
&\quad = \sum_{k=1}^{n} \iota(n)^{-1} f_1(h(k))\,\overline{f_2(h(k))} \\
&\quad = \iota(n)^{-1} \sum_{g \in G} f_1(g)\,\overline{f_2(g)} \\
&\quad = \langle f_1, f_2 \rangle_G
\end{aligned}
$$
이다. 곧 $\langle \cdot, \cdot \rangle_G$는 $\mathbb{C}^G$ 위의 복소 내적이다. (1)에 의해 류함수 전체는 부분공간이므로, [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 (5)에 의해 그 제한은 류함수 전체 위의 복소 내적이다.

**5의 증명.** $f_1$, $f_2$가 류함수이면 $g$에서의 값이 $f_1(g)\,\overline{f_2(g)}$인 함수 $p : G \to \mathbb{C}$도 모든 $g, h$에서 $p(hgh^{-1}) = p(g)$를 만족한다. 유한군 위의 합의 (6)에 의해 $\sum_{g \in G} p(g) = \sum_{C \in \mathcal{K}} |C| \cdot p(a_C)$이고, 양변에 $\frac{1}{|G|}$을 곱하면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 류함수 공간]
$G = S_3$의 켤레류는 $\{e\}$, 호환 셋의 집합 $T$, $3$-순환치환 둘의 집합 $R$의 세 개이므로([[conjugacy-class|켤레류]]의 (3), (6)) 류함수 전체는 $3$차원입니다. 류함수 $f$는 세 값 $f(e)$, $f((1\ 2))$, $f((1\ 2\ 3))$로 정해지고
$$
\begin{aligned}
f = {}& f(e)\,e_e + f((1\ 2)) \sum_{g \in T} e_g \\
&+ f((1\ 2\ 3)) \sum_{g \in R} e_g
\end{aligned}
$$
입니다. [[character-of-a-representation|표현의 지표]]의 예 'S₃의 세 표현의 지표'에서 구한 $2$차원 표현의 지표 $\chi$(값 $2, 0, -1$)와 부호 표현의 지표 $\chi'$(값 $1, -1, 1$)에 (5)를 쓰면
$$
\begin{aligned}
\langle \chi, \chi \rangle_G &= \tfrac{1}{6}(1 \cdot 4 + 3 \cdot 0 + 2 \cdot 1) \\
&= 1, \\
\langle \chi, \chi' \rangle_G &= \tfrac{1}{6}(1 \cdot 2 + 3 \cdot 0 + 2 \cdot (-1)) \\
&= 0
\end{aligned}
$$
입니다.
:::

:::example[아벨군에서는 모든 함수가 류함수다]
$G$가 아벨군이면 $hgh^{-1} = g$이므로 $\mathbb{C}^G$의 모든 원소가 류함수이고, 켤레류는 모두 원소가 하나입니다. (2)의 차원 $|\mathcal{K}|$는 $|G|$이고, (3)의 식은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (3)의 $f = \sum_{x \in G} f(x)\,e_x$와 같습니다.
:::

:::counterexample[켤레를 빼면 내적이 아니다]
둘째 함수에 켤레를 씌우지 않은 $\frac{1}{|G|} \sum_{g \in G} f_1(g) f_2(g)$는 복소 내적이 아닙니다. 자명군 $G = \{e\}$에서 $f(e) = i$인 함수 $f$를 넣으면 값이 $i^2 = -1$이므로 복소 내적의 조건 (iii)이 깨집니다. 켤레를 씌우면 $\langle f, f \rangle_G = i \cdot \overline{i} = 1$입니다.
:::

## 확인 질문

:::check[$\langle u_G, u_G \rangle_G$는 무엇인가?]
$u_G$는 모든 값이 $1$인 함수이므로 $\langle u_G, u_G \rangle_G = \frac{1}{|G|} \sum_{g \in G} 1 = \frac{1}{|G|} \cdot |G| = 1$입니다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (iii)).
:::

:::check[$\langle e_g, e_h \rangle_G$는 무엇인가?]
곱 $e_g(x)\,\overline{e_h(x)}$는 $x = g = h$일 때만 $1$이고 나머지에서 $0$이므로, $g = h$이면 $\frac{1}{|G|}$, $g \ne h$이면 $0$입니다. 한 점의 함수들은 서로 직교하지만 길이가 $1$이 아닙니다. 이 내적이 $\mathbb{C}^n$의 표준내적을 $|G|$로 나눈 것이기 때문입니다.
:::
