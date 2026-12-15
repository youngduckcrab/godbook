---
title: S₄ 의 지표표
title_en: Character Table of S₄
aliases: [S4 의 지표표, 대칭군 S₄ 의 지표표, S₄ 의 기약 지표, S₄ 의 2차원 기약 표현, character table of S4, character table of the symmetric group on four letters]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: 네 문자의 대칭군 S₄ 의 켤레류는 순환형에 따라 다섯이다. 기약 지표는 자명한 지표, 부호, 순열 지표에서 자명한 지표를 뺀 3차원 지표, 거기에 부호를 곱한 3차원 지표, 그리고 {1, 2, 3, 4} 를 두 쌍으로 나누는 세 방법 위의 작용이 주는 전사 준동형 S₄ → S₃ 로 S₃ 의 2차원 기약 지표를 끌어올린 것이다. 이 준동형의 핵은 항등치환과 두 쌍을 동시에 바꾸는 세 치환으로 이루어진 원소 넷인 부분군이다. 1 + 1 + 9 + 9 + 4 = 24 로 이것이 전부이다.
requires: [set, finite-set, number-of-elements-is-unique, subset-of-finite-set, injective-surjective-bijective, group, group-homomorphism, homomorphism-kernel-and-image, order-of-an-element, complex-field, symmetric-group, order-of-symmetric-group, cycle-permutation, disjoint-cycles-commute, conjugacy-classes-of-symmetric-group, alternating-group, conjugacy-class, group-action, stabilizer-and-fixed-points, permutation-representation, permutation-representation-splits, character-of-permutation-representation, representation-of-a-group, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, irreducibility-criterion, regular-representation-decomposition, column-orthogonality, linear-characters, linear-characters-and-commutator-subgroup, lifting-representations-from-quotient, twisting-by-a-linear-character, orbit-counting-by-characters, doubly-transitive-actions, character-table-of-s3, character-table-of-a4]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.2절 Character Table of Some Groups, Example 12.10 (pp.59–60); 19장 Fröbenius Reciprocity, Exercise 19.7 (pp.89–90)"
    checked: original
    note: "출처 Example 12.10(pp.59–60)은 S₄ 의 1차원 표현이 자명한 표현과 부호 표현이라 하고, Example 2.16 의 순열 표현에서 합이 0 인 부분공간 V 를 'an n − 1 dimensional irreducible representation of S_n' 이라 다시 쓴 뒤, 기저 e₁ − e₂, e₂ − e₃, e₃ − e₄ 에 관한 (12), (12)(34), (123), (1234) 의 행렬을 적어 χ₃ 의 값 1, −1, 0, −1 을 계산한다. χ₄ = χ₃·χ₂ 를 'Perm ⊗ sgn' 에 대응시키고 ⟨χ₄, χ₄⟩ = 1 로 기약임을 확인하며, χ₅ 는 직교 관계로 구한다. 표의 열은 1, (12), (12)(34), (123), (1234) 와 크기 1, 6, 3, 8, 6 이다. 이어서 χ₅ 가 S₄/V₄ ≅ S₃ 의 2차원 기약 표현에 대응한다고 하고, S₄ 가 X = {x₁ = {1, 2} ⊔ {3, 4}, x₂ = {1, 3} ⊔ {2, 4}, x₃ = {1, 4} ⊔ {2, 3}} 에 작용하며 \"It's a transitive action with kernel V4\" 라고 적는다. Exercise 19.7(pp.89–90)은 같은 표를 다시 적고 S₃ 의 2차원 지표를 S₄ 로 유도한 지표가 χ₃ + χ₄ + χ₅ 임을 계산하게 한다. 이 항목의 Π 가 출처의 X 이고, 이 항목의 V 가 출처의 V₄ 이다(출처의 V 는 위의 합이 0 인 부분공간이다). (2)는 그 작용이 정하는 준동형이 전사이고 핵이 V 임을 보이며, (3)은 χ₅ 를 직교 관계로 풀지 않고 S₃ 의 2차원 기약 지표를 끌어올려 얻는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 4번 (p.36); 3.8절 Character tables, examples, Example 3.15 (pp.41–42); 3.9절 Computing tensor product multiplicities using character tables, Example 3.16 (p.42)"
    checked: original
    note: "출처 3.3절 4번(p.36)은 S₄ 의 켤레류 e, (12), (123), (1234), (12)(34) 를 적고, 차원의 제곱의 합 24 와 1차원 표현 둘(C₊, C₋)에서 나머지가 2, 3, 3 차원이라고 한다. S₃ ≅ S₄/ℤ₂ × ℤ₂ 이므로 S₃ 의 2차원 표현을 끌어올려 C2 를 얻고, 정육면체의 회전으로 C3₊ 를, C3₊ 에 부호 표현을 곱해 C3₋ 를 얻으며, 호환에서의 행렬식이 1 과 −1 로 달라 둘이 다르다고 한다. C3₋ 의 다른 실현으로 네 점 위의 합이 0 인 함수의 공간을 든다. Example 3.15(p.41)는 열 Id, (12), (12)(34), (123), (1234) 의 표를 적고, 2차원 기약 표현은 \"the surjective homomorphism S4 → S3\" 으로 S₃ 의 것에서 얻으며 C3₊ 의 지표는 정육면체의 회전으로 계산한다고 한다. 출처는 이 ℤ₂ × ℤ₂ 를 {e, (12)(34), (13)(24), (14)(23)} 으로 적고, 이것이 (2)의 핵 V 이다. 이 항목의 χ 가 출처의 C3₋, sgn·χ 가 C3₊, ξ 가 C2 이고 (3)의 표가 출처의 표와 같은 값이다. Example 3.16(p.42)은 S₄ 의 기약 표현의 텐서곱의 표에서 C− ⊗ C2 = C2, C− ⊗ C3₊ = C3₋ 를 적는데, 반례 'S₄에서는 ξ에 부호를 곱해도 ξ가 그대로이다' 와 같은 결론이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
