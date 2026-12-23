---
title: 관계 a^p = b^q 하나로 정한 군
title_en: The Group with Two Generators and the Single Relation a^p = b^q
aliases: [a^p = b^q 군, 토러스 매듭 군의 표시, 두 생성원과 관계 하나로 정한 군, torus knot group presentation, group with presentation a^p = b^q, two-generator one-relator group]
kind: theorem
proof: full
field: group-theory
msc: ["20"]
level: undergrad
summary: 생성원 a, b 와 관계 a^p = b^q 하나로 정한 군에서 두 거듭제곱의 공통값이 중심에 있고 위수가 무한하다는 것, 그것으로 나눈 몫군이 두 유한 순환군의 자유곱이라는 것을 보인다. p 와 q 가 2 이상이면 이 원소가 중심을 생성하고 순서를 뺀 두 수 p, q 가 군의 동형류로 정해진다. 아벨화를 계산하고, 관계 xyx = yxy 로 정한 군이 p = 2, q = 3 인 경우와 동형임을 보인다.
requires: [prime-number, well-ordering-principle, greatest-common-divisor, bezout-identity, integers-modulo-n, group, group-basic-properties, power-in-a-group, laws-of-exponents, order-of-an-element, number-groups, subgroup, subgroup-examples, cyclic-subgroup, subgroup-generated-by-a-subset, group-homomorphism, group-isomorphism, normal-subgroup, quotient-group, first-isomorphism-theorem, external-direct-product, commutator-subgroup, symmetric-group, cycle-permutation, free-group, universal-property-of-free-groups, normal-closure, group-presentation, changing-a-presentation, presentations-of-abelian-group-examples, abelianization-of-a-presentation, free-product-of-groups, normal-form-in-free-products, matrix-over-a-ring, determinant-over-a-commutative-ring]
sources:
  - ref: mustapha-torus-knot-group
    loc: "3.2절의 첫 문단과 Proposition 3.2.1, p. 24; Proposition 3.2.2, p. 25; Proposition 3.2.3, pp. 25–26; Theorem 3.2.4, pp. 26–27; Example 3.3.4, p. 30"
    checked: original
    note: "출처는 ⟨a, b | a^m = b^n⟩ 을 G_{m,n} 으로 쓰고, m 이나 n 이 1 이면 무한 순환군이라는 것(Prop 3.2.1), a^m 이 생성하는 부분군으로 나눈 몫군이 두 유한 순환군의 자유곱이라는 것(Prop 3.2.2), m, n > 1 이면 그 부분군이 중심이라는 것(Prop 3.2.3), 몫군의 아벨화의 크기 mn 과 위수가 유한한 원소의 최대 위수로 m, n 이 정해진다는 것(Thm 3.2.4)을 증명한다. (1)–(5)는 이 길을 따르고 자유곱의 사실을 이 사이트의 정규형 항목에서 가져왔다. Example 3.3.4 는 세잎매듭의 군을 셈하며 ⟨a_1, a_2 | a_2a_1a_2 = a_1a_2a_1⟩ 에서 b = a_2a_1, a = a_1b 로 바꾸어 ⟨a, b | b^3 = a^2⟩ 을 얻는다. (7)의 동형과 같은 바꾸기이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 Fundamental groups of knot and link complements 의 G_{mn} 에 관한 문단, p. 14"
    checked: original
    note: "출처는 서로소인 m, n 에 대한 토러스 매듭의 여공간의 기본군으로 ⟨a, b | a^m = b^n⟩ 을 얻고, a^m 이 생성하는 부분군으로 나눈 몫군의 중심이 자명하다는 것에서 중심을 읽은 뒤 몫군의 아벨화의 크기와 위수가 유한한 원소의 최대 위수로 {m, n} 을 되찾는 길을 짧게 적는다. (4), (5)와 같은 길이다. 이 항목은 여공간과 기본군을 쓰지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, 관계 "$u = v$"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, 중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 아벨화와 $\operatorname{Comm}$은 [[abelianization-of-a-presentation|표시의 아벨화]]와 [[commutator-subgroup|교환자 부분군]]의 것이다. 직곱은 [[external-direct-product|두 군의 직곱]], 동형사상은 [[group-isomorphism|군의 동형]]의 것이다. $\mathbb{Z}$와 $\mathbb{Z}_n$은 [[number-groups|수로 이루어진 군]]의 덧셈군이다. $\mathbb{Z}_p \amalg \mathbb{Z}_q$는 [[free-product-of-groups|자유곱]]이고, 딸린 준동형을 $j_1 : \mathbb{Z}_p \to \mathbb{Z}_p \amalg \mathbb{Z}_q$, $j_2 : \mathbb{Z}_q \to \mathbb{Z}_p \amalg \mathbb{Z}_q$로 쓴다.

