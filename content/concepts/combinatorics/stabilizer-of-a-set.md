---
title: 집합의 안정자
title_en: Stabilizer of a Set
aliases: [부분집합의 안정자, 집합의 대칭군, 집합의 주기, stabilizer of a subset, stabilizer of a set, period of a set]
kind: definition
field: combinatorics
msc: ["11B13", "11P70", "20K01"]
level: undergrad
summary: 아벨군의 부분집합 A 를 평행이동해도 그대로 두는 원소 전체의 집합이 A 의 안정자이다. 안정자는 부분군이고, 덧셈집합의 크기가 늘지 않는 경우를 정확히 가려내며, 안정자로 나눈 몫군에서는 상의 안정자가 자명해진다는 것을 증명한다.
requires: [set, subset, set-operations, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, divisibility, prime-number, number-groups, integers-modulo-n, group, subgroup, left-coset, quotient-group, canonical-homomorphism, simple-group, normal-subgroup, group-action, stabilizer-and-fixed-points, sumset, iterated-sumset]
sources:
  - ref: devos-kneser-theorem
    loc: "p. 1"
    checked: original
    note: "안정자를 같은 식으로 정의하고 S(A) 로 쓰며, 부분군이라는 것을 적는다. 정리 1 의 증명의 첫 문단이 안정자로 나눈 몫군에서 상의 안정자가 자명하다는 것을 쓰고, 그것이 이 항목의 (4)의 (ii)이다. 기호 Stab 은 이 사이트가 정한 것이다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Proposition D.6, p. 396–397; Proof of Theorem D.9 의 앞부분, p. 398"
    checked: original
    note: "398쪽은 공집합이 아닌 S 의 안정자 H 를 정의하고 H + S = S, 곧 S 가 H 의 잉여류 몇 개의 합집합이라는 것을 적는다. 396–397쪽은 Proposition D.6(p. 178)의 증명으로, h 가 2 이상일 때 h 겹 덧셈집합의 크기가 A 의 크기와 같은 것은 정확히 A 가 어떤 부분군의 잉여류일 때라는 것을 안정자로 보인다. h = 2 인 경우가 (3)의 (ii)이다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 1"
    checked: original
    note: "부분집합 W 가 어떤 부분군의 잉여류인 것은 정확히 W 가 공집합이 아니고 |W + W| = |W| 일 때라고 증명 없이 적는다. (3)의 (ii)에서 k = 2 인 경우이다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/VerySmallDoubling.lean:75–83 (smul_stabilizer_of_no_doubling, op_smul_stabilizer_of_no_doubling)"
    checked: original
    note: "아벨군이 아닐 수도 있는 군에서, 공집합이 아닌 유한집합 A 의 자기 자신과의 곱의 크기가 |A| 이하이면 A 가 그 안정자의 왼쪽 잉여류이자 오른쪽 잉여류라는 것이다. 아벨군에서는 (3)의 (ii)에서 k = 2 인 경우의 한 방향이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이라 하자. 덧셈집합, 평행이동 $g + A$, "$H$의 잉여류들의 합집합"은 [[sumset|덧셈집합]]의 것이다. $G$의 부분집합 $A$에 대하여
$$
\operatorname{Stab}(A) = \{g \in G : g + A = A\}
$$
를 $A$의 **안정자**(stabilizer)라 한다. $g \cdot A = g + A$는 $G$의 부분집합 전체의 집합 위의 $G$의 [[group-action|작용]]이고, $\operatorname{Stab}(A)$는 이 작용에서 점 $A$의 [[stabilizer-and-fixed-points|안정자]]이다. $\operatorname{Stab}(\emptyset) = G$이고 $\operatorname{Stab}(G) = G$이다.

다음이 성립한다. 아래에서 $A$, $B$는 $G$의 부분집합이고 $x \in G$이다.

1. (부분군과 잉여류)
   - (i) $\operatorname{Stab}(A)$는 $G$의 [[subgroup|부분군]]이다.
   - (ii) $H$가 $G$의 부분군이면 다음 세 조건은 서로 동치이다: $H \subseteq \operatorname{Stab}(A)$이다; $A + H = A$이다; $A$는 $H$의 잉여류들의 합집합이다. 특히 $A + \operatorname{Stab}(A) = A$이다.
   - (iii) $A$가 공집합이 아닌 유한집합이면 $\operatorname{Stab}(A)$는 유한집합이고, $|\operatorname{Stab}(A)|$는 $|A|$를 [[divisibility|나눈다]]. 특히 $|\operatorname{Stab}(A)| \le |A|$이다.
   - (iv) $A$가 유한집합이면, $g \in G$에 대하여 $g \in \operatorname{Stab}(A)$인 것은 정확히 $g + A \subseteq A$일 때이다.
