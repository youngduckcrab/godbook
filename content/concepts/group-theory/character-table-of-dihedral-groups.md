---
title: 이면체군의 지표표
title_en: Character Tables of the Dihedral Groups
aliases: [이면체군의 기약 지표, D_n 의 지표표, Dₙ 의 기약 표현, 이면체군의 2차원 기약 표현, character table of the dihedral group, irreducible characters of dihedral groups, irreducible representations of the dihedral group]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 이면체군 Dₙ (n ≥ 3) 의 회전과 반사에 대각행렬과 반대각행렬을 대응시켜 2차원 표현 ρ_j 를 만들고, 그 지표 ψ_j 끼리의 내적을 1 의 거듭제곱근의 합으로 계산한다. 1 ≤ j 이고 2j < n 인 ψ_j 는 서로 다른 기약 지표이고, 1차원 지표는 n 이 홀수이면 둘, 짝수이면 넷이다. 차원의 제곱의 합이 2n 이므로 이것이 기약 지표 전체이고, 모든 기약 표현은 1차원이거나 2차원이다.
requires: [set, finite-set, number-of-elements-is-unique, injective-surjective-bijective, divisibility, even-and-odd, group, power-in-a-group, order-of-an-element, complex-field, complex-conjugate, unit-circle-parametrization, roots-of-unity, invertible-matrix-over-a-domain, symmetric-group, cycle-permutation, alternating-group, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, representation-of-a-group, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, irreducibility-criterion, regular-representation-decomposition, characters-span-class-functions, linear-characters, characters-of-finite-abelian-groups, character-table-of-s3]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.7 (p.12); 5장 Representation Theory of Finite Abelian Groups over C, 5.1절 Example of Representation over Q, 5.1.2절 (pp.27–28), Exercise 5.12 (p.28); 12장 Examples, 12.1절 Groups having Large Abelian Subgroups, Proposition 12.3 (p.56), Corollary 12.4 (p.57); 12.2절 Character Table of Some Groups, Example 12.8 (p.58), Example 12.11, Example 12.12 (p.60); 17장 Induced Representation, 17.1절, Example 17.7 (p.81); 18장 Character of the Induced Representation, Example 18.3 (p.84); 19장 Fröbenius Reciprocity, Example 19.5 (p.89); 20장 Mackey’s Irreducibility Criteria, 20.2절, Exercise 20.11 (p.95)"
    checked: original
    note: "출처 Example 2.7(p.12)은 D_m = ⟨a, b | aᵐ = 1 = b², ab = ba^{m−1}⟩ 의 표현 ρ_r 를 a 에 각 2πr/m 의 회전행렬, b 에 행이 (0, 1), (1, 0) 인 행렬을 대응시켜 정의하고 \"Verify that these are group homomorphisms\" 라고 적는다. 이 항목의 R_j 는 회전을 대각행렬로 적은 꼴이다. Example 17.7(p.81)은 a 에 diag(e^{2πi/m}, e^{−2πi/m}), b 에 행이 (0, 1), (1, 0) 인 행렬을 대응시킨 표현이 ⟨a⟩ 의 1차원 표현에서 유도한 표현과 같다고 보이고 기약이라고 적는다. 이것이 이 항목의 R_1 과 같은 행렬이다. Example 18.3(p.84)은 같은 유도 표현의 지표의 값을 1, a, b 에서 2, e^{2πi/m} + e^{−2πi/m}, 0 으로 계산하는데, 이것이 이 항목의 ψ_1 의 값이다. Example 19.5(p.89)는 ⟨a⟩ 의 지표 θ_r 에서 유도한 지표가 θ_r(a) ≠ ±1 이면 2차원 기약 지표이고 r 과 m − r 이 같은 지표를 준다고 적으며, Exercise 20.11(p.95)은 φ(a) 가 ±1 이 아닌 원시 n제곱근인 φ 에서 유도한 표현이 기약임을 Mackey 판정법으로 보이게 한다. 이 항목의 (1)의 ψ_{−j} = ψ_j 와 (3)이 같은 내용을 유도 표현 없이 (2)의 내적 공식으로 보이고, j = 0 과 n = 2j 이면 노름이 2 임을 함께 보인다. Proposition 12.3(p.56)은 아벨 부분군 A 에 대해 기약 표현의 차원이 |G|/|A| 이하라는 것을 증명하고, Corollary 12.4(p.57)는 그 따름으로 Dₙ 의 기약 표현이 1차원이거나 2차원이라고 한다. 이 항목의 (5)의 마지막 문장은 같은 결론을 기약 지표 전체를 적어 얻는다. Example 12.11(p.60)은 n 이 짝수일 때 켤레류 {1}, {a^{n/2}}, {aʲ, a⁻ʲ} (1 ≤ j ≤ n/2 − 1), {aʲb : j 짝수}, {aʲb : j 홀수}와 중심 {1, a^{n/2}} 를 적고, a² 가 생성하는 부분군이 교환자 부분군이라 1차원 표현이 넷이며 나머지는 Example 2.7 의 2차원 표현이라고 한다. Example 12.12(p.60)는 n 이 홀수일 때 켤레류 {1}, {aʲ, a⁻ʲ} (1 ≤ j ≤ (n−1)/2), {aʲb : 0 ≤ j ≤ n − 1} 를 적고 교환자 부분군이 a 로 생성되어 1차원 표현이 둘이라고 한다. 두 예 모두 \"Using them we can make the character table\" 로 끝나고 표를 적지 않는다. 이 항목의 (6)이 그 표이다. 이 항목은 1차원 지표의 개수를 교환자 부분군으로 세지 않고 지표를 직접 적은 뒤 차원의 제곱의 합으로 전부임을 보인다. Example 12.8(p.58)은 D₄ 의 지표표를 열 1, r², r, s, sr 위에 적는데, 예 'D₄의 지표표' 와 같은 대상이고 값이 같다. Example 19.5 의 \"r and m − r give the same character\" 는 확인 질문 '$\\psi_1$과 $\\psi_{n-1}$은 다른 기약 지표인가?' 와 같은 결론이고, 그 조건 θ_r(a) ≠ ±1 이 성립하지 않는 경우가 반례 'ψ₀은 기약 지표가 아니다' 가 다루는 j = 0 과 n = 2j 의 경우이다. Exercise 20.11 의 (4)도 φ 와 φ^b 가 동형이 아닌 것은 정확히 φ(a) ≠ ±1 일 때라고 적는다. 5.1.2절(pp.27–28)은 p 가 홀수인 소수일 때 원소 2p 개의 이면체군(출처 기호 D_{2p})의 ℚ 위의 (p − 1)차원 표현을 만들고, Exercise 5.12(p.28)는 그것을 D₆ 과 D₁₀ 에서 구체적으로 적게 한다. 출처의 D₆, D₁₀ 은 이 항목의 D₃, D₅ 로, 예 'D₃의 지표표는 S₃의 지표표이다' 와 'D₅의 두 2차원 기약 지표' 가 다루는 군과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 2번 (p.35); 3.10절 Problems, Problem 3.17 (p.43)"
    checked: original
    note: "출처 Problem 3.17(p.43)은 정 N각형의 대칭군(원소 2N 개)의 기약 복소 표현을 모두 기술하라는 문제이고 N 이 홀수인 경우와 짝수인 경우를 나눠 보라고 적는다. (b)는 평면의 표준 표현을 복소화한 2차원 표현 V 의 V ⊗ V 를 기약 표현의 직합으로 나누라고 묻는다. 이 항목의 (5)가 (a)의 답이다. 3.3절 2번(p.35)은 S₃ 의 2차원 표현을 정삼각형의 대칭으로 보아 행렬을 적는데, 예 'D₃의 지표표는 S₃의 지표표이다' 가 정삼각형의 대칭군 D₃ 과 S₃ 을 잇는 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
