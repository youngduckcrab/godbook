---
title: 사원수군의 지표표
title_en: Character Table of the Quaternion Group
aliases: [Q₈ 의 지표표, Q8 의 지표표, 사원수군의 기약 지표, 사원수군의 2차원 기약 표현, character table of the quaternion group, character table of Q8]
kind: proposition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 사원수군 Q₈ 의 켤레류는 다섯이고, 기약 지표는 a 와 b 에서의 값을 ±1 로 정한 1차원 지표 넷과, a 와 b 를 두 복소 행렬로 보내 얻은 2차원 지표 하나이다. 차원의 제곱의 합 4 + 4 = 8 로 이것이 전부임을 확인하고 지표표를 적는다.
requires: [set, finite-set, number-of-elements-is-unique, injective-surjective-bijective, divisibility, even-and-odd, group, power-in-a-group, cyclic-subgroup, order-of-an-element, subgroup-examples, centralizer-and-normalizer, normal-subgroup, quotient-group, complex-field, invertible-matrix-over-a-domain, conjugacy-class, quaternion-group, representation-of-a-group, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, irreducibility-criterion, regular-representation-decomposition, column-orthogonality, linear-characters, lifting-representations-from-quotient, twisting-by-a-linear-character]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.11 (p.13); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.7 (pp.57–58); 17장 Induced Representation, 17.2절, Example 17.10 (p.82)"
    checked: original
    note: "출처 Example 2.11(p.13)은 Q₈ = {±1, ±i, ±j, ±k} 의 2차원 표현을 i 에 행이 (0, 1), (−1, 0) 인 행렬, j 에 행이 (0, i), (i, 0) 인 행렬을 대응시켜 정의한다. 이 항목의 y = R(b) 가 그 i 의 행렬과 같다. Example 17.10(p.82)은 ⟨i⟩ ≅ ℤ/4ℤ 의 원소 i 를 복소수 ι 로 보내는 1차원 표현에서 유도한 표현의 행렬을 i 에서 diag(ι, −ι), j 에서 행이 (0, −1), (1, 0) 인 행렬로 계산하고 기약이라고 적는다. 이 항목의 x = R(a) 가 그 i 의 행렬과 같고, y = R(b) 는 그 j 의 행렬의 −1배이다. Example 12.7(pp.57–58)은 Q₈ 의 교환자 부분군이 {1, −1} 이고 Q₈/{±1} ≅ ℤ/2ℤ × ℤ/2ℤ 이므로 1차원 표현 넷이 거기서 끌어올려진다고 한 뒤, 8 = 1 + 1 + 1 + 1 + n₅² 에서 n₅ = 2 를 얻고 다섯째 지표의 값 a, b, c, d 를 앞의 넷과의 직교 관계 네 식으로 풀어 −2, 0, 0, 0 을 얻는다. 표의 열은 1, −1, i, j, k 와 크기 1, 1, 2, 2, 2 이다. 이 항목은 출처의 −1, i, j, k 자리에 a², a, b, ab 를 둔다. 이 항목은 1차원 지표를 몫군에서 끌어올리지 않고 a 와 b 에서의 값으로 직접 적고(예 '몫군 Q₈/{e, a²}에서 온 1차원 지표'가 끌어올린 것과 같음을 보인다), 2차원 지표는 직교 관계로 풀지 않고 행렬의 대각합으로 계산한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 3번 (pp.35–36); 3.8절 Character tables, examples, Example 3.15 (p.41); 4.1절 Frobenius-Schur indicator, Example 4.2 (p.47)"
    checked: original
    note: "출처 3.3절 3번(pp.35–36)은 Q₈ 을 관계식 i = jk = −kj, j = ki = −ik, k = ij = −ji, −1 = i² = j² = k² 로 주고, 켤레류가 {1}, {−1}, {±i}, {±j}, {±k} 의 다섯이므로 기약 표현의 차원이 1, 1, 1, 1, 2 라고 한다. 1차원 표현은 Q₈/Z(Q₈) ≅ ℤ₂ × ℤ₂ 의 것을 끌어올린 것이고, 2차원 표현은 식 (3)의 행렬 ρ(i) = 행이 (0, 1), (−1, 0) 인 행렬, ρ(j) = diag(√−1, −√−1), ρ(k) = 행이 (0, −√−1), (−√−1, 0) 인 행렬로 준다(출처는 이것을 Pauli matrices 라 부른다). 이 항목의 y 와 x 는 출처의 ρ(i) 와 ρ(j) 이다. Example 3.15(p.41)는 행 C₊₊, C₊₋, C₋₊, C₋₋, C2, 열 1, −1, i, j, k 의 표를 적고, 2차원 표현의 지표는 식 (3)이나 직교 관계로 얻는다고 한다. 이 항목의 (4)의 표가 이 표와 같다. 4.1절의 Example 4.2(p.47)는 Q₈ 의 1차원 표현은 real type 이고 2차원 표현은 quaternionic type 이라고 적는데, 그 2차원 표현이 이 항목의 (3)의 표현과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
