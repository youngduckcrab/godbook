---
title: 덧셈집합
title_en: Sumset
aliases: [두 집합의 합, 민코프스키 합, 집합의 덧셈, sumset, Minkowski sum, difference set]
kind: definition
field: combinatorics
msc: ["11B13", "11P70"]
level: undergrad
summary: 아벨군의 두 부분집합 A, B 에서 원소를 하나씩 골라 더한 것 전체의 집합이 덧셈집합 A + B 이다. 계산 법칙, 크기의 위아래 어림, 준동형과 잉여류와의 관계, 두 집합이 크면 덧셈집합이 전체가 된다는 것을 모아 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, number-groups, group, group-basic-properties, subgroup, left-coset, normal-subgroup, quotient-group, canonical-homomorphism, group-homomorphism, integers-modulo-n, double-counting, counting-by-fibres, absolute-value]
sources:
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, p. 1"
    checked: original
    note: "출처는 아벨군의 두 부분집합에 대하여 덧셈집합(sumset)을 같은 식으로 정의하고, 부분집합 W 가 어떤 부분군의 잉여류인 것은 정확히 W 가 공집합이 아니고 |W + W| = |W| 일 때라는 것을 이어서 적는다. 출처의 이름은 sumset 이고, 한국어 이름 덧셈집합은 이 사이트가 정한 것이다. 출처는 a − b 꼴의 원소의 집합을 A − A 처럼 빼기 기호로 쓰지만, 이 사이트에서 A − B 는 차집합이므로 A + (−B) 로 쓴다."
  - ref: afp-additive-combinatorics
    loc: "Pluennecke_Ruzsa_Inequality.thy:22–206 (소절 Key definitions), 249–313 (minusset)"
    checked: original
    note: "덧셈집합의 형식 정의와 기본 성질이다. 단조성(sumset_mono, 56줄), 합집합과의 분배(sumset_subset_Un1·2, 65–68줄), 공집합(77줄), 0 과의 합(88줄), 결합·교환(94–98줄), 한 점과의 합의 크기(114줄), 크기의 위와 아래 어림(126, 148줄), −A 의 성질(264, 268, 298줄)이 이 항목의 (1)–(4)의 해당하는 부분과 같은 진술이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 [[group|아벨군]]이라 하자. 합집합, 교집합, 차집합 $A - B$는 [[set-operations|집합 연산]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다. 부분군 $H$의 잉여류 $a + H$와 그 전체의 집합 $G/H$는 [[left-coset|잉여류]]의 (8)과 그 앞의 것이다.

**정의.** $A$, $B$가 $G$의 부분집합이고 $x \in G$일 때
$$
\begin{aligned}
A + B &= \{a + b : a \in A,\ b \in B\}, \\
-A &= \{-a : a \in A\}, \\
x + A &= \{x + a : a \in A\}
\end{aligned}
$$
로 정한다. $A + B$를 $A$와 $B$의 **덧셈집합**(sumset)이라 하고, $x + A$를 $A$의 **평행이동**(translate)이라 한다. 곧 $g \in G$에 대하여 $g \in A + B$인 것은 정확히 $g = a + b$인 $a \in A$와 $b \in B$가 있을 때이다. $x + A = \{x\} + A$이고, $A$가 부분군이면 $x + A$는 잉여류와 같은 집합이다.

$A + (-B)$는 $a - b$($a \in A$, $b \in B$) 꼴의 원소 전체의 집합이다. $A - B$는 언제나 차집합이고, 이 뜻으로 쓰지 않는다.

다음이 성립한다. 아래에서 $A$, $B$, $C$, $A'$, $B'$은 $G$의 부분집합이고 $x, y \in G$이다.

1. (계산 법칙)
   - (i) $A + B = B + A$이고 $(A + B) + C = A + (B + C)$이다. 따라서 세 집합의 덧셈집합을 괄호 없이 $A + B + C$로 쓴다.
   - (ii) $\{0\} + A = A$이고 $\emptyset + A = \emptyset$이다. $A \ne \emptyset$이고 $B \ne \emptyset$이면 $A + B \ne \emptyset$이다.
   - (iii) $-(-A) = A$이고 $-(A + B) = (-A) + (-B)$이다.
