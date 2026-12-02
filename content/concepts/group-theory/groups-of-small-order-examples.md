---
title: 위수가 작은 군의 예
title_en: Examples of Groups of Small Order
aliases: [원소가 8개인 군 알아보기, U(20)과 U(24), 중심에 대한 몫군, examples of groups of small order]
kind: proposition
field: group-theory
msc: ["20"]
level: undergrad
summary: "원소가 8개인 군은 위수가 2인 원소의 개수가 3, 5, 7이면 차례로 ℤ₂ × ℤ₄, D₄, ℤ₂ × ℤ₂ × ℤ₂와 동형이고, 1이면 아벨군인지에 따라 ℤ₈이나 Q₈과 동형이다. 이것으로 U(20) ≅ ℤ₂ × ℤ₄, U(24) ≅ ℤ₂ × ℤ₂ × ℤ₂를 얻고, Q₈과 D₄를 중심으로 나눈 몫군이 모두 ℤ₂ × ℤ₂와 동형임을 보인다."
requires: [set, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, divisibility, even-and-odd, greatest-common-divisor, least-common-multiple, integers-modulo-n, equivalence-classes-equal-iff-related, group-of-units-modulo-n, group, power-in-a-group, laws-of-exponents, order-of-an-element, order-of-a-power, order-divides-group-order, cyclic-subgroup, group-isomorphism, number-groups, external-direct-product, finite-direct-product, direct-product-of-cyclic-groups, torsion-subsets-of-abelian-groups, left-coset, normal-subgroup, quotient-group, subgroup-examples, dihedral-group, center-and-conjugacy-classes-of-dihedral-group, quaternion-group, finite-abelian-groups-examples, groups-of-small-order]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.4 Exercises, 연습문제 11 (p.122)과 그 힌트 (p.325); 4.4 Reading Questions, 1 (p.55); 4.5 Exercises, 연습문제 3 (g), 6, 7 (p.56); 10.4 Exercises, 연습문제 2, 3 (p.131); 9.2절 Direct Products, Example 9.15 (p.118); 6.5절 Exercises, 연습문제 16 (p.79); 3.5 Exercises, 연습문제 31 (p.42); 14.2절 Example 14.13 (p.171); 부록 B 의 힌트 5.4.29 (p.322)"
    checked: original
    note: "(1)은 출처 연습문제 9.4.11(p.122, 서로 동형이 아닌 위수 8 인 군 다섯을 찾아라 — 힌트 p.325 는 아벨군 셋과 아벨군이 아닌 군 둘)이 찾게 하는 다섯 군을 위수가 2 인 원소의 개수로 가르는 것이고, 위수가 2 인 원소로 군을 가르는 것은 출처 Example 9.15(p.118, Z2 × Z2 와 Z4)와 같은 발상이다. (2)의 U(20) 은 출처 4.4절 Reading Questions 1(p.55, U(20) 에서 3 의 위수)과 4.5절 연습문제 3 (g)(p.56, U(20) 에서 3 이 생성하는 부분군의 원소를 모두 적어라)와 같은 대상이다. (3)은 출처 연습문제 10.4.2, 10.4.3(p.131, D4 와 Q8 의 부분군과 정규부분군을 찾고 몫군을 동형인 것끼리 모두 적어라)이 묻는 몫군 가운데 하나씩이다. (3)의 M = {e, r²}(항등원과 180° 회전)는 출처 Example 14.13(p.171)이 D₄ 의 중심으로 적는 {(1), (1 3)(2 4)} 와 같은 부분군이고, 연습문제 5.4.29 의 힌트(p.322)는 n 이 짝수이면 D_n 의 중심이 항등원과 180° 회전으로 이루어진다고 적는다. (1)에서 m 이 홀수라는 것과 확인 질문 '원소가 $10$개인 군에서 위수가 $2$인 원소의 개수가 될 수 있는 수는 무엇인가?'는 출처 연습문제 6.5.16(p.79, |G| = 2n 이면 위수가 2 인 원소의 개수는 홀수)과 같은 대상을 다룬다. 확인 질문 '원소가 $8$개인 군에 위수가 $4$인 원소도 $8$인 원소도 없으면 그 군은 무엇과 동형인가?'의 군은 모든 원소의 제곱이 항등원인 군이고, 출처 연습문제 3.5.31(p.42, 모든 원소 a 에서 a² = e 이면 G 는 아벨군)과 같은 대상이다. 예시 '원소가 $8$개인 다섯 군에서 위수가 $4$인 원소'의 D4 와 Q8 은 출처 4.5절 연습문제 6(p.56, D4 의 모든 원소의 위수를 구하라)과 7(p.56, Q8 의 순환 부분군을 모두 적어라)의 군과 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(표의 값, 출처 인용 대조). 자기 검토에서 경계 경우의 일반 문장 6건, 이름 없는 작은 사실 3건을 고쳤다."
