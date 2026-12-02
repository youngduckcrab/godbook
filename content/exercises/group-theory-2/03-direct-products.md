---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "9.4절 Exercises, 연습문제 19 (p.122) — 문제 'm이 홀수일 때의 D₂ₘ'과 같은 발상(S₃ × ℤ₂ ≅ D₆ 을 보이고 D₂ₙ 에 대한 추측을 증명하게 한다. 이 문제는 m 이 홀수일 때 D₂ₘ ≅ Dₘ × ℤ₂ 를 내부 직곱으로 보인다)"
  - ref: judson-abstract-algebra
    loc: "9.4절 Exercises, 연습문제 17 (p.122) — 문제 'Q₈과 내부 직곱'과 같은 발상(D₄ 가 두 진부분군의 내부 직곱이 아님을 보이게 한다. 이 문제는 같은 것을 Q₈ 에서 묻는다)"
  - ref: judson-abstract-algebra
    loc: "12.4절 Exercises, 연습문제 15 (b) (p.156) — 문제 'Q₈과 내부 직곱'과 같은 발상(Q₈ 이 반직곱으로 쓰이지 않음을 보이게 한다. 두 문제 모두 Q₈ 의 자명하지 않은 부분군이 모두 같은 원소 하나를 품는다는 것에 기댄다)"
added: 2026-12-02
---

:::exercise[ℤ₈ × ℤ₆의 원소의 위수]
$G = \mathbb{Z}_8 \times \mathbb{Z}_6$([[external-direct-product|두 군의 직곱]], 덧셈 표기)이라 하자.

1. $([2], [4])$와 $([3], [3])$의 위수를 구하라.
2. 위수가 $24$인 $G$의 원소의 개수를 구하라.
3. 위수가 $2$인 $G$의 원소를 모두 구하라.
:::

