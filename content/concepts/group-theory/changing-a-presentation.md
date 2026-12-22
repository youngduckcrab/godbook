---
title: 표시를 바꾸는 방법
title_en: Changing a Presentation
aliases: [따름 관계, 생성원과 관계의 더하기와 빼기, 표시의 변형, 두 표시를 합치기, Tietze transformations, consequence of relations, redundant generator]
kind: lemma
field: group-theory
msc: ["20F05"]
level: undergrad
summary: 표시로 정한 군을 다른 표시로 바꾸는 방법을 모은다. 관계에서 따라 나오는 관계를 더하거나 빼면 군이 그대로 같다. 관계를 새로 더하면 몫군이 되고, 생성원의 이름을 바꾸거나 다른 생성원의 식으로 정해지는 생성원을 한꺼번에 더하거나 지우면 동형인 군이 된다. 생성원이 겹치지 않는 두 표시를 합친 표시로 정한 군의 보편 성질도 증명한다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, group, group-basic-properties, power-in-a-group, number-groups, quotient-group, canonical-homomorphism, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, homomorphism-through-a-quotient, subgroup-generated-by-a-subset, order-of-an-element, free-group, universal-property-of-free-groups, normal-closure, group-presentation]
proof: full
sources:
  - ref: mathlib4-free-groups
    loc: "PresentedGroup.lean:80–105 (map, mk_eq_mk_of_mul_inv_mem, mk_eq_mk_of_inv_mul_mem), 182–198 (equivPresentedGroup), 206–249 (toCoprod, lift_toCoprod_eq_one, coprodPresentations)"
    checked: original
    note: "equivPresentedGroup 은 (3)의 이름 바꾸기이다. coprodPresentations 는 두 표시의 생성원을 서로소인 합집합으로, 관계를 두 상의 합집합으로 둔 표시가 두 군의 자유곱과 동형이라는 것으로, (6)의 (i)을 자유곱의 말로 적은 것과 같은 내용이다. 이 항목은 자유곱을 쓰지 않고 준동형에 관한 성질로 진술한다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, Example 4.2 앞의 문단과 Example 4.2, p. 10"
    checked: original
    note: "출처는 표시를 갖는 군들의 자유곱의 표시가 생성원과 관계를 각각 합친 것이라고 적고 보편 성질을 까닭으로 든다((6)의 (i)). Example 4.2 는 위수가 2 인 두 원소로 생성된 표시에 새 생성원 c = ab 를 더하고 b 를 지우는 계산을 식 한 줄로 보이는데, (4)와 (5)를 잇달아 쓰는 것과 같은 방법이다. 예시 '생성원 둘을 바꾸어 넣기'도 같은 방법을 다른 표시에 쓴다."
  - ref: macdonald-modern-algebra
    loc: "Presentations 절의 소절 What is a Presentation?, Theorem 'UMP of a Presentation' (thm-ump-presentation), source/main.ptx:6564–6581"
    checked: original
    note: "출처의 정리는 이 항목의 증명이 되풀이해 쓰는 표시의 보편 성질이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, 관계 "$u = v$", "관계를 지킨다", "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다. $F(S)$와 $\kappa_S$는 [[free-group|자유군]], $\widehat{\varphi}$와 $F(h)$는 [[universal-property-of-free-groups|자유군의 보편 성질]], $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]]의 것이다. 류를 어느 표시에서 만드는지는 그 원소가 속한 군으로 읽는다. $S' \subseteq S$이면 자유군의 (6)에 의해 $F(S')$은 $F(S)$의 부분군이고 $s \in S'$에서 $\kappa_{S'}(s) = \kappa_S(s)$이므로, $F(S')$의 원소를 그대로 $F(S)$의 원소로 쓴다.

아래에서 $S$, $T$는 집합이고 $R \subseteq F(S)$이다. $\langle S \mid R \rangle = \langle S \mid R' \rangle$은 두 몫군이 같은 군이라는 등식이고, $\cong$은 [[group-isomorphism|군의 동형]]이다.

1. (따름 관계) $R, R' \subseteq F(S)$이면, $\langle S \mid R \rangle = \langle S \mid R' \rangle$인 것은 정확히 $\operatorname{Ncl}_{F(S)}(R) = \operatorname{Ncl}_{F(S)}(R')$일 때이고, 이것은 $\langle S \mid R' \rangle$에서 모든 $r \in R$의 류가 항등원이고 $\langle S \mid R \rangle$에서 모든 $r' \in R'$의 류가 항등원이라는 것과 같다. $\operatorname{Ncl}_{F(S)}(R)$의 원소를 $R$의 **따름 관계**(consequence of $R$)라 한다. 특히
   - (i) $Q \subseteq F(S)$의 원소가 모두 $R$의 따름 관계이면 $\langle S \mid R \cup Q \rangle = \langle S \mid R \rangle$이다.
   - (ii) $u, v, g, k \in F(S)$이면, 관계 "$u = v$"를 "$v = u$"로 바꾸거나 "$guk = gvk$"로 바꾸어도 같은 군이다. 곧 $R \cup \{uv^{-1}\}$, $R \cup \{vu^{-1}\}$, $R \cup \{(guk)(gvk)^{-1}\}$로 정한 세 군은 같다.
2. (관계 더하기) $Q \subseteq F(S)$이고 $\overline{Q} = \{\overline{q} : q \in Q\} \subseteq \langle S \mid R \rangle$이라 하자. 모든 $g \in F(S)$에서 $\overline{g}$를 $\overline{g}$로 보내는 준동형 $\langle S \mid R \rangle \to \langle S \mid R \cup Q \rangle$가 정확히 하나 있다. 이 준동형은 전사이고 핵은 $\langle S \mid R \rangle$에서의 정규닫힘 $\operatorname{Ncl}(\overline{Q})$이다. 따라서
   $$
   \begin{aligned}
   &\langle S \mid R \rangle / \operatorname{Ncl}(\overline{Q}) \\
   &\quad \cong \langle S \mid R \cup Q \rangle
   \end{aligned}
   $$
   이다.
3. (이름 바꾸기) $h : S \to S'$이 전단사이면, 모든 $s \in S$에서 $\overline{s}$를 $\overline{h(s)}$로 보내는 동형사상 $\langle S \mid R \rangle \to \langle S' \mid F(h)(R) \rangle$이 정확히 하나 있다.
4. (생성원 여러 개 지우기) $S \cap T = \emptyset$이고 $u : T \to F(S)$가 함수이며 $P \subseteq F(S \cup T)$이고, $\langle S \cup T \mid P \rangle$에서 모든 $t \in T$에 대하여 $\overline{t} = \overline{u(t)}$라 하자. $\theta : F(S \cup T) \to F(S)$를 $s \in S$를 $s$로, $t \in T$를 $u(t)$로 보내는 준동형이라 하자. 그러면 모든 $s \in S$와 $t \in T$에서 $\overline{s}$를 $\overline{s}$로, $\overline{t}$를 $\overline{u(t)}$로 보내는 동형사상
   $$
   \langle S \cup T \mid P \rangle \to \langle S \mid \theta(P) \rangle
   $$
   이 정확히 하나 있다. 그 역은 모든 $s \in S$에서 $\overline{s}$를 $\overline{s}$로 보낸다. $P$가 모든 $t \in T$에 대하여 관계 "$t = u(t)$"를 포함하면 가정이 성립한다. 관계 "$t = 1$"은 $u(t) = \varepsilon$인 경우이다.
5. (생성원 여러 개 더하기) $S \cap T = \emptyset$이고 $u : T \to F(S)$가 함수이며
   $$
   D_u = \{\kappa_{S \cup T}(t)\,u(t)^{-1} : t \in T\}
   $$
   라 하자. 곧 $D_u$는 관계 "$t = u(t)$" 전체의 집합이다. 그러면 모든 $s \in S$에서 $\overline{s}$를 $\overline{s}$로 보내는 동형사상
   $$
   \langle S \mid R \rangle \to \langle S \cup T \mid R \cup D_u \rangle
   $$
   이 정확히 하나 있고, 그 역은 $\overline{s}$를 $\overline{s}$로, $\overline{t}$를 $\overline{u(t)}$로 보낸다. 따라서 군 $G$가 $\varphi : S \to G$로 표시 $\langle S \mid R \rangle$을 가지면, $G$는 $S$에서 $\varphi(s)$, $T$에서 $\widehat{\varphi}(u(t))$를 값으로 하는 함수 $S \cup T \to G$로 표시 $\langle S \cup T \mid R \cup D_u \rangle$를 갖는다.
6. (두 표시 합치기) $S_1 \cap S_2 = \emptyset$이고 $R_1 \subseteq F(S_1)$, $R_2 \subseteq F(S_2)$라 하고
   $$
   P = \langle S_1 \cup S_2 \mid R_1 \cup R_2 \rangle
   $$
   라 하자. $G_1$, $G_2$가 군이고 $i = 1, 2$에서 $G_i$가 $\varphi_i : S_i \to G_i$로 표시 $\langle S_i \mid R_i \rangle$를 갖는다고 하자.
   - (i) $i = 1, 2$에서 $j_i(\varphi_i(s)) = \overline{s}$ ($s \in S_i$)인 준동형 $j_i : G_i \to P$가 정확히 하나씩 있다. $G$가 군이고 $f_1 : G_1 \to G$, $f_2 : G_2 \to G$가 준동형이면 $f \circ j_1 = f_1$이고 $f \circ j_2 = f_2$인 준동형 $f : P \to G$가 정확히 하나 있다.
   - (ii) $j_1$과 $j_2$는 단사이고, $j_1(G_1) \cap j_2(G_2)$는 $P$의 항등원만으로 이루어지며, $j_1(G_1) \cup j_2(G_2)$는 $P$를 생성한다.
   - (iii) $Q \subseteq F(S_1 \cup S_2)$이고 $\overline{Q} \subseteq P$가 그 류 전체의 집합이면, $\langle S_1 \cup S_2 \mid R_1 \cup R_2 \cup Q \rangle \cong P/\operatorname{Ncl}_P(\overline{Q})$이다.

   $G_i = \langle S_i \mid R_i \rangle$이고 $\varphi_i(s) = \overline{s}$인 경우가 들어 있다.
:::

:::english
The presentation $\langle S \mid R \rangle$, the class $\overline{g}$, a relation "$u = v$", "respects the relations" and "has a presentation via $\varphi$" are as in the entry on groups given by generators and relations. $F(S)$ and $\kappa_S$ are as in the entry on free groups, $\widehat{\varphi}$ and $F(h)$ as in the entry on the universal property of free groups, and $\operatorname{Ncl}$ is the normal closure. The presentation in which a class is taken is read off from the group containing the element. If $S' \subseteq S$, then $F(S')$ is a subgroup of $F(S)$ and $\kappa_{S'}(s) = \kappa_S(s)$ for $s \in S'$, so elements of $F(S')$ are used as elements of $F(S)$ without change.

Below, $S$ and $T$ are sets and $R \subseteq F(S)$. $\langle S \mid R \rangle = \langle S \mid R' \rangle$ is the equation saying that the two quotient groups are the same group, and $\cong$ is isomorphism of groups.

(1) (Consequences) For $R, R' \subseteq F(S)$ we have $\langle S \mid R \rangle = \langle S \mid R' \rangle$ if and only if $\operatorname{Ncl}_{F(S)}(R) = \operatorname{Ncl}_{F(S)}(R')$, and this is the same as saying that the class of every $r \in R$ is the identity in $\langle S \mid R' \rangle$ and the class of every $r' \in R'$ is the identity in $\langle S \mid R \rangle$. The elements of $\operatorname{Ncl}_{F(S)}(R)$ are called **consequences** of $R$. In particular: (i) if all elements of $Q \subseteq F(S)$ are consequences of $R$, then $\langle S \mid R \cup Q \rangle = \langle S \mid R \rangle$; (ii) if $u, v, g, k \in F(S)$, then replacing the relation "$u = v$" by "$v = u$" or by "$guk = gvk$" gives the same group, that is, the three groups given by $R \cup \{uv^{-1}\}$, $R \cup \{vu^{-1}\}$ and $R \cup \{(guk)(gvk)^{-1}\}$ are equal.

(2) (Adding relations) Let $Q \subseteq F(S)$ and $\overline{Q} = \{\overline{q} : q \in Q\} \subseteq \langle S \mid R \rangle$. There is exactly one homomorphism $\langle S \mid R \rangle \to \langle S \mid R \cup Q \rangle$ sending $\overline{g}$ to $\overline{g}$ for all $g \in F(S)$. It is surjective and its kernel is the normal closure $\operatorname{Ncl}(\overline{Q})$ in $\langle S \mid R \rangle$. Hence $\langle S \mid R \rangle / \operatorname{Ncl}(\overline{Q}) \cong \langle S \mid R \cup Q \rangle$.

(3) (Renaming) If $h : S \to S'$ is a bijection, there is exactly one isomorphism $\langle S \mid R \rangle \to \langle S' \mid F(h)(R) \rangle$ sending $\overline{s}$ to $\overline{h(s)}$ for all $s \in S$.

(4) (Removing several generators) Let $S \cap T = \emptyset$, let $u : T \to F(S)$ be a function, let $P \subseteq F(S \cup T)$, and suppose that $\overline{t} = \overline{u(t)}$ in $\langle S \cup T \mid P \rangle$ for all $t \in T$. Let $\theta : F(S \cup T) \to F(S)$ be the homomorphism sending $s \in S$ to $s$ and $t \in T$ to $u(t)$. Then there is exactly one isomorphism $\langle S \cup T \mid P \rangle \to \langle S \mid \theta(P) \rangle$ sending $\overline{s}$ to $\overline{s}$ and $\overline{t}$ to $\overline{u(t)}$ for all $s \in S$ and $t \in T$. Its inverse sends $\overline{s}$ to $\overline{s}$ for all $s \in S$. The assumption holds if $P$ contains the relation "$t = u(t)$" for all $t \in T$. The relation "$t = 1$" is the case $u(t) = \varepsilon$.

(5) (Adding several generators) Let $S \cap T = \emptyset$, let $u : T \to F(S)$ be a function, and put $D_u = \{\kappa_{S \cup T}(t)\,u(t)^{-1} : t \in T\}$. That is, $D_u$ is the set of all relations "$t = u(t)$". Then there is exactly one isomorphism $\langle S \mid R \rangle \to \langle S \cup T \mid R \cup D_u \rangle$ sending $\overline{s}$ to $\overline{s}$ for all $s \in S$, and its inverse sends $\overline{s}$ to $\overline{s}$ and $\overline{t}$ to $\overline{u(t)}$. Hence, if a group $G$ has the presentation $\langle S \mid R \rangle$ via $\varphi : S \to G$, then $G$ has the presentation $\langle S \cup T \mid R \cup D_u \rangle$ via the function $S \cup T \to G$ with values $\varphi(s)$ on $S$ and $\widehat{\varphi}(u(t))$ on $T$.

(6) (Combining two presentations) Let $S_1 \cap S_2 = \emptyset$, $R_1 \subseteq F(S_1)$, $R_2 \subseteq F(S_2)$ and $P = \langle S_1 \cup S_2 \mid R_1 \cup R_2 \rangle$. Let $G_1$, $G_2$ be groups such that $G_i$ has the presentation $\langle S_i \mid R_i \rangle$ via $\varphi_i : S_i \to G_i$ for $i = 1, 2$. (i) For $i = 1, 2$ there is exactly one homomorphism $j_i : G_i \to P$ with $j_i(\varphi_i(s)) = \overline{s}$ for $s \in S_i$. If $G$ is a group and $f_1 : G_1 \to G$, $f_2 : G_2 \to G$ are homomorphisms, there is exactly one homomorphism $f : P \to G$ with $f \circ j_1 = f_1$ and $f \circ j_2 = f_2$. (ii) $j_1$ and $j_2$ are injective, $j_1(G_1) \cap j_2(G_2)$ consists of the identity of $P$ only, and $j_1(G_1) \cup j_2(G_2)$ generates $P$. (iii) If $Q \subseteq F(S_1 \cup S_2)$ and $\overline{Q} \subseteq P$ is the set of all classes of its elements, then $\langle S_1 \cup S_2 \mid R_1 \cup R_2 \cup Q \rangle \cong P/\operatorname{Ncl}_P(\overline{Q})$. The case $G_i = \langle S_i \mid R_i \rangle$, $\varphi_i(s) = \overline{s}$ is included.
:::

## 직관

연립방정식을 풀 때 한 식의 몇 배를 다른 식에 더하거나, 새 문자를 놓거나, 다른 문자로 적히는 문자를 지웁니다. 표시에서도 같은 일을 합니다. (1)은 이미 따라 나오는 등식을 적거나 지우는 것이고, (5)는 긴 식에 새 이름을 붙이는 것이고, (4)는 다른 생성원으로 적히는 생성원을 대입해 없애는 것입니다.

등호와 동형을 나누어 적은 데에는 까닭이 있습니다. (1)에서는 자유군도 그대로이고 나누는 정규부분군도 그대로이므로 두 군은 정말로 같은 군입니다. (3)–(5)에서는 생성원의 집합이 바뀌면 자유군이 달라지므로 등식으로 적지 않고, 생성원의 류를 어디로 보내는지 밝힌 동형으로 적습니다. 이 동형이 무엇을 무엇으로 보내는지 적어 두어야 바뀐 표시에서 계산한 결과를 원래 군으로 되돌릴 수 있습니다.

(6)은 두 군을 "서로 아무 약속 없이" 한 군 안에 넣는 방법입니다. 생성원의 이름만 겹치지 않으면 됩니다. 합친 군에서 나가는 준동형은 두 군에서 나가는 준동형을 하나씩, 서로 상관없이 정하는 것과 같습니다. 두 군이 합친 군 안에서 찌그러지지 않는다는 (ii)도 이 성질에서 나옵니다.

## 증명

:::idea
(3)과 (4)의 동형은 같은 방법으로 얻습니다. 표시의 보편 성질로 양쪽에서 준동형을 하나씩 만들고, 두 합성이 생성원의 류를 그대로 두는지 확인합니다. (4)에서는 대입하기 전의 식과 대입한 뒤의 식이 표시로 정한 군에서 같은 원소라는 것이 열쇠입니다. (5)는 (4)에서 바로 나오고, (6)은 서로소인 두 집합 위의 함수를 하나로 합치면 됩니다.
:::

:::hint
(4)에서 $F(S \cup T)$에서 $\langle S \cup T \mid P \rangle$로 가는 두 준동형을 견주어 보세요. 하나는 $g$를 $\overline{g}$로, 다른 하나는 $\overline{\theta(g)}$로 보냅니다. 생성원에서 두 값은 같은가요?
:::

:::hint
(6)의 (ii)에서 $j_1$이 단사임을 보이려면 $G = G_1$로 두고 $f_1$과 $f_2$를 알맞게 정해 보세요.
:::

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]], "정규닫힘의 ($n$)"은 [[normal-closure|정규닫힘]], "보편 성질의 ($n$)"은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 번호이다. 표시로 정한 군은 생성원의 류로 생성되므로(표시의 (2)), 그 군에서 나가는 두 준동형이 생성원의 류에서 같으면 두 준동형은 같다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)). 이것을 "생성원에서 견주기"라 부르자. (2)–(6)의 준동형이 하나뿐이라는 것은 모두 여기서 나온다.

