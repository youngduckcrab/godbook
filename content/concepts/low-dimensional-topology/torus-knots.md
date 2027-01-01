---
title: 토러스 매듭
title_en: Torus Knots
aliases: [토러스 연환, 토러스 매듭의 군, 토러스 매듭의 분류, torus knot, torus link, torus knots, group of a torus knot]
kind: theorem
field: low-dimensional-topology
msc: ["57K10", "57K31", "20F36"]
level: undergrad
summary: p가닥 땋임의 생성원을 차례로 곱한 것을 q번 되풀이해 닫은 다이어그램을 토러스 연환이라 하고, p와 q가 서로소이면 토러스 매듭이라 한다. 토러스 매듭의 군이 생성원 둘과 관계 a^p = b^q 하나로 정한 군과 동형임을 증명하고, 그 군으로 p와 q가 2 이상인 토러스 매듭이 풀리지 않으며 두 수가 순서를 빼고 매듭으로 정해진다는 것을 보인다.
requires: [set, function, injective-surjective-bijective, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, division-theorem, greatest-common-divisor, congruence-modulo-n, linear-congruence-solvability, group, group-basic-properties, power-in-a-group, laws-of-exponents, finite-product-in-a-group, group-homomorphism, group-isomorphism, symmetric-group, cycle-permutation, orbits-of-a-permutation, group-presentation, two-generator-one-relator-torus-groups, braid-group, artin-action-on-free-group, link-diagram, equivalence-of-link-diagrams, mirror-reverse-crossing-change, writhe, planar-diagram, group-of-a-link-diagram, group-is-invariant, jones-polynomial-examples, crossing-number-of-alternating-diagrams, closure-of-a-braid-word, markov-moves-give-equivalence, group-of-a-closed-braid]
proof: full
sources:
  - ref: mustapha-torus-knot-group
    loc: "Proposition 3.0.2, Definition 3.0.3, p. 16; Theorem 3.1.9, p. 24; Proposition 3.2.1, p. 24; Theorem 3.2.4, p. 26; Example 3.3.4, p. 30"
    checked: original
    note: "출처는 토러스 매듭을 원환면 위에 놓인 공간의 매듭으로 정의하고(Def 3.0.3), 3차원 구면에서 매듭의 여집합을 2차원 복합체로 변형 수축한 뒤 판 카펜 정리로 군 ⟨a, b | a^m = b^n⟩ 을 얻는다(Thm 3.1.9). 이 항목은 땋임의 닫힘이라는 다이어그램으로 정의하고 다이어그램의 군을 셈한다. 두 정의가 같은 매듭을 준다는 것은 증명하지 않는다. (4)의 표시는 출처의 것과 같은 꼴이다. Prop 3.0.2 는 z 를 (z^m, z^n) 으로 보내는 함수가 매장인 것은 정확히 gcd(m, n) = 1 일 때라는 것이고, (1)의 매듭 다이어그램일 조건과 같은 조건이다. Prop 3.2.1 은 두 수 가운데 하나가 1 이면 군이 무한 순환군이라는 것, Thm 3.2.4 는 두 수가 1 보다 클 때 군이 두 수를 정한다는 것이다. 출처도 Ex 3.3.4 에서 세잎매듭의 군을 교차점의 관계로 셈해 ⟨a, b | a^2 = b^3⟩ 과 견준다."
  - ref: przytycki-graphs-and-links
    loc: "V장 3절, Theorem V.3.18 (b), p. 50; V장의 각주 28, p. 96"
    checked: original
    note: "출처는 양의 (2, k) 토러스 연환을 T_{2,k} 로 적고 그 존스 다항식의 식을 적는다. (3)에서 이것은 이 강의의 T_k 이다. 각주 28은 (p, q) 토러스 매듭을 푸는 데 필요한 교차점 바꾸기의 최소 횟수가 (p − 1)(q − 1)/2 이라고 적는다. 이 항목은 그 사실을 다루지 않는다."
  - ref: birman-brendle-braids-survey
    loc: "3.3절 Braids and contact structures 의 Theorem 11 의 증명, p. 43; 4.3절의 Example 4.1, p. 49"
    checked: original
    note: "출처는 2가닥이나 1가닥 땋임으로 나타낼 수 있는 매듭은 (2, n) 꼴의 토러스 매듭이거나 자명한 매듭이라고 적고, σ_1^3 의 닫힘을 오른손 세잎매듭이라 한다. 뒤의 것은 (3)의 m = 3 인 경우이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "4.1절 Fundamental groups of knot and link complements 의 G_{mn} 에 관한 문단, p. 14"
    checked: original
    note: "출처는 3차원 구면을 두 속찬 원환면으로 나누어 (m, n) 토러스 매듭의 군 ⟨a, b | a^m = b^n⟩ 을 얻고, 중심으로 나눈 군에서 집합 {m, n} 을 되찾아 매듭이 무한히 많다고 적는다(Corollary 4.13). (4)와 (5)의 (ii)에 해당하고, 이 항목은 다이어그램의 군에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
