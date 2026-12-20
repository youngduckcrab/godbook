---
title: 왼쪽 잉여류가 둘인 부분군의 켤레류
title_en: Conjugacy Classes in a Subgroup of Index Two
aliases: [켤레류의 갈라짐, conjugacy classes in a subgroup of index two, splitting of conjugacy classes]
kind: theorem
field: group-theory
msc: ["20E45"]
level: undergrad
summary: "유한군 G 의 부분군 H 가 [G : H] = 2 이고 a ∈ H 이면, G 에서의 a 의 켤레류는 H 에 들어 있다. a 와 교환되는 원소가 H 밖에 있으면 이 켤레류는 H 에서도 하나의 켤레류이고, 그렇지 않으면 원소의 개수가 같은 H 의 두 켤레류로 갈라진다."
requires: [group, subgroup, normal-subgroup, left-coset, lagrange-theorem, index-two-subgroup-is-normal, conjugacy-class, centralizer-and-normalizer, finite-set, cyclic-subgroup, order-of-cyclic-subgroup, symmetric-group, cycle-permutation, alternating-group, character-table-of-s3, character-table-of-s4, character-table-of-a4]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "14.1 Character Table of A5 (p.66); 11장 Exercise 11.27 (p.53); 12장 Examples, Example 12.9, Example 12.10 (p.58–60)"
    checked: original
    note: "출처 14.1절(p.66)은 A₅ 의 켤레류와 그 원소의 개수 1, 20, 15, 12, 12 와 대표 1, (123), (12)(34), (12345), (13452) 를 증명 없이 적고 이것을 S₅ 의 지표표와 Corollary 14.4 에 쓴다. Exercise 11.27(p.53)은 정규부분군이 켤레류의 서로소인 합집합이라고 진술한다. 이 항목의 (1)의 둘째 포함이 그 경우이다. [G : H] = 2 일 때 G 의 켤레류가 H 에서 하나로 남거나 둘로 갈라진다는 일반 진술((2)–(5))은 출처 Singh 에서 찾지 못했다('split', 'centraliz', 'index 2', 'conjugacy class' 로 찾고 13·14장과 Exercise 14.6 을 읽었다). 증명은 이 사이트가 썼다. 예시 '$S_4$의 켤레류와 $A_4$' 의 A₄ 의 네 켤레류는 출처 Example 12.9(p.58–59)의 표의 열 1, (12)(34), (123), (132) 와 원소의 개수 1, 3, 4, 4 와 같은 대상이고, 출처는 그 자리(p.58)에서 3-순환치환이 그 역원과 켤레가 아니라고 적는다. S₄ 의 다섯 켤레류는 Example 12.10(p.60)의 표의 열과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8 Character tables, examples, A₄ 의 지표표 (p.40–41), Example 3.15 (p.41); 3.5 Orthogonality of characters, Theorem 3.9 (p.38)"
    checked: original
    note: "출처 Example 3.15(p.41)는 A₅ 의 지표표의 열을 Id, (123), (12)(34), (12345), (13245) 로 적는다. Theorem 3.9(p.38)는 g 의 중심화 부분군 Z_g 의 원소 개수를 쓰는 열 직교 관계이다. [G : H] = 2 일 때 켤레류가 갈라지는 일반 진술은 출처 Etingof 에서 찾지 못했다('split', 'centraliz', 'index 2', 'alternating' 로 찾았다). 예시 '$S_4$의 켤레류와 $A_4$' 의 A₄ 의 켤레류는 출처 3.8절(p.40–41)의 A₄ 지표표의 열 Id, (123), (132), (12)(34) 와 원소의 개수 1, 4, 4, 3 과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $H$는 $G$의 [[subgroup|부분군]]으로서 $[G : H] = 2$이다. $[G : H]$와 왼쪽 잉여류는 [[lagrange-theorem|라그랑주 정리]]와 [[left-coset|잉여류]]의 것이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]에 의해 $H$는 $G$의 정규부분군이다. 켤레류와 중심화 부분군은 [[conjugacy-class|켤레류]]와 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이다.

**두 군에서의 켤레류.** 이 항목에서는 켤레류를 어느 군에서 잡는지 아래첨자로 밝힌다. $a \in G$이면 군 $G$에서의 $a$의 켤레류를 $\operatorname{cl}_G(a) = \{gag^{-1} : g \in G\}$로, $a \in H$이면 군 $H$에서의 $a$의 켤레류를 $\operatorname{cl}_H(a) = \{hah^{-1} : h \in H\}$로 쓴다. 중심화 부분군도 $C_G(a)$와 $C_H(a)$로 나누어 쓴다.

