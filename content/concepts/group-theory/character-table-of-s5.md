---
title: S₅ 의 지표표
title_en: Character Table of S₅
aliases: [S5 의 지표표, 대칭군 S₅ 의 지표표, S₅ 의 기약 지표, character table of S5, character table of the symmetric group on five letters]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: "다섯 문자의 대칭군 S₅ 의 기약 지표는 일곱이다. 자명한 지표와 부호, 다섯 점 위의 순열 지표에서 자명한 지표를 뺀 4차원 지표 χ 와 거기에 부호를 곱한 것, χ 를 지표로 갖는 표현의 교대 제곱의 6차원 지표, 그리고 대칭 제곱의 지표에서 자명한 지표와 χ 를 뺀 5차원 지표와 거기에 부호를 곱한 것이다. 1 + 1 + 16 + 16 + 36 + 25 + 25 = 120 으로 이것이 전부이다."
requires: [set, finite-set, group, complex-field, symmetric-group, order-of-symmetric-group, cycle-permutation, disjoint-cycles-commute, sign-of-a-permutation, alternating-group, conjugacy-class, stabilizer-and-fixed-points, permutation-representation, permutation-representation-splits, orbit-counting-by-characters, representation-of-a-group, subrepresentation, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, irreducibility-criterion, regular-representation-decomposition, linear-characters, twisting-by-a-linear-character, doubly-transitive-actions, symmetric-and-alternating-squares, conjugacy-classes-of-s5-and-a5]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "13장 Character Table of S5 (pp.63–64); 12장 Examples, Exercise 12.14, Exercise 12.15 (p.61)"
    checked: original
    note: "출처 13장(pp.63–64)이 이 항목과 같은 길로 표를 만든다. 자명한 표현과 부호 표현에서 시작해 Example 2.16 의 합이 0 인 부분공간을 4차원 기약 표현 χ₃ 으로 쓰고, χ₄ = χ₂χ₃ 의 기약성을 ⟨χ₂χ₃, χ₂χ₃⟩ = 1 로 확인한다. 이어서 χ = χ₃ 의 χ_A, χ_S 의 값을 적고 ⟨χ_A, χ_A⟩ = 1 로 χ₅ = χ_A 가 기약이라 하며, ⟨χ_S, χ_S⟩ = 3, ⟨χ_S, χ₁⟩ = ⟨χ_S, χ₃⟩ = 1 과 Σm_i² = 3 으로 'χ_S = χ₁ + χ₃ + ψ, where ψ is an irreducible character' 를 얻은 뒤 χ₆ = ψ, χ₇ = χ₂χ₆ 로 표를 마친다. 출처의 열의 차례는 1, (12), (123), (12)(34), (1234), (12)(345), (12345) 이고, 이 항목의 열 𝒞₁, …, 𝒞₇ 과는 셋째와 넷째가 바뀌어 있다(출처의 (12)(345) 는 𝒞₆ 의 원소이다). 출처의 χ₁, …, χ₇ 이 차례로 이 항목의 u_{S₅}, sgn, χ, sgn·χ, η, ψ, sgn·ψ 이고 값이 같다. 출처는 자명한 지표, 부호, 4차원 지표의 세 지표를 표에 넣은 뒤 'We need to find 4 more irreducible characters' 라 하고 일곱 개를 찾아 표를 마친다. 이 항목은 일곱이 전부라는 것을 차원의 제곱의 합으로 본다. (1)에서 χ 가 기약이고 χ(σ) = |X^σ| − 1 이라는 것을 이중 추이적 작용으로 얻는 길은 출처 Exercise 12.14(p.61, 순열 표현의 지표가 고정점의 개수이고 공간이 상수함수와 합이 0 인 함수로 나뉜다)와 Exercise 12.15(p.61, 작용이 이중 추이적이면 합이 0 인 부분공간 W₀ 이 기약임을 지표의 내적으로 보이게 한다)와 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, Example 3.15 (pp.41–42)"
    checked: original
    note: "출처 Example 3.15(p.42)는 A₅ 의 지표표를 설명하며 A₅ 의 4차원 표현을 '{1, 2, 3, 4, 5} 위의 합이 0 인 함수의 공간' 으로 실현하고, 그 지표를 순열 표현의 지표에서 자명한 표현의 지표를 뺀 것이라 한다. 이 항목의 χ 를 A₅ 로 제한한 것이 그 지표이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$X = \{1, 2, 3, 4, 5\}$이고 $S_5 = S_X$, $\gamma = (1\ 2\ 3\ 4\ 5)$와 켤레류 $\mathcal{C}_1, \dots, \mathcal{C}_7$은 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 것이다. 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]], 고정점 전체 $X^\sigma$는 [[stabilizer-and-fixed-points|안정자와 고정점]], $(\mathbb{C}^X)_0$은 [[permutation-representation-splits|순열 표현의 분해]]의 것이고, $S_5$는 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다. 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], $\operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 (6)의 것이다. 대칭 제곱 $\operatorname{Sym}^2 V$, 교대 제곱 $\wedge^2 V$와 그 지표는 [[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 것이다.