**(1)** 정규닫힘이 같으면 두 몫군은 같은 군이다. 거꾸로 두 몫군이 같은 군이면 항등원이 같고, 몫군 $F(S)/N$의 항등원은 집합 $N$이므로([[quotient-group|몫군]]의 (2)) 두 정규닫힘이 같다. 표시의 (1)에서 $v = \varepsilon$으로 두면, $r$의 류가 $\langle S \mid R' \rangle$에서 항등원인 것은 정확히 $r \in \operatorname{Ncl}_{F(S)}(R')$일 때이다. 그래서 나머지 동치는 정규닫힘의 (5)이다. (i)은 정규닫힘의 (5)의 (ii)이다. (ii) $vu^{-1} = (uv^{-1})^{-1}$이고
$$
\begin{aligned}
(guk)(gvk)^{-1} &= gukk^{-1}v^{-1}g^{-1} \\
&= g(uv^{-1})g^{-1}
\end{aligned}
$$
이므로 정규닫힘의 (5)의 (iii)을 쓰면 된다.

**(2)** 정규닫힘의 (6)에서 $G$를 $F(S)$로, $R'$을 $Q$로 두자. 그때 $\pi_1(Q) = \overline{Q}$이고 $M = \operatorname{Ncl}(\overline{Q})$이며, $\overline{g}M$을 $\langle S \mid R \cup Q \rangle$에서의 $\overline{g}$로 보내는 동형사상 $\langle S \mid R \rangle/M \to \langle S \mid R \cup Q \rangle$가 있다. 이것을 표준 준동형 $\langle S \mid R \rangle \to \langle S \mid R \rangle/M$과 합성한 것은 $\overline{g}$를 $\overline{g}$로 보내는 전사 준동형이고 그 핵은 $M$이다([[canonical-homomorphism|표준 준동형]]의 (1), (2)).

