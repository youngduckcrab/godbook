---
title: 왼쪽 잉여류가 둘인 부분군으로의 제한
title_en: Restriction to a Subgroup of Index Two
aliases: [기약 지표의 갈라짐, restriction to a subgroup of index two, restriction to an index-two subgroup, splitting of irreducible characters]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "유한군 G 의 부분군 H 가 [G : H] = 2 이면, H 에서 1, H 밖에서 −1 인 함수 ε_H 는 G 의 1차원 지표이다. G 의 기약 지표 χ 를 H 로 제한한 것은 χ 가 H 밖의 어떤 원소에서 0 이 아닐 때 기약이고, 이것은 ε_Hχ ≠ χ 인 것과 같다. 그렇지 않으면 χ 의 제한은 차원이 χ 의 절반인 서로 다른 두 기약 지표의 합이고, 그 둘은 H 밖의 원소에 의한 켤레로 서로 옮겨진다."
requires: [group, subgroup, normal-subgroup, left-coset, lagrange-theorem, index-two-subgroup-is-normal, a4-has-no-subgroup-of-order-6, adding-or-removing-an-element, complex-field, complex-conjugate, sum-over-a-finite-set-in-an-abelian-group, linear-maps-over-a-field, dimension-over-a-field, internal-direct-sum-of-submodules, representation-of-a-group, representation-examples, subrepresentation, intertwining-map, irreducible-representation, character-of-a-representation, class-function, irreducibility-criterion, irreducible-characters, regular-representation-decomposition, linear-characters, twisting-by-a-linear-character, lifting-representations-from-quotient, restriction-of-characters, symmetric-group, alternating-group, sign-of-a-permutation, character-table-of-s3, character-table-of-s4, character-table-of-a4]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "14장 Restriction of a Representation, Example 14.1 (p.65), Corollary 14.4 (p.66), 14.1 Character Table of A5 (p.66–67); 12장 Examples, Example 12.9, Example 12.10 (p.58–60)"
    checked: original
    note: "출처 Corollary 14.4(p.66)는 H 가 'subgroup of index 2' 이고 χ 가 G 의 기약 지표이면 (1) Res χ 가 H 의 기약 지표이고 이것은 정확히 H 밖의 어떤 g 에서 χ(g) ≠ 0 일 때이거나, (2) Res χ = ψ_1 + ψ_2(ψ_1, ψ_2 는 H 의 기약 지표)이고 이것은 정확히 H 밖의 모든 g 에서 χ(g) = 0 일 때라고 진술한다. 증명은 Theorem 14.3 의 Σ d_i² ≤ 2 에서 d_1 = d_2 = 1 이거나 d_1 = 1 이라는 것이다. 이 항목의 (3)과 (4)의 첫 문장이 이것이다. 출처의 진술은 ψ_1 ≠ ψ_2 를 Σ d_i² 의 셈으로만 담고, 두 차원이 같다는 것과 켤레로 옮겨진다는 것은 진술하지 않는다. 이 항목의 (4)의 나머지, ε_H 를 곱한 지표와의 판정 ((1), (2), (3)의 (ii)), (5)의 내적 공식과 (6)은 출처 Singh 에 일반 명제로 없다(13·14장에서 'index', 'sign', 'Res', 'conjugate' 로 찾고 13·14장을 처음부터 끝까지 읽었다). 출처는 이 따름정리를 14.1절(p.66–67)에서 S₅ 와 A₅ 에 쓴다. 그 자리(p.67)에서 S₅ 의 지표표로부터 Resχ₁ = Resχ₂, Resχ₃ = Resχ₄, Resχ₆ = Resχ₇ 이라 적는 것은 G = S₅, H = A₅ 에서 (2)의 (ε_Hχ)|_H = χ|_H 이고, A₅ 의 남은 두 기약 지표가 Resχ₅ 에만 나올 수 있다는 것을 Theorem 14.3 으로 이끄는 것은 (6)과 같은 발상이다. 예시 '$S_4$에서 $A_4$로의 제한' 이 잇는 두 지표표는 출처 Example 12.9(A₄, p.58–59)와 Example 12.10(S₄, p.59–60)의 표와 같은 대상이고, 예시 '$S_3$에서 $\\{i\\} \\cup C$로의 제한' 은 Example 14.1(p.65)과 같은 발상이다(S₃ 는 원소가 6 개인 이면체군과 같은 꼴이다)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $H$는 $G$의 [[subgroup|부분군]]으로서 $[G : H] = 2$이다. $[G : H]$와 왼쪽 잉여류는 [[lagrange-theorem|라그랑주 정리]]와 [[left-coset|잉여류]]의 것이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]에 의해 $H$는 $G$의 정규부분군이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 준동형으로 끌어올린 표현과 부분군으로의 제한 $(V, \rho|_H)$는 [[representation-examples|표현의 예]]의 (5), $G$-불변 부분공간과 부분표현 $(W, \rho_W)$는 [[subrepresentation|부분표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표와 점마다의 곱 $f_1 f_2$, $u_G$는 [[linear-characters|1차원 지표]]의 것이다(군 $H$에서는 그 항목들을 $H$에 쓴 것). 함수의 제한 $f|_H$와 기약 지표의 제한은 [[restriction-of-characters|제한한 지표]]의 것이다.