땋임군 $\mathfrak{B}_p$와 $\sigma_i$는 [[braid-group|땋임군]], 땋임 낱말과 닫힘 $\operatorname{clos}$는 [[closure-of-a-braid-word|땋임 낱말의 닫힘]], $\mathsf{top}(j)$는 [[group-of-a-closed-braid|닫힌 땋임의 군과 버라우 행렬]]의 것이다. $\operatorname{KG}(D)$와 $\xi_D$는 [[group-of-a-link-diagram|다이어그램의 군]], $G_{p,q} = \langle a, b \mid a^p = b^q \rangle$는 [[two-generator-one-relator-torus-groups|관계 a^p = b^q 하나로 정한 군]]의 것이다. $\sim$은 [[equivalence-of-link-diagrams|다이어그램의 동치]], $T_n$은 [[jones-polynomial-examples|존스 다항식의 계산]]의 다이어그램이고, $\gcd$는 [[greatest-common-divisor|최대공약수]]이다.

**토러스 연환과 토러스 매듭.** $p$, $q$가 자연수라 하자. $p$가닥 땋임 낱말 $\sigma_1\sigma_2 \cdots \sigma_{p-1}$을 $q$번 이어 적은 낱말의 닫힘을
$$
\mathsf{TK}_{p,q}
$$
로 쓴다. $p = 1$이면 빈 낱말의 닫힘이다. $\mathsf{TK}_{p,q}$를 **토러스 연환**(torus link)의 다이어그램이라 하고, $\gcd(p, q) = 1$일 때 **토러스 매듭**(torus knot)의 다이어그램이라 한다. 첫째 수 $p$는 가닥의 수, 둘째 수 $q$는 되풀이하는 횟수이다.

다음이 성립한다.

1. (모양) $\mathsf{TK}_{p,q}$는 교차점이 $(p - 1)q$개이고 모든 교차점의 부호가 $1$인 [[planar-diagram|평면 다이어그램]]이며, [[writhe|꼬임수]]는 $(p - 1)q$이다. 성분의 수는 $\gcd(p, q)$이다. 따라서 $\mathsf{TK}_{p,q}$가 매듭 다이어그램인 것은 정확히 $\gcd(p, q) = 1$일 때이다.
2. ($1$이 있을 때) $p = 1$이거나 $q = 1$이면 $\mathsf{TK}_{p,q}$는 자명한 매듭 다이어그램이다.
3. (두 가닥) $m \ge 1$이면 $\mathsf{TK}_{2,m} = T_m$이다. 따라서 $m \ge 2$이면 $\mathsf{TK}_{2,m}$의 [[crossing-number-of-alternating-diagrams|교차수]]는 $m$이고, $\mathsf{TK}_{2,m}$은 [[mirror-reverse-crossing-change|거울상]] $\mathsf{TK}_{2,m}^-$와도, 교차점을 모두 바꾼 $\mathsf{TK}_{2,m}^{\times}$와도 동치가 아니다.
4. (군) $\gcd(p, q) = 1$이라 하고, $u \ge 0$과 $v \ge 1$이 $vq = up + 1$인 정수라 하자. 이런 $u$, $v$는 언제나 있다. $D = \mathsf{TK}_{p,q}$이면, $1 \le i \le p$인 모든 $i$에서 $\xi_D(\mathsf{top}(i))$를
   $$
   \overline{a}^{\,iv}\; \overline{b}^{\,-u}\; \overline{a}^{\,-(i-1)v}
   $$
   로 보내는 동형사상 $\operatorname{KG}(\mathsf{TK}_{p,q}) \to G_{p,q}$가 꼭 하나 있다.