$(\mathbb{C}^X)_0$ 위의 부분표현을 $(V, \rho_V)$로 쓰고
$$
\begin{aligned}
\chi &= \chi_{\rho_X} - u_{S_5}, \\
\eta &= \chi_{\wedge^2 V}, \\
\psi &= \chi_{\operatorname{Sym}^2 V} - u_{S_5} - \chi
\end{aligned}
$$
로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. (값) $\chi_V = \chi$이고, 모든 $\sigma \in S_5$에서 $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. $\chi$, $\chi_{\operatorname{Sym}^2 V}$, $\eta$의 $\mathcal{C}_1, \dots, \mathcal{C}_7$에서의 값은 차례로 다음과 같다.
   $$
   \begin{aligned}
   \chi&: 4, 2, 0, 1, 0, -1, -1, \\
   \chi_{\operatorname{Sym}^2 V}&: 10, 4, 2, 1, 0, 1, 0, \\
   \eta&: 6, 0, -2, 0, 0, 0, 1
   \end{aligned}
   $$
2. (대칭 제곱의 분해) $\langle \chi_{\operatorname{Sym}^2 V}, \chi_{\operatorname{Sym}^2 V} \rangle_{S_5} = 3$이고 $\langle \chi_{\operatorname{Sym}^2 V}, u_{S_5} \rangle_{S_5} = \langle \chi_{\operatorname{Sym}^2 V}, \chi \rangle_{S_5} = 1$이다. $\psi \in \operatorname{Irr}(S_5)$이고, $u_{S_5}$, $\chi$, $\psi$는 서로 다르며
   $$
   \chi_{\operatorname{Sym}^2 V} = u_{S_5} + \chi + \psi
   $$
   이다.