**$H$의 부호 지표.** $g \in H$이면 $1$, $g \in G - H$이면 $-1$을 값으로 갖는 함수 $G \to \mathbb{C}$를 $\varepsilon_H$로 쓴다.

다음이 성립한다.

1. ($\varepsilon_H$) $g, g' \in G$이면 $gg' \in H$인 것은 정확히 "$g \in H$이고 $g' \in H$"이거나 "$g \notin H$이고 $g' \notin H$"일 때이다. $\varepsilon_H$는 $G$의 1차원 지표이고 $\varepsilon_H \ne u_G$이며 $\varepsilon_H|_H = u_H$이다.
2. ($\varepsilon_H$를 곱한 기약 지표) $\chi \in \operatorname{Irr}(G)$이면 $\varepsilon_H \chi \in \operatorname{Irr}(G)$이고 $d_{\varepsilon_H \chi} = d_\chi$이며 $(\varepsilon_H \chi)|_H = \chi|_H$이다.
3. (기약으로 남는 판정) $\chi \in \operatorname{Irr}(G)$이면 다음 셋은 서로 같다.
   - (i) $\chi|_H \in \operatorname{Irr}(H)$이다.
   - (ii) $\varepsilon_H \chi \ne \chi$이다.
   - (iii) $\chi(g) \ne 0$인 $g \in G - H$가 있다.