사원수군 $Q_8$, 그 원소 $a$, $b$와 항등원 $e$는 [[quaternion-group|사원수군]]의 것이고, 거듭제곱과 위수는 [[power-in-a-group|군의 거듭제곱]]과 [[order-of-an-element|원소의 위수]]의 것이다. 켤레류는 [[conjugacy-class|켤레류]], $GL_2(\mathbb{C})$와 $I_2$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 것이다. 표현은 [[representation-of-a-group|군의 표현]], 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$와 $\mathcal{K}$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표는 [[linear-characters|1차원 지표]]의 것이다. $i$는 복소수 $i$이다.

$\alpha, \beta \in \{1, -1\}$마다, 모든 정수 $k$에서 $\lambda_{\alpha,\beta}(a^k) = \alpha^k$이고 $\lambda_{\alpha,\beta}(a^k b) = \alpha^k \beta$인 함수를 $\lambda_{\alpha,\beta} : Q_8 \to \mathbb{C}$로 쓴다(아래 (2)에 의해 이렇게 정할 수 있다). 또
$$
x = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}, \qquad
y = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
$$
로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. (켤레류) $Q_8$의 켤레류는 정확히
   $$
   \begin{gathered}
   \{e\}, \quad \{a^2\}, \quad \{a, a^3\}, \\
   \{b, a^2 b\}, \quad \{ab, a^3 b\}
   \end{gathered}
   $$
   의 다섯이고, 원소의 개수는 차례로 $1$, $1$, $2$, $2$, $2$이다. 모든 정수 $l$에서 $\operatorname{cl}(a^l) = \{a^l, a^{-l}\}$이고 $\operatorname{cl}(a^l b) = \{a^l b, a^{l+2} b\}$이다.
2. ($1$차원 지표) 네 함수 $\lambda_{\alpha,\beta}$는 $Q_8$의 서로 다른 1차원 지표이고, 모두 $a^2$에서 $1$이다. $\lambda_{1,1} = u_{Q_8}$이다.
3. ($2$차원 기약 지표) $x, y \in GL_2(\mathbb{C})$이고, 모든 정수 $k$에서 $R(a^k) = x^k$, $R(a^k b) = x^k y$인 함수 $R : Q_8 \to GL_2(\mathbb{C})$가 정확히 하나 있으며 $R$은 단사인 준동형이다. [[representation-of-a-group|군의 표현]]의 (4)로 정해지는 $2$차원 표현 $(\mathbb{C}^2, \rho)$의 지표를 $\eta$라 하면
   $$
   \begin{gathered}
   \eta(e) = 2, \quad \eta(a^2) = -2, \\
   \eta(a) = \eta(a^3) = 0, \quad \eta(a^k b) = 0
   \end{gathered}
   $$
   (모든 정수 $k$)이고, $\eta \in \operatorname{Irr}(Q_8)$, $d_\eta = 2$이다.
4. (기약 지표 전체) $\operatorname{Irr}(Q_8) = \{\lambda_{1,1}, \lambda_{1,-1}, \lambda_{-1,1}, \lambda_{-1,-1}, \eta\}$이고 이 다섯은 서로 다르다. $Q_8$의 1차원 지표는 정확히 네 $\lambda_{\alpha,\beta}$이다. 지표표의 값은 다음과 같다(괄호 안은 켤레류의 원소의 개수이다).

   | | $\{e\}$ $(1)$ | $\{a^2\}$ $(1)$ | $\{a, a^3\}$ $(2)$ | $\{b, a^2 b\}$ $(2)$ | $\{ab, a^3 b\}$ $(2)$ |
   |---|---|---|---|---|---|
   | $\lambda_{1,1}$ | $1$ | $1$ | $1$ | $1$ | $1$ |
   | $\lambda_{1,-1}$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
   | $\lambda_{-1,1}$ | $1$ | $1$ | $-1$ | $1$ | $-1$ |
   | $\lambda_{-1,-1}$ | $1$ | $1$ | $-1$ | $-1$ | $1$ |
   | $\eta$ | $2$ | $-2$ | $0$ | $0$ | $0$ |