:::solution
$\mathbb{Z}_m$에서 $\operatorname{ord}([1]) = m$이고([[order-of-an-element|원소의 위수]]의 (7)), [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $[k] = k \cdot [1]$이다. 따라서 [[order-of-a-power|거듭제곱의 위수]]의 (3)에 의해, $d = \gcd(k, m)$이고 $m = d \cdot m'$이면 $\operatorname{ord}([k]) = m'$이다.

1. *$([2], [4])$.* $\mathbb{Z}_8$에서 $\gcd(2, 8) = 2$, $8 = 2 \cdot 4$이므로 $\operatorname{ord}([2]) = 4$이고, $\mathbb{Z}_6$에서 $\gcd(4, 6) = 2$, $6 = 2 \cdot 3$이므로 $\operatorname{ord}([4]) = 3$이다. 두 군의 직곱의 (2)에 의해 위수는 $\operatorname{lcm}(4, 3)$이고, $\gcd(4, 3) = 1$이므로 [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(4, 3) = 12$이다.

   *$([3], [3])$.* $\gcd(3, 8) = 1$이므로 $\mathbb{Z}_8$에서 $\operatorname{ord}([3]) = 8$이고, $\gcd(3, 6) = 3$, $6 = 3 \cdot 2$이므로 $\mathbb{Z}_6$에서 $\operatorname{ord}([3]) = 2$이다. $2 \mid 8$이므로 최소공배수의 (4)의 (v)에 의해 위수는 $\operatorname{lcm}(2, 8) = 8$이다.

2. $x = (u, v)$의 위수는 두 군의 직곱의 (2)에 의해 $\operatorname{lcm}(\operatorname{ord}(u), \operatorname{ord}(v))$이다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $\operatorname{ord}(u) \mid 8$, $\operatorname{ord}(v) \mid 6$이다.

   *$\operatorname{ord}(u) = 8$이어야 한다.* $\operatorname{ord}(u) \ne 8$이면 $\operatorname{ord}(u)$는 $8$의 양의 약수 $1$, $2$, $4$ 가운데 하나이므로 $4$를 나눈다. 그러면 $12$는 $\operatorname{ord}(u)$와 $\operatorname{ord}(v)$가 모두 나누는 자연수이고, 최소공배수의 (2)에 의해 $\operatorname{lcm}(\operatorname{ord}(u), \operatorname{ord}(v)) \mid 12$이므로 이 수는 $24$가 아니다.

   *$\operatorname{ord}(v)$는 $3$이나 $6$이어야 한다.* 그렇지 않으면 $\operatorname{ord}(v)$는 $1$이나 $2$이므로 $8$을 나누고, 같은 이유로 위수는 $8$을 나누어 $24$가 아니다.

   거꾸로 $\operatorname{ord}(u) = 8$이고 $\operatorname{ord}(v)$가 $3$이나 $6$이면, $\gcd(8, 3) = 1$, $\gcd(8, 6) = 2$이므로 최소공배수의 (5)에 의해 $\operatorname{lcm}(8, 3) = 24$, $\operatorname{lcm}(8, 6) = 24$이다. 따라서 위수가 $24$인 원소 전체는 $A \times B$이다. 여기서 $A$는 위수가 $8$인 $\mathbb{Z}_8$의 원소 전체, $B$는 위수가 $3$이나 $6$인 $\mathbb{Z}_6$의 원소 전체이다.

   [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $\mathbb{Z}_8$의 원소는 $[0], \dots, [7]$이고, 위의 공식으로 $\operatorname{ord}([k]) = 8$인 것은 $\gcd(k, 8) = 1$인 $k = 1, 3, 5, 7$이다. $\mathbb{Z}_6$의 원소 $[0], \dots, [5]$의 위수는 차례로 $1, 6, 3, 2, 3, 6$이므로 $B = \{[1], [2], [4], [5]\}$이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $|A \times B| = 4 \cdot 4 = 16$이다. 곧 위수가 $24$인 원소는 $16$개이다.

3. 최소공배수의 (2)에 의해 $\operatorname{ord}(u)$와 $\operatorname{ord}(v)$는 둘 다 $\operatorname{lcm}(\operatorname{ord}(u), \operatorname{ord}(v))$를 나눈다. 따라서 $x = (u, v)$의 위수가 $2$이면 $\operatorname{ord}(u)$와 $\operatorname{ord}(v)$는 $1$이나 $2$이고, 둘 다 $1$이면 최소공배수의 (4)의 (i)에 의해 위수가 $\operatorname{lcm}\{1\} = 1$이므로 둘 다 $1$은 아니다. 거꾸로 둘이 $1$이나 $2$이고 둘 다 $1$은 아니면 집합 $\{\operatorname{ord}(u), \operatorname{ord}(v)\}$는 $\{2\}$이거나 $\{2\} \cup \{1\}$이므로, 최소공배수의 (4)의 (i), (ii)에 의해 위수는 $\operatorname{lcm}\{2\} = 2$이다.

   위의 공식으로 $\mathbb{Z}_8$의 $[k]$($0 \le k \le 7$)의 위수가 $1$이나 $2$인 것은 $\gcd(k, 8)$이 $8$이나 $4$일 때, 곧 $k = 0, 4$이고, $\mathbb{Z}_6$의 $[k]$($0 \le k \le 5$)의 위수가 $1$이나 $2$인 것은 $\gcd(k, 6)$이 $6$이나 $3$일 때, 곧 $k = 0, 3$이다. 따라서 위수가 $2$인 원소는
   $$([4], [0]), \quad ([0], [3]), \quad ([4], [3])$$
   의 셋이다.
:::

:::exercise[대각 부분군]
$G$가 군이고 $e$가 그 항등원이며 $\Delta = \{(g, g) : g \in G\} \subseteq G \times G$라 하자.

1. $\Delta$는 $G \times G$의 부분군이고 $\Delta \cong G$임을 보여라.
2. $\Delta$가 $G \times G$의 정규부분군인 것은 정확히 $G$가 아벨군일 때임을 보여라.
:::

:::solution
1. [[group-homomorphism|군 준동형]]의 (4)에 의해 항등함수 $i_G$는 준동형이다. [[external-direct-product|두 군의 직곱]]의 (5)를 $K = G$, $\alpha = \beta = i_G$에 쓰면, 각 $g$를 $(g, g)$로 보내는 함수 $\delta : G \to G \times G$는 준동형이고 $\operatorname{Ker} \delta = \operatorname{Ker} i_G \cap \operatorname{Ker} i_G = \{e\}$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\delta$는 단사이고, (4)에 의해 $\delta(G) = \Delta$는 $G \times G$의 부분군이며, [[group-isomorphism|군의 동형]]의 (4)에 의해 $G \cong \Delta$이다.

2. *아벨군이면.* 두 군의 직곱의 (7)에 의해 $G \times G$는 아벨군이고, [[normal-subgroup|정규부분군]]의 (3)에 의해 그 모든 부분군, 특히 $\Delta$는 정규부분군이다.

   *정규부분군이면.* $a, b \in G$라 하자. 두 군의 직곱의 (1)에 의해 $(a, e)^{-1} = (a^{-1}, e)$이고
   $$(a, e)(b, b)(a, e)^{-1} = (aba^{-1}, b)$$
   이다. $\Delta$가 정규부분군이므로 이것은 $\Delta$의 원소, 곧 어떤 $g$에 대한 $(g, g)$이고, [[cartesian-product|순서쌍과 곱집합]]의 순서쌍의 같음에 의해 $aba^{-1} = g = b$이다. 따라서 $ab = ba$이고, $a$와 $b$는 아무것이었으므로 $G$는 아벨군이다.
:::

:::exercise[내부 직곱의 몫군]
$G$가 그 부분군 $H$와 $K$의 내부 직곱이라 하자.

1. $G/H \cong K$이고 $G/K \cong H$임을 보여라.
2. [[direct-product-examples|직곱의 예]]의 (5)의 $D_6$과 $Z = \{e, r^3\}$에 대하여 $D_6/Z \cong D_3$임을 보여라.
:::

:::solution
1. [[internal-direct-product|내부 직곱]]의 (4)에 의해 $H$와 $K$는 $G$의 정규부분군이므로 몫군 $G/H$, $G/K$가 있다. 내부 직곱의 (2)에 의해 $\mu : H \times K \to G$, $\mu(h, k) = hk$는 동형사상이고, [[group-isomorphism|군의 동형]]의 (1)에 의해 $\mu^{-1} : G \to H \times K$도 동형사상이다. [[external-direct-product|두 군의 직곱]]의 (4)의 (i)의 사영 $p_2 : H \times K \to K$는 전사 준동형이고 $\operatorname{Ker} p_2 = H \times \{e\}$이다.

   $\psi = p_2 \circ \mu^{-1} : G \to K$라 하자. [[group-homomorphism|군 준동형]]의 (4)에 의해 $\psi$는 준동형이고, $\mu^{-1}$과 $p_2$가 전사이므로 $\psi$도 전사이다.

   *핵.* $g \in G$에 대하여 $\psi(g) = e$인 것은 정확히 $\mu^{-1}(g) \in H \times \{e\}$일 때, 곧 $\mu^{-1}(g) = (h, e)$인 $h \in H$가 있을 때이다. $\mu$가 전단사이므로 이것은 정확히 $g = \mu(h, e) = he = h$인 $h \in H$가 있을 때, 곧 $g \in H$일 때이다. 따라서 $\operatorname{Ker} \psi = H$이다.

   [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $G/H \cong K$이다.

   *$G/K \cong H$.* 내부 직곱의 정의의 세 조건은 $H$와 $K$를 맞바꾸어도 성립한다. (i)은 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (5)에 의해 $HK = KH$이므로, (ii)와 (iii)은 그대로이다. 따라서 $G$는 $K$와 $H$의 내부 직곱이기도 하고, 위의 결과를 쓰면 $G/K \cong H$이다.

2. 직곱의 예의 (5)에 의해 $D_6$은 $Z$와 $K = \langle r^2 \rangle \cup \langle r^2 \rangle s$의 내부 직곱이고 $K \cong D_3$이다. 1에 의해 $D_6/Z \cong K$이고, 군의 동형의 (2)의 추이에 의해 $D_6/Z \cong D_3$이다.
:::

:::exercise[m이 홀수일 때의 D₂ₘ]
$m \ge 3$이 홀수이고 $n = 2m$이라 하자. $D_n$에서 $Z = \{e, r^m\}$, $K = \langle r^2 \rangle \cup \langle r^2 \rangle s$로 둔다.

1. $Z$와 $K$는 $D_n$의 정규부분군이고 $|Z| = 2$, $|K| = 2m$이며 $Z \cap K = \{e\}$임을 보여라.
2. $D_{2m} \cong D_m \times \mathbb{Z}_2$임을 보여라.
:::

:::solution
1. *$Z$.* [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (4)에서 $q = m$으로 두면 $Z = Z(D_n)$이고 $e \ne r^m$이므로 $|Z| = 2$이다. [[normal-subgroup|정규부분군]]의 (5)에 의해 $Z$는 정규부분군이다.

   *$K$.* $2 \mid n$이고 $n = 2 \cdot m$이므로 [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (3)에서 $2$를 그 항목의 $m$으로, $k = 0$으로 두면 $K$는 원소가 $2m$개인 부분군이고, 같은 항목의 (4)에 의해 정규부분군이다.

   *교집합.* $K$의 원소는 [[dihedral-group|이면체군]]의 (2)의 회전 $r^{2j}$($j \in \mathbb{Z}$, [[laws-of-exponents|지수법칙]]의 (2))이거나 반사이다. $r^m$은 회전이므로 이면체군의 (3)에 의해 반사가 아니다. $r^m = r^{2j}$이면 이면체군의 (3)에 의해 $m - 2j = 2mt$인 정수 $t$가 있고, $m = 2(j + mt)$는 짝수가 되어 $m$이 홀수라는 가정에 어긋난다. 따라서 $r^m \notin K$이고, $e \in K$이므로 $Z \cap K = \{e\}$이다.

2. *내부 직곱.* 이면체군의 (4)에 의해 $|D_n| = 2n = 4m = |Z| \cdot |K|$이다. 1과 [[internal-direct-product|내부 직곱]]의 (5)에 의해 $D_n$은 $Z$와 $K$의 내부 직곱이고, 내부 직곱의 (2)에 의해 $D_n \cong Z \times K$이다.

   *$K \cong D_m$.* $a = r^2$, $b = s$로 둔다. 이면체군의 (5)에서 $\gcd(2, 2m) = 2$, $2m = 2 \cdot m$이므로 $\operatorname{ord}(a) = m \ge 3$이고, [[order-of-an-element|원소의 위수]]의 (9)에 의해 군 $K$에서 따져도 같다. $s^2 = e$이고, 이면체군의 (5)의 $sr^k = r^{-k}s$에서 $sr^2s^{-1} = r^{-2}$, 곧 $bab^{-1} = a^{-1}$이다. $s$는 반사이므로 회전 전체인 $\langle r \rangle$에 들지 않고, 따라서 $\langle a \rangle \subseteq \langle r \rangle$에도 들지 않는다. $a, b \in K$이고 $|K| = 2m$이므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)를 군 $K$에 쓰면 $K \cong D_m$이다.

   *$Z \cong \mathbb{Z}_2$.* 이면체군의 (6)에 의해 $r^m$의 위수는 $2$이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\langle r^m \rangle = \{e, r^m\} = Z$이고, $Z$는 원소가 $2$개인 순환군이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $Z \cong (\mathbb{Z}_2, +)$이다.

   *합치기.* [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $Z \times K \cong \mathbb{Z}_2 \times D_m$이고 $\mathbb{Z}_2 \times D_m \cong D_m \times \mathbb{Z}_2$이다. [[group-isomorphism|군의 동형]]의 (2)의 추이에 의해 $D_{2m} \cong D_m \times \mathbb{Z}_2$이다.
:::

:::exercise[원소가 p²개인 군의 원소가 p개인 부분군]
$p$가 소수이고 $G$가 원소를 $p^2$개 갖는 군이며 $e$가 그 항등원이라 하자.

1. $G$가 순환군이면 원소가 $p$개인 $G$의 부분군은 하나뿐임을 보여라.
2. $G$가 순환군이 아니면 원소가 $p$개인 $G$의 부분군은 정확히 $p + 1$개임을 보여라.
3. 원소가 $p$개인 부분군이 둘 이상이면 $G \cong \mathbb{Z}_p \times \mathbb{Z}_p$임을 보여라.
:::

:::solution
1. $p$는 $p^2$의 양의 약수이므로 [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해 원소가 $p$개인 부분군은 하나뿐이다.

2. $\mathcal{S}$를 원소가 $p$개인 $G$의 부분군 전체의 집합이라 하자.

   *$e$가 아닌 원소의 위수는 $p$이다.* $x \ne e$이면 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $\operatorname{ord}(x) \mid p^2$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $\operatorname{ord}(x)$는 $1$, $p$, $p^2$ 가운데 하나이다. [[order-of-an-element|원소의 위수]]의 (1)에 의해 $1$이 아니고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $G$가 순환군이 아니므로 $p^2$도 아니다. 따라서 $\operatorname{ord}(x) = p$이고, 순환 부분군의 크기의 (1)에 의해 $\langle x \rangle \in \mathcal{S}$이다.

   *분할.* $\mathcal{P} = \{H - \{e\} : H \in \mathcal{S}\}$가 $G - \{e\}$의 [[partition|분할]]임을 보인다.
   - $H \in \mathcal{S}$이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|H - \{e\}| = p - 1 \ge 1$이므로 $H - \{e\}$는 공집합이 아닌 $G - \{e\}$의 부분집합이다.
   - $x \in G - \{e\}$이면 $x \in \langle x \rangle - \{e\}$이고 $\langle x \rangle \in \mathcal{S}$이다.
   - $x \in (H - \{e\}) \cap (H' - \{e\})$이면 [[cyclic-subgroup|순환 부분군]]의 (2)에 의해 $\langle x \rangle \subseteq H$이고, 둘 다 원소가 $p$개이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle x \rangle = H$이다. 같은 이유로 $\langle x \rangle = H'$이므로 $H = H'$이다. 따라서 서로 다른 두 조각은 공통 원소가 없다.

   *셈.* 서로소인 합집합의 원소의 개수의 (2)에 의해 $|G - \{e\}| = p^2 - 1$이다. $\mathcal{P}$의 조각은 모두 원소가 $p - 1$개이므로 [[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)에 의해 $p^2 - 1 = |\mathcal{P}| \cdot (p - 1)$이다. $p^2 - 1 = (p + 1)(p - 1)$이고 $p - 1 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]에 의해 $|\mathcal{P}| = p + 1$이다. 각 $H \in \mathcal{S}$에 $H - \{e\}$를 대응시키는 함수 $\mathcal{S} \to \mathcal{P}$는 전사이고, $H = (H - \{e\}) \cup \{e\}$로 되찾을 수 있으므로 단사이다. [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 $|\mathcal{S}| = p + 1$이다.

3. 1에 의해 $G$는 순환군이 아니다. [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $G$는 $(\mathbb{Z}_{p^2}, +)$와 $\mathbb{Z}_p \times \mathbb{Z}_p$ 가운데 하나와 동형이고, 앞의 것은 정확히 $G$가 순환군일 때이다. 따라서 $G \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다.
:::

:::exercise[Q₈과 내부 직곱]
[[quaternion-group|사원수군]]의 (6)에 의해 $Q_8$의 부분군은 모두 정규부분군이다. 그런데도 $Q_8$은 두 진부분군의 내부 직곱이 아님을 보여라.
:::

:::solution
$Q_8$이 진부분군 $H$, $K$의 내부 직곱이라 하자. [[internal-direct-product|내부 직곱]]의 조건 (ii)에 의해 $H \cap K = \{e\}$이다.

사원수군의 (6)의 부분군 목록을 보면, $\{e\}$가 아닌 $Q_8$의 부분군은 모두 $a^2$을 원소로 갖는다. 사원수군의 (1)에 의해 $a^2 \ne e$이다. 따라서 $H \ne \{e\}$이고 $K \ne \{e\}$이면 $a^2 \in H \cap K = \{e\}$가 되어 어긋난다. 그러므로 $H = \{e\}$이거나 $K = \{e\}$이다.

$K = \{e\}$이면 [[product-of-subsets-of-a-group|부분집합의 곱]]의 (2)에 의해 $HK = He = H$이고, $H$가 진부분군이므로 $HK \ne Q_8$이 되어 조건 (i)에 어긋난다. $H = \{e\}$이면 같은 항목의 (2)에 의해 $HK = eK = K \ne Q_8$이 되어 역시 어긋난다. 따라서 $Q_8$은 두 진부분군의 내부 직곱이 아니다.

내부 직곱의 (4)의 판정에서 정규성은 늘 성립하므로, 이 군에서 깨지는 것은 $H \cap K = \{e\}$와 $HK = Q_8$을 함께 만족하는 것이다.
:::