2. (평행이동과 덧셈집합)
   - (i) $\operatorname{Stab}(x + A) = \operatorname{Stab}(A) = \operatorname{Stab}(-A)$이다.
   - (ii) $\operatorname{Stab}(A) \subseteq \operatorname{Stab}(A + B)$이다.
   - (iii) $H$가 $G$의 부분군이면 $\operatorname{Stab}(x + H) = H$이다.
3. (덧셈집합이 커지지 않을 때) $A$, $B$가 공집합이 아닌 유한집합이라 하자.
   - (i) 다음 세 조건은 서로 동치이다: $|A + B| = |A|$이다; $B \subseteq b + \operatorname{Stab}(A)$인 $b \in B$가 있다; $B + (-B) \subseteq \operatorname{Stab}(A)$이다. 이때 모든 $b \in B$에서 $A + B = b + A$이다.
   - (ii) $k \ge 2$가 정수일 때, $|A^{+k}| = |A|$인 것은 정확히 $A$가 $G$의 어떤 부분군의 잉여류일 때이다. $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]]의 것이다.
   - (iii) $|A + B| = |A| = |B|$인 것은 정확히 $A$와 $B$가 같은 부분군의 잉여류일 때이다.
4. (몫군에서의 안정자) $H$가 $H \subseteq \operatorname{Stab}(A)$인 $G$의 부분군이고 $\pi : G \to G/H$가 [[canonical-homomorphism|표준 준동형]]이라 하자.
   - (i) $A = \{g \in G : \pi(g) \in \pi(A)\}$이다. $g \in G$에 대하여 $\pi(g) \in \operatorname{Stab}(\pi(A))$인 것은 정확히 $g \in \operatorname{Stab}(A)$일 때이다.
   - (ii) $H = \operatorname{Stab}(A)$이면 [[quotient-group|몫군]] $G/H$에서 $\operatorname{Stab}(\pi(A)) = \{0\}$이다.
   - (iii) $H$와 $A$가 유한집합이면 $|A| = |H| \cdot |\pi(A)|$이다. $X$, $Y$가 유한집합이고 $A = X + Y$이면 $|X + Y| = |H| \cdot |\pi(X) + \pi(Y)|$이다.
5. (안정자가 자명한 군) $A$가 공집합이 아닌 유한집합이라 하자.
   - (i) $G$가 유한군이고 $|G|$가 [[prime-number|소수]]이면($p$가 소수일 때 $G = \mathbb{Z}_p$가 그렇다), $A = G$이거나 $\operatorname{Stab}(A) = \{0\}$이다.
   - (ii) $G = \mathbb{Z}$이면 $\operatorname{Stab}(A) = \{0\}$이다.
:::

:::english
Let $G$ be an abelian group written additively. Sumsets, translates $g + A$ and "union of cosets of $H$" are as in the entry on sumsets. For a subset $A$ of $G$,
$$
\operatorname{Stab}(A) = \{g \in G : g + A = A\}
$$
is called the **stabilizer** of $A$. The rule $g \cdot A = g + A$ is an action of $G$ on the set of all subsets of $G$, and $\operatorname{Stab}(A)$ is the stabilizer of the point $A$ under this action. We have $\operatorname{Stab}(\emptyset) = G$ and $\operatorname{Stab}(G) = G$.

The following hold. Below, $A$, $B$ are subsets of $G$ and $x \in G$.

1. (Subgroups and cosets)
   - (i) $\operatorname{Stab}(A)$ is a subgroup of $G$.
   - (ii) For a subgroup $H$ of $G$ the following three conditions are equivalent: $H \subseteq \operatorname{Stab}(A)$; $A + H = A$; $A$ is a union of cosets of $H$. In particular $A + \operatorname{Stab}(A) = A$.
   - (iii) If $A$ is a nonempty finite set, then $\operatorname{Stab}(A)$ is finite and $|\operatorname{Stab}(A)|$ divides $|A|$. In particular $|\operatorname{Stab}(A)| \le |A|$.
   - (iv) If $A$ is finite, then for $g \in G$ we have $g \in \operatorname{Stab}(A)$ exactly when $g + A \subseteq A$.
2. (Translates and sumsets)
   - (i) $\operatorname{Stab}(x + A) = \operatorname{Stab}(A) = \operatorname{Stab}(-A)$.
   - (ii) $\operatorname{Stab}(A) \subseteq \operatorname{Stab}(A + B)$.
   - (iii) If $H$ is a subgroup of $G$, then $\operatorname{Stab}(x + H) = H$.