added: 2026-12-02
---

:::statement
덧셈 표기로 쓰는 $(\mathbb{Z}_m, +)$를 $\mathbb{Z}_m$으로 쓰고, 표, 위수가 $2$인 원소의 개수, $\mathbb{Z}_2 \times \mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$, $D_4$, $Q_8$은 [[groups-of-small-order|위수가 작은 군의 분류]]의 것이다. $r$은 [[dihedral-group|이면체군]] $D_4$의 회전이고 $a$는 [[quaternion-group|사원수군]]의 $a$이며, 두 군의 항등원은 모두 $e$로 쓴다. $U(n)$과 $[c]$는 [[group-of-units-modulo-n|법 n의 단원군]]의 것이고, 몫군은 [[quotient-group|몫군]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

1. (원소가 $8$개인 군) $G$가 유한군이고 $|G| = 8$이며, $G$에서 위수가 $2$인 원소의 개수를 $m$이라 하자. 그러면 $m$은 $1$, $3$, $5$, $7$ 가운데 하나이고 다음이 성립한다.
   - (i) $m = 3$이면 $G \cong \mathbb{Z}_2 \times \mathbb{Z}_4$이다.
   - (ii) $m = 5$이면 $G \cong D_4$이다.
   - (iii) $m = 7$이면 $G \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$이다.
   - (iv) $m = 1$이면, $G$가 아벨군일 때 $G \cong \mathbb{Z}_8$이고 아벨군이 아닐 때 $G \cong Q_8$이다.
2. (단원군 둘) 다음 두 등식이 성립하고, $U(20)$과 $U(24)$는 원소가 $8$개인 아벨군이다.
   $$\begin{aligned} U(20) = \{&[1], [3], [7], [9], \\ &[11], [13], [17], [19]\}, \\ U(24) = \{&[1], [5], [7], [11], \\ &[13], [17], [19], [23]\} \end{aligned}$$
   $U(20)$에서 위수가 $2$인 원소는 정확히 $[9]$, $[11]$, $[19]$의 셋이고, $U(24)$에서는 $[1]$이 아닌 일곱 원소가 모두 위수가 $2$이다. 따라서 $U(20) \cong \mathbb{Z}_2 \times \mathbb{Z}_4$이고 $U(24) \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$이다.
3. (중심으로 나눈 몫군) $N = \{e, a^2\}$는 $Q_8$의 정규부분군이고 $M = \{e, r^2\}$는 $D_4$의 정규부분군이다. 몫군 $Q_8/N$과 $D_4/M$은 원소가 $4$개이고, 두 몫군 모두에서 모든 원소의 제곱이 항등원이며, 둘 다 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다.
:::

:::english
We write $\mathbb{Z}_m$ for the additively written group $(\mathbb{Z}_m, +)$; the table, the number of elements of order $2$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$, $D_4$ and $Q_8$ are as in the classification of groups of small order. $r$ is the rotation of the dihedral group $D_4$, $a$ is the element $a$ of the quaternion group, and the identity of both groups is written $e$. $U(n)$ and $[c]$ are as in the group of units modulo $n$; quotient groups, isomorphism and $\cong$ are as in the corresponding entries.

1. (Groups with $8$ elements) Let $G$ be a finite group with $|G| = 8$, and let $m$ be the number of elements of order $2$ in $G$. Then $m$ is one of $1$, $3$, $5$, $7$, and:
   - (i) if $m = 3$, then $G \cong \mathbb{Z}_2 \times \mathbb{Z}_4$;
   - (ii) if $m = 5$, then $G \cong D_4$;
   - (iii) if $m = 7$, then $G \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$;
   - (iv) if $m = 1$, then $G \cong \mathbb{Z}_8$ when $G$ is abelian and $G \cong Q_8$ when $G$ is not abelian.
2. (Two groups of units) The following two equalities hold, and $U(20)$ and $U(24)$ are abelian groups with $8$ elements.
   $$\begin{aligned} U(20) = \{&[1], [3], [7], [9], \\ &[11], [13], [17], [19]\}, \\ U(24) = \{&[1], [5], [7], [11], \\ &[13], [17], [19], [23]\} \end{aligned}$$
   The elements of order $2$ in $U(20)$ are exactly the three elements $[9]$, $[11]$, $[19]$, and in $U(24)$ all seven elements other than $[1]$ have order $2$. Hence $U(20) \cong \mathbb{Z}_2 \times \mathbb{Z}_4$ and $U(24) \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$.
3. (Quotients by the center) $N = \{e, a^2\}$ is a normal subgroup of $Q_8$ and $M = \{e, r^2\}$ is a normal subgroup of $D_4$. The quotient groups $Q_8/N$ and $D_4/M$ have $4$ elements, in both of them the square of every element is the identity, and both are isomorphic to $\mathbb{Z}_2 \times \mathbb{Z}_2$.
:::

## 직관

[[groups-of-small-order|위수가 작은 군의 분류]]의 표에서 원소가 $8$개인 다섯 군의 "위수가 $2$인 원소의 개수"는 $1$, $3$, $7$, $5$, $1$입니다. $1$이 두 번 나오는 것 말고는 모두 다르므로, 원소가 $8$개인 군을 하나 받으면 $x^2 = e$인 원소를 세는 것만으로 거의 정체가 드러납니다. 남는 $\mathbb{Z}_8$과 $Q_8$은 아벨군인지로 갈립니다. 낯선 열쇠 꾸러미에서 열쇠의 홈 하나만 보고 어느 문의 열쇠인지 대부분 알아맞히고, 홈이 같은 두 개만 손잡이 모양으로 가르는 것과 같습니다.

(2)는 이 방법을 정수론에서 온 군에 씁니다. $U(n)$의 원소의 위수를 모두 구하지 않아도 각 원소를 제곱해 $[1]$이 되는지만 보면 됩니다. (3)은 몫군에 씁니다. 몫군은 원소가 잉여류라 다루기 번거롭지만, 여기서는 원소가 $4$개라는 것과 "모든 원소의 제곱이 항등원"이라는 성질만으로 동형인 군이 정해집니다. 아벨군이 아닌 두 군 $Q_8$과 $D_4$를 중심으로 나누면 서로 동형인 군이 된다는 것도 보입니다.

## 증명

:::idea
(1)은 분류의 (4)로 $G$가 다섯 군 가운데 하나와 동형이라는 것과, 위수가 $2$인 원소의 개수가 동형사상으로 보존된다는 분류의 (1)을 잇는다. (2)와 (3)은 모든 원소를 제곱해 위수가 $2$인 원소를 센 뒤 (1)이나 분류의 $n = 4$의 줄을 쓴다.
:::

:::hint
$G \cong A$이면 $G$의 위수가 $2$인 원소의 개수는 $A$의 것과 같습니다. 다섯 군의 그 수를 표에서 읽어 보세요.
:::

:::hint
(3)에서 몫군의 원소 $xN$의 제곱은 $x^2N$입니다. $Q_8$의 모든 원소 $x$에서 $x^2$은 어디에 들까요?
:::

:::proof
아래에서 "분류의 ($k$)"는 [[groups-of-small-order|위수가 작은 군의 분류]]의 ($k$), "동형의 ($k$)"는 [[group-isomorphism|군의 동형]]의 ($k$), "법 n의 정수의 ($k$)"는 [[integers-modulo-n|법 n의 정수]]의 ($k$), "단원군의 ($k$)"는 [[group-of-units-modulo-n|법 n의 단원군]]의 ($k$)이다.

**(1)** 분류의 (4)에 의해 $G$는 $\mathbb{Z}_8$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$, $D_4$, $Q_8$ 가운데 정확히 하나와 동형이고, 분류의 (1)에 의해 $m$은 그 군의 위수가 $2$인 원소의 개수와 같다. 분류의 (2)의 표에 의해 그 개수는 차례로 $1$, $3$, $7$, $5$, $1$이므로 $m$은 $1$, $3$, $5$, $7$ 가운데 하나이다. $m = 3$이면 $G$가 동형일 수 있는 것은 개수가 $3$인 $\mathbb{Z}_2 \times \mathbb{Z}_4$뿐이고, 마찬가지로 $m = 5$이면 $D_4$, $m = 7$이면 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$뿐이다. $m = 1$이면 $G$는 $\mathbb{Z}_8$과 $Q_8$ 가운데 하나와 동형이다. 표에 의해 $\mathbb{Z}_8$은 아벨군이고 $Q_8$은 아벨군이 아니므로, 동형의 (3)의 (i)에 의해 $G$가 아벨군이면 $G \cong \mathbb{Z}_8$이고 아니면 $G \cong Q_8$이다.

**(2)** *원소.* 법 n의 정수의 (1)에 의해 $\mathbb{Z}_{20}$의 원소는 $[0], \dots, [19]$이고 서로 다르며, 단원군의 (1)에 의해 $[c] \in U(20)$인 것은 정확히 $\gcd(c, 20) = 1$일 때이다. $20$의 양의 약수는 [[prime-number|소수]]의 진술에 의해 $20$ 이하이고, $1$부터 $20$까지 넣어 보면 $1, 2, 4, 5, 10, 20$이다. $0 \le c \le 19$인 $c$가 짝수이면 $2$가 $c$와 $20$의 공약수이고, $c$가 $5$나 $15$이면 $5$가 공약수이므로 [[greatest-common-divisor|최대공약수]]가 $1$보다 크다. 나머지 $c = 1, 3, 7, 9, 11, 13, 17, 19$는 홀수이고 $5$의 배수가 아니다. 이런 $c$와 $20$의 양의 공약수 $d$는 위의 여섯 수 가운데 하나인데, $d$가 짝수이면 $c$가 짝수가 되고([[even-and-odd|짝수와 홀수]]), $d = 5$는 $c$를 나누지 않으므로 $d = 1$이다. 따라서 $U(20)$은 진술의 여덟 원소로 이루어진다. $U(24)$도 같다. $24$의 양의 약수는 $1, 2, 3, 4, 6, 8, 12, 24$이고, $0 \le c \le 23$에서 짝수와 $3$의 배수 $3, 9, 15, 21$을 빼면 $1, 5, 7, 11, 13, 17, 19, 23$이 남으며, 이들과 $24$의 양의 공약수는 짝수도 $3$의 배수도 아니므로 $1$이다. 단원군의 (2)에 의해 둘 다 아벨군이다.

*제곱.* 단원군의 (2)에 의해 곱은 $\mathbb{Z}_n$의 곱셈 $[c][c] = [c^2]$이고, 정수 $x$, $y$의 차가 $n$의 배수이면 [[equivalence-classes-equal-iff-related|동치류가 같을 조건]]의 (2)에 의해 $[x] = [y]$이다. 법 $20$에서
$$\begin{aligned} 1 &= 0 \cdot 20 + 1 \\ 9 &= 0 \cdot 20 + 9 \\ 49 &= 2 \cdot 20 + 9 \\ 81 &= 4 \cdot 20 + 1 \\ 121 &= 6 \cdot 20 + 1 \\ 169 &= 8 \cdot 20 + 9 \\ 289 &= 14 \cdot 20 + 9 \\ 361 &= 18 \cdot 20 + 1 \end{aligned}$$
이므로 $[1]$, $[9]$, $[11]$, $[19]$의 제곱은 $[1]$이고 $[3]$, $[7]$, $[13]$, $[17]$의 제곱은 $[9]$이며, 법 n의 정수의 (1)에 의해 $[9] \ne [1]$이다. 분류의 (1)에 의해 위수가 $2$인 원소는 정확히 $[9]$, $[11]$, $[19]$이다. 법 $24$에서
$$\begin{aligned} 25 &= 24 + 1 \\ 49 &= 2 \cdot 24 + 1 \\ 121 &= 5 \cdot 24 + 1 \\ 169 &= 7 \cdot 24 + 1 \\ 289 &= 12 \cdot 24 + 1 \\ 361 &= 15 \cdot 24 + 1 \\ 529 &= 22 \cdot 24 + 1 \end{aligned}$$
이므로 $[1]$이 아닌 일곱 원소의 제곱은 모두 $[1]$이고, 분류의 (1)에 의해 모두 위수가 $2$이다. (1)의 (i)과 (iii)에 의해 $U(20) \cong \mathbb{Z}_2 \times \mathbb{Z}_4$, $U(24) \cong \mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$이다.

**(3)** *정규부분군과 원소의 개수.* [[quaternion-group|사원수군]]의 (6)에 의해 $N$은 $Q_8$의 정규부분군이고, 같은 항목의 (1)에 의해 $a^2 \ne e$이므로 $|N| = 2$이다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)를 $n = 4 = 2 \cdot 2$에 쓰면 $M = Z(D_4)$이고 $e \ne r^2$이므로 $|M| = 2$이며, [[normal-subgroup|정규부분군]]의 (5)에 의해 $M$은 정규부분군이다. 사원수군의 (3)과 [[dihedral-group|이면체군]]의 (4)에 의해 $|Q_8| = |D_4| = 8$이므로 몫군의 (5)에 의해 $8 = |Q_8/N| \cdot 2 = |D_4/M| \cdot 2$, 곧 두 몫군은 원소가 $4$개이다.