2. (포함, 합집합, 교집합)
   - (i) $A \subseteq A'$이고 $B \subseteq B'$이면 $A + B \subseteq A' + B'$이다.
   - (ii) $A + (B \cup C) = (A + B) \cup (A + C)$이다.
   - (iii) $A + (B \cap C) \subseteq (A + B) \cap (A + C)$이다.
3. (평행이동)
   - (i) $x + (y + A) = (x + y) + A$이고 $-(x + A) = (-x) + (-A)$이며 $(x + A) + (y + B) = (x + y) + (A + B)$이다. $x + A \subseteq B$인 것은 정확히 $A \subseteq (-x) + B$일 때이다.
   - (ii) $x + (A \cup B) = (x + A) \cup (x + B)$이고 $x + (A \cap B) = (x + A) \cap (x + B)$이다.
   - (iii) $A$가 유한집합이면 $x + A$와 $-A$도 유한집합이고 $|x + A| = |-A| = |A|$이다. 따라서 $A$, $B$가 유한집합이면 $|(x + A) + (y + B)| = |A + B|$이다.
4. (크기) $A$, $B$가 유한집합이면 $A + B$도 유한집합이고 $|A + B| \le |A|\,|B|$이다. 또 $A$와 $B$가 둘 다 공집합이 아니면
   $$
   \max\{|A|, |B|\} \le |A + B|
   $$
   이다.
5. (준동형) $G'$도 덧셈 표기로 쓰는 아벨군이고 $\varphi : G \to G'$이 [[group-homomorphism|군 준동형]]이면, [[image-and-preimage|상]]에 대하여 $\varphi(A + B) = \varphi(A) + \varphi(B)$이고 $\varphi(-A) = -\varphi(A)$이며 $\varphi(x + A) = \varphi(x) + \varphi(A)$이다.
6. (원소의 판정) $g \in G$에 대하여 $g \in A + B$인 것은 정확히 $A \cap (g + (-B)) \ne \emptyset$일 때이다.
7. (비둘기집) $A$, $B$가 유한집합이라 하자.
   - (i) $H$가 $G$의 유한집합인 [[subgroup|부분군]]이고 $a, b \in G$이며 $A \subseteq a + H$, $B \subseteq b + H$이고 $|A| + |B| > |H|$이면 $A + B = (a + b) + H$이다.
   - (ii) $G$가 유한군이고 $|A| + |B| > |G|$이면 $A + B = G$이다.
8. (부분군과 잉여류) $H$가 $G$의 부분군이고 $\pi : G \to G/H$가 [[canonical-homomorphism|표준 준동형]] $\pi(g) = g + H$라 하자. $G$는 아벨군이므로 $H$는 정규부분군이고([[normal-subgroup|정규부분군]]의 (3)) $G/H$는 [[quotient-group|몫군]]이다.
   - (i) $H + H = H$이고 $-H = H$이다. $a, b \in G$이면 덧셈집합 $(a + H) + (b + H)$는 $(a + b) + H$이다. 곧 두 잉여류의 덧셈집합은 몫군 $G/H$에서의 두 잉여류의 합과 같은 집합이다.
   - (ii) $A \subseteq A + H$이고 $A + H = \{g \in G : \pi(g) \in \pi(A)\}$이다. $A$와 $H$가 유한집합이면 $|A + H| = |\pi(A)| \cdot |H|$이다.
   - (iii) 모든 $a \in A$에서 $a + H \subseteq A$일 때 $A$가 **$H$의 잉여류들의 합집합**이라고 한다. $A$가 $H$의 잉여류들의 합집합인 것은 정확히 $A + H = A$일 때이다. $A$가 $H$의 잉여류들의 합집합이면 모든 $B$에서 $A + B$도 그렇다.
:::

:::english
Let $G$ be an abelian group written additively as in the entry on groups of numbers. Unions, intersections and the difference $A - B$ of sets are as in the entry on set operations, and finite sets and the number of elements $|A|$ are as in the entries on finite sets and the number of elements. The coset $a + H$ of a subgroup $H$ and the set $G/H$ of all cosets are as in the entry on cosets, (8) and the text preceding it.