5. (분류) $p, q, p', q'$이 $2$ 이상이고 $\gcd(p, q) = \gcd(p', q') = 1$이라 하자.
   - (i) $\operatorname{KG}(\mathsf{TK}_{p,q})$는 아벨군이 아니고, $\mathsf{TK}_{p,q}$는 자명한 매듭 다이어그램이 아니다.
   - (ii) $\operatorname{KG}(\mathsf{TK}_{p,q}) \cong \operatorname{KG}(\mathsf{TK}_{p',q'})$인 것은 정확히 "$p = p'$이고 $q = q'$"이거나 "$p = q'$이고 $q = p'$"일 때이다. 따라서 $\mathsf{TK}_{p,q} \sim \mathsf{TK}_{p',q'}$이면 이 둘 가운데 하나이다.
6. (두 수의 차례) $\gcd(p, q) = 1$이면 $\operatorname{KG}(\mathsf{TK}_{p,q}) \cong \operatorname{KG}(\mathsf{TK}_{q,p})$이다. 또 $\mathsf{TK}_{3,2} \sim \mathsf{TK}_{2,3}$이다. 다른 $p$, $q$에서 $\mathsf{TK}_{p,q}$와 $\mathsf{TK}_{q,p}$가 동치인지는 이 항목에서 주장하지 않는다.

증명에서 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
The braid group $\mathfrak{B}_p$ and the $\sigma_i$ are those of the braid group; braid words and the closure $\operatorname{clos}$ are those of the closure of a braid word; $\mathsf{top}(j)$ is that of the group of a closed braid. $\operatorname{KG}(D)$ and $\xi_D$ are those of the group of a link diagram, and $G_{p,q} = \langle a, b \mid a^p = b^q \rangle$ is the group defined by the single relation $a^p = b^q$. $\sim$ is equivalence of diagrams, $T_n$ is the diagram from the item on computing Jones polynomials, and $\gcd$ is the greatest common divisor.

**Torus links and torus knots.** Let $p$ and $q$ be natural numbers. The closure of the braid word on $p$ strands obtained by writing $\sigma_1\sigma_2 \cdots \sigma_{p-1}$ $q$ times in a row is denoted by
$$
\mathsf{TK}_{p,q}.
$$
If $p = 1$, it is the closure of the empty word. We call $\mathsf{TK}_{p,q}$ a diagram of a **torus link**, and, when $\gcd(p, q) = 1$, a diagram of a **torus knot**. The first number $p$ is the number of strands and the second number $q$ is the number of repetitions.

The following hold.

1. (Shape) $\mathsf{TK}_{p,q}$ is a planar diagram with $(p - 1)q$ crossings, all of sign $1$, and its writhe is $(p - 1)q$. The number of components is $\gcd(p, q)$. Hence $\mathsf{TK}_{p,q}$ is a knot diagram exactly when $\gcd(p, q) = 1$.
2. (When $1$ occurs) If $p = 1$ or $q = 1$, then $\mathsf{TK}_{p,q}$ is a trivial knot diagram.
3. (Two strands) If $m \ge 1$, then $\mathsf{TK}_{2,m} = T_m$. Hence, if $m \ge 2$, the crossing number of $\mathsf{TK}_{2,m}$ is $m$, and $\mathsf{TK}_{2,m}$ is equivalent neither to its mirror image $\mathsf{TK}_{2,m}^-$ nor to $\mathsf{TK}_{2,m}^{\times}$, the diagram with all crossings changed.
4. (The group) Let $\gcd(p, q) = 1$, and let $u \ge 0$ and $v \ge 1$ be integers with $vq = up + 1$. Such $u$, $v$ always exist. If $D = \mathsf{TK}_{p,q}$, there is exactly one isomorphism $\operatorname{KG}(\mathsf{TK}_{p,q}) \to G_{p,q}$ which, for every $i$ with $1 \le i \le p$, sends $\xi_D(\mathsf{top}(i))$ to
   $$
   \overline{a}^{\,iv}\; \overline{b}^{\,-u}\; \overline{a}^{\,-(i-1)v}.
   $$