**(3)** $r \in R$이면 $F(h)(r) \in F(h)(R)$이므로, 표시의 (8)을 함수 $\kappa_{S'} \circ h$에 쓰면 $\overline{g}$를 $\overline{F(h)(g)}$로 보내는 준동형 $\alpha : \langle S \mid R \rangle \to \langle S' \mid F(h)(R) \rangle$가 있다. 보편 성질의 (4)의 (iv)에 의해 $F(h^{-1})(F(h)(r)) = r$이므로, 같은 방법으로 $\overline{g'}$을 $\overline{F(h^{-1})(g')}$으로 보내는 준동형 $\beta$가 반대 방향으로 있다. $\beta \circ \alpha$와 $\alpha \circ \beta$는 생성원의 류를 그대로 두므로 생성원에서 견주면 항등함수이다. 따라서 $\alpha$는 동형사상이고 $\alpha(\overline{s}) = \overline{h(s)}$이다.

**(4)** $A = \langle S \cup T \mid P \rangle$, $B = \langle S \mid \theta(P) \rangle$라 하자. $S \cap T = \emptyset$이므로 $s \in S$에서 $\kappa_S(s)$, $t \in T$에서 $u(t)$를 값으로 하는 함수 $S \cup T \to F(S)$가 있고 $\theta$는 이 함수가 정하는 준동형이다. $\theta$는 $S$의 원소를 그대로 두므로 보편 성질의 (3)의 (ii)와 (iii)에 의해 모든 $g \in F(S)$에서 $\theta(g) = g$이다.