**Definition.** For subsets $A$, $B$ of $G$ and $x \in G$ put
$$
\begin{aligned}
A + B &= \{a + b : a \in A,\ b \in B\}, \\
-A &= \{-a : a \in A\}, \\
x + A &= \{x + a : a \in A\}.
\end{aligned}
$$
$A + B$ is called the **sumset** of $A$ and $B$, and $x + A$ is called a **translate** of $A$. That is, for $g \in G$ we have $g \in A + B$ exactly when $g = a + b$ for some $a \in A$ and $b \in B$. We have $x + A = \{x\} + A$, and if $A$ is a subgroup then $x + A$ is the same set as the coset.

$A + (-B)$ is the set of all elements of the form $a - b$ ($a \in A$, $b \in B$). $A - B$ always denotes the difference of sets and is not used in this sense.

The following hold. Below, $A$, $B$, $C$, $A'$, $B'$ are subsets of $G$ and $x, y \in G$.

1. (Laws of computation)
   - (i) $A + B = B + A$ and $(A + B) + C = A + (B + C)$. Hence the sumset of three sets is written $A + B + C$ without parentheses.
   - (ii) $\{0\} + A = A$ and $\emptyset + A = \emptyset$. If $A \ne \emptyset$ and $B \ne \emptyset$, then $A + B \ne \emptyset$.
   - (iii) $-(-A) = A$ and $-(A + B) = (-A) + (-B)$.
2. (Inclusion, unions, intersections)
   - (i) If $A \subseteq A'$ and $B \subseteq B'$, then $A + B \subseteq A' + B'$.
   - (ii) $A + (B \cup C) = (A + B) \cup (A + C)$.
   - (iii) $A + (B \cap C) \subseteq (A + B) \cap (A + C)$.
3. (Translates)
   - (i) $x + (y + A) = (x + y) + A$, $-(x + A) = (-x) + (-A)$ and $(x + A) + (y + B) = (x + y) + (A + B)$. We have $x + A \subseteq B$ exactly when $A \subseteq (-x) + B$.
   - (ii) $x + (A \cup B) = (x + A) \cup (x + B)$ and $x + (A \cap B) = (x + A) \cap (x + B)$.
   - (iii) If $A$ is finite, then so are $x + A$ and $-A$, and $|x + A| = |-A| = |A|$. Hence if $A$ and $B$ are finite, then $|(x + A) + (y + B)| = |A + B|$.
4. (Size) If $A$ and $B$ are finite, then so is $A + B$, and $|A + B| \le |A|\,|B|$. Moreover, if neither $A$ nor $B$ is empty, then
   $$
   \max\{|A|, |B|\} \le |A + B|.
   $$
5. (Homomorphisms) If $G'$ is also an additively written abelian group and $\varphi : G \to G'$ is a group homomorphism, then for images we have $\varphi(A + B) = \varphi(A) + \varphi(B)$, $\varphi(-A) = -\varphi(A)$ and $\varphi(x + A) = \varphi(x) + \varphi(A)$.
6. (Criterion for membership) For $g \in G$ we have $g \in A + B$ exactly when $A \cap (g + (-B)) \ne \emptyset$.
7. (Pigeonhole) Let $A$ and $B$ be finite.
   - (i) If $H$ is a finite subgroup of $G$, $a, b \in G$, $A \subseteq a + H$, $B \subseteq b + H$ and $|A| + |B| > |H|$, then $A + B = (a + b) + H$.
   - (ii) If $G$ is a finite group and $|A| + |B| > |G|$, then $A + B = G$.
8. (Subgroups and cosets) Let $H$ be a subgroup of $G$ and let $\pi : G \to G/H$ be the canonical homomorphism $\pi(g) = g + H$. Since $G$ is abelian, $H$ is a normal subgroup (by (3) of the entry on normal subgroups) and $G/H$ is the quotient group.
   - (i) $H + H = H$ and $-H = H$. For $a, b \in G$ the sumset $(a + H) + (b + H)$ is $(a + b) + H$. That is, the sumset of two cosets is the same set as their sum in the quotient group $G/H$.
   - (ii) $A \subseteq A + H$ and $A + H = \{g \in G : \pi(g) \in \pi(A)\}$. If $A$ and $H$ are finite, then $|A + H| = |\pi(A)| \cdot |H|$.
   - (iii) We say that $A$ is a **union of cosets of $H$** when $a + H \subseteq A$ for all $a \in A$. The set $A$ is a union of cosets of $H$ exactly when $A + H = A$. If $A$ is a union of cosets of $H$, then so is $A + B$ for every $B$.