다음이 성립한다. (1)–(4)에서 $a \in H$이다.

1. (포함) $\operatorname{cl}_H(a) \subseteq \operatorname{cl}_G(a) \subseteq H$이고 $C_H(a) = C_G(a) \cap H$이다.
2. (중심화 부분군의 지표) $C_H(a)$는 군 $C_G(a)$의 부분군이고 $[C_G(a) : C_H(a)]$는 $1$이거나 $2$이다. 그것이 $2$인 것은 정확히 $C_G(a) \not\subseteq H$일 때, 곧 $ya = ay$인 $y \in G - H$가 있을 때이다. 또
   $$
   \begin{aligned}
   &[C_G(a) : C_H(a)] \cdot |\operatorname{cl}_G(a)| \\
   &\quad = 2\,|\operatorname{cl}_H(a)|
   \end{aligned}
   $$
   이다.
3. (하나로 남는다) $C_G(a) \not\subseteq H$이면 $\operatorname{cl}_H(a) = \operatorname{cl}_G(a)$이다.
4. (둘로 갈라진다) $C_G(a) \subseteq H$이고 $y \in G - H$이면 $yay^{-1} \in H$이고
   $$
   \operatorname{cl}_G(a) = \operatorname{cl}_H(a) \cup \operatorname{cl}_H(yay^{-1})
   $$
   이며, $\operatorname{cl}_H(a) \cap \operatorname{cl}_H(yay^{-1}) = \varnothing$이고, 둘은 원소를 각각 $|\operatorname{cl}_G(a)|/2$개 갖는다. 특히 $|\operatorname{cl}_G(a)|$는 짝수이다.
5. ($H$의 켤레류 전체) 군 $H$의 모든 켤레류 $K$는, $K$의 원소 $a$를 아무것이나 잡을 때 $G$의 켤레류 $\operatorname{cl}_G(a)$에 포함되고, 이 $\operatorname{cl}_G(a)$는 $a$의 선택에 따라 달라지지 않는다. 거꾸로 $G$의 켤레류 $C$가 $H$의 원소를 하나라도 가지면 $C \subseteq H$이고, $a \in C$를 아무것이나 잡을 때 $C$에 포함되는 $H$의 켤레류는 (3)의 경우 $C$ 하나, (4)의 경우 $\operatorname{cl}_H(a)$와 $\operatorname{cl}_H(yay^{-1})$의 둘이다. 어느 경우인지는 $a \in C$의 선택에 따라 달라지지 않는다.
:::

:::english
Let $G$ be a finite group with identity $e$ and $H$ a subgroup with $[G : H] = 2$; $H$ is normal. Conjugacy classes and centralizers are those of the corresponding entries, and we record the group by a subscript: $\operatorname{cl}_G(a) = \{gag^{-1} : g \in G\}$ for $a \in G$, $\operatorname{cl}_H(a) = \{hah^{-1} : h \in H\}$ for $a \in H$, and likewise $C_G(a)$, $C_H(a)$. In (1)–(4), $a \in H$.

1. (Inclusions) $\operatorname{cl}_H(a) \subseteq \operatorname{cl}_G(a) \subseteq H$ and $C_H(a) = C_G(a) \cap H$.
2. (Index of centralizers) $C_H(a)$ is a subgroup of $C_G(a)$ and $[C_G(a) : C_H(a)]$ is $1$ or $2$; it is $2$ exactly when $C_G(a) \not\subseteq H$, i.e. some $y \in G - H$ commutes with $a$. Moreover $[C_G(a) : C_H(a)] \cdot |\operatorname{cl}_G(a)| = 2|\operatorname{cl}_H(a)|$.
3. (The class stays whole) If $C_G(a) \not\subseteq H$, then $\operatorname{cl}_H(a) = \operatorname{cl}_G(a)$.
4. (The class splits) If $C_G(a) \subseteq H$ and $y \in G - H$, then $yay^{-1} \in H$, $\operatorname{cl}_G(a)$ is the disjoint union of $\operatorname{cl}_H(a)$ and $\operatorname{cl}_H(yay^{-1})$, and each has $|\operatorname{cl}_G(a)|/2$ elements; in particular $|\operatorname{cl}_G(a)|$ is even.
5. (All classes of $H$) Every conjugacy class $K$ of the group $H$ is contained in $\operatorname{cl}_G(a)$ for any $a \in K$, and this class does not depend on the choice of $a$. Conversely, if a conjugacy class $C$ of $G$ meets $H$, then $C \subseteq H$, and for any $a \in C$ the conjugacy classes of $H$ contained in $C$ are $C$ alone in case (3) and $\operatorname{cl}_H(a)$, $\operatorname{cl}_H(yay^{-1})$ in case (4); which case occurs does not depend on the choice of $a \in C$.
:::