:::

:::english
The quaternion group $Q_8$, its elements $a$, $b$ and identity $e$, powers and orders, conjugacy classes, $GL_2(\mathbb{C})$ and $I_2$, representations, characters and $u_G$, the inner product $\langle \cdot, \cdot \rangle_G$ and $\mathcal{K}$, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, and one-dimensional characters are those of the corresponding entries; $i$ is the complex number $i$.

For $\alpha, \beta \in \{1, -1\}$, let $\lambda_{\alpha,\beta} : Q_8 \to \mathbb{C}$ satisfy $\lambda_{\alpha,\beta}(a^k) = \alpha^k$ and $\lambda_{\alpha,\beta}(a^k b) = \alpha^k \beta$ for all integers $k$ (by (2) below this is a valid definition). Let $x = \operatorname{diag}(i, -i)$ and let $y$ be the matrix with rows $(0, 1)$ and $(-1, 0)$. These names are used in this entry and in entries citing it.

1. (Conjugacy classes) The conjugacy classes of $Q_8$ are exactly $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2 b\}$, $\{ab, a^3 b\}$, with $1$, $1$, $2$, $2$, $2$ elements. For all integers $l$, $\operatorname{cl}(a^l) = \{a^l, a^{-l}\}$ and $\operatorname{cl}(a^l b) = \{a^l b, a^{l+2} b\}$.
2. (One-dimensional characters) The four functions $\lambda_{\alpha,\beta}$ are distinct one-dimensional characters of $Q_8$, all equal to $1$ at $a^2$, and $\lambda_{1,1} = u_{Q_8}$.
3. (The two-dimensional irreducible character) $x, y \in GL_2(\mathbb{C})$, and there is exactly one function $R : Q_8 \to GL_2(\mathbb{C})$ with $R(a^k) = x^k$ and $R(a^k b) = x^k y$ for all integers $k$; $R$ is an injective homomorphism. If $\eta$ is the character of the two-dimensional representation $(\mathbb{C}^2, \rho)$ given by (4) of the entry on representations, then $\eta(e) = 2$, $\eta(a^2) = -2$, $\eta(a) = \eta(a^3) = 0$ and $\eta(a^k b) = 0$ for all integers $k$; moreover $\eta \in \operatorname{Irr}(Q_8)$ and $d_\eta = 2$.
4. (All irreducible characters) $\operatorname{Irr}(Q_8) = \{\lambda_{1,1}, \lambda_{1,-1}, \lambda_{-1,1}, \lambda_{-1,-1}, \eta\}$, and these five are distinct. The one-dimensional characters of $Q_8$ are exactly the four $\lambda_{\alpha,\beta}$. On the classes $\{e\}$, $\{a^2\}$, $\{a, a^3\}$, $\{b, a^2 b\}$, $\{ab, a^3 b\}$ the rows take the values $(1, 1, 1, 1, 1)$, $(1, 1, 1, -1, -1)$, $(1, 1, -1, 1, -1)$, $(1, 1, -1, -1, 1)$, $(2, -2, 0, 0, 0)$ for $\lambda_{1,1}$, $\lambda_{1,-1}$, $\lambda_{-1,1}$, $\lambda_{-1,-1}$, $\eta$.
:::

## 직관

$Q_8$의 원소 여덟은 $a$의 거듭제곱 넷과 거기에 $b$를 붙인 넷입니다. 1차원 지표는 수를 곱하는 준동형이라 아벨군을 거쳐야 하는데, $Q_8$에서 $a$와 $b$는 서로 바꾸면 $a^2$만큼 어긋나므로($bab^{-1} = a^{-1} = a^2 \cdot a$) 1차원 지표는 $a^2$에서 $1$이어야 하고, $a$와 $b$에서의 값은 $\pm 1$로 자유롭게 고를 수 있습니다. 그래서 1차원 지표가 넷입니다.