$p \in P$이면 $\theta(p) \in \theta(P)$이므로 표시의 (8)에 의해 $\alpha(\overline{g}) = \overline{\theta(g)}$ ($g \in F(S \cup T)$)인 준동형 $\alpha : A \to B$가 있다.

$F(S \cup T)$에서 $A$로 가는 두 준동형, $g$를 $\overline{g}$로 보내는 것과 $\overline{\theta(g)}$로 보내는 것을 보자. $s \in S$에서는 둘 다 $\overline{s}$이고, $t \in T$에서는 $\overline{t}$와 $\overline{u(t)}$인데 가정에 의해 둘은 같다. 보편 성질의 (1)의 유일성에 의해 두 준동형은 같다. 곧 $A$에서
$$
\begin{gathered}
\overline{g} = \overline{\theta(g)} \\
(g \in F(S \cup T))
\end{gathered}
$$
이다. 특히 $p \in P$이면 $A$에서 $\overline{\theta(p)} = \overline{p}$는 항등원이고, 표시의 (1)에 의해 $\theta(p) \in \operatorname{Ncl}_{F(S \cup T)}(P)$이다. $s$를 $\kappa_{S \cup T}(s)$로 보내는 함수 $S \to F(S \cup T)$가 정하는 준동형은 포함 함수 $F(S) \to F(S \cup T)$이므로, 표시의 (8)에 의해 $g \in F(S)$에서 $\beta(\overline{g}) = \overline{g}$인 준동형 $\beta : B \to A$가 있다.