4. (두 조각으로 갈라진다) $\chi \in \operatorname{Irr}(G)$이고 $\varepsilon_H \chi = \chi$, 곧 모든 $g \in G - H$에서 $\chi(g) = 0$이라 하자. 그러면 $\chi|_H = \psi_1 + \psi_2$인 서로 다른 $\psi_1, \psi_2 \in \operatorname{Irr}(H)$가 있다. 이런 $\psi_1$, $\psi_2$는 다음을 만족한다.
   - (i) $d_\chi$는 짝수이고 $d_{\psi_1} = d_{\psi_2} = d_\chi / 2$이다.
   - (ii) 모든 $x \in G - H$와 $h \in H$에서 $\psi_2(h) = \psi_1(x^{-1}hx)$이고 $\psi_1(h) = \psi_2(x^{-1}hx)$이다.
   - (iii) $\chi|_H$를 $\psi + \psi'$($\psi, \psi' \in \operatorname{Irr}(H)$)으로 쓰는 방법은 $\{\psi, \psi'\} = \{\psi_1, \psi_2\}$인 것뿐이다.
5. (제한의 내적) $f, f' \in \mathbb{C}^G$이면
   $$
   \begin{aligned}
   &\langle f|_H, f'|_H \rangle_H \\
   &\quad = \langle f, f' \rangle_G + \langle f, \varepsilon_H f' \rangle_G
   \end{aligned}
   $$
   이다. 따라서 $\chi, \chi' \in \operatorname{Irr}(G)$이면 $\langle \chi'|_H, \chi|_H \rangle_H$는 $\chi' \ne \chi$이고 $\chi' \ne \varepsilon_H\chi$일 때 $0$이고, $\chi'$이 $\chi$와 $\varepsilon_H\chi$ 가운데 정확히 하나와 같을 때 $1$이며, $\chi' = \chi = \varepsilon_H\chi$일 때 $2$이다. 특히 $\chi|_H \in \operatorname{Irr}(H)$이면, $\chi' \in \operatorname{Irr}(G)$에 대하여 $\chi'|_H = \chi|_H$인 것은 정확히 $\chi' = \chi$이거나 $\chi' = \varepsilon_H \chi$일 때이다.
6. ($H$의 기약 지표는 모두 나온다) 모든 $\psi \in \operatorname{Irr}(H)$에 대하여 $\langle \chi|_H, \psi \rangle_H = 1$인 $\chi \in \operatorname{Irr}(G)$가 있다. 그런 $\chi$에서 $\chi|_H \in \operatorname{Irr}(H)$이면 $\psi = \chi|_H$이고, 그렇지 않으면 $\psi$는 (4)의 $\psi_1$, $\psi_2$ 가운데 하나이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup with $[G : H] = 2$; $H$ is normal. Representations, pullbacks along homomorphisms and restrictions $(V, \rho|_H)$, invariant subspaces and subrepresentations, irreducible representations, characters, the inner product $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$, $d_\chi$, one-dimensional characters, pointwise products and $u_G$ are those of the corresponding entries (applied to $H$ as well), and $f|_H$ is restriction of functions.

**Sign character of $H$.** $\varepsilon_H : G \to \mathbb{C}$ takes the value $1$ on $H$ and $-1$ on $G - H$.

1. ($\varepsilon_H$) For $g, g' \in G$, $gg' \in H$ exactly when $g, g'$ are both in $H$ or both outside $H$. $\varepsilon_H$ is a one-dimensional character of $G$, $\varepsilon_H \ne u_G$, and $\varepsilon_H|_H = u_H$.
2. (Twisting by $\varepsilon_H$) If $\chi \in \operatorname{Irr}(G)$, then $\varepsilon_H\chi \in \operatorname{Irr}(G)$, $d_{\varepsilon_H\chi} = d_\chi$ and $(\varepsilon_H\chi)|_H = \chi|_H$.
3. (When the restriction stays irreducible) For $\chi \in \operatorname{Irr}(G)$ the following are equivalent: (i) $\chi|_H \in \operatorname{Irr}(H)$; (ii) $\varepsilon_H\chi \ne \chi$; (iii) $\chi(g) \ne 0$ for some $g \in G - H$.
4. (Splitting into two pieces) If $\chi \in \operatorname{Irr}(G)$ and $\varepsilon_H\chi = \chi$, i.e. $\chi$ vanishes on $G - H$, then $\chi|_H = \psi_1 + \psi_2$ for distinct $\psi_1, \psi_2 \in \operatorname{Irr}(H)$. Moreover (i) $d_\chi$ is even and $d_{\psi_1} = d_{\psi_2} = d_\chi/2$; (ii) for all $x \in G - H$ and $h \in H$, $\psi_2(h) = \psi_1(x^{-1}hx)$ and $\psi_1(h) = \psi_2(x^{-1}hx)$; (iii) $\{\psi_1, \psi_2\}$ is the only way to write $\chi|_H$ as a sum of two elements of $\operatorname{Irr}(H)$.
5. (Inner products of restrictions) For $f, f' \in \mathbb{C}^G$, $\langle f|_H, f'|_H \rangle_H = \langle f, f' \rangle_G + \langle f, \varepsilon_H f' \rangle_G$. Hence for $\chi, \chi' \in \operatorname{Irr}(G)$, $\langle \chi'|_H, \chi|_H \rangle_H$ is $0$ if $\chi' \notin \{\chi, \varepsilon_H\chi\}$, $1$ if $\chi'$ equals exactly one of $\chi$, $\varepsilon_H\chi$, and $2$ if $\chi' = \chi = \varepsilon_H\chi$. In particular, if $\chi|_H \in \operatorname{Irr}(H)$, then $\chi'|_H = \chi|_H$ exactly when $\chi' \in \{\chi, \varepsilon_H\chi\}$.
6. (Every irreducible character of $H$ occurs) For every $\psi \in \operatorname{Irr}(H)$ there is $\chi \in \operatorname{Irr}(G)$ with $\langle \chi|_H, \psi \rangle_H = 1$; then $\psi = \chi|_H$ if $\chi|_H$ is irreducible, and otherwise $\psi$ is one of the $\psi_1$, $\psi_2$ of (4).
:::

## 직관

$H$의 왼쪽 잉여류가 둘이면 $G$는 $H$와 그 바깥 $G - H$ 두 덩어리로 나뉘고, 덩어리 사이의 곱은 부호의 곱처럼 움직입니다. 그래서 $\varepsilon_H$는 1차원 지표이고, $\chi$에 곱해도 $H$ 위의 값은 바뀌지 않습니다((1), (2)).

[[restriction-of-characters|제한한 지표]]의 (3)에 의해 기약 지표의 제한을 펼친 계수의 제곱의 합은 $[G : H] = 2$ 이하입니다. 그러니 제한은 기약이거나 서로 다른 두 기약 지표의 합이고, 두 번째 경우는 $\chi$가 바깥에서 모두 $0$일 때입니다. 바깥에서 $0$이라는 것은 $\varepsilon_H$를 곱해도 $\chi$가 바뀌지 않는다는 말과 같습니다((3)).

갈라질 때 두 조각이 같은 크기인 까닭은, 바깥의 원소 $x$ 하나가 한 조각 $W$를 다른 조각으로 옮기기 때문입니다. $H$가 정규부분군이라 $\rho(x)W$도 $H$-불변이고, $W$와 $\rho(x)W$를 합치면 $G$ 전체가 움직여도 남아 있는 부분공간이 되므로 $V$ 전체입니다. 그래서 $V$는 $W$와 그것을 $x$로 옮긴 것의 직합이고, $x$로 옮긴 조각에서 $h$가 하는 일은 원래 조각에서 $x^{-1}hx$가 하는 일입니다((4)).

## 증명

:::idea
(1)은 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1)로 왼쪽 잉여류를 나누어 확인합니다. (3)은 [[restriction-of-characters|제한한 지표]]의 (3)에 $[G : H] = 2$를 넣은 것입니다. (4)는 표현 공간에서 한 조각 $W$를 잡고, 바깥 원소 $x$로 옮긴 $\rho(x)W$와의 직합으로 $V$를 쓴 뒤, $\rho(x)$가 $H$의 두 표현 사이의 동형사상임을 봅니다. (5)는 $1 + \varepsilon_H$가 $H$에서 $2$, 바깥에서 $0$이라는 계산이고, (6)은 [[restriction-of-characters|제한한 지표]]의 (2)입니다.
:::