5. (Classification) Let $p, q, p', q'$ be at least $2$ with $\gcd(p, q) = \gcd(p', q') = 1$.
   - (i) $\operatorname{KG}(\mathsf{TK}_{p,q})$ is not abelian, and $\mathsf{TK}_{p,q}$ is not a trivial knot diagram.
   - (ii) $\operatorname{KG}(\mathsf{TK}_{p,q}) \cong \operatorname{KG}(\mathsf{TK}_{p',q'})$ exactly when either $p = p'$ and $q = q'$, or $p = q'$ and $q = p'$. Hence, if $\mathsf{TK}_{p,q} \sim \mathsf{TK}_{p',q'}$, one of these two holds.
6. (The order of the two numbers) If $\gcd(p, q) = 1$, then $\operatorname{KG}(\mathsf{TK}_{p,q}) \cong \operatorname{KG}(\mathsf{TK}_{q,p})$. Moreover $\mathsf{TK}_{3,2} \sim \mathsf{TK}_{2,3}$. Whether $\mathsf{TK}_{p,q}$ and $\mathsf{TK}_{q,p}$ are equivalent for other $p$, $q$ is not claimed in this item.

The proof uses the laws of arithmetic and order for integers accepted in (Z1) and (Z5)–(Z7), and the accepted fact that sums and products of integers are integers.
:::

## 직관

가닥 $p$개를 나란히 늘어뜨리고, 첫째 가닥을 나머지 모두의 위로 넘겨 맨 오른쪽으로 보냅니다. 그러면 다른 가닥은 한 자리씩 왼쪽으로 옮겨 갑니다. 이것이 $\sigma_1\sigma_2 \cdots \sigma_{p-1}$이 하는 일입니다. $q$번 되풀이하고 위아래를 이으면 토러스 연환이 됩니다. 이름은 이 매듭을 도넛의 겉면, 곧 토러스 위에 겹치지 않게 감을 수 있다는 데서 왔습니다. 이 항목은 토러스를 쓰지 않고 땋임만으로 정의합니다.

한 번 되풀이할 때마다 자리가 돌아가므로, 한 가닥을 따라가면 자리가 $q$씩 옮겨 갑니다. 시계의 숫자판에서 $q$칸씩 뛰는 것과 같습니다. $p$와 $q$가 서로소이면 모든 자리를 거쳐야 처음 자리로 돌아오므로 고리가 하나입니다.

군에는 눈에 띄는 원소가 둘 있습니다. 하나는 맨 위의 $p$가닥에 붙은 원소를 거꾸로 모두 곱한 것이고, 다른 하나는 되풀이 $q$번 동안 차례로 넘어간 가닥의 원소를 곱한 것입니다. 앞의 것이 $b$, 뒤의 것이 $a$입니다. $pq$번 넘기는 동안의 원소를 모두 곱한 것을 $p$개씩 묶으면 $b^q$이고 $q$개씩 묶으면 $a^p$입니다. 같은 곱을 두 가지로 묶은 것이 관계 $a^p = b^q$입니다.

그림만 보아서는 $\mathsf{TK}_{3,5}$와 $\mathsf{TK}_{4,5}$가 다른 매듭인지 알기 어렵습니다. 군으로 옮기면 물음이 대수의 물음이 되고, $G_{p,q}$의 중심과 위수가 두 수를 알려 줍니다.

:::figure{name="torus-knots" alt="세 가닥 땋임 낱말을 네 번 되풀이해 닫은 다이어그램. 교차점이 8개이고 성분은 하나이다. 오른쪽에는 같은 두 수로 토러스에 감은 곡선을 위에서 본 그림이 있다."}
$p$와 $q$를 바꾸며 $\mathsf{TK}_{p,q}$의 교차점과 성분의 개수를 볼 수 있습니다. 왼쪽 그림에서는 첫째 자리가 가장 안쪽이고, 화살표 방향으로 돌면서 첫째 자리의 가닥이 나머지 모두의 위를 지나 가장 바깥 자리로 갑니다. 성분이 여럿이면 성분마다 색이 다릅니다. 오른쪽은 이름의 까닭을 보여 주는 그림입니다.
:::

## 증명

:::idea
(4)가 핵심이다. 닫힌 땋임의 군에서 맨 위의 색의 열이 만족하는 조건은 자유군 위의 땋임군의 작용의 (8)에서 $y_{k+q} = d_q y_k d_q^{-1}$로 셈해 두었다. 이런 열과 $a^p = b^q$인 두 원소의 쌍을 서로 옮기는 식을 적고, 두 식이 서로 역임을 보인다.
:::

