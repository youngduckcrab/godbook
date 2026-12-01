---
title: 이면체군의 부분군
title_en: Subgroups of the Dihedral Group
aliases: [D_n의 부분군, D_n의 정규부분군, 회전의 부분군, subgroups of the dihedral group]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "이면체군 D_n의 부분군은 회전만으로 된 ⟨r^m⟩(m은 n의 양의 약수)이거나, ⟨r^m⟩에 반사 r^(k+mj)s 전체를 더한 것이다. 회전 전체 ⟨r⟩는 지표가 2인 정규부분군이고, 정규부분군을 모두 적으며, D_n은 가해군이다. D₄의 부분군 열 개를 적는다."
requires: [set, subset, function, finite-set, subset-of-finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, division-theorem, divisibility, congruence-modulo-n, integers-modulo-n, group, group-basic-properties, subgroup, subgroup-criteria, subgroup-examples, power-in-a-group, laws-of-exponents, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, order-of-a-power, subgroups-of-cyclic-groups, left-coset, lagrange-theorem, normal-subgroup, index-two-subgroup-is-normal, quotient-group, order-divides-group-order, classification-of-cyclic-groups, number-groups, group-isomorphism, conjugacy-class, solvable-group, dihedral-group, center-and-conjugacy-classes-of-dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "10.1절 Example 10.7(p.127); 10.4절 Exercises, 연습문제 2(p.131); 13.2절 Example 13.12(p.162); 13.4절 Exercises, 연습문제 16(p.166)과 그 힌트(p.327); 4.1절 Figure 4.8(p.47); 9.2절 Example 9.25(p.120); 9.4절 Exercises, 연습문제 12(p.122); 23.2절 Example 23.25 와 Figure 23.26(p.301–302)"
    checked: original
    note: "출처 Example 10.7(p.127)은 r 가 D_n 의 회전 전체인 순환 부분군 R_n 을 생성하고, srs⁻¹ = srs = r⁻¹ ∈ R_n 이므로 R_n 이 정규부분군이며, D_n/R_n 은 원소가 정확히 둘이라 Z_2 와 동형이라고 적는다. 이것이 (1)이다. 출처는 정규성을 s 에 의한 켤레 하나로만 말하고, 이 항목은 지표가 2 라는 것으로 보인다(index-two-subgroup-is-normal). 출처 연습문제 10.4.2(p.131)는 D_4 의 부분군을 모두 찾고 어느 것이 정규인지 묻는다. 이것이 (6)이다. 같은 D_4 의 부분군 열 개는 출처 23.2절 Example 23.25(p.301–302)에서 x⁴ − 2 의 갈루아 군이 D_4 와 동형이라는 것과 함께 Figure 23.26(b)의 부분군 격자로 그려진다. 출처 연습문제 13.4.16(p.166)은 D_n 이 가해군임을 보이게 하고, 그 힌트(p.327)는 'D_n 이 지표 2 인 순환 부분군을 갖는다는 것을 쓰라'고 한다. (5)가 그 길이다. 출처 4.1절 Figure 4.8(p.47)은 S_3 의 부분군 여섯 개({id}, {id, ρ₁, ρ₂}, {id, μ₁}, {id, μ₂}, {id, μ₃}, S_3)를 그리고, 이것은 (3)을 n = 3 에 쓴 목록과 같은 대상이다(D_3 과 S_3 의 동형은 이 항목에서 쓰지 않는다). 반례 'D₄에서 정규성이 옮아가지 않는 예'는 출처 Example 13.12(p.162)의 'D_4 ⊃ {(1), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} ⊃ {(1), (1 2)(3 4)} ⊃ {(1)} 에서 {(1), (1 2)(3 4)} 는 D_4 의 정규부분군이 아니다'와 같은 발상이다. 확인 질문 '$n \\ge 3$일 때 $\\{e, r^k s\\}$는 $D_n$의 정규부분군인가?'는 같은 Example 13.12 의 '{(1), (1 2)(3 4)} 는 D_4 의 정규부분군이 아니다'를 일반 n 으로 본 것이다. 출처 9.2절 Example 9.25(p.120)는 D_6 의 부분군 {id, r², r⁴, s, r²s, r⁴s} 와 {id, r³} 을 다루고, 이것은 (3)의 m = 2, k = 0 인 부분군과 m = 3 인 ⟨r³⟩ 을 n = 6 에서 본 것이다. 예시 'D₁₂에서 원소가 6개인 부분군'은 출처 연습문제 9.4.12(p.122, S_4 와 D_12 는 동형이 아니다)와 같은 군 D_12 를 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₄ 의 위수 2 원소 셈, 짝수 n 의 반사 이름, 틀린 부정 주장 넷을 자기 검토가 고침). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n \ge 3$인 자연수 $n$에 대하여 $D_n$, $r$, $s$, 항등원 $e$, 회전과 반사, $\langle r \rangle$은 [[dihedral-group|이면체군]]의 것이다. 부분군, 정규부분군, 오른쪽 잉여류 $Ha$, 몫군, 지표 $[G : H]$는 [[subgroup|부분군]], [[normal-subgroup|정규부분군]], [[left-coset|잉여류]]의 (7), [[quotient-group|몫군]], [[lagrange-theorem|라그랑주 정리]]의 것이다. $m$이 $m \mid n$인 자연수이면 $n = m \cdot n'$인 정수 $n'$을 $n'$으로 쓴다($n'$은 자연수이다).

1. (회전 전체) $\langle r \rangle$은 원소가 $n$개인 $D_n$의 순환 부분군이고, $[D_n : \langle r \rangle] = 2$이며, $\langle r \rangle$은 $D_n$의 정규부분군이다. $D_n/\langle r \rangle = \{\langle r \rangle, s\langle r \rangle\}$이고 $s\langle r \rangle$은 반사 전체의 집합이며, $D_n/\langle r \rangle \cong (\mathbb{Z}_2, +)$이다.
2. (부분군 안의 회전) $H$가 $D_n$의 부분군이면, $r^m \in H$인 자연수 $m$ 가운데 가장 작은 것이 있고, 그것을 $m$이라 하면 $m \mid n$이며, 모든 정수 $k$에서 $r^k \in H$인 것은 정확히 $m \mid k$일 때이다. 또 $H \cap \langle r \rangle = \langle r^m \rangle$이고, $m \mid n$이며 $H \cap \langle r \rangle = \langle r^{m'} \rangle$인 자연수 $m'$은 $m$뿐이다. 자연수 $m$이 $m \mid n$이면 $\langle r^m \rangle = \{r^{mj} : 0 \le j \le n' - 1\}$이고 이 $n'$개의 원소는 서로 다르다.
3. (부분군의 목록) $m$이 $m \mid n$인 자연수이고 $k$가 $0 \le k \le m - 1$인 정수이면
   $$\begin{aligned} &\langle r^m \rangle \cup \langle r^m \rangle (r^k s), \\ &\langle r^m \rangle (r^k s) = \{r^{k + mj} s : j \in \mathbb{Z}\} \end{aligned}$$
   의 첫째 집합은 원소가 $2n'$개인 $D_n$의 부분군이다. $D_n$의 부분군 $H$는 반사를 품지 않으면 (2)의 $m$에 대하여 $H = \langle r^m \rangle$이고, 반사를 품으면 (2)의 $m$과 $0 \le k \le m - 1$인 정수 $k$ 하나에 대하여 $H = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$이다. 서로 다른 $m$에 대한 $\langle r^m \rangle$들, 서로 다른 쌍 $(m, k)$에 대한 $\langle r^m \rangle \cup \langle r^m \rangle (r^k s)$들은 서로 다르고, 앞의 것과 뒤의 것도 서로 다르다.
4. (정규부분군) $m \mid n$인 모든 자연수 $m$에서 $\langle r^m \rangle$은 $D_n$의 정규부분군이다. (3)의 $\langle r^m \rangle \cup \langle r^m \rangle (r^k s)$가 $D_n$의 정규부분군인 것은 정확히 $m = 1$이거나 $m = 2$일 때이다. $m = 1$이면 이 부분군은 $D_n$이고, $m = 2$는 $n$이 짝수일 때만 있으며 그때 이 꼴의 부분군은 $\langle r^2 \rangle \cup \langle r^2 \rangle s$와 $\langle r^2 \rangle \cup \langle r^2 \rangle (rs)$ 둘이다. 따라서 $D_n$의 정규부분군은 정확히 $\langle r^m \rangle$($m \mid n$), $D_n$, 그리고 $n$이 짝수일 때의 이 두 부분군이다.
5. (가해군) $H_0 = \{e\}$, $H_1 = \langle r \rangle$, $H_2 = D_n$인 길이 $2$인 열은 $D_n$의 [[solvable-group|가해열]]이다. 따라서 $D_n$은 가해군이다.
6. ($D_4$의 부분군) $D_4$의 부분군은 정확히 다음 열 개이고, 서로 다르다.
   $$\begin{gathered} \{e\}, \quad \{e, r^2\}, \quad \langle r \rangle, \\ \{e, s\}, \quad \{e, rs\}, \\ \{e, r^2 s\}, \quad \{e, r^3 s\}, \\ \{e, r^2, s, r^2 s\}, \\ \{e, r^2, rs, r^3 s\}, \quad D_4 \end{gathered}$$
   이 가운데 정규부분군은 $\{e\}$, $\{e, r^2\}$, $\langle r \rangle$, $\{e, r^2, s, r^2 s\}$, $\{e, r^2, rs, r^3 s\}$, $D_4$의 여섯 개이다. 원소가 $4$개인 부분군은 $\langle r \rangle$, $\{e, r^2, s, r^2 s\}$, $\{e, r^2, rs, r^3 s\}$의 셋이고 모두 $r^2$를 품는다. 원소가 $2$개인 정규부분군은 $\{e, r^2\}$뿐이고, 이것은 $D_4$의 중심이다.
:::

:::english
For a natural number $n \ge 3$, let $D_n$, $r$, $s$, the identity $e$, rotations and reflections, and $\langle r \rangle$ be as in the entry on the dihedral group. Subgroups, normal subgroups, right cosets $Ha$, quotient groups and the index $[G : H]$ are as in the entries on subgroups, normal subgroups, cosets (7), quotient groups and Lagrange's theorem. If $m$ is a natural number with $m \mid n$, we write $n'$ for the integer with $n = m \cdot n'$ ($n'$ is a natural number).

1. (All rotations) $\langle r \rangle$ is a cyclic subgroup of $D_n$ with $n$ elements, $[D_n : \langle r \rangle] = 2$, and $\langle r \rangle$ is a normal subgroup of $D_n$. $D_n/\langle r \rangle = \{\langle r \rangle, s\langle r \rangle\}$, $s\langle r \rangle$ is the set of all reflections, and $D_n/\langle r \rangle \cong (\mathbb{Z}_2, +)$.
2. (Rotations in a subgroup) If $H$ is a subgroup of $D_n$, there is a least natural number $m$ with $r^m \in H$; for this $m$ we have $m \mid n$, and for every integer $k$, $r^k \in H$ exactly when $m \mid k$. Moreover $H \cap \langle r \rangle = \langle r^m \rangle$, and $m$ is the only natural number $m'$ with $m' \mid n$ and $H \cap \langle r \rangle = \langle r^{m'} \rangle$. If $m$ is a natural number with $m \mid n$, then $\langle r^m \rangle = \{r^{mj} : 0 \le j \le n' - 1\}$ and these $n'$ elements are distinct.
3. (List of subgroups) If $m$ is a natural number with $m \mid n$ and $k$ is an integer with $0 \le k \le m - 1$, then in
   $$\begin{aligned} &\langle r^m \rangle \cup \langle r^m \rangle (r^k s), \\ &\langle r^m \rangle (r^k s) = \{r^{k + mj} s : j \in \mathbb{Z}\} \end{aligned}$$
   the first set is a subgroup of $D_n$ with $2n'$ elements. A subgroup $H$ of $D_n$ that contains no reflection is $H = \langle r^m \rangle$ for the $m$ of (2), and one that contains a reflection is $H = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$ for the $m$ of (2) and exactly one integer $k$ with $0 \le k \le m - 1$. The groups $\langle r^m \rangle$ for different $m$ are different, the groups $\langle r^m \rangle \cup \langle r^m \rangle (r^k s)$ for different pairs $(m, k)$ are different, and no group of the first kind equals one of the second kind.
4. (Normal subgroups) For every natural number $m$ with $m \mid n$, $\langle r^m \rangle$ is a normal subgroup of $D_n$. The subgroup $\langle r^m \rangle \cup \langle r^m \rangle (r^k s)$ of (3) is a normal subgroup of $D_n$ exactly when $m = 1$ or $m = 2$. If $m = 1$ this subgroup is $D_n$; $m = 2$ occurs only when $n$ is even, and then the subgroups of this form are the two subgroups $\langle r^2 \rangle \cup \langle r^2 \rangle s$ and $\langle r^2 \rangle \cup \langle r^2 \rangle (rs)$. Hence the normal subgroups of $D_n$ are exactly the $\langle r^m \rangle$ ($m \mid n$), $D_n$, and, when $n$ is even, these two subgroups.
5. (Solvable) The sequence of length $2$ with $H_0 = \{e\}$, $H_1 = \langle r \rangle$, $H_2 = D_n$ is a solvable series of $D_n$. Hence $D_n$ is solvable.
6. (Subgroups of $D_4$) The subgroups of $D_4$ are exactly the following ten, and they are distinct.
   $$\begin{gathered} \{e\}, \quad \{e, r^2\}, \quad \langle r \rangle, \\ \{e, s\}, \quad \{e, rs\}, \\ \{e, r^2 s\}, \quad \{e, r^3 s\}, \\ \{e, r^2, s, r^2 s\}, \\ \{e, r^2, rs, r^3 s\}, \quad D_4 \end{gathered}$$
   Among them the normal subgroups are the six subgroups $\{e\}$, $\{e, r^2\}$, $\langle r \rangle$, $\{e, r^2, s, r^2 s\}$, $\{e, r^2, rs, r^3 s\}$ and $D_4$. The subgroups with $4$ elements are the three subgroups $\langle r \rangle$, $\{e, r^2, s, r^2 s\}$ and $\{e, r^2, rs, r^3 s\}$, and all of them contain $r^2$. The only normal subgroup with $2$ elements is $\{e, r^2\}$, and it is the center of $D_4$.
:::

## 직관

$D_n$의 부분군에 든 회전들은 회전 전체 $\langle r \rangle$이라는 순환군의 부분군을 이루므로 "$m$칸씩 돌리기" $\langle r^m \rangle$ 꼴입니다((2)). 부분군에 반사가 하나라도 있으면, 두 반사의 곱은 회전이므로 그 부분군의 반사들은 첨자가 서로 $m$의 배수만큼 차이 나야 하고, 거꾸로 그런 반사를 모두 넣으면 부분군이 됩니다. 그래서 부분군은 $m$과, 그 반사들의 첨자를 $m$으로 나눈 나머지 $k$로 정해집니다((3)).

정규부분군은 켤레를 해도 빠져나가지 않는 부분군입니다. 회전의 켤레는 회전이고 $r^l$의 켤레는 $r^{\pm l}$이므로 $\langle r^m \rangle$은 늘 정규입니다. 반사 $r^k s$의 켤레에는 첨자가 $2$ 늘어난 $r^{k+2}s$가 들어 있으므로, 반사를 품는 부분군이 정규이려면 반사들의 첨자의 간격 $m$이 $2$를 나누어야 합니다((4)).

## 증명

:::idea
회전 전체 $\langle r \rangle$은 지표 $2$인 순환 부분군이다. 부분군 $H$와 $\langle r \rangle$의 교집합은 순환군의 부분군이므로 $\langle r^m \rangle$이고, $H$의 반사 $r^a s$ 하나를 정하면 $r^b s \in H$인 것은 $(r^b s)(r^a s) = r^{b-a} \in H$, 곧 $m \mid b - a$인 것과 같다.
:::

:::hint
[[subgroups-of-cyclic-groups|순환군의 부분군]]의 (1)을 순환군 $\langle r \rangle$과 그 부분군 $H \cap \langle r \rangle$에 쓴다.
:::

:::hint
반사를 품는 부분군이 정규이면 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 켤레류]]의 (3)의 (i)에 의해 $r^k s$와 함께 $r^{k+2}s$도 품는다.
:::

