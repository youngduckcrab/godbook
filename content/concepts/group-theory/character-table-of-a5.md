---
title: A₅ 의 지표표
title_en: Character Table of A₅
aliases: [A5 의 지표표, 교대군 A₅ 의 지표표, A₅ 의 기약 지표, character table of A5, character table of the alternating group on five letters]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: "교대군 A₅ 의 기약 지표는 다섯이다. S₅ 의 기약 지표를 A₅ 로 제한하면 자명한 지표와 4차원, 5차원 지표는 기약으로 남고, 홀치환에서 0 인 6차원 지표는 서로 다른 두 3차원 기약 지표의 합으로 갈라진다. 두 3차원 지표는 길이 5 인 순환치환의 두 켤레류에서 값 (1 + √5)/2 와 (1 − √5)/2 를 맞바꾼다. 1 + 16 + 25 + 9 + 9 = 60 으로 이것이 전부이다."
requires: [set, finite-set, group, subgroup, field, integral-domain, complex-field, square-root-exists, symmetric-group, cycle-permutation, sign-of-a-permutation, alternating-group, conjugacy-class, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, linear-characters, character-of-inverse, restriction-of-characters, restriction-to-a-subgroup-of-index-two, conjugacy-classes-of-s5-and-a5, character-table-of-s5]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "14.1 Character Table of A5 (pp.66–68), Proposition 14.5 (pp.67–68)"
    checked: original
    note: "출처 14.1절(pp.66–68)이 이 항목과 같은 재료로 표를 만든다. S₅ 의 지표표에서 Resχ₁ = Resχ₂, Resχ₃ = Resχ₄, Resχ₆ = Resχ₇ 이 A₅ 의 기약 지표라 하고, 나머지 둘의 차원은 n₄² + n₅² = 60 − 1 − 16 − 25 = 18 의 정수해로 3, 3 이라 한다. 이어서 'it follows from Theorem 14.3' 이라 하며 ψ₄, ψ₅ 와의 내적이 0 이 아닐 수 있는 S₅ 의 기약 지표는 χ₅ 뿐이라 하는데, 그 근거로 쓰이는 것은 H 의 모든 기약 지표가 G 의 어떤 기약 지표의 제한에 나타난다는 Proposition 14.2 의 내용이다(이 사이트의 restriction-of-characters (2)). Corollary 14.4 로 Resχ₅ = ψ₄ + ψ₅ 를 얻고, ψ₁, ψ₂, ψ₃ 과의 직교로 a₁ = 0, a₂ = −1, a₃ + a₄ = 1 을 얻은 뒤, Proposition 14.5 로 값이 실수임을 보이고 a₃² + a₄² = 3 에서 a₃ = (1 ± √5)/2 를 얻는다(본문은 이 식을 'From ⟨χ₄, χ₄⟩ = 1' 이라 적는데 a₃, a₄ 는 ψ₄ 의 값이다). 두 해가 같은 지표의 집합을 준다고 하고 첫째 해를 택한다. 출처의 열의 차례는 1, (123), (12)(34), (12345), (13452) 이고, 이 항목의 열 𝒟₁, …, 𝒟₅ 와는 둘째와 셋째가 바뀌어 있다(출처의 (13452) 는 이 항목의 γ′ 이다). 출처의 ψ₁, …, ψ₅ 가 차례로 이 항목의 u_{A₅}, χ|_{A₅}, ψ|_{A₅}, η₁, η₂ 이고 값이 같다. 이 항목은 η 의 제한이 두 조각으로 갈라진다는 것을 restriction-to-a-subgroup-of-index-two (4)에서 바로 얻고, 두 조각의 값을 (12) 로 켤레를 취한 관계로 구한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, Example 3.15 (pp.41–42)"
    checked: original
    note: "출처 Example 3.15(p.41)는 A₅ 의 지표표를 열 Id, (123), (12)(34), (12345), (13245) 와 행 C, C3₊, C3₋, C4, C5 로 적는다. 출처의 (13245) 는 이 항목의 𝒟₅ 의 원소이고(conjugacy-classes-of-s5-and-a5 (4)), 출처의 C, C3₊, C3₋, C4, C5 가 차례로 이 항목의 u_{A₅}, η₁, η₂, χ|_{A₅}, ψ|_{A₅} 이며 값이 같다. 설명(p.42)은 C3₊ 를 정이십면체의 회전으로 얻고, C3₋ 를 'C3₊ twisted by the automorphism of A₅ given by conjugation by (12) inside S₅' 로 얻어 '(12345) and (13245) are interchanged' 라 한다. (4)의 η₂(g) = η₁(ρ⁻¹gρ) 가 같은 관계이다. 남은 둘의 차원은 제곱의 합으로 4, 5 라 하고, C4 를 다섯 점 위의 합이 0 인 함수의 공간으로, C5 를 정이십면체의 마주 보는 꼭짓점 쌍 위의 합이 0 인 함수의 공간으로 실현한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$S_5$, $A_5$, $\gamma = (1\ 2\ 3\ 4\ 5)$, $\gamma' = (1\ 3\ 4\ 5\ 2)$, $A_5$의 켤레류 $\mathcal{D}_1, \dots, \mathcal{D}_5$는 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 것이고, $S_5$의 기약 지표 $\chi$, $\eta$, $\psi$는 [[character-table-of-s5|S₅ 의 지표표]]의 것이다. 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], $\operatorname{sgn}$과 점마다의 곱은 [[linear-characters|1차원 지표]]의 것이고, 함수의 제한 $f|_{A_5}$는 [[restriction-of-characters|제한한 지표]]의 것이다. $\sqrt{5}$는 [[square-root-exists|제곱근의 존재]]의 것이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.