$n \ge 3$인 정수 $n$에 대하여 이면체군 $D_n$, 회전 $r^k$와 반사 $r^k s$는 [[dihedral-group|이면체군]]의 것이고, $D_n$의 켤레류는 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 것이다. $\omega = \omega_n$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이고, $GL_2(\mathbb{C})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$와 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표는 [[linear-characters|1차원 지표]]의 것이다.

정수 $j$마다, 모든 정수 $k$에서
$$
\begin{aligned}
R_j(r^k) &= \begin{pmatrix} \omega^{jk} & 0 \\ 0 & \omega^{-jk} \end{pmatrix}, \\
R_j(r^k s) &= \begin{pmatrix} 0 & \omega^{jk} \\ \omega^{-jk} & 0 \end{pmatrix}
\end{aligned}
$$
인 함수 $R_j : D_n \to M_{2 \times 2}(\mathbb{C})$를 둔다(아래 (1)에 의해 이렇게 정할 수 있다). 또 회전에서 $1$, 반사에서 $-1$인 함수를 $\varepsilon : D_n \to \mathbb{C}$로 쓰고, $n$이 짝수이면 모든 정수 $k$에서 $\delta(r^k) = \delta(r^k s) = (-1)^k$인 함수를 $\delta : D_n \to \mathbb{C}$로 쓴다. 이 이름은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. ($2$차원 표현) 모든 정수 $j$에서 위 식은 $D_n$ 위의 함수 $R_j$를 정하고, $R_j$는 $D_n$에서 $GL_2(\mathbb{C})$로의 준동형이다. 따라서 [[representation-of-a-group|군의 표현]]의 (4)로 정해지는 $(\mathbb{C}^2, \rho_j)$는 $D_n$의 $2$차원 표현이고, 그 지표 $\psi_j$는 모든 정수 $k$에서
   $$
   \begin{aligned}
   \psi_j(r^k) &= \omega^{jk} + \omega^{-jk}, \\
   \psi_j(r^k s) &= 0
   \end{aligned}
   $$
   이다. $\psi_j$의 값은 모두 실수인 복소수이고, $\psi_{-j} = \psi_j$, $\psi_{j+n} = \psi_j$이다.