$g \in F(S \cup T)$이면 $\beta(\alpha(\overline{g})) = \overline{\theta(g)} = \overline{g}$이고, $g \in F(S)$이면 $\alpha(\beta(\overline{g})) = \overline{\theta(g)} = \overline{g}$이다. 따라서 $\alpha$와 $\beta$는 서로 역인 동형사상이고, 생성원에서의 값은 진술과 같다. $P$가 관계 "$t = u(t)$"를 포함하면 표시의 (1)에 의해 $\overline{t} = \overline{u(t)}$이다.

**(5)** (4)를 $P = R \cup D_u$에 쓰자. $\theta$는 $F(S)$의 원소를 그대로 두므로 $\theta(R) = R$이고 $\theta(\kappa_{S \cup T}(t)u(t)^{-1}) = u(t)u(t)^{-1} = \varepsilon$이므로 $\theta(P) \subseteq R \cup \{\varepsilon\}$이고 $R \subseteq \theta(P)$이다. $\varepsilon$은 $R$의 따름 관계이므로 (1)의 (i)에 의해 $\langle S \mid \theta(P) \rangle = \langle S \mid R \rangle$이다. (4)의 동형사상과 그 역이 진술의 두 사상이다.

$G$가 $\varphi$로 표시 $\langle S \mid R \rangle$을 가지면 $\overline{g}$를 $\widehat{\varphi}(g)$로 보내는 동형사상 $\langle S \mid R \rangle \to G$가 있다(표시의 (6), (3)). 이것을 $\langle S \cup T \mid R \cup D_u \rangle \to \langle S \mid R \rangle$과 합성한 동형사상은 $\overline{s}$를 $\varphi(s)$로, $\overline{t}$를 $\widehat{\varphi}(u(t))$로 보낸다. 표시의 (4)에 의해 이 값을 갖는 함수는 관계를 지키고, 생성원에서 견주면 그 함수가 표시에서 정하는 준동형은 이 동형사상이다.