$p$, $q$가 자연수일 때
$$
G_{p,q} = \langle a, b \mid a^p = b^q \rangle
$$
로 쓰고, $G_{p,q}$에서 $z = \overline{a}^{\,p} = \overline{b}^{\,q}$라 하자. 다음이 성립한다.

1. (중심의 원소) $z \in Z(G_{p,q})$이고 $z$의 위수는 무한하다. $\overline{a}$를 $q$로, $\overline{b}$를 $p$로 보내는 준동형 $G_{p,q} \to \mathbb{Z}$가 정확히 하나 있고, 이 준동형은 $z$를 $pq$로 보낸다.
2. ($p$나 $q$가 $1$인 경우) $p = 1$이면 $\overline{b}$를 $1$로, $\overline{a}$를 $q$로 보내는 동형사상 $G_{1,q} \to \mathbb{Z}$가 있다. $q = 1$이면 $\overline{a}$를 $1$로, $\overline{b}$를 $p$로 보내는 동형사상 $G_{p,1} \to \mathbb{Z}$가 있다.
3. (중심의 원소로 나눈 몫군) $\langle z \rangle$는 $G_{p,q}$의 정규부분군이고, $\overline{a}\langle z \rangle$를 $j_1([1])$로, $\overline{b}\langle z \rangle$를 $j_2([1])$로 보내는 동형사상
   $$
   G_{p,q}/\langle z \rangle \to \mathbb{Z}_p \amalg \mathbb{Z}_q
   $$
   가 정확히 하나 있다.
4. (중심) $p \ge 2$이고 $q \ge 2$이면 $Z(G_{p,q}) = \langle z \rangle$이고, 이것은 무한 순환군이다. 이때 $G_{p,q}$는 아벨군이 아니다. 따라서 $\mathbb{Z}$와 동형이 아니다.
5. (구별) $p$, $q$, $p'$, $q'$이 자연수라 하자.
   - (i) $\overline{a}$를 $\overline{b}$로, $\overline{b}$를 $\overline{a}$로 보내는 동형사상 $G_{p,q} \to G_{q,p}$가 있다.
   - (ii) $p, q \ge 2$이면, $\mathbb{Z}_p \amalg \mathbb{Z}_q$에서 위수가 유한한 원소의 위수 가운데 가장 큰 것은 $p$와 $q$ 가운데 작지 않은 쪽이고, $\mathbb{Z}_p \amalg \mathbb{Z}_q$의 아벨화는 원소가 $pq$개인 유한군이다.
   - (iii) $p, q, p', q' \ge 2$이면, $G_{p,q} \cong G_{p',q'}$인 것은 정확히 "$p = p'$이고 $q = q'$"이거나 "$p = q'$이고 $q = p'$"일 때이다.
6. (아벨화) $d = \gcd(p, q)$([[greatest-common-divisor|최대공약수]])이고 $p = dp'$, $q = dq'$이며 $u$, $v$가 $up' + vq' = 1$인 정수라 하자. [[bezout-identity|베주 항등식]] $up + vq = d$를 $d$로 나누면 그런 $u$, $v$가 있음을 안다. $\overline{a}$의 잉여류를 $(q', [u])$로, $\overline{b}$의 잉여류를 $(p', [-v])$로 보내는 동형사상
   $$
   G_{p,q}/\langle \operatorname{Comm}(G_{p,q}) \rangle \to \mathbb{Z} \times \mathbb{Z}_d
   $$
   가 정확히 하나 있다. 특히 $\gcd(p, q) = 1$이면, (1)의 준동형 $G_{p,q} \to \mathbb{Z}$는 전사이고 그 핵은 $\langle \operatorname{Comm}(G_{p,q}) \rangle$이다.