남은 $8 - 4 = 4 = 2^2$가 $2$차원 기약 표현 하나의 몫입니다. 그것은 $a$를 "$90^\circ$ 돌리기를 두 번 하면 부호가 바뀌는" 행렬 $x$로, $b$를 같은 성질의 다른 행렬 $y$로 보내 얻습니다. 거울 앞에서 오른손과 왼손이 바뀌듯, $y$를 끼우면 $x$가 $x^{-1}$로 바뀝니다. 이 표현의 지표는 $e$에서 $2$, $a^2$에서 $-2$이고 나머지 세 켤레류에서 $0$입니다.

## 증명

:::idea
(1)은 사원수군의 곱의 규칙으로 켤레를 직접 계산합니다. (2)는 1차원 지표의 함수 판정을 네 가지 곱에 확인합니다. (3)은 사원수군의 판정 정리를 $GL_2(\mathbb{C})$의 두 행렬에 쓰고, 지표의 노름이 $1$임을 계산합니다. (4)는 차원의 제곱의 합입니다.
:::

:::hint
- 사원수군의 곱의 규칙 네 가지와 $(a^k b)^{-1} = a^{k+2} b$는 [[quaternion-group|사원수군]]의 (2)와 (3)에 있습니다.
- 행렬 $x$, $y$가 사원수군의 (8)의 네 조건을 만족하는지 확인합니다.
:::

:::proof
**1의 증명.** [[quaternion-group|사원수군]]의 (2), (3)과 군의 거듭제곱의 지수 법칙에 의해, 정수 $k$, $l$에서
$$
\begin{aligned}
&a^k a^l (a^k)^{-1} = a^l, \\
&(a^k b) a^l (a^k b)^{-1} \\
&\quad = (a^{k-l} b)(a^{k+2} b) = a^{-l}, \\
&a^k (a^l b) (a^k)^{-1} \\
&\quad = (a^{k+l} b) a^{-k} = a^{l+2k} b, \\
&(a^k b)(a^l b)(a^k b)^{-1} \\
&\quad = a^{k-l+2} (a^{k+2} b) = a^{2k-l} b
\end{aligned}
$$
이다(둘째 줄에서 $(k - l) - (k + 2) + 2 = -l$, 넷째 줄에서 $2k - l + 4 \equiv 2k - l \pmod 4$이다). [[conjugacy-class|켤레류]]의 정의와 사원수군의 (3)의 $Q_8 = \{a^k\} \cup \{a^k b\}$에 의해 $\operatorname{cl}(a^l) = \{a^l, a^{-l}\}$이다. 또 $\operatorname{cl}(a^l b)$는 $a^{l+2k} b$와 $a^{2k-l} b$ 꼴의 원소 전체이고, $2k - l = l + 2(k - l)$이므로 이것은 $m - l$이 짝수인 $a^m b$ 전체이다. 사원수군의 (2)에 의해 $a^m b$는 $m$을 $4$로 나눈 나머지로 정해지므로 이 집합은 $\{a^l b, a^{l+2} b\}$이다.

$l = 0, 1, 2$와 $a^4 = e$, $a^{-1} = a^3$, $a^{-2} = a^2$를 넣으면 $\{e\}$, $\{a, a^3\}$, $\{a^2\}$을 얻고, $l = 0, 1$에서 $\{b, a^2 b\}$, $\{ab, a^3 b\}$를 얻는다. 사원수군의 (3)에 의해 여덟 원소는 서로 다르므로 다섯 집합의 원소의 개수는 $1$, $1$, $2$, $2$, $2$이고, 그 합집합이 $Q_8$이다. 켤레류의 (1)에 의해 켤레류는 이 다섯뿐이다.