$X = \{1, 2, 3, 4\}$이고 $S_4 = S_X$, 항등치환 $i$는 [[symmetric-group|대칭군]], 순환치환과 호환은 [[cycle-permutation|순환치환]], $C$, $D$와 $A_4$는 [[alternating-group|교대군]]의 (5)의 것이고 $V = \{i\} \cup D$는 그 (6)의 것이다. 켤레류는 [[conjugacy-class|켤레류]](이 항목에서는 늘 군 $S_4$에서의 켤레류), 작용과 그것이 정하는 준동형은 [[group-action|군의 작용]], 준동형의 핵 $\operatorname{Ker}$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 고정점 전체 $X^\sigma$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]]의 것이다. 지표와 $u_G$는 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], $\operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 (6)의 것이고, $S_4$는 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다.

$T$를 $S_4$의 호환 전체의 집합이라 하고
$$
\begin{aligned}
F = \{&(1\ 2\ 3\ 4), (1\ 2\ 4\ 3), (1\ 3\ 2\ 4), \\
&(1\ 3\ 4\ 2), (1\ 4\ 2\ 3), (1\ 4\ 3\ 2)\}
\end{aligned}
$$
로 둔다. 또 $X$를 원소가 둘인 두 부분집합으로 나누는 세 방법
$$
\begin{aligned}
P_1 &= \{\{1, 2\}, \{3, 4\}\}, \\
P_2 &= \{\{1, 3\}, \{2, 4\}\}, \\
P_3 &= \{\{1, 4\}, \{2, 3\}\}
\end{aligned}
$$
의 집합을 $\Pi = \{P_1, P_2, P_3\}$로 둔다. 이 이름들은 이 항목과 이 항목을 인용하는 항목에서 쓴다.

