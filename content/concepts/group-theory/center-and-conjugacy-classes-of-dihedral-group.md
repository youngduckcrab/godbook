---
title: 이면체군의 중심과 켤레류
title_en: Center and Conjugacy Classes of the Dihedral Group
aliases: [D_n의 중심, D_n의 켤레류, center of the dihedral group]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "이면체군 D_n에서 회전 r^l의 켤레류는 {r^l, r^(−l)}이고, 반사의 켤레류는 n이 홀수이면 반사 전체, n = 2q이면 반사 q개씩의 두 덩이이다. 중심은 n이 홀수이면 {e}, n = 2q이면 {e, r^q}이다."
requires: [set, function, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, division-theorem, integer-cancellation, divisibility, congruence-modulo-n, group, group-basic-properties, laws-of-exponents, power-in-a-group, subgroup-examples, order-of-an-element, conjugacy-class, dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "5.4절 Exercises, 연습문제 29(p.72)와 그 힌트(p.322), 연습문제 37(p.73); 14.2절 Example 14.13(p.171); 14.5절 Exercises, 연습문제 6(p.179); 10.1절 Example 10.7(p.127); 14.2절 Example 14.12(p.171)"
    checked: original
    note: "출처 연습문제 5.4.29(p.72)는 D_8, D_10, D_n 의 중심을 구하게 하고, 그 힌트(p.322)는 'n 이 홀수이면 항등원뿐이고, 짝수이면 항등원과 180° 회전'이라 적는다. 이것이 (4)이고, 180° 회전이 n = 2q 일 때의 r^q 이다. 출처 Example 14.13(p.171)은 D_4 의 중심이 {(1), (1 3)(2 4)} 이고 켤레류가 {(1 3), (2 4)}, {(1 4 3 2), (1 2 3 4)}, {(1 2)(3 4), (1 4)(2 3)} 이라 하며, 류 방정식을 8 = 2 + 2 + 2 + 2 로 적는다. 이것은 (5)를 n = 4 에 쓴 것과 같은 목록이고, 출처의 첫 '2' 는 원소가 하나인 켤레류 둘({(1)}, {(1 3)(2 4)}), 곧 중심을 한 덩이로 적은 것이다. 이 사이트의 class-equation 은 류 방정식을 켤레류의 크기의 합으로 적지 않고 |G| = |Z(G)| + |G − Z(G)| 와 합동 꼴로 진술하므로, 출처의 등식을 그대로 옮기지 않는다. 출처 연습문제 14.5.6(b)(p.179)은 D_5 의 켤레류와 류 방정식을 구하게 하고, 이것은 (5)를 n = 5 에 쓴 것과 같은 물음이다. (5)를 n = 3 에 쓴 켤레류 {e}, {r, r²}, 반사 셋은 출처 Example 14.12(p.171)가 적는 S_3 의 켤레류 {(1)}, {(1 2 3), (1 3 2)}, {(1 2), (1 3), (2 3)} 와 같은 모양이다. (1)의 둘째 식의 l = 1 인 경우 srs⁻¹ = r⁻¹ 은 출처 Example 10.7(p.127)과 연습문제 5.4.37 (a)(p.73)의 관계식이다. 출처는 D_n 의 원소를 정다각형의 강체 운동으로 다루고 이 항목은 dihedral-group 의 ℤ_n 위의 치환으로 다룬다. 반례 '위수가 같지만 켤레가 아닌 D₅의 두 회전'은 출처 연습문제 14.5.6(b)와 같은 군 D_5 의 켤레류를 다룬다. 확인 질문 '$D_8$에서 $r^2$와 켤레인 원소는 무엇인가?'와 '$D_{10}$에서 $rs$와 켤레인 반사는 몇 개이고 무엇인가?'는 출처 연습문제 5.4.29(p.72)와 같은 군 D_8, D_10 을 다룬다(출처의 물음은 중심이다)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₄ 의 위수 2 원소 셈, 짝수 n 의 반사 이름, 틀린 부정 주장 넷을 자기 검토가 고침). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n \ge 3$인 자연수 $n$에 대하여 $D_n$, $r$, $s$, 항등원 $e$, 회전과 반사, $\langle r \rangle$은 [[dihedral-group|이면체군]]의 것이다. 켤레, 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]]의 것이고, 중심 $Z(D_n)$은 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다.

1. (켤레의 식) 모든 정수 $k$, $l$에서 다음이 성립한다.
   $$\begin{aligned} r^k r^l (r^k)^{-1} &= r^l, \\ (r^k s) r^l (r^k s)^{-1} &= r^{-l}, \\ r^k (r^l s) (r^k)^{-1} &= r^{l+2k} s, \\ (r^k s)(r^l s)(r^k s)^{-1} &= r^{2k-l} s. \end{aligned}$$
2. (회전의 켤레류) 모든 정수 $l$에서 $\operatorname{cl}(r^l) = \{r^l, r^{-l}\}$이다. 이 집합의 원소가 하나인 것은 정확히 $n \mid 2l$일 때이다.
3. (반사의 켤레류) $l$이 정수라 하자.
   - (i) $\operatorname{cl}(r^l s) = \{r^{l+2k} s : k \in \mathbb{Z}\}$이다.
   - (ii) $n$이 홀수이면 $\operatorname{cl}(r^l s)$는 반사 전체의 집합이고 원소가 $n$개이다.
   - (iii) $n = 2q$인 정수 $q$가 있으면 $\operatorname{cl}(r^l s) = \{r^m s : m \in \mathbb{Z},\ m - l \text{은 짝수}\}$이고, 이 집합은 $q$개의 서로 다른 원소 $r^{l+2j} s$($0 \le j \le q - 1$)로 이루어진다. 반사 전체의 집합은 서로소인 두 켤레류 $\operatorname{cl}(s) = \{r^m s : m \text{은 짝수}\}$와 $\operatorname{cl}(rs) = \{r^m s : m \text{은 홀수}\}$의 합집합이다.
4. (중심) $n$이 홀수이면 $Z(D_n) = \{e\}$이다. $n = 2q$인 정수 $q$가 있으면 $Z(D_n) = \{e, r^q\}$이고 $e \ne r^q$이다. 어느 경우든 반사는 중심에 속하지 않는다.
5. (켤레류의 목록) 아래 목록의 집합들은 $D_n$의 켤레류이고, $D_n$의 모든 켤레류는 목록의 어느 하나와 같으며, 목록의 서로 다른 자리에 적은 집합은 서로 다르다.
   - (i) $n = 2q + 1$인 정수 $q$가 있으면: $\{e\}$, $1 \le k \le q$인 정수 $k$마다 $\{r^k, r^{-k}\}$, 반사 전체의 집합. 원소의 개수는 차례로 $1$, $2$, $n$이다.
   - (ii) $n = 2q$인 정수 $q$가 있으면: $\{e\}$, $\{r^q\}$, $1 \le k \le q - 1$인 정수 $k$마다 $\{r^k, r^{-k}\}$, $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$. 원소의 개수는 차례로 $1$, $1$, $2$, $q$, $q$이다.
:::

:::english
For a natural number $n \ge 3$, let $D_n$, $r$, $s$, the identity $e$, rotations and reflections, and $\langle r \rangle$ be as in the entry on the dihedral group. Conjugates and the conjugacy class $\operatorname{cl}(a)$ are as in the entry on conjugacy classes, and the center $Z(D_n)$ is as in (5) of the entry on examples of subgroups and intersections.

1. (Conjugation formulas) For all integers $k$, $l$ the following hold.
   $$\begin{aligned} r^k r^l (r^k)^{-1} &= r^l, \\ (r^k s) r^l (r^k s)^{-1} &= r^{-l}, \\ r^k (r^l s) (r^k)^{-1} &= r^{l+2k} s, \\ (r^k s)(r^l s)(r^k s)^{-1} &= r^{2k-l} s. \end{aligned}$$
2. (Classes of rotations) For every integer $l$, $\operatorname{cl}(r^l) = \{r^l, r^{-l}\}$. This set has exactly one element exactly when $n \mid 2l$.
3. (Classes of reflections) Let $l$ be an integer.
   - (i) $\operatorname{cl}(r^l s) = \{r^{l+2k} s : k \in \mathbb{Z}\}$.
   - (ii) If $n$ is odd, $\operatorname{cl}(r^l s)$ is the set of all reflections and has $n$ elements.
   - (iii) If $n = 2q$ for an integer $q$, then $\operatorname{cl}(r^l s) = \{r^m s : m \in \mathbb{Z},\ m - l \text{ is even}\}$, and this set consists of the $q$ distinct elements $r^{l+2j} s$ ($0 \le j \le q - 1$). The set of all reflections is the union of the two disjoint conjugacy classes $\operatorname{cl}(s) = \{r^m s : m \text{ is even}\}$ and $\operatorname{cl}(rs) = \{r^m s : m \text{ is odd}\}$.
4. (Center) If $n$ is odd, $Z(D_n) = \{e\}$. If $n = 2q$ for an integer $q$, then $Z(D_n) = \{e, r^q\}$ and $e \ne r^q$. In either case no reflection lies in the center.
5. (List of conjugacy classes) The sets in the list below are conjugacy classes of $D_n$, every conjugacy class of $D_n$ equals one of them, and sets written in different places of the list are different.
   - (i) If $n = 2q + 1$ for an integer $q$: $\{e\}$, the set $\{r^k, r^{-k}\}$ for each integer $k$ with $1 \le k \le q$, and the set of all reflections. Their numbers of elements are $1$, $2$ and $n$ respectively.
   - (ii) If $n = 2q$ for an integer $q$: $\{e\}$, $\{r^q\}$, the set $\{r^k, r^{-k}\}$ for each integer $k$ with $1 \le k \le q - 1$, $\operatorname{cl}(s)$ and $\operatorname{cl}(rs)$. Their numbers of elements are $1$, $1$, $2$, $q$ and $q$ respectively.
:::

## 직관

정다각형의 그림으로 보면, 회전을 켤레로 바꾸는 것은 "다른 자리에서 보고 같은 일을 하기"입니다. 돌려 놓고 회전한 뒤 되돌리면 같은 회전이고, 뒤집어 놓고 회전한 뒤 되돌리면 방향만 거꾸로 된 회전입니다. 그래서 $r^l$과 켤레인 것은 $r^l$과 $r^{-l}$뿐입니다((2)).

반사를 켤레로 바꾸면 축이 옮겨 갑니다. 한 칸 돌려 놓고 반사한 뒤 되돌리면 축도 한 칸 돌아간 반사가 되는데, 그 반사의 첨자는 $2$ 늘어납니다((1)의 $r^{l+2k}s$). 그래서 반사의 켤레류는 첨자를 $2$씩 바꿔서 닿는 반사 전체입니다. $n$이 홀수이면 $2$씩 바꿔도 법 $n$으로 모든 첨자에 닿고, $n$이 짝수이면 첨자의 홀짝이 바뀌지 않으므로 반사가 두 덩이로 갈립니다. 정육각형으로 말하면 꼭짓점을 지나는 축의 반사와 변의 가운데를 지나는 축의 반사가 서로 켤레가 아닙니다.

중심은 원소가 하나인 켤레류를 모은 것입니다. 반사는 늘 축이 다른 반사와 켤레이므로 중심에 없고, 회전 $r^l$은 $r^l = r^{-l}$일 때만 중심에 있습니다. 이것은 $r^l$이 항등원이거나 반 바퀴 회전일 때이고, 반 바퀴 회전은 $n$이 짝수일 때만 있습니다.

## 증명

:::idea
켤레를 구하는 원소 $g$는 $r^k$이거나 $r^k s$이므로, [[dihedral-group|이면체군]]의 곱의 규칙으로 네 식을 얻으면 켤레류는 지수의 집합으로 바뀐다. 회전은 $\pm l$, 반사는 $l + 2k$이고, 남은 일은 $2k$가 법 $n$으로 어떤 정수를 지나는지 따지는 것이다.
:::

:::hint
$n = 2q + 1$이면 $2(q + 1) = n + 1$이다. 따라서 $k = (q + 1)(m - l)$로 두면 $l + 2k$와 $m$은 법 $n$으로 합동이다.
:::

:::hint
중심은 [[conjugacy-class|켤레류]]의 (3)으로 원소가 하나인 켤레류에서 찾는다. $r^l = r^{-l}$은 $r^{2l} = e$와 같다.
:::

:::proof
정수의 계산과 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓰고, 정수의 부등식은 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을 쓴다. [[dihedral-group|이면체군]]을 이 증명에서 "이면체군"으로 부르고 그 번호로 인용한다. 이면체군의 (3)에 의해 정수 $a$, $b$에서 $r^a = r^b$, $r^a s = r^b s$인 것은 각각 정확히 $a \equiv b \pmod n$일 때이고 $r^a \ne r^b s$이다. 이것을 "(같음)"이라 부른다.

**(1)** 이면체군의 (4)에 의해 $(r^k)^{-1} = r^{-k}$, $(r^k s)^{-1} = r^k s$이다. 이면체군의 (3)의 네 곱셈 규칙을 차례로 쓰면
$$\begin{aligned} &r^k r^l r^{-k} = r^{k+l-k} = r^l, \\ &((r^k s) r^l)(r^k s) \\ &\quad = (r^{k-l} s)(r^k s) = r^{-l}, \\ &(r^k (r^l s)) r^{-k} \\ &\quad = (r^{k+l} s) r^{-k} = r^{l+2k} s, \\ &((r^k s)(r^l s))(r^k s) \\ &\quad = r^{k-l}(r^k s) = r^{2k-l} s \end{aligned}$$
이다. 세 원소의 곱의 묶음은 결합법칙에 의해 상관없다.

**(2)** 이면체군의 (2)에 의해 $D_n$의 원소 $g$는 어떤 정수 $k$에서 $r^k$이거나 $r^k s$이다. (1)에 의해 $g r^l g^{-1}$은 $r^l$이거나 $r^{-l}$이고, $g = e = r^0$이면 $r^l$, $g = s = r^0 s$이면 $r^{-l}$이다. 따라서 $\operatorname{cl}(r^l) = \{r^l, r^{-l}\}$이다. 이 집합의 원소가 하나인 것은 정확히 $r^l = r^{-l}$일 때, 곧 (같음)에 의해 $l \equiv -l \pmod n$일 때이다. $l - (-l) = 2l$이므로 이것은 [[congruence-modulo-n|합동]]의 정의에 의해 $n \mid 2l$인 것과 같다.

**(3)** (i) (1)에 의해 $g = r^k$이면 $g(r^l s)g^{-1} = r^{l+2k} s$이고, $g = r^k s$이면 $g(r^l s)g^{-1} = r^{2k-l} s = r^{l + 2(k - l)} s$이다. 따라서 $\operatorname{cl}(r^l s) \subseteq \{r^{l+2k} s : k \in \mathbb{Z}\}$이고, 거꾸로 $r^{l+2k}s$는 $g = r^k$로 얻으므로 두 집합은 같다.

(ii) $n = 2q + 1$인 정수 $q$가 있다. 반사 $r^m s$($m$은 정수)가 주어졌다고 하자. $k = (q + 1)(m - l)$로 두면
$$\begin{aligned} l + 2k &= l + (n + 1)(m - l) \\ &= m + n(m - l) \end{aligned}$$
이므로 $l + 2k \equiv m \pmod n$이고, (같음)에 의해 $r^{l+2k}s = r^m s$이다. (i)에 의해 $r^m s \in \operatorname{cl}(r^l s)$이다. 반사의 켤레는 (i)에 의해 반사이므로 $\operatorname{cl}(r^l s)$는 반사 전체의 집합이고, 이면체군의 (4)에 의해 원소가 $n$개이다.

(iii) $n = 2q$라 하자. $m = l + 2k$이면 $m - l = 2k$는 짝수이고, 거꾸로 $m - l = 2k$인 정수 $k$가 있으면 $m = l + 2k$이다. 따라서 (i)에 의해 $\operatorname{cl}(r^l s) = \{r^m s : m - l \text{은 짝수}\}$이다. 정수 $k$를 [[division-theorem|나눗셈 정리]]로 $k = qt + j$($0 \le j \le q - 1$)로 쓰면 $l + 2k = (l + 2j) + nt$이므로 (같음)에 의해 $r^{l+2k}s = r^{l+2j}s$이다. 따라서 $\operatorname{cl}(r^l s) = \{r^{l+2j}s : 0 \le j \le q - 1\}$이다. $0 \le j < j' \le q - 1$에서 $r^{l+2j}s = r^{l+2j'}s$이면 (같음)에 의해 $2(j' - j) = 2q t$인 정수 $t$가 있고 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $j' - j = qt$이다. 그런데 $1 \le j' - j \le q - 1$이므로 $t \le 0$이면 $qt \le 0$이고 $t \ge 1$이면 $qt \ge q$이어서(소수 항목의 (Z2), (Z3)) 모순이다. 따라서 이 $q$개의 원소는 서로 다르다.

$l = 0$, $l = 1$로 두면 $\operatorname{cl}(s) = \{r^m s : m \text{은 짝수}\}$, $\operatorname{cl}(rs) = \{r^m s : m - 1 \text{은 짝수}\}$이고, $m - 1$이 짝수인 것은 정확히 $m$이 홀수일 때이다($m - 1 = 2a$이면 $m = 2a + 1$이고 거꾸로도 그렇다). 모든 정수는 짝수이거나 홀수이므로 반사 $r^m s$는 둘 중 하나에 속한다. 두 켤레류에 같은 반사가 있으면 짝수 $m$과 홀수 $m'$에서 $r^m s = r^{m'} s$이고 (같음)에 의해 $m - m' = 2qt$가 되어, $m = m' + 2qt$는 홀수이면서 짝수가 된다. 이것은 짝수와 홀수에서 받아들인 사실에 어긋나므로 두 켤레류는 서로소이다.