7. (관계 $xyx = yxy$) $\overline{x}$를 $\overline{b}^{\,-1}\overline{a}$로, $\overline{y}$를 $\overline{a}^{\,-1}\overline{b}^{\,2}$으로 보내는 동형사상
   $$
   \langle x, y \mid xyx = yxy \rangle \to G_{2,3}
   $$
   이 정확히 하나 있다. 그 역은 $\overline{a}$를 $\overline{x}\,\overline{y}\,\overline{x}$로, $\overline{b}$를 $\overline{x}\,\overline{y}$로 보낸다. 따라서 $\langle x, y \mid xyx = yxy \rangle$의 중심은 $(\overline{x}\,\overline{y})^3 = (\overline{x}\,\overline{y}\,\overline{x})^2$이 생성하는 무한 순환군이고, 이 군은 아벨군이 아니다.
:::

:::english
Presentations $\langle S \mid R \rangle$, the class $\overline{g}$ and the relation "$u = v$", the center $Z(G)$, the order $\operatorname{ord}$, the abelianization and $\operatorname{Comm}$, direct products and isomorphisms are as in the corresponding entries. $\mathbb{Z}$ and $\mathbb{Z}_n$ are the additive groups. $\mathbb{Z}_p \amalg \mathbb{Z}_q$ is the free product, and its homomorphisms are written $j_1 : \mathbb{Z}_p \to \mathbb{Z}_p \amalg \mathbb{Z}_q$ and $j_2 : \mathbb{Z}_q \to \mathbb{Z}_p \amalg \mathbb{Z}_q$.

For natural numbers $p$, $q$ write
$$
G_{p,q} = \langle a, b \mid a^p = b^q \rangle,
$$
and let $z = \overline{a}^{\,p} = \overline{b}^{\,q}$ in $G_{p,q}$. The following hold.

1. (A central element) $z \in Z(G_{p,q})$, and $z$ has infinite order. There is exactly one homomorphism $G_{p,q} \to \mathbb{Z}$ sending $\overline{a}$ to $q$ and $\overline{b}$ to $p$, and it sends $z$ to $pq$.
2. (The case where $p$ or $q$ is $1$) If $p = 1$, there is an isomorphism $G_{1,q} \to \mathbb{Z}$ sending $\overline{b}$ to $1$ and $\overline{a}$ to $q$. If $q = 1$, there is an isomorphism $G_{p,1} \to \mathbb{Z}$ sending $\overline{a}$ to $1$ and $\overline{b}$ to $p$.
3. (The quotient by the central element) $\langle z \rangle$ is a normal subgroup of $G_{p,q}$, and there is exactly one isomorphism
   $$
   G_{p,q}/\langle z \rangle \to \mathbb{Z}_p \amalg \mathbb{Z}_q
   $$
   sending $\overline{a}\langle z \rangle$ to $j_1([1])$ and $\overline{b}\langle z \rangle$ to $j_2([1])$.
4. (The center) If $p \ge 2$ and $q \ge 2$, then $Z(G_{p,q}) = \langle z \rangle$, which is an infinite cyclic group. In this case $G_{p,q}$ is not abelian. Hence it is not isomorphic to $\mathbb{Z}$.
5. (Telling them apart) Let $p$, $q$, $p'$, $q'$ be natural numbers.
   - (i) There is an isomorphism $G_{p,q} \to G_{q,p}$ sending $\overline{a}$ to $\overline{b}$ and $\overline{b}$ to $\overline{a}$.
   - (ii) If $p, q \ge 2$, the largest order of an element of finite order in $\mathbb{Z}_p \amalg \mathbb{Z}_q$ is the larger of $p$ and $q$, and the abelianization of $\mathbb{Z}_p \amalg \mathbb{Z}_q$ is a finite group with $pq$ elements.
   - (iii) If $p, q, p', q' \ge 2$, then $G_{p,q} \cong G_{p',q'}$ exactly when "$p = p'$ and $q = q'$" or "$p = q'$ and $q = p'$".
