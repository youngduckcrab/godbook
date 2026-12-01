---
title: 사원수군
title_en: Quaternion Group
aliases: [Q_8, Q8, 사원수 군, quaternion group]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "S₈의 두 치환 a = (1 2 3 4)(5 6 7 8), b = (1 5 3 7)(2 8 4 6)에 대하여 a^k, a^k b (0 ≤ k ≤ 3) 여덟 원소는 S₈의 부분군 Q₈을 이룬다. a² = b², bab⁻¹ = a⁻¹ 이고, 위수 2인 원소는 a² 하나뿐이며, 중심은 {e, a²}, 부분군은 여섯 개이고 모두 정규이다. Q₈은 D₄와 동형이 아니고, 같은 관계식을 만족하는 원소의 쌍으로 Q₈과의 동형을 판정한다."
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, divisibility, congruence-modulo-n, group, group-basic-properties, subgroup, subgroup-criteria, power-in-a-group, laws-of-exponents, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, order-of-a-power, subgroup-examples, lagrange-theorem, normal-subgroup, index-two-subgroup-is-normal, symmetric-group, cycle-permutation, disjoint-cycles-commute, dihedral-group, recognizing-dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3.2절 Example 3.15(p.35–36); 3.5절 Exercises, 연습문제 44(p.43); 4.5절 Exercises, 연습문제 7(p.56); 10.4절 Exercises, 연습문제 1 (d)(p.130), 3(p.131); 9.4절 Exercises, 연습문제 11(p.122)과 그 힌트(p.325), 43(p.123); 14.5절 Exercises, 연습문제 6 (d)(p.179); 13.4절 Exercises, 연습문제 4 (c)(p.166); 12.4절 Exercises, 연습문제 15 (b)(p.156); 16.1절 사원수환(p.192)"
    checked: original
    note: "출처 Example 3.15(p.35–36)는 복소 2 × 2 행렬 1, I, J, K 를 두고 'I² = J² = K² = −1, IJ = K, JK = I, KI = J, JI = −K, KJ = −I, IK = −J 가 성립한다'고 한 뒤 Q8 = {±1, ±I, ±J, ±K} 를 사원수군이라 하며 아벨군이 아니라고 적는다. 닫힘과 역원은 말하지 않는다. 이 항목은 복소 행렬을 쓰지 않고 Q₈ 을 S₈ 의 두 치환 a, b 로 만든다. 이 치환 모형은 이 사이트가 정한 것이다(출처에서 'Q8' 이 나오는 12줄과 'quaternion' 이 나오는 13줄 — 3.2절, 연습문제 3.5.44, 4.5.7, 9.4.43, 10.4.1(d), 10.4.3, 12.4.15(b), 13.4.4(c), 14.5.6(d), 16.1절의 사원수환, 기호표와 찾아보기 — 을 모두 읽었고, Q8 을 치환으로 적은 곳은 없었다). 이 모형에서 대응 I ↔ a, J ↔ b, K ↔ ab, −1 ↔ a² 로 출처의 관계식이 모두 성립한다(IJ = ab = K, JI = ba = a³b = a²(ab), JK = b(ab) = a, KI = (ab)a = b, I² = J² = K² = a², 프로그램으로도 확인했다). 원소 이름 i, j, k 는 허수단위·첨자와 겹치므로 쓰지 않는다. 16.1절(p.192)의 사원수환 H 의 생성원 1, i, j, k 는 같은 곱셈 규칙을 따르는 환의 원소이다. (6)의 부분군 목록은 출처 연습문제 3.5.44(p.43, Q8 의 부분군을 모두 적기), 4.5.7(p.56, Q8 의 순환 부분군), 10.4.3(p.131, 부분군과 정규부분군과 몫군)이 묻는 것이고, 연습문제 10.4.1 (d)(p.130)는 H = {1, −1, I, −I} 가 정규부분군인지 묻는다(이 항목의 ⟨a⟩). (5)의 중심과 켤레는 연습문제 14.5.6 (d)(p.179, Q8 의 켤레류와 류 방정식)가 다루는 군이다. (7)의 Q₈ ≇ D₄ 는 연습문제 9.4.11(p.122, '위수 8 인 서로 동형이 아닌 군 다섯을 찾아라')의 힌트(p.325) '서로 동형이 아닌 아벨군이 아닌 군 둘과 아벨군 셋'의 앞의 둘에 해당한다. 확인 질문 '$Q_8$에서 $x^2 = a^2$인 원소 $x$는 몇 개인가?'는 출처 Example 3.15 의 I² = J² = K² = −1 과 같은 사실을 묻는다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(위수 8 의 '둘뿐' 증명, Q₈ 모형의 관계식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$S_8$은 [[symmetric-group|대칭군]]의 (5)의 것이고 곱은 합성(오른쪽 것을 먼저 적용한다), 항등원은 $e = i_{\{1, \dots, 8\}}$이다. [[cycle-permutation|순환치환]]과 [[disjoint-cycles-commute|서로소인 순환치환의 곱]]의 표기로