3. (기약 지표) 
   $$
   \begin{aligned}
   \operatorname{Irr}(S_5) = \{&u_{S_5},\ \operatorname{sgn},\ \chi,\ \operatorname{sgn}\chi, \\
   &\eta,\ \psi,\ \operatorname{sgn}\psi\}
   \end{aligned}
   $$
   이고, 이 일곱은 서로 다르며 $d$는 차례로 $1$, $1$, $4$, $4$, $6$, $5$, $5$이다. $S_5$의 1차원 지표는 정확히 $u_{S_5}$와 $\operatorname{sgn}$이다. 지표표의 값은 다음 두 표와 같다(켤레류 $\mathcal{C}_1, \dots, \mathcal{C}_7$의 대표는 차례로 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $\gamma$이고 원소의 개수는 차례로 $1$, $10$, $15$, $20$, $30$, $20$, $24$이다).

   | | $\mathcal{C}_1$ | $\mathcal{C}_2$ | $\mathcal{C}_3$ | $\mathcal{C}_4$ |
   |---|---|---|---|---|
   | $u_{S_5}$ | $1$ | $1$ | $1$ | $1$ |
   | $\operatorname{sgn}$ | $1$ | $-1$ | $1$ | $1$ |
   | $\chi$ | $4$ | $2$ | $0$ | $1$ |
   | $\operatorname{sgn}\chi$ | $4$ | $-2$ | $0$ | $1$ |
   | $\eta$ | $6$ | $0$ | $-2$ | $0$ |
   | $\psi$ | $5$ | $1$ | $1$ | $-1$ |
   | $\operatorname{sgn}\psi$ | $5$ | $-1$ | $1$ | $-1$ |

   | | $\mathcal{C}_5$ | $\mathcal{C}_6$ | $\mathcal{C}_7$ |
   |---|---|---|---|
   | $u_{S_5}$ | $1$ | $1$ | $1$ |
   | $\operatorname{sgn}$ | $-1$ | $-1$ | $1$ |
   | $\chi$ | $0$ | $-1$ | $-1$ |
   | $\operatorname{sgn}\chi$ | $0$ | $1$ | $-1$ |
   | $\eta$ | $0$ | $0$ | $1$ |
   | $\psi$ | $-1$ | $1$ | $0$ |
   | $\operatorname{sgn}\psi$ | $1$ | $-1$ | $0$ |
4. (홀치환에서의 값) $\eta$는 모든 홀치환에서 $0$이고 $\operatorname{sgn}\eta = \eta$이다. $u_{S_5}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\psi$, $\operatorname{sgn}\psi$의 $(1\ 2)$에서의 값은 $1$, $-1$, $2$, $-2$, $1$, $-1$로 모두 $0$이 아니다.
:::

:::english
Let $X = \{1, 2, 3, 4, 5\}$, $S_5 = S_X$, and let $\gamma$ and the classes $\mathcal{C}_1, \dots, \mathcal{C}_7$ be those of the entry on the conjugacy classes of $S_5$ and $A_5$; the permutation representation $(\mathbb{C}^X, \rho_X)$, fixed-point sets $X^\sigma$, $(\mathbb{C}^X)_0$, characters and $u_G$, the inner product, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, $\operatorname{sgn}$, and the symmetric and alternating squares are those of the corresponding entries, and $S_5$ acts on $X$ by $\sigma \cdot x = \sigma(x)$. Write $(V, \rho_V)$ for the subrepresentation on $(\mathbb{C}^X)_0$ and put $\chi = \chi_{\rho_X} - u_{S_5}$, $\eta = \chi_{\wedge^2 V}$, $\psi = \chi_{\operatorname{Sym}^2 V} - u_{S_5} - \chi$. These names are used in this entry and in entries citing it.

