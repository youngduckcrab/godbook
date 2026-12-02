---
title: 위수 2p인 군
title_en: Groups of Order 2p
aliases: [원소가 2p개인 군, 위수 6인 군, 위수 10인 군, groups of order 2p]
kind: theorem
field: group-theory
msc: ["20"]
level: undergrad
summary: "p가 홀수인 소수이고 군 G의 원소가 2p개이면, G는 순환군 ℤ_2p와 이면체군 D_p 가운데 정확히 하나와 동형이다. 위수 p인 원소 a와 위수 2인 원소 b에서 bab⁻¹ = a이면 앞의 것, bab⁻¹ = a⁻¹이면 뒤의 것이다."
requires: [set, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, congruence-modulo-n, euclids-lemma, group, group-basic-properties, subgroup, power-in-a-group, laws-of-exponents, group-homomorphism, group-isomorphism, group-action-examples, cyclic-subgroup, order-of-an-element, order-of-cyclic-subgroup, order-of-a-power, order-divides-group-order, classification-of-cyclic-groups, lagrange-theorem, normal-subgroup, index-two-subgroup-is-normal, cauchy-theorem, commuting-elements-of-coprime-order, number-groups, integers-modulo-n, disjoint-union-count, symmetric-group, order-of-symmetric-group, group-of-units-modulo-n, alternating-group, dihedral-group, recognizing-dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.4절 Exercises, 연습문제 55(p.124); 3.5절 Exercises, 연습문제 15(p.41)와 그 힌트(p.320); 9.4절 Exercises, 연습문제 28(p.123); 15.2절 Theorem 15.10(p.184)"
    checked: original
    note: "출처 연습문제 9.4.55(p.124)는 '홀수인 소수 p 에 대하여 위수 2p 인 군을 모두 분류한다'는 연습 묶음 (a)–(i)이다. (b) 위수 2p 인 원소가 있으면 Z_{2p}, (c)(d) 없으면 위수 p 인 원소와 위수 2 인 원소가 있다, (e) yP = Py, (f) yz = z^k y (2 ≤ k < p), (g) 아벨군이 아니다, (h) 원소를 z^i y^j 로 늘어놓기, (i) 곱이 하나로 정해지므로 'the dihedral group' 이다. 이 항목은 같은 분류를 진술하고 증명한다. 출처와 다른 점: (c)(d)의 원소의 존재는 코시 정리(cauchy-theorem)로 바로 얻는다. (f)에서 (i)로 갈 때 출처는 k = p − 1 임을 묻지 않는데, 이 항목은 b²ab⁻² = a^{k²} 에서 p | (k − 1)(k + 1) 을 얻어 유클리드 보조정리로 k ≡ ±1 을 보인다. k ≡ 1 이면 서로소인 위수의 교환되는 원소로 위수 2p 인 원소를 만들고, k ≡ −1 이면 recognizing-dihedral-group 의 판정으로 D_p 와의 동형사상을 만든다(출처 (i)는 동형사상을 만들지 않는다). p = 2 는 출처처럼 뺀다. 출처 Theorem 15.10(p.184)은 서로 다른 소수 p < q 에 대하여 위수 pq 인 군에 위수 q 인 부분군이 하나뿐이고 정규부분군이며, q ≢ 1 (mod p) 이면 순환군이라고 한다. 위수 2p 는 그 p = 2, q = p 인 경우이고, 홀수인 소수 p 는 p ≡ 1 (mod 2) 이므로 순환군이라는 결론은 이 경우에 해당하지 않는다. 반례 '원소가 4개인 군 V'의 V 는 출처 13.2절 Example 13.19(p.165)와 6.4절 Reading Question 3(p.78)의 {(1), (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)} 과 같은 집합이고, 같은 집합이 13.2절 Example 13.12(p.162)에서 D_4 의 부분군으로 나온다. 예시 'S₃과 U(11)'의 S_3 은 출처 연습문제 3.5.15(p.41, '원소가 여섯인 군은 모두 아벨군인가')의 힌트(p.320, '원소가 여섯인 아벨군이 아닌 군이 있다')가 가리키는 군이다. 확인 질문 '원소가 14개인 아벨군은 어떤 군과 동형인가?'는 출처 연습문제 9.4.28(p.123, 위수가 소수인 군은 Z_p 와 동형)과 같은 꼴의 결론을 위수 2p 에서 묻는 것이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(위수 8 의 '둘뿐' 증명, Q₈ 모형의 관계식). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고 $G$가 원소를 $2p$개 갖는 [[group|군]]이며 $e$가 그 항등원이라 하자. 위수 $\operatorname{ord}$, $\langle a \rangle$, 동형 $\cong$은 [[order-of-an-element|원소의 위수]], [[cyclic-subgroup|순환 부분군]], [[group-isomorphism|군의 동형]]의 것이고, $D_p$는 [[dihedral-group|이면체군]]의 것이며($p \ge 3$이다), $(\mathbb{Z}_{2p}, +)$는 [[number-groups|수로 이루어진 군]]의 (4)의 군이다.

1. (위수 $p$와 $2$인 원소) $\operatorname{ord}(a) = p$인 $a \in G$와 $\operatorname{ord}(b) = 2$인 $b \in G$가 있다. 이런 $a$, $b$에 대하여 $\langle a \rangle$는 지표가 $2$인 $G$의 정규부분군이고, $b \notin \langle a \rangle$이며, $bab^{-1} = a$이거나 $bab^{-1} = a^{-1}$이다.
2. (두 경우) (1)의 $a$, $b$에 대하여
   - (i) $bab^{-1} = a$이면 $\operatorname{ord}(ab) = 2p$이고, $G$는 순환군이며 $G \cong (\mathbb{Z}_{2p}, +)$이다.
   - (ii) $bab^{-1} = a^{-1}$이면 $G \cong D_p$이다.
3. (분류) $G$는 $(\mathbb{Z}_{2p}, +)$와 $D_p$ 가운데 정확히 하나와 동형이다. $G$가 아벨군인 것은 정확히 $G \cong (\mathbb{Z}_{2p}, +)$일 때, 곧 $G$가 순환군일 때이다.
:::

:::english
Let $p$ be an odd prime, let $G$ be a group with $2p$ elements, and let $e$ be its identity. The order $\operatorname{ord}$, $\langle a \rangle$ and $\cong$ are as in the entries on the order of an element, cyclic subgroups and isomorphisms of groups, $D_p$ is as in the entry on the dihedral group (note $p \ge 3$), and $(\mathbb{Z}_{2p}, +)$ is the group of (4) in the entry on groups of numbers.

1. (Elements of order $p$ and $2$) There are $a \in G$ with $\operatorname{ord}(a) = p$ and $b \in G$ with $\operatorname{ord}(b) = 2$. For such $a$, $b$, $\langle a \rangle$ is a normal subgroup of $G$ of index $2$, $b \notin \langle a \rangle$, and $bab^{-1} = a$ or $bab^{-1} = a^{-1}$.
2. (The two cases) For $a$, $b$ as in (1):
   - (i) If $bab^{-1} = a$, then $\operatorname{ord}(ab) = 2p$, $G$ is cyclic, and $G \cong (\mathbb{Z}_{2p}, +)$.
   - (ii) If $bab^{-1} = a^{-1}$, then $G \cong D_p$.
3. (Classification) $G$ is isomorphic to exactly one of $(\mathbb{Z}_{2p}, +)$ and $D_p$. $G$ is abelian exactly when $G \cong (\mathbb{Z}_{2p}, +)$, that is, exactly when $G$ is cyclic.
:::

## 직관

원소가 $2p$개인 군에는 코시 정리에 의해 위수 $p$인 $a$와 위수 $2$인 $b$가 있습니다. $a$가 만드는 $p$개짜리 부분군은 군의 절반이라 정규부분군이므로, $b$로 켤레를 하면 $a$는 다시 $a$의 거듭제곱 $a^k$로 갑니다. 이제 $b$를 두 번 써서 켤레를 하면 $b^2 = e$라서 $a$로 돌아와야 하고, 그러려면 $a^{k^2} = a$, 곧 $k^2$이 $p$를 법으로 $1$과 합동이어야 합니다. 소수 $p$에서는 이것이 $k \equiv 1$이나 $k \equiv -1$만 허락합니다.

$k \equiv 1$은 $a$와 $b$가 교환된다는 뜻이고, 그러면 $ab$의 위수가 $2p$여서 군이 순환군입니다. $k \equiv -1$은 $bab^{-1} = a^{-1}$이라는 이면체군의 관계식이고, [[recognizing-dihedral-group|이면체군의 판정]]에 의해 군이 $D_p$와 같은 모양입니다. 두 경우가 가르는 것은 결국 "아벨군인가"입니다. $p$가 홀수라는 가정은 $b$가 $\langle a \rangle$ 밖에 있다는 것(위수 $2$인 원소가 위수 $p$인 원소의 순환군에 들 수 없다는 것), $2$와 $p$가 서로소라는 것, 그리고 이면체군 $D_p$가 정의되는 $p \ge 3$에 쓰입니다.

## 증명

:::idea
$bab^{-1} = a^k$이면 $a = b^2 a b^{-2} = a^{k^2}$이므로 $p \mid (k - 1)(k + 1)$이다. 유클리드 보조정리로 $k \equiv \pm 1 \pmod p$이고, 두 경우가 순환군과 이면체군이다.
:::

:::hint
$\langle a \rangle$의 지표는 라그랑주 정리로 $2$이다. $\langle a \rangle$의 원소의 위수는 $1$이거나 $p$이다.
:::

:::hint
$c_b(x) = bxb^{-1}$은 준동형이므로 $c_b(a^k) = c_b(a)^k$이다.
:::

:::proof
정수의 계산과 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓰고, 정수의 부등식은 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을 쓴다. $p$는 소수이므로 $p \ge 2$이고, $p$가 홀수라 $p \ne 2$이므로 $p \ge 3$이다.

**(1)** *원소.* $2p = p \cdot 2$이므로 $p \mid |G|$이고 $2 \mid |G|$이다. $2$의 양의 약수 $d$는 소수 항목의 진술에 의해 $1 \le d \le 2$이므로 (Z1), (Z5)에 의해 $1$이나 $2$이고, $1 \ne 2$이므로 소수의 정의에 의해 $2$는 소수이다. [[cauchy-theorem|코시 정리]]의 (1)에 의해 $\operatorname{ord}(a) = p$인 $a$와 $\operatorname{ord}(b) = 2$인 $b$가 있다.

*정규부분군.* 이런 $a$, $b$를 생각하자. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle a \rangle| = p$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $2p = [G : \langle a \rangle] \cdot p$이고 그 유일성에 의해 $[G : \langle a \rangle] = 2$이다. [[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]의 (3)에 의해 $\langle a \rangle$는 정규부분군이다.

*$b \notin \langle a \rangle$.* $x \in \langle a \rangle$이면 $x = a^k$인 정수 $k$가 있고, [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해 $\operatorname{ord}(x)$는 $p = d \cdot \operatorname{ord}(x)$($d = \gcd(k, p)$)를 만족하므로 $p$의 양의 약수, 곧 $1$이나 $p$이다. $\operatorname{ord}(b) = 2$이고 $2 \ne 1$, $2 \ne p$이므로 $b \notin \langle a \rangle$이다.

*켤레.* $\langle a \rangle$가 정규이므로 $bab^{-1} \in \langle a \rangle$이고, $bab^{-1} = a^k$인 정수 $k$가 있다. [[group-action-examples|군의 작용의 예]]의 (4)의 (iii)에 의해 $c_b(x) = bxb^{-1}$은 동형사상이고, [[group-homomorphism|군 준동형]]의 (3)과 [[laws-of-exponents|지수법칙]]의 (2)에 의해 $c_b(a^k) = c_b(a)^k = (a^k)^k = a^{k^2}$이다. $b^2 = e$이므로 $b^{-1} = b$이고
$$\begin{aligned} a &= b^2 a (b^2)^{-1} = b(bab^{-1})b^{-1} \\ &= c_b(a^k) = a^{k^2} \end{aligned}$$
이다(가운데 등식은 결합법칙과 $(b^2)^{-1} = b^{-1}b^{-1}$). [[order-of-an-element|원소의 위수]]의 (3)에 의해 $k^2 \equiv 1 \pmod p$, 곧 $p \mid k^2 - 1 = (k - 1)(k + 1)$이다. [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid k - 1$이거나 $p \mid k + 1$이다. 원소의 위수의 (3)에 의해 앞의 경우 $a^k = a^1 = a$이고, 뒤의 경우 $k \equiv -1 \pmod p$이므로 $a^k = a^{-1}$이다.

**(2)** (i) $bab^{-1} = a$이면 오른쪽에 $b$를 곱해 $ba = ab$이다. $2$의 양의 약수는 $1$, $2$이고 $2 \nmid p$($p$는 홀수이고 짝수와 홀수에서 받아들인 사실에 의해 짝수가 아니다)이므로 $p$와 $2$의 양의 공약수는 $1$뿐이며 $\gcd(p, 2) = 1$이다([[greatest-common-divisor|최대공약수]]의 정의). [[commuting-elements-of-coprime-order|서로소인 위수와 교환되는 원소]]의 (3)에 의해 $\operatorname{ord}(ab) = p \cdot 2 = 2p = |G|$이다. 순환 부분군의 크기의 (4)에 의해 $G$는 순환군이고 $ab$는 그 생성원이며, [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $G \cong (\mathbb{Z}_{2p}, +)$이다.

(ii) $bab^{-1} = a^{-1}$이면 $n = p \ge 3$, $\operatorname{ord}(a) = p$, $b \notin \langle a \rangle$, $b^2 = e$이고 $|G| = 2p$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)에 의해 $G \cong D_p$이다.

**(3)** (1)에 의해 $a$, $b$가 있고 (2)의 두 경우 가운데 하나가 일어나므로 $G$는 둘 가운데 하나와 동형이다. $(\mathbb{Z}_{2p}, +)$는 아벨군이고(수로 이루어진 군의 (4)) $D_p$는 아벨군이 아니므로(이면체군의 (7)) [[group-isomorphism|군의 동형]]의 (3)의 (i)에 의해 둘은 동형이 아니다. $G$가 둘 다와 동형이면 군의 동형의 (2)에 의해 $(\mathbb{Z}_{2p}, +) \cong D_p$가 되어 모순이므로 정확히 하나와 동형이다. 같은 (3)의 (i)에 의해 $G$가 아벨군인 것은 정확히 $G \cong (\mathbb{Z}_{2p}, +)$일 때이다. $(\mathbb{Z}_{2p}, +)$는 순환군이고([[cyclic-subgroup|순환 부분군]]의 (6)) $D_p$는 아벨군이 아니라 순환군이 아니므로(순환 부분군의 (7)), 같은 항목의 (3)의 (ii)에 의해 $G \cong (\mathbb{Z}_{2p}, +)$인 것은 정확히 $G$가 순환군일 때이다.
:::

## 예시와 반례

:::example[S₃과 U(11)]
$S_3$은 원소가 $6 = 2 \cdot 3$개이고([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)) 아벨군이 아니므로([[symmetric-group|대칭군]]의 (4)) (3)에 의해 $D_3$과 동형입니다. [[group-of-units-modulo-n|법 n의 단원군]] $U(11)$은 그 항목의 (2)에 의해 아벨군이고, (6)에 의해 $\mathbb{Z}_{11} - \{[0]\}$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)와 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 원소가 $11 - 1 = 10 = 2 \cdot 5$개입니다. 따라서 (3)에 의해 순환군이고 $(\mathbb{Z}_{10}, +)$와 동형입니다. 두 경우 모두 원소를 하나도 계산하지 않고 군이 정해집니다.
:::

:::counterexample[원소가 4개인 군 V]
$p = 2$이면 "아벨군이면 순환군"이라는 (3)의 결론이 성립하지 않습니다(이 사이트는 $D_2$를 쓰지 않습니다). [[alternating-group|교대군]]의 (6)의 $V = \{i, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$는 원소가 $4 = 2 \cdot 2$개인 군이고, 그 항목의 (5)에 의해 $i$가 아닌 원소의 위수가 모두 $2$이므로 위수 $4$인 원소가 없고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 순환군이 아닙니다. 또 그 (6)에 의해 $D$의 서로 다른 두 원소의 곱은 순서와 상관없이 나머지 한 원소이므로 $V$는 아벨군입니다. 곧 $V$는 아벨군이지만 순환군이 아닙니다. 증명에서 $p$가 홀수라는 가정은 $b \notin \langle a \rangle$, $\gcd(p, 2) = 1$, $p \ge 3$에 쓰였습니다.
:::

## 확인 질문

:::check[원소가 14개인 아벨군은 어떤 군과 동형인가?]
$(\mathbb{Z}_{14}, +)$입니다. $14 = 2 \cdot 7$이고 $7$은 홀수인 소수이므로 (3)에 의해 아벨군이면 $(\mathbb{Z}_{14}, +)$와 동형입니다. 특히 원소가 $14$개인 아벨군은 순환군입니다.
:::

:::check[원소가 10개인 군 $G$에서 위수 $5$인 원소 $a$와 위수 $2$인 원소 $b$가 교환되지 않으면 $bab^{-1}$은 무엇인가?]
$a^{-1}$입니다. (1)에 의해 $bab^{-1}$은 $a$이거나 $a^{-1}$인데, $bab^{-1} = a$이면 $ba = ab$가 되어 가정에 어긋납니다. 따라서 $bab^{-1} = a^{-1}$이고, (2)의 (ii)에 의해 $G \cong D_5$입니다.
:::