**(6)** $\alpha_i : \langle S_i \mid R_i \rangle \to G_i$를 $\varphi_i$가 표시에서 정하는 동형사상이라 하자.

(i) $s$를 $\kappa_{S_1 \cup S_2}(s)$로 보내는 함수 $S_i \to F(S_1 \cup S_2)$가 정하는 준동형은 포함 함수이고 $R_i \subseteq R_1 \cup R_2$이므로, 표시의 (8)에 의해 $\overline{s}$를 $\overline{s}$로 보내는 준동형 $\langle S_i \mid R_i \rangle \to P$가 있다. 이것과 $\alpha_i^{-1}$의 합성이 $j_i$이다. $\varphi_i(S_i)$가 $G_i$를 생성하므로 $j_i$는 하나뿐이다.

$f_1$, $f_2$가 주어졌다고 하자. $S_1 \cap S_2 = \emptyset$이므로 $s \in S_i$에서의 값이 $f_i(\varphi_i(s))$인 함수 $\varphi : S_1 \cup S_2 \to G$가 있다. 보편 성질의 (3)의 (ii)와 (i)에 의해 $\widehat{\varphi}$의 $F(S_i)$로의 제한은 $f_i \circ \widehat{\varphi_i}$이다. $r \in R_i$이면 $\widehat{\varphi_i}(r)$은 $G_i$의 항등원이므로 $\widehat{\varphi}(r)$은 $G$의 항등원이다. 곧 $\varphi$는 $R_1 \cup R_2$의 관계를 지키고, 표시의 (3)에 의해 $f(\overline{s}) = \varphi(s)$인 준동형 $f : P \to G$가 있다. $s \in S_i$이면 $f(j_i(\varphi_i(s))) = f(\overline{s}) = f_i(\varphi_i(s))$이고 $\varphi_i(S_i)$가 $G_i$를 생성하므로 $f \circ j_i = f_i$이다. 이런 $f$는 $\overline{s} = j_i(\varphi_i(s))$에서의 값이 $f_i(\varphi_i(s))$로 정해지므로 하나뿐이다.