$$\begin{aligned} a &= (1\ 2\ 3\ 4)(5\ 6\ 7\ 8), \\ b &= (1\ 5\ 3\ 7)(2\ 8\ 4\ 6) \end{aligned}$$
로 두고 $Q_8 = \{a^k : 0 \le k \le 3\} \cup \{a^k b : 0 \le k \le 3\}$으로 쓴다. 거듭제곱, $\langle x \rangle$, 위수는 [[power-in-a-group|군의 거듭제곱]], [[cyclic-subgroup|순환 부분군]], [[order-of-an-element|원소의 위수]]의 것이다.

1. (관계식) $\operatorname{ord}(a) = 4$, $a^2 = b^2 \ne e$, $bab^{-1} = a^{-1}$이고 $b \notin \langle a \rangle$이다. 따라서 $\operatorname{ord}(b) = 4$이다.
2. (곱의 규칙) 모든 정수 $k$, $l$에서
   $$\begin{aligned} a^k a^l &= a^{k+l}, \\ a^k (a^l b) &= a^{k+l} b, \\ (a^k b) a^l &= a^{k-l} b, \\ (a^k b)(a^l b) &= a^{k-l+2} \end{aligned}$$
   이다. 정수 $k$, $l$에서 $a^k = a^l$인 것과 $a^k b = a^l b$인 것은 각각 정확히 $k \equiv l \pmod 4$일 때이고, $a^k \ne a^l b$이다.
3. (사원수군) $Q_8$은 $S_8$의 [[subgroup|부분군]]이고, 정의에 적은 여덟 원소는 서로 다르며 $|Q_8| = 8$이다. $Q_8 = \langle a \rangle \cup \langle a \rangle b$이다. 이 군을 **사원수군**(quaternion group)이라 한다. 모든 정수 $k$에서 $(a^k b)^{-1} = a^{k+2} b$이다.
4. (위수) $e$의 위수는 $1$, $a^2$의 위수는 $2$이고, 나머지 여섯 원소 $a$, $a^3$, $a^k b$($0 \le k \le 3$)의 위수는 $4$이다. 모든 정수 $k$에서 $(a^k b)^2 = a^2$이다. 특히 $Q_8$에서 위수가 $2$인 원소는 $a^2$ 하나뿐이다.
5. (중심) $Z(Q_8) = \{e, a^2\}$이다. 따라서 $Q_8$은 아벨군이 아니다. 실제로 $ab \ne ba$이다.
6. (부분군) $Q_8$의 부분군은 정확히
   $$\begin{gathered} \{e\}, \quad \{e, a^2\}, \quad \langle a \rangle, \\ \langle b \rangle = \{e, a^2, b, a^2 b\}, \\ \langle ab \rangle = \{e, a^2, ab, a^3 b\}, \quad Q_8 \end{gathered}$$
   의 여섯 개이고, 서로 다르며, 모두 $Q_8$의 정규부분군이다.
