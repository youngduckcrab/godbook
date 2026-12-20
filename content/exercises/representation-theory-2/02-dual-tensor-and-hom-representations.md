---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.1절 Frobenius-Schur indicator, Example 4.2 (p.47) — 문제 'Q₈ 의 2차원 기약 표현의 텐서곱 제곱'과 문제 '대칭 제곱과 교대 제곱 속의 자명한 표현'의 3과 같은 대상(Q₈ 의 2차원 기약 표현은 quaternionic type, S₃ 의 2차원 표현은 real type)"
  - ref: etingof-introduction-to-representation-theory
    loc: "4.1절 Frobenius-Schur indicator, Definition 4.3 과 Theorem 4.4 의 증명 (pp.47–48) — 문제 '대칭 제곱과 교대 제곱 속의 자명한 표현'과 같은 발상(χ_V(g²) = χ_{S²V}(g) − χ_{Λ²V}(g) 를 평균해 1, 0, −1 을 얻는다)"
  - ref: etingof-introduction-to-representation-theory
    loc: "3.5절, Theorem 3.8 의 증명 (p.37) — 문제 '텐서곱 속의 자명한 표현'과 같은 발상(지표의 내적을 V ⊗ W^* 의 지표의 평균으로 읽는다)"
added: 2026-12-20
---

:::exercise[Q₈ 의 2차원 기약 표현의 텐서곱 제곱]
$Q_8$, $a$, $b$는 [[quaternion-group|사원수군]]의 것이고, 1차원 지표 $\lambda_{\alpha,\beta}$와 2차원 기약 지표 $\eta$는 [[character-table-of-quaternion-group|사원수군의 지표표]]의 것이다. $(V, \rho)$를 $\chi_V = \eta$인 $Q_8$의 표현이라 하자.

1. $V \otimes V$의 지표가 네 1차원 지표 $\lambda_{1,1}$, $\lambda_{1,-1}$, $\lambda_{-1,1}$, $\lambda_{-1,-1}$의 합임을 보여라.
2. 다섯 켤레류에서 $\eta(g^2)$의 값을 구하고, $\chi_{\operatorname{Sym}^2 V}$와 $\chi_{\wedge^2 V}$를 1차원 지표의 합으로 나타내라.
:::

:::solution
1. [[tensor-product-of-representations|표현의 텐서곱]]의 (2)에 의해 $\chi_{V \otimes V} = \eta^2$이다. 사원수군의 지표표의 (1), (3)에 의해 $\eta$는 켤레류 $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2b\}$, $\{ab, a^3b\}$에서 차례로 $2$, $-2$, $0$, $0$, $0$이므로 $\eta^2$는 $4$, $4$, $0$, $0$, $0$이다. 한편 $\lambda_{\alpha,\beta}(a^k) = \alpha^k$, $\lambda_{\alpha,\beta}(a^kb) = \alpha^k\beta$이므로 네 1차원 지표의 합은
   - $e$와 $a^2$에서 $1 + 1 + 1 + 1 = 4$,
   - $a$에서 $1 + 1 - 1 - 1 = 0$,
   - $b$에서 $1 - 1 + 1 - 1 = 0$,
   - $ab$에서 $1 - 1 - 1 + 1 = 0$

   이다. 지표는 켤레류 위에서 상수이므로([[character-of-a-representation|표현의 지표]]의 (2)) 두 함수는 같다. 내적으로 보아도 $\langle \eta^2, \lambda_{\alpha,\beta} \rangle_{Q_8} = \tfrac{1}{8}(4 + 4) = 1$이다([[class-function|류함수와 그 내적]]의 (5)).