1. (Values) $\chi_V = \chi$ and $\chi(\sigma) = \iota(|X^\sigma| - 1)$ for all $\sigma$. On $\mathcal{C}_1, \dots, \mathcal{C}_7$, $\chi$ takes $4, 2, 0, 1, 0, -1, -1$, $\chi_{\operatorname{Sym}^2 V}$ takes $10, 4, 2, 1, 0, 1, 0$, and $\eta$ takes $6, 0, -2, 0, 0, 0, 1$.
2. (Decomposing the symmetric square) $\langle \chi_{\operatorname{Sym}^2 V}, \chi_{\operatorname{Sym}^2 V} \rangle = 3$ and $\langle \chi_{\operatorname{Sym}^2 V}, u_{S_5} \rangle = \langle \chi_{\operatorname{Sym}^2 V}, \chi \rangle = 1$; $\psi \in \operatorname{Irr}(S_5)$, the characters $u_{S_5}$, $\chi$, $\psi$ are distinct, and $\chi_{\operatorname{Sym}^2 V} = u_{S_5} + \chi + \psi$.
3. (Irreducible characters) $\operatorname{Irr}(S_5) = \{u_{S_5}, \operatorname{sgn}, \chi, \operatorname{sgn}\chi, \eta, \psi, \operatorname{sgn}\psi\}$; these seven are distinct with $d$ equal to $1, 1, 4, 4, 6, 5, 5$; the one-dimensional characters are exactly $u_{S_5}$ and $\operatorname{sgn}$. On $\mathcal{C}_1, \dots, \mathcal{C}_7$ (representatives $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $\gamma$; sizes $1, 10, 15, 20, 30, 20, 24$) the rows are $u_{S_5}$: $(1, 1, 1, 1, 1, 1, 1)$; $\operatorname{sgn}$: $(1, -1, 1, 1, -1, -1, 1)$; $\chi$: $(4, 2, 0, 1, 0, -1, -1)$; $\operatorname{sgn}\chi$: $(4, -2, 0, 1, 0, 1, -1)$; $\eta$: $(6, 0, -2, 0, 0, 0, 1)$; $\psi$: $(5, 1, 1, -1, -1, 1, 0)$; $\operatorname{sgn}\psi$: $(5, -1, 1, -1, 1, -1, 0)$.
4. (Values on odd permutations) $\eta$ vanishes on all odd permutations and $\operatorname{sgn}\eta = \eta$; the values of $u_{S_5}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\psi$, $\operatorname{sgn}\psi$ at $(1\ 2)$ are $1, -1, 2, -2, 1, -1$, all nonzero.
:::

## 직관

$S_5$의 켤레류는 일곱이므로 기약 지표도 일곱이고, 차원의 제곱의 합은 $120$이어야 합니다. 바로 보이는 것은 자명한 지표, 부호, 다섯 점 위의 순열 표현에서 상수 부분을 뺀 $4$차원 표현과 거기에 부호를 곱한 것으로, 제곱의 합은 $1 + 1 + 16 + 16 = 34$입니다.

남은 $86$을 채우려면 $4$차원 표현 $V$에서 새 표현을 만들어야 합니다. $V \otimes V$는 $16$차원이고 대칭 제곱($10$차원)과 교대 제곱($6$차원)으로 나뉩니다. 교대 제곱은 자기 자신과의 내적이 $1$이어서 그대로 기약입니다. 대칭 제곱은 내적이 $3$이므로 서로 다른 기약 표현 셋의 합인데, 그 가운데 둘은 이미 아는 자명한 표현과 $V$이고 남은 하나가 새 $5$차원 표현입니다. 거기에 부호를 곱하면 마지막 하나가 나오고, $36 + 25 + 25 = 86$으로 빈자리가 정확히 채워집니다.

## 증명

:::idea
(1)은 고정점의 개수와 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (7)의 제곱이 든 켤레류로 계산합니다. (2)와 (3)은 내적을 켤레류마다 계산하고 지표의 전개와 기약 판정을 쓴 뒤, 차원의 제곱의 합으로 마칩니다.
:::

:::hint
- 대칭 제곱과 교대 제곱의 지표는 $2\chi_{\operatorname{Sym}^2 V}(g) = \chi(g)^2 + \chi(g^2)$, $2\chi_{\wedge^2 V}(g) = \chi(g)^2 - \chi(g^2)$입니다([[symmetric-and-alternating-squares|표현의 대칭 제곱과 교대 제곱]]의 (2)).
- 지표의 자기 자신과의 내적은 기약 성분의 개수의 제곱의 합입니다([[irreducible-characters|기약 지표 전체]]의 (5)).
:::