:::hint
주기가 $p$이고 $y_{k+q} = ay_ka^{-1}$인 열에서 $y_{pq} \cdots y_2 y_1$을 $p$개씩 묶은 것과 $q$개씩 묶은 것을 견주어 봅시다.
:::

:::hint
$vq = up + 1$이면 $y_{vq} \cdots y_1$도 두 가지로 묶을 수 있습니다. 남는 것 하나가 $y_1$입니다.
:::

:::proof
$\delta = \sigma_1 \cdots \sigma_{p-1} \in \mathfrak{B}_p$($p = 1$이면 $e$)라 하면 $\mathsf{TK}_{p,q}$는 땋임 $\delta^q$을 나타내는 낱말의 닫힘이다. 땋임 낱말의 닫힘 항목을 "닫힘 항목"이라 줄여 쓴다.

**(1)** 낱말의 길이는 $(p - 1)q$이고 글자는 모두 $\sigma_i$이므로 교차점의 개수와 부호가 진술과 같다. 닫힘 항목의 (5)와 (2)에 의해 평면이고 꼬임수는 $\operatorname{es}(\delta^q) = (p - 1)q$이다.

땋임군의 (9)의 (iii)에 의해 $p \ge 2$이면 $\operatorname{perm}(\delta) = (1\ 2\ \cdots\ p)$이고, 이 치환을 $q$번 거듭한 $\pi$는 $i$를 $i + q$와 법 $p$에 대하여 합동인 $\{1, \dots, p\}$의 원소로 보낸다. $p = 1$에서도 이 말은 맞다. $i$와 $j$가 $\pi$의 한 궤도에 있는 것은 정확히 $mq \equiv j - i \pmod p$인 정수 $m$이 있을 때이고, [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]에 의해 이것은 $\gcd(p, q) \mid j - i$와 같다. $g = \gcd(p, q)$는 $p$의 약수이므로 $\{1, \dots, p\}$의 원소는 $g$로 나눈 나머지에 따라 $g$개의 궤도로 나뉜다. 닫힘 항목의 (2)에 의해 성분의 수는 $g$이다.

**(2)** $p = 1$이면 교차점이 없고 교차점 없는 원이 하나이므로 $\bigcirc$이다. $q = 1$이라 하자. $p \ge 2$이면 $p$가닥 낱말 $\sigma_1 \cdots \sigma_{p-1}$은 $p - 1$가닥 낱말 $\sigma_1 \cdots \sigma_{p-2}$를 안정화한 것이므로 [[markov-moves-give-equivalence|켤레와 안정화는 동치를 준다]]의 (4)에 의해 $\mathsf{TK}_{p,1} \sim \mathsf{TK}_{p-1,1}$이다. $p$에 대한 귀납법으로 $\mathsf{TK}_{p,1} \sim \mathsf{TK}_{1,1} = \bigcirc$이다.

**(3)** $\mathsf{TK}_{2,m}$은 $2$가닥 낱말 $\sigma_1$을 $m$번 적은 것의 닫힘이고, 닫힘 항목의 (6)의 (i)에 의해 $T_m$이다. 나머지는 줄인 교대 다이어그램의 교차수의 (5)의 (i)과 존스 다항식의 계산의 (2)이다.

**(4)** *$u$와 $v$.* $\gcd(p, q) = 1$이므로 일차 합동식이 풀릴 조건에 의해 $vq \equiv 1 \pmod p$인 정수 $v$가 있고, $p$의 배수를 더해 $v \ge 1$로 잡을 수 있다. $vq - 1 \ge 0$은 $p$의 배수이므로 $vq = up + 1$인 정수 $u \ge 0$이 있다. 진술의 $u$, $v$를 하나 정해 둔다.