:::proof
정수의 계산과 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓰고, 정수의 부등식은 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을 쓴다. 자연수 $a$, $b$가 $a \mid b$이면 $a \le b$라는 것은 [[prime-number|소수]]의 진술의 "양의 약수 $d$는 $1 \le d \le n$"이다. [[dihedral-group|이면체군]]을 "이면체군"으로 부르고, 그 (3)에 의해 정수 $a$, $b$에서 $r^a = r^b$, $r^a s = r^b s$인 것이 각각 정확히 $a \equiv b \pmod n$일 때이고 $r^a \ne r^b s$라는 것을 "(같음)"이라 부른다.

**(1)** [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $\langle r \rangle$은 $S_{\mathbb{Z}_n}$의 부분군이고, 이면체군의 (4)에 의해 $\langle r \rangle \subseteq D_n$이며 $D_n$은 $S_{\mathbb{Z}_n}$의 부분군이므로 [[subgroup|부분군]]의 (6)에 의해 $\langle r \rangle$은 $D_n$의 부분군이다. 순환 부분군의 (6)에 의해 군 $\langle r \rangle$은 순환군이고, 이면체군의 (4)에 의해 원소가 $n$개이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $2n = |D_n| = [D_n : \langle r \rangle] \cdot n$이고 $2n = 2 \cdot n$이므로, 그 항목의 유일성에 의해 $[D_n : \langle r \rangle] = 2$이다. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $\langle r \rangle$은 정규부분군이다. $s \notin \langle r \rangle$이므로((같음)) 그 항목의 (1)에 의해 $D_n/\langle r \rangle = \{\langle r \rangle, s\langle r \rangle\}$이고 $s\langle r \rangle = D_n - \langle r \rangle$이다. 이면체군의 (2), (3)에 의해 $D_n - \langle r \rangle$은 반사 전체의 집합이다.

[[quotient-group|몫군]]의 (5)에 의해 군 $D_n/\langle r \rangle$은 원소가 $2$개이다. $2$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 2$이므로 (Z1), (Z5)에 의해 $1$이나 $2$이다. $1 \ne 2$이므로 $2$의 양의 약수는 정확히 두 개이고, 소수의 정의에 의해 $2$는 소수이다. 따라서 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)에 의해 $D_n/\langle r \rangle$은 순환군이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $D_n/\langle r \rangle \cong (\mathbb{Z}_2, +)$이다.

