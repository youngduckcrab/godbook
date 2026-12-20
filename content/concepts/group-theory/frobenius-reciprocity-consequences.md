---
title: 상호법칙의 따름정리
title_en: Consequences of Frobenius Reciprocity
aliases: [프로베니우스 상호법칙의 따름정리, 아벨 부분군과 기약 표현의 차원, consequences of Frobenius reciprocity]
kind: corollary
field: group-theory
msc: ["20C15"]
level: undergrad
summary: "H 가 G 의 부분군이면 G 의 모든 기약 지표 χ 는 H 로 제한했을 때 어떤 기약 지표 θ 를 품고, 그 θ 를 유도한 지표의 전개에 χ 가 나온다. W 를 유도한 표현에 χ 가 m_χ 번 들어 있으면 m_χ d_χ 의 합은 [G : H]·dim W 이다. 따라서 A 가 아벨 부분군이면 G 의 모든 기약 표현의 차원은 [G : A] 이하이다."
requires: [subgroup, lagrange-theorem, group, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, representation-of-a-group, representation-examples, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, irreducible-representations-of-abelian-groups, induced-representation, dimension-of-induced-representation, character-of-induced-representation, frobenius-reciprocity, dihedral-group, character-table-of-dihedral-groups, quaternion-group, alternating-group, character-table-of-s4, character-table-of-a4, linear-characters-and-commutator-subgroup, characters-of-finite-abelian-groups]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장, Proposition 12.3 과 증명, Corollary 12.4 (p.56–57); 17장, Example 17.4 (p.80–81); 18장, Example 18.2 (p.84); 19장, Exercise 19.3 (p.88)"
    checked: original
    note: "출처 Proposition 12.3(p.56)은 A 가 G 의 아벨 부분군이면 모든 기약 표현의 차원 n_i 가 |G|/|A| 이하라고 진술한다. 증명(p.56–57)은 기약 표현을 A 로 제한한 표현의 1차원 불변 부분공간 ⟨v⟩ 를 잡고, V 가 잉여류의 대표 g_i 에서의 ρ(g_i)v 로 생성된다는 것으로 차원을 어림한다. 이 항목의 (3)은 같은 결론을 상호법칙과 유도 표현의 차원으로 얻고 대표를 쓰지 않는다. Corollary 12.4(p.57)는 이면체군의 기약 표현의 차원이 1 이거나 2 라는 것이다. 이 항목의 예 '이면체군과 사원수군'이 그것을 (3)으로 다시 얻는다. Exercise 19.3 의 (2)(p.88)는 상호법칙을 ⟨W, Res_H^G V⟩_H = ⟨Ind_H^G W, V⟩_G 의 꼴로 보이게 한다. 이 항목의 (1)의 마지막 등식은 그 등식을 기약 지표에 쓴 것이다. 출처 Example 17.4(p.80–81)는 자명한 부분군의 1차원 표현을 유도한 표현이 정칙 표현이라고 적고, Example 18.2(p.84)는 그 지표를 계산한다. 예시 'H = {e} 이면 차원의 제곱의 합이 다시 나온다'와 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.11절 Examples (p.57)"
    checked: original
    note: "출처 4.11 은 S₃ 의 ℤ₂, ℤ₃ 과 S₄ 의 S₃ 에서 유도한 표현을 기약 표현의 직합으로 적고, 첫째 예에 'Using the Frobenius reciprocity, we obtain' 이라고 쓴다. 그 분해들은 모두 이 항목의 (2)의 차원 셈과 맞는다. 예를 들어 S₄ 의 S₃ 에서 2차원 표현을 유도한 것은 C² ⊕ C³₋ ⊕ C³₊ 이고 2 · 4 = 2 + 3 + 3 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며 $H$는 $G$의 [[subgroup|부분군]]이다. $[G : H]$는 [[lagrange-theorem|라그랑주 정리]]의 것이고, 표현과 그 차원은 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다(군 $H$에서는 그 항목들을 $H$에 쓴 것). 유도 표현 $(\operatorname{Ind}_H^G W, \widetilde{\sigma})$와 함수를 유도한 $\operatorname{Ind}_H^G f$는 [[induced-representation|유도 표현]]과 [[character-of-induced-representation|유도 표현의 지표]]의 것이고, 제한한 함수 $\psi|_H$는 [[frobenius-reciprocity|프로베니우스 상호법칙]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

다음이 성립한다.