2. (내적) 정수 $j$, $j'$에 대하여 $\langle \psi_j, \psi_{j'} \rangle_{D_n}$은 $n \mid j - j'$과 $n \mid j + j'$이 둘 다 성립하면 $2$, 하나만 성립하면 $1$, 둘 다 성립하지 않으면 $0$이다.
3. ($2$차원 기약 지표) $1 \le j$이고 $2j < n$인 정수 $j$에서 $\psi_j \in \operatorname{Irr}(D_n)$이고 $d_{\psi_j} = 2$이다. 그런 두 정수 $j \ne j'$에서 $\psi_j \ne \psi_{j'}$이다. 정수 $j$가 $n \mid 2j$를 만족하면 $\langle \psi_j, \psi_j \rangle_{D_n} = 2$이고 $(\mathbb{C}^2, \rho_j)$는 기약 표현이 아니다.
4. ($1$차원 지표) $\varepsilon$은 $D_n$의 1차원 지표이고 $\varepsilon \ne u_{D_n}$이다. $n$이 짝수이면 $\delta$와 그 곱 $\varepsilon\delta$도 $D_n$의 1차원 지표이고, $u_{D_n}$, $\varepsilon$, $\delta$, $\varepsilon\delta$는 서로 다르다.
5. (기약 지표 전체)
   - (i) $n = 2q + 1$인 정수 $q$가 있으면 $\operatorname{Irr}(D_n) = \{u_{D_n}, \varepsilon\} \cup \{\psi_j : 1 \le j \le q\}$이고, 적은 $q + 2$개의 지표는 서로 다르다.
   - (ii) $n = 2q$인 정수 $q$가 있으면 $\operatorname{Irr}(D_n) = \{u_{D_n}, \varepsilon, \delta, \varepsilon\delta\} \cup \{\psi_j : 1 \le j \le q - 1\}$이고, 적은 $q + 3$개의 지표는 서로 다르다.

   어느 경우든 모든 $\chi \in \operatorname{Irr}(D_n)$에서 $d_\chi$는 $1$이거나 $2$이고, $D_n$의 1차원 지표는 $n$이 홀수이면 정확히 $u_{D_n}$, $\varepsilon$ 둘, 짝수이면 정확히 $u_{D_n}$, $\varepsilon$, $\delta$, $\varepsilon\delta$ 넷이다.
6. (지표표) 지표표의 값은 다음과 같다. $k$는 이면체군의 중심과 켤레류의 (5)의 목록의 $k$이고, 열은 그 목록의 켤레류, 괄호 안은 그 원소의 개수이다. $n = 2q + 1$이면

   | | $\{e\}$ $(1)$ | $\{r^k, r^{-k}\}$ $(2)$ | 반사 전체 $(n)$ |
   |---|---|---|---|
   | $u_{D_n}$ | $1$ | $1$ | $1$ |
   | $\varepsilon$ | $1$ | $1$ | $-1$ |
   | $\psi_j$ | $2$ | $\omega^{jk} + \omega^{-jk}$ | $0$ |

   이고, $n = 2q$이면 다음과 같다.

   | | $\{e\}$ $(1)$ | $\{r^q\}$ $(1)$ | $\{r^k, r^{-k}\}$ $(2)$ | $\operatorname{cl}(s)$ $(q)$ | $\operatorname{cl}(rs)$ $(q)$ |
   |---|---|---|---|---|---|
   | $u_{D_n}$ | $1$ | $1$ | $1$ | $1$ | $1$ |
   | $\varepsilon$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
   | $\delta$ | $1$ | $(-1)^q$ | $(-1)^k$ | $1$ | $-1$ |
   | $\varepsilon\delta$ | $1$ | $(-1)^q$ | $(-1)^k$ | $-1$ | $1$ |
   | $\psi_j$ | $2$ | $2(-1)^j$ | $\omega^{jk} + \omega^{-jk}$ | $0$ | $0$ |
:::

:::english
For an integer $n \ge 3$, the dihedral group $D_n$, rotations $r^k$ and reflections $r^k s$, its conjugacy classes, $\omega = \omega_n$, $GL_2(\mathbb{C})$, representations, characters and $u_G$, the inner product $\langle \cdot, \cdot \rangle_G$ and $\mathcal{K}$, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, and one-dimensional characters are those of the corresponding entries.

For each integer $j$, let $R_j : D_n \to M_{2 \times 2}(\mathbb{C})$ be given for all integers $k$ by $R_j(r^k) = \operatorname{diag}(\omega^{jk}, \omega^{-jk})$ and by $R_j(r^k s)$ the matrix with rows $(0, \omega^{jk})$ and $(\omega^{-jk}, 0)$ (by (1) below this is a valid definition). Let $\varepsilon : D_n \to \mathbb{C}$ be $1$ on rotations and $-1$ on reflections, and, for even $n$, let $\delta : D_n \to \mathbb{C}$ satisfy $\delta(r^k) = \delta(r^k s) = (-1)^k$ for all integers $k$. These names are used in this entry and in entries citing it.