**2의 증명.** $a^k = a^l$이거나 $a^k b = a^l b$이면 사원수군의 (2)에 의해 $k \equiv l \pmod 4$이고 $k - l$은 짝수이므로 $\alpha^k = \alpha^l$이다. 또 $a^k \ne a^l b$이다. 따라서 $\lambda_{\alpha,\beta}$는 함수이다. $\alpha^2 = \beta^2 = 1$이므로 모든 정수 $m$에서 $\alpha^{-m} = \alpha^m$이다. 사원수군의 (2)의 네 곱에서
$$
\begin{aligned}
\lambda(a^{k+l}) &= \alpha^k \alpha^l, \\
\lambda(a^{k+l} b) &= \alpha^k (\alpha^l \beta), \\
\lambda(a^{k-l} b) &= \alpha^{k} \alpha^{-l} \beta = (\alpha^k \beta) \alpha^l, \\
\lambda(a^{k-l+2}) &= \alpha^k \alpha^{l} \alpha^{2} = (\alpha^k \beta)(\alpha^l \beta)
\end{aligned}
$$
($\lambda = \lambda_{\alpha,\beta}$)이므로 모든 $g, g' \in Q_8$에서 $\lambda(gg') = \lambda(g)\lambda(g')$이다. $\lambda(e) = \alpha^0 = 1$이므로 [[linear-characters|1차원 지표]]의 (1)에 의해 $\lambda_{\alpha,\beta}$는 1차원 지표이다. $\lambda_{\alpha,\beta}(a) = \alpha$, $\lambda_{\alpha,\beta}(b) = \beta$이므로 네 함수는 서로 다르고, $\lambda_{\alpha,\beta}(a^2) = \alpha^2 = 1$이다. $\lambda_{1,1}$은 모든 값이 $1$이므로 $u_{Q_8}$이다.

**3의 증명.** 행렬의 곱으로 $x^2 = -I_2$, $x^3 = -x$, $x^4 = I_2$, $y^2 = -I_2$이다. $x$, $x^2$, $x^3$은 $I_2$가 아니므로 $\operatorname{ord}(x) = 4$이고, $\langle x \rangle = \{I_2, x, -I_2, -x\}$의 원소는 모두 대각행렬이지만 $y$는 대각행렬이 아니므로 $y \notin \langle x \rangle$이다. $x \cdot x^3 = x^3 \cdot x = I_2$, $y(-y) = (-y)y = I_2$이므로 $x, y \in GL_2(\mathbb{C})$이고 $x^{-1} = x^3 = -x$, $y^{-1} = -y$이다. 또
$$
\begin{aligned}
yxy^{-1} &= \begin{pmatrix} 0 & -i \\ -i & 0 \end{pmatrix} \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} -i & 0 \\ 0 & i \end{pmatrix} = x^{-1}
\end{aligned}
$$
이고 $y^2 = x^2$이다. 사원수군의 (8)을 군 $GL_2(\mathbb{C})$와 $x$, $y$에 쓰면 말한 $R$이 정확히 하나 있고 단사인 준동형이다.

[[representation-of-a-group|군의 표현]]의 (4)에 의해 $[\rho(g)] = R(g)$이고, [[character-of-a-representation|표현의 지표]]의 (6)에 의해 $\eta(g)$는 $R(g)$의 대각성분의 합이다. $x^k$는 대각성분이 $i^k$, $(-i)^k$인 대각행렬이므로 $\eta(a^k) = i^k + (-i)^k$이고, $k = 0, 1, 2, 3$에서 $2$, $0$, $-2$, $0$이다. $x^k y$는 대각행렬과 대각성분이 $0$인 $y$의 곱이라 대각성분이 $0$이므로 $\eta(a^k b) = 0$이다. (1)의 켤레류와 [[class-function|류함수와 그 내적]]의 (5)로
$$
\begin{aligned}
&\langle \eta, \eta \rangle_{Q_8} \\
&\quad = \tfrac{1}{8}(1 \cdot 4 + 1 \cdot 4 + 0 + 0 + 0) = 1
\end{aligned}
$$
이다. [[irreducibility-criterion|기약성 판정법]]의 (3)에 의해 $(\mathbb{C}^2, \rho)$는 기약 표현이고, [[irreducible-characters|기약 지표 전체]]의 정의와 그 (4)에 의해 $\eta \in \operatorname{Irr}(Q_8)$, $d_\eta = 2$이다.