6. (Abelianization) Let $d = \gcd(p, q)$, $p = dp'$, $q = dq'$, and let $u$, $v$ be integers with $up' + vq' = 1$; dividing Bézout's identity $up + vq = d$ by $d$ shows that such $u$, $v$ exist. There is exactly one isomorphism
   $$
   G_{p,q}/\langle \operatorname{Comm}(G_{p,q}) \rangle \to \mathbb{Z} \times \mathbb{Z}_d
   $$
   sending the coset of $\overline{a}$ to $(q', [u])$ and the coset of $\overline{b}$ to $(p', [-v])$. In particular, if $\gcd(p, q) = 1$, the homomorphism $G_{p,q} \to \mathbb{Z}$ of (1) is surjective and its kernel is $\langle \operatorname{Comm}(G_{p,q}) \rangle$.
7. (The relation $xyx = yxy$) There is exactly one isomorphism
   $$
   \langle x, y \mid xyx = yxy \rangle \to G_{2,3}
   $$
   sending $\overline{x}$ to $\overline{b}^{\,-1}\overline{a}$ and $\overline{y}$ to $\overline{a}^{\,-1}\overline{b}^{\,2}$. Its inverse sends $\overline{a}$ to $\overline{x}\,\overline{y}\,\overline{x}$ and $\overline{b}$ to $\overline{x}\,\overline{y}$. Hence the center of $\langle x, y \mid xyx = yxy \rangle$ is the infinite cyclic group generated by $(\overline{x}\,\overline{y})^3 = (\overline{x}\,\overline{y}\,\overline{x})^2$, and this group is not abelian.
:::

## 직관

$a^p$은 $a$의 거듭제곱이므로 $a$와 교환됩니다. 그런데 이것은 $b^q$이기도 하므로 $b$와도 교환됩니다. 생성원 둘과 모두 교환되는 원소는 군의 모든 원소와 교환됩니다. 관계 하나가 중심에 원소 하나를 만들어 주는 셈입니다.

이 원소 $z$를 항등원으로 만들면 관계 $a^p = b^q$은 두 관계 $a^p = 1$, $b^q = 1$로 갈라지고, $a$와 $b$ 사이에는 아무 관계도 남지 않습니다. 남는 군이 두 유한 순환군의 자유곱입니다. 자유곱은 양쪽이 자명군이 아니면 중심이 자명하므로, $p, q \ge 2$일 때 원래 군의 중심에는 $z$의 거듭제곱밖에 없습니다.

(5)는 이 순서를 거꾸로 밟습니다. 군만 주어지고 $p$, $q$를 모른다고 해도 중심으로 나눌 수는 있습니다. 중심은 군만으로 정해지기 때문입니다. 나누어 얻은 자유곱에서 위수가 유한한 원소의 최대 위수를 재면 큰 쪽의 수가, 아벨화의 크기를 재면 곱 $pq$가 나옵니다. $p$와 $q$가 서로소일 필요는 없습니다.

아벨화만으로는 구별이 되지 않습니다. (6)에 의해 $p$와 $q$가 서로소이면 아벨화는 늘 $\mathbb{Z}$입니다.

## 증명

:::idea
준동형은 표시의 보편 성질로 만든다. (3)은 관계를 더하는 것이 몫군을 만드는 것이라는 사실로, (4)와 (5)는 자유곱의 중심과 위수가 유한한 원소를 이미 안다는 것으로 얻는다.
:::

:::hint
$G_{p,q}$의 중심의 원소는 몫군 $G_{p,q}/\langle z \rangle$의 어디로 갈까요?
:::

:::hint
(6)에서는 $\mathbb{Z} \times \mathbb{Z}$에서 $(p', -q')$과 $(v, u)$가 어디로 가는지 계산해 봅니다.
:::

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]], "바꾸기의 ($n$)"은 [[changing-a-presentation|표시를 바꾸는 방법]], "정규형의 ($n$)"은 [[normal-form-in-free-products|자유곱의 정규형]]의 번호이다. $G = G_{p,q}$로 쓴다. 표시의 (1)에 의해 $\overline{a}^{\,p} = \overline{b}^{\,q}$이므로 $z$는 잘 정해진다.