1. (켤레류) $T$는 여섯 원소
   $$
   \begin{aligned}
   T = \{&(1\ 2), (1\ 3), (1\ 4), \\
   &(2\ 3), (2\ 4), (3\ 4)\}
   \end{aligned}
   $$
   로 이루어지고 $F$는 $S_4$의 길이 $4$인 순환치환 전체의 집합이다. $S_4$의 켤레류는 정확히 $\{i\}$, $T$, $D$, $C$, $F$의 다섯이고, 원소의 개수는 차례로 $1$, $6$, $3$, $8$, $6$이다. 홀치환 전체의 집합은 $T \cup F$이다.
2. (세 쌍 분할 위의 작용과 $\theta$의 상과 핵) $\sigma \in S_4$와 $P = \{B, B'\} \in \Pi$에 대하여 $\{\sigma(B), \sigma(B')\} \in \Pi$이고, 이것을 $\sigma \cdot P$로 쓰면 $S_4$의 $\Pi$ 위의 작용이다. 이 작용이 정하는 준동형 $\theta : S_4 \to S_\Pi$는 전사이고 $\operatorname{Ker} \theta = V$이다. $\sigma$가 고정하는 $\Pi$의 원소의 개수 $|\Pi^\sigma|$는 $\sigma = i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$에서 차례로 $3$, $1$, $3$, $0$, $1$이다.
3. (기약 지표) $\chi = \chi_{\rho_X} - u_{S_4}$라 하고, $S_\Pi$의 순열 표현 $(\mathbb{C}^\Pi, \rho_\Pi)$로 $\xi = (\chi_{\rho_\Pi} - u_{S_\Pi}) \circ \theta$라 하자. 그러면
   $$
   \begin{aligned}
   \operatorname{Irr}(S_4) = \{&u_{S_4},\ \operatorname{sgn},\ \chi, \\
   &\operatorname{sgn}\chi,\ \xi\}
   \end{aligned}
   $$
   이고, 이 다섯은 서로 다르며 $d$는 차례로 $1$, $1$, $3$, $3$, $2$이다. $S_4$의 1차원 지표는 정확히 $u_{S_4}$와 $\operatorname{sgn}$이다. 모든 $\sigma \in S_4$에서 $\chi(\sigma) = \iota(|X^\sigma| - 1)$, $\xi(\sigma) = \iota(|\Pi^\sigma| - 1)$이다. 지표표의 값은 다음과 같다(괄호 안은 켤레류의 원소의 개수이다).

   | | $\{i\}$ $(1)$ | $T$ $(6)$ | $D$ $(3)$ | $C$ $(8)$ | $F$ $(6)$ |
   |---|---|---|---|---|---|
   | $u_{S_4}$ | $1$ | $1$ | $1$ | $1$ | $1$ |
   | $\operatorname{sgn}$ | $1$ | $-1$ | $1$ | $1$ | $-1$ |
   | $\chi$ | $3$ | $1$ | $-1$ | $0$ | $-1$ |
   | $\operatorname{sgn}\chi$ | $3$ | $-1$ | $-1$ | $0$ | $1$ |
   | $\xi$ | $2$ | $0$ | $2$ | $-1$ | $0$ |
:::

:::english
Let $X = \{1, 2, 3, 4\}$, $S_4 = S_X$ with identity $i$; cycles and transpositions, $C$, $D$ and $A_4$ (from (5) of the entry on the alternating group), $V = \{i\} \cup D$ (from (6) of that entry), kernels $\operatorname{Ker}$ of homomorphisms, conjugacy classes (always in $S_4$ in this entry), actions and the homomorphisms they define, fixed-point sets $X^\sigma$, the permutation representation $(\mathbb{C}^X, \rho_X)$, characters and $u_G$, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, and $\operatorname{sgn}$ are those of the corresponding entries, and $S_4$ acts on $X$ by $\sigma \cdot x = \sigma(x)$.