:::

## 직관

두 가게의 가격표를 생각합니다. 첫째 가게의 물건값이 $A$, 둘째 가게의 물건값이 $B$이고, 가게마다 물건을 하나씩 산다고 합시다. 이때 낼 수 있는 금액 전체가 $A + B$입니다. 물건의 쌍은 $|A|\,|B|$가지이지만 금액이 겹치는 쌍이 있으면 금액은 그보다 적게 나옵니다. (4)의 위쪽 어림이 이것입니다. 한편 둘째 가게에서 살 물건을 하나로 고정해도 금액은 적어도 $|A|$가지입니다. (4)의 아래쪽 어림이 이것입니다.

이 강의의 주된 물음은 $|A + B|$가 이 두 어림 사이의 어디에 오는가입니다. 겹침이 많을수록 $A$와 $B$는 서로 맞물린 구조를 갖습니다. (8)은 극단적인 경우를 보여 줍니다. 잉여류 둘을 더하면 크기가 그대로인 잉여류 하나가 됩니다.

평행이동은 이 물음에 영향을 주지 않습니다((3)). 그래서 증명에서는 $0 \in A$처럼 편한 자리로 옮겨 놓고 시작하는 일이 많습니다. (6)과 (7)은 덧셈집합에 무엇이 들어 있는지를 두 집합이 만나는지로 바꾸어 묻습니다. $g$가 $a + b$ 꼴이라는 것은 $a = g - b$인 $a$와 $b$가 있다는 것이고, 두 집합 $A$와 $g + (-B)$가 너무 커서 겹칠 수밖에 없으면 그런 $a$가 있습니다.

## 성질의 증명

:::proof
$G$는 아벨군이므로 $G$의 원소의 합에 결합법칙과 교환법칙을 쓴다.

**(1)** (i) $a + b = b + a$이므로 $A + B = B + A$이다. $(A + B) + C$의 원소는 $(a + b) + c$($a \in A$, $b \in B$, $c \in C$) 꼴이고 $A + (B + C)$의 원소는 $a + (b + c)$ 꼴이며, 결합법칙에 의해 둘은 같다. (ii) $0 + a = a$이므로 $\{0\} + A = A$이다. $\emptyset$에는 원소가 없으므로 $\emptyset + A$에도 원소가 없다. $a \in A$, $b \in B$이면 $a + b \in A + B$이다. (iii) $-(-a) = a$이고, $G$가 아벨군이므로 $-(a + b) = (-a) + (-b)$이다([[group-basic-properties|군의 기본 성질]]).

**(2)** (i) $a \in A$, $b \in B$이면 $a \in A'$, $b \in B'$이므로 $a + b \in A' + B'$이다. (ii) (i)에 의해 오른쪽은 왼쪽에 포함된다. 거꾸로 $a \in A$, $d \in B \cup C$이면 $d \in B$이거나 $d \in C$이므로 $a + d$는 $A + B$나 $A + C$에 속한다. (iii) $B \cap C$는 $B$와 $C$에 각각 포함되므로 (i)에서 나온다.

**(3)** (i) $x + A = \{x\} + A$이고 $\{x\} + \{y\} = \{x + y\}$이며 $-\{x\} = \{-x\}$이므로 세 등식은 (1)에서 나온다. $x + A \subseteq B$이면 $(-x) + (x + A) \subseteq (-x) + B$이고((2)의 (i)) 왼쪽은 $0 + A = A$이다. 거꾸로 $A \subseteq (-x) + B$이면 같은 방법으로 $x + A \subseteq B$이다. (ii) 첫째 등식은 (2)의 (ii)이다. $x + (A \cap B) \subseteq (x + A) \cap (x + B)$는 (2)의 (iii)이다. 거꾸로 $g = x + a = x + b$($a \in A$, $b \in B$)이면 $a = -x + g = b$이므로 $a \in A \cap B$이고 $g \in x + (A \cap B)$이다. (iii) $a$를 $x + a$로 보내는 함수와 $a$를 $-a$로 보내는 함수는 $G$에서 $G$로의 단사이다. $x + a = x + a'$이면 $a = a'$이고 $-a = -a'$이면 $a = a'$이기 때문이다. 따라서 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|x + A| = |A| = |-A|$이다. 마지막 문장은 (i)의 셋째 등식과 (4)의 첫 문장에서 나온다. (4)의 첫 문장의 증명은 이 항을 쓰지 않는다.

