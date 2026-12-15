---
title: 류합의 스칼라는 대수적 정수
title_en: Class Sums Act by Algebraic Integers
aliases: [류합, 켤레류의 합의 스칼라, 류의 곱셈 계수, 중심 지표, class sum, central character, class multiplication coefficients]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 두 켤레류에서 원소를 하나씩 골라 곱해 원소 h 가 되는 쌍의 개수는 h 의 켤레류에만 기댄다. 기약 표현에서 켤레류 C 의 류합은 λ_C = |C|χ(a)/dim V 의 스칼라배이고, 이 스칼라들의 곱이 그 개수를 계수로 하는 정수 계수 일차결합이 되므로 λ_C 는 대수적 정수이다.
requires: [cartesian-product, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, group, symmetric-group, sign-of-a-permutation, conjugacy-class, finite-sums-in-a-ring, complex-field, complex-finite-sum, vector-space-over-a-field, matrices-and-linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, representation-of-a-group, irreducible-representation, character-of-a-representation, schur-lemma-consequences, irreducible-representations-of-abelian-groups, representation-examples, algebraic-integer]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "15장 Central Characters, 장 첫머리와 Proposition 15.3, Definition 15.4, Proposition 15.5 와 그 증명, p.69–71"
    checked: original
    note: "출처는 군대수 C[G] 의 중심이 켤레류의 합 c_{g_i} 들로 생성된다고 적고, 기약 표현 ρ_i 가 정하는 대수 준동형 ρ̃_i 로 ρ̃_i(c_{g_j}) = λ_{ij} I 이며 λ_{ij} = r_j χ_i(g_j)/χ_i(1) 임을 보인다(Proposition 15.3 과 그 뒤 p.70). Definition 15.4 는 켤레류 위에서 이 값을 갖는 함수를 central character 라 부른다. 이 항목은 군대수를 두지 않으므로 류합을 Σ_{g∈C} ρ(g) 로 쓰고, 그것이 스칼라배라는 (2)를 슈어 보조정리의 따름 항목의 (5)의 (iii)으로 얻는다. 이름 central character 는 쓰지 않고 수 λ_C 로만 적는다. Proposition 15.5 의 증명은 M = c_{g_1}ℤ ⊕ ⋯ ⊕ c_{g_h}ℤ 가 부분환이라 c_{g_j} c_{g_k} = Σ_l a_{jkl} c_{g_l} 인 정수 a_{jkl} 이 있다고 적고 그 정수를 계산하지 않는다. 이 항목은 그 정수를 쌍의 개수 κ(C, D, E) 로 정하고 켤레류에만 기댄다는 것을 (1)의 (i)로 증명한다. 출처는 끝에서 N = λ_{i1}ℤ ⊕ ⋯ ⊕ λ_{ih}ℤ 가 유한생성 ℤ-가군이고 λ_{ij}N ⊂ N 이므로 λ_{ij} 가 대수적 정수라고 적는다. 기호는 ⊕ 이지만 이 합은 직합일 필요가 없다(예시 'S₃ 의 두 1차원 표현에서 곱셈 관계 확인하기' 의 자명한 표현에서는 λ 들이 1, 3, 2 로 모두 정수이다). 이 항목은 직합도 가군도 쓰지 않고 대수적 정수 항목의 (4)의 (ii)의 판정으로 (4)를 얻는다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, 장 첫머리, p.73"
    checked: original
    note: "출처는 16장 첫머리에서 앞 장의 결과로 central character 의 값 λ_{ij} = r_j χ_i(g_j)/n_i 가 대수적 정수라는 것을 다시 적는다. (4)가 그 사실이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.4 Frobenius divisibility, Theorem 4.16 의 증명과 Proposition 4.17, p.51; 3.8 Character tables, examples, S3 의 지표표, p.40"
    checked: original
    note: "출처는 켤레류 C_i 의 대표 g_{C_i} 로 λ_i = χ_V(g_{C_i})|C_i|/dim V 를 두고, Proposition 4.17 에서 λ_i 가 대수적 정수라고 진술한다. 증명은 P = Σ_{h∈C} h 가 Z[G] 의 중심의 원소이므로 V 에 스칼라 λ 로 작용하고, Z[G] 가 유한생성 ℤ-가군이어서 그 원소가 ℤ 위에서 정수적이므로 λ 가 대수적 정수이며, 대각합을 비교해 λ = |C|χ_V(g)/dim V 라고 한다. (2)의 λ_C 가 이 λ_i 이다. 이 항목은 군환과 정수성의 일반론 없이, 류합의 곱을 쌍의 개수로 펴는 (1)과 (3)을 거쳐 (4)를 얻는다. 예시 'S₃ 의 두 1차원 표현에서 곱셈 관계 확인하기' 의 켤레류의 크기 1, 3, 2 와 자명한 표현·부호 표현의 값은 3.8절(p.40)의 S3 지표표의 # 행과 C+, C− 행과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Theorem 4.21 의 증명, p.53"
    checked: original
    note: "출처는 Proposition 4.17 에 의해 (1/n)|C|χ_V(g) 가 대수적 정수라고 쓴다. (4)를 쓰는 곳이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12.2 Character Table of Some Groups, Example 12.6, p.57"
    checked: original
    note: "예시 'S₃ 의 두 1차원 표현에서 곱셈 관계 확인하기' 의 S3, 켤레류의 크기 1, 3, 2 와 자명한 표현·부호 표현의 지표는 출처 Example 12.6 의 표의 r_j 와 χ1, χ2 행과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 의 λ_C 와 |G|/n 재계산, Singh Prop 15.5 원문 대조."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]], 켤레류 전체의 집합 $\mathcal{K}$는 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (5)의 것이고, 합 $\sum_{x \in X}$와 정수배 $q \cdot a$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], $L(V, V)$와 그 연산, 합성, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다($F = \mathbb{C}$). 대수적 정수와 함수 $\iota : \mathbb{Z} \to \mathbb{C}$는 [[algebraic-integer|대수적 정수]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**류의 곱셈 계수.** $C, D \in \mathcal{K}$이고 $h \in G$이면
$$
\begin{aligned}
&\kappa(C, D, h) \\
&\quad = \bigl|\{(x, y) \in C \times D : xy = h\}\bigr|
\end{aligned}
$$
로 쓴다. 오른쪽은 유한집합 $C \times D$의 부분집합의 원소의 개수이므로 $0$ 이상인 정수이다.

**류합.** $(V, \rho)$가 $G$의 표현이고 $C \in \mathcal{K}$이면 $\sum_{g \in C} \rho(g) \in L(V, V)$를 $(V, \rho)$에서 $C$의 **류합**(class sum)이라 부른다. [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (5)의 '켤레류의 합'이 이것이다.

**류합의 스칼라.** $(V, \rho)$가 기약 표현이고 $n = \dim_{\mathbb{C}} V$이면 $n \ge 1$이다. $C \in \mathcal{K}$와 $a \in C$에 대하여
$$
\lambda_C = \iota(n)^{-1} \bigl(|C| \cdot \chi_V(a)\bigr)
$$
로 쓴다. 아래 (2)의 (i)에 의해 이 수는 $a$에 따라 달라지지 않는다. $\lambda_C$는 기약 표현 $(V, \rho)$를 정해 두고 쓰는 이름이다.

다음이 성립한다. $C, D \in \mathcal{K}$이다.

1. (류의 곱셈 계수)
   - (i) $h, h' \in G$이고 $h' \in \operatorname{cl}(h)$이면 $\kappa(C, D, h') = \kappa(C, D, h)$이다. 따라서 $E \in \mathcal{K}$에서의 값이 $\kappa(C, D, h)$($h$는 $E$의 아무 원소)인 함수 $\mathcal{K} \to \mathbb{Z}$가 정해지고, 그 $E$에서의 값을 $\kappa(C, D, E)$로 쓴다.
   - (ii) (류합의 곱) $(V, \rho)$가 $G$의 표현이면 $L(V, V)$에서
     $$
     \begin{aligned}
     &\Bigl(\sum_{x \in C} \rho(x)\Bigr) \\
     &\quad \circ \Bigl(\sum_{y \in D} \rho(y)\Bigr) \\
     &\quad = \sum_{E \in \mathcal{K}} \kappa(C, D, E) \\
     &\qquad \cdot \sum_{h \in E} \rho(h)
     \end{aligned}
     $$
     이다. 오른쪽의 $\kappa(C, D, E) \cdot$는 덧셈군 $L(V, V)$에서의 정수배이다.
2. (류합의 스칼라) $(V, \rho)$가 기약 표현이고 $n = \dim_{\mathbb{C}} V$라 하자.
   - (i) 모든 $a, b \in C$에서 $\chi_V(a) = \chi_V(b)$이다. 따라서 $\lambda_C$는 $C$의 원소 $a$에 따라 달라지지 않고, 모든 $a \in C$에서 $\iota(n)\,\lambda_C = |C| \cdot \chi_V(a) = \iota(|C|)\,\chi_V(a)$이다.
   - (ii) $\sum_{g \in C} \rho(g) = \lambda_C\, i_V$이다. 또 복소수 $\lambda$가 $\sum_{g \in C} \rho(g) = \lambda\, i_V$를 만족하는 것은 정확히 $\lambda = \lambda_C$일 때이다.
   - (iii) $\lambda_{\{e\}} = 1$이다.
3. (곱셈 관계) $(V, \rho)$가 기약 표현이면
   $$
   \lambda_C \lambda_D = \sum_{E \in \mathcal{K}} \iota\bigl(\kappa(C, D, E)\bigr)\, \lambda_E
   $$
   이다. 오른쪽은 $E$에서의 값이 $\iota(\kappa(C, D, E))\,\lambda_E$인 함수 $\mathcal{K} \to \mathbb{C}$의 합이다.
4. (대수적 정수) $(V, \rho)$가 기약 표현이면 $\lambda_C$는 대수적 정수이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Conjugacy classes $\operatorname{cl}(a)$, the set $\mathcal{K}$ of all conjugacy classes, sums $\sum_{x \in X}$ and integer multiples $q \cdot a$, the number of elements $|A|$, representations and their dimensions, irreducible representations, the character $\chi_V$, $L(V, V)$ with its operations, composition and the identity $i_V$, algebraic integers and $\iota : \mathbb{Z} \to \mathbb{C}$ are as in the cited entries ($F = \mathbb{C}$). Real numbers in the place of complex numbers are read by the convention of the entry on the field $\mathbb{C}$.

**Class multiplication coefficients.** For $C, D \in \mathcal{K}$ and $h \in G$ write
$$
\begin{aligned}
&\kappa(C, D, h) \\
&\quad = \bigl|\{(x, y) \in C \times D : xy = h\}\bigr|
\end{aligned}.
$$
The right side is the number of elements of a subset of the finite set $C \times D$, hence a nonnegative integer.

**Class sums.** If $(V, \rho)$ is a representation of $G$ and $C \in \mathcal{K}$, then $\sum_{g \in C} \rho(g) \in L(V, V)$ is called the **class sum** of $C$ in $(V, \rho)$. It is the sum of the class in (5) of the entry on consequences of Schur's lemma.

**Scalars of class sums.** If $(V, \rho)$ is an irreducible representation and $n = \dim_{\mathbb{C}} V$, then $n \ge 1$. For $C \in \mathcal{K}$ and $a \in C$ write
$$
\lambda_C = \iota(n)^{-1} \bigl(|C| \cdot \chi_V(a)\bigr).
$$
By (2)(i) below this number does not depend on $a$. The name $\lambda_C$ is used with the irreducible representation $(V, \rho)$ fixed.

The following hold, where $C, D \in \mathcal{K}$.

1. (Class multiplication coefficients)
   - (i) If $h, h' \in G$ and $h' \in \operatorname{cl}(h)$, then $\kappa(C, D, h') = \kappa(C, D, h)$. Hence there is a function $\mathcal{K} \to \mathbb{Z}$ whose value at $E \in \mathcal{K}$ is $\kappa(C, D, h)$ for any element $h$ of $E$; its value at $E$ is written $\kappa(C, D, E)$.
   - (ii) (Product of class sums) If $(V, \rho)$ is a representation of $G$, then in $L(V, V)$
     $$
     \begin{aligned}
     &\Bigl(\sum_{x \in C} \rho(x)\Bigr) \\
     &\quad \circ \Bigl(\sum_{y \in D} \rho(y)\Bigr) \\
     &\quad = \sum_{E \in \mathcal{K}} \kappa(C, D, E) \\
     &\qquad \cdot \sum_{h \in E} \rho(h),
     \end{aligned}
     $$
     where $\kappa(C, D, E) \cdot$ is the integer multiple in the additive group $L(V, V)$.
2. (Scalars of class sums) Let $(V, \rho)$ be irreducible and $n = \dim_{\mathbb{C}} V$.
   - (i) $\chi_V(a) = \chi_V(b)$ for all $a, b \in C$. Hence $\lambda_C$ does not depend on the element $a$ of $C$, and $\iota(n)\,\lambda_C = |C| \cdot \chi_V(a) = \iota(|C|)\,\chi_V(a)$ for every $a \in C$.
   - (ii) $\sum_{g \in C} \rho(g) = \lambda_C\, i_V$. Moreover a complex number $\lambda$ satisfies $\sum_{g \in C} \rho(g) = \lambda\, i_V$ precisely when $\lambda = \lambda_C$.
   - (iii) $\lambda_{\{e\}} = 1$.
3. (Multiplication relation) If $(V, \rho)$ is irreducible, then
   $$
   \lambda_C \lambda_D = \sum_{E \in \mathcal{K}} \iota\bigl(\kappa(C, D, E)\bigr)\, \lambda_E,
   $$
   the sum of the function $\mathcal{K} \to \mathbb{C}$ whose value at $E$ is $\iota(\kappa(C, D, E))\,\lambda_E$.
4. (Algebraic integers) If $(V, \rho)$ is irreducible, then $\lambda_C$ is an algebraic integer.
:::

## 직관

켤레류 $C$의 원소에 대한 $\rho$를 모두 더한 류합은 켤레를 취해도 변하지 않으므로, 기약 표현에서는 슈어 보조정리에 의해 스칼라배가 됩니다. 그 스칼라 $\lambda_C$는 대각합을 비교해 $|C|\chi_V(a)/n$으로 읽힙니다((2)). 이 수는 분모 $n$이 있어 대수적 정수인지 한눈에 보이지 않습니다.

실마리는 류합끼리의 곱입니다. $C$의 원소와 $D$의 원소를 곱해 나오는 원소를 세면, 그 개수 $\kappa$는 켤레를 취해도 그대로이므로 켤레류마다 하나의 정수입니다((1)). 그래서 두 류합의 곱은 류합들의 정수배의 합이고, 스칼라로 옮기면 $\lambda_C\lambda_D$가 $\lambda_E$들의 정수 계수 일차결합입니다((3)). 마치 정수 행렬 $(\kappa(C, D, E))_{D, E}$가 열 $(\lambda_E)_E$에 $\lambda_C$를 곱하는 것과 같아서, $\lambda_C$는 정수 행렬의 고윳값이 됩니다((4)). 열이 영벡터가 아닌 것은 $\lambda_{\{e\}} = 1$ 덕분입니다.

## 증명

:::idea
(1)의 (i)은 쌍 $(x, y)$를 $(gxg^{-1}, gyg^{-1})$로 보내는 함수가 두 쌍의 집합 사이의 전단사라는 것입니다. (1)의 (ii)는 곱을 $C \times D$ 위의 합으로 펴고 곱한 결과 $xy$로 조각을 나눈 뒤 켤레류로 묶는 것입니다. (2)는 슈어 보조정리의 따름의 (5)의 (iii)을 $n$으로 나눈 것이고, (3)은 (1)의 (ii)에 (2)를 넣은 것이며, (4)는 (3)을 [[algebraic-integer|대수적 정수]]의 (4)의 (ii)에 넣은 것입니다.
:::

:::hint
$h' = ghg^{-1}$이면 $xy = h$인 쌍 $(x, y)$를 $g$로 켤레를 취한 쌍은 곱이 $h'$입니다. 거꾸로는 $g^{-1}$로 켤레를 취합니다.
:::

:::hint
(4)에서는 $\mathcal{K}$의 나열 $\eta$를 하나 두고 $k$번째 항이 $\lambda_{\eta(k)}$인 열 $w$를 씁니다. $\{e\} \in \mathcal{K}$이므로 $w$의 한 항은 $1$입니다.
:::

:::proof
**쓰는 사실.** 덧셈군 $(\mathbb{C}, +)$에서의 정수배는 [[complex-finite-sum|복소수의 유한 합]]의 (10)에 의해 $q \cdot z = \iota(q)\,z$이다. $\mathbb{C}$ 위의 벡터공간 $L(V, V)$에서 정수 $q$와 $\alpha \in \mathbb{C}$, $T \in L(V, V)$에 대하여 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (v)에 의해 $q \cdot (\alpha T) = (q \cdot \alpha) T = (\iota(q)\alpha) T$이고, 특히 $q \cdot T = \iota(q) T$이다. 이 둘을 "(정수배)"라 부른다.

**1의 증명.** (i) $h \in G$에 대하여 $X_h = \{(x, y) \in C \times D : xy = h\}$로 두자. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 $C \times D$는 유한집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $X_h$도 유한집합이며 $\kappa(C, D, h) = |X_h|$이다. $h' \in \operatorname{cl}(h)$이면 [[conjugacy-class|켤레류]]의 정의에 의해 $h' = ghg^{-1}$인 $g \in G$가 있다.

$(x, y) \in X_h$이면 $gxg^{-1} \in \operatorname{cl}(x)$이고, $x \in C$이며 $C$는 켤레류이므로 켤레류의 (1)에 의해 $\operatorname{cl}(x) = C$이다. 곧 $gxg^{-1} \in C$이고, 같은 까닭으로 $gyg^{-1} \in D$이다. [[group|군]]의 결합법칙과 $g^{-1}g = e$에 의해 $(gxg^{-1})(gyg^{-1}) = gxyg^{-1} = ghg^{-1} = h'$이다. 따라서 $(x, y)$에서의 값이 $(gxg^{-1}, gyg^{-1})$인 함수 $\varphi : X_h \to X_{h'}$가 있다. $h = g^{-1}h'(g^{-1})^{-1}$이므로 같은 논법으로 $(x', y')$에서의 값이 $(g^{-1}x'g, g^{-1}y'g)$인 함수 $\psi : X_{h'} \to X_h$가 있고, 결합법칙에 의해 $\psi \circ \varphi$와 $\varphi \circ \psi$는 각각 $X_h$와 $X_{h'}$ 위의 항등함수이다. 따라서 $\varphi$는 전단사이고([[inverse-function|역관계와 역함수]]), [[number-of-elements-is-unique|원소의 개수의 유일성]]의 (2)에 의해 $|X_{h'}| = |X_h|$이다.

$E \in \mathcal{K}$이고 $h, h'' \in E$이면 켤레류의 (1)에 의해 $\operatorname{cl}(h) = E$이므로 $h'' \in \operatorname{cl}(h)$이고, 방금 보인 것에 의해 $\kappa(C, D, h'') = \kappa(C, D, h)$이다. 따라서 $\kappa(C, D, E)$는 $h$의 선택에 따라 달라지지 않는다.

(ii) 합의 성질 번호는 아벨군 값의 유한집합 위의 합의 것이다. (6)의 (iii)의 둘째 등식($P = \sum_{y \in D} \rho(y)$)과 첫째 등식($S = \rho(x)$)에 의해
$$
\begin{aligned}
&\Bigl(\sum_{x \in C} \rho(x)\Bigr) \circ \Bigl(\sum_{y \in D} \rho(y)\Bigr) \\
&\quad = \sum_{x \in C} \rho(x) \circ \sum_{y \in D} \rho(y) \\
&\quad = \sum_{x \in C} \sum_{y \in D} \rho(x) \circ \rho(y)
\end{aligned}
$$
이다. [[representation-of-a-group|군의 표현]]의 (1)에 의해 $\rho(x) \circ \rho(y) = \rho(xy)$이고, 합의 (9)에 의해 이 반복 합은 $\sum_{(x, y) \in C \times D} \rho(xy)$이다. 합의 (8)을 $J = G$와 $p(x, y) = xy$로 쓰면 조각은 (i)의 $X_h$이고
$$
\sum_{(x, y) \in C \times D} \rho(xy) = \sum_{h \in G} \sum_{(x, y) \in X_h} \rho(xy)
$$
이다. $(x, y) \in X_h$이면 $\rho(xy) = \rho(h)$이므로 합의 (4)의 (iii)에 의해 안쪽 합은 $|X_h| \cdot \rho(h) = \kappa(C, D, h) \cdot \rho(h)$이다. 이제 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (5)를 $h$에서의 값이 $\kappa(C, D, h) \cdot \rho(h)$인 함수 $G \to L(V, V)$에 쓰면
$$
\begin{aligned}
&\sum_{h \in G} \kappa(C, D, h) \cdot \rho(h) \\
&\quad = \sum_{E \in \mathcal{K}} \sum_{h \in E} \kappa(C, D, h) \cdot \rho(h)
\end{aligned}
$$
이다. $h \in E$이면 (i)에 의해 $\kappa(C, D, h) = \kappa(C, D, E)$이므로, 합의 (4)의 (ii)에 의해 안쪽 합은 $\kappa(C, D, E) \cdot \sum_{h \in E} \rho(h)$이다.

**2의 증명.** (i) $C \in \mathcal{K}$이므로 $C = \operatorname{cl}(c)$인 $c \in G$가 있고, $a, b \in C$이면 켤레류의 (1)에 의해 $b \in \operatorname{cl}(a)$, 곧 $b = gag^{-1}$인 $g \in G$가 있다. [[character-of-a-representation|표현의 지표]]의 (2)에 의해 $\chi_V(b) = \chi_V(a)$이다. 따라서 $\lambda_C$의 정의는 $a$에 따라 달라지지 않는다. $n \ge 1$이므로 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이고, $\lambda_C$의 정의에서 $\iota(n)\,\lambda_C = |C| \cdot \chi_V(a)$이며, 이것은 정수배에 의해 $\iota(|C|)\,\chi_V(a)$이다.

(ii) $a \in C$로 두면 켤레류의 (1)에 의해 $C = \operatorname{cl}(a)$이다. $T = \sum_{g \in C} \rho(g)$라 하자. [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (5)의 (iii)에 의해 $n \cdot T = \bigl(|C| \cdot \operatorname{tr} \rho(a)\bigr)\, i_V$이고, 지표의 정의에 의해 $\operatorname{tr} \rho(a) = \chi_V(a)$이다. 정수배에 의해 왼쪽은 $\iota(n) T$이다. 양쪽에 $\iota(n)^{-1}$을 곱하면 체 위의 벡터공간의 조건 (i)과 (iv)에 의해
$$
\begin{aligned}
T &= \bigl(\iota(n)^{-1}(|C| \cdot \chi_V(a))\bigr)\, i_V \\
&= \lambda_C\, i_V
\end{aligned}
$$
이다. 둘째 문장: $\lambda = \lambda_C$이면 방금 보인 것이다. 거꾸로 $\lambda\, i_V = \lambda_C\, i_V$라 하자. [[irreducible-representation|기약 표현]]의 정의에 의해 $V \ne \{0_V\}$이므로 $v \ne 0_V$인 $v \in V$가 있고, $\lambda v = \lambda_C v$이다. 체 위의 벡터공간의 (1)의 (iv)에 의해 $(\lambda - \lambda_C)v = 0_V$이고 그 (1)의 (ii)에 의해 $\lambda - \lambda_C = 0$이다.

(iii) 켤레류의 (3)에 의해 $\operatorname{cl}(e) = \{e\} \in \mathcal{K}$이고 $|\{e\}| = 1$이다. 표현의 지표의 (1)에 의해 $\chi_V(e) = \iota(n)$이므로 $\lambda_{\{e\}} = \iota(n)^{-1}(1 \cdot \iota(n)) = \iota(n)^{-1}\iota(n) = 1$이다(정수배에 의해 $1 \cdot \iota(n) = \iota(1)\iota(n) = \iota(n)$).

**3의 증명.** (2)의 (ii)에 의해 (1)의 (ii)의 왼쪽은 $(\lambda_C\, i_V) \circ (\lambda_D\, i_V)$이다. 모든 $v \in V$에서 이 사상의 값은 $\lambda_C(\lambda_D v) = (\lambda_C\lambda_D) v$이므로(체 위의 벡터공간의 조건 (i)) 왼쪽은 $(\lambda_C\lambda_D)\, i_V$이다. 오른쪽은 (2)의 (ii)와 정수배에 의해
$$
\sum_{E \in \mathcal{K}} \kappa(C, D, E) \cdot (\lambda_E\, i_V) = \sum_{E \in \mathcal{K}} c_E\, i_V
$$
이다. 여기서 $c_E = \iota(\kappa(C, D, E))\,\lambda_E$이다. 모든 $v \in V$에서 합의 (6)의 (iii)과 (6)의 (ii)에 의해 $\bigl(\sum_{E \in \mathcal{K}} c_E\, i_V\bigr) v = \sum_{E \in \mathcal{K}} c_E v = \bigl(\sum_{E \in \mathcal{K}} c_E\bigr) v$이므로 오른쪽은 $\bigl(\sum_{E \in \mathcal{K}} c_E\bigr)\, i_V$이다. 따라서 $(\lambda_C\lambda_D)\, i_V = \bigl(\sum_{E \in \mathcal{K}} c_E\bigr)\, i_V$이고, (2)의 (ii)의 둘째 문장의 논법(영이 아닌 $v$에서의 값을 비교한다)으로 $\lambda_C\lambda_D = \sum_{E \in \mathcal{K}} c_E$이다.

**4의 증명.** 유한군 위의 합의 바꿔 쓰기의 (5)에 의해 $\mathcal{K}$는 유한집합이다. $N = |\mathcal{K}|$로 두면 [[finite-set|유한집합]]의 정의에 의해 전단사 $\eta : \{1, \dots, N\} \to \mathcal{K}$가 있다. (2)의 (iii)의 증명에서 $\{e\} \in \mathcal{K}$이므로 $\mathcal{K} \ne \emptyset$이고, 유한집합의 (F2)에 의해 $N \ne 0$, 곧 $N$은 자연수이다. $\eta$가 전사이므로 $\eta(l_0) = \{e\}$인 $l_0$이 있다.

$w = (w_1, \dots, w_N) \in \mathbb{C}^N$을 $w_k = \lambda_{\eta(k)}$로 두자. (2)의 (iii)에 의해 $w_{l_0} = 1 \ne 0$이므로 $w \ne 0$이다. $k \in \{1, \dots, N\}$이면 (3)을 $D = \eta(k)$에 쓰고, $\mathcal{K}$ 위의 합을 전단사 $\eta$로 옮겨 $\{1, \dots, N\}$ 위의 합으로 적으면(아벨군 값의 유한집합 위의 합의 (3)과 (2)의 (i))
$$
\begin{aligned}
\lambda_C\, w_k &= \sum_{E \in \mathcal{K}} \iota\bigl(\kappa(C, \eta(k), E)\bigr)\, \lambda_E \\
&= \sum_{l=1}^{N} \iota\bigl(\kappa(C, \eta(k), \eta(l))\bigr)\, w_l
\end{aligned}
$$
이다. 오른쪽의 $\sum_{l=1}^{N}$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, $\kappa(C, \eta(k), \eta(l))$은 정수이다. 곧 모든 $k$에서 $\lambda_C\, w_k$는 $w_1, \dots, w_N$의 정수 계수 일차결합이다. [[algebraic-integer|대수적 정수]]의 (4)의 (ii)에 의해 $\lambda_C$는 대수적 정수이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃ 의 두 1차원 표현에서 곱셈 관계 확인하기]
$G = S_3$에서 [[conjugacy-class|켤레류]]의 (3), (6)에 의해 켤레류는 $\{e\}$, 호환 셋의 $A = \operatorname{cl}((1\ 2))$, $3$-순환치환 둘의 $B = \operatorname{cl}((1\ 2\ 3))$입니다. 곱을 직접 세면($\sigma\tau$는 $\tau$ 다음 $\sigma$)

- $B \times B$: $(1\ 2\ 3)(1\ 2\ 3) = (1\ 3\ 2)$, $(1\ 3\ 2)(1\ 3\ 2) = (1\ 2\ 3)$이고 나머지 두 쌍의 곱은 $e$입니다. 그래서 $\kappa(B, B, \{e\}) = 2$, $\kappa(B, B, B) = 1$, $\kappa(B, B, A) = 0$입니다.
- $A \times A$: 같은 호환의 쌍 셋은 곱이 $e$이고, 서로 다른 호환의 쌍 여섯은 곱이 $3$-순환치환입니다(예: $(1\ 2)(1\ 3) = (1\ 3\ 2)$). (1)의 (i)에 의해 두 $3$-순환치환이 같은 수만큼 나오므로 $\kappa(A, A, \{e\}) = 3$, $\kappa(A, A, B) = 3$, $\kappa(A, A, A) = 0$입니다.
- $A \times B$: 호환과 $3$-순환치환의 곱 여섯은 부호가 $(-1) \cdot 1 = -1$이므로([[sign-of-a-permutation|치환의 부호]]의 (1), (4)) $e$도 $3$-순환치환도 아니고 모두 호환입니다. (1)의 (i)에 의해 세 호환이 같은 수만큼 나오므로 $\kappa(A, B, A) = 2$이고 나머지는 $0$입니다.

$1$차원 표현은 기약 표현이고([[irreducible-representation|기약 표현]]의 (1)) $n = 1$이므로 $\lambda_C = |C| \cdot \chi(a)$입니다. 자명한 표현에서는 $\lambda_{\{e\}}, \lambda_A, \lambda_B = 1, 3, 2$이고, 부호 표현([[representation-examples|표현의 예]]의 (3))에서는 지표가 부호이므로([[character-of-a-representation|표현의 지표]]의 (5)의 (iii)) $1, -3, 2$입니다. (3)을 확인하면

- 부호 표현: $\lambda_A^2 = 9 = 3 \cdot 1 + 3 \cdot 2$, $\lambda_B^2 = 4 = 2 \cdot 1 + 1 \cdot 2$, $\lambda_A\lambda_B = -6 = 2 \cdot (-3)$입니다.
- 자명한 표현: $\lambda_A^2 = 9 = 3 + 3 \cdot 2$, $\lambda_B^2 = 4 = 2 + 2$, $\lambda_A\lambda_B = 6 = 2 \cdot 3$입니다.

자명한 표현의 식은 $|C||D| = \sum_{E} \kappa(C, D, E)\,|E|$, 곧 $C \times D$의 원소를 곱한 결과로 나누어 센 것입니다.
:::

:::counterexample[켤레류가 아닌 두 집합]
(1)의 (i)은 $C$, $D$가 켤레류라는 가정을 씁니다. $S_3$에서 켤레류가 아닌 두 집합 $C' = \{(1\ 2)\}$, $D' = \{(1\ 3)\}$을 두고 곱이 $h$인 쌍을 세면, $(1\ 2)(1\ 3) = (1\ 3\ 2)$이므로 $h = (1\ 3\ 2)$에서는 $1$개, $h = (1\ 2\ 3)$에서는 $0$개입니다. 두 $3$-순환치환은 켤레인데([[conjugacy-class|켤레류]]의 (6)) 개수가 다르므로, 이 셈은 켤레류에만 기대지 않습니다. 증명에서 쌍 $(x, y)$를 $(gxg^{-1}, gyg^{-1})$로 보내는 함수의 값이 $C' \times D'$를 벗어나기 때문입니다.
:::

## 확인 질문

:::check[G 가 아벨군이면 (2)와 (3)은 무엇을 말하는가?]
아벨군에서는 모든 $g$에서 $gag^{-1} = a$이므로 켤레류는 원소 하나짜리 $\{a\}$이고([[conjugacy-class|켤레류]]의 정의), 기약 표현은 $1$차원입니다([[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (2)). 그래서 $\lambda_{\{a\}} = \chi_V(a)$이고 류합은 $\rho(a)$ 자신입니다. $\{a\} \times \{b\}$의 쌍은 하나이고 곱이 $ab$이므로 $\kappa(\{a\}, \{b\}, E)$는 $E = \{ab\}$이면 $1$, 아니면 $0$입니다. (3)은 $\chi_V(a)\chi_V(b) = \chi_V(ab)$, 곧 $1$차원 표현의 지표가 곱을 지킨다는 것입니다.
:::

:::check[κ({e}, D, E) 는 무엇인가?]
$\{e\} \times D$의 쌍 $(e, y)$의 곱은 $y$이므로, $h \in G$에서 곱이 $h$인 쌍은 $h \in D$이면 하나, 아니면 없습니다. 그래서 $\kappa(\{e\}, D, E)$는 $E = D$이면 $1$, $E \ne D$이면 $0$입니다(서로 다른 켤레류는 겹치지 않습니다, 켤레류의 (1)). (3)에 넣으면 $\lambda_{\{e\}}\lambda_D = \lambda_D$이고, (2)의 (iii)의 $\lambda_{\{e\}} = 1$과 맞습니다.
:::