2. [[quaternion-group|사원수군]]의 (1)에 의해 $\operatorname{ord}(a) = 4$이므로 $(a^2)^2 = a^4 = e$, $(a^3)^2 = a^6 = a^2$이고, 같은 항목의 (4)에 의해 모든 $k$에서 $(a^kb)^2 = a^2$이다. 따라서 $g^2$는 $e$, $a^2$에서 $e$이고 나머지 여섯 원소에서 $a^2$이므로, $\eta(g^2)$는 다섯 켤레류에서 차례로 $2$, $2$, $-2$, $-2$, $-2$이다. [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 (2)에 의해
   $$
   \begin{aligned}
   \chi_{\operatorname{Sym}^2 V} &: 3,\ 3,\ -1,\ -1,\ -1, \\
   \chi_{\wedge^2 V} &: 1,\ 1,\ 1,\ 1,\ 1
   \end{aligned}
   $$
   이다. 곧 $\chi_{\wedge^2 V} = \lambda_{1,1} = u_{Q_8}$이고, 1과 같은 계산으로
   $$
   \chi_{\operatorname{Sym}^2 V} = \lambda_{1,-1} + \lambda_{-1,1} + \lambda_{-1,-1}
   $$
   이다($a$에서 $1 - 1 - 1 = -1$, $b$에서 $-1 + 1 - 1 = -1$, $ab$에서 $-1 - 1 + 1 = -1$). 두 차원 $3$과 $1$은 같은 항목의 (1)의 $n = 2$와 맞는다.
:::

:::exercise[순열 표현과 그 쌍대를 잇는 사상]
$G$가 유한군이고 유한집합 $X$에 작용하며, $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]]의 순열 표현이다. $f \in \mathbb{C}^X$마다 $\Phi(f) : \mathbb{C}^X \to \mathbb{C}$를
$$
\Phi(f)(F) = \sum_{x \in X} f(x)\,F(x)
$$
로 둔다.

1. $\Phi$가 $\mathbb{C}^X$에서 $(\mathbb{C}^X)^\vee$로의 동형사상임을 보여라.
2. $\Phi$가 $(\mathbb{C}^X, \rho_X)$에서 [[dual-representation|쌍대 표현]] $((\mathbb{C}^X)^\vee, \rho_X^\vee)$로의 표현의 동형사상임을 보여라. 이것이 [[self-dual-representations|쌍대와 동형인 표현]]의 (1)과 맞음을 확인하라.
:::