(ii) $G = G_1$로 두고 $f_1$을 항등함수, $f_2$를 자명한 준동형으로 하여 (i)의 $f$를 얻자. $f \circ j_1$이 항등함수이므로 $j_1$은 단사이다. $x = j_1(g_1) = j_2(g_2)$이면 $g_1 = f(x) = f_2(g_2)$가 $G_1$의 항등원이므로 $x$는 $P$의 항등원이다. $j_2$가 단사라는 것은 $1$과 $2$를 바꾸면 된다. $j_1(G_1) \cup j_2(G_2)$는 모든 $\overline{s}$를 포함하므로 표시의 (2)에 의해 $P$를 생성한다.

(iii)은 (2)에서 $S$를 $S_1 \cup S_2$로, $R$을 $R_1 \cup R_2$로 둔 것이다.
:::

## 예시와 반례

:::example[생성원 둘을 바꾸어 넣기]
$\langle x, y \mid xyx = yxy \rangle \cong \langle a, b \mid a^2 = b^3 \rangle$임을 봅시다. 먼저 (5)로 새 생성원 $a = xyx$, $b = xy$를 더합니다. 관계는 $xyx = yxy$, $a = xyx$, $b = xy$ 셋입니다. 이 군에서는 $\overline{b}\,\overline{x} = \overline{a}$이므로 $\overline{x} = \overline{b^{-1}a}$이고, $\overline{y} = \overline{x^{-1}b} = \overline{a^{-1}b^2}$입니다. 그래서 $S = \{a, b\}$, $T = \{x, y\}$, $u(x) = b^{-1}a$, $u(y) = a^{-1}b^2$으로 (4)를 쓸 수 있습니다. 대입하면
$$
\begin{aligned}
\theta(xy) &= b^{-1}a\,a^{-1}b^2 = b, \\
\theta(xyx) &= b\,b^{-1}a = a, \\
\theta(yxy) &= a^{-1}b^2\,b = a^{-1}b^3
\end{aligned}
$$
이므로 뒤의 두 관계는 $\varepsilon$이 되어 없어지고 첫 관계는 $a = a^{-1}b^3$이 됩니다. 왼쪽에 $a$를 곱하면 (1)의 (ii)에 의해 $a^2 = b^3$으로 바꾸어도 같은 군입니다. 동형은 $\overline{x}$를 $\overline{b^{-1}a}$로, $\overline{y}$를 $\overline{a^{-1}b^2}$으로 보냅니다.
:::

