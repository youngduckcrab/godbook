---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "14.5절 Exercises, 연습문제 6 (d) (p.179) — 문제 '켤레류의 크기가 같은 D₄와 Q₈'의 1과 같은 계산(Q₈ 의 켤레류를 구하기. 출처는 류 방정식까지 적게 하고, 이 문제는 그 크기를 D₄ 의 것과 비교한다)"
added: 2026-12-02
---

:::exercise[D₇에서의 계산]
$D_7$에서 $x = (r^2 s)\, r^5\, (r^3 s)$라 하자.

1. $x$를 $r^k$($0 \le k \le 6$)나 $r^k s$($0 \le k \le 6$)의 꼴로 나타내라.
2. $x$의 위수와 켤레류를 구하라.
3. $D_7$의 원소를 위수에 따라 나누면 위수가 $1$, $2$, $7$인 원소가 각각 몇 개인지 구하라.
:::

:::solution
1. [[dihedral-group|이면체군]]의 (3)에 의해 $(r^2 s) r^5 = r^{2-5} s = r^{-3} s$이고, 다시 (3)에 의해
   $$(r^{-3} s)(r^3 s) = r^{-3-3} = r^{-6}$$
   이다. $-6 - 1 = 7 \cdot (-1)$이므로 $-6 \equiv 1 \pmod 7$이고, (3)에 의해 $r^{-6} = r^1$이다. 따라서 $x = r$이다.

2. 이면체군의 (5)에 의해 $\operatorname{ord}(x) = \operatorname{ord}(r) = 7$이다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (2)에 의해 $\operatorname{cl}(x) = \{r, r^{-1}\}$이고, $-1 \equiv 6 \pmod 7$이므로 이면체군의 (3)에 의해 $\operatorname{cl}(x) = \{r, r^6\}$이다. $7 \nmid 2$이므로 이 두 원소는 다르다.

3. 이면체군의 (4)에 의해 $D_7$의 원소는 서로 다른 $14$개의 원소 $r^0, \dots, r^6$, $r^0 s, \dots, r^6 s$이다.
   - $r^0 = e$의 위수는 [[order-of-an-element|원소의 위수]]의 (1)에 의해 $1$이다.
   - $1 \le k \le 6$이면 $7$은 [[prime-number|소수]]이므로 $\gcd(k, 7)$은 $7$의 양의 약수 $1$, $7$ 가운데 하나이고, $7 \nmid k$이므로 $\gcd(k, 7) = 1$이다. 이면체군의 (5)에서 $7 = 1 \cdot 7$이므로 $\operatorname{ord}(r^k) = 7$이다.
   - 반사 $r^k s$의 위수는 이면체군의 (5)에 의해 $2$이다.

   따라서 위수가 $1$, $2$, $7$인 원소는 각각 $1$개, $7$개, $6$개이고, $1 + 7 + 6 = 14$이다.
:::