3. (When the sumset does not grow) Let $A$ and $B$ be nonempty finite sets.
   - (i) The following three conditions are equivalent: $|A + B| = |A|$; $B \subseteq b + \operatorname{Stab}(A)$ for some $b \in B$; $B + (-B) \subseteq \operatorname{Stab}(A)$. In this case $A + B = b + A$ for every $b \in B$.
   - (ii) For an integer $k \ge 2$, we have $|A^{+k}| = |A|$ exactly when $A$ is a coset of some subgroup of $G$. Here $A^{+k}$ is as in the entry on iterated sumsets.
   - (iii) $|A + B| = |A| = |B|$ exactly when $A$ and $B$ are cosets of the same subgroup.
4. (Stabilizers in the quotient group) Let $H$ be a subgroup of $G$ with $H \subseteq \operatorname{Stab}(A)$ and let $\pi : G \to G/H$ be the canonical homomorphism.
   - (i) $A = \{g \in G : \pi(g) \in \pi(A)\}$. For $g \in G$ we have $\pi(g) \in \operatorname{Stab}(\pi(A))$ exactly when $g \in \operatorname{Stab}(A)$.
   - (ii) If $H = \operatorname{Stab}(A)$, then $\operatorname{Stab}(\pi(A)) = \{0\}$ in the quotient group $G/H$.
   - (iii) If $H$ and $A$ are finite, then $|A| = |H| \cdot |\pi(A)|$. If $X$ and $Y$ are finite and $A = X + Y$, then $|X + Y| = |H| \cdot |\pi(X) + \pi(Y)|$.
5. (Groups with trivial stabilizers) Let $A$ be a nonempty finite set.
   - (i) If $G$ is a finite group and $|G|$ is a prime number (as for $G = \mathbb{Z}_p$ with $p$ prime), then $A = G$ or $\operatorname{Stab}(A) = \{0\}$.
   - (ii) If $G = \mathbb{Z}$, then $\operatorname{Stab}(A) = \{0\}$.
:::

## 직관

되풀이되는 무늬의 벽지를 옆으로 밀 때, 어떤 만큼 밀면 무늬가 제자리에 다시 놓입니다. 그런 이동을 모두 모은 것이 안정자입니다. 두 이동을 이어서 해도, 거꾸로 해도 무늬가 제자리이므로 안정자는 부분군입니다. 무늬에 되풀이가 없으면 안정자는 $\{0\}$뿐입니다.

안정자가 $H$인 집합은 $H$의 잉여류를 통째로 넣거나 통째로 뺀 것입니다. 그래서 잉여류 하나를 점 하나로 줄여 보면, 곧 $G/H$에서 보면 잃는 정보 없이 더 작은 집합이 되고, 되풀이는 이미 모두 접혀 있으므로 남는 되풀이가 없습니다. (4)가 이것이고, 안정자가 자명한 경우로 문제를 줄이는 데 쓰는 방법입니다.

(3)은 덧셈집합이 하나도 커지지 않는 경우를 말합니다. $A + B$는 $B$의 원소마다 $A$를 옮긴 것을 겹쳐 놓은 것입니다. 옮긴 것들이 모두 똑같은 자리에 놓여야 크기가 그대로이므로, $B$의 두 원소의 차이는 $A$를 제자리에 두는 이동이어야 합니다.

## 성질의 증명

:::proof
**(작용)** 덧셈집합의 (1)의 (ii)와 (3)의 (i)에 의해 $0 + A = A$이고 $g + (h + A) = (g + h) + A$이다. 따라서 군의 작용의 두 조건이 성립한다. $\emptyset$과 $G$는 평행이동해도 그대로이다($h = g + (h - g)$).

**(1)** (i) 안정자와 고정점의 (1)이다. (ii) $H \subseteq \operatorname{Stab}(A)$이면 $a \in A$, $h \in H$에 대하여 $a + h \in h + A = A$이므로 $A + H \subseteq A$이고, $0 \in H$이므로 $A + H = A$이다. 거꾸로 $A + H = A$이면 $h \in H$일 때 $h + A \subseteq A$이고, $-h \in H$이므로 $(-h) + A \subseteq A$, 곧 $A \subseteq h + A$이다(덧셈집합의 (3)의 (i)). 따라서 $h \in \operatorname{Stab}(A)$이다. 둘째와 셋째 조건이 동치라는 것은 덧셈집합의 (8)의 (iii)이다.