*두 집합.* $G$가 군일 때
$$
\begin{aligned}
\mathcal{Y}_G &= \{g \in G^p : g \cdot \delta^q = g\}, \\
\mathcal{Z}_G &= \{(a, b) \in G \times G : a^p = b^q\}
\end{aligned}
$$
라 하자. $g \in G^p$에 대하여 [[artin-action-on-free-group|자유군 위의 땋임군의 작용]]의 (8)에서처럼 $y_k$는 $k \equiv i \pmod p$인 $i \in \{1, \dots, p\}$에 대한 $g_i$이고 $d_j = y_j \cdots y_1$이다. 그 (8)의 (iii)에 의해 $g \in \mathcal{Y}_G$인 것은 정확히 모든 정수 $k$에서
$$
y_{k+q} = d_q\, y_k\, d_q^{-1} \qquad (\ast)
$$
일 때이다.

*$\mathcal{Y}_G$에서 $\mathcal{Z}_G$로.* $g \in \mathcal{Y}_G$에 $\Phi(g) = (d_q, d_p)$를 대응시킨다. $a = d_q$, $b = d_p$로 두자. $y_k$의 주기가 $p$이므로 모든 $j \ge 0$에서 $y_{jp + p} \cdots y_{jp + 1} = b$이고, 따라서 $m \ge 0$이면 $d_{mp} = b^m$이다. $(\ast)$에 의해 $y_{k + jq} = a^j y_k a^{-j}$이므로
$$
\begin{aligned}
y_{jq+q} \cdots y_{jq+1} &= a^j (y_q \cdots y_1) a^{-j} \\
&= a
\end{aligned}
$$
이고, 따라서 $m \ge 0$이면 $d_{mq} = a^m$이다. 그러므로 $a^p = d_{pq} = b^q$이고 $\Phi(g) \in \mathcal{Z}_G$이다.

*$g$를 $a$와 $b$로 적기.* 계속 $g \in \mathcal{Y}_G$, $(a, b) = \Phi(g)$라 하자. $d_{vq} = a^v$이고 $vq = up + 1$이므로 $d_{vq} = y_{up+1}\, d_{up} = y_1 b^u$이다. 따라서
$$
y_1 = a^v b^{-u}
$$
이다. $1 \le i \le p$이면 $1 + (i - 1)vq = i + (i - 1)up \equiv i \pmod p$이므로
$$
\begin{aligned}
g_i &= y_{1 + (i-1)vq} \\
&= a^{(i-1)v}\, y_1\, a^{-(i-1)v} \\
&= a^{iv} b^{-u} a^{-(i-1)v}
\end{aligned}
\qquad (\dagger)
$$
이다.

*$\mathcal{Z}_G$에서 $\mathcal{Y}_G$로.* $(a, b) \in \mathcal{Z}_G$라 하고, 모든 정수 $k$에서
$$
\begin{aligned}
x &= a^v b^{-u}, \\
y_k &= a^{(k-1)v}\, x\, a^{-(k-1)v}
\end{aligned}
$$
로 두자. $a^p = b^q$은 $a$와도 $b$와도 교환되므로 모든 $y_k$와 교환된다. 따라서 $y_{k+p} = a^{pv} y_k a^{-pv} = y_k$이고, $y$는 $g = (y_1, \dots, y_p)$에서 얻는 주기 $p$인 열이다. 이 $g$를 $\Psi(a, b)$라 하자. $a^{qv} = a^{up}a$이고 $a^{up}$은 $y_k$와 교환되므로 $y_{k+q} = a\, y_k\, a^{-1}$이다. $m \ge 1$이면
$$
\begin{aligned}
d_m &= y_m \cdots y_2 y_1 \\
&= a^{(m-1)v}\, x\, (a^{-v}x)^{m-1} \\
&= a^{mv}(a^{-v}x)^m \\
&= a^{mv} b^{-um}
\end{aligned}
$$
이다. 여기에 $m = q$, $m = p$를 넣고 $a^p = b^q$을 쓰면
$$
\begin{aligned}
d_q &= a^{up + 1} b^{-uq} = a^{up + 1} a^{-up} = a, \\
d_p &= a^{pv} b^{-up} = b^{qv - up} = b
\end{aligned}
$$
이다. $d_q = a$이므로 $(\ast)$가 성립해 $\Psi(a, b) \in \mathcal{Y}_G$이고, $\Phi(\Psi(a, b)) = (a, b)$이다. 한편 $(\dagger)$은 $g \in \mathcal{Y}_G$이면 $\Psi(\Phi(g)) = g$라는 말이다.