$$
\alpha = \frac{1 + \sqrt{5}}{2}, \quad \beta = \frac{1 - \sqrt{5}}{2}
$$
로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. ($S_5$의 기약 지표의 제한) $u_{S_5}|_{A_5} = \operatorname{sgn}|_{A_5} = u_{A_5}$, $(\operatorname{sgn}\chi)|_{A_5} = \chi|_{A_5}$, $(\operatorname{sgn}\psi)|_{A_5} = \psi|_{A_5}$이고, $\chi|_{A_5}, \psi|_{A_5} \in \operatorname{Irr}(A_5)$이다. $\eta|_{A_5} = \eta_1 + \eta_2$인 서로 다른 $\eta_1, \eta_2 \in \operatorname{Irr}(A_5)$가 있고, $\eta|_{A_5}$를 $\operatorname{Irr}(A_5)$의 두 원소의 합으로 쓰는 방법은 두 원소의 차례를 빼면 하나뿐이다. 그 두 원소 가운데 $\gamma$에서의 값이 $\alpha$인 것이 정확히 하나 있고, 이 항목에서 그것을 $\eta_1$, 다른 것을 $\eta_2$로 쓴다.
2. (수 $\alpha$, $\beta$) $\alpha$와 $\beta$는 서로 다른 실수이고 $\alpha + \beta = 1$, $\alpha\beta = -1$, $\alpha^2 + \beta^2 = 3$이다. 복소수 $a$가 $a^2 - a - 1 = 0$을 만족하는 것은 정확히 $a \in \{\alpha, \beta\}$일 때이다.
3. (기약 지표) 
   $$
   \begin{aligned}
   \operatorname{Irr}(A_5) = \{&u_{A_5},\ \chi|_{A_5},\ \psi|_{A_5}, \\
   &\eta_1,\ \eta_2\}
   \end{aligned}
   $$
   이고, 이 다섯은 서로 다르며 $d$는 차례로 $1$, $4$, $5$, $3$, $3$이다. $A_5$의 1차원 지표는 $u_{A_5}$뿐이다. 지표표의 값은 다음 두 표와 같고 모두 실수이다(괄호 안은 켤레류의 원소의 개수이고, 대표는 차례로 $i$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $\gamma$, $\gamma'$이다).

   | | $\mathcal{D}_1$ $(1)$ | $\mathcal{D}_2$ $(15)$ | $\mathcal{D}_3$ $(20)$ |
   |---|---|---|---|
   | $u_{A_5}$ | $1$ | $1$ | $1$ |
   | $\chi\vert_{A_5}$ | $4$ | $0$ | $1$ |
   | $\psi\vert_{A_5}$ | $5$ | $1$ | $-1$ |
   | $\eta_1$ | $3$ | $-1$ | $0$ |
   | $\eta_2$ | $3$ | $-1$ | $0$ |

   | | $\mathcal{D}_4$ $(12)$ | $\mathcal{D}_5$ $(12)$ |
   |---|---|---|
   | $u_{A_5}$ | $1$ | $1$ |
   | $\chi\vert_{A_5}$ | $-1$ | $-1$ |
   | $\psi\vert_{A_5}$ | $0$ | $0$ |
   | $\eta_1$ | $\alpha$ | $\beta$ |
   | $\eta_2$ | $\beta$ | $\alpha$ |
4. (홀치환으로 켤레를 취하면) 모든 홀치환 $\rho \in S_5$와 모든 $g \in A_5$에서 $\eta_2(g) = \eta_1(\rho^{-1}g\rho)$이고 $\eta_1(g) = \eta_2(\rho^{-1}g\rho)$이다. 또
   $$
   \begin{aligned}
   \eta_1(\gamma) &= \eta_1(\gamma^4) = \alpha, \\
   \eta_1(\gamma^2) &= \eta_1(\gamma^3) = \beta
   \end{aligned}
   $$
   이고 $\eta_2$에서는 $\alpha$와 $\beta$가 맞바뀐다.
:::

:::english
Let $S_5$, $A_5$, $\gamma = (1\ 2\ 3\ 4\ 5)$, $\gamma' = (1\ 3\ 4\ 5\ 2)$ and the classes $\mathcal{D}_1, \dots, \mathcal{D}_5$ of $A_5$ be those of the entry on the conjugacy classes of $S_5$ and $A_5$, and let $\chi$, $\eta$, $\psi$ be the irreducible characters of $S_5$ from the entry on its character table; characters, $u_G$, the inner product, $\operatorname{Irr}(G)$, $d_\chi$, $\operatorname{sgn}$ and restrictions $f|_{A_5}$ are those of the corresponding entries. Put $\alpha = (1 + \sqrt{5})/2$ and $\beta = (1 - \sqrt{5})/2$. These names are used in this entry and in entries citing it.

1. (Restricting irreducible characters of $S_5$) $u_{S_5}|_{A_5} = \operatorname{sgn}|_{A_5} = u_{A_5}$, $(\operatorname{sgn}\chi)|_{A_5} = \chi|_{A_5}$, $(\operatorname{sgn}\psi)|_{A_5} = \psi|_{A_5}$, and $\chi|_{A_5}, \psi|_{A_5} \in \operatorname{Irr}(A_5)$. There are distinct $\eta_1, \eta_2 \in \operatorname{Irr}(A_5)$ with $\eta|_{A_5} = \eta_1 + \eta_2$, and up to order this is the only way to write $\eta|_{A_5}$ as a sum of two elements of $\operatorname{Irr}(A_5)$; exactly one of the two takes the value $\alpha$ at $\gamma$, and we call it $\eta_1$ and the other $\eta_2$.
2. (The numbers $\alpha$, $\beta$) $\alpha \ne \beta$ are real, $\alpha + \beta = 1$, $\alpha\beta = -1$, $\alpha^2 + \beta^2 = 3$, and a complex number $a$ satisfies $a^2 - a - 1 = 0$ exactly when $a \in \{\alpha, \beta\}$.
3. (Irreducible characters) $\operatorname{Irr}(A_5) = \{u_{A_5}, \chi|_{A_5}, \psi|_{A_5}, \eta_1, \eta_2\}$; these five are distinct with $d$ equal to $1, 4, 5, 3, 3$; the only one-dimensional character is $u_{A_5}$. On $\mathcal{D}_1, \dots, \mathcal{D}_5$ (representatives $i$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $\gamma$, $\gamma'$; sizes $1, 15, 20, 12, 12$) the rows are $u_{A_5}$: $(1, 1, 1, 1, 1)$; $\chi|_{A_5}$: $(4, 0, 1, -1, -1)$; $\psi|_{A_5}$: $(5, 1, -1, 0, 0)$; $\eta_1$: $(3, -1, 0, \alpha, \beta)$; $\eta_2$: $(3, -1, 0, \beta, \alpha)$. All values are real.
4. (Conjugating by an odd permutation) For every odd $\rho \in S_5$ and $g \in A_5$, $\eta_2(g) = \eta_1(\rho^{-1}g\rho)$ and $\eta_1(g) = \eta_2(\rho^{-1}g\rho)$. Moreover $\eta_1(\gamma) = \eta_1(\gamma^4) = \alpha$ and $\eta_1(\gamma^2) = \eta_1(\gamma^3) = \beta$, with $\alpha$ and $\beta$ swapped for $\eta_2$.
:::

## 직관

$S_5$의 기약 지표 일곱을 $A_5$로 제한해 봅니다. 부호를 곱해도 $A_5$ 위의 값은 바뀌지 않으므로 일곱은 짝을 지어 넷으로 줄어듭니다. 홀치환 가운데 어딘가에서 $0$이 아닌 값을 갖는 지표는 제한해도 기약으로 남으므로 자명한 지표, $4$차원, $5$차원 지표를 얻습니다. 홀치환에서 모두 $0$인 $6$차원 지표 $\eta$만은 기약으로 남지 못하고 $3$차원 둘로 갈라집니다.

두 $3$차원 지표는 서로를 "$(1\ 2)$로 켤레를 취한 것"입니다. $(1\ 2)$로 켤레를 취하면 $A_5$의 켤레류 가운데 길이 $5$인 순환치환의 두 켤레류만 맞바뀌므로, 두 지표는 다른 켤레류에서는 값이 같고 그 두 켤레류에서 값을 맞바꿉니다. 그 두 값을 $a$, $b$라 하면 합은 $\eta(\gamma) = 1$이고, 두 값이 실수라는 것과 기약 지표의 노름이 $1$이라는 것이 $a^2 + b^2 = 3$을 줍니다. 그래서 $a$와 $b$는 $t^2 - t - 1 = 0$의 두 근, 곧 황금비 $(1 + \sqrt{5})/2$와 그 짝입니다.

## 증명

:::idea
(1)은 [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]을 $S_5$의 일곱 기약 지표에 쓰는 것입니다. 두 조각의 값은 그 항목의 (4)의 켤레 관계와 [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (4)로 정하고, 마지막 두 값은 실수성과 노름으로 정합니다.
:::

:::hint
- 기약 지표 $\chi$를 지수가 $2$인 부분군으로 제한한 것이 기약인 것은 $\chi$가 그 부분군 밖의 어딘가에서 $0$이 아닐 때입니다.
- 역원과 켤레인 원소에서 지표의 값은 실수입니다([[character-of-inverse|역원에서의 지표의 값]]의 (4)의 (i)).
:::

:::proof
[[alternating-group|교대군]]의 (2)에 의해 $[S_5 : A_5] = 2$이므로 [[restriction-to-a-subgroup-of-index-two|왼쪽 잉여류가 둘인 부분군으로의 제한]]을 $G = S_5$, $H = A_5$로 쓴다. $A_5$는 짝치환 전체이므로 그 항목의 $\varepsilon_{A_5}$는 짝치환에서 $1$, 홀치환에서 $-1$인 함수, 곧 $\operatorname{sgn}$이다. 지표의 값은 [[character-of-a-representation|표현의 지표]]의 (2)에 의해 켤레류 위에서 상수이므로 대표에서 읽는다. [[conjugacy-classes-of-s5-and-a5|S₅ 와 A₅ 의 켤레류]]의 (3)에 의해 $\mathcal{D}_1 = \mathcal{C}_1$, $\mathcal{D}_2 = \mathcal{C}_3$, $\mathcal{D}_3 = \mathcal{C}_4$이고 $\gamma, \gamma' \in \mathcal{C}_7$이므로, $S_5$의 지표의 제한의 값은 [[character-table-of-s5|S₅ 의 지표표]]의 (3)의 표의 첫째, 셋째, 넷째, 일곱째 열에서 읽는다.

**1의 증명.** *네 짝.* 그 항목의 (2)에 의해 $\operatorname{Irr}(S_5)$의 모든 원소 $\xi$에서 $(\operatorname{sgn}\xi)|_{A_5} = \xi|_{A_5}$이다. 특히 $\operatorname{sgn}|_{A_5} = (\operatorname{sgn}u_{S_5})|_{A_5} = u_{S_5}|_{A_5}$이고, 이것은 모든 값이 $1$인 함수 $u_{A_5}$이다.

*기약으로 남는 둘.* S₅ 의 지표표의 (4)에 의해 $\chi((1\ 2)) = 2 \ne 0$, $\psi((1\ 2)) = 1 \ne 0$이고 $(1\ 2) \notin A_5$이다. 그 항목의 (3)의 (iii)에서 (i)로 $\chi|_{A_5}, \psi|_{A_5} \in \operatorname{Irr}(A_5)$이다. 값은 $\chi|_{A_5}$가 $4$, $0$, $1$, $-1$, $-1$이고 $\psi|_{A_5}$가 $5$, $1$, $-1$, $0$, $0$이다.

*갈라지는 하나.* S₅ 의 지표표의 (4)에 의해 $\eta$는 모든 홀치환에서 $0$이므로 $\operatorname{sgn}\eta = \eta$이다. 그 항목의 (4)에 의해 $\eta|_{A_5} = \theta_1 + \theta_2$인 서로 다른 $\theta_1, \theta_2 \in \operatorname{Irr}(A_5)$가 있고, 그 (4)의 (iii)에 의해 이런 쓰기는 차례를 빼면 하나뿐이며, 그 (4)의 (i)에 의해 $d_{\theta_1} = d_{\theta_2} = 6/2 = 3$이다. $\theta_1$, $\theta_2$ 가운데 $\gamma$에서의 값이 $\alpha$인 것이 정확히 하나라는 것은 3의 증명에서 보인다.

**2의 증명.** 제곱근의 존재의 (1)에 의해 $\sqrt{5}$는 $0 < \sqrt{5}$이고 $\sqrt{5}\sqrt{5} = 5$인 실수이다. 따라서 $\alpha - \beta = \sqrt{5} \ne 0$이고, $\alpha + \beta = 1$, $\alpha\beta = (1 - 5)/4 = -1$, $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 3$이다. 복소수 $a$에서
$$
\begin{aligned}
&(a - \alpha)(a - \beta) \\
&\quad = a^2 - (\alpha + \beta)a + \alpha\beta \\
&\quad = a^2 - a - 1
\end{aligned}
$$
이다. 복소수체는 체이고 [[field|체]]의 (3)에 의해 정역이므로 곱이 $0$인 것은 정확히 한 인수가 $0$일 때이고, 이것으로 둘째 문장이 따른다.

**3의 증명.** *두 조각의 값.* 1의 증명의 $\theta_1$, $\theta_2$에 그 항목의 (4)의 (ii)를 $x = (1\ 2)$에 쓰면, $(1\ 2)^{-1} = (1\ 2)$이므로 모든 $h \in A_5$에서 $\theta_2(h) = \theta_1((1\ 2)h(1\ 2))$, $\theta_1(h) = \theta_2((1\ 2)h(1\ 2))$이다. S₅ 와 A₅ 의 켤레류의 (4)의 (i)에 의해 $h \in \mathcal{D}_2$이면 $(1\ 2)h(1\ 2) \in \mathcal{D}_2$이고, $\theta_1$은 $\mathcal{D}_2$ 위에서 상수이므로 $\theta_2(h) = \theta_1(h)$이다. $\mathcal{D}_3$에서도 같다. $\theta_1 + \theta_2 = \eta|_{A_5}$의 값이 $\mathcal{D}_2$, $\mathcal{D}_3$에서 $-2$, $0$이므로 $\theta_1$과 $\theta_2$의 값은 $\mathcal{D}_2$에서 $-1$, $\mathcal{D}_3$에서 $0$이다. 기약 지표 전체의 (4)에 의해 $i$에서의 값은 $3$이다.

S₅ 와 A₅ 의 켤레류의 (3)에 의해 $(1\ 2)\gamma(1\ 2) = \gamma'$이고 $(1\ 2)\gamma'(1\ 2) = \gamma$이다. $a = \theta_1(\gamma)$, $b = \theta_1(\gamma')$로 두면 $\theta_2(\gamma) = b$, $\theta_2(\gamma') = a$이고, $\theta_1 + \theta_2$의 $\gamma$에서의 값이 $\eta(\gamma) = 1$이므로 $a + b = 1$이다.

*실수.* S₅ 와 A₅ 의 켤레류의 (5)에 의해 $\gamma^{-1} \in \operatorname{cl}_{A_5}(\gamma)$, $\gamma'^{-1} \in \operatorname{cl}_{A_5}(\gamma')$이므로 [[character-of-inverse|역원에서의 지표의 값]]의 (4)의 (i)에 의해 $a$와 $b$는 실수이다.

*노름.* 기약 지표 전체의 (1)에 의해 $\langle \theta_1, \theta_1 \rangle_{A_5} = 1$이다. [[class-function|류함수와 그 내적]]의 (5)로 원소의 개수 $1$, $15$, $20$, $12$, $12$를 써서 계산하면, $a$, $b$가 실수이므로
$$
\begin{aligned}
1 &= \tfrac{1}{60}(9 + 15 \cdot 1 + 20 \cdot 0 \\
&\qquad + 12a^2 + 12b^2)
\end{aligned}
$$
이고 $a^2 + b^2 = 3$이다. $b = 1 - a$를 넣으면 $2a^2 - 2a + 1 = 3$, 곧 $a^2 - a - 1 = 0$이다. (2)에 의해 $a \in \{\alpha, \beta\}$이고 $b = 1 - a$는 나머지 하나이다. $\alpha \ne \beta$이므로 $\theta_1$, $\theta_2$ 가운데 $\gamma$에서의 값이 $\alpha$인 것은 정확히 하나이고, 이것으로 (1)의 마지막 문장이 성립한다. 그것을 $\eta_1$이라 하면 $\eta_1(\gamma) = \alpha$, $\eta_1(\gamma') = 1 - \alpha = \beta$이고 $\eta_2(\gamma) = \beta$, $\eta_2(\gamma') = \alpha$이다.

*전부이다.* 다섯 지표는 $d$가 $1$, $4$, $5$, $3$, $3$이어서 앞의 셋은 서로 다르고 $\eta_1$, $\eta_2$와 다르며, $\eta_1 \ne \eta_2$이다. S₅ 와 A₅ 의 켤레류의 (2)에 의해 $|A_5| = 60$이고 $1 + 16 + 25 + 9 + 9 = 60$이므로 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 이 다섯이 $\operatorname{Irr}(A_5)$ 전체이다. [[linear-characters|1차원 지표]]의 (3)에 의해 $A_5$의 1차원 지표는 $d = 1$인 $u_{A_5}$뿐이다. 표의 값은 위에서 구한 것이고, $\alpha$, $\beta$는 실수이므로 모두 실수이다.

**4의 증명.** 그 항목의 (4)의 (ii)는 1의 증명의 두 조각 $\eta_1$, $\eta_2$와 모든 $x \in S_5 - A_5$에서 성립하고, $S_5 - A_5$는 홀치환 전체이다. 이것이 첫 문장이다. S₅ 와 A₅ 의 켤레류의 (6)에 의해 $\gamma, \gamma^4 \in \mathcal{D}_4$, $\gamma^2, \gamma^3 \in \mathcal{D}_5$이므로 표에서 값을 읽는다. $\blacksquare$
:::