(iii) $H = \operatorname{Stab}(A)$, $a \in A$라 하자. $a + H \subseteq A$이므로 $a + H$는 유한집합이고, 따라서 그 평행이동 $H$도 유한집합이다. (ii)와 덧셈집합의 (8)의 (ii)에 의해 $|A| = |A + H| = |\pi(A)| \cdot |H|$이다. 여기서 $\pi : G \to G/H$는 표준 준동형이다. $|A| \ge 1$이므로 $|\pi(A)| \ge 1$이고 $|H| \le |A|$이다.

(iv) $g + A \subseteq A$이면 $|g + A| = |A|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $g + A = A$이다. 거꾸로는 정의에서 바로 나온다.

**(2)** (i) $g + (x + A) = x + (g + A)$이고, 두 집합 $C$, $D$에 대하여 $x + C = x + D$인 것과 $C = D$인 것은 같다($-x$만큼 옮긴다). 따라서 첫째 등식이 성립한다. $g + (-A) = -((-g) + A)$이므로 $g \in \operatorname{Stab}(-A)$인 것은 $-g \in \operatorname{Stab}(A)$인 것과 같고, $\operatorname{Stab}(A)$는 부분군이므로 이것은 $g \in \operatorname{Stab}(A)$인 것과 같다. (ii) $g + A = A$이면 $g + (A + B) = (g + A) + B = A + B$이다. (iii) (i)에 의해 $x = 0$으로 두어도 된다. $g + H = H$인 것은 정확히 $g \in H$일 때이다([[left-coset|잉여류]]의 (5)).

