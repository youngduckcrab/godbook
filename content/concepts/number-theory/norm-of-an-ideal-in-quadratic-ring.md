---
title: 아이디얼의 노름
title_en: Norm of an Ideal of a Quadratic Integer Ring
aliases: [아이디얼 노름, 절대 노름, 정수환에서의 아이디얼의 지표, ideal norm, absolute norm, index of an ideal]
kind: definition
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: "이차 수체의 정수환 𝒪_d 의 영이 아닌 아이디얼 I 에 대하여 덧셈군 𝒪_d 에서 I 의 지표 [𝒪_d : I], 곧 몫환 𝒪_d/I 의 원소의 개수를 I 의 노름이라 한다. 표준 기저가 (a, b, c) 이면 노름은 ac 이고, 아무 ℤ-기저의 좌표를 열로 한 행렬의 행렬식의 절댓값과도 같다. 노름은 a 의 배수이고 a² 을 나누며, 노름이 1 인 것은 I = 𝒪_d 일 때뿐이고, I ⊆ J 이면 J 의 노름이 I 의 노름을 나눈다. 노름이 주어진 수 이하인 아이디얼은 유한 개이다."
requires: [divisibility, integer-cancellation, division-theorem, well-ordering-principle, prime-number, finite-set, number-of-elements-is-unique, subset-of-finite-set, cartesian-product, power-set, number-of-elements-of-finite-vector-space, subgroup-generated-by-a-subset, quotient-group, lagrange-theorem, ideal, quotient-ring, third-isomorphism-theorem-for-rings, matrix-over-a-ring, determinant-over-a-commutative-ring, cokernel-of-a-matrix, presentations-of-abelian-groups, ring-of-integers-of-quadratic-field, quadratic-integer-ring-as-lattice, ideals-of-quadratic-integer-ring-are-lattices]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "6.3절, Definition 6.3.1, p.74; Definition 6.3.2, p.75; Proposition 6.3.6, p.76; 연습문제 1, p.201"
    checked: original
    note: "Definition 6.3.1 은 두 격자의 지표를 한 격자를 다른 격자로 보내는 선형 자기동형의 행렬식의 절댓값으로 정의하고, 그 뒤에 M ⊆ L 이면 [L : M] = #(L/M) 이라는 성질을 증명 없이 적는다. Definition 6.3.2 는 분수 아이디얼 I 의 노름을 지표 [O_K : I] 로 정의하고, I = 0 이면 0 이라 하며, 정수 아이디얼이면 #(O_K/I) 와 같다고 적는다. 이 항목은 분수 아이디얼을 두지 않고, 영이 아닌 아이디얼에서 덧셈군의 지표 [𝒪_d : I] 로 정의하며 영 아이디얼에는 노름을 정의하지 않는다. (2)의 행렬식 공식은 Definition 6.3.1 의 정의를 이차 수체에서 정리로 보인 것이다. Proposition 6.3.6 은 노름이 B 이하인 정수 아이디얼이 유한 개라고 진술하고, 지표가 n 을 나누는 부분군이 nG 를 품는다는 것으로 증명한다. 이 항목의 (5)는 같은 진술을 표준 기저의 세 정수로 세어 증명했다. 연습문제 1 은 정수 행렬 A 의 스미스 표준형을 구하고 A 를 곱하는 사상 ℤ³ → ℤ³ 의 여핵이 ℤ/3ℤ ⊕ ℤ 와 동형임을 보이게 한다. 이 항목의 (2)는 정수 행렬 B 의 여핵 Coker B 로 몫을 나타내고 그 원소의 개수를 행렬식으로 센다."
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The ideal norm 절, Definition alg-NT/dedekind.tex:632–636, Example [Ideal norm of (5) in the Gaussian integers] :637–644, Example [Ideal norm of (2+i) in the Gaussian integers] :646–651, ques :657–659, Lemma [Properties of the absolute norm] :664–674, 그 뒤 문단 :675–676; Unique factorization (finally!) 장, Dedekind domains 절, :241–244; Minkowski bound and class groups 장, The class group is finite 절, alg-NT/classgrp.tex:625–659"
    checked: original
    note: "632–636행은 영이 아닌 아이디얼 a 의 노름을 |O_K/a| 로 정의한다. 664–674행의 보조정리는 (a) 노름이 유한, (b) 곱셈성, (c) 주 아이디얼의 노름을 적고, 이것들을 증명하지 않는다고 하면서 (a)는 O_K 가 데데킨트 정역임을 보일 때 이미 했다고 덧붙인다. 이 항목의 (2)는 (a)를 이차 수체에서 증명한 것이다. 657–659행의 질문은 노름이 1 인 아이디얼이 무엇인지 묻는다. 이 항목의 (3)의 (iii)이 그 답을 이차 수체에서 진술한 것이고, 확인 질문 '노름이 $4$인 아이디얼의 표준 기저에서 $a$는 무엇일 수 있는가?' 는 같은 종류의 질문이다. 637–644행은 ℤ[i] 에서 O_K/(5) 의 원소가 25 개라고 적고, 이 항목의 (1)의 대표계와 같은 셈이다. 241–244행은 ℤ[i] 의 (2 + i) 에서 0 ≤ a, b ≤ 4 인 점들로 잉여류가 다 덮인다고 적고, 646–651행은 법 2 + i 에서 5 ≡ 0, i ≡ −2 이어서 O_K/(2 + i) ≅ 𝔽₅ 라고 적는다. 확인 질문 '$d = -1$이고 표준 기저가 $(5, 3, 1)$인 아이디얼 $I$에서, $2 + 2i$가 드는 잉여류의 대표는 무엇인가?' 의 I 는 그 켤레 아이디얼 (2 − i) 이고(3 + i = (2 − i)(1 + i)), 대표 0, …, 4 로 줄이는 같은 계산이다. classgrp.tex 625–626행은 노름이 M_K 이하인 정수 아이디얼이 유한 개라고 적고, 628–659행의 따름정리의 증명은 그것을 소 아이디얼 분해와 소 아이디얼이 품는 유리 소수로 보인다. 이 항목의 (5)는 같은 진술을 표준 기저의 세 정수로 세어 보였다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 표준 기저 판정을 다시 계산하고 출처 주장을 검색했다"