7. ($D_4$와 다르다) $Q_8$과 [[dihedral-group|이면체군]] $D_4$는 동형이 아니다.
8. (판정) $G$가 군이고 $x, y \in G$가 다음을 만족한다고 하자.
   $$\begin{gathered} \operatorname{ord}(x) = 4, \quad y \notin \langle x \rangle, \\ y^2 = x^2, \quad yxy^{-1} = x^{-1} \end{gathered}$$
   그러면 함수 $\psi : Q_8 \to G$로서 모든 정수 $k$에서 $\psi(a^k) = x^k$, $\psi(a^k b) = x^k y$인 것이 정확히 하나 있고, $\psi$는 단사인 준동형이며 $\psi(Q_8) = \langle x \rangle \cup \langle x \rangle y$는 원소가 $8$개인 $G$의 부분군이다. $G$가 유한군이고 $|G| = 8$이면 $\psi$는 동형사상이고 $G \cong Q_8$이다.
:::

:::english
$S_8$ is as in (5) of the entry on the symmetric group; its product is composition (the right-hand factor is applied first) and its identity is $e = i_{\{1, \dots, 8\}}$. In the notation for cycles and for products of disjoint cycles, put
$$\begin{aligned} a &= (1\ 2\ 3\ 4)(5\ 6\ 7\ 8), \\ b &= (1\ 5\ 3\ 7)(2\ 8\ 4\ 6) \end{aligned}$$
and write $Q_8 = \{a^k : 0 \le k \le 3\} \cup \{a^k b : 0 \le k \le 3\}$. Powers, $\langle x \rangle$ and orders are as in the entries on powers in a group, cyclic subgroups and the order of an element.

1. (Relations) $\operatorname{ord}(a) = 4$, $a^2 = b^2 \ne e$, $bab^{-1} = a^{-1}$, and $b \notin \langle a \rangle$. Hence $\operatorname{ord}(b) = 4$.
2. (Product rules) For all integers $k$, $l$,
   $$\begin{aligned} a^k a^l &= a^{k+l}, \\ a^k (a^l b) &= a^{k+l} b, \\ (a^k b) a^l &= a^{k-l} b, \\ (a^k b)(a^l b) &= a^{k-l+2}. \end{aligned}$$
   For integers $k$, $l$, each of $a^k = a^l$ and $a^k b = a^l b$ holds exactly when $k \equiv l \pmod 4$, and $a^k \ne a^l b$.
3. (The quaternion group) $Q_8$ is a subgroup of $S_8$, the eight elements listed in its definition are distinct, and $|Q_8| = 8$. $Q_8 = \langle a \rangle \cup \langle a \rangle b$. This group is called the **quaternion group**. For every integer $k$, $(a^k b)^{-1} = a^{k+2} b$.
4. (Orders) $e$ has order $1$, $a^2$ has order $2$, and the remaining six elements $a$, $a^3$, $a^k b$ ($0 \le k \le 3$) have order $4$. For every integer $k$, $(a^k b)^2 = a^2$. In particular $a^2$ is the only element of order $2$ in $Q_8$.
5. (Center) $Z(Q_8) = \{e, a^2\}$. Hence $Q_8$ is not abelian; indeed $ab \ne ba$.
6. (Subgroups) The subgroups of $Q_8$ are exactly the six subgroups
   $$\begin{gathered} \{e\}, \quad \{e, a^2\}, \quad \langle a \rangle, \\ \langle b \rangle = \{e, a^2, b, a^2 b\}, \\ \langle ab \rangle = \{e, a^2, ab, a^3 b\}, \quad Q_8; \end{gathered}$$
   they are distinct, and all of them are normal subgroups of $Q_8$.