:::example[생성원 하나로 줄이기]
$\langle a, b \mid b = a^2,\ b^3 = 1 \rangle$에서 $b$를 지웁시다. $S = \{a\}$, $T = \{b\}$, $u(b) = a^2$으로 (4)를 쓰면 관계 $b = a^2$은 $\varepsilon$이 되고 $b^3$은 $a^6$이 되므로, 이 군은 $\langle a \mid a^6 = 1 \rangle$과 동형입니다. $\overline{b}$는 $\overline{a}^{\,2}$으로 갑니다.
:::

:::counterexample[동형이지만 같은 군은 아닌 두 표시]
$S = \{a, b\}$에서 $\langle S \mid a = 1 \rangle$과 $\langle S \mid b = 1 \rangle$은 (3)에서 $a$와 $b$를 맞바꾸는 전단사를 쓰면 동형입니다. 그러나 같은 군은 아닙니다. 둘째 군에서 $\varphi(a) = 1$, $\varphi(b) = 0$인 함수가 $\mathbb{Z}$로 가는 준동형을 정하므로 $a$의 류는 항등원이 아니고, (1)에 의해 두 정규닫힘은 다릅니다. 생성원을 그대로 두고 견줄 때와 군의 모양만 견줄 때 답이 다릅니다.
:::

:::counterexample[지우려는 생성원이 식에 다시 나오는 경우]
(4)에서 $u(t)$는 $t$를 쓰지 않는 $F(S)$의 원소여야 합니다. $\langle s, t \mid t = t^3 \rangle$에서 오른쪽에도 $t$가 있는 것을 무시하고 $t$와 이 관계를 함께 지우면 $\langle s \mid \ \rangle \cong (\mathbb{Z}, +)$가 됩니다. 그러나 원래 군에는 위수가 $2$인 원소가 있습니다. $t^2$의 류는 항등원이고, $\varphi(s) = [0]$, $\varphi(t) = [1]$인 함수 $\{s, t\} \to \mathbb{Z}_2$가 관계를 지키므로 $\overline{t}$는 항등원이 아닙니다. $(\mathbb{Z}, +)$에는 위수가 $2$인 원소가 없으므로 두 군은 동형이 아닙니다.
:::

:::counterexample[생성원의 이름이 겹치는 두 표시]
(6)에서 $S_1 \cap S_2 = \emptyset$이라는 가정을 빼면 (ii)가 깨질 수 있습니다. $\langle a \mid a^2 = 1 \rangle$과 $\langle a \mid a^3 = 1 \rangle$의 생성원과 관계를 그대로 합치면 $\langle a \mid a^2 = 1,\ a^3 = 1 \rangle$이고, 여기서는 $\overline{a} = \overline{a}^{\,3}(\overline{a}^{\,2})^{-1}$이 항등원이므로 군은 자명합니다. 앞의 두 군은 $\mathbb{Z}_2$와 $\mathbb{Z}_3$으로 가는 전사 준동형이 있어서 자명하지 않습니다. (3)으로 한쪽 생성원의 이름을 $b$로 바꾸고 합치면 $\langle a, b \mid a^2 = 1,\ b^3 = 1 \rangle$이고, 그때는 (ii)가 성립합니다.
:::

## 확인 질문

:::check[$\langle a, b \mid aba^{-1}b = 1 \rangle$에 $c = ab$를 더하고 $b$를 지우면 어떤 표시가 되는가?]
$b$의 류는 $a^{-1}c$의 류와 같으므로 (4)에서 $S = \{a, c\}$, $T = \{b\}$, $u(b) = a^{-1}c$로 둡니다. $aba^{-1}b$는 $c\,a^{-1}a^{-1}c = ca^{-2}c$가 되고 $c = ab$는 $\varepsilon$이 됩니다. $ca^{-2}c = 1$의 왼쪽에 $c$를, 오른쪽에 $c^{-1}$을 곱하면 (1)의 (ii)에 의해 $c^2a^{-2} = 1$, 곧 $c^2 = a^2$으로 바꾸어도 같은 군입니다. 따라서 $\langle a, c \mid c^2 = a^2 \rangle$입니다.
:::

:::check[$T = \emptyset$이면 (4)와 (5)는 무슨 말인가?]
$u$는 빈 함수이고 $\theta$는 항등함수이며 $D_u = \emptyset$입니다. (4)는 $\langle S \mid P \rangle$에서 자기 자신으로 가는 항등함수가 동형사상이라는 말이고, (5)도 마찬가지입니다. 바뀐 것이 없습니다.
:::