:::proof
값이 모두 실수이므로 [[class-function|류함수와 그 내적]]의 (5)의 켤레 복소수는 값을 바꾸지 않는다. 아래에서 내적은 그 (5)로 켤레류 $\mathcal{C}_1, \dots, \mathcal{C}_7$마다 계산하고, 원소의 개수 $1$, $10$, $15$, $20$, $30$, $20$, $24$는 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (1)에서 온다. [[character-of-a-representation|표현의 지표]]의 (2)에 의해 지표는 켤레류 위에서 상수이므로 대표에서의 값이 켤레류에서의 값이다.

**1의 증명.** [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (4)에 의해 $\chi_V = \chi_{\rho_X} - u_{S_5} = \chi$이다. [[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (5)에 의해 $S_X$의 작용에서 그 (4)의 결론이 성립하므로 $\chi \in \operatorname{Irr}(S_5)$, $d_\chi = 4$이고 $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. 대표 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)(4\ 5)$, $\gamma$가 고정하는 점은 [[cycle-permutation|순환치환]]의 (2)와 [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (2)로 받침을 빼서 세면 차례로 $5$, $3$, $1$, $2$, $1$, $0$, $0$개이므로 $\chi$의 값은 $4$, $2$, $0$, $1$, $0$, $-1$, $-1$이다.

S₅ 와 A₅ 의 켤레류의 (7)에 의해 대표의 제곱은 차례로 $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_1$, $\mathcal{C}_4$, $\mathcal{C}_3$, $\mathcal{C}_4$, $\mathcal{C}_7$에 들므로, $\chi(g^2)$는 차례로 $4$, $4$, $4$, $1$, $0$, $1$, $-1$이다. $\chi(g)^2$는 $16$, $4$, $0$, $1$, $0$, $1$, $1$이다. 표현의 대칭 제곱과 교대 제곱의 (2)를 $\chi_V = \chi$에 쓰면 $\chi_{\operatorname{Sym}^2 V}$의 값은 $\tfrac12(\chi(g)^2 + \chi(g^2))$로 $10$, $4$, $2$, $1$, $0$, $1$, $0$이고, $\eta$의 값은 $\tfrac12(\chi(g)^2 - \chi(g^2))$로 $6$, $0$, $-2$, $0$, $0$, $0$, $1$이다.

**2의 증명.** 류함수와 그 내적의 (5)로
$$
\begin{aligned}
&\langle \chi_{\operatorname{Sym}^2 V}, \chi_{\operatorname{Sym}^2 V} \rangle_{S_5} \\
&\quad = \tfrac{1}{120}(100 + 160 + 60 \\
&\qquad + 20 + 0 + 20 + 0) = 3, \\
&\langle \chi_{\operatorname{Sym}^2 V}, u_{S_5} \rangle_{S_5} \\
&\quad = \tfrac{1}{120}(10 + 40 + 30 \\
&\qquad + 20 + 0 + 20 + 0) = 1, \\
&\langle \chi_{\operatorname{Sym}^2 V}, \chi \rangle_{S_5} \\
&\quad = \tfrac{1}{120}(40 + 80 + 0 \\
&\qquad + 20 + 0 - 20 + 0) = 1
\end{aligned}
$$
이다. [[irreducible-characters|기약 지표 전체]]의 (5)를 표현 $\operatorname{Sym}^2 V$에 쓰면 각 $\xi \in \operatorname{Irr}(S_5)$에서 $\langle \chi_{\operatorname{Sym}^2 V}, \xi \rangle_{S_5} = \iota(m_\xi)$인 $0$ 이상인 정수 $m_\xi$가 있고 $\sum_\xi m_\xi^2 = 3$, $\chi_{\operatorname{Sym}^2 V} = \sum_\xi \iota(m_\xi)\xi$이다. 기약 지표 전체의 (1)에 의해 $u_{S_5} \in \operatorname{Irr}(S_5)$이고, $u_{S_5}(i) = 1 \ne 4 = \chi(i)$이므로 $u_{S_5} \ne \chi$이다. 위 계산으로 $m_{u_{S_5}} = m_\chi = 1$이므로, 나머지 $\xi$들에서 $\sum m_\xi^2 = 1$이고, 따라서 $m_{\xi_0} = 1$인 $\xi_0 \in \operatorname{Irr}(S_5) - \{u_{S_5}, \chi\}$가 정확히 하나 있으며 다른 $\xi$에서는 $m_\xi = 0$이다. 그러므로 $\chi_{\operatorname{Sym}^2 V} = u_{S_5} + \chi + \xi_0$이고 $\psi = \xi_0 \in \operatorname{Irr}(S_5)$이며 $\psi$는 $u_{S_5}$, $\chi$와 다르다.

**3의 증명.** *일곱 개가 기약 지표이다.* 기약 지표 전체의 (1)과 [[linear-characters|1차원 지표]]의 (6)에 의해 $u_{S_5}, \operatorname{sgn} \in \operatorname{Irr}(S_5)$이다. 1의 증명에서 $\chi \in \operatorname{Irr}(S_5)$이고, (2)에서 $\psi \in \operatorname{Irr}(S_5)$이다. $\eta$는 표현 $\wedge^2 V$의 지표이고, (1)의 값으로
$$
\begin{aligned}
\langle \eta, \eta \rangle_{S_5} &= \tfrac{1}{120}(36 + 15 \cdot 4 + 24 \cdot 1) \\
&= 1
\end{aligned}
$$
이므로 [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $\wedge^2 V$는 기약 표현이고 $\eta \in \operatorname{Irr}(S_5)$이다. [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (5)에 의해 $\operatorname{sgn}\chi, \operatorname{sgn}\psi \in \operatorname{Irr}(S_5)$이다.

*값과 차원.* [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (2)에 의해 $\operatorname{sgn}$은 $\mathcal{C}_2$, $\mathcal{C}_5$, $\mathcal{C}_6$에서 $-1$이고 나머지에서 $1$이다. $\psi$의 값은 (1)의 표에서 $\chi_{\operatorname{Sym}^2 V} - u_{S_5} - \chi$로 $5$, $1$, $1$, $-1$, $-1$, $1$, $0$이고, $\operatorname{sgn}\chi$, $\operatorname{sgn}\psi$의 값은 $\chi$, $\psi$의 값에 $\operatorname{sgn}$의 값을 곱한 것이다. 기약 지표 전체의 (4)에 의해 $d$는 $i$에서의 값 $1$, $1$, $4$, $4$, $6$, $5$, $5$이다.

*서로 다르다.* $i$에서의 값으로 일곱은 $\{u_{S_5}, \operatorname{sgn}\}$, $\{\chi, \operatorname{sgn}\chi\}$, $\{\eta\}$, $\{\psi, \operatorname{sgn}\psi\}$로 나뉘고, 같은 묶음의 둘은 $(1\ 2)$에서의 값 $1$과 $-1$, $2$와 $-2$, $1$과 $-1$로 다르다.

*전부이다.* $d$의 제곱의 합은 $1 + 1 + 16 + 16 + 36 + 25 + 25 = 120 = |S_5|$이므로 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 이 일곱이 $\operatorname{Irr}(S_5)$ 전체이다. 1차원 지표의 (3)에 의해 $S_5$의 1차원 지표는 $\operatorname{Irr}(S_5)$에서 $d = 1$인 것, 곧 $u_{S_5}$와 $\operatorname{sgn}$이다.

**4의 증명.** S₅ 와 A₅ 의 켤레류의 (2)에 의해 홀치환 전체는 $\mathcal{C}_2 \cup \mathcal{C}_5 \cup \mathcal{C}_6$이고, 표에서 $\eta$는 이 셋에서 $0$이다. 따라서 모든 $\sigma$에서 $\operatorname{sgn}(\sigma)\eta(\sigma) = \eta(\sigma)$이다. $(1\ 2) \in \mathcal{C}_2$에서의 값은 표의 둘째 열이다. $\blacksquare$
:::