**(4)** $A \times B$의 원소 $(a, b)$를 $a + b$로 보내는 함수의 상이 $A + B$이다. [[double-counting|두 가지로 세기]]의 (4)에 의해 $A \times B$는 유한집합이고 $|A \times B| = |A|\,|B|$이므로, 유한집합의 상의 (1)에 의해 $A + B$는 유한집합이고 $|A + B| \le |A|\,|B|$이다. 이제 $a \in A$, $b \in B$라 하자. $b + A \subseteq A + B$이고 $a + B \subseteq A + B$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)과 (3)의 (iii)에 의해 $|A| \le |A + B|$이고 $|B| \le |A + B|$이다. 두 수의 최대는 [[absolute-value|절댓값과 두 수의 최대]]의 것이고 둘 가운데 하나와 같다.

**(5)** 준동형은 $\varphi(a + b) = \varphi(a) + \varphi(b)$와 $\varphi(-a) = -\varphi(a)$를 만족한다([[group-homomorphism|군 준동형]]의 (6)). $A + B$의 원소의 상 전체와 $\varphi(A) + \varphi(B)$는 둘 다 $\varphi(a) + \varphi(b)$($a \in A$, $b \in B$) 전체의 집합이다. $-A$도 같은 방법으로 보인다. $x + A = \{x\} + A$이므로 셋째 등식은 첫째 등식에서 나온다.

**(6)** $g = a + b$인 $a \in A$, $b \in B$가 있는 것은 $a = g + (-b)$인 $a \in A$, $b \in B$가 있는 것과 같고, 이것은 $A$와 $g + (-B)$에 함께 속하는 원소가 있다는 것이다.

**(7)** (i) (2)의 (i), (8)의 (i)에 의해 $A + B \subseteq (a + H) + (b + H) = (a + b) + H$이다. 여기서 쓰는 (8)의 (i)의 증명은 이 항을 쓰지 않는다. 거꾸로 $g \in (a + b) + H$라 하고 $g = a + b + h$($h \in H$)로 쓰자. $B$의 원소는 $b + h'$($h' \in H$) 꼴이고 $g - (b + h') = a + (h - h') \in a + H$이므로 $g + (-B) \subseteq a + H$이다. $A$와 $g + (-B)$는 둘 다 $a + H$의 부분집합이고, $|a + H| = |H|$이며([[left-coset|잉여류]]의 (6)) $|g + (-B)| = |B|$이다((3)의 (iii)). $A \cap (g + (-B)) = \emptyset$이라면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)과 유한집합의 부분집합의 (1)에 의해 $|A| + |B| \le |H|$가 되어 가정에 어긋난다. 따라서 교집합은 공집합이 아니고, (6)에 의해 $g \in A + B$이다. (ii) (i)에서 $H = G$, $a = b = 0$으로 둔다.

**(8)** (i) $H$는 덧셈에 대해 닫혀 있으므로 $H + H \subseteq H$이고, $0 \in H$이므로 $h = 0 + h \in H + H$이다. $h \in H$이면 $-h \in H$이므로([[subgroup|부분군]]의 (2)) $-H \subseteq H$이고, $h = -(-h) \in -H$이다. (3)의 (i)에 의해 $(a + H) + (b + H) = (a + b) + (H + H) = (a + b) + H$이고, 몫군의 (6)에 의해 이것은 $G/H$에서의 합이다.