7. (Different from $D_4$) $Q_8$ and the dihedral group $D_4$ are not isomorphic.
8. (Criterion) Let $G$ be a group and let $x, y \in G$ satisfy the following.
   $$\begin{gathered} \operatorname{ord}(x) = 4, \quad y \notin \langle x \rangle, \\ y^2 = x^2, \quad yxy^{-1} = x^{-1} \end{gathered}$$
   Then there is exactly one function $\psi : Q_8 \to G$ with $\psi(a^k) = x^k$ and $\psi(a^k b) = x^k y$ for every integer $k$; $\psi$ is an injective homomorphism, and $\psi(Q_8) = \langle x \rangle \cup \langle x \rangle y$ is a subgroup of $G$ with $8$ elements. If $G$ is finite and $|G| = 8$, then $\psi$ is an isomorphism and $G \cong Q_8$.
:::

## 직관

사원수군은 이면체군 $D_4$와 거의 같은 규칙으로 만든 군입니다. 두 군 모두 위수 $4$인 원소 $a$와, $a$를 켤레로 $a^{-1}$로 뒤집는 원소 $b$를 갖습니다. 다른 점은 $b^2$ 하나뿐입니다. $D_4$에서는 반사를 두 번 하면 제자리, 곧 $s^2 = e$이지만, $Q_8$에서는 $b^2$이 반 바퀴 회전에 해당하는 $a^2$입니다. 이 작은 차이가 곱셈표 전체를 바꿔 놓아서, $D_4$의 위수 $2$인 원소는 다섯 개인데 $Q_8$에는 하나뿐입니다.

출처는 이 군을 복소 행렬 $\pm 1$, $\pm I$, $\pm J$, $\pm K$로 만들고 $I^2 = J^2 = K^2 = -1$이라 적습니다. 이 항목의 $a$, $b$, $ab$가 $I$, $J$, $K$에, $a^2$이 $-1$에 해당합니다. 이 항목은 복소 행렬의 곱을 쓰지 않으려고 $\{1, \dots, 8\}$ 위의 치환으로 만듭니다. 원소가 $8$개인 군에서 같은 관계식을 만족하는 두 원소를 찾으면 그 군이 $Q_8$과 동형이라는 것은 (8)의 판정이 말해 줍니다.

## 증명

:::idea
$a$, $b$의 값을 여덟 점에서 계산해 $a^2 = b^2$와 $ba = a^3 b$를 확인하면, [[recognizing-dihedral-group|이면체군의 판정]]의 (1)이 곱의 규칙을 주고 나머지는 모두 그 규칙의 계산이다. (8)은 이면체군의 판정의 (3)과 같은 방법으로 $b^2 = e$ 대신 $b^2 = a^2$을 쓴다.
:::

:::hint
$a^2$은 $(1\ 3)(2\ 4)(5\ 7)(6\ 8)$이고, $b^2$도 같다. $ba$와 $a^3 b$를 $1, \dots, 8$에서 계산해 비교하라.
:::

:::hint
부분군 $H$에 위수 $4$인 원소가 둘 있고 그것들이 같은 순환 부분군에 들지 않으면, $|H| > 4$이고 $|H|$는 $8$을 나눈다.
:::

:::proof
[[recognizing-dihedral-group|이면체군의 판정]]을 "판정 항목"으로 부른다. 두 치환이 같다는 것은 $1, \dots, 8$에서의 값이 모두 같다는 것이다([[function|함수]]의 같음).