Let $T$ be the set of transpositions in $S_4$, let $F$ be the set of the six cycles $(1\ 2\ 3\ 4)$, $(1\ 2\ 4\ 3)$, $(1\ 3\ 2\ 4)$, $(1\ 3\ 4\ 2)$, $(1\ 4\ 2\ 3)$, $(1\ 4\ 3\ 2)$, and let $\Pi = \{P_1, P_2, P_3\}$ be the set of the three ways $P_1 = \{\{1, 2\}, \{3, 4\}\}$, $P_2 = \{\{1, 3\}, \{2, 4\}\}$, $P_3 = \{\{1, 4\}, \{2, 3\}\}$ of splitting $X$ into two two-element subsets. These names are used in this entry and in entries citing it.

1. (Conjugacy classes) $T$ consists of the six elements $(1\ 2)$, $(1\ 3)$, $(1\ 4)$, $(2\ 3)$, $(2\ 4)$, $(3\ 4)$, and $F$ is the set of all cycles of length $4$ in $S_4$. The conjugacy classes of $S_4$ are exactly $\{i\}$, $T$, $D$, $C$, $F$, with $1$, $6$, $3$, $8$, $6$ elements. The set of odd permutations is $T \cup F$.
2. (Action on the three pair splittings; image and kernel of $\theta$) For $\sigma \in S_4$ and $P = \{B, B'\} \in \Pi$ we have $\{\sigma(B), \sigma(B')\} \in \Pi$; writing it $\sigma \cdot P$ gives an action of $S_4$ on $\Pi$, and the homomorphism $\theta : S_4 \to S_\Pi$ it defines is surjective with $\operatorname{Ker} \theta = V$. The number $|\Pi^\sigma|$ of elements of $\Pi$ fixed by $\sigma$ is $3$, $1$, $3$, $0$, $1$ for $\sigma = i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$.
3. (Irreducible characters) Let $\chi = \chi_{\rho_X} - u_{S_4}$ and, with the permutation representation $(\mathbb{C}^\Pi, \rho_\Pi)$ of $S_\Pi$, let $\xi = (\chi_{\rho_\Pi} - u_{S_\Pi}) \circ \theta$. Then $\operatorname{Irr}(S_4) = \{u_{S_4}, \operatorname{sgn}, \chi, \operatorname{sgn}\chi, \xi\}$; these five are distinct with $d$ equal to $1$, $1$, $3$, $3$, $2$; the one-dimensional characters of $S_4$ are exactly $u_{S_4}$ and $\operatorname{sgn}$; and $\chi(\sigma) = \iota(|X^\sigma| - 1)$, $\xi(\sigma) = \iota(|\Pi^\sigma| - 1)$ for all $\sigma \in S_4$. On $\{i\}$, $T$, $D$, $C$, $F$ the rows take the values $(1, 1, 1, 1, 1)$, $(1, -1, 1, 1, -1)$, $(3, 1, -1, 0, -1)$, $(3, -1, -1, 0, 1)$, $(2, 0, 2, -1, 0)$ for $u_{S_4}$, $\operatorname{sgn}$, $\chi$, $\operatorname{sgn}\chi$, $\xi$.
:::

## 직관

$S_4$의 켤레류는 치환의 모양으로 갈립니다. 아무것도 움직이지 않는 것, 두 점을 바꾸는 것, 두 쌍을 동시에 바꾸는 것, 세 점을 돌리는 것, 네 점을 돌리는 것의 다섯입니다. 기약 지표도 다섯이고, 차원의 제곱의 합이 $24$가 되어야 합니다.