:::hint[1단계]
(1)에서 $g \notin H$이고 $g' \notin H$이면 $g^{-1} \notin H$이므로 $g^{-1}H = G - H$이고, $g'$은 $g^{-1}h$ 꼴입니다.
:::

:::hint[2단계]
(4)에서 $W$를 $(V, \rho|_H)$의 기약인 조각이라 할 때, $\rho(x)W$가 $H$-불변임을 $\rho(h)\rho(x) = \rho(x)\rho(x^{-1}hx)$로 보이세요. $W + \rho(x)W$가 $G$-불변임은 $G = H \cup xH$와 $x^2 \in H$로 봅니다.
:::

:::hint[3단계]
$\rho(x)W = W$이면 $W$가 $G$-불변이 되어 모순입니다. $W \cap \rho(x)W$는 기약인 $W$의 $H$-불변 부분공간이므로 $\{0_V\}$이거나 $W$입니다.
:::

:::proof
**1의 증명.** $g \in H$라 하자. $H$는 부분군이므로 $g' \in H$이면 $gg' \in H$이고, $gg' \in H$이면 $g' = g^{-1}(gg') \in H$이다. 곧 $gg' \in H$인 것은 정확히 $g' \in H$일 때이고, 이것이 주장이다.

$g \notin H$라 하자. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1)에 의해 $gH = G - H$이다. $g' \in H$이면 $gg' \in gH = G - H$이므로 $gg' \notin H$이다. $g' \notin H$이면, $g^{-1} \in H$라면 $g = (g^{-1})^{-1} \in H$가 되므로 $g^{-1} \notin H$이고, 같은 (1)에 의해 $g^{-1}H = G - H$이다. 따라서 $g' = g^{-1}h$인 $h \in H$가 있고 $gg' = h \in H$이다. 이로써 첫 문장이 증명되었다.