*제곱.* $Q_8$의 원소는 $a^k$, $a^k b$($0 \le k \le 3$)이다(사원수군의 (3)). [[laws-of-exponents|지수법칙]]의 (2)에 의해 $(a^k)^2 = a^{2k}$이고, 사원수군의 (2)에 의해 $a^{2k}$는 $2k \equiv 0 \pmod 4$인 $k = 0, 2$에서 $a^0 = e$, $2k \equiv 2 \pmod 4$인 $k = 1, 3$에서 $a^2$이다. 사원수군의 (4)에 의해 $(a^k b)^2 = a^2$이다. 따라서 모든 $x \in Q_8$에서 $x^2 \in N$이다. $D_4$의 원소는 $r^k$, $r^k s$($0 \le k \le 3$)이고(이면체군의 (4)), 같은 방법으로 이면체군의 (3)에 의해 $(r^k)^2 = r^{2k}$는 $e$나 $r^2$이며, 이면체군의 (5)에 의해 반사의 위수는 $2$이므로 $(r^k s)^2 = e$이다. 따라서 모든 $x \in D_4$에서 $x^2 \in M$이다.

몫군의 (3)에 의해 $(xN)^2 = x^2 N$이고, $x^2 \in N$이므로 [[left-coset|잉여류]]의 (5)에 의해 $x^2 N = N$, 곧 몫군의 항등원이다. $D_4/M$도 같다. 분류의 (1)에 의해 두 몫군에서 항등원이 아닌 원소는 모두 위수가 $2$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 그 개수는 $4 - 1 = 3$이다. 분류의 (4)에 의해 각 몫군은 $\mathbb{Z}_4$와 $\mathbb{Z}_2 \times \mathbb{Z}_2$ 가운데 하나와 동형이고, 분류의 (2)의 표에서 $\mathbb{Z}_4$의 위수가 $2$인 원소는 $1$개이므로 분류의 (1)에 의해 $\mathbb{Z}_4$와는 동형이 아니다. 따라서 두 몫군은 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 동형이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 $8$개인 다섯 군에서 위수가 $4$인 원소]
위수가 $4$인 원소를 세면 $\mathbb{Z}_8$에서 $2$개, $\mathbb{Z}_2 \times \mathbb{Z}_4$에서 $4$개, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$에서 $0$개, $D_4$에서 $2$개, $Q_8$에서 $6$개입니다. $\mathbb{Z}_8$에서는 [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해 $[k] = k \cdot [1]$의 위수가 $8 = d \cdot n'$($d = \gcd(k, 8)$)의 $n'$이므로, $0 \le k \le 7$ 가운데 $\gcd(k, 8) = 2$인 $k = 2, 6$에서만 $4$입니다. $\mathbb{Z}_2 \times \mathbb{Z}_4$에서는 [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $(x, y)$의 위수가 $\operatorname{lcm}(\operatorname{ord}(x), \operatorname{ord}(y))$이고, $\operatorname{ord}(x)$는 $1$이나 $2$이므로([[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)) $\operatorname{ord}(y)$는 $1$, $2$, $4$ 가운데 하나입니다. $\operatorname{ord}(y) = 4$이면 $\operatorname{ord}(x) \mid 4$이므로 [[least-common-multiple|최소공배수]]의 (4)의 (v)에 의해 위수가 $4$이고, $\operatorname{ord}(y) \mid 2$이면 두 위수가 모두 $2$를 나누므로 최소공배수의 (2)에 의해 위수가 $2$를 나누어 $4$가 아닙니다. 거듭제곱의 위수의 (3)에 의해 $\mathbb{Z}_4$에서 위수가 $4$인 것은 $\gcd(k, 4) = 1$인 $[1]$, $[3]$이므로, 그런 원소는 $2 \cdot 2 = 4$개입니다. $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$는 [[groups-of-small-order|위수가 작은 군의 분류]]의 (2)의 표에서 항등원이 아닌 일곱 원소가 모두 위수 $2$입니다. $D_4$에서는 [[dihedral-group|이면체군]]의 (5)에 의해 $r$, $r^3$만 위수가 $4$이고, $Q_8$에서는 [[quaternion-group|사원수군]]의 (4)에 의해 $e$, $a^2$ 밖의 여섯 원소가 위수 $4$입니다.

이 수로는 $\mathbb{Z}_8$과 $Q_8$이 갈리지만 $\mathbb{Z}_8$과 $D_4$는 갈리지 않습니다. 위수가 $2$인 원소의 개수는 거꾸로 $\mathbb{Z}_8$과 $D_4$를 가르고 $\mathbb{Z}_8$과 $Q_8$을 가르지 못하므로, 두 수를 함께 보면 다섯 군이 모두 갈립니다.
:::

:::counterexample[원소가 $16$개인 $\mathbb{Z}_2 \times \mathbb{Z}_8$과 $\mathbb{Z}_4 \times \mathbb{Z}_4$]
[[groups-of-small-order|위수가 작은 군의 분류]]의 (3)처럼 "아벨군인지, 순환군인지, 위수가 $2$인 원소의 개수"로 군을 가르는 방법은 원소가 $16$개인 군에서는 통하지 않습니다. $\mathbb{Z}_2 \times \mathbb{Z}_8$과 $\mathbb{Z}_4 \times \mathbb{Z}_4$는 [[external-direct-product|두 군의 직곱]]의 (7)과 (3)에 의해 원소가 $16$개인 아벨군이고, $\gcd(2, 8) = 2$, $\gcd(4, 4) = 4$가 $1$이 아니므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 둘 다 순환군이 아닙니다. [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (5)와 (6), 두 군의 직곱의 (3)에 의해 $|T_2|$는 각각 $\gcd(2, 2) \cdot \gcd(2, 8) = 2 \cdot 2 = 4$, $\gcd(2, 4) \cdot \gcd(2, 4) = 2 \cdot 2 = 4$이므로 같은 분류의 (1)에 의해 위수가 $2$인 원소는 둘 다 $3$개입니다. 그런데 [[finite-abelian-groups-examples|유한 아벨군의 예]]의 (2)에 의해 두 군은 동형이 아닙니다. 세 특징으로 같은 줄의 군이 모두 갈린다는 것은 분류의 (3)이 $n \le 11$에서 하나하나 확인한 사실이고, 원소가 $16$개인 군에서는 성립하지 않습니다.
:::

## 확인 질문

:::check[원소가 $8$개인 군에 위수가 $4$인 원소도 $8$인 원소도 없으면 그 군은 무엇과 동형인가?]
$\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$입니다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 모든 원소의 위수는 $8$의 양의 약수 $1, 2, 4, 8$ 가운데 하나이고([[prime-number|소수]]의 진술에 의해 양의 약수는 $8$ 이하이며 $3, 5, 6, 7$은 $8$을 나누지 않습니다), [[order-of-an-element|원소의 위수]]의 (1)에 의해 위수가 $1$인 원소는 항등원뿐입니다. 따라서 항등원이 아닌 일곱 원소의 위수는 모두 $2$이고, (1)의 (iii)에 의해 그 군은 $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$와 동형입니다.
:::

:::check[원소가 $10$개인 군에서 위수가 $2$인 원소의 개수가 될 수 있는 수는 무엇인가?]
$1$과 $5$입니다. [[groups-of-small-order|위수가 작은 군의 분류]]의 (4)에 의해 그 군은 $\mathbb{Z}_{10}$이나 $D_5$와 동형이고, 같은 항목의 (1)에 의해 위수가 $2$인 원소의 개수는 그 군의 것, 곧 (2)의 표에 의해 $1$이거나 $5$입니다. $\mathbb{Z}_{10}$과 $D_5$ 자신이 두 값을 모두 가지므로 둘 다 실제로 나옵니다.
:::