1. (Two-dimensional representations) For every integer $j$ the formulas define a function $R_j$ on $D_n$, and $R_j$ is a homomorphism from $D_n$ to $GL_2(\mathbb{C})$. Hence $(\mathbb{C}^2, \rho_j)$, given by (4) of the entry on representations, is a two-dimensional representation of $D_n$, whose character $\psi_j$ satisfies $\psi_j(r^k) = \omega^{jk} + \omega^{-jk}$ and $\psi_j(r^k s) = 0$ for all integers $k$. All values of $\psi_j$ are real complex numbers, and $\psi_{-j} = \psi_j$, $\psi_{j+n} = \psi_j$.
2. (Inner products) For integers $j$, $j'$, the inner product $\langle \psi_j, \psi_{j'} \rangle_{D_n}$ is $2$ if both $n \mid j - j'$ and $n \mid j + j'$ hold, $1$ if exactly one holds, and $0$ if neither holds.
3. (Two-dimensional irreducible characters) For integers $j$ with $1 \le j$ and $2j < n$, $\psi_j \in \operatorname{Irr}(D_n)$ and $d_{\psi_j} = 2$; for two such integers $j \ne j'$, $\psi_j \ne \psi_{j'}$. If an integer $j$ satisfies $n \mid 2j$, then $\langle \psi_j, \psi_j \rangle_{D_n} = 2$ and $(\mathbb{C}^2, \rho_j)$ is not irreducible.
4. (One-dimensional characters) $\varepsilon$ is a one-dimensional character of $D_n$ and $\varepsilon \ne u_{D_n}$. If $n$ is even, $\delta$ and the product $\varepsilon\delta$ are also one-dimensional characters, and $u_{D_n}$, $\varepsilon$, $\delta$, $\varepsilon\delta$ are distinct.
5. (All irreducible characters)
   - (i) If $n = 2q + 1$ for an integer $q$, then $\operatorname{Irr}(D_n) = \{u_{D_n}, \varepsilon\} \cup \{\psi_j : 1 \le j \le q\}$, and the $q + 2$ listed characters are distinct.
   - (ii) If $n = 2q$ for an integer $q$, then $\operatorname{Irr}(D_n) = \{u_{D_n}, \varepsilon, \delta, \varepsilon\delta\} \cup \{\psi_j : 1 \le j \le q - 1\}$, and the $q + 3$ listed characters are distinct.

   In either case $d_\chi$ is $1$ or $2$ for every $\chi \in \operatorname{Irr}(D_n)$, and the one-dimensional characters of $D_n$ are exactly $u_{D_n}$ and $\varepsilon$ if $n$ is odd, and exactly $u_{D_n}$, $\varepsilon$, $\delta$, $\varepsilon\delta$ if $n$ is even.
6. (Character table) On the conjugacy classes listed in (5) of the entry on the center and conjugacy classes of the dihedral group: for $n = 2q + 1$, the rows $u_{D_n}$, $\varepsilon$, $\psi_j$ take the values $(1, 1, 1)$, $(1, 1, -1)$, $(2, \omega^{jk} + \omega^{-jk}, 0)$ on $\{e\}$, $\{r^k, r^{-k}\}$, the reflections; for $n = 2q$, the rows $u_{D_n}$, $\varepsilon$, $\delta$, $\varepsilon\delta$, $\psi_j$ take the values $(1, 1, 1, 1, 1)$, $(1, 1, 1, -1, -1)$, $(1, (-1)^q, (-1)^k, 1, -1)$, $(1, (-1)^q, (-1)^k, -1, 1)$, $(2, 2(-1)^j, \omega^{jk} + \omega^{-jk}, 0, 0)$ on $\{e\}$, $\{r^q\}$, $\{r^k, r^{-k}\}$, $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$.
:::

## 직관

정 $n$각형을 돌리는 회전들은 아벨군을 이루므로, 회전만 보면 $r^k$에서의 값이 $\omega^{jk}$인 1차원 지표들이 전부입니다. 그런데 반사 하나를 끼우면 $s r s^{-1} = r^{-1}$이라 회전 방향이 뒤집히고, 그래서 $\omega^{jk}$와 $\omega^{-jk}$가 짝을 이뤄 한 표현 안에 함께 들어가야 합니다. 그 짝이 대각행렬 $R_j(r^k)$이고, 반사는 두 성분을 맞바꾸는 반대각행렬입니다. 거울에 비친 시계가 거꾸로 도는 것처럼, 반사가 "시계 방향"과 "반시계 방향"을 맞바꾸는 그림입니다.

$\omega^{j}$와 $\omega^{-j}$가 같은 짝이므로 $\psi_j = \psi_{-j}$이고, 두 성분이 같아지는 $j = 0$이나 $2j = n$에서는 짝이 깨져 표현이 1차원 둘로 갈라집니다. $\psi_j$는 $j$를 $n$의 배수만큼 바꾸거나 부호를 바꿔도 같으므로 $0 \le j \le n/2$만 보면 되고, 그 가운데 기약인 것은 $1 \le j < n/2$의 것입니다. 나머지는 1차원 지표이고, 차원의 제곱을 더하면 $n$이 홀수이든 짝수이든 $|D_n| = 2n$이 되어 더 찾을 것이 없습니다.