첫 문장에 의해 모든 $g, g'$에서 $\varepsilon_H(gg') = \varepsilon_H(g)\varepsilon_H(g')$이다(네 경우의 값이 $1 \cdot 1$, $1 \cdot (-1)$, $(-1) \cdot 1$, $(-1)(-1)$과 같다). $e \in H$이므로 $\varepsilon_H(e) = 1$이고, [[linear-characters|1차원 지표]]의 (1)에 의해 $\varepsilon_H$는 1차원 지표이다. 같은 (1)에 의해 $H \ne G$이므로 $g \in G - H$가 있고 $\varepsilon_H(g) = -1 \ne 1 = u_G(g)$이다. $\varepsilon_H|_H = u_H$는 정의이다.

**2의 증명.** (1)과 [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (5)에 의해 $\varepsilon_H\chi \in \operatorname{Irr}(G)$이고 $d_{\varepsilon_H\chi} = d_\chi$이다. $h \in H$이면 $(\varepsilon_H\chi)(h) = 1 \cdot \chi(h) = \chi(h)$이다.

**3의 증명.** $\chi \in \operatorname{Irr}(G)$라 하고, [[restriction-of-characters|제한한 지표]]의 (1)로 $\psi \in \operatorname{Irr}(H)$마다 $\langle \chi|_H, \psi \rangle_H = \iota(m_\psi)$인 $0$ 이상인 정수를 $m_\psi$, $N = \sum_\psi m_\psi^2$이라 하자. 제한한 지표의 (3)에 의해 $N \le [G : H] = 2$이고, $N = 2$인 것은 정확히 모든 $g \in G - H$에서 $\chi(g) = 0$일 때이다. 또 $N \ge 1$이다. $N = 0$이면 모든 $m_\psi$가 $0$이므로 제한한 지표의 (1)의 전개에 의해 $\chi|_H = 0$이고, 그러면 $\chi(e) = 0$인데 [[irreducible-characters|기약 지표 전체]]의 (4)에 의해 $\chi(e) = d_\chi \ge 1$이기 때문이다.

(i)과 $N = 1$은 같다. $\chi|_H = \psi_0 \in \operatorname{Irr}(H)$이면 기약 지표 전체의 (1)에 의해 $m_{\psi_0} = 1$이고 나머지 $m_\psi$는 $0$이므로 $N = 1$이다. 거꾸로 $N = 1$이면 $m_{\psi_0} = 1$인 $\psi_0$ 하나만 있고 나머지는 $0$이므로 전개에 의해 $\chi|_H = \psi_0 \in \operatorname{Irr}(H)$이다. 따라서 (i)은 $N \ne 2$와 같고, 이것은 (iii)과 같다.

(ii)와 (iii)은 같다. $g \in H$에서는 $(\varepsilon_H\chi)(g) = \chi(g)$이고, $g \in G - H$에서는 $(\varepsilon_H\chi)(g) = -\chi(g)$이며 $-\chi(g) = \chi(g)$인 것은 정확히 $\chi(g) = 0$일 때이다. 따라서 $\varepsilon_H\chi \ne \chi$인 것은 정확히 $\chi(g) \ne 0$인 $g \in G - H$가 있을 때이다.

**4의 증명.** (3)의 증명의 기호로 $N = 2$이다. $m_\psi$는 $0$ 이상인 정수이므로 제곱의 합이 $2$이면 정확히 두 $\psi$에서 $m_\psi = 1$이고 나머지에서 $0$이다. 그 둘을 $\psi_1 \ne \psi_2$라 하면 전개에 의해 $\chi|_H = \psi_1 + \psi_2$이다. 이제 (iii)을 먼저 보인다. $\chi|_H = \psi + \psi'$이면 [[irreducible-characters|기약 지표 전체]]의 (3)의 일차독립에 의해 $\psi + \psi'$과 $\psi_1 + \psi_2$의 계수를 비교할 수 있다. $\psi = \psi'$이면 그 계수가 $2$가 되어 맞지 않으므로 $\psi \ne \psi'$이고, $\{\psi, \psi'\} = \{\psi_1, \psi_2\}$이다.

$\chi = \chi_V$인 $G$의 기약 표현 $(V, \rho)$를 잡는다(기약 지표 전체의 정의). [[restriction-of-characters|제한한 지표]]의 (1)에 의해 $H$의 표현 $(V, \rho|_H)$의 지표는 $\chi|_H$이고 $\langle \chi|_H, \chi|_H \rangle_H = \iota(N) = 2$이다. [[irreducibility-criterion|기약 판정]]의 (4)를 군 $H$와 이 표현에 쓰면, $V$는 기약인 두 $H$-불변 부분공간 $W$, $W'$의 내부 직합이다. [[character-of-a-representation|표현의 지표]]의 (4)의 (i)에 의해 $\chi|_H = \chi_W + \chi_{W'}$이고 $\chi_W, \chi_{W'} \in \operatorname{Irr}(H)$이므로, 앞 문단의 (iii)에 의해 $\{\chi_W, \chi_{W'}\} = \{\psi_1, \psi_2\}$이다. 이름을 바꾸어 $\chi_W = \psi_1$이라 해도 된다(아래 논법은 $\psi_1$과 $\psi_2$에 대하여 대칭이다).

$x \in G - H$를 하나 고정하고 $U = \{\rho(x)w : w \in W\}$라 하자.

*$U$는 $H$-불변이다.* $h \in H$, $w \in W$라 하자. $H$는 정규부분군이므로 $x^{-1}hx \in H$이고([[normal-subgroup|정규부분군]]), $W$는 $H$-불변이므로 $\rho(x^{-1}hx)w \in W$이다. [[representation-of-a-group|군의 표현]]의 (1)에 의해
$$
\rho(h)\rho(x)w = \rho(x)\rho(x^{-1}hx)w \in U
$$
이다.

*$W + U = V$이다.* $W + U$는 $V$의 부분공간이다. $G$-불변임을 보인다. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1)에 의해 $G = H \cup xH$이다. $h \in H$이면 $\rho(h)W \subseteq W$이고 $\rho(h)U \subseteq U$이다. $g = xh$($h \in H$)이면 $w \in W$에서 $\rho(g)w = \rho(x)(\rho(h)w) \in U$이고, $\rho(g)\rho(x)w = \rho(xhx)w$이다. 여기서 $xhx = (xhx^{-1})x^2$이고, $xhx^{-1} \in H$(정규부분군)이며 [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (1)에 의해 $x^2 \in H$이므로 $xhx \in H$이고 $\rho(xhx)w \in W$이다. 선형성에 의해 모든 $g \in G$에서 $\rho(g)(W + U) \subseteq W + U$이다. $(V, \rho)$는 기약이고 $W + U \supseteq W \ne \{0_V\}$이므로 [[irreducible-representation|기약 표현]]의 정의에 의해 $W + U = V$이다.

*$U \ne W$이다.* $U = W$이면 앞 문단의 계산에 의해 모든 $g \in G$에서 $\rho(g)W \subseteq W$이므로 $W$는 $G$-불변이다. $W \ne \{0_V\}$이고, $W' \ne \{0_V\}$이며 $W \cap W' = \{0_V\}$이므로 $W \ne V$이다. 이것은 $(V, \rho)$가 기약이라는 것과 어긋난다.

*$V$는 $W$와 $U$의 내부 직합이다.* [[subrepresentation|부분표현]]의 (5)에 의해 $W \cap U$는 $H$-불변이고, 그 (6)에 의해 표현 $(W, (\rho|_H)_W)$의 $H$-불변 부분공간이다. $W$는 기약이므로 $W \cap U$는 $\{0_V\}$이거나 $W$이다. $W \cap U = W$이면 $W \subseteq U$이고, $\rho(x)$는 단사이므로 $\dim_{\mathbb{C}} U = \dim_{\mathbb{C}} W$이며([[dimension-over-a-field|체 위의 차원]]), 따라서 $U = W$가 되어 앞 문단과 어긋난다. 그러므로 $W \cap U = \{0_V\}$이고, $W + U = V$와 함께 [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $V$는 $W$, $U$의 내부 직합이다.

*$U$의 지표.* $c(h) = x^{-1}hx$로 정한 함수 $c : H \to H$는 군 준동형이다($c(hh') = x^{-1}hxx^{-1}h'x = c(h)c(h')$). $\sigma$를 $H$의 표현 $(W, (\rho|_H)_W)$의 준동형이라 하면, [[representation-examples|표현의 예]]의 (5)에 의해 $(W, \sigma \circ c)$는 $H$의 표현이고, [[lifting-representations-from-quotient|몫군에서 끌어올린 표현]]의 (1)에 의해 그 지표는 $\psi_1 \circ c$이다. $w \in W$를 $\rho(x)w$로 보내는 함수 $T : W \to U$는 선형이고 전단사이다($\rho(x)$가 단사이고 $U$가 그 상이다). $h \in H$, $w \in W$이면
$$
\begin{aligned}
T(\sigma(c(h))w) &= \rho(x)\rho(x^{-1}hx)w \\
&= \rho(h)\rho(x)w \\
&= \rho(h)(Tw)
\end{aligned}
$$
이므로 $T$는 $(W, \sigma \circ c)$에서 $(U, (\rho|_H)_U)$로의 표현의 동형사상이다([[intertwining-map|얽힘 사상과 표현의 동형]]). [[character-of-a-representation|표현의 지표]]의 (3)에 의해 모든 $h \in H$에서 $\chi_U(h) = \psi_1(x^{-1}hx)$이다.

*결론.* 표현의 지표의 (4)의 (i)에 의해 $\chi|_H = \chi_W + \chi_U = \psi_1 + \chi_U$이고, 이것이 $\psi_1 + \psi_2$이므로 $\chi_U = \psi_2$이다. 따라서 모든 $h \in H$에서 $\psi_2(h) = \psi_1(x^{-1}hx)$이다. $x^{-1}hx \in H$에 이 등식을 쓰면 $\psi_2(x^{-1}hx) = \psi_1(x^{-2}hx^2)$이고, $x^2 \in H$이며 $\psi_1$은 $H$ 위의 류함수이므로([[class-function|류함수와 그 내적]]의 (1)) 이것은 $\psi_1(h)$이다. 이로써 (ii)가 증명되었다. 또 $V$가 $W$, $U$의 내부 직합이고 $\dim_{\mathbb{C}} U = \dim_{\mathbb{C}} W$이므로 $d_\chi = \dim_{\mathbb{C}} V = 2\dim_{\mathbb{C}} W = 2d_{\psi_1}$이고, $d_{\psi_2} = \dim_{\mathbb{C}} U = d_{\psi_1}$이다(기약 지표 전체의 (4)). 이로써 (i)이 증명되었다.

**5의 증명.** $\varepsilon_H$의 값은 실수이므로 모든 $g$에서 $\overline{\varepsilon_H(g)f'(g)} = \varepsilon_H(g)\overline{f'(g)}$이다([[complex-conjugate|켤레복소수]]). 따라서
$$
\begin{aligned}
&\langle f, f' \rangle_G + \langle f, \varepsilon_H f' \rangle_G \\
&\quad = \frac{1}{|G|} \sum_{g \in G} \bigl(1 + \varepsilon_H(g)\bigr) f(g)\overline{f'(g)}
\end{aligned}
$$
이다. $1 + \varepsilon_H(g)$는 $g \in H$에서 $2$, $g \in G - H$에서 $0$이므로, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (ii)로 합을 나누면 오른쪽은 $\frac{2}{|G|} \sum_{h \in H} f(h)\overline{f'(h)}$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|G| = 2|H|$이므로 이것은 $\frac{1}{|H|}\sum_{h \in H} f(h)\overline{f'(h)} = \langle f|_H, f'|_H \rangle_H$이다.

$\chi, \chi' \in \operatorname{Irr}(G)$이면 (2)에 의해 $\varepsilon_H\chi \in \operatorname{Irr}(G)$이고, [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \chi', \chi \rangle_G$는 $\chi' = \chi$일 때 $1$, 아니면 $0$이며 $\langle \chi', \varepsilon_H\chi \rangle_G$는 $\chi' = \varepsilon_H\chi$일 때 $1$, 아니면 $0$이다. 앞의 등식에 넣으면 세 경우의 값이 나온다. $\chi|_H \in \operatorname{Irr}(H)$이면 (3)에 의해 $\varepsilon_H\chi \ne \chi$이다. $\chi'|_H = \chi|_H$이면 $\langle \chi'|_H, \chi|_H \rangle_H = 1$이므로 $\chi'$은 $\chi$나 $\varepsilon_H\chi$이고, 거꾸로 $\chi' = \chi$이거나 $\chi' = \varepsilon_H\chi$이면 (2)에 의해 $\chi'|_H = \chi|_H$이다.

**6의 증명.** [[restriction-of-characters|제한한 지표]]의 (2)에 의해 $\langle \chi|_H, \psi \rangle_H \ne 0$인 $\chi \in \operatorname{Irr}(G)$가 있다. (3)의 증명의 기호로 $m_\psi \ge 1$이고 $\sum m^2 = N \le 2$이므로 $m_\psi = 1$이다. $\chi|_H \in \operatorname{Irr}(H)$이면 $\langle \chi|_H, \psi \rangle_H = 1$과 기약 지표 전체의 (1)에 의해 $\psi = \chi|_H$이다. 그렇지 않으면 (3)에 의해 $\varepsilon_H\chi = \chi$이고, (4)의 증명에서 $m_\psi = 1$인 $\psi$는 $\psi_1$, $\psi_2$뿐이다.
:::

## 예시와 반례

:::example[$S_4$에서 $A_4$로의 제한]
$X = \{1, 2, 3, 4\}$이고 $G = S_4$, $H = A_4$라 하자. [[alternating-group|교대군]]의 (2)에 의해 $[S_4 : A_4] = 2$이고 $S_4 - A_4$는 홀치환 전체이므로, [[sign-of-a-permutation|치환의 부호]]에 의해 $\varepsilon_{A_4} = \operatorname{sgn}$이다. [[character-table-of-s4|S₄ 의 지표표]]의 (3)의 표에서 홀치환의 켤레류는 $T$와 $F$이다.

- $u_{S_4}$, $\operatorname{sgn}$은 $T$에서 $0$이 아니므로 (3)에 의해 제한이 기약이고, (2)에 의해 둘의 제한은 같다. 그것은 $u_{A_4}$이다.
- $\chi$는 $T$에서 $1 \ne 0$이므로 $\chi|_{A_4}$는 차원이 $3$인 $A_4$의 기약 지표이고, $\operatorname{sgn}\chi$의 제한도 같다.
- $\xi$는 $T$와 $F$에서 모두 $0$이므로 (4)에 의해 $\xi|_{A_4}$는 서로 다른 두 기약 지표의 합이고, 그 차원은 $2/2 = 1$이다.

[[character-table-of-a4|A₄ 의 지표표]]의 (2)의 표와 맞추어 보면, $\chi|_{A_4}$는 그 표의 $\chi$이고, $\xi|_{A_4}$의 값 $2, 2, -1, -1$은 $\lambda_1 + \lambda_2$의 값과 같다($\omega + \omega^2 = -1$). 곧 (4)의 두 조각은 $\lambda_1$과 $\lambda_2$이다. (4)의 (ii)에 의해 $(1\ 2)$에 의한 켤레가 둘을 서로 옮기고, 실제로 $(1\ 2)$로 켤레를 취하면 $(1\ 2\ 3)$이 $(1\ 3\ 2)$로 가서 두 열 $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$이 바뀐다. (6)대로 $\operatorname{Irr}(A_4)$의 네 원소는 모두 $S_4$의 기약 지표의 제한에서 나온다.
:::

:::example[$S_3$에서 $\{i\} \cup C$로의 제한]
[[character-table-of-s3|S₃ 의 지표표]]의 2차원 기약 지표는 호환 전체 $T$에서 $0$이다. $H = \{i\} \cup C$는 원소가 $3$개인 부분군이고 $[S_3 : H] = 2$이며 $S_3 - H = T$이므로, (4)에 의해 이 지표의 $H$로의 제한은 서로 다른 두 1차원 지표의 합이다. 1차원 지표 둘($u_{S_3}$과 $\operatorname{sgn}$)은 $T$에서 $0$이 아니므로 제한이 기약이고 같은 $u_H$로 간다.
:::

:::counterexample[왼쪽 잉여류가 셋인 부분군에서 (3)의 판정이 맞지 않는 예]
$G = S_3$이고 $H = \{i, (1\ 2)\}$라 하자. $H$는 원소가 $2$개인 부분군이고 $[S_3 : H] = 6/2 = 3$이다. 2차원 기약 지표 $\chi$는 $(1\ 2\ 3) \in G - H$에서 $-1 \ne 0$이므로 (3)의 (iii)에 해당하는 조건을 만족한다. 그런데 $\chi|_H$는 $i$에서 $2$, $(1\ 2)$에서 $0$이므로
$$
\langle \chi|_H, \chi|_H \rangle_H = \frac{1}{2}(4 + 0) = 2
$$
이고, [[irreducibility-criterion|기약 판정]]의 (3)에 의해 $\chi|_H$를 지표로 갖는 $H$의 표현은 기약이 아니다. 곧 $\chi|_H \notin \operatorname{Irr}(H)$이다. (3)에서 $[G : H] = 2$라는 가정은 빠질 수 없다.
:::

## 확인 질문

:::check[$G = S_X$이고 $H = A_X$($X$에 서로 다른 두 원소가 있다)이면 $\varepsilon_H$는 무엇인가?]
[[alternating-group|교대군]]의 (1), (2)에 의해 $A_X$는 $\operatorname{sgn}$의 핵이고 $[S_X : A_X] = 2$이며 $S_X - A_X$는 홀치환 전체이다. 따라서 $\varepsilon_{A_X}$는 짝치환에서 $1$, 홀치환에서 $-1$이고, 곧 [[linear-characters|1차원 지표]]의 (6)의 $\operatorname{sgn}$이다.
:::

:::check[$G$의 1차원 지표의 제한은 늘 기약인가?]
그렇다. 1차원 지표 $\lambda$는 곱셈군 $\mathbb{C}^{\times}$로의 준동형이므로 모든 값이 $0$이 아니고([[linear-characters|1차원 지표]]의 정의) (3)의 (iii)이 성립하고, $\lambda|_H$는 $H$의 기약 지표이다. (4)의 (i)로 보아도 $d_\lambda = 1$은 홀수이므로 갈라질 수 없다.
:::

:::check[(4)에서 $\psi_1$과 $\psi_2$의 차원이 다를 수 있는가?]
없다. (4)의 (i)에 의해 둘 다 $d_\chi/2$이다. 바깥의 원소 $x$에 의한 켤레, 곧 $h$를 $x^{-1}hx$로 보내는 함수가 두 조각을 서로 옮기므로 $\psi_2(e) = \psi_1(e)$이다.
:::