1. (기약 지표의 제한) $\chi \in \operatorname{Irr}(G)$라 하자. 모든 $\theta \in \operatorname{Irr}(H)$에서 $\langle \chi|_H, \theta \rangle_H = \iota(n_\theta)$인 $0$ 이상인 정수 $n_\theta$가 있고
   $$
   \chi|_H = \sum_{\theta \in \operatorname{Irr}(H)} \langle \chi|_H, \theta \rangle_H\, \theta
   $$
   이다. $\langle \chi|_H, \theta \rangle_H \ne 0$인 $\theta \in \operatorname{Irr}(H)$가 있고, 그런 모든 $\theta$에서 $\langle \operatorname{Ind}_H^G \theta, \chi \rangle_G = \langle \chi|_H, \theta \rangle_H \ne 0$이다.
2. (차원의 셈) $(W, \sigma)$가 $H$의 표현이고, $\chi \in \operatorname{Irr}(G)$마다 $\langle \chi_{\operatorname{Ind}_H^G W}, \chi \rangle_G = \iota(m_\chi)$인 $0$ 이상인 정수를 $m_\chi$라 하자. 그러면
   $$
   \begin{aligned}
   &\sum_{\chi \in \operatorname{Irr}(G)} m_\chi\, d_\chi \\
   &\quad = [G : H] \cdot \dim_{\mathbb{C}} W
   \end{aligned}
   $$
   이다. 특히 $m_\chi \ge 1$이면 $d_\chi \le [G : H] \cdot \dim_{\mathbb{C}} W$이다.
3. (아벨 부분군) $A$가 $G$의 부분군이고 [[group|아벨군]]이면, 모든 $\chi \in \operatorname{Irr}(G)$에서 $d_\chi \le [G : A]$이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup. $[G : H]$, representations, irreducible representations, characters $\chi_V$, $\langle \cdot, \cdot \rangle_G$, $\operatorname{Irr}(G)$ and $d_\chi$ (and the same for $H$), the induced representation and induced functions, and restrictions $\psi|_H$ are those of the corresponding entries. Real numbers in complex positions follow convention (3) of the entry on the complex field.

1. (Restriction of an irreducible character) Let $\chi \in \operatorname{Irr}(G)$. For every $\theta \in \operatorname{Irr}(H)$ there is an integer $n_\theta \ge 0$ with $\langle \chi|_H, \theta \rangle_H = \iota(n_\theta)$, and
   $$
   \chi|_H = \sum_{\theta \in \operatorname{Irr}(H)} \langle \chi|_H, \theta \rangle_H\, \theta.
   $$
   There is $\theta \in \operatorname{Irr}(H)$ with $\langle \chi|_H, \theta \rangle_H \ne 0$, and for every such $\theta$, $\langle \operatorname{Ind}_H^G \theta, \chi \rangle_G = \langle \chi|_H, \theta \rangle_H \ne 0$.
2. (Counting dimensions) Let $(W, \sigma)$ be a representation of $H$, and for $\chi \in \operatorname{Irr}(G)$ let $m_\chi \ge 0$ be the integer with $\langle \chi_{\operatorname{Ind}_H^G W}, \chi \rangle_G = \iota(m_\chi)$. Then
   $$
   \begin{aligned}
   &\sum_{\chi \in \operatorname{Irr}(G)} m_\chi\, d_\chi \\
   &\quad = [G : H] \cdot \dim_{\mathbb{C}} W.
   \end{aligned}
   $$
   In particular, if $m_\chi \ge 1$ then $d_\chi \le [G : H] \cdot \dim_{\mathbb{C}} W$.
3. (Abelian subgroups) If $A$ is an abelian subgroup of $G$, then $d_\chi \le [G : A]$ for every $\chi \in \operatorname{Irr}(G)$.
:::

## 직관

기약 표현 $U$를 부분군 $H$로 제한하면 기약이 아닐 수 있지만, 영공간이 아니므로 $H$의 기약 표현 $W$ 하나는 반드시 들어 있습니다. 상호법칙은 "$W$가 $U$의 제한에 들어 있는 개수"와 "$U$가 $W$를 유도한 표현에 들어 있는 개수"가 같다고 말하므로, $U$는 $W$를 유도한 표현 안에 들어 있습니다((1)). 그런데 유도 표현의 차원은 $[G : H] \cdot \dim W$로 정확히 알려져 있으니, 그 안에 들어 있는 $U$의 차원도 그 이하입니다((2)).

부분군 $A$가 아벨군이면 그 기약 표현은 모두 $1$차원이므로, $G$의 모든 기약 표현은 $1$차원 표현을 유도한 $[G : A]$차원 표현 안에 들어갑니다((3)). 아벨 부분군이 클수록 $[G : A]$가 작아져 기약 표현의 차원의 어림이 좋아집니다.

## 증명