updated: 2026-12-16
---

:::statement
$\iota$, $\mathcal{O}_d$, $\operatorname{Nm}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼, 첫째 좌표와 둘째 좌표, 아이디얼의 $\mathbb{Z}$-기저와 표준 기저 $(a, b, c)$는 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 것이다. 군의 지표 $[G : H]$와 왼쪽 잉여류 전체의 집합 $G/H$는 [[lagrange-theorem|라그랑주 정리]]의 것이고, 몫환 $\mathcal{O}_d/I$와 그 원소 $\gamma + I$는 [[quotient-ring|몫환]]의 것이다. 정수 성분의 $2 \times 2$ 행렬, 그 열, 행렬식 $\det$는 [[matrix-over-a-ring|가환환 위의 행렬]]과 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이고, $\operatorname{Coker}$는 [[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**정의.** $I$가 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이라 하자. 아래 (2)에 의해 덧셈군 $(\mathcal{O}_d, +)$에서 $I$의 지표는 유한하다. 정수 $[\mathcal{O}_d : I]$를 $I$의 **노름**(norm)이라 하고, 원소의 노름 $\operatorname{Nm}_d$와 구별해 **아이디얼의 노름**이라 부른다. 몫환 $\mathcal{O}_d/I$의 집합은 덧셈군 $(\mathcal{O}_d, +)$에서 $I$의 왼쪽 잉여류 전체의 집합이므로, $[\mathcal{O}_d : I] = |\mathcal{O}_d/I|$이다. 아이디얼의 노름에는 새 글자를 두지 않고 늘 $[\mathcal{O}_d : I]$로 쓴다. 영 아이디얼 $\{0\}$에는 노름을 정의하지 않는다.

다음이 성립한다. 아래에서 $I$는 $\{0\}$이 아닌 아이디얼이고 그 표준 기저는 $(a, b, c)$이다.

1. (대표계) 모든 $\gamma \in \mathcal{O}_d$에 대하여, 잉여류 $\gamma + I$의 원소 가운데 좌표 $(x, y)$가 $0 \le x < a$이고 $0 \le y < c$인 것이 정확히 하나 있다.
2. (지표는 행렬식) $\beta_1, \beta_2$가 $I$의 $\mathbb{Z}$-기저이고, $B \in M_{2 \times 2}(\mathbb{Z})$가 첫째 열이 $[\beta_1]_{\mathcal{E}_d}$, 둘째 열이 $[\beta_2]_{\mathcal{E}_d}$인 행렬이라 하자. 그러면 덧셈군 $(\mathcal{O}_d/I, +)$는 군으로 $\operatorname{Coker} B$와 동형이고, $\det B \ne 0$이며, $I$의 지표는 유한하고
   $$
   [\mathcal{O}_d : I] = |\det B|
   $$
   이다. 특히 표준 기저로 만든 행렬 $\begin{pmatrix} a & b \\ 0 & c \end{pmatrix}$에서
   $$
   [\mathcal{O}_d : I] = ac
   $$
   이다.
3. (아이디얼에 드는 정수와 노름)
   - (i) $a \mid [\mathcal{O}_d : I]$이고 $[\mathcal{O}_d : I] \mid a^2$이다.
   - (ii) $\iota([\mathcal{O}_d : I]) \in I$이다. 따라서 모든 $\gamma \in \mathcal{O}_d$에서 $\iota([\mathcal{O}_d : I])\,\gamma \in I$이다.
   - (iii) $[\mathcal{O}_d : I] = 1$인 것은 정확히 $I = \mathcal{O}_d$일 때이다.
4. (포함과 노름) $J$가 $I \subseteq J$인 $\mathcal{O}_d$의 아이디얼이면 $J \ne \{0\}$이고 $[\mathcal{O}_d : J] \mid [\mathcal{O}_d : I]$이다. 이때 $[\mathcal{O}_d : J] = [\mathcal{O}_d : I]$인 것은 정확히 $J = I$일 때이다. 특히 $I \subseteq J$이고 $I \ne J$이면 $[\mathcal{O}_d : J] < [\mathcal{O}_d : I]$이다. 이름을 바꿔 말하면, $\{0\}$이 아닌 아이디얼이 다른 아이디얼의 진부분집합이면 작은 쪽의 노름이 더 크다.
5. (노름이 작은 아이디얼은 유한 개) 정수 $B$에 대하여, $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼 가운데 노름이 $B$ 이하인 것 전체의 집합, 곧 [[power-set|멱집합]] $\mathscr{P}(\mathcal{O}_d)$의 부분집합
   $$
   \begin{aligned}
   \{\,&I \in \mathscr{P}(\mathcal{O}_d) : I \text{는 } \{0\} \text{이 아닌} \\
   &\text{아이디얼이고 } [\mathcal{O}_d : I] \le B\,\}
   \end{aligned}
   $$
   은 유한집합이다. $B \ge 1$이면 그 원소의 개수는 $B^3$ 이하이다.
:::

:::english
$\iota$, $\mathcal{O}_d$ and $\operatorname{Nm}_d$ are as in the entry on the ring of integers of a quadratic field, and the standard integral basis $\mathcal{E}_d$ and coordinate vectors $[\alpha]_{\mathcal{E}_d}$ are as in the entry on the integral basis. Ideals, first and second coordinates, $\mathbb{Z}$-bases of an ideal and the standard basis $(a, b, c)$ are as in the entry on $\mathbb{Z}$-bases of ideals. The index $[G : H]$ of a subgroup and the set $G/H$ of left cosets are as in the entry on Lagrange's theorem, and the quotient ring $\mathcal{O}_d/I$ with elements $\gamma + I$ is as in the entry on quotient rings. Integer $2 \times 2$ matrices, their columns and determinants $\det$ are as in the entries on matrices and determinants over a commutative ring, and $\operatorname{Coker}$ is as in the entry on cokernels and presentations. The number of elements $|A|$ is as in the entry on the number of elements.

**Definition.** Let $I$ be a nonzero ideal of $\mathcal{O}_d$. By (2) below, $I$ has finite index in the additive group $(\mathcal{O}_d, +)$. The integer $[\mathcal{O}_d : I]$ is called the **norm** of $I$, or the **norm of the ideal** to distinguish it from the norm $\operatorname{Nm}_d$ of elements. The set of the quotient ring $\mathcal{O}_d/I$ is the set of left cosets of $I$ in the additive group $(\mathcal{O}_d, +)$, so $[\mathcal{O}_d : I] = |\mathcal{O}_d/I|$. No new letter is introduced for the norm of an ideal; we always write $[\mathcal{O}_d : I]$. The norm is not defined for the zero ideal $\{0\}$.

The following hold. Below, $I$ is a nonzero ideal with standard basis $(a, b, c)$.

1. (System of representatives) For every $\gamma \in \mathcal{O}_d$, the coset $\gamma + I$ contains exactly one element whose coordinates $(x, y)$ satisfy $0 \le x < a$ and $0 \le y < c$.
2. (The index is a determinant) Let $\beta_1, \beta_2$ be a $\mathbb{Z}$-basis of $I$, and let $B \in M_{2 \times 2}(\mathbb{Z})$ be the matrix with first column $[\beta_1]_{\mathcal{E}_d}$ and second column $[\beta_2]_{\mathcal{E}_d}$. Then the additive group $(\mathcal{O}_d/I, +)$ is isomorphic as a group to $\operatorname{Coker} B$, $\det B \ne 0$, $I$ has finite index, and
   $$
   [\mathcal{O}_d : I] = |\det B|.
   $$
   In particular, for the matrix $\begin{pmatrix} a & b \\ 0 & c \end{pmatrix}$ made from the standard basis,
   $$
   [\mathcal{O}_d : I] = ac.
   $$
3. (Integers in the ideal and the norm)
   - (i) $a \mid [\mathcal{O}_d : I]$ and $[\mathcal{O}_d : I] \mid a^2$.
   - (ii) $\iota([\mathcal{O}_d : I]) \in I$. Hence $\iota([\mathcal{O}_d : I])\,\gamma \in I$ for every $\gamma \in \mathcal{O}_d$.
   - (iii) $[\mathcal{O}_d : I] = 1$ if and only if $I = \mathcal{O}_d$.
4. (Inclusion and norm) If $J$ is an ideal of $\mathcal{O}_d$ with $I \subseteq J$, then $J \ne \{0\}$ and $[\mathcal{O}_d : J] \mid [\mathcal{O}_d : I]$. Moreover $[\mathcal{O}_d : J] = [\mathcal{O}_d : I]$ if and only if $J = I$. In particular, if $I \subseteq J$ and $I \ne J$, then $[\mathcal{O}_d : J] < [\mathcal{O}_d : I]$; in other words, if a nonzero ideal is a proper subset of another ideal, the smaller one has the larger norm.
5. (Finitely many ideals of small norm) For an integer $B$, the set of nonzero ideals of $\mathcal{O}_d$ with norm at most $B$, that is, the subset
   $$
   \begin{aligned}
   \{\,&I \in \mathscr{P}(\mathcal{O}_d) : I \text{ is a nonzero} \\
   &\text{ideal and } [\mathcal{O}_d : I] \le B\,\}
   \end{aligned}
   $$
   of the power set $\mathscr{P}(\mathcal{O}_d)$, is finite. If $B \ge 1$, it has at most $B^3$ elements.
:::

## 직관

아이디얼의 노름은 아이디얼이 정수환 안에서 얼마나 성긴지를 잽니다. 바둑판의 교차점 가운데 몇 개마다 하나를 표시했는지와 같습니다. 표시한 점을 기준으로 바둑판을 같은 모양의 조각으로 나누면 조각 하나에 교차점이 $[\mathcal{O}_d : I]$개 들어가고, 이 조각이 잉여류의 대표계 (1)입니다. 가로 $a$칸, 세로 $c$칸의 조각이므로 개수는 $ac$입니다.

같은 격자를 다른 두 벡터로 만들어도 그 두 벡터가 만드는 평행사변형의 넓이는 같고, 그 넓이가 행렬식의 절댓값입니다. 그래서 (2)는 아무 $\mathbb{Z}$-기저로 계산해도 됩니다. 다만 기저가 아닌 두 원소로 재면, 두 원소가 일차독립일 때는 그 두 원소가 만드는 더 성긴 격자의 넓이를 재게 되어 값이 커지고, 일차종속일 때는 $0$이 됩니다.

## 증명

:::idea
덧셈군 $\mathcal{O}_d/I$는 $1 + I$와 $\mathcal{E}_d$의 둘째 항의 잉여류로 생성되고, 그 관계는 정확히 $I$의 원소의 좌표이다. 그래서 몫은 $\mathbb{Z}$-기저의 좌표 행렬의 여핵이고, 그 원소의 개수는 행렬식의 절댓값이다.
:::

:::hint
$\gamma = \iota(u) + \iota(v)\theta$의 잉여류에서 $\beta$를 몇 번, $\iota(a)$를 몇 번 빼면 대표계의 원소가 나오는지 나눗셈 정리로 정한다.
:::

:::proof
**쓰는 이름과 사실.** $\mathcal{E}_d$의 둘째 항을 $\theta$로 쓰고, 표준 기저의 열을 $\iota(a), \beta$($[\beta]_{\mathcal{E}_d} = (b, c)$)로 쓴다. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]를 "격자 항목"으로 줄여 부른다. 좌표가 합, 차, 정수배를 지키고 정수 $m$의 좌표가 $(m, 0)$이라는 것은 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (1), (2)이다. 정수의 계산과 부등식은 [[prime-number]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 쓴다. 몫환의 (3)에 의해 $\gamma + I = \gamma' + I$인 것은 정확히 $\gamma - \gamma' \in I$일 때이고, 정수 $k$에 대하여 $k \cdot (\gamma + I) = (k \cdot \gamma) + I$이며, 이차 수체의 정수 기저의 (1)에 의해 $k \cdot \gamma = \iota(k)\gamma$이다.

**(2)** $G = (\mathcal{O}_d/I, +)$는 [[quotient-group|몫군]]의 (6)에 의해 아벨군이다. $y_1 = 1 + I$, $y_2 = \theta + I$로 두자. $\gamma \in \mathcal{O}_d$의 좌표가 $(u, v)$이면 $\gamma = \iota(u) + \iota(v)\theta$이므로 위의 사실에 의해
$$
\gamma + I = u \cdot y_1 + v \cdot y_2
$$
이다. [[subgroup-generated-by-a-subset|생성한 부분군]]의 (1)에 의해 $\langle \{y_1, y_2\} \rangle$는 $y_1$, $y_2$를 품는 $G$의 부분군이므로 정수배와 합에 닫혀 있고, 따라서 $G$의 모든 원소를 품는다. 곧 $\langle \{y_1, y_2\} \rangle = G$이다. 또 $(c_1, c_2) \in \mathbb{Z}^2$에 대하여 $c_1 \cdot y_1 + c_2 \cdot y_2 = 0$인 것은 정확히 $\iota(c_1) + \iota(c_2)\theta \in I$일 때, 곧 $(c_1, c_2)$가 $I$의 어떤 원소의 좌표일 때이다. $\beta_1, \beta_2$가 $I$의 $\mathbb{Z}$-기저이므로 $I$의 원소는 정확히 $p\beta_1 + q\beta_2 = \iota(p)\beta_1 + \iota(q)\beta_2$($p, q \in \mathbb{Z}$)이고, 그 좌표는 $p[\beta_1]_{\mathcal{E}_d} + q[\beta_2]_{\mathcal{E}_d}$이다. 따라서
$$
\begin{aligned}
&\{(c_1, c_2) \in \mathbb{Z}^2 : c_1 \cdot y_1 + c_2 \cdot y_2 = 0\} \\
&\quad = \operatorname{span}_{\mathbb{Z}}\bigl([\beta_1]_{\mathcal{E}_d}, [\beta_2]_{\mathcal{E}_d}\bigr) = K_B
\end{aligned}
$$
이다. [[presentations-of-abelian-groups|아벨군의 제시]]의 (4)에 의해 군으로 $G \cong \operatorname{Coker} B$이다.

먼저 표준 기저의 행렬 $B_0 = \begin{pmatrix} a & b \\ 0 & c \end{pmatrix}$를 보자. 격자 항목의 (3)에 의해 $\iota(a), \beta$는 $I$의 $\mathbb{Z}$-기저이고 좌표가 $(a, 0)$, $(b, c)$이므로, 위의 논법이 $B_0$에 쓰인다. [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det B_0 = ac - 0 \cdot b = ac$이고, $a > 0$, $c > 0$이므로 $ac > 0$이다. 아벨군의 제시의 (3)에 의해 $\operatorname{Coker} B_0$는 원소가 $ac$개인 유한군이고, 동형사상은 전단사이므로 [[finite-set|유한집합]]의 (F4)에 의해 $G$도 원소가 $ac$개인 유한집합이다. $G$의 집합은 $\mathcal{O}_d/I$이고 이것은 덧셈군 $(\mathcal{O}_d, +)$에서 $I$의 왼쪽 잉여류 전체의 집합이므로, [[lagrange-theorem|라그랑주 정리]]의 정의에 의해 $I$의 지표는 유한하고 $[\mathcal{O}_d : I] = |\mathcal{O}_d/I| = ac$이다.

이제 아무 $\mathbb{Z}$-기저 $\beta_1, \beta_2$의 $B$를 보자. $G \cong \operatorname{Coker} B$이고 $G$는 원소가 $ac$개인 유한집합이므로, (F3), (F4)에 의해 $\operatorname{Coker} B$도 원소가 $ac$개인 유한군이다. 아벨군의 제시의 (3)에 의해 $\det B \ne 0$이고 $|\operatorname{Coker} B| = |\det B|$이며, [[number-of-elements-is-unique|원소의 개수]]의 (1)에 의해 $|\det B| = ac = [\mathcal{O}_d : I]$이다.

**(1)** $\gamma \in \mathcal{O}_d$의 좌표를 $(u, v)$라 하자. [[division-theorem|나눗셈 정리]]에 의해 $v = sc + y$이고 $0 \le y < c$인 정수 $s$, $y$가 있고, 다시 $u - sb = ta + x$이고 $0 \le x < a$인 정수 $t$, $x$가 있다. $\gamma' = \gamma - \iota(s)\beta - \iota(t)\iota(a)$로 두면 $\gamma - \gamma' \in I$이므로 $\gamma' \in \gamma + I$이고, 그 좌표는
$$
(u - sb - ta,\ v - sc) = (x, y)
$$
이다. 따라서 그런 원소가 있다.

하나뿐임을 보이자. $\gamma_1, \gamma_2 \in \gamma + I$의 좌표가 $(x_1, y_1)$, $(x_2, y_2)$이고 $0 \le x_j < a$, $0 \le y_j < c$라 하자. $\gamma_1 - \gamma_2 \in I$이고 그 좌표는 $(x_1 - x_2, y_1 - y_2)$이다. 격자 항목의 (3)의 (ii)에 의해 $y_1 - y_2 = cq$인 정수 $q$가 있고 $a \mid (x_1 - x_2) - qb$이다. $y_1 = 0 \cdot c + y_1 = q \cdot c + y_2$이므로 나눗셈 정리의 유일성에 의해 $q = 0$이고 $y_1 = y_2$이다. 그러면 $x_1 - x_2 = ap$인 정수 $p$가 있고, $x_1 = 0 \cdot a + x_1 = p \cdot a + x_2$이므로 같은 이유로 $x_1 = x_2$이다. 좌표가 같으므로 $\gamma_1 = \gamma_2$이다.

**(3)** $N = [\mathcal{O}_d : I]$로 두면 (2)에 의해 $N = ac$이다.

(i) $N = a \cdot c$이므로 $a \mid N$이다. 격자 항목의 (3)의 (i)에 의해 $a = ca''$인 정수 $a''$이 있고 $a^2 = a \cdot ca'' = N a''$이므로 $N \mid a^2$이다.

(ii) $\iota(a) \in I$이고 $\iota(N) = \iota(c)\iota(a)$이므로([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 환 동형사상이다) 흡수 조건에 의해 $\iota(N) \in I$이고, 다시 흡수 조건에 의해 모든 $\gamma$에서 $\iota(N)\gamma \in I$이다.

(iii) $N = 1$이면 $a \mid 1$이고 $a > 0$이므로, $1 = at$인 정수 $t$는 (Z2), (Z5)에 의해 양수이고 (Z1)에 의해 $t \ge 1$이며 (Z3)에 의해 $1 \ge a$이다. (Z1)에 의해 $a \ge 1$이므로 (L2)에 의해 $a = 1$이고, 격자 항목의 (6)의 (i)에 의해 $I = \mathcal{O}_d$이다. 거꾸로 $I = \mathcal{O}_d$이면 같은 (6)의 (i)에 의해 표준 기저는 $(1, 0, 1)$이고 $N = 1 \cdot 1 = 1$이다.

**(4)** $I \ne \{0\}$이고 $I \subseteq J$이므로 $J \ne \{0\}$이다. $R = \mathcal{O}_d$로 쓰자. [[third-isomorphism-theorem-for-rings|환의 제3 동형 정리]]의 (1)에 의해 $J/I = \{x + I : x \in J\}$는 환 $R/I$의 아이디얼이고, 따라서 [[ideal|아이디얼]]의 정의에 의해 덧셈군 $G = (R/I, +)$의 부분군이다. (2)에 의해 $G$는 원소가 $[R : I]$개인 유한군이므로, 라그랑주 정리의 (1)에 의해
$$
[R : I] = [G : J/I] \cdot |J/I|
$$
이다. 몫환 $(R/I)/(J/I)$의 집합은 덧셈군 $G$에서 $J/I$의 왼쪽 잉여류 전체의 집합 $G/(J/I)$이고, 환의 제3 동형 정리의 (2)의 $\tau$는 이 집합에서 $R/J$로의 전단사이다. (2)에 의해 $R/J$는 원소가 $[R : J]$개이므로 (F3), (F4)와 원소의 개수의 (1)에 의해 $[G : J/I] = [R : J]$이다. 따라서 $[R : I] = [R : J] \cdot |J/I|$이고 $[R : J] \mid [R : I]$이다.

$J = I$이면 두 노름은 같다. 거꾸로 두 노름이 같으면 $[R : J] \cdot 1 = [R : J] \cdot |J/I|$이고 $[R : J] \ne 0$이므로 [[integer-cancellation|정수의 소거]]의 (2)에 의해 $|J/I| = 1$이다. $I = 0 + I \in J/I$이므로 $J/I = \{I\}$이다. 그러면 모든 $x \in J$에서 $x + I = I = 0 + I$이므로 몫환의 (3)에 의해 $x \in I$이다. 곧 $J \subseteq I$이고 $J = I$이다.

마지막으로 $I \subseteq J$이고 $I \ne J$라 하자. 방금 본 것에 의해 $|J/I| \ne 1$이다. $I \in J/I$이므로 $|J/I| \ge 1$이고, 따라서 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)와 (Z1)에 의해 $|J/I| \ge 2$이다. $[R : J] > 0$이므로 (Z3)에 의해 $[R : I] = [R : J] \cdot |J/I| \ge 2[R : J] = [R : J] + [R : J]$이고, (Z7)에 의해 $[R : J] + [R : J] > [R : J] + 0$이다. (Z6)에 의해 $[R : I] > [R : J]$이다.

**(5)** 이 집합을 $\mathcal{N}_B$로 쓴다. $B < 1$이면 (Z1)에 의해 $B \le 0$이고, 모든 노름은 $ac \ge 1$이므로((Z1), (Z3)) $\mathcal{N}_B = \emptyset$이며 [[finite-set|유한집합]]의 (F2)에 의해 유한집합이다. $B \ge 1$이라 하자. $I \in \mathcal{N}_B$의 표준 기저를 $(a, b, c)$라 하면 $c \ge 1$, $a \ge 1$이므로 (Z3)에 의해 $a \le ac \le B$이고 $c \le ac \le B$이며, $0 \le b < a$이므로 (Z1)에 의해 $1 \le b + 1 \le a \le B$이다. 따라서
$$
\begin{aligned}
&\Phi(I) = \bigl((a,\ b + 1),\ c\bigr) \\
&\quad \in (\{1, \dots, B\} \times \{1, \dots, B\}) \\
&\qquad \times \{1, \dots, B\}
\end{aligned}
$$
로 정한 함수 $\Phi$가 있다([[cartesian-product|곱집합]]). 격자 항목의 (4)에 의해 서로 다른 아이디얼은 표준 기저가 다르므로 $\Phi$는 단사이다. 유한집합의 (F2)에 의해 $\{1, \dots, B\}$는 원소가 $B$개이고, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)을 두 번 쓰면 오른쪽의 곱집합은 원소가 $B^3$개인 유한집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 상 $\Phi(\mathcal{N}_B)$는 원소가 $B^3$ 이하인 유한집합이고, $\Phi$를 $\mathcal{N}_B$에서 그 상으로의 전단사로 보면 (F3), (F4)에 의해 $\mathcal{N}_B$도 같은 개수의 원소를 갖는 유한집합이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 3 에서 노름이 2 인 아이디얼]
$d = 3 \equiv 3 \pmod 4$이므로 $\mathcal{E}_3$은 $1, \sqrt{3}$입니다. $\beta = 1 + \sqrt{3}$은 $\operatorname{Nm}_3(\beta) = 1 - 3 = -2$이고 $ac = 2 \cdot 1 = 2$가 $-2$를 나누므로, [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(2, 1, 1)$인 아이디얼 $I$가 있습니다. (2)에 의해 $[\mathcal{O}_3 : I] = 2 \cdot 1 = 2$이고, (1)의 대표계는 좌표가 $(0, 0)$, $(1, 0)$인 $0$과 $1$입니다.

다른 $\mathbb{Z}$-기저 $\beta_1 = 1 + \sqrt{3}$, $\beta_2 = 3 + \sqrt{3} = \iota(2) + \beta_1$로 재도
$$
\det \begin{pmatrix} 1 & 3 \\ 1 & 1 \end{pmatrix} = 1 - 3 = -2
$$
이므로 절댓값이 $2$로 같습니다. 또 $\iota(2) \in I$이므로 주 아이디얼 $\iota(2)\mathcal{O}_3$은 $I$에 포함됩니다. [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (6)의 (ii)에 의해 그 표준 기저는 $(2, 0, 2)$이므로 노름은 $4$이고, (4)대로 $2$의 배수입니다.
:::

:::counterexample[기저가 아닌 두 원소로 잰 행렬식]
같은 $I$에서 $\iota(2)$와 $2 + 2\sqrt{3}$은 둘 다 $I$의 원소이지만, 좌표로 만든 행렬의 행렬식은
$$
\det \begin{pmatrix} 2 & 2 \\ 0 & 2 \end{pmatrix} = 4
$$
로 노름 $2$와 다릅니다. 이 두 원소의 정수 계수 일차결합에는 $1 + \sqrt{3}$이 들지 않으므로 이 열은 $I$의 $\mathbb{Z}$-기저가 아니고, (2)는 $\mathbb{Z}$-기저에 대한 것입니다.
:::

## 확인 질문

:::check[$d = -1$이고 표준 기저가 $(5, 3, 1)$인 아이디얼 $I$에서, $2 + 2i$가 드는 잉여류의 대표는 무엇인가?]
좌표 $(2, 2)$에서 $3 + i$를 $2$번 빼면 좌표가 $(2 - 6, 0) = (-4, 0)$이 되고, $\iota(5)$를 한 번 더하면 $(1, 0)$입니다. 따라서 대표는 $1$이고 $2 + 2i \in 1 + I$입니다. $c = 1$이므로 대표는 $0, 1, 2, 3, 4$뿐이고 노름은 $5$입니다.
:::

:::check[노름이 $4$인 아이디얼의 표준 기저에서 $a$는 무엇일 수 있는가?]
(3)의 (i)에 의해 $a \mid 4$이고 $4 \mid a^2$이므로 $a$는 $2$나 $4$입니다($a = 1$이면 $4 \nmid 1$). $a = 2$이면 $c = 2$, $b = 0$이므로 그 아이디얼은 $\iota(2)\mathcal{O}_d$이고, $a = 4$이면 $c = 1$입니다.
:::