**(2)** $H$를 $D_n$의 부분군이라 하자. [[subgroup-examples|부분군의 예와 교집합]]의 (4)에 의해 $H \cap \langle r \rangle$은 $D_n$의 부분군이고, 부분군의 (6)에 의해 군 $\langle r \rangle$의 부분군이다. 군 $\langle r \rangle$은 $r$을 생성원으로 갖는 원소 $n$개의 순환군이다. [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 $r$의 거듭제곱은 $\langle r \rangle$에서 계산해도 같다. [[subgroups-of-cyclic-groups|순환군의 부분군]]의 (1)을 순환군 $\langle r \rangle$과 부분군 $H \cap \langle r \rangle$에 쓰면, $\langle r \rangle$이 유한군이므로 $\{m \in \mathbb{N} : r^m \in H \cap \langle r \rangle\}$은 공집합이 아니고 그 최소 원소 $m$은 $m \mid n$을 만족하며, 모든 정수 $k$에서 $r^k \in H \cap \langle r \rangle$인 것은 정확히 $m \mid k$일 때이고 $H \cap \langle r \rangle = \langle r^m \rangle$이다. $r^k$는 늘 $\langle r \rangle$에 속하므로 $r^k \in H \cap \langle r \rangle$인 것은 $r^k \in H$인 것과 같다. 따라서 $m$은 $r^m \in H$인 가장 작은 자연수이고 (2)의 첫 두 문장이 나온다.

$m'$이 $m' \mid n$인 자연수이고 $H \cap \langle r \rangle = \langle r^{m'} \rangle$이라 하자. $r^{m'} \in H$이므로 $m \mid m'$이다. $r^m \in \langle r^{m'} \rangle$이므로 [[laws-of-exponents|지수법칙]]의 (2)에 의해 $r^m = (r^{m'})^j = r^{m'j}$인 정수 $j$가 있고, (같음)에 의해 $m - m'j = nt$인 정수 $t$가 있다. $n = m' \cdot n''$인 정수 $n''$이 있으므로 $m = m'(j + n''t)$이고 $m' \mid m$이다. 두 자연수가 서로를 나누므로 $m \le m' \le m$이고 $m' = m$이다.

$m \mid n$이고 $n = m \cdot n'$이면 이면체군의 (5)에 의해 $\operatorname{ord}(r) = n$이므로 [[order-of-a-power|거듭제곱의 위수]]의 (4)에 의해 $\operatorname{ord}(r^m) = n'$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\langle r^m \rangle = \{(r^m)^j : 0 \le j \le n' - 1\}$이고 이 $n'$개의 원소는 서로 다르다. 지수법칙의 (2)에 의해 $(r^m)^j = r^{mj}$이다.

**(3)** *부분군이다.* $m \mid n$, $0 \le k \le m - 1$이라 하고 $K = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$로 두자. [[cyclic-subgroup|순환 부분군]]의 정의와 지수법칙의 (2)에 의해 $\langle r^m \rangle = \{r^{mi} : i \in \mathbb{Z}\}$이고, 오른쪽 잉여류의 정의에 의해 $\langle r^m \rangle (r^k s) = \{r^{mi}(r^k s) : i \in \mathbb{Z}\}$이며, 이면체군의 (3)에 의해 $r^{mi}(r^k s) = r^{k + mi} s$이다. $e = r^{m \cdot 0} \in K$이다. 정수 $i$, $j$에 대하여 이면체군의 (3)에 의해
$$\begin{aligned} r^{mi} r^{mj} &= r^{m(i+j)}, \\ r^{mi}(r^{k+mj}s) &= r^{k+m(i+j)}s, \\ (r^{k+mj}s) r^{mi} &= r^{k+m(j-i)}s, \\ (r^{k+mi}s)(r^{k+mj}s) &= r^{m(i-j)} \end{aligned}$$
이므로 $K$는 곱에 대해 닫혀 있다. 이면체군의 (4)에 의해 $(r^{mi})^{-1} = r^{m(-i)} \in K$이고 반사의 역원은 자신이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $K$는 $S_{\mathbb{Z}_n}$의 부분군이고, $K \subseteq D_n$이므로 부분군의 (6)에 의해 $D_n$의 부분군이다. (2)에 의해 $\langle r^m \rangle$은 원소가 $n'$개이고, [[left-coset|잉여류]]의 (7)에 의해 $\langle r^m \rangle (r^k s)$도 원소가 $n'$개이다. 앞의 것은 회전만, 뒤의 것은 반사만 품으므로 (같음)에 의해 서로소이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|K| = 2n'$이다.

*모든 부분군이 이 꼴이다.* $H$를 $D_n$의 부분군이라 하고 $m$을 (2)의 것이라 하자. 이면체군의 (2)에 의해 $D_n$의 원소는 회전이거나 반사이다. $H$가 반사를 품지 않으면 $H \subseteq \langle r \rangle$이므로 $H = H \cap \langle r \rangle = \langle r^m \rangle$이다.

$H$가 반사를 품으면 $r^a s \in H$인 정수 $a$가 있다. 정수 $b$에 대하여 $r^b s \in H$이면 $(r^b s)(r^a s) = r^{b-a} \in H$이고, 거꾸로 $r^{b-a} \in H$이면 $r^{b-a}(r^a s) = r^b s \in H$이다(이면체군의 (3)). 따라서 (2)에 의해 $r^b s \in H$인 것은 정확히 $m \mid (b - a)$일 때이다. [[division-theorem|나눗셈 정리]]에 의해 $a = mu + k$, $0 \le k \le m - 1$인 정수 $u$, $k$가 있고, $b - a = (b - k) - mu$이므로 $m \mid (b - a)$인 것은 정확히 $m \mid (b - k)$, 곧 $b = k + mj$인 정수 $j$가 있을 때이다. 따라서 $H$의 반사 전체는 $\{r^{k + mj}s : j \in \mathbb{Z}\} = \langle r^m \rangle (r^k s)$이고, $H$의 회전 전체는 $H \cap \langle r \rangle = \langle r^m \rangle$이므로 $H = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$이다.

*서로 다르다.* 앞의 꼴의 부분군은 반사를 품지 않고 뒤의 꼴은 반사 $r^k s$를 품으므로 서로 다르다. $\langle r^m \rangle = \langle r^{m'} \rangle$($m, m' \mid n$)이면 $H = \langle r^m \rangle$에 (2)를 쓸 때 $H \cap \langle r \rangle = \langle r^m \rangle = \langle r^{m'} \rangle$이므로 (2)의 유일성에 의해 $m$과 $m'$은 둘 다 $H$의 (2)의 수와 같아 $m = m'$이다. $K = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$와 $K' = \langle r^{m'} \rangle \cup \langle r^{m'} \rangle (r^{k'} s)$가 같다고 하자. $K \cap \langle r \rangle = \langle r^m \rangle$이고 $K' \cap \langle r \rangle = \langle r^{m'} \rangle$이므로((같음)) 같은 이유로 $m = m'$이다. $r^k s \in K'$이므로 $r^k s = r^{k' + mj} s$인 정수 $j$가 있고, (같음)에 의해 $k - k' - mj = nt$인 정수 $t$가 있다. $n = m n'$이므로 $k - k' = m(j + n't)$이다. $0 \le k, k' \le m - 1$이므로 $-(m - 1) \le k - k' \le m - 1$이고, $j + n't \ge 1$이면 $k - k' \ge m$, $j + n't \le -1$이면 $k - k' \le -m$이어서 모순이다. 따라서 $j + n't = 0$이고 $k = k'$이다. 같은 꼴 안에서 첨자가 다르면 부분군이 다르다는 것이 이것이다. 끝으로 (2)의 $m$은 $H$로 정해지고 위에서 $k$는 $H$의 반사 전체 $\langle r^m \rangle (r^k s)$로 정해지므로, 부분군 $H$를 나타내는 $k$는 하나뿐이다.

**(4)** [[conjugacy-class|켤레류]]의 (5)에 의해 $D_n$의 부분군 $N$이 정규인 것은 정확히 모든 $a \in N$에서 $\operatorname{cl}(a) \subseteq N$일 때이다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]를 "켤레류 항목"이라 부른다.

$a = r^{mi} \in \langle r^m \rangle$이면 켤레류 항목의 (2)에 의해 $\operatorname{cl}(a) = \{r^{mi}, r^{m(-i)}\} \subseteq \langle r^m \rangle$이므로 $\langle r^m \rangle$은 정규이다.

$K = \langle r^m \rangle \cup \langle r^m \rangle (r^k s)$가 정규라 하자. 켤레류 항목의 (3)의 (i)에 의해 $r^{k+2}s \in \operatorname{cl}(r^k s) \subseteq K$이다. $r^{k+2}s$는 반사이므로 $\langle r^m \rangle (r^k s)$에 속하고, $r^{k+2}s = r^{k+mj}s$인 정수 $j$가 있다. (같음)에 의해 $(k + 2) - (k + mj) = nt$인 정수 $t$가 있고, $n = mn'$이므로 $2 = m(j + n't)$, 곧 $m \mid 2$이다. $2$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 $1 \le d \le 2$이므로 (Z1), (Z5)에 의해 $1$이나 $2$이다. 따라서 $m = 1$이거나 $m = 2$이다. 거꾸로 $m = 1$이면 $n' = n$이고 $|K| = 2n = |D_n|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $K = D_n$이며, [[normal-subgroup|정규부분군]]의 (2)에 의해 정규이다. $m = 2$이면 $2 \mid n$이므로 $n$은 짝수이고, $k \in \{0, 1\}$이며 $|K| = 2n'$, $n = 2n'$이다. 라그랑주 정리의 (1)에 의해 $2n = [D_n : K] \cdot n$이므로 $[D_n : K] = 2$이고, 지표가 2인 부분군은 정규부분군이다의 (3)에 의해 $K$는 정규이다. $k = 0$, $k = 1$일 때 $r^0 s = s$, $r^1 s = rs$이므로 이 두 부분군이 진술의 둘이다. (3)에 의해 모든 부분군이 $\langle r^m \rangle$이거나 $K$ 꼴이므로 정규부분군의 목록이 나온다.

**(5)** [[solvable-group|가해군]]의 정의를 확인한다. $H_0 = \{e\} \subseteq \langle r \rangle \subseteq D_n$이다. 정규부분군의 (2)에 의해 $\{e\}$는 군 $\langle r \rangle$의 정규부분군이고, (1)에 의해 $\langle r \rangle$은 $D_n$의 정규부분군이므로 이 열은 부분정규열이다. 순환 부분군의 (3)에 의해 군 $\langle r \rangle$은 아벨군이므로 몫군의 (4)에 의해 $\langle r \rangle/\{e\}$는 아벨군이다. (1)에 의해 $D_n/\langle r \rangle$은 순환군이고, 순환 부분군의 (6)에 의해 순환군은 아벨군이다. 따라서 이 열은 가해열이고 $D_n$은 가해군이다.

**(6)** $n = 4$의 양의 약수는 $1$, $2$, $4$이다(약수 $d$는 $1 \le d \le 4$이고 $3 \nmid 4$). (2)와 (3)에 의해 반사를 품지 않는 부분군은 $\langle r \rangle$($m = 1$), $\langle r^2 \rangle = \{e, r^2\}$($m = 2$, $n' = 2$), $\langle r^4 \rangle = \{e\}$($m = 4$, $r^4 = e$)이다. 반사를 품는 부분군은 $m = 1$, $k = 0$의 $\langle r \rangle \cup \langle r \rangle s = D_4$, $m = 2$, $k = 0, 1$의
$$\begin{aligned} \{e, r^2\} \cup \{s, r^2 s\}, \\ \{e, r^2\} \cup \{rs, r^3 s\}, \end{aligned}$$
$m = 4$, $k = 0, 1, 2, 3$의 $\{e\} \cup \{r^k s\}$이다. 여기서 $\langle r^m \rangle (r^k s) = \{r^{k+mj}s : 0 \le j \le n' - 1\}$인 것은 (2)의 목록과 이면체군의 (3)에서 나온다. (3)에 의해 이 열 개는 서로 다르고 $D_4$의 부분군 전체이다. 정규부분군은 (4)에 의해 $m = 1, 2, 4$의 $\langle r^m \rangle$ 셋과 $D_4$, $m = 2$의 둘이고, $m = 4$인 넷은 정규가 아니다. 원소가 $4$개인 것은 $n' = 4$인 $\langle r \rangle$과 $2n' = 4$인 $m = 2$의 둘이며, 셋 다 $r^2$를 품는다. 원소가 $2$개인 부분군은 $\{e, r^2\}$와 $m = 4$인 넷이고, 그 가운데 정규인 것은 $\{e, r^2\}$뿐이다. 켤레류 항목의 (4)에 의해 $n = 4 = 2 \cdot 2$이면 $Z(D_4) = \{e, r^2\}$이다.
:::

## 예시와 반례

:::example[D₁₂에서 원소가 6개인 부분군]
$n = 12$에서 원소가 $6$개인 부분군을 (3)으로 셉니다. 반사를 품지 않는 $\langle r^m \rangle$은 원소가 $n'$개이므로 $n' = 6$, 곧 $m = 2$인 $\langle r^2 \rangle$ 하나입니다. 반사를 품는 것은 원소가 $2n'$개이므로 $n' = 3$, 곧 $m = 4$이고, $k = 0, 1, 2, 3$의 네 부분군
$$\{e, r^4, r^8\} \cup \{r^k s, r^{k+4}s, r^{k+8}s\}$$
입니다. 합쳐서 다섯 개이고, (4)에 의해 이 가운데 정규부분군은 $\langle r^2 \rangle$뿐입니다($m = 4$는 $1$도 $2$도 아닙니다).
:::

:::counterexample[D₄에서 정규성이 옮아가지 않는 예]
$D_4$에서 $K = \{e, r^2, s, r^2 s\}$는 (6)에 의해 $D_4$의 정규부분군입니다. $\{e, s\}$는 원소가 $2$개이고 $K$의 원소가 $4$개이므로 군 $K$에서 지표가 $2$이고, [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]에 의해 군 $K$의 정규부분군입니다. 그런데 (6)에 의해 $\{e, s\}$는 $D_4$의 정규부분군이 아닙니다. 실제로 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)에 의해 $rsr^{-1} = r^{0+2}s = r^2 s$이고, 이것은 [[dihedral-group|이면체군]]의 (3)에 의해 $e$와도 $s$와도 다르므로 $\{e, s\}$에 없습니다. 곧 "$N$이 $K$에서 정규이고 $K$가 $G$에서 정규"여도 $N$이 $G$에서 정규라고 할 수 없습니다.
:::

## 확인 질문

:::check[$D_9$의 정규부분군은 몇 개인가?]
$4$개입니다. $9$의 양의 약수는 $1$, $3$, $9$이므로 (4)에 의해 정규부분군은 $\langle r \rangle$, $\langle r^3 \rangle = \{e, r^3, r^6\}$, $\langle r^9 \rangle = \{e\}$와 $D_9$이고, $9$가 홀수이므로 $m = 2$인 것은 없습니다. (3)에 의해 이 넷은 서로 다릅니다.
:::

:::check[$n \ge 3$일 때 $\{e, r^k s\}$는 $D_n$의 정규부분군인가?]
아닙니다. 반사 $r^k s$는 [[dihedral-group|이면체군]]의 (4)에 의해 $0 \le k \le n - 1$인 $k$로 적을 수 있습니다. (3)에서 $m = n$으로 두면 $n' = 1$이고 $\langle r^n \rangle = \{e\}$, $\langle r^n \rangle (r^k s) = \{r^k s\}$이므로 $\{e, r^k s\}$는 $m = n$인 부분군입니다. $n \ge 3$이므로 $m = n$은 $1$도 $2$도 아니고, (4)에 의해 정규부분군이 아닙니다.
:::