## 증명

:::idea
(1)은 이면체군의 곱의 규칙 네 가지를 행렬의 곱으로 확인합니다. (2)는 반사에서 지표가 $0$이라 회전에서의 합만 남고, 그것이 $1$ 의 거듭제곱근의 합이 됩니다. (3)은 (2)와 기약성 판정법, (4)는 1차원 지표의 함수 판정, (5)는 차원의 제곱의 합, (6)은 (1)의 값을 켤레류에 옮겨 적은 것입니다.
:::

:::hint
- $1$ 의 거듭제곱근의 합 $\sum_{k=0}^{n-1} \omega_n^{mk}$은 $n \mid m$이면 $n$, 아니면 $0$입니다([[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (4)).
- $1 \le j, j'$이고 $2j < n$, $2j' < n$이면 $0 < j + j' < n$이고 $-n < j - j' < n$입니다.
:::

:::proof
**1의 증명.** [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\operatorname{ord}(\omega) = n$이므로 정수 $m$, $m'$이 $m \equiv m' \pmod n$이면 $\omega^m = \omega^{m'}$이다. [[dihedral-group|이면체군]]의 (2)에 의해 $D_n$의 모든 원소는 어떤 정수 $k$에 대한 $r^k$이거나 $r^k s$이고, 그 (3)에 의해 $r^k \ne r^l s$이며, $r^k = r^l$이나 $r^k s = r^l s$이면 $k \equiv l \pmod n$이고 따라서 $jk \equiv jl \pmod n$이다. 그러므로 위 식의 값은 원소만으로 정해지고, $R_j$는 $D_n$ 위의 함수이다.

정수 $k$, $l$에 대하여 $a = \omega^{jk}$, $b = \omega^{jl}$이라 하면 $a^{-1} = \omega^{-jk}$, $b^{-1} = \omega^{-jl}$이다. 행렬의 곱으로
$$
\begin{aligned}
R_j(r^k) R_j(r^l) &= \begin{pmatrix} ab & 0 \\ 0 & a^{-1}b^{-1} \end{pmatrix}, \\
R_j(r^k) R_j(r^l s) &= \begin{pmatrix} 0 & ab \\ a^{-1}b^{-1} & 0 \end{pmatrix}, \\
R_j(r^k s) R_j(r^l) &= \begin{pmatrix} 0 & ab^{-1} \\ a^{-1}b & 0 \end{pmatrix}, \\
R_j(r^k s) R_j(r^l s) &= \begin{pmatrix} ab^{-1} & 0 \\ 0 & a^{-1}b \end{pmatrix}
\end{aligned}
$$
이다. 이면체군의 (3)에 의해 네 곱 $r^k r^l$, $r^k (r^l s)$, $(r^k s) r^l$, $(r^k s)(r^l s)$는 차례로 $r^{k+l}$, $r^{k+l} s$, $r^{k-l} s$, $r^{k-l}$이고, $ab = \omega^{j(k+l)}$, $ab^{-1} = \omega^{j(k-l)}$이므로 네 행렬은 차례로 $R_j(r^{k+l})$, $R_j(r^{k+l} s)$, $R_j(r^{k-l} s)$, $R_j(r^{k-l})$이다. 따라서 모든 $g, g' \in D_n$에서 $R_j(gg') = R_j(g) R_j(g')$이다. $R_j(e) = R_j(r^0) = I_2$이므로 $R_j(g) R_j(g^{-1}) = R_j(g^{-1}) R_j(g) = I_2$이고, $R_j(g)$는 가역이다. 곧 $R_j$는 $D_n$에서 군 $GL_2(\mathbb{C})$([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (1)의 (iii))로의 준동형이다.

[[representation-of-a-group|군의 표현]]의 (4)에 의해 $(\mathbb{C}^2, \rho_j)$는 $2$차원 표현이고 $[\rho_j(g)] = R_j(g)$이다. [[character-of-a-representation|표현의 지표]]의 (6)을 표준기저에 쓰면 $\psi_j(g)$는 $R_j(g)$의 대각성분의 합이므로 $\psi_j(r^k) = \omega^{jk} + \omega^{-jk}$, $\psi_j(r^k s) = 0 + 0 = 0$이다.

1 의 거듭제곱근의 (2)에 의해 $\omega^{jk} \in \mu_n \subseteq \mathbb{T}$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{\omega^{jk}} = \omega^{-jk}$이고, 같은 이유로 $\overline{\omega^{-jk}} = \omega^{jk}$이다. [[complex-conjugate|켤레복소수]]의 (2)에 의해 $\overline{\psi_j(r^k)} = \omega^{-jk} + \omega^{jk} = \psi_j(r^k)$이고, 그 (4)에 의해 $\psi_j(r^k)$는 실수인 복소수이다. $0$도 실수인 복소수이다. 식에서 $j$를 $-j$로 바꾸면 두 항이 맞바뀌므로 $\psi_{-j} = \psi_j$이고, $(j + n)k \equiv jk \pmod n$이므로 $\psi_{j+n} = \psi_j$이다.

**2의 증명.** 이면체군의 (4)에 의해 $D_n$의 원소는 서로 다른 $2n$개의 $r^k$, $r^k s$($0 \le k \le n - 1$)이고 $|D_n| = 2n$이다. 반사에서 $\psi_j$의 값은 $0$이므로, 내적의 정의와 (1)의 켤레의 계산에 의해
$$
\begin{aligned}
&\langle \psi_j, \psi_{j'} \rangle_{D_n} \\
&\quad = \frac{1}{2n} \sum_{k=0}^{n-1} (\omega^{jk} + \omega^{-jk}) \\
&\qquad\qquad \cdot (\omega^{-j'k} + \omega^{j'k}) \\
&\quad = \frac{1}{2n} \sum_{k=0}^{n-1} \bigl(\omega^{(j-j')k} + \omega^{-(j-j')k} \\
&\qquad\qquad + \omega^{(j+j')k} + \omega^{-(j+j')k}\bigr)
\end{aligned}
$$
이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (4)에 의해 정수 $m$에서 $\sum_{k=0}^{n-1} \omega^{mk}$는 $n \mid m$이면 $n$, 아니면 $0$이고, $n \mid m$인 것은 정확히 $n \mid -m$일 때이다. 따라서 마지막 합은 $n \mid j - j'$이면 첫 두 항에서 $2n$, 아니면 $0$을 얻고, $n \mid j + j'$이면 나머지 두 항에서 $2n$, 아니면 $0$을 얻는다. $2n$으로 나누면 (2)의 값이다.

**3의 증명.** $1 \le j$, $2j < n$이면 $n \mid j - j = 0$이고, $0 < 2j < n$이므로 $n \nmid 2j$이다. (2)에 의해 $\langle \psi_j, \psi_j \rangle_{D_n} = 1$이고, [[irreducibility-criterion|기약성 판정법]]의 (3)에 의해 $(\mathbb{C}^2, \rho_j)$는 기약 표현이다. 따라서 [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\psi_j \in \operatorname{Irr}(D_n)$이고, $\psi_j(e) = 2$이므로 그 (4)에 의해 $d_{\psi_j} = 2$이다.

$j'$도 $1 \le j'$, $2j' < n$이고 $j \ne j'$이면 $0 < j + j' < n$이므로 $n \nmid j + j'$이다. 또 $j$와 $j'$이 모두 $1$ 이상 $n/2$ 미만이므로 $0 < |j - j'| < n$이고 $n \nmid j - j'$이다. (2)에 의해 $\langle \psi_j, \psi_{j'} \rangle_{D_n} = 0$이고 $\langle \psi_j, \psi_j \rangle_{D_n} = 1$이므로 $\psi_j \ne \psi_{j'}$이다.

$n \mid 2j$이면 $n \mid j - j$와 $n \mid j + j$가 둘 다 성립하므로 (2)에 의해 $\langle \psi_j, \psi_j \rangle_{D_n} = 2$이다. $2 \ne 1$이므로 기약성 판정법의 (3)에 의해 $(\mathbb{C}^2, \rho_j)$는 기약 표현이 아니다.

**4의 증명.** 이면체군의 (2)와 (3)에 의해 $D_n$은 회전 전체와 반사 전체로 나뉘므로 $\varepsilon$은 함수이다. $\varepsilon(e) = 1$이다. 이면체군의 (3)의 네 곱에서 회전과 회전, 반사와 반사의 곱은 회전이고 회전과 반사의 곱은 (어느 순서로든) 반사이므로, 모든 $g, g'$에서 $\varepsilon(gg') = \varepsilon(g)\varepsilon(g')$이다. [[linear-characters|1차원 지표]]의 (1)에 의해 $\varepsilon$은 1차원 지표이고, $\varepsilon(s) = -1 \ne 1$이므로 $\varepsilon \ne u_{D_n}$이다.

$n$이 짝수라 하자. $r^k = r^l$이나 $r^k s = r^l s$이면 $n \mid k - l$이고 $n$이 짝수이므로 $k - l$은 짝수이며 $(-1)^k = (-1)^l$이다. 따라서 $\delta$는 함수이다. $\delta(e) = (-1)^0 = 1$이고, 이면체군의 (3)의 네 곱의 지수는 $k + l$, $k + l$, $k - l$, $k - l$이며 $(-1)^{k \pm l} = (-1)^k (-1)^l$이므로 $\delta(gg') = \delta(g)\delta(g')$이다. 1차원 지표의 (1)에 의해 $\delta$는 1차원 지표이고, 그 (5)에 의해 $\varepsilon\delta$도 1차원 지표이다. $r$과 $s$에서의 값의 쌍은 $u_{D_n}$이 $(1, 1)$, $\varepsilon$이 $(1, -1)$, $\delta$가 $(-1, 1)$, $\varepsilon\delta$가 $(-1, -1)$이므로 넷은 서로 다르다.

**5의 증명.** (i)에서 적은 지표들을 $A$, (ii)에서 적은 지표들을 $A'$이라 하자. 1차원 지표의 (3)에 의해 1차원 지표는 $\operatorname{Irr}(D_n)$의 원소이고 $d = 1$이며, (3)에 의해 $\psi_j$는 $\operatorname{Irr}(D_n)$의 원소이고 $d = 2$이다. 1차원 지표들은 (4)에 의해, $\psi_j$들은 (3)에 의해 서로 다르고, 1차원 지표와 $\psi_j$는 $e$에서의 값이 $1$과 $2$로 다르다. 따라서 적은 지표는 서로 다르고 $A$의 원소는 $q + 2$개, $A'$의 원소는 $q + 3$개이다(짝수의 경우 $n \ge 3$이므로 $q \ge 2$이다). $d$의 제곱의 합은
$$
\begin{aligned}
A &: 1 + 1 + 4q \\
&\quad = 2(2q + 1) = 2n, \\
A' &: 1 + 1 + 1 + 1 + 4(q - 1) \\
&\quad = 4q = 2n
\end{aligned}
$$
이고 $|D_n| = 2n$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 $A = \operatorname{Irr}(D_n)$, $A' = \operatorname{Irr}(D_n)$이다. 이때 모든 기약 지표의 $d$는 $1$이거나 $2$이고, 1차원 지표의 (3)에 의해 1차원 지표 전체는 $\{\chi \in \operatorname{Irr}(D_n) : d_\chi = 1\}$, 곧 적은 지표 가운데 $\psi_j$가 아닌 것들이다.

**6의 증명.** [[character-of-a-representation|표현의 지표]]의 (2)에 의해 지표는 켤레류 위에서 상수이므로 목록의 켤레류마다 한 원소에서 값을 계산하면 된다. $u_{D_n}$은 모두 $1$이고, $\varepsilon$은 회전에서 $1$, 반사에서 $-1$이다. $\psi_j$는 (1)에 의해 $e = r^0$에서 $2$, $r^k$에서 $\omega^{jk} + \omega^{-jk}$, 반사에서 $0$이다.

$n = 2q$이면 $(\omega^q)^2 = \omega^n = 1$이므로 $\omega^q \in \mu_2$이고, 1 의 거듭제곱근의 (5)에 의해 $\mu_2 = \{1, -1\}$이다. $0 < q < n$이므로 1 의 거듭제곱근의 (1)에 의해 $\omega^q \ne \omega^0 = 1$이고, $\omega^q = -1$이다. 따라서 $\psi_j(r^q) = (-1)^j + (-1)^{-j} = 2(-1)^j$이다. $\delta$는 $r^q$에서 $(-1)^q$, $r^k$에서 $(-1)^k$이고, 이면체군의 중심과 켤레류의 (3)의 (iii)에 의해 $\operatorname{cl}(s)$는 $m$이 짝수인 $r^m s$ 전체, $\operatorname{cl}(rs)$는 $m$이 홀수인 $r^m s$ 전체이므로 $\delta$는 $\operatorname{cl}(s)$에서 $1$, $\operatorname{cl}(rs)$에서 $-1$이다. $\varepsilon\delta$는 두 값의 곱이다. $\blacksquare$
:::

## 예시와 반례

:::example[D₃의 지표표는 S₃의 지표표이다]
$n = 3$이면 $q = 1$이고 (5)의 (i)에 의해 $\operatorname{Irr}(D_3) = \{u_{D_3}, \varepsilon, \psi_1\}$입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (6)에 의해 $1 + \omega_3 + \omega_3^2 = 0$이고 $\omega_3^{-1} = \omega_3^2$이므로 $\psi_1(r) = \omega_3 + \omega_3^2 = -1$입니다. 켤레류 $\{e\}$, $\{r, r^{-1}\}$, 반사 전체(원소 $1$, $2$, $3$개) 위의 값은 $u$가 $1, 1, 1$, $\varepsilon$이 $1, 1, -1$, $\psi_1$이 $2, -1, 0$입니다.

[[dihedral-group|이면체군]]의 (8)의 동형사상으로 $D_3$을 옮기면 $r$은 $(1\ 2\ 3)$, $s$는 $1$과 $2$를 맞바꾸고 $3$을 고정하는 $(1\ 2)$로 가고, 그 상은 원소가 여섯인 $S_3$의 부분군이라 $S_3$ 전체입니다. 회전은 길이 $3$인 순환치환과 항등치환으로, 반사는 호환으로 가므로 위의 표는 [[character-table-of-s3|S₃ 의 지표표]]의 (2)의 표와 행마다 같습니다($\varepsilon$이 부호, $\psi_1$이 $\chi$에 맞습니다).
:::

:::example[D₅의 두 2차원 기약 지표]
$n = 5$이면 $q = 2$이고 기약 지표는 $u$, $\varepsilon$, $\psi_1$, $\psi_2$의 넷이며 $1 + 1 + 4 + 4 = 10 = |D_5|$입니다. $\omega = \omega_5$라 하면 $r$에서의 값은 $\psi_1(r) = \omega + \omega^4$, $\psi_2(r) = \omega^2 + \omega^3$이고, $r^2$에서는 두 값이 자리를 바꿔 $\psi_1(r^2) = \omega^2 + \omega^3$, $\psi_2(r^2) = \omega^4 + \omega = \omega + \omega^4$입니다. 두 값의 합은 1 의 거듭제곱근의 (6)에 의해 $\omega + \omega^2 + \omega^3 + \omega^4 = -1$입니다. 이 값들을 소수로 어림하지 않아도 (2)의 내적은 (2)의 증명처럼 $1$ 의 거듭제곱근의 합으로 정확히 계산됩니다.
:::

:::example[D₄의 지표표]
$n = 4$이면 $q = 2$이고 (5)의 (ii)에 의해 기약 지표는 $u$, $\varepsilon$, $\delta$, $\varepsilon\delta$, $\psi_1$의 다섯입니다. 켤레류 $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\operatorname{cl}(s) = \{s, r^2 s\}$, $\operatorname{cl}(rs) = \{rs, r^3 s\}$ 위에서 (6)의 표에 $q = 2$, $k = 1$, $j = 1$을 넣으면
$$
\begin{aligned}
\delta &: 1,\ 1,\ -1,\ 1,\ -1, \\
\varepsilon\delta &: 1,\ 1,\ -1,\ -1,\ 1, \\
\psi_1 &: 2,\ -2,\ 0,\ 0,\ 0
\end{aligned}
$$
입니다. [[roots-of-unity|1 의 거듭제곱근]]의 (2), (5)에 의해 $\omega_4$는 $\mu_4 = \{1, i, -1, -i\}$의 위수가 $4$인 원소라 $i$이거나 $-i$이고, 어느 쪽이든 $\psi_1(r) = \omega_4 + \omega_4^{-1} = 0$입니다. 이 단원의 뒤 항목에서 원소가 여덟인 다른 군도 같은 값의 표를 가진다는 것을 봅니다.
:::

:::counterexample[ψ₀은 기약 지표가 아니다]
$j = 0$이면 $R_0(r^k) = I_2$이고 $\psi_0$은 회전에서 $2$, 반사에서 $0$입니다. 이것은 $u_{D_n} + \varepsilon$과 같고, (3)에 의해 노름이 $2$라 기약 표현의 지표가 아닙니다. $n = 2q$일 때의 $\psi_q$도 마찬가지로 회전 $r^k$에서 $2(-1)^k$, 반사에서 $0$이므로 $\delta + \varepsilon\delta$와 같습니다. 그래서 (3)이 $1 \le j$와 $2j < n$을 요구합니다.
:::

:::remark[개수의 확인]
(5)의 기약 지표의 개수는 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 켤레류의 개수와 같습니다. $n = 2q + 1$이면 켤레류는 $1 + q + 1 = q + 2$개, $n = 2q$이면 $1 + 1 + (q - 1) + 2 = q + 3$개입니다. [[characters-span-class-functions|기약 지표는 류함수를 생성한다]]의 (3)의 $|\operatorname{Irr}(G)| = |\mathcal{K}|$와 맞습니다.
:::

## 역사와 맥락

Singh 의 강의록은 아벨 부분군 $A$에 대해 $|G|/|A|$가 기약 표현의 차원의 상한이라는 명제로 이면체군의 기약 표현이 $1$차원이거나 $2$차원임을 먼저 보이고, 짝수와 홀수의 경우마다 켤레류와 교환자 부분군을 적은 뒤 "이것들로 지표표를 만들 수 있다"며 표는 독자에게 남깁니다. 같은 강의록의 유도 표현을 다루는 장은 회전 부분군의 1차원 표현에서 유도한 $2$차원 표현으로 이 기약 표현들을 다시 얻고 그 지표의 값을 계산합니다. Etingof 등의 교재는 정 $N$각형의 대칭군의 기약 표현을 모두 구하라는 것을 연습문제로 둡니다.

## 확인 질문

:::check[$D_6$의 기약 지표는 몇 개이고 차원은 무엇인가?]
$n = 6 = 2 \cdot 3$이므로 (5)의 (ii)에서 $q = 3$이고, 1차원 지표 넷과 $\psi_1$, $\psi_2$의 여섯 개입니다. $4 \cdot 1 + 2 \cdot 4 = 12 = |D_6|$입니다.
:::

:::check[$\psi_1$과 $\psi_{n-1}$은 다른 기약 지표인가?]
아닙니다. (1)에 의해 $\psi_{n-1} = \psi_{-1+n} = \psi_{-1} = \psi_1$입니다. $R_{n-1}(g)$는 $R_1(g)$에서 행의 순서와 열의 순서를 함께 맞바꾼 행렬이라 대각합이 같습니다.
:::