(ii) $0 \in H$이므로 $a = a + 0 \in A + H$이다. $g \in A + H$인 것은 $g \in a + H$인 $a \in A$가 있는 것이고, 잉여류의 (3)에 의해 $g + H = a + H$, 곧 $\pi(g) = \pi(a)$인 $a \in A$가 있는 것과 같다. 이것은 $\pi(g) \in \pi(A)$라는 것이다. $A$와 $H$가 유한집합이면 $A + H$와 $\pi(A)$는 유한집합이다((4), 유한집합의 상의 (1)). $\pi$를 $A + H$에서 $\pi(A)$로의 함수로 보면, $c = \pi(a)$($a \in A$) 위의 섬유는 $\pi(g) = \pi(a)$인 $g$ 전체, 곧 $a + H$이고 원소가 $|H|$개이다. 따라서 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|A + H| = |\pi(A)| \cdot |H|$이다.

(iii) $A + H$는 $a \in A$에 대한 $a + H$의 원소를 모두 모은 것이므로, 모든 $a \in A$에서 $a + H \subseteq A$인 것은 정확히 $A + H \subseteq A$일 때이다. (ii)에 의해 $A \subseteq A + H$이므로 이것은 $A + H = A$와 같다. $A + H = A$이면 (1)에 의해 $(A + B) + H = (A + H) + B = A + B$이다.
:::

## 예시와 반례

:::example[겹치는 합과 겹치지 않는 합]
$G = \mathbb{Z}$이고 $A = \{0, 1, 3\}$이라 합시다. $B = \{0, 1\}$이면 합 여섯 개는 $0, 1, 3, 1, 2, 4$이고 $1$이 두 번 나오므로 $A + B = \{0, 1, 2, 3, 4\}$, $|A + B| = 5$입니다. $B' = \{0, 10\}$이면 여섯 개의 합 $0, 1, 3, 10, 11, 13$이 모두 달라 $|A + B'| = 6 = |A|\,|B'|$입니다. 크기가 같은 두 집합 $B$, $B'$을 더했는데 덧셈집합의 크기가 다릅니다.
:::

:::example[법 12의 잉여류]
$G = \mathbb{Z}_{12}$([[integers-modulo-n|법 12의 정수]])에서 $H = \{[0], [4], [8]\}$은 부분군입니다. $A = \{[1], [5]\}$이면 $A \subseteq [1] + H$이고 $|A| + |A| = 4 > 3 = |H|$이므로 (7)의 (i)에 의해 $A + A = [2] + H = \{[2], [6], [10]\}$입니다. 직접 더해도 $[1] + [1] = [2]$, $[1] + [5] = [6]$, $[5] + [5] = [10]$입니다.
:::

:::counterexample[교집합과의 분배가 깨지는 예]
(2)의 (iii)은 등호가 아닐 수 있습니다. $\mathbb{Z}$에서 $A = \{0, 1\}$, $B = \{0\}$, $C = \{1\}$이면 $B \cap C = \emptyset$이므로 왼쪽은 $\emptyset$입니다. 그러나 $A + B = \{0, 1\}$이고 $A + C = \{1, 2\}$이므로 오른쪽은 $\{1\}$입니다.
:::

:::counterexample[자기 자신과 뺀 집합]
$A + (-A)$는 $\{0\}$이 아닐 수 있습니다. $\mathbb{Z}$에서 $A = \{0, 1, 3\}$이면 $A + (-A) = \{-3, -2, -1, 0, 1, 2, 3\}$이고 원소가 $7$개입니다. 한편 차집합 $A - A$는 $\emptyset$입니다. 두 집합을 다른 기호로 쓰는 까닭입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_7$에서 원소가 4개인 집합 두 개를 더하면 언제나 $\mathbb{Z}_7$ 전체가 될까요?]
그렇습니다. $4 + 4 = 8 > 7$이므로 (7)의 (ii)가 적용됩니다. 원소가 $3$개와 $4$개이면 합이 $7$이어서 (7)로는 알 수 없습니다. 실제로 $\{[0], [1], [2]\} + \{[0], [1], [2], [3]\} = \{[0], [1], \dots, [5]\}$는 $[6]$을 갖지 않습니다.
:::

:::check[$A$가 공집합일 때 (4)의 둘째 부등식은 어떻게 되나요?]
성립하지 않을 수 있습니다. $B$가 원소를 $2$개 가지면 $A + B = \emptyset$이므로 $|A + B| = 0$인데 $\max\{|A|, |B|\} = 2$입니다. 그래서 둘째 부등식에는 두 집합이 공집합이 아니라는 조건이 있습니다.
:::