## 직관

$G$에서 $a$를 켤레로 옮기는 원소는 $H$의 원소와 바깥 $G - H$의 원소로 나뉩니다. $H$의 원소만으로 옮기면 $\operatorname{cl}_H(a)$가 나오고, 바깥 원소 $y$ 하나로 먼저 옮긴 뒤 $H$의 원소로 옮기면 $\operatorname{cl}_H(yay^{-1})$가 나옵니다. 그래서 $\operatorname{cl}_G(a)$는 이 두 $H$-켤레류의 합집합입니다.

두 조각이 같은 것인지는 $a$와 교환되는 바깥 원소가 있는지로 갈립니다. 그런 $y$가 있으면 $yay^{-1} = a$이므로 두 조각은 같고 켤레류는 하나로 남습니다. 없으면 $a$를 고정하는 원소가 모두 $H$ 안에 있어서, 원소를 세어 보면 $\operatorname{cl}_H(a)$가 $\operatorname{cl}_G(a)$의 절반밖에 되지 않습니다.

## 증명

:::idea
켤레류의 원소의 개수는 중심화 부분군의 지표입니다([[conjugacy-class|켤레류]]의 (2)). $C_H(a) = C_G(a) \cap H$의 $C_G(a)$에서의 지표가 $1$인지 $2$인지를 보고, 원소의 개수를 비교합니다.
:::

:::hint[1단계]
$y \in C_G(a) - H$가 있으면, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1)의 $yH = G - H$로 $C_G(a)$의 원소를 $C_H(a)$와 $yC_H(a)$에 나누어 넣을 수 있습니다.
:::

:::hint[2단계]
(4)에서는 $C_G(yay^{-1}) = yC_G(a)y^{-1}$이 $H$에 포함됨을 보이고, $\operatorname{cl}_H(a)$와 $\operatorname{cl}_H(yay^{-1})$이 모두 원소를 $|\operatorname{cl}_G(a)|/2$개 갖는다는 것을 (2)로 얻으세요. 켤레류는 분할을 이루므로 두 조각은 같거나 서로소입니다.
:::

:::proof
**1의 증명.** $h \in H$이면 $hah^{-1}$은 $G$에서 $a$의 켤레이므로 $\operatorname{cl}_H(a) \subseteq \operatorname{cl}_G(a)$이다. $H$는 $G$의 정규부분군이므로 [[conjugacy-class|켤레류]]의 (5)에 의해 $\operatorname{cl}_G(a) \subseteq H$이다. $C_H(a)$는 $ha = ah$인 $h \in H$ 전체이고 $C_G(a)$는 $ga = ag$인 $g \in G$ 전체이므로 $C_H(a) = C_G(a) \cap H$이다.