**(4)** [[conjugacy-class|켤레류]]의 (3)에 의해 $a \in Z(D_n)$인 것은 정확히 $\operatorname{cl}(a) = \{a\}$일 때이다.

*반사.* (3)의 (i)에 의해 $r^{l+2}s \in \operatorname{cl}(r^l s)$이다. 이면체군의 (1)에 의해 $[2] \ne [0]$이므로 $l + 2 \not\equiv l \pmod n$이고, (같음)에 의해 $r^{l+2}s \ne r^l s$이다. 따라서 $\operatorname{cl}(r^l s) \ne \{r^l s\}$이고 반사는 중심에 속하지 않는다.

*회전.* (2)에 의해 $r^l \in Z(D_n)$인 것은 정확히 $n \mid 2l$일 때이고, 이면체군의 (5)에 의해 이것은 $r^{2l} = e$, 곧 $(r^l)^2 = e$([[laws-of-exponents|지수법칙]]의 (2))와 같다. $(r^l)^2 = e$이면 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(r^l) \mid 2$이고, $2$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 2$이므로 (Z1), (Z5)에 의해 $1$이나 $2$이다. 따라서 $\operatorname{ord}(r^l) = 1$, 곧 원소의 위수의 (1)에 의해 $r^l = e$이거나 $\operatorname{ord}(r^l) = 2$이다. 거꾸로 $r^l = e$이거나 $\operatorname{ord}(r^l) = 2$이면 $(r^l)^2 = e$이다. 이면체군의 (6)에 의해 위수가 $2$인 회전은 $n$이 홀수이면 없고, $n = 2q$이면 $r^q$ 하나뿐이다. 따라서 중심에 속하는 회전은 $n$이 홀수이면 $e$뿐이고 $n = 2q$이면 $e$와 $r^q$이다. $r^q$의 위수가 $2$이므로 원소의 위수의 (1)에 의해 $r^q \ne e$이다. 모든 원소는 회전이거나 반사이므로 (4)가 나온다.