자명한 지표와 부호는 바로 얻습니다. 네 점 위의 순열 표현에서 자명한 부분을 빼면 $3$차원 기약 표현이 나오고, 거기에 부호를 곱하면 호환에서의 값이 $1$에서 $-1$로 바뀌어 다른 $3$차원 기약 표현이 됩니다. 남은 $24 - 1 - 1 - 9 - 9 = 4 = 2^2$을 채우는 것은 뜻밖의 곳에서 옵니다. 네 사람을 두 명씩 두 팀으로 나누는 방법은 셋뿐이고, 네 사람의 자리를 바꾸면 이 세 가지 팀 나누기가 서로 바뀝니다. 그래서 $S_4$에서 세 문자의 대칭군으로 가는 준동형이 생기고, $S_3$의 $2$차원 기약 표현을 그대로 끌어올릴 수 있습니다. 두 쌍을 동시에 바꾸는 치환은 팀 나누기를 하나도 바꾸지 않으므로 그 값이 $2$입니다.

## 증명

:::idea
(1)은 길이 $k$인 순환치환의 켤레류가 길이 $k$인 순환치환 전체라는 것과 원소의 개수 $24$로 다섯 집합을 맞춥니다. (2)는 작용의 두 조건과 여섯 원소의 상을 확인합니다. (3)은 다섯 지표를 앞 단원의 진술에서 하나씩 얻고 차원의 제곱의 합으로 마칩니다.
:::