**2의 증명.** [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 $C_G(a)$는 $G$의 부분군이고 $C_H(a)$는 $H$의 부분군이다. (1)에 의해 $C_H(a) \subseteq C_G(a)$이므로 $C_H(a)$는 군 $C_G(a)$의 부분군이다.

$C_G(a) \subseteq H$이면 (1)에 의해 $C_H(a) = C_G(a)$이고, [[lagrange-theorem|라그랑주 정리]]의 (2)에 의해 $[C_G(a) : C_H(a)] = 1$이다.

$C_G(a) \not\subseteq H$이면 $y \in C_G(a) - H$를 하나 잡는다. $z \in C_G(a)$라 하자. $z \in H$이면 $z \in C_H(a)$이다. $z \notin H$이면 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (1)에 의해 $z \in G - H = yH$이므로 $z = yk$인 $k \in H$가 있고, $k = y^{-1}z$는 $C_G(a)$의 두 원소의 곱이므로 $k \in C_G(a) \cap H = C_H(a)$이다. 따라서 $C_G(a) = C_H(a) \cup yC_H(a)$이다. $y \notin H \supseteq C_H(a)$이므로 $y \notin C_H(a)$이고, 따라서 군 $C_G(a)$에서 왼쪽 잉여류 $C_H(a)$와 $yC_H(a)$는 서로 다르다([[left-coset|잉여류]]). 모든 왼쪽 잉여류 $zC_H(a)$($z \in C_G(a)$)는 $z$가 속한 이 둘 가운데 하나와 같으므로 $C_G(a)$에서의 왼쪽 잉여류 전체는 이 둘이고, $[C_G(a) : C_H(a)] = 2$이다.

두 경우를 합하면 $[C_G(a) : C_H(a)]$는 $1$이거나 $2$이고, $2$인 것은 정확히 $C_G(a) \not\subseteq H$일 때이며, 이것은 $ya = ay$인 $y \in G - H$가 있다는 말이다.

이제 $k = [C_G(a) : C_H(a)]$라 하자. 라그랑주 정리의 (1)을 세 번 쓰면 $|G| = |\operatorname{cl}_G(a)| \cdot |C_G(a)|$, $|H| = |\operatorname{cl}_H(a)| \cdot |C_H(a)|$, $|C_G(a)| = k\,|C_H(a)|$이다. 여기서 켤레류의 (2)에 의해 $|\operatorname{cl}_G(a)| = [G : C_G(a)]$이고 $|\operatorname{cl}_H(a)| = [H : C_H(a)]$이다. 또 $|G| = 2|H|$이다. 따라서
$$
\begin{aligned}
&k\,|\operatorname{cl}_G(a)| \cdot |C_H(a)| \\
&\quad = |\operatorname{cl}_G(a)| \cdot |C_G(a)| \\
&\quad = |G| = 2|H| \\
&\quad = 2\,|\operatorname{cl}_H(a)| \cdot |C_H(a)|
\end{aligned}
$$
이고, $|C_H(a)| \ge 1$이므로 양변을 나누면 $k\,|\operatorname{cl}_G(a)| = 2\,|\operatorname{cl}_H(a)|$이다.

**3의 증명.** (2)에 의해 $k = 2$이고 $|\operatorname{cl}_G(a)| = |\operatorname{cl}_H(a)|$이다. (1)에 의해 $\operatorname{cl}_H(a) \subseteq \operatorname{cl}_G(a)$이고 둘은 원소의 개수가 같은 유한집합이므로 같다([[finite-set|유한집합]]).

**4의 증명.** $b = yay^{-1}$이라 하자. $b \in \operatorname{cl}_G(a) \subseteq H$이다((1)).

*합집합.* $g \in G$라 하자. $g \in H$이면 $gag^{-1} \in \operatorname{cl}_H(a)$이다. $g \notin H$이면 지표가 2인 부분군의 (1)에 의해 $g \in G - H = yH$이므로 $g = yh$인 $h \in H$가 있다. $H$는 정규부분군이므로 $h' = yhy^{-1} \in H$이고, $g = h'y$이므로
$$
\begin{aligned}
gag^{-1} &= h'(yay^{-1})h'^{-1} \\
&= h'bh'^{-1} \in \operatorname{cl}_H(b)
\end{aligned}
$$
이다. 따라서 $\operatorname{cl}_G(a) \subseteq \operatorname{cl}_H(a) \cup \operatorname{cl}_H(b)$이다. 거꾸로 $\operatorname{cl}_H(a) \subseteq \operatorname{cl}_G(a)$이고, $h \in H$이면 $hbh^{-1} = (hy)a(hy)^{-1} \in \operatorname{cl}_G(a)$이다. 따라서 $\operatorname{cl}_G(a) = \operatorname{cl}_H(a) \cup \operatorname{cl}_H(b)$이다.

*원소의 개수.* (2)에 의해 $[C_G(a) : C_H(a)] = 1$이므로 $|\operatorname{cl}_G(a)| = 2|\operatorname{cl}_H(a)|$이다. $b$에 대해서도 같은 것을 보인다. 중심화 부분군과 정규화 부분군의 (6)에 의해 $C_G(b) = yC_G(a)y^{-1} \subseteq yHy^{-1} = H$이고($H$는 정규부분군), $b \in \operatorname{cl}_G(a)$이므로 켤레류의 (1)에 의해 $\operatorname{cl}_G(b) = \operatorname{cl}_G(a)$이다. $b \in H$에 (2)를 쓰면 $|\operatorname{cl}_G(a)| = |\operatorname{cl}_G(b)| = 2|\operatorname{cl}_H(b)|$이다. 곧 $\operatorname{cl}_H(a)$와 $\operatorname{cl}_H(b)$는 모두 원소를 $|\operatorname{cl}_G(a)|/2$개 갖고, $|\operatorname{cl}_G(a)|$는 짝수이다.

*서로소.* 켤레류의 (1)을 군 $H$에 쓰면 $H$의 켤레류 전체는 $H$의 분할이므로 $\operatorname{cl}_H(a)$와 $\operatorname{cl}_H(b)$는 같거나 서로소이다. 같다면 $\operatorname{cl}_G(a) = \operatorname{cl}_H(a)$가 되어 $|\operatorname{cl}_G(a)| = |\operatorname{cl}_G(a)|/2$이고 $|\operatorname{cl}_G(a)| = 0$인데, $a \in \operatorname{cl}_G(a)$이므로 이것은 맞지 않는다. 따라서 둘은 서로소이다.

**5의 증명.** $K$가 군 $H$의 켤레류이고 $a \in K$이면, 켤레류의 (1)에 의해 $K = \operatorname{cl}_H(a)$이고 (1)에 의해 $K \subseteq \operatorname{cl}_G(a)$이다. $a' \in K$도 잡으면 $a' \in \operatorname{cl}_G(a)$이므로 켤레류의 (1)에 의해 $\operatorname{cl}_G(a') = \operatorname{cl}_G(a)$이다.

$C$가 $G$의 켤레류이고 $a \in C \cap H$이면 $C = \operatorname{cl}_G(a) \subseteq H$이다((1)). $a \in C$를 아무것이나 잡자. $C$에 포함되는 $H$의 켤레류 $K$의 원소 $a'$을 잡으면 $a' \in C = \operatorname{cl}_G(a)$이고, (3)의 경우 $C = \operatorname{cl}_H(a)$이므로 $K$와 $\operatorname{cl}_H(a)$는 $a'$을 공유하여 $K = C$이다. (4)의 경우 $a'$은 $\operatorname{cl}_H(a)$나 $\operatorname{cl}_H(yay^{-1})$에 속하므로 같은 까닭으로 $K$는 둘 가운데 하나이다. 이 둘은 (4)의 증명에 의해 $C$에 포함된다. 마지막으로 $a, a' \in C$이면 $a' = gag^{-1}$인 $g \in G$가 있고 중심화 부분군과 정규화 부분군의 (6)에 의해 $C_G(a') = gC_G(a)g^{-1}$이다. $H$는 정규부분군이므로 $C_G(a) \subseteq H$이면 $C_G(a') \subseteq gHg^{-1} = H$이고, 같은 논법을 $a'$에서 $a = g^{-1}a'g$로 쓰면 거꾸로도 성립한다. 따라서 (3)과 (4) 가운데 어느 경우인지는 $a$의 선택에 따라 달라지지 않는다.
:::

## 예시와 반례

:::example[$S_3$의 켤레류와 $A_3$]
$G = S_3$, $H = A_3$이라 하자. [[alternating-group|교대군]]의 (2), (4)에 의해 $[S_3 : A_3] = 2$이다. [[character-table-of-s3|S₃ 의 지표표]]의 (1)의 켤레류 가운데 $H$의 원소를 갖는 것은 $\{i\}$와 $C = \{(1\ 2\ 3), (1\ 3\ 2)\}$이다.

- $a = i$이면 $C_{S_3}(i) = S_3 \not\subseteq A_3$이므로 (3)에 의해 $\{i\}$는 $A_3$에서도 켤레류이다.
- $a = (1\ 2\ 3)$이면 $|C| = 2$이고 켤레류의 (2)에 의해 $|C_{S_3}(a)| = 6/2 = 3$이며, $\langle a \rangle \subseteq C_{S_3}(a)$이고(중심화 부분군과 정규화 부분군의 (1)) $\langle a \rangle$는 $a$, $a^2 = (1\ 3\ 2)$, $a^3 = i$를 원소로 가지므로 $\langle a \rangle = A_3$이고, 따라서 $C_{S_3}(a) = A_3 \subseteq A_3$이다. (4)에 의해 $C$는 $A_3$에서 $\{(1\ 2\ 3)\}$과 $\{(1\ 3\ 2)\}$로 갈라진다.

$A_3$의 켤레류는 셋이고 모두 원소가 하나이다. $A_3$이 아벨군이라는 것과 맞는다(켤레류의 (3)).
:::

:::example[$S_4$의 켤레류와 $A_4$]
$G = S_4$, $H = A_4$라 하자. [[character-table-of-s4|S₄ 의 지표표]]의 (1)의 다섯 켤레류 가운데 짝치환으로 이루어진 것은 $\{i\}$, $D$(원소 $3$개), $C$(원소 $8$개)이다.

- $a = (1\ 2)(3\ 4) \in D$는 홀치환 $(1\ 2)$와 교환된다($(1\ 2)$와 $(3\ 4)$는 서로소인 호환이다). 따라서 $C_{S_4}(a) \not\subseteq A_4$이고, (3)에 의해 $D$는 $A_4$에서도 하나의 켤레류이다.
- $a = (1\ 2\ 3) \in C$이면 $|C_{S_4}(a)| = 24/8 = 3$이고 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 (1)에 의해 $\langle a \rangle \subseteq C_{S_4}(a)$이다. [[alternating-group|교대군]]의 (5)에 의해 $\operatorname{ord}(a) = 3$이므로 [[order-of-cyclic-subgroup|순환 부분군의 위수]]의 (3)에 의해 $|\langle a \rangle| = 3$이고, 따라서 $C_{S_4}(a) = \langle a \rangle \subseteq A_4$이다. (4)에 의해 $C$는 원소 $4$개씩인 $A_4$의 두 켤레류 $\operatorname{cl}_{A_4}((1\ 2\ 3))$과 $\operatorname{cl}_{A_4}((1\ 3\ 2))$로 갈라진다. 여기서 $y = (1\ 2)$이면 $yay^{-1} = (1\ 3\ 2)$이다.

이것은 [[character-table-of-a4|A₄ 의 지표표]]의 (1)의 네 켤레류와 원소의 개수 $1, 3, 4, 4$와 맞는다.
:::

:::counterexample[왼쪽 잉여류가 셋인 부분군에서는 $G$의 켤레류가 부분군에 들어가지 않을 수 있다]
$G = S_3$이고 $H = \{i, (1\ 2)\}$라 하자. $H$는 원소가 $2$개인 부분군이고 $[S_3 : H] = 3$이다. $a = (1\ 2) \in H$이지만 $\operatorname{cl}_{S_3}(a)$는 호환 전체 $T = \{(1\ 2), (1\ 3), (2\ 3)\}$이고([[character-table-of-s3|S₃ 의 지표표]]의 (1)) $(1\ 3) \notin H$이다. 곧 (1)의 둘째 포함 $\operatorname{cl}_G(a) \subseteq H$는 $[G : H] = 2$라는 가정 없이는 성립하지 않는다. 이 $H$는 정규부분군이 아니다.
:::

## 확인 질문

:::check[$G$가 아벨군이면 $G$의 켤레류가 $H$에서 갈라질 수 있는가?]
없다. $G$가 아벨군이면 모든 $a$에서 $C_G(a) = G$이고, $[G : H] = 2$이므로 $H \ne G$이어서 $C_G(a) \not\subseteq H$이다. (3)에 의해 $\operatorname{cl}_H(a) = \operatorname{cl}_G(a) = \{a\}$이다.
:::

:::check[원소의 개수가 홀수인 $G$의 켤레류 $C \subseteq H$는 $H$에서 어떻게 되는가?]
(4)에 의해 갈라지는 켤레류의 원소의 개수는 짝수이므로, 원소가 홀수 개인 $C$는 (3)의 경우이고 $H$에서도 하나의 켤레류이다. 예를 들어 $\{e\}$와 $S_4$의 $D$가 그렇다.
:::

:::check[(4)에서 $\operatorname{cl}_H(yay^{-1})$는 $y \in G - H$의 선택에 따라 달라지는가?]
달라지지 않는다. (4)에 의해 $\operatorname{cl}_H(yay^{-1})$는 어느 $y$로 잡아도 $\operatorname{cl}_G(a)$에서 $\operatorname{cl}_H(a)$를 뺀 집합 $\operatorname{cl}_G(a) - \operatorname{cl}_H(a)$이다.
:::