**(1)** [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (2)와 순환치환의 정의로 $a$, $b$의 값을 적으면 다음과 같다. 다른 줄은 이 두 줄에서 합성으로 계산한 것이다. 표는 점 $1$–$4$와 $5$–$8$의 둘로 나누어 적는다.

|  | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $a$ | $2$ | $3$ | $4$ | $1$ |
| $b$ | $5$ | $8$ | $7$ | $6$ |
| $a^2$ | $3$ | $4$ | $1$ | $2$ |
| $b^2$ | $3$ | $4$ | $1$ | $2$ |
| $a^3$ | $4$ | $1$ | $2$ | $3$ |
| $ba$ | $8$ | $7$ | $6$ | $5$ |
| $a^3 b$ | $8$ | $7$ | $6$ | $5$ |

|  | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|
| $a$ | $6$ | $7$ | $8$ | $5$ |
| $b$ | $3$ | $2$ | $1$ | $4$ |
| $a^2$ | $7$ | $8$ | $5$ | $6$ |
| $b^2$ | $7$ | $8$ | $5$ | $6$ |
| $a^3$ | $8$ | $5$ | $6$ | $7$ |
| $ba$ | $2$ | $1$ | $4$ | $3$ |
| $a^3 b$ | $2$ | $1$ | $4$ | $3$ |

예컨대 $b^2(2) = b(8) = 4$, $(ba)(1) = b(2) = 8$, $(a^3 b)(1) = a^3(5) = 8$이다. 따라서 $a^2 = b^2$, $ba = a^3 b$이고, $a^2(1) = 3$이므로 $a^2 \ne e$이다. 표에서 $a^2(a^2(i)) = i$이므로 $a^4 = a^2 a^2 = e$이다. [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(a)$는 $4$를 나누고, $4$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 4$이며 $3 \nmid 4$이므로 $1$, $2$, $4$ 가운데 하나이다. $a^1 \ne e$, $a^2 \ne e$이므로 $\operatorname{ord}(a) = 4$이다. 그러면 [[laws-of-exponents|지수법칙]]의 (1)에 의해 $a^3 a = a^4 = e$이므로 [[group-basic-properties|군의 기본 성질]]의 (3)에 의해 $a^3 = a^{-1}$이고, $ba = a^{-1}b$이므로 판정 항목의 (1)의 마지막 문장에 의해 $bab^{-1} = a^{-1}$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\langle a \rangle = \{e, a, a^2, a^3\}$이고, 표에서 이 네 원소의 $1$에서의 값은 $1, 2, 3, 4$이지만 $b(1) = 5$이므로 $b \notin \langle a \rangle$이다. $b^2 = a^2 \ne e$, $b^4 = (a^2)^2 = e$(지수법칙의 (2))이므로 같은 이유로 $\operatorname{ord}(b) = 4$이다.

**(2)** 첫째 식은 지수법칙의 (1), 둘째 식은 결합법칙과 첫째 식이다. 판정 항목의 (1)을 $x = a$, $y = b$에 쓰면 $(a^k b) a^l = a^{k-l} b$이고 $(a^k b)(a^l b) = a^{k-l} b^2 = a^{k-l} a^2 = a^{k-l+2}$이다. $a^k = a^l$인 것은 원소의 위수의 (3)에 의해 정확히 $k \equiv l \pmod 4$일 때이고, 기본 성질의 (7)에 의해 $a^k b = a^l b$인 것은 정확히 $a^k = a^l$일 때이다. $a^k = a^l b$이면 $b = a^{k-l} \in \langle a \rangle$가 되어 (1)에 어긋난다.

**(3)** (2)의 네 식에 의해 $Q_8$의 두 원소의 곱은 $a^m$이나 $a^m b$ 꼴이고, 순환 부분군의 크기의 (1)에 의해 $a^m$은 $m$을 $4$로 나눈 나머지 $m'$에 대한 $a^{m'}$와 같으므로 $Q_8$에 속한다($a^m b = a^{m'} b$도 같다). $e = a^0 \in Q_8$이다. $a^k a^{-k} = e$이고, (2)에 의해 $(a^k b)(a^{k+2} b) = a^{k-(k+2)+2} = a^0 = e$이므로 기본 성질의 (3)에 의해 $(a^k)^{-1} = a^{-k}$, $(a^k b)^{-1} = a^{k+2} b$이고 이들은 $Q_8$에 속한다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $Q_8$은 $S_8$의 부분군이다. (2)에 의해 $0 \le k < l \le 3$에서 $k \not\equiv l \pmod 4$이므로 여덟 원소는 서로 다르다. 순환 부분군의 크기의 (1)에 의해 $\langle a \rangle = \{a^k : 0 \le k \le 3\}$이고 $\langle a \rangle b = \{a^k b : 0 \le k \le 3\}$이므로 $Q_8 = \langle a \rangle \cup \langle a \rangle b$이다. 두 집합은 원소가 $4$개씩이고 (2)에 의해 서로소이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|Q_8| = 8$이다.

**(4)** (1)에서 $\operatorname{ord}(a) = 4$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해 $\operatorname{ord}(a^2) = 2$($\gcd(2, 4) = 2$, $4 = 2 \cdot 2$)이고 $\operatorname{ord}(a^3) = 4$($\gcd(3, 4) = 1$)이다. (2)에 의해 $(a^k b)^2 = a^{k-k+2} = a^2 \ne e$이고 $(a^k b)^4 = (a^2)^2 = e$이므로, (1)에서 $a$에 대해 한 것과 같이 위수는 $4$이다. $\operatorname{ord}(e) = 1$이다(원소의 위수의 (1)). 따라서 위수가 $2$인 원소는 $a^2$뿐이다.

**(5)** $a^2$은 $a^k$와 교환되고(지수법칙의 (1)), (2)에 의해 $a^2(a^k b) = a^{k+2} b$이고 $(a^k b)a^2 = a^{k-2} b$이며, $k + 2 \equiv k - 2 \pmod 4$이므로 이 둘은 같다. 따라서 $a^2 \in Z(Q_8)$이고 $e \in Z(Q_8)$이다([[subgroup-examples|부분군의 예와 교집합]]의 (5)). $a$와 $a^3$은 $b$와 교환되지 않는다. $ab = a^1 b$이고 (2)에 의해 $ba = a^{0-1}b = a^{-1}b$인데 $1 \not\equiv -1 \pmod 4$이므로 $ab \ne ba$이고, 같은 방법으로 $a^3 b \ne a^{-3}b = ba^3$이다. $a^k b$는 $a$와 교환되지 않는다. $a(a^k b) = a^{k+1} b$이고 $(a^k b)a = a^{k-1} b$인데 $k + 1 \not\equiv k - 1 \pmod 4$이기 때문이다. 따라서 $Z(Q_8) = \{e, a^2\}$이고, 중심이 $Q_8$ 전체가 아니므로 부분군의 예의 (5)에 의해 $Q_8$은 아벨군이 아니다.

**(6)** *목록의 집합.* 순환 부분군의 크기의 (1)과 (2)에 의해 $\langle b \rangle = \{e, b, b^2, b^3\} = \{e, b, a^2, a^2 b\}$이다($b^3 = b^2 b = a^2 b$). (2)에 의해 $(ab)^2 = a^2$, $(ab)^3 = a^2(ab) = a^3 b$이므로 $\langle ab \rangle = \{e, ab, a^2, a^3 b\}$이다. $\langle a^2 \rangle = \{e, a^2\}$이다. 이 여섯 집합은 [[cyclic-subgroup|순환 부분군]]의 (1), [[subgroup|부분군]]의 (4)에 의해 부분군이고, 원소의 개수(1, 2, 4, 4, 4, 8)와 원소로 서로 다르다($\langle a \rangle$, $\langle b \rangle$, $\langle ab \rangle$은 각각 $a$, $b$, $ab$를 품는 것이 하나뿐이다).

*다른 부분군은 없다.* $H$를 $Q_8$의 부분군이라 하자. $H$에 위수 $4$인 원소가 없으면 (4)에 의해 $H \subseteq \{e, a^2\}$이고, 부분군의 (1)에 의해 $e \in H$이므로 $H = \{e\}$이거나 $H = \{e, a^2\}$이다. $H$에 위수 $4$인 원소 $x$가 있으면 순환 부분군의 (2)에 의해 $\langle x \rangle \subseteq H$이다. (4)에 의해 $x$는 $a, a^3, b, a^2 b, ab, a^3 b$ 가운데 하나이고 위의 목록에서 $\langle x \rangle$은 $\langle a \rangle$, $\langle b \rangle$, $\langle ab \rangle$ 가운데 하나이며 원소가 $4$개이다. $H = \langle x \rangle$이면 목록에 있다. $H \ne \langle x \rangle$이면 $|H| > 4$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (2)). [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|H|$는 $8$의 양의 약수이므로, 소수 항목의 진술의 $1 \le |H| \le 8$과 $3, 5, 6, 7 \nmid 8$에 의해 $1, 2, 4, 8$ 가운데 하나이고, 따라서 $|H| = 8$이며 유한집합의 부분집합의 (2)에 의해 $H = Q_8$이다.

*정규.* $\{e\}$와 $Q_8$은 [[normal-subgroup|정규부분군]]의 (2)에 의해, $\{e, a^2\} = Z(Q_8)$은 정규부분군의 (5)에 의해 정규이다. 원소가 $4$개인 셋은 라그랑주 정리의 (1)에 의해 지표가 $2$이므로 [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 정규이다.

**(7)** $\varphi : D_4 \to Q_8$이 동형사상이라 하자. [[dihedral-group|이면체군]]의 (6)에 의해 $D_4$에서 $r^2$와 $s$는 위수가 $2$이고, 그 (3)에 의해 $r^2 \ne s$이다. [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 정수 $m$에서 $z^m = e$인 것은 정확히 $\varphi(z)^m = e$일 때이므로, 위수가 $2$인 원소의 상은 위수가 $2$이다. (4)에 의해 $\varphi(r^2) = a^2 = \varphi(s)$가 되어 $\varphi$가 단사라는 것에 어긋난다. 따라서 $D_4$와 $Q_8$은 동형이 아니다.

**(8)** *함수.* $\psi = \{(a^k, x^k) : k \in \mathbb{Z}\} \cup \{(a^k b, x^k y) : k \in \mathbb{Z}\}$로 두자. (3)에 의해 $Q_8$의 모든 원소는 이 가운데 한 꼴이고, (2)에 의해 $a^k$ 꼴이면서 $a^l b$ 꼴인 원소는 없다. $a^k = a^l$이면 $k \equiv l \pmod 4$이고 $\operatorname{ord}(x) = 4$이므로 원소의 위수의 (3)에 의해 $x^k = x^l$이다. $a^k b = a^l b$이면 같은 이유로 $x^k y = x^l y$이다. 따라서 $\psi$는 함수이고, 두 식을 만족하는 함수는 이것 하나뿐이다.

*곱의 규칙.* 판정 항목의 (1)을 $x$, $y$에 쓰고 $y^2 = x^2$을 넣으면 $(x^k y) x^l = x^{k-l} y$, $(x^k y)(x^l y) = x^{k-l+2}$이다. $x^k = x^l y$이면 $y = x^{k-l} \in \langle x \rangle$이 되어 가정에 어긋나고, $x^k = x^l$인 것은 정확히 $k \equiv l \pmod 4$일 때이며 $x^k y = x^l y$인 것은 정확히 $x^k = x^l$일 때이다.

*준동형과 단사.* (2)와 위의 규칙을 나란히 놓으면
$$\begin{aligned} \psi(a^k a^l) &= x^{k+l} \\ &= \psi(a^k)\psi(a^l), \\ \psi(a^k(a^l b)) &= x^{k+l} y \\ &= \psi(a^k)\psi(a^l b), \\ \psi((a^k b)a^l) &= x^{k-l} y \\ &= \psi(a^k b)\psi(a^l), \\ \psi((a^k b)(a^l b)) &= x^{k-l+2} \\ &= \psi(a^k b)\psi(a^l b) \end{aligned}$$
이다. $\psi(z) = \psi(w)$이면 위의 규칙에 의해 $z$, $w$는 같은 꼴이고 지수가 법 $4$로 합동이므로 (2)에 의해 $z = w$이다.

*상.* 정의에 의해 $\psi(Q_8) = \langle x \rangle \cup \langle x \rangle y$이고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 부분군이며, 군의 동형의 (4)와 (3)의 (iii)에 의해 $|\psi(Q_8)| = |Q_8| = 8$이다. $|G| = 8$이면 유한집합의 부분집합의 (2)에 의해 $\psi(Q_8) = G$이므로 $\psi$는 전단사인 준동형, 곧 동형사상이다.
:::

## 예시와 반례

:::example[Q₈에서 a와 b의 역할 바꾸기]
$x = b$, $y = a$로 두어 봅시다. (1)과 (4)에 의해 $\operatorname{ord}(b) = 4$이고 $a^2 = b^2$입니다. (6)에 의해 $\langle b \rangle = \{e, b, a^2, a^2 b\}$에 $a$가 없습니다. $aba^{-1}$은 (2)와 (3)으로 $a(a^0 b)a^{-1} = a^1 b \cdot a^{-1} = a^{1-(-1)} b = a^2 b$이고, $b^{-1} = b^3 = a^2 b$이므로 $aba^{-1} = b^{-1}$입니다. 따라서 (8)에 의해 $\psi(a^k) = b^k$, $\psi(a^k b) = b^k a$인 $\psi$는 $Q_8$에서 $Q_8$로의 동형사상입니다. $a$와 $b$는 이 군 안에서 역할을 바꿀 수 있습니다.
:::

:::counterexample[관계식은 같고 b²만 다른 D₄]
$D_4$에서 $r$과 $s$는 $\operatorname{ord}(r) = 4$, $s \notin \langle r \rangle$, $srs^{-1} = r^{-1}$을 만족하므로 (8)의 조건 가운데 $y^2 = x^2$만 빼고 모두 만족합니다. 그러나 $s^2 = e \ne r^2$이고, (7)에 의해 $D_4$는 $Q_8$과 동형이 아닙니다. 곧 (8)에서 $y^2 = x^2$을 빼면 결론이 성립하지 않습니다. 이 조건을 $y^2 = e$로 바꾼 것이 [[recognizing-dihedral-group|이면체군의 판정]]입니다.
:::

## 확인 질문

:::check[$Q_8$에서 $x^2 = a^2$인 원소 $x$는 몇 개인가?]
$6$개입니다. (4)에 의해 $a^k b$ 네 개는 제곱이 $a^2$입니다. $a^2 a^2 = a^4 = e$, $ee = e$이고, $a^2 = a^2$, $(a^3)^2 = a^6 = a^2$이므로 $a$와 $a^3$도 제곱이 $a^2$입니다. 곧 위수가 $4$인 여섯 원소가 전부입니다.
:::

:::check[$Q_8$을 진부분군 둘로 덮을 수 있는가?]
없습니다. 진부분군 $H$, $K$를 생각합니다. (6)에 의해 진부분군은 원소가 $4$개 이하입니다. 둘 중 하나가 원소 $2$개 이하이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $|H \cup K| \le |H| + |K| \le 6$입니다. 둘 다 원소가 $4$개이면 (6)에 의해 둘 다 $e$와 $a^2$을 품으므로 $|H \cap K| \ge 2$이고 $|H \cup K| = |H| + |K| - |H \cap K| \le 6$입니다. 어느 경우든 $|H \cup K| < 8$입니다.
:::