**4의 증명.** (2)와 1차원 지표의 (3)에 의해 네 $\lambda_{\alpha,\beta}$는 $\operatorname{Irr}(Q_8)$의 서로 다른 원소이고 $d = 1$이다. $\eta(e) = 2 \ne 1$이므로 $\eta$는 이 넷과 다르다. $d$의 제곱의 합은 $4 \cdot 1 + 4 = 8$이고 사원수군의 (3)에 의해 $|Q_8| = 8$이므로, [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 다섯이 $\operatorname{Irr}(Q_8)$ 전체이다. 1차원 지표의 (3)에 의해 1차원 지표 전체는 $d_\chi = 1$인 기약 지표 전체, 곧 네 $\lambda_{\alpha,\beta}$이다. 표의 값은 (2)의 정의와 (3)의 값을 (1)의 켤레류의 원소 $e$, $a^2$, $a$, $b$, $ab$에서 읽은 것이다. 예컨대 $\lambda_{-1,-1}(ab) = (-1)(-1) = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[몫군 Q₈/{e, a²}에서 온 1차원 지표]
$N = \{e, a^2\}$은 [[quaternion-group|사원수군]]의 (6)에 의해 $Q_8$의 정규부분군입니다. 네 $\lambda_{\alpha,\beta}$는 $a^2$에서 $1$이므로, 그 $1$차원 표현은 $N$의 모든 원소에서 항등사상이고 [[lifting-representations-from-quotient|몫군의 표현 끌어올리기]]의 (4)에 의해 몫군 $Q_8/N$의 기약 지표를 끌어올린 것입니다. 반면 지표가 $\eta$인 표현 $(V, \rho')$에서 $\rho'(a^2)$가 항등사상이면 $\eta(a^2)$는 항등사상의 대각합 $\eta(e) = 2$여야 하는데 $\eta(a^2) = -2$이므로, 그런 표현은 없고 $\eta$는 $Q_8/N$에서 오지 않습니다. 실제로 $R(a^2) = x^2 = -I_2$입니다.
:::

:::example[Q₈의 지표표의 열 직교 확인]
열 $\{a, a^3\}$의 값 $1, 1, -1, -1, 0$과 열 $\{b, a^2 b\}$의 값 $1, -1, 1, -1, 0$을 곱해 더하면 $1 - 1 - 1 + 1 + 0 = 0$입니다. 열 $\{a^2\}$의 값의 제곱의 합은 $1 + 1 + 1 + 1 + 4 = 8$이고, 사원수군의 (5)에 의해 $a^2 \in Z(Q_8)$이라 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (2)에 의해 그 중심화 부분군은 $Q_8$ 전체이므로, [[column-orthogonality|열 직교 관계]]의 (2)와 맞습니다.
:::

:::counterexample[Q₈에서는 1차원 지표를 곱해도 η가 그대로이다]
[[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (5)에 의해 $\lambda_{\alpha,\beta}\eta$도 기약 지표인데, $\eta$는 $e$와 $a^2$ 밖에서 $0$이고 $\lambda_{\alpha,\beta}$는 $e$와 $a^2$에서 $1$이므로 $\lambda_{\alpha,\beta}\eta = \eta$입니다. 1차원 지표를 곱하는 것으로는 $Q_8$의 새 기약 지표가 생기지 않습니다.
:::

## 역사와 맥락

Singh 의 강의록과 Etingof 등의 교재는 모두 $Q_8 = \{\pm 1, \pm i, \pm j, \pm k\}$로 적고, 1차원 표현을 $Q_8/\{\pm 1\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2$에서 끌어올린 뒤 남은 $2$차원 표현을 다룹니다. Etingof 등은 그 $2$차원 표현의 행렬을 양자역학에 나오는 파울리 행렬이라고 적습니다.

## 확인 질문

:::check[$\eta(a^3 b)$는 무엇인가?]
$R(a^3 b) = x^3 y = -xy$이고 $xy$의 대각성분은 $0$이므로 $\eta(a^3 b) = 0$입니다. $a^3 b$는 $\{ab, a^3 b\}$에 들고 표의 그 칸도 $0$입니다.
:::

:::check[$Q_8$의 2차원 기약 표현은 몇 개인가?]
동형인 것을 하나로 세면 하나입니다. $\operatorname{Irr}(Q_8)$에서 $d = 2$인 것은 $\eta$뿐이고, [[irreducible-characters|기약 지표 전체]]의 (2)에 의해 기약 표현은 지표가 같으면 동형입니다.
:::