**(3)** (i) 첫째 조건을 가정하고 $b \in B$라 하자. $b + A \subseteq A + B$이고 두 집합의 원소의 개수는 $|A|$로 같으므로 $A + B = b + A$이다(유한집합의 부분집합의 (2)). $b' \in B$이면 같은 까닭으로 $A + B = b' + A$이므로 $(b' - b) + A = A$, 곧 $b' - b \in \operatorname{Stab}(A)$이다. $b$와 $b'$은 $B$의 아무 원소이므로 셋째 조건이 성립한다. 셋째 조건이 성립하면 $B \ne \emptyset$이므로 $b \in B$가 있고, $b' = b + (b' - b)$이므로 둘째 조건이 성립한다. 둘째 조건이 성립하면 (1)의 (ii)에 의해
$$
\begin{aligned}
A + B &\subseteq A + (b + \operatorname{Stab}(A)) \\
&= b + (A + \operatorname{Stab}(A)) \\
&= b + A
\end{aligned}
$$
이므로 $|A + B| \le |A|$이고, 덧셈집합의 (4)에 의해 등호이다.

(ii) $A = a + H$($H$는 부분군)이면 여러 겹 덧셈집합의 (3)의 (i)과 (iii)에 의해 $A^{+k} = k \cdot a + H$이고 크기는 $|H| = |A|$이다. 거꾸로 $|A^{+k}| = |A|$라 하자. 여러 겹 덧셈집합의 (4)의 (iii)에 의해 $|A| \le |A^{+2}| \le |A^{+k}|$이므로 $|A + A| = |A|$이다. (i)에서 $B = A$로 두면 $A \subseteq a + H$인 $a \in A$가 있다. 여기서 $H = \operatorname{Stab}(A)$이다. $|a + H| = |H| \le |A|$이므로((1)의 (iii)) $A = a + H$이다.

(iii) $A = a + H$, $B = b + H$이면 덧셈집합의 (8)의 (i)에 의해 $A + B = (a + b) + H$이고 세 집합의 크기는 모두 $|H|$이다. 거꾸로 $|A + B| = |A| = |B|$이고 $H = \operatorname{Stab}(A)$라 하자. (i)에 의해 $B \subseteq b + H$인 $b \in B$가 있고 $|b + H| = |H| \le |A| = |B|$이므로 $B = b + H$이고 $|H| = |A|$이다. $a \in A$이면 (1)의 (ii)에 의해 $a + H \subseteq A$이고 크기가 같으므로 $A = a + H$이다.

**(4)** (i) (1)의 (ii)에 의해 $A + H = A$이므로 첫 문장은 덧셈집합의 (8)의 (ii)이다. $g \in \operatorname{Stab}(A)$이면 덧셈집합의 (5)에 의해 $\pi(g) + \pi(A) = \pi(g + A) = \pi(A)$이다. 거꾸로 $\pi(g) + \pi(A) = \pi(A)$이면 $\pi(g + A) = \pi(A)$이다. $H \subseteq \operatorname{Stab}(A) = \operatorname{Stab}(g + A)$이므로((2)의 (i)) 첫 문장을 $g + A$에도 쓸 수 있고, $g + A = \{u \in G : \pi(u) \in \pi(A)\} = A$이다. (ii) $G/H$의 원소는 모두 $\pi(g)$ 꼴이다. $\pi(g) \in \operatorname{Stab}(\pi(A))$이면 (i)에 의해 $g \in H$이고, $\pi(g) = H$는 $G/H$의 항등원 $0$이다. (iii) 첫 등식은 $A + H = A$와 덧셈집합의 (8)의 (ii)에서 나온다. $A = X + Y$이면 $\pi(A) = \pi(X) + \pi(Y)$이다(덧셈집합의 (5)).

**(5)** (i) [[simple-group|단순군]]의 (2)에 의해 $G$의 부분군은 $\{0\}$과 $G$뿐이다. 아벨군의 부분군은 모두 정규부분군이기 때문이다. $\operatorname{Stab}(A) = G$이면 $a \in A$에 대하여 (1)의 (ii)에 의해 $G = a + G \subseteq A$이다. $|\mathbb{Z}_p| = p$이다([[number-groups|수로 이루어진 군]]의 (4)). (ii) $A$는 최대 원소 $M$을 갖는다([[well-ordering-principle|정렬 원리]]의 4). $g \in \operatorname{Stab}(A)$이면 $g + M \in A$이므로 $g + M \le M$, 곧 $g \le 0$이다. $-g \in \operatorname{Stab}(A)$이므로 $-g \le 0$이고, 따라서 $g = 0$이다.
:::

## 예시와 반례

:::example[법 12에서 되풀이되는 집합]
$\mathbb{Z}_{12}$에서 $A = \{[0], [1], [4], [5], [8], [9]\}$라 합시다. $[4]$만큼 옮기면 $A$가 그대로이고, $\operatorname{Stab}(A) = \{[0], [4], [8]\}$입니다. 크기 $3$은 $|A| = 6$을 나눕니다. $H = \operatorname{Stab}(A)$로 나누면 $\pi(A)$는 $H$와 $[1] + H$ 두 점이고, $|A| = 3 \cdot 2$입니다. 원소가 $4$개인 군 $\mathbb{Z}_{12}/H$에서 $\pi(A)$를 $[1] + H$만큼 옮기면 $[1] + H$와 $[2] + H$가 되어 달라집니다.
:::

:::example[크기가 늘지 않는 덧셈]
같은 $A$에 $B = \{[3], [7]\}$을 더하면 $[7] - [3] = [4] \in \operatorname{Stab}(A)$이므로 (3)의 (i)에 의해 $A + B = [3] + A$이고 크기는 $6$입니다. $B' = \{[0], [1]\}$을 더하면 $[1] \notin \operatorname{Stab}(A)$이므로 크기가 커집니다. 실제로 $A + B'$은 $A$에 $[2], [6], [10]$을 더 넣은 것이고 원소가 $9$개입니다.
:::

:::counterexample[무한집합에서 한쪽 포함만으로는 부족한 예]
(1)의 (iv)에서 $A$가 유한집합이라는 조건은 뺄 수 없습니다. $\mathbb{Z}$에서 $A = \{0, 1, 2, \dots\}$이면 $1 + A = \{1, 2, 3, \dots\} \subseteq A$이지만 $1 + A \ne A$이므로 $1 \notin \operatorname{Stab}(A)$입니다.
:::

:::counterexample[덧셈집합의 안정자가 더 큰 예]
(2)의 (ii)의 포함은 등호가 아닐 수 있습니다. $\mathbb{Z}_4$에서 $A = \{[0], [1]\}$이고 $B = \{[0], [2]\}$이면 $\operatorname{Stab}(A) = \{[0]\}$이지만 $A + B = \mathbb{Z}_4$이므로 $\operatorname{Stab}(A + B) = \mathbb{Z}_4$입니다.
:::

## 확인 질문

:::check[$|A| = 7$인 유한집합의 안정자는 원소를 몇 개 가질 수 있을까요?]
(1)의 (iii)에 의해 $7$의 양의 약수이므로 $1$개이거나 $7$개입니다. $7$개이면 $a \in A$일 때 $a + \operatorname{Stab}(A) \subseteq A$이고 크기가 같으므로 $A$는 원소가 $7$개인 부분군의 잉여류입니다.
:::

:::check[$\mathbb{Z}$의 공집합이 아닌 유한집합 $A$와 $B$에서 $|A + B| = |A|$이면 $B$는 어떤 집합인가요?]
(5)의 (ii)에 의해 $\operatorname{Stab}(A) = \{0\}$이고, (3)의 (i)에 의해 $B \subseteq b + \{0\} = \{b\}$입니다. 따라서 $B$는 원소가 하나인 집합입니다.
:::