*군의 동형.* $f : G \to H$가 준동형이면 $\Phi$와 $\Psi$의 식은 곱과 역원으로만 적었으므로 $f$로 항마다 옮긴 것과 교환된다. $P = P_{\delta^q}$이라 하고 $\overline{x} = (\overline{x_1}, \dots, \overline{x_p}) \in P^p$라 하자. 자유군 위의 땋임군의 작용의 (7)의 (i)에 의해 $\overline{x} \in \mathcal{Y}_P$이고, $G$가 군이면 $g \in \mathcal{Y}_G$마다 $\overline{x}$를 $g$로 보내는 준동형 $P \to G$가 꼭 하나 있다. [[group-presentation|표시]]의 보편 성질에 의해 $(\overline{a}, \overline{b}) \in \mathcal{Z}_{G_{p,q}}$이고, $(a, b) \in \mathcal{Z}_G$마다 $\overline{a}$, $\overline{b}$를 $a$, $b$로 보내는 준동형 $G_{p,q} \to G$가 꼭 하나 있다. 그러므로 $\overline{x}$를 $\Psi(\overline{a}, \overline{b})$로 보내는 준동형 $f : P \to G_{p,q}$와 $(\overline{a}, \overline{b})$를 $\Phi(\overline{x})$로 보내는 준동형 $h : G_{p,q} \to P$가 있다.
$$
\begin{aligned}
h(f(\overline{x})) &= h(\Psi(\overline{a}, \overline{b})) \\
&= \Psi(\Phi(\overline{x})) = \overline{x}, \\
f(h(\overline{a}, \overline{b})) &= f(\Phi(\overline{x})) \\
&= \Phi(\Psi(\overline{a}, \overline{b})) = (\overline{a}, \overline{b})
\end{aligned}
$$
이고 $\overline{x_1}, \dots, \overline{x_p}$는 $P$를, $\overline{a}$, $\overline{b}$는 $G_{p,q}$를 생성하므로 $f$와 $h$는 서로 역인 동형사상이다. $f(\overline{x_i})$는 $\Psi(\overline{a}, \overline{b})$의 $i$번째 항, 곧 $\overline{a}^{\,iv}\overline{b}^{\,-u}\overline{a}^{\,-(i-1)v}$이다. 닫힌 땋임의 군과 버라우 행렬의 (3)의 동형사상 $P \to \operatorname{KG}(D)$는 $\overline{x_i}$를 $\xi_D(\mathsf{top}(i))$로 보내므로, 그 역과 $f$를 합성하면 진술의 동형사상이다. $\xi_D(\mathsf{top}(i))$들이 $\operatorname{KG}(D)$를 생성하므로 하나뿐이다.

**(5)** (i) (4)와 관계 a^p = b^q 하나로 정한 군의 (4)에 의해 $\operatorname{KG}(\mathsf{TK}_{p,q}) \cong G_{p,q}$는 아벨군이 아니다. $\operatorname{KG}(\bigcirc) \cong \mathbb{Z}$이므로(다이어그램의 군의 (5)) [[group-is-invariant|군은 불변량이다]]의 (2)의 (i)에 의해 $\mathsf{TK}_{p,q}$는 $\bigcirc$와 동치가 아니다. (ii) 첫 문장은 (4)와 관계 a^p = b^q 하나로 정한 군의 (5)의 (iii)이고, 둘째 문장은 군은 불변량이다의 (1)이다.

**(6)** 첫 문장은 (4)와 관계 a^p = b^q 하나로 정한 군의 (5)의 (i)이다. $\mathfrak{B}_3$에서 땋임 관계에 의해
$$
\begin{aligned}
(\sigma_1\sigma_2)^2 &= \sigma_1(\sigma_2\sigma_1\sigma_2) \\
&= \sigma_1(\sigma_1\sigma_2\sigma_1) \\
&= \sigma_1^{-1}(\sigma_1^3\sigma_2)\sigma_1
\end{aligned}
$$
이다. 켤레와 안정화는 동치를 준다의 (3)과 (4)에 의해 $\mathsf{TK}_{3,2}$는 $2$가닥 낱말 $\sigma_1\sigma_1\sigma_1$의 닫힘 $\mathsf{TK}_{2,3}$과 동치이다.
:::

## 예시와 반례