**(5)** 목록의 집합들이 켤레류이고, 서로 다르며, $D_n$의 모든 원소가 그 가운데 하나에 속함을 보인다. 그러면 켤레류 $C$가 주어졌을 때 $C = \operatorname{cl}(a)$인 $a$가 있고, $a$가 속한 목록의 집합 $C' = \operatorname{cl}(b)$에 대하여 [[conjugacy-class|켤레류]]의 (1)에 의해 $a \in \operatorname{cl}(b)$에서 $\operatorname{cl}(a) = \operatorname{cl}(b)$, 곧 $C = C'$이다.

목록의 집합이 켤레류라는 것은 (2), (3)과 $\operatorname{cl}(e) = \{e\}$(켤레류의 (3)), $\operatorname{cl}(r^q) = \{r^q, r^{-q}\} = \{r^q\}$($n = 2q$이면 $q \equiv -q$)에서 나온다. 회전을 이면체군의 (4)에 의해 $0 \le j \le n - 1$인 $r^j$로 적는다.

(i) $n = 2q + 1$이라 하자. $1 \le k \le q$이면 $2 \le 2k \le 2q < n$이므로 $n \nmid 2k$이고(자연수 $2k$를 $n$이 나누면 $n \le 2k$), (2)에 의해 $\{r^k, r^{-k}\}$는 원소가 $2$개이다. 회전 $r^j$는 $j = 0$이면 $\{e\}$에, $1 \le j \le q$이면 $\{r^j, r^{-j}\}$에, $q + 1 \le j \le 2q$이면 $k = n - j$가 $1 \le k \le q$이고 $j \equiv -k$이므로 $\{r^k, r^{-k}\}$에 속한다. 반사는 반사 전체의 집합에 속한다. 서로 다름: 반사 전체의 집합은 회전을 품지 않으므로((같음)) 나머지와 다르고, $\{e\}$는 원소가 하나라 원소가 $2$개인 집합과 다르다. $1 \le k < k' \le q$에서 $\{r^k, r^{-k}\} = \{r^{k'}, r^{-k'}\}$이면 $r^k = r^{k'}$이거나 $r^k = r^{-k'}$이고, (같음)에 의해 $n \mid k' - k$이거나 $n \mid k + k'$이다. $1 \le k' - k < n$, $2 \le k + k' \le 2q < n$이므로 둘 다 일어나지 않는다. 원소의 개수는 위와 (3)의 (ii)에서 나온다.

(ii) $n = 2q$라 하자. $n \ge 3$이므로 $q \ge 2$이다($q \le 1$이면 $2q \le 2$). $1 \le k \le q - 1$이면 $2 \le 2k \le 2q - 2 < n$이므로 $n \nmid 2k$이고 $\{r^k, r^{-k}\}$는 원소가 $2$개이다. 회전 $r^j$는 $j = 0$이면 $\{e\}$에, $j = q$이면 $\{r^q\}$에, $1 \le j \le q - 1$이면 $\{r^j, r^{-j}\}$에, $q + 1 \le j \le 2q - 1$이면 $k = n - j$가 $1 \le k \le q - 1$이므로 $\{r^k, r^{-k}\}$에 속한다. 반사는 (3)의 (iii)에 의해 $\operatorname{cl}(s)$나 $\operatorname{cl}(rs)$에 속한다. 서로 다름: $\operatorname{cl}(s)$와 $\operatorname{cl}(rs)$는 (3)의 (iii)에 의해 서로소이고 반사만 품으므로 서로 다르고 회전의 집합들과 다르다. $\{e\} \ne \{r^q\}$는 (4)에서 나온다. 원소가 $2$개인 집합은 원소가 하나인 두 집합과 다르다. $1 \le k < k' \le q - 1$이면 $1 \le k' - k < n$, $2 \le k + k' \le 2q - 2 < n$이므로 (i)과 같은 이유로 $\{r^k, r^{-k}\} \ne \{r^{k'}, r^{-k'}\}$이다. 원소의 개수는 위와 (3)의 (iii)에서 나온다.
:::

## 예시와 반례

:::example[D₆의 켤레류 여섯 개]
$n = 6 = 2 \cdot 3$이므로 (5)의 (ii)에서 $q = 3$입니다. 켤레류는
$$\begin{gathered} \{e\}, \quad \{r^3\}, \quad \{r, r^5\}, \quad \{r^2, r^4\}, \\ \{s, r^2 s, r^4 s\}, \quad \{rs, r^3 s, r^5 s\} \end{gathered}$$
의 여섯 개이고, 원소의 개수를 더하면 $1 + 1 + 2 + 2 + 3 + 3 = 12 = |D_6|$입니다. 두 반사의 켤레류는 고정하는 꼭짓점으로도 구별됩니다. [[dihedral-group|이면체군]]의 (2)에 의해 반사 $r^m s$가 꼭짓점 $[c]$를 고정하는 것은 $[m - c] = [c]$, 곧 $6 \mid (m - 2c)$일 때입니다. $m$이 홀수이면 $m - 2c$가 홀수라 $6$의 배수(짝수)일 수 없으므로 $rs$, $r^3 s$, $r^5 s$는 꼭짓점을 고정하지 않고, $m = 2j$이면 $c = j$에서 $m - 2c = 0$이므로 $s$, $r^2 s$, $r^4 s$는 꼭짓점을 고정합니다. 중심은 (4)에 의해 $\{e, r^3\}$입니다.
:::

:::counterexample[위수가 같지만 켤레가 아닌 D₅의 두 회전]
[[conjugacy-class|켤레류]]의 (4)에 의해 켤레인 두 원소는 위수가 같습니다. 거꾸로는 성립하지 않을 수 있습니다. $D_5$에서 $r$과 $r^2$는 [[dihedral-group|이면체군]]의 (5)에 의해 둘 다 위수가 $5$입니다($\gcd(1, 5) = \gcd(2, 5) = 1$). 그런데 (2)에 의해 $\operatorname{cl}(r) = \{r, r^{-1}\} = \{r, r^4\}$이고, $r^2$는 이 집합에 없습니다. $r^2 = r$이나 $r^2 = r^4$이면 이면체군의 (3)에 의해 $5 \mid 1$이나 $5 \mid 2$가 되기 때문입니다. 따라서 $r$과 $r^2$는 위수가 같지만 켤레가 아닙니다.
:::

## 확인 질문

:::check[$D_8$에서 $r^2$와 켤레인 원소는 무엇인가?]
$r^2$와 $r^6$입니다. (2)에 의해 $\operatorname{cl}(r^2) = \{r^2, r^{-2}\}$이고, $-2 \equiv 6 \pmod 8$이므로 이면체군의 (3)에 의해 $r^{-2} = r^6$입니다. $8 \nmid 4$이므로 이 두 원소는 다릅니다.
:::

:::check[$D_{10}$에서 $rs$와 켤레인 반사는 몇 개이고 무엇인가?]
$5$개, 곧 $rs$, $r^3 s$, $r^5 s$, $r^7 s$, $r^9 s$입니다. $10 = 2 \cdot 5$이므로 (3)의 (iii)에 의해 $\operatorname{cl}(rs)$는 $m - 1$이 짝수, 곧 $m$이 홀수인 $r^m s$ 전체이고, $q = 5$개의 서로 다른 원소 $r^{1+2j}s$($0 \le j \le 4$)로 이루어집니다.
:::