**(1)** $z = \overline{a}^{\,p}$은 $\overline{a}$와, $z = \overline{b}^{\,q}$은 $\overline{b}$와 교환된다. $z$와 교환되는 원소 전체는 부분군이고 표시의 (2)에 의해 $\{\overline{a}, \overline{b}\}$는 $G$를 생성하므로 $z \in Z(G)$이다. $\mathbb{Z}$에서 $p \cdot q = q \cdot p$이므로 $a$에서 $q$, $b$에서 $p$를 값으로 하는 함수는 관계를 지키고, 표시의 (3)에 의해 진술의 준동형이 정확히 하나 있다. 이것은 $z^k$을 $kpq$로 보내고 $pq \ne 0$이므로 $k \ne 0$이면 $z^k$은 항등원이 아니다.

**(2)** $p = 1$이라 하자. 관계는 "$a = b^q$"이므로 $S = \{b\}$, $T = \{a\}$, $u(a) = b^q$으로 바꾸기의 (4)를 쓸 수 있고, 관계 $ab^{-q}$은 $b^q b^{-q} = \varepsilon$으로 간다. 따라서 $\overline{a}$를 $\overline{b^q}$으로, $\overline{b}$를 $\overline{b}$로 보내는 동형사상 $G \to \langle b \mid \varepsilon \rangle$이 있다. 표시의 (7)에 의해 $\langle b \mid \varepsilon \rangle = \langle b \mid \ \rangle$이고, [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (ii)에 의해 $\overline{b}$를 $1$로 보내는 동형사상 $\langle b \mid \ \rangle \to \mathbb{Z}$가 있다. 합성은 $\overline{a}$를 $q$로 보낸다. $q = 1$이면 (5)의 (i)로 $a$와 $b$를 바꾼다((5)의 (i)의 증명은 (2)를 쓰지 않는다).

**(3)** $z$가 중심에 속하므로 $\langle z \rangle$의 원소의 켤레는 자기 자신이고 $\langle z \rangle$는 정규부분군이다. [[normal-closure|정규닫힘]]의 (8)에 의해 $\operatorname{Ncl}_G(\{z\}) = \langle z \rangle$이다. $Q = \{a^p\}$으로 바꾸기의 (2)를 쓰면 류를 류로 보내는 동형사상
$$
G/\langle z \rangle \to \langle a, b \mid a^p = b^q,\ a^p = 1 \rangle
$$
이 있다. 오른쪽 군에서 $\overline{b}^{\,q} = \overline{a}^{\,p}$은 항등원이고, 거꾸로 $\langle a, b \mid a^p = 1, b^q = 1 \rangle$에서 $\overline{a}^{\,p}$과 $\overline{b}^{\,q}$은 둘 다 항등원이므로, 바꾸기의 (1)에 의해 두 표시로 정한 군은 같다. $\mathbb{Z}_p$와 $\mathbb{Z}_q$는 순환군과 ℤ × ℤ 의 표시의 (1)의 (i)에 의해 $a$, $b$에서의 값이 $[1]$인 함수로 표시 $\langle a \mid a^p = 1 \rangle$, $\langle b \mid b^q = 1 \rangle$을 가지므로, [[free-product-of-groups|자유곱]]의 (7)에 의해 $\mathbb{Z}_p \amalg \mathbb{Z}_q$는 $a$에서 $j_1([1])$, $b$에서 $j_2([1])$을 값으로 하는 함수로 표시 $\langle a, b \mid a^p = 1, b^q = 1 \rangle$을 갖는다. 두 동형사상을 합성한다. $\overline{a}\langle z \rangle$와 $\overline{b}\langle z \rangle$가 몫군을 생성하므로 하나뿐이다.

**(4)** $\theta : G \to \mathbb{Z}_p \amalg \mathbb{Z}_q$를 표준 준동형과 (3)의 동형사상의 합성이라 하자. $\theta$는 전사이고 핵이 $\langle z \rangle$이다. $x \in Z(G)$이면 $\theta(x)$는 $\theta(G)$의 모든 원소와 교환되므로 $\theta(x) \in Z(\mathbb{Z}_p \amalg \mathbb{Z}_q)$이다. $p, q \ge 2$이면 $\mathbb{Z}_p$와 $\mathbb{Z}_q$는 자명군이 아니므로 정규형의 (4)의 (iii)에 의해 $\theta(x)$는 항등원이고 $x \in \langle z \rangle$이다. (1)과 함께 $Z(G) = \langle z \rangle$이고, $z$의 위수가 무한하므로 이것은 무한 순환군이다. 정규형의 (4)의 (ii)에 의해 $\theta(G)$는 아벨군이 아니므로 $G$도 아벨군이 아니다. $\mathbb{Z}$는 아벨군이다.

**(5)** (i) 두 생성원의 이름을 맞바꾸는 전단사에 바꾸기의 (3)을 쓰면 $G_{p,q}$에서 $\langle a, b \mid b^p = a^q \rangle$로의 동형사상을 얻고, 바꾸기의 (1)의 (ii)에 의해 이 군은 $\langle a, b \mid a^q = b^p \rangle = G_{q,p}$이다.

(ii) $H = \mathbb{Z}_p \amalg \mathbb{Z}_q$라 하고 $M$을 $p$와 $q$ 가운데 작지 않은 쪽이라 하자. $j_1$과 $j_2$가 단사이므로 $j_1([1])$과 $j_2([1])$의 위수는 $p$와 $q$이다. 거꾸로 $x \in H$의 위수가 유한하면 정규형의 (5)에 의해 $x = gcg^{-1}$이고 $c \in j_1(\mathbb{Z}_p) \cup j_2(\mathbb{Z}_q)$이다. $c^p$이나 $c^q$은 항등원이고 $x^k = gc^kg^{-1}$이므로 $\operatorname{ord}(x) \le M$이다. 아벨화는 표시 $\langle a, b \mid a^p = 1, b^q = 1 \rangle$에서 읽는다. $a$, $b$의 지수 합을 행으로 적은 행렬은 $\begin{pmatrix} p & 0 \\ 0 & q \end{pmatrix}$이고 행렬식이 $pq \ne 0$이므로, [[abelianization-of-a-presentation|표시의 아벨화]]의 (5)의 (ii)에 의해 원소가 $pq$개인 유한군이다.

(iii) 오른쪽 조건이 성립하면 두 군은 같거나 (i)에 의해 동형이다. 거꾸로 $\varphi : G_{p,q} \to G_{p',q'}$이 동형사상이라 하자. $x$가 모든 원소와 교환되는 것은 $\varphi(x)$가 모든 원소와 교환되는 것과 같으므로 $\varphi(Z(G_{p,q})) = Z(G_{p',q'})$이다. $\varphi$와 표준 준동형 $G_{p',q'} \to G_{p',q'}/Z(G_{p',q'})$의 합성은 전사이고 핵이 $Z(G_{p,q})$이므로 [[first-isomorphism-theorem|제1 동형 정리]]에 의해 두 몫군은 동형이고, (4)와 (3)에 의해 $\mathbb{Z}_p \amalg \mathbb{Z}_q \cong \mathbb{Z}_{p'} \amalg \mathbb{Z}_{q'}$이다. 동형사상은 원소의 위수를 지키고 동형인 군의 아벨화는 동형이므로(표시의 아벨화의 (6)) (ii)에 의해 $p$, $q$의 최댓값 $M$과 $p'$, $q'$의 최댓값이 같고 $pq = p'q'$이다. $M \ne 0$이므로 나머지 한 수도 같다. 곧 (i)의 순서를 빼면 두 쌍이 같다.

**(6)** $a$에서 $(1, 0)$, $b$에서 $(0, 1)$을 값으로 하는 함수로 $\mathbb{Z}^{(\{a, b\})}$를 $\mathbb{Z} \times \mathbb{Z}$와 같이 보자. 관계 $a^p b^{-q}$의 지수 합은 $(p, -q)$이므로 표시의 아벨화의 (2)에 의해 $\overline{a}$의 잉여류를 $(1, 0)$의 잉여류로, $\overline{b}$의 잉여류를 $(0, 1)$의 잉여류로 보내는 동형사상
$$
\begin{aligned}
&G/\langle \operatorname{Comm}(G) \rangle \\
&\quad \to (\mathbb{Z} \times \mathbb{Z})/\langle (p, -q) \rangle
\end{aligned}
$$
이 있다. 준동형 $\psi : \mathbb{Z} \times \mathbb{Z} \to \mathbb{Z} \times \mathbb{Z}_d$를
$$
\psi(k, l) = (q'k + p'l,\ [uk - vl])
$$
로 정하자. $\psi(p', -q') = (0, [up' + vq']) = (0, [1])$이고 $\psi(v, u) = (q'v + p'u, [uv - vu]) = (1, [0])$이므로 $\psi$는 전사이다. $\psi(k, l) = (0, [0])$이라 하자. $k_0 = uk - vl$로 두면 $q'k = -p'l$에서
$$
\begin{aligned}
k &= (up' + vq')k \\
&= up'k - vp'l = p'k_0, \\
l &= (up' + vq')l \\
&= -uq'k + vq'l = -q'k_0
\end{aligned}
$$
이고 $d \mid k_0$이므로 $(k, l)$은 $(p, -q)$의 정수배이다. 거꾸로 $\psi(p, -q) = d \cdot (0, [1]) = (0, [0])$이다. 따라서 $\operatorname{Ker} \psi = \langle (p, -q) \rangle$이고 제1 동형 정리로 진술의 동형사상을 얻는다. $a$의 값은 $\psi(1, 0) = (q', [u])$, $b$의 값은 $\psi(0, 1) = (p', [-v])$이다. $\overline{a}$와 $\overline{b}$의 잉여류가 아벨화를 생성하므로 하나뿐이다.

$d = 1$이면 $\mathbb{Z}_1$은 자명군이고 $p' = p$, $q' = q$이므로, 이 동형사상과 첫째 성분을 취하는 동형사상 $\mathbb{Z} \times \mathbb{Z}_1 \to \mathbb{Z}$의 합성에 표준 준동형을 앞에 붙인 것이 (1)의 준동형이다. 따라서 전사이고 핵은 $\langle \operatorname{Comm}(G) \rangle$이다.

**(7)** $P = \langle x, y \mid xyx = yxy \rangle$라 하고 류의 윗줄을 생략한다. $G_{2,3}$에서 $x_0 = b^{-1}a$, $y_0 = a^{-1}b^2$이라 하면 $x_0 y_0 = b^{-1}b^2 = b$이고
$$
\begin{aligned}
x_0 y_0 x_0 &= b\,b^{-1}a = a, \\
y_0 x_0 y_0 &= a^{-1}b^2\,b = a^{-1}b^3 \\
&= a^{-1}a^2 = a
\end{aligned}
$$
이다. 따라서 표시의 (3)에 의해 $x$를 $x_0$으로, $y$를 $y_0$으로 보내는 준동형 $f : P \to G_{2,3}$이 하나 있다. $P$에서는 $xyx = yxy$이므로
$$
\begin{aligned}
(xy)^3 &= (xyx)(yxy) \\
&= (xyx)^2
\end{aligned}
$$
이고, $a$를 $xyx$로, $b$를 $xy$로 보내는 준동형 $h : G_{2,3} \to P$가 하나 있다. $f(h(a)) = x_0y_0x_0 = a$, $f(h(b)) = x_0y_0 = b$이고
$$
\begin{aligned}
h(f(x)) &= (xy)^{-1}xyx = x, \\
h(f(y)) &= (xyx)^{-1}(xy)(xy) \\
&= (xyx)^{-1}\,x\,(yxy) \\
&= (xyx)^{-1}\,x\,(xyx) \\
&= x^{-1}y^{-1}\,(xyx) \\
&= x^{-1}y^{-1}\,(yxy) = y
\end{aligned}
$$
이다. 생성원에서 항등함수와 같은 준동형은 항등함수이므로 $f$와 $h$는 서로 역함수이다. $h(z) = (xy)^3$이고 동형사상은 중심을 중심으로 보내므로 마지막 문장은 (4)에서 나온다.
:::

## 예시와 반례

:::example[$G_{2,3}$에서 $S_3$으로 가는 준동형]
[[symmetric-group|대칭군]] $S_3$에서 $a$를 [[cycle-permutation|호환]] $(1\ 2)$로, $b$를 $(1\ 2\ 3)$으로 보냅시다. $(1\ 2)^2$과 $(1\ 2\ 3)^3$은 둘 다 항등치환이므로 관계를 지키고, 준동형 $G_{2,3} \to S_3$이 정해집니다. 이 두 치환은 교환되지 않으므로 $G_{2,3}$이 아벨군이 아니라는 것이 여기서도 보입니다. $z$는 항등치환으로 갑니다.
:::

:::example[서로소가 아닌 경우의 아벨화]
$p = 4$, $q = 6$이면 $d = 2$, $p' = 2$, $q' = 3$이고 $-1 \cdot 2 + 1 \cdot 3 = 1$이므로 $u = -1$, $v = 1$로 잡을 수 있습니다. $\overline{a}$의 잉여류는 $(3, [1])$로, $\overline{b}$의 잉여류는 $(2, [1])$로 갑니다($\mathbb{Z}_2$에서 $[-1] = [1]$). 검산하면 $4 \cdot (3, [1]) = (12, [0])$이고 $6 \cdot (2, [1]) = (12, [0])$입니다. $G_{4,6}$의 아벨화는 $\mathbb{Z} \times \mathbb{Z}_2$입니다.
:::

:::counterexample[$p = 1$일 때 중심이 더 큰 경우]
(4)에서 $p, q \ge 2$라는 가정은 필요합니다. $G_{1,3}$은 (2)에 의해 $\mathbb{Z}$와 동형인 아벨군이므로 중심은 군 전체입니다. $z = \overline{b}^{\,3}$은 $3$으로 가므로 $\langle z \rangle$는 $3\mathbb{Z}$에 대응하고 중심보다 작습니다. (3)은 이때도 맞습니다. $\mathbb{Z}_1 \amalg \mathbb{Z}_3 \cong \mathbb{Z}_3$입니다.
:::

:::counterexample[아벨화가 같은 두 군]
$G_{2,3}$과 $G_{2,5}$의 아벨화는 둘 다 $\mathbb{Z}$입니다. 그러나 두 군은 동형이 아닙니다. 중심으로 나눈 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 $\mathbb{Z}_2 \amalg \mathbb{Z}_5$에서 위수가 유한한 원소의 최대 위수가 $3$과 $5$이기 때문입니다.
:::

## 확인 질문

:::check[$G_{2,6}$과 $G_{3,4}$는 (5)의 두 양 가운데 무엇으로 구별되는가?]
중심으로 나눈 몫군의 아벨화는 둘 다 원소가 $12$개이므로 이것으로는 구별되지 않습니다. 위수가 유한한 원소의 최대 위수가 $6$과 $4$이므로 구별됩니다. (6)으로 원래 군의 아벨화를 보아도 됩니다. $G_{2,6}$의 것은 $\mathbb{Z} \times \mathbb{Z}_2$이고 $G_{3,4}$의 것은 $\mathbb{Z}$입니다.
:::

:::check[$\langle x, y \mid xyx = yxy \rangle$에서 $\overline{x}$와 $\overline{y}$는 켤레인가?]
그렇습니다. $xyx = yxy$에서 $(xy)x = y(xy)$이므로 $y = (xy)x(xy)^{-1}$입니다. $\overline{x}$와 $\overline{y}$는 아벨화 $\mathbb{Z}$에서 같은 값을 가져야 하고, 실제로 (7)과 (1)의 준동형을 합성하면 $\overline{x}$는 $-2 + 3 = 1$로, $\overline{y}$는 $-3 + 4 = 1$로 갑니다.
:::