:::example[$\mathsf{TK}_{2,3}$의 군의 생성원]
$p = 2$, $q = 3$이고 $1 \cdot 3 = 1 \cdot 2 + 1$이므로 $u = v = 1$입니다. (4)의 동형사상은 맨 위의 두 변의 원소를 $\overline{a}\,\overline{b}^{\,-1}$과 $\overline{a}^{\,2}\,\overline{b}^{\,-1}\,\overline{a}^{\,-1}$로 보냅니다. $\overline{a}^{\,2} = \overline{b}^{\,3}$이므로 둘째 것은 $\overline{b}^{\,2}\,\overline{a}^{\,-1}$입니다. 둘째 것에 첫째 것을 곱하면 $\overline{b}^{\,2}\,\overline{b}^{\,-1} = \overline{b}$가 되어 직관에서 말한 대로 두 가닥의 원소를 거꾸로 곱한 것이 $b$입니다.
:::

:::example[$\mathsf{TK}_{3,5}$와 $\mathsf{TK}_{4,5}$]
교차점은 $10$개와 $15$개입니다. $\gcd(3, 5) = \gcd(4, 5) = 1$이므로 둘 다 매듭 다이어그램이고, $\{3, 5\}$와 $\{4, 5\}$가 다르므로 (5)에 의해 동치가 아닙니다. 교차점의 개수가 다르다는 것만으로는 이 결론을 얻지 못합니다.
:::

:::example[서로소가 아닌 $\mathsf{TK}_{3,3}$]
$\gcd(3, 3) = 3$이므로 성분이 $3$개이고 교차점은 $6$개입니다. $\delta^3$은 가닥마다 제자리로 돌아오게 하는 땋임입니다. $\delta^3 = (\sigma_1\sigma_2)^3$의 지수 합은 $6$이므로 항등원은 아닙니다. 군을 셈한 (4)는 이 연환에 쓸 수 없습니다.
:::

:::counterexample[군만으로는 가르지 못하는 두 매듭]
$\mathsf{TK}_{2,3}$과 그 거울상 $\mathsf{TK}_{2,3}^-$의 군은 [[group-is-invariant|군은 불변량이다]]의 (3)에 의해 동형입니다. 그러나 (3)에 의해 두 다이어그램은 동치가 아닙니다. (5)의 (ii)는 모든 교차점이 양인 $\mathsf{TK}_{p,q}$끼리만 견줍니다.
:::

:::counterexample[$q = 1$이면 가닥이 많아도 풀리는 매듭]
$\mathsf{TK}_{5,1}$은 교차점이 $4$개인 $5$가닥 닫힌 땋임이지만 (2)에 의해 자명한 매듭 다이어그램입니다. (5)의 (i)에서 $p$와 $q$가 모두 $2$ 이상이라는 가정은 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathsf{TK}_{4,6}$의 성분은 몇 개이고 교차점은 몇 개인가?]
성분은 $\gcd(4, 6) = 2$개이고 교차점은 $3 \cdot 6 = 18$개입니다. 치환은 $1, 2, 3, 4$를 법 $4$에 대하여 $6$칸, 곧 $2$칸씩 옮기므로 궤도는 $\{1, 3\}$과 $\{2, 4\}$입니다.
:::

:::check[어느 둘도 동치가 아닌 $3$가닥 닫힌 땋임이 끝없이 많음을 어떻게 보일까?]
$q$가 $2$ 이상이고 $3$의 배수가 아니면 $\mathsf{TK}_{3,q}$는 (5)의 가정을 만족합니다. 두 수 $q \ne q'$에서 $\{3, q\} \ne \{3, q'\}$이므로 $\mathsf{TK}_{3,q}$와 $\mathsf{TK}_{3,q'}$은 동치가 아닙니다. $q = 2, 4, 5, 7, 8, \dots$로 끝없이 고를 수 있습니다.
:::

:::check[$\gcd(p, q) = 1$일 때 $\delta^q$을 $\delta^{q+p}$로 바꾸면 군은 어떻게 되는가?]
$\gcd(p, q + p) = 1$이므로 (4)에 의해 $G_{p,q}$에서 $G_{p,q+p}$로 바뀝니다. $p$와 $q$가 $2$ 이상이면 두 군은 동형이 아닙니다. $\delta^p$이 $\mathfrak{B}_p$의 중심에 있다고 해서 닫힘이 그대로인 것은 아닙니다.
:::