:::exercise[Dₙ에서 s의 중심화 부분군]
$n \ge 3$이라 하자. [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 $C_{D_n}(s)$에 대하여

1. $n$이 홀수이면 $C_{D_n}(s) = \{e, s\}$임을 보여라.
2. $n = 2q$인 정수 $q$가 있으면 $C_{D_n}(s) = \{e, r^q, s, r^q s\}$이고 이 네 원소가 서로 다름을 보여라.
3. 1, 2와 [[conjugacy-class|켤레류]]의 (2)로 $\operatorname{cl}(s)$의 원소의 개수를 구하라.
:::

:::solution
*교환될 조건.* [[dihedral-group|이면체군]]의 (4)에 의해 $D_n$의 원소는 $0 \le k \le n - 1$인 정수 $k$에 대한 $r^k$나 $r^k s$이다.
- 이면체군의 (5)에 의해 $sr^k = r^{-k}s$이다. 따라서 $r^k s = sr^k$인 것은 정확히 $r^k s = r^{-k} s$일 때이고, 이면체군의 (3)에 의해 정확히 $k \equiv -k \pmod n$, 곧 $n \mid 2k$일 때이다.
- 이면체군의 (3)에서 $s = r^0 s$로 보면 $(r^k s)s = r^{k-0} = r^k$이고 $s(r^k s) = r^{0-k} = r^{-k}$이다. 따라서 $(r^k s)s = s(r^k s)$인 것은 정확히 $r^k = r^{-k}$일 때이고, (3)에 의해 정확히 $n \mid 2k$일 때이다.

곧 $r^k$와 $r^k s$가 $C_{D_n}(s)$에 드는 것은 둘 다 정확히 $n \mid 2k$일 때이다. $0 \le k \le n - 1$이면 $0 \le 2k \le 2n - 2 < 2n$이므로 $2k = nt$인 정수 $t$는 $0 \le t < 2$, 곧 $t = 0$이나 $t = 1$이다. 따라서 $n \mid 2k$인 것은 정확히 $2k = 0$이거나 $2k = n$일 때이다.

1. $n$이 홀수이면 $2k$는 짝수이므로 $2k = n$일 수 없고, $k = 0$뿐이다. 따라서 $C_{D_n}(s) = \{r^0, r^0 s\} = \{e, s\}$이다.

2. $n = 2q$이면 $2k = n$은 $k = q$와 같고([[integer-cancellation|정수 곱셈의 소거 법칙]]), $n \ge 3$이므로 $q \ge 2$이고 $0 < q \le n - 1$이다. 따라서 $k \in \{0, q\}$이고 $C_{D_n}(s) = \{e, r^q, s, r^q s\}$이다. 이면체군의 (4)에 의해 $r^0$, $r^q$, $r^0 s$, $r^q s$는 서로 다르다.

3. [[conjugacy-class|켤레류]]의 (2)에 의해 $|\operatorname{cl}(s)| = [D_n : C_{D_n}(s)]$이고, [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $2n = [D_n : C_{D_n}(s)] \cdot |C_{D_n}(s)|$이다.
   - $n$이 홀수이면 $2n = |\operatorname{cl}(s)| \cdot 2$이므로 $|\operatorname{cl}(s)| = n$이다.
   - $n = 2q$이면 $4q = |\operatorname{cl}(s)| \cdot 4$이므로 $|\operatorname{cl}(s)| = q$이다.

   이것은 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (3)의 (ii), (iii)과 맞는다.
:::

:::exercise[위수가 2인 두 원소가 만드는 부분군]
$G$가 군이고 $x, y \in G$가 $x^2 = e$, $y^2 = e$를 만족하며, $xy$의 위수가 유한하고 $n = \operatorname{ord}(xy) \ge 3$이라 하자.

1. $a = xy$, $b = x$로 두면 $bab^{-1} = a^{-1}$이고 $b \notin \langle a \rangle$임을 보여라.
2. $\langle \{x, y\} \rangle$는 원소가 $2n$개인 $G$의 부분군이고 $D_n$과 동형임을 보여라.
3. $S_5$에서 $x = (1\ 5)(2\ 4)$, $y = (1\ 4)(2\ 3)$이 만드는 부분군 $\langle \{x, y\} \rangle$의 원소의 개수를 구하라.
:::

:::solution
1. $x^2 = e$이므로 [[group-basic-properties|군의 기본 성질]]의 (3)에 의해 $x^{-1} = x$이고, 같은 이유로 $y^{-1} = y$이다.

   *관계식.* $bab^{-1} = x(xy)x = (xx)(yx) = yx$이다. 군의 기본 성질의 (6)에 의해 $a^{-1} = (xy)^{-1} = y^{-1}x^{-1} = yx$이다. 따라서 $bab^{-1} = a^{-1}$이다.

   *$b \notin \langle a \rangle$.* $b = a^k$인 정수 $k$가 있다고 하자. [[laws-of-exponents|지수법칙]]의 (1)에 의해 $a^k a = a^{k+1} = a a^k$이므로 $ba = ab$이고, $bab^{-1} = a$이다. 위의 관계식과 합치면 $a = a^{-1}$이므로 $a^2 = e$이다. [[order-of-an-element|원소의 위수]]의 정의에 의해 $\operatorname{ord}(a) \le 2$인데, 이것은 $n \ge 3$에 어긋난다. 따라서 $b \notin \langle a \rangle$이다.

2. *판정을 쓴다.* $\operatorname{ord}(a) = n \ge 3$, $b \notin \langle a \rangle$, $b^2 = x^2 = e$, $bab^{-1} = a^{-1}$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (3)에 의해 $\varphi(r^k) = a^k$, $\varphi(r^k s) = a^k b$인 단사 준동형 $\varphi : D_n \to G$가 있고, $P = \varphi(D_n) = \langle a \rangle \cup \langle a \rangle b$는 원소가 $2n$개인 $G$의 부분군이며 $D_n \cong P$이다.

   *$\langle \{x, y\} \rangle \subseteq P$.* $x = b = a^0 b \in P$이다. $y = (xx)y = x(xy) = ba$이고, 이면체군의 판정의 (1)에서 $k = 1$로 두면 $ba = a^{-1}b \in P$이다. 따라서 $\{x, y\} \subseteq P$이고, [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \{x, y\} \rangle \subseteq P$이다.

   *$P \subseteq \langle \{x, y\} \rangle$.* 부분집합으로 생성한 부분군의 (1)에 의해 $\langle \{x, y\} \rangle$는 $x$와 $y$를 품는 부분군이므로 곱 $a = xy$를 품고, [[power-in-a-group|군의 거듭제곱]]의 (5)에 의해 모든 $a^k$를 품으며, 따라서 모든 $a^k b = a^k x$도 품는다.

   따라서 $\langle \{x, y\} \rangle = P$이고, 이것은 원소가 $2n$개이며 $D_n$과 동형이다.

3. [[disjoint-cycles-commute|서로소인 순환치환은 교환된다]]의 (1)에 의해 $(1\ 5)$와 $(2\ 4)$는 교환되므로 지수법칙의 (4)에 의해 $x^2 = (1\ 5)^2(2\ 4)^2$이고, [[cycle-permutation|순환치환]]의 (5)에 의해 호환의 제곱은 항등치환이므로 $x^2 = e$이다. 같은 이유로 $y^2 = (1\ 4)^2(2\ 3)^2 = e$이다. $xy$를 오른쪽 것부터 적용하면
   - $1$은 $y$로 $4$, $x$로 $2$가 되고,
   - $2$는 $3$, $3$이 되며,
   - $3$은 $2$, $4$가 되고,
   - $4$는 $1$, $5$가 되며,
   - $5$는 $5$, $1$이 된다.

   곧 $xy = (1\ 2\ 3\ 4\ 5)$이고, 순환치환의 (4)에 의해 $\operatorname{ord}(xy) = 5 \ge 3$이다. 2에 의해 $\langle \{x, y\} \rangle$는 원소가 $10$개이고 $D_5$와 동형이다.
:::

:::exercise[Dₙ의 교환자 부분군]
$n \ge 3$이라 하자.

1. $D_n$의 모든 교환자가 $\langle r^2 \rangle$에 듦을 보여라.
2. $\langle \operatorname{Comm}(D_n) \rangle = \langle r^2 \rangle$임을 보여라.
3. $\langle \operatorname{Comm}(D_n) \rangle$의 원소의 개수는 $n$이 홀수이면 $n$, $n = 2q$이면 $q$임을 보이고, $n$이 홀수이면 $\langle \operatorname{Comm}(D_n) \rangle = \langle r \rangle$임을 보여라.
:::

:::solution
1. $g, x \in D_n$이라 하고 교환자 $gxg^{-1}x^{-1}$을 본다. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)을 $g$가 $r^k$인 경우와 $r^k s$인 경우에 쓴다.
   - $x = r^l$이면 $gxg^{-1}$은 $r^l$이거나 $r^{-l}$이고, [[dihedral-group|이면체군]]의 (4)에 의해 $x^{-1} = r^{-l}$이다. 이면체군의 (3)에 의해 교환자는 $r^l r^{-l} = r^0$이거나 $r^{-l} r^{-l} = r^{-2l}$이다.
   - $x = r^l s$이면 $gxg^{-1}$은 $r^{l+2k}s$이거나 $r^{2k-l}s$이고, 이면체군의 (4)에 의해 $x^{-1} = r^l s$이다. 이면체군의 (3)의 $(r^m s)(r^l s) = r^{m-l}$에 의해 교환자는 $r^{2k}$이거나 $r^{2k-2l}$이다.

   어느 경우든 교환자는 어떤 정수 $j$에 대한 $r^{2j}$이고, [[laws-of-exponents|지수법칙]]의 (2)에 의해 $r^{2j} = (r^2)^j \in \langle r^2 \rangle$이다.

2. *$\subseteq$.* 1에 의해 $\operatorname{Comm}(D_n) \subseteq \langle r^2 \rangle$이고, [[cyclic-subgroup|순환 부분군]]의 (1)에 의해 $\langle r^2 \rangle$는 부분군이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \operatorname{Comm}(D_n) \rangle \subseteq \langle r^2 \rangle$이다.

   *$\supseteq$.* 이면체군의 (5)에 의해 $s^{-1} = s$이다. 이면체군의 (3)으로 계산하면 $(r s) r^{-1} = r^{1-(-1)} s = r^2 s$이고 $(r^2 s)(r^0 s) = r^2$이므로, [[commutator-subgroup|교환자 부분군]]의 정의에서 $a = r$, $b = s$로 둔 교환자는
   $$rsr^{-1}s^{-1} = (rsr^{-1})s = r^2$$
   이다. 따라서 $r^2 \in \operatorname{Comm}(D_n) \subseteq \langle \operatorname{Comm}(D_n) \rangle$이고(부분집합으로 생성한 부분군의 (1)), 순환 부분군의 (2)에 의해 $\langle r^2 \rangle \subseteq \langle \operatorname{Comm}(D_n) \rangle$이다.

3. 이면체군의 (5)에서 $k = 2$로 둔다. $2$의 양의 약수는 $1$, $2$이다.
   - $n$이 홀수이면 $2 \nmid n$이므로 $\gcd(2, n) = 1$이고, $n = 1 \cdot n$이므로 $\operatorname{ord}(r^2) = n$이다.
   - $n = 2q$이면 $2 \mid n$이므로 $\gcd(2, n) = 2$이고, $n = 2 \cdot q$이므로 $\operatorname{ord}(r^2) = q$이다.

   [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle r^2 \rangle| = \operatorname{ord}(r^2)$이고, 2에 의해 이것이 $\langle \operatorname{Comm}(D_n) \rangle$의 원소의 개수이다. $n$이 홀수이면 $r^2 \in \langle r \rangle$이므로 순환 부분군의 (2)에 의해 $\langle r^2 \rangle \subseteq \langle r \rangle$이고, 이면체군의 (4)에 의해 $|\langle r \rangle| = n = |\langle r^2 \rangle|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle r^2 \rangle = \langle r \rangle$이다.
:::

:::exercise[원소가 2p개인 군의 위수가 2인 원소]
$p$가 홀수인 소수이고 $G$가 원소를 $2p$개 갖는 군이라 하자. $G$가 아벨군인 것은 정확히 $G$에 위수가 $2$인 원소가 하나뿐일 때임을 보여라.
:::

:::solution
[[groups-of-order-2p|위수 2p인 군]]의 (3)에 의해 $G$는 $(\mathbb{Z}_{2p}, +)$와 $D_p$ 가운데 정확히 하나와 동형이고, $G$가 아벨군인 것은 정확히 $G \cong (\mathbb{Z}_{2p}, +)$일 때이다.

*동형사상은 위수를 지킨다.* $\psi : A \to G$가 동형사상이고 $z \in A$이면 [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 모든 정수 $m$에서 $z^m = e_A$인 것은 정확히 $\psi(z)^m = e$일 때이다. [[order-of-an-element|원소의 위수]]의 정의에 의해 $z$의 위수가 $2$인 것은 정확히 $\psi(z)$의 위수가 $2$일 때이다.

*아벨군이면.* 동형사상 $\psi : \mathbb{Z}_{2p} \to G$가 있다(군의 동형의 (2)의 대칭). $\mathbb{Z}_{2p}$는 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $[1]$이 생성하는 순환군이고, $2$는 $2p$의 양의 약수이므로 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)와 (2)에 의해 $\{z \in \mathbb{Z}_{2p} : 2 \cdot z = [0]\}$은 원소가 $2$개인 부분군 $H_2$이다. 그 두 원소는 $[0]$과 다른 원소 하나 $z_0$이다. 위수가 $2$인 원소 $z$는 $2 \cdot z = [0]$이고 $z \ne [0]$이므로 $z = z_0$이고, 거꾸로 $z_0 \ne [0]$, $2 \cdot z_0 = [0]$이므로 $z_0$의 위수는 원소의 위수의 (1), (2)에 의해 $2$이다. 곧 $\mathbb{Z}_{2p}$에서 위수가 $2$인 원소는 $z_0$ 하나뿐이다. 위에서 본 것에 의해 $G$에서 위수가 $2$인 원소는 정확히 $\psi(z_0)$ 하나이다($\psi$가 전단사이므로 $G$의 원소는 모두 $\psi(z)$ 꼴이다).

*아벨군이 아니면.* 동형사상 $\psi : D_p \to G$가 있다. $p$가 홀수이므로 [[dihedral-group|이면체군]]의 (6)에 의해 $D_p$의 반사 $s$와 $rs$는 위수가 $2$이고, 이면체군의 (3)에 의해 서로 다르다. $\psi$가 단사이므로 $\psi(s)$와 $\psi(rs)$는 위수가 $2$인 $G$의 서로 다른 두 원소이다.

두 경우를 합치면, $G$가 아벨군이면 위수가 $2$인 원소가 하나뿐이고, 아벨군이 아니면 둘 이상이다. 따라서 위수가 $2$인 원소가 하나뿐인 것은 정확히 $G$가 아벨군일 때이다.
:::

:::exercise[켤레류의 크기가 같은 D₄와 Q₈]
1. [[quaternion-group|사원수군]] $Q_8$의 켤레류를 모두 구하라.
2. $D_4$와 $Q_8$은 둘 다 원소가 $1$, $1$, $2$, $2$, $2$개인 다섯 켤레류로 나뉨을 보여라. 그런데도 두 군은 동형이 아니다. 곧 켤레류의 원소의 개수를 늘어놓은 것만으로는 군을 알아볼 수 없다.
:::

:::solution
1. 사원수군의 (3)에 의해 $Q_8$의 원소는 서로 다른 $a^k$, $a^k b$($0 \le k \le 3$)이고 $(a^k b)^{-1} = a^{k+2} b$이며, [[laws-of-exponents|지수법칙]]의 (3)에 의해 $(a^k)^{-1} = a^{-k}$이다. 켤레를 사원수군의 (2)로 계산한다. $k$, $l$은 정수이다.
   - $a^k a^l a^{-k} = a^l$(지수법칙의 (1)).
   - $(a^k b) a^l (a^k b)^{-1} = (a^{k-l} b)(a^{k+2} b) = a^{(k-l)-(k+2)+2} = a^{-l}$.
   - $a^k (a^l b) a^{-k} = (a^{k+l} b) a^{-k} = a^{l+2k} b$.
   - $(a^k b)(a^l b)(a^k b)^{-1} = a^{k-l+2}(a^{k+2} b) = a^{2k-l+4} b = a^{2k-l} b$. 마지막 등호는 사원수군의 (2)의 "$a^m b = a^{m'} b$인 것은 정확히 $m \equiv m' \pmod 4$일 때"이다.

   [[conjugacy-class|켤레류]]의 정의에 의해 $\operatorname{cl}(a^l) = \{a^l, a^{-l}\}$이다. 또 $\operatorname{cl}(a^l b)$는 $a^{l+2k} b$와 $a^{2k-l} b = a^{l+2(k-l)} b$($k \in \mathbb{Z}$) 전체이므로 $\{a^m b : m - l \text{은 짝수}\}$이다. $0 \le m \le 3$에서 이것을 적으면
   $$\begin{gathered} \operatorname{cl}(e) = \{e\}, \quad \operatorname{cl}(a^2) = \{a^2\}, \\ \operatorname{cl}(a) = \{a, a^3\}, \\ \operatorname{cl}(b) = \{b, a^2 b\}, \\ \operatorname{cl}(ab) = \{ab, a^3 b\} \end{gathered}$$
   이다($a^{-2} = a^2$, $a^{-1} = a^3$은 사원수군의 (2)의 $a^m = a^{m'}$의 판정으로). 다섯 집합은 사원수군의 (3)에 의해 원소가 각각 $1$, $1$, $2$, $2$, $2$개이고, 합쳐서 $Q_8$의 여덟 원소를 모두 품는다. 켤레류의 (1)에 의해 켤레류 전체는 분할이고, 모든 원소의 켤레류가 이 다섯 가운데 하나이므로 $Q_8$의 켤레류는 정확히 이 다섯이다.

2. $D_4$는 $n = 4 = 2 \cdot 2$이므로 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (5)의 (ii)에서 $q = 2$이고, 켤레류는 $\{e\}$, $\{r^2\}$, $\{r, r^{-1}\}$($1 \le k \le q - 1$인 $k$는 $1$뿐이다), $\operatorname{cl}(s)$, $\operatorname{cl}(rs)$의 다섯이며 원소의 개수는 차례로 $1$, $1$, $2$, $2$, $2$이다. 1에 의해 $Q_8$도 원소가 $1$, $1$, $2$, $2$, $2$개인 다섯 켤레류로 나뉜다. 그러나 사원수군의 (7)에 의해 $Q_8$과 $D_4$는 동형이 아니다.
:::