:::idea
(1)은 기약 지표 전체의 (5)의 전개를 군 $H$와 제한한 표현에 쓰고, 항등원에서의 값이 $0$이 아니라는 것으로 계수 하나가 $0$이 아님을 봅니다. 나머지는 상호법칙의 (3)의 (ii)입니다. (2)는 유도 표현의 지표를 전개해 항등원에 넣는 것이고, (3)은 (1)과 (2)를 아벨군의 $1$차원 기약 표현에 쓰는 것입니다.
:::

:::hint
(2)에서 두 쪽의 수는 모두 정수입니다. 복소수의 등식 $\iota(a) = \sum \iota(m_\chi)\iota(d_\chi)$를 정수의 등식으로 바꾸려면 $\iota$가 단사인 환 준동형이라는 것을 씁니다.
:::

:::proof
아래에서 "합의 ($m$)"은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($m$)을 가리킨다.

**1의 증명.** $\chi \in \operatorname{Irr}(G)$이므로 $\chi = \chi_U$인 $G$의 기약 표현 $(U, \tau)$가 있다. [[representation-examples|표현의 예]]의 (5)의 (i)에 의해 $(U, \tau|_H)$는 $H$의 표현이고, [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (3)의 (i)에 의해 그 지표는 $\chi|_H$이다. [[irreducible-characters|기약 지표 전체]]의 (5)를 군 $H$와 이 표현에 쓰면 $\chi|_H = \sum_{\theta \in \operatorname{Irr}(H)} \langle \chi|_H, \theta \rangle_H\, \theta$이고, 각 $\langle \chi|_H, \theta \rangle_H$는 $0$ 이상인 정수 $n_\theta$의 $\iota(n_\theta)$이다.

기약 표현의 정의에 의해 $U \ne \{0_U\}$이므로 $d_\chi = \dim_{\mathbb{C}} U \ge 1$이고, $\chi|_H(e) = \chi(e) = \iota(d_\chi) \ne 0$이다. 모든 $\theta$에서 $\langle \chi|_H, \theta \rangle_H = 0$이면 위의 전개에 의해 $\chi|_H$의 모든 값이 $0$이 되어 이것과 어긋난다(합의 (4)의 (iii)). 따라서 $\langle \chi|_H, \theta \rangle_H \ne 0$인 $\theta$가 있다.

그런 $\theta$를 생각하자. $\theta = \chi_W$인 $H$의 기약 표현 $(W, \sigma)$가 있다. 상호법칙의 (3)의 (ii)를 이 $W$와 $(U, \tau)$에 쓰고 [[character-of-induced-representation|유도 표현의 지표]]의 (5)를 쓰면
$$
\begin{aligned}
\langle \operatorname{Ind}_H^G \theta, \chi \rangle_G &= \langle \theta, \chi|_H \rangle_H \\
&= \overline{\langle \chi|_H, \theta \rangle_H} = \overline{\iota(n_\theta)}
\end{aligned}
$$
이고, 이것은 $\iota(n_\theta)$와 같다([[complex-conjugate|켤레복소수]]: 실수인 복소수의 켤레는 자기 자신이다). 이것은 $0$이 아니다.

**2의 증명.** 유도 표현의 지표의 (5)와 기약 지표 전체의 (5)에 의해
$$
\chi_{\operatorname{Ind}_H^G W} = \sum_{\chi \in \operatorname{Irr}(G)} \iota(m_\chi)\, \chi
$$
이다. 두 쪽의 $e$에서의 값을 보면, [[character-of-a-representation|표현의 지표]]의 (1)과 [[dimension-of-induced-representation|유도 표현의 차원]]의 (4)에 의해 왼쪽은 $\iota([G : H] \cdot \dim_{\mathbb{C}} W)$이고, 오른쪽은 $\chi(e) = \iota(d_\chi)$이므로 $\sum_{\chi} \iota(m_\chi)\iota(d_\chi)$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사인 환 준동형이므로, 합의 (5)의 (i)에 의해 오른쪽은 $\iota\bigl(\sum_{\chi} m_\chi d_\chi\bigr)$이고 정수의 등식
$$
\sum_{\chi \in \operatorname{Irr}(G)} m_\chi\, d_\chi = [G : H] \cdot \dim_{\mathbb{C}} W
$$
이 나온다. $\chi_0 \in \operatorname{Irr}(G)$이고 $m_{\chi_0} \ge 1$이면, 합의 (7)의 (ii)로 왼쪽을 $\{\chi_0\}$과 나머지로 나누면 나머지의 항은 모두 $0$ 이상이므로 왼쪽은 $m_{\chi_0} d_{\chi_0}$ 이상이고, 이것은 $d_{\chi_0}$ 이상이다.

**3의 증명.** $\chi \in \operatorname{Irr}(G)$라 하자. (1)을 $H = A$에 쓰면 $\langle \operatorname{Ind}_A^G \theta, \chi \rangle_G \ne 0$인 $\theta \in \operatorname{Irr}(A)$가 있다. $\theta = \chi_W$인 $A$의 기약 표현 $(W, \sigma)$를 생각하면, $A$가 아벨군이므로 [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (2)에 의해 $\dim_{\mathbb{C}} W = 1$이다. 유도 표현의 지표의 (5)에 의해 $\langle \chi_{\operatorname{Ind}_A^G W}, \chi \rangle_G = \langle \operatorname{Ind}_A^G \theta, \chi \rangle_G \ne 0$이므로 (2)의 $m_\chi$는 $1$ 이상이고, (2)에 의해 $d_\chi \le [G : A] \cdot 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[이면체군과 사원수군]
$n \ge 3$이면 이면체군 $D_n$의 회전 전체 $\langle r \rangle$은 순환군이므로 아벨군이고, [[dihedral-group|이면체군]]의 (4)에 의해 $[D_n : \langle r \rangle] = 2n/n = 2$입니다. (3)에 의해 $D_n$의 기약 표현은 모두 $2$차원 이하입니다. 이것은 [[character-table-of-dihedral-groups|이면체군의 지표표]]의 (5)가 기약 지표를 모두 찾아서 얻은 결론과 같습니다. [[quaternion-group|사원수군]] $Q_8$에서도 $\langle a \rangle$는 원소가 넷인 순환군이고 $[Q_8 : \langle a \rangle] = 2$이므로 기약 표현은 모두 $2$차원 이하입니다.
:::

:::example[H = {e} 이면 차원의 제곱의 합이 다시 나온다]
$H = \{e\}$이고 $W = \mathbb{C}^1$이 그 자명한 표현이라 합시다. [[frobenius-reciprocity|프로베니우스 상호법칙]]의 (3)의 (iii)에 의해 $m_\chi$는 $\chi$의 기약 표현을 $\{e\}$로 제한한 표현에서 자명한 표현의 기약 성분의 개수이고, 제한한 표현은 $d_\chi$차원 자명한 표현이므로 $m_\chi = d_\chi$입니다. 그러면 (2)는 $\sum_{\chi} d_\chi^2 = [G : \{e\}] = |G|$가 되어, [[regular-representation-decomposition|정칙 표현의 분해]]의 (2)를 다시 얻습니다.
:::

:::example[S₄ 에서 A₄ 의 1차원 지표를 유도할 때의 셈]
[[frobenius-reciprocity|프로베니우스 상호법칙]]의 예 'S₄ 의 A₄ 에서 1차원 지표를 유도하기'에서 $\operatorname{Ind}_{A_4}^{S_4} \lambda = \xi$였습니다. (2)로 맞춰 보면 $m_\xi = 1$, 나머지 $m_\chi = 0$이고 $1 \cdot 2 = [S_4 : A_4] \cdot 1 = 2$입니다. 거꾸로 (2)를 먼저 보면, 합이 $2$이므로 유도 표현에는 $2$차원 기약 표현 하나가 들어 있거나 $1$차원 기약 표현 두 개가 들어 있어야 합니다.
:::

:::counterexample[A 가 아벨군이 아니면 (3)의 어림이 깨질 수 있다]
$G = S_4$, $A = A_4$이면 $[S_4 : A_4] = 2$이지만 $S_4$에는 $d_\chi = 3$인 기약 지표 $\chi$가 있습니다([[character-table-of-s4|S₄ 의 지표표]]의 (3)). $A_4$는 아벨군이 아닙니다. [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (5)에 의해 $A_4$의 1차원 지표는 셋뿐인데, 아벨군이라면 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 $|A_4| = 12$개여야 하기 때문입니다. (3)의 증명에서 아벨군이 쓰이는 곳은 $\theta$의 차원이 $1$이라는 단계이고, [[character-table-of-a4|A₄ 의 지표표]]에 의해 $A_4$에는 $3$차원 기약 표현이 있습니다.
:::

## 확인 질문

:::check[(1)에서 $H = G$이면 무엇을 말하는가?]
$\chi|_G = \chi$이고 [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $\langle \chi, \theta \rangle_G$는 $\theta = \chi$일 때만 $0$이 아닙니다. 그래서 (1)의 $\theta$는 $\chi$ 자신뿐이고, $\operatorname{Ind}_G^G \chi = \chi$([[character-of-induced-representation|유도 표현의 지표]]의 (4)의 (iv))와 맞습니다.
:::

:::check[(3)에서 $A = \{e\}$로 두면 무엇이 나오는가?]
$d_\chi \le |G|$가 나옵니다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (5)의 $d_\chi^2 \le |G|$보다 약한 어림입니다. 아벨 부분군이 클수록 (3)이 더 많은 것을 말합니다.
:::