:::solution
1. [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (i)과 (6)의 (i)에 의해 $\Phi(f)$는 $F$에 대해 선형이어서 $(\mathbb{C}^X)^\vee$의 원소이고, 같은 이유로 $\Phi$는 $f$에 대해 선형이다. $y \in X$이면 같은 항목의 (4)의 (iv)에 의해 $\Phi(f)(e_y) = f(y)$이므로, $\Phi(f) = o$이면 $f$의 모든 값이 $0$이고 $\Phi$는 단사이다. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)와 [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 두 공간의 차원은 모두 $|X|$이므로, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $\Phi$는 동형사상이다.

2. 쌍대 표현의 정의와 [[dual-map|쌍대사상]]의 정의에 의해 $\rho_X^\vee(g)(\Phi(f)) = \Phi(f) \circ \rho_X(g^{-1})$이다. 순열 표현과 정칙 표현의 (1)에 의해 $(\rho_X(g^{-1})F)(x) = F(g \cdot x)$이므로
   $$
   \begin{aligned}
   &\rho_X^\vee(g)(\Phi(f))(F) \\
   &\quad = \sum_{x \in X} f(x)\,F(g \cdot x)
   \end{aligned}
   $$
   이다. 한편 같은 (1)에 의해
   $$
   \begin{aligned}
   &\Phi(\rho_X(g)f)(F) \\
   &\quad = \sum_{y \in X} f(g^{-1} \cdot y)\,F(y)
   \end{aligned}
   $$
   이다. [[group-action|군의 작용]]의 (1)에 의해 $x$를 $g \cdot x$로 보내는 함수는 $X$의 전단사이므로, 아벨군 값의 유한집합 위의 합의 (3)으로 $y = g \cdot x$로 옮기면 작용의 정의의 두 조건에서 $g^{-1} \cdot (g \cdot x) = x$이어서 둘째 합은 첫째 합과 같다. 곧 모든 $g$에서 $\Phi \circ \rho_X(g) = \rho_X^\vee(g) \circ \Phi$이고, 1과 함께 $\Phi$는 표현의 동형사상이다([[intertwining-map|얽힘 사상과 표현의 동형]]).

   [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_{\rho_X}(g) = \iota(|X^g|)$는 실수이므로, 쌍대와 동형인 표현의 (1)도 같은 결론을 준다. 여기서는 기저나 지표를 거치지 않고 동형사상을 하나 적었다.
:::

:::exercise[텐서곱 속의 자명한 표현]
$G$가 유한군이고 $(V, \rho)$, $(W, \rho')$이 $G$의 기약 표현이다.

1. $\langle \chi_{V \otimes W}, u_G \rangle_G$는 $(W, \rho') \cong (V^\vee, \rho^\vee)$이면 $1$, 아니면 $0$임을 보여라.
2. $(V \otimes V, \rho \otimes \rho)$의 기약 성분 가운데 자명한 1차원 표현과 동형인 것이 있는 것은 정확히 $\chi_V$의 값이 모두 실수일 때임을 보여라. 그때 그런 성분은 몇 개인가?
:::

:::solution
1. [[tensor-product-of-representations|표현의 텐서곱]]의 (2)와 [[dual-representation|쌍대 표현]]의 (2)에 의해
   $$
   \begin{aligned}
   &\langle \chi_{V \otimes W}, u_G \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g) \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} \chi_W(g)\,\overline{\overline{\chi_V(g)}} \\
   &\quad = \langle \chi_W, \chi_{V^\vee} \rangle_G
   \end{aligned}
   $$
   이다([[class-function|류함수와 그 내적]]의 (4)의 내적, $\overline{u_G(g)} = 1$). 쌍대 표현의 (4)에 의해 $(V^\vee, \rho^\vee)$도 기약이므로 $\chi_W$와 $\chi_{V^\vee}$는 둘 다 $\operatorname{Irr}(G)$의 원소이다. [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 이 내적은 두 지표가 같으면 $1$, 다르면 $0$이고, 같은 항목의 (2)에 의해 두 지표가 같은 것은 정확히 $(W, \rho') \cong (V^\vee, \rho^\vee)$일 때이다.

2. 기약 지표 전체의 (1)에 의해 $u_G \in \operatorname{Irr}(G)$이고, (5)에 의해 $\langle \chi_{V \otimes V}, u_G \rangle_G$는 자명한 1차원 표현과 동형인 기약 성분의 개수이다. 1에 $W = V$를 넣으면 이 개수는 $(V, \rho) \cong (V^\vee, \rho^\vee)$일 때 $1$, 아닐 때 $0$이고, [[self-dual-representations|쌍대와 동형인 표현]]의 (1)에 의해 앞의 조건은 $\chi_V$의 값이 모두 실수라는 것이다. 그런 성분은 많아야 하나이다.
:::

:::exercise[S₄ 의 네 점과 두 점 부분집합]
$X = \{1, 2, 3, 4\}$이고 $Y$는 원소가 $2$개인 $X$의 부분집합 전체이다. $S_4$는 $X$에 $\sigma \cdot x = \sigma(x)$로 작용한다. 켤레류 $T$, $D$, $C$, $F$와 기약 지표 $u$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$는 [[character-table-of-s4|S₄ 의 지표표]]의 것이다.

1. $\sigma \cdot \{a, b\} = \{\sigma(a), \sigma(b)\}$가 $S_4$의 $Y$ 위의 작용임을 보이고, 이 작용의 순열 표현의 지표 $\chi_Y$를 다섯 켤레류에서 구하라.
2. $(\mathbb{C}^X, \rho_X)$에서 $(\mathbb{C}^Y, \rho_Y)$로의 얽힘 사상 전체의 차원을 지표로 구하라. 그리고
   $$
   \begin{aligned}
   T_1(e_x) &= \textstyle\sum_{y \in Y} e_y, \\
   T_2(e_x) &= \textstyle\sum_{y \in Y,\ x \in y} e_y
   \end{aligned}
   $$
   로 정한 두 선형사상이 그 공간의 기저임을 보여라.
3. $\chi_Y$를 기약 지표의 합으로 나타내라.
:::

:::solution
1. $\sigma$가 단사이므로 $\sigma(a) \ne \sigma(b)$이고 $\{\sigma(a), \sigma(b)\} \in Y$이다. $i \cdot \{a, b\} = \{a, b\}$이고 $\sigma \cdot (\tau \cdot \{a, b\}) = \{\sigma(\tau(a)), \sigma(\tau(b))\} = (\sigma\tau) \cdot \{a, b\}$이므로 [[group-action|군의 작용]]의 정의의 두 조건을 만족한다. $|Y| = 6$이다.

   [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 $\chi_Y(\sigma)$는 $\sigma$가 고정하는 $\{a, b\}$의 개수이고, [[character-of-a-representation|표현의 지표]]의 (2)에 의해 켤레류마다 한 원소에서 세면 된다. $\{a, b\}$가 고정되는 것은 $\sigma$가 $\{a, b\}$를 자기 자신으로 보낼 때이다.
   - $i$: $6$개.
   - $(1\ 2) \in T$: $\{1, 2\}$와 $\{3, 4\}$의 $2$개.
   - $(1\ 2)(3\ 4) \in D$: $\{1, 2\}$와 $\{3, 4\}$의 $2$개.
   - $(1\ 2\ 3) \in C$: $4$를 품는 $\{4, c\}$는 $\{4, \sigma(c)\} \ne \{4, c\}$로 가고, $\{1, 2, 3\}$ 안의 두 점 집합은 서로 다른 것으로 옮겨지므로 $0$개.
   - $(1\ 2\ 3\ 4) \in F$: $\{1, 3\}$은 $\{2, 4\}$로, $\{2, 4\}$는 $\{1, 3\}$으로 가고 이웃한 두 점의 집합도 옮겨지므로 $0$개.

   곧 $\chi_Y$는 $\{i\}$, $T$, $D$, $C$, $F$에서 $6$, $2$, $2$, $0$, $0$이다.

2. S₄ 의 지표표의 (3)에 의해 $\chi(\sigma) = \iota(|X^\sigma| - 1)$이므로 순열 표현의 지표의 (2)에 의해 $\chi_{\rho_X} = \chi + u$는 다섯 켤레류에서 $4$, $2$, $0$, $1$, $0$이다. 켤레류의 원소의 개수 $1$, $6$, $3$, $8$, $6$과 [[class-function|류함수와 그 내적]]의 (5)로
   $$
   \begin{aligned}
   &\langle \chi_{\rho_X}, \chi_Y \rangle_{S_4} \\
   &\quad = \tfrac{1}{24}(4 \cdot 6 + 6 \cdot 2 \cdot 2) = 2
   \end{aligned}
   $$
   이므로 [[dimension-of-intertwining-maps|얽힘 사상의 공간의 차원]]의 (1)에 의해 얽힘 사상 전체의 차원은 $2$이다.

   $T_1$, $T_2$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)으로 정해지는 선형사상이다. $\rho_X(\sigma)e_x = e_{\sigma(x)}$이고 $\rho_Y(\sigma)e_y = e_{\sigma \cdot y}$이다([[permutation-representation|순열 표현과 정칙 표현]]). $y$를 $\sigma \cdot y$로 보내는 함수는 $x$를 품는 $y$ 전체에서 $\sigma(x)$를 품는 $y$ 전체로의 전단사(역은 $\sigma^{-1} \cdot$)이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)에 의해
   $$
   \begin{aligned}
   \rho_Y(\sigma)\,T_2(e_x)
   &= \textstyle\sum_{x \in y} e_{\sigma \cdot y} \\
   &= \textstyle\sum_{\sigma(x) \in y'} e_{y'} \\
   &= T_2(\rho_X(\sigma)e_x)
   \end{aligned}
   $$
   이다. 두 선형사상 $\rho_Y(\sigma) \circ T_2$와 $T_2 \circ \rho_X(\sigma)$가 기저에서 같으므로 같다(같은 (6)의 유일성). $T_1$도 $Y$ 전체의 전단사($y$를 $\sigma \cdot y$로 보낸다)로 같은 계산이 된다.

   $\alpha T_1 + \beta T_2 = o$라 하자. $e_1$의 상의 $\{2, 3\}$에서의 값은 $T_1$에서 $1$, $T_2$에서 $0$이므로 $\alpha = 0$이고, 그러면 $\beta T_2(e_1)$의 $\{1, 2\}$에서의 값 $\beta$가 $0$이다. 일차독립인 길이 $2$인 열이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 기저이다.

3. 류함수와 그 내적의 (5)로 다섯 기약 지표와의 내적을 구하면($\operatorname{sgn}\chi$는 다섯 켤레류에서 $3$, $-1$, $-1$, $0$, $1$)
   $$
   \begin{aligned}
   \langle \chi_Y, u \rangle &= \tfrac{1}{24}(6 + 12 + 6) \\
   &= 1, \\
   \langle \chi_Y, \operatorname{sgn} \rangle &= \tfrac{1}{24}(6 - 12 + 6) \\
   &= 0, \\
   \langle \chi_Y, \chi \rangle &= \tfrac{1}{24}(18 + 12 - 6) \\
   &= 1, \\
   \langle \chi_Y, \operatorname{sgn}\chi \rangle &= \tfrac{1}{24}(18 - 12 - 6) \\
   &= 0, \\
   \langle \chi_Y, \xi \rangle &= \tfrac{1}{24}(12 + 0 + 12) \\
   &= 1
   \end{aligned}
   $$
   이다. [[irreducible-characters|기약 지표 전체]]의 (5)에 의해 $\chi_Y = u + \chi + \xi$이고, 값으로도 $1 + 3 + 2 = 6$, $1 + 1 + 0 = 2$, $1 - 1 + 2 = 2$, $1 + 0 - 1 = 0$, $1 - 1 + 0 = 0$이다. $\chi_{\rho_X} = u + \chi$와 공통인 성분이 $u$, $\chi$의 둘이어서 2의 차원 $2$와 맞는다.
:::

:::exercise[대칭 제곱과 교대 제곱 속의 자명한 표현]
$G$가 유한군이고 $(V, \rho)$가 기약 표현이다. 대칭 제곱과 교대 제곱은 [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 것이고, 그 기약 성분 가운데 자명한 1차원 표현과 동형인 것의 개수를 각각 $m_S$, $m_A$라 하자.
$$
\nu = \frac{1}{|G|} \sum_{g \in G} \chi_V(g^2)
$$
로 둔다.

1. $m_S + m_A$는 $\chi_V$의 값이 모두 실수이면 $1$, 아니면 $0$임을 보여라.
2. $\iota(m_S - m_A) = \nu$임을 보이고, $\nu$가 $1$, $0$, $-1$ 가운데 하나이며 $\nu = 0$인 것은 정확히 $(V, \rho)$가 쌍대와 동형이 아닐 때임을 보여라.
3. [[character-table-of-s3|S₃ 의 지표표]]의 $\chi$, [[character-table-of-quaternion-group|사원수군의 지표표]]의 $\eta$, [[character-table-of-a4|A₄ 의 지표표]]의 $\lambda_1$에서 $\nu$를 구하라.
:::

:::solution
1. [[irreducible-characters|기약 지표 전체]]의 (1), (5)에 의해 $\iota(m_S) = \langle \chi_{\operatorname{Sym}^2 V}, u_G \rangle_G$, $\iota(m_A) = \langle \chi_{\wedge^2 V}, u_G \rangle_G$이다. 표현의 대칭 제곱과 교대 제곱의 (2)에 의해 두 지표의 합은 $\chi_V^2 = \chi_{V \otimes V}$이므로 $\iota(m_S + m_A) = \langle \chi_{V \otimes V}, u_G \rangle_G$이고, 문제 '텐서곱 속의 자명한 표현'의 2에 의해 $m_S + m_A$는 $\chi_V$의 값이 모두 실수이면 $1$, 아니면 $0$이다.

2. 같은 (2)에 의해 $\chi_{\operatorname{Sym}^2 V}(g) - \chi_{\wedge^2 V}(g) = \chi_V(g^2)$이고, $\overline{u_G(g)} = 1$이므로
   $$
   \begin{aligned}
   &\iota(m_S - m_A) \\
   &\quad = \tfrac{1}{|G|}\textstyle\sum_{g} \bigl(\chi_{\operatorname{Sym}^2 V}(g) \\
   &\qquad - \chi_{\wedge^2 V}(g)\bigr) \\
   &\quad = \nu
   \end{aligned}
   $$
   이다. $m_S$, $m_A$는 $0$ 이상인 정수이다. 합이 $0$이면 둘 다 $0$이어서 $\nu = 0$이고, 합이 $1$이면 한쪽이 $1$, 다른 쪽이 $0$이어서 $\nu = \pm 1$이다. [[self-dual-representations|쌍대와 동형인 표현]]의 (1)에 의해 합이 $0$인 것은 정확히 쌍대와 동형이 아닐 때이다.

3. - $S_3$의 $\chi$: $S_3$ 의 지표표의 (1)의 켤레류 $\{i\}$, $T$, $C$에서 $i^2 = i$, 호환의 제곱은 $i$, $(1\ 2\ 3)^2 = (1\ 3\ 2) \in C$이므로 $\nu = \tfrac{1}{6}(2 + 3 \cdot 2 + 2 \cdot (-1)) = 1$이다. 곧 $m_S = 1$, $m_A = 0$이다.
   - $Q_8$의 $\eta$: 문제 'Q₈ 의 2차원 기약 표현의 텐서곱 제곱'의 2에서 $\eta(g^2)$는 두 원소에서 $2$, 여섯 원소에서 $-2$이므로 $\nu = \tfrac{1}{8}(4 - 12) = -1$이다. 그 문제에서 $\wedge^2 V$가 자명한 표현이었던 것과 맞는다.
   - $A_4$의 $\lambda_1$: $\lambda_1$은 준동형이므로 $\lambda_1(g^2) = \lambda_1(g)^2$이고, 지표표에서 $\overline{\lambda_1}$의 값은 $1$, $1$, $\omega^2$, $\omega$로 $\lambda_2$와 같다. 따라서
     $$
     \begin{aligned}
     \nu &= \tfrac{1}{12}\textstyle\sum_g \lambda_1(g)\,\overline{\lambda_2(g)} \\
     &= \langle \lambda_1, \lambda_2 \rangle_{A_4} = 0
     \end{aligned}
     $$
     이다(기약 지표 전체의 (1)). $\lambda_1$의 값 $\omega$가 실수가 아니므로 2와 맞는다.
:::

:::exercise[ℤ₃ 에서 V ⊗ W 와 V^∨ ⊗ W 의 불변 벡터]
$G = \mathbb{Z}_3$이고 $(V, \rho) = (W, \rho')$은 [[representation-examples|표현의 예]]의 (4)의 1차원 표현 $\rho([j]) = \omega_3^{j}\, i_{\mathbb{C}^1}$이다.

1. $(V, \rho)$에서 $(W, \rho')$으로의 얽힘 사상 전체의 차원을 구하라.
2. $(V \otimes W, \rho \otimes \rho')$의 불변 벡터는 $0$뿐임을 보여라.
3. 얽힘 사상의 공간과 같은 차원의 불변 벡터 공간을 갖는 것은 $V \otimes W$가 아니라 $V^\vee \otimes W$임을 [[hom-representation|선형사상 공간 위의 표현]]으로 설명하라.
:::

:::solution
1. 모든 $T \in L(\mathbb{C}^1, \mathbb{C}^1)$은 스칼라배 사상 $\rho([j])$, $\rho'([j])$와 교환되므로 얽힘 사상이다. [[dual-space|쌍대공간과 쌍대기저]]의 (1)에 의해 $\dim L(\mathbb{C}^1, \mathbb{C}^1) = 1$이므로 차원은 $1$이다.

2. [[tensor-product-of-linear-maps|선형사상의 텐서곱과 그 대각합]]의 (3)과 (2)에 의해
   $$
   \begin{aligned}
   (\rho \otimes \rho')([1]) &= (\omega_3 i_V) \otimes (\omega_3 i_W) \\
   &= \omega_3^2\, i_{V \otimes W}
   \end{aligned}
   $$
   이다. 표현의 예의 (4)의 (iii)에 의해 $\lambda([1]) = \omega_3^k$인 $k \in \{0, 1, 2\}$는 하나뿐이므로 $\lambda_2([1]) = \omega_3^2$은 $\lambda_0([1]) = 1$과 다르다. $B$가 불변 벡터이면 $\omega_3^2 B = B$, 곧 $(\omega_3^2 - 1)B = 0$이므로 $B = 0$이다.

3. 선형사상 공간 위의 표현의 (2)에 의해 얽힘 사상 전체는 $(L(V, W), L(\rho, \rho'))$의 불변 벡터의 공간이고, (4)에 의해 이 표현은 $\kappa_{V,W}$로 $(V^\vee \otimes W, \rho^\vee \otimes \rho')$과 동형이다. [[dual-representation|쌍대 표현]]의 (6)에 의해 $\rho^\vee([j])$는 $\overline{\omega_3^{j}}$을 곱하므로 $(\rho^\vee \otimes \rho')([j])$은 $\overline{\omega_3^{j}}\,\omega_3^{j} = |\omega_3^{j}|^2 = 1$을 곱하고, $V^\vee \otimes W$ 전체가 불변이어서 차원이 $1$이다. 2와 견주면 $V \otimes W$와 $V^\vee \otimes W$는 둘 다 1차원 공간이지만 표현으로서 동형이 아니다. 지표로 보면 $\langle \chi_V \chi_W, u_G \rangle = \tfrac{1}{3}(1 + \omega_3^2 + \omega_3^4) = 0$이고 $\langle \overline{\chi_V}\chi_W, u_G \rangle = 1$이다.
:::