:::hint
- $D$가 한 켤레류라는 것은 [[character-table-of-a4|A₄ 의 지표표]]의 (1)에서 오고, $D$ 밖으로 나가지 않는다는 것은 순환형과 홀짝([[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1), (4))에서 옵니다.
- 전사 준동형으로 끌어올린 기약 지표는 기약 지표입니다([[lifting-representations-from-quotient|몫군의 표현 끌어올리기]]의 (2)의 (iii)).
:::

:::proof
**1의 증명.** *$T$.* 호환 $(a\ b)$는 [[cycle-permutation|순환치환]]의 (2)에 의해 받침 $\{a, b\}$로 정해지고 그 (5)에 의해 $(a\ b) = (b\ a)$이므로, 호환 전체는 $X$의 원소가 둘인 부분집합 여섯에 하나씩 대응해 $T$는 적은 여섯 원소이다.

*$F$와 원소의 개수.* $F$의 여섯 원소는 각각 서로 다른 네 원소로 만든 순환치환이므로 길이 $4$인 순환치환이다. 이들이 $1$과 $1$의 상을 보내는 곳은 차례로 $(2, 3)$, $(2, 4)$, $(3, 2)$, $(3, 4)$, $(4, 2)$, $(4, 3)$으로 서로 다르므로, 여섯 원소는 서로 다르다. 순환치환의 (4)에 의해 $T$, $C$, $F$의 원소의 위수는 $2$, $3$, $4$이고, [[alternating-group|교대군]]의 (5)에 의해 $D$의 원소의 위수는 $2$이다. $T$의 원소는 고정점이 둘이고 $D$의 원소는 고정점이 없으므로 $T \cap D = \emptyset$이다. 따라서 $\{i\}$, $T$, $D$, $C$, $F$는 서로소이고 원소는 모두 $1 + 6 + 3 + 8 + 6 = 24$개이다. [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)에 의해 $|S_4| = 24$이므로 이 다섯의 합집합은 $S_4$이다. 길이 $4$인 순환치환은 위수가 $4$이므로 $F$에 들고, 따라서 $F$는 길이 $4$인 순환치환 전체이다.

*켤레류.* [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(i) = \{i\}$이다. 그 (6)에 의해 $\operatorname{cl}((1\ 2)) = T$, $\operatorname{cl}((1\ 2\ 3\ 4)) = F$이고, 교대군의 (8)에 의해 $C$는 길이 $3$인 순환치환 전체이므로 $\operatorname{cl}((1\ 2\ 3)) = C$이다. [[character-table-of-a4|A₄ 의 지표표]]의 (1)에 의해 $D$는 $A_4$의 켤레류이고 $A_4 \subseteq S_4$이므로 $D \subseteq \operatorname{cl}((1\ 2)(3\ 4))$이다. 거꾸로 $\sigma \in \operatorname{cl}((1\ 2)(3\ 4))$이면 [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)과 (4)에 의해 $\sigma$는 짝치환이고, 켤레류의 (4)에 의해 위수가 $2$이다. 교대군의 (1)과 (5)에 의해 짝치환 전체는 $A_4 = \{i\} \cup C \cup D$이고, 그 가운데 위수가 $2$인 것은 $D$의 원소이므로 $\sigma \in D$이다. 따라서 켤레류는 적은 다섯이고, 켤레류의 (1)에 의해 이것이 전부이다. 홀치환 전체는 $S_4$에서 $A_4$를 뺀 것, 곧 $T \cup F$이다.

**2의 증명.** $P = \{B, B'\} \in \Pi$이면 $B$와 $B'$은 원소가 둘인 서로소인 부분집합이고 합집합이 $X$이다. $\sigma$가 전단사이므로 $\sigma(B)$와 $\sigma(B')$도 원소가 둘인 서로소인 부분집합이고 합집합이 $X$이다. 둘 가운데 $1$을 원소로 갖는 것을 $\{1, m\}$이라 하면 $m \in \{2, 3, 4\}$이고 다른 하나는 그 여집합이므로, $\{\sigma(B), \sigma(B')\}$은 $P_{m-1}$이다. $i \cdot P = P$이고, $(\sigma\tau)(B) = \sigma(\tau(B))$이므로 $(\sigma\tau) \cdot P = \sigma \cdot (\tau \cdot P)$이다. 따라서 [[group-action|군의 작용]]의 정의에 의해 이것은 작용이고, 그 (2)에 의해 $\theta$는 준동형이다.

직접 계산하면, $(1\ 2)$는 $P_1$을 고정하고 $P_2$와 $P_3$을 맞바꾸며, $(1\ 4)$는 $P_3$을 고정하고 $P_1$과 $P_2$를 맞바꾸고, $(1\ 2\ 3\ 4)$는 $P_2$를 고정하고 $P_1$과 $P_3$을 맞바꾼다. $(1\ 2)(3\ 4)$는 세 원소를 모두 고정하고, $(1\ 2\ 3)$은 $P_1$, $P_2$, $P_3$을 차례로 $P_3$, $P_1$, $P_2$로 보내며 $(1\ 3\ 2) = (1\ 2\ 3)^{-1}$은 그 역이다. 예컨대 $(1\ 2\ 3)$은 $P_1 = \{\{1, 2\}, \{3, 4\}\}$를 $\{\{2, 3\}, \{1, 4\}\} = P_3$으로 보낸다. 따라서 $\theta$의 상은 $i_\Pi$, $\Pi$의 세 호환, $\Pi$의 길이 $3$인 두 순환치환의 서로 다른 여섯 원소를 포함하고, 대칭군의 원소의 개수의 (3)에 의해 $|S_\Pi| = 3! = 6$이므로 $\theta$는 전사이다. 고정점의 개수는 이 계산에서 읽은 것이다.

*핵.* 군의 작용의 (6)에 의해 $\operatorname{Ker} \theta$는 $\Pi$의 세 원소를 모두 고정하는 $\sigma$ 전체이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (6)에 의해 $\sigma \in \operatorname{Ker} \theta$이면 그 켤레도 모두 $\operatorname{Ker} \theta$에 들고, 거꾸로 $\sigma$의 켤레 $g\sigma g^{-1}$가 $\operatorname{Ker} \theta$에 들면 같은 (6)에 의해 $\sigma = g^{-1}(g\sigma g^{-1})g \in \operatorname{Ker} \theta$이다. 따라서 (1)의 다섯 켤레류는 각각 통째로 $\operatorname{Ker} \theta$에 들거나 통째로 들지 않는다. 위 계산에서 $i$와 $(1\ 2)(3\ 4)$는 $\Pi$의 세 원소를 모두 고정하고, $(1\ 2)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$는 그렇지 않다. 따라서 $\operatorname{Ker} \theta = \{i\} \cup D = V$이다.

**3의 증명.** [[irreducible-characters|기약 지표 전체]]의 (1)에 의해 $u_{S_4} \in \operatorname{Irr}(S_4)$이고, [[linear-characters|1차원 지표]]의 (6)에 의해 $\operatorname{sgn} \in \operatorname{Irr}(S_4)$이다. 그 (3)에 의해 둘의 $d$는 $1$이고, [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (4)에 의해 $S_4$의 1차원 지표는 이 둘뿐이다. (1)에 의해 $\operatorname{sgn}$은 $T$와 $F$에서 $-1$, 나머지 켤레류에서 $1$이다.

[[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (5)에 의해 $S_X$의 작용에서 그 (4)의 결론이 성립하므로 $\chi \in \operatorname{Irr}(S_4)$, $d_\chi = 3$, $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. 대표 $i$, $(1\ 2)$, $(1\ 2)(3\ 4)$, $(1\ 2\ 3)$, $(1\ 2\ 3\ 4)$의 고정점은 차례로 $4$, $2$, $0$, $1$, $0$개이므로 $\chi$의 값은 $3$, $1$, $-1$, $0$, $-1$이다. [[twisting-by-a-linear-character|1차원 지표를 곱한 표현]]의 (5)에 의해 $\operatorname{sgn}\chi \in \operatorname{Irr}(S_4)$이고 $d_{\operatorname{sgn}\chi} = 3$이며, 그 값은 $\chi$의 값에 $\operatorname{sgn}$의 값을 곱한 $3$, $-1$, $-1$, $0$, $1$이다.

$\Pi$의 원소는 셋이므로 이중 추이적 작용과 기약 표현의 (5)와 (4)를 $S_\Pi$의 $\Pi$ 위의 작용에 쓰면 $\chi_{\rho_\Pi} - u_{S_\Pi} \in \operatorname{Irr}(S_\Pi)$이고, $\tau \in S_\Pi$에서의 값은 $\iota(|\Pi^\tau| - 1)$이다. (2)에 의해 $\theta$는 전사인 준동형이므로 [[lifting-representations-from-quotient|몫군의 표현 끌어올리기]]의 (2)의 (iii)에 의해 $\xi \in \operatorname{Irr}(S_4)$이다. $\theta(\sigma)$가 고정하는 $\Pi$의 원소는 정확히 $\sigma \cdot P = P$인 $P$이므로 $\xi(\sigma) = \iota(|\Pi^\sigma| - 1)$이고, (2)의 개수에 의해 값은 $2$, $0$, $2$, $-1$, $0$이다. $\xi(i) = 2$이므로 기약 지표 전체의 (4)에 의해 $d_\xi = 2$이다. [[character-of-a-representation|표현의 지표]]의 (2)에 의해 지표는 켤레류 위에서 상수이므로 대표에서의 값이 표의 값이다.

$u_{S_4}$와 $\operatorname{sgn}$은 $(1\ 2)$에서 다르고, $\chi$와 $\operatorname{sgn}\chi$도 $(1\ 2)$에서 $1$과 $-1$로 다르며, 나머지는 $i$에서의 값 $1$, $3$, $2$로 갈린다. 따라서 다섯은 서로 다르다. $d$의 제곱의 합은 $1 + 1 + 9 + 9 + 4 = 24 = |S_4|$이므로 [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 이 다섯이 $\operatorname{Irr}(S_4)$ 전체이다. $\blacksquare$
:::

## 예시와 반례

:::example[ξ를 Π 위의 작용에서 직접 보기]
$S_4$의 $\Pi$ 위의 작용 자체의 순열 표현 $(\mathbb{C}^\Pi, \rho)$를 보아도 같은 지표가 나옵니다. $\Pi \ne \emptyset$이므로 [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (4)에 의해 그 합이 $0$인 부분의 지표는 $\chi_\rho - u_{S_4}$이고, [[character-of-permutation-representation|순열 표현의 지표]]의 (2)에 의해 그 $\sigma$에서의 값은 $\iota(|\Pi^\sigma| - 1)$, 곧 $\xi(\sigma)$입니다. 노름을 [[class-function|류함수와 그 내적]]의 (5)로 계산하면
$$
\begin{aligned}
&\langle \xi, \xi \rangle_{S_4} \\
&\quad = \tfrac{1}{24}(4 + 0 + 3 \cdot 4 + 8 \cdot 1 + 0) \\
&\quad = 1
\end{aligned}
$$
이어서 [[irreducibility-criterion|기약성 판정법]]의 (3)으로도 기약임을 확인할 수 있습니다.
:::

:::counterexample[S₄에서는 ξ에 부호를 곱해도 ξ가 그대로이다]
$\operatorname{sgn}\chi$는 $\chi$와 다른 새 기약 지표였지만, $\xi$는 $\operatorname{sgn}$이 $-1$인 $T$와 $F$에서 값이 $0$이므로 $\operatorname{sgn}\xi = \xi$입니다. 1차원 지표를 곱하는 방법은 새 기약 지표를 줄 때도 있고 주지 않을 때도 있어서, 새것인지는 값으로 확인해야 합니다. [[character-table-of-s3|S₃ 의 지표표]]의 $2$차원 기약 지표도 같은 이유로 부호를 곱해도 그대로입니다.
:::

:::example[S₃의 지표표와의 관계]
$\theta$로 $S_\Pi$와 $S_3$을 비교하면, $\xi$의 값은 $\theta(\sigma)$의 모양으로 정해집니다. $\theta(\sigma)$가 항등치환이면 $2$, $\Pi$의 호환이면 $0$, 길이 $3$인 순환치환이면 $-1$이고, 이것은 [[character-table-of-s3|S₃ 의 지표표]]의 (2)의 $\chi$의 행 $2$, $0$, $-1$과 같은 모양입니다. (2)의 계산에서 $D$의 원소와 $i$는 $\theta$로 항등치환에, $T$와 $F$의 대표는 호환에, $C$의 대표는 길이 $3$인 순환치환에 갑니다.
:::

## 역사와 맥락

Singh 의 강의록은 순열 표현의 합이 $0$인 부분공간에서 기저에 관한 행렬을 적어 $3$차원 지표를 계산하고, 부호를 곱해 또 하나를 얻은 뒤 마지막 지표를 직교 관계로 구합니다. 그리고 그것이 $\{1, 2\}\sqcup\{3, 4\}$ 꼴의 세 분할 위의 작용으로 $S_3$에서 온 것이라고 덧붙입니다. Etingof 등의 교재는 같은 표를 적고, 한 $3$차원 표현을 정육면체의 회전이 네 대각선을 바꾸는 것으로 실현합니다.

## 확인 질문

:::check[$\xi((1\ 3)(2\ 4))$와 $\chi((1\ 3)(2\ 4))$는 무엇인가?]
$(1\ 3)(2\ 4) \in D$이므로 표에서 $\xi$는 $2$, $\chi$는 $-1$입니다. 직접 보아도 $(1\ 3)(2\ 4)$는 $P_1$, $P_2$, $P_3$을 모두 고정하고($P_1$은 $\{\{3, 4\}, \{1, 2\}\}$로 갑니다) $X$의 점은 하나도 고정하지 않습니다.
:::

:::check[$S_4$의 지표표의 열 $C$에서 값의 제곱의 합은 무엇인가?]
$1 + 1 + 0 + 0 + 1 = 3$입니다. [[column-orthogonality|열 직교 관계]]의 (2)에 의해 이것은 $(1\ 2\ 3)$의 중심화 부분군의 원소의 개수이고, $|S_4|/|C| = 24/8 = 3$과 맞습니다.
:::
