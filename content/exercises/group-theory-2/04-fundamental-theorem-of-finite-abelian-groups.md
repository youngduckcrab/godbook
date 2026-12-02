---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "11.5절 Additional Exercises: Automorphisms, 연습문제 9, 10 (p.140) — 문제 'm과 |G|가 서로소일 때의 m제곱'과 같은 발상(ℤₙ 에서 a 를 ka 로 보내는 함수가 준동형이고, 그것이 동형사상인 것은 k 가 ℤₙ 의 생성원일 때라는 것. 덧셈 표기의 ka 는 이 문제의 m제곱이고, 이 문제는 유한 아벨군 전체에서 서로소 조건으로 묻는다)"
added: 2026-12-02
---

:::exercise[원소가 216개인 네 아벨군]
두 군의 직곱([[external-direct-product|두 군의 직곱]], 덧셈 표기)
$$\begin{gathered} A = \mathbb{Z}_6 \times \mathbb{Z}_{36}, \quad B = \mathbb{Z}_{12} \times \mathbb{Z}_{18}, \\ C = \mathbb{Z}_2 \times \mathbb{Z}_{108}, \quad D = \mathbb{Z}_3 \times \mathbb{Z}_{72} \end{gathered}$$
은 모두 원소가 $216$개인 아벨군이다.

1. 네 군의 [[counting-invariants-of-finite-abelian-groups|셈 불변량]] $\nu_{p,k}$를 모든 소수 $p$와 자연수 $k$에서 구하라.
2. 네 군을 동형인 것끼리 묶고, 각 군의 불변 인자의 열과 원소의 위수 가운데 가장 큰 것을 구하라.
:::

:::solution
*셈 불변량을 세는 법.* 자연수 $m$, $n$에 대하여 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $d_1 = m$, $d_2 = n$인 열의 직곱 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$는 $\mathbb{Z}_m \times \mathbb{Z}_n$과 동형이다. 셈 불변량의 (2)와 (5)에 의해 $\nu_{p,k}(\mathbb{Z}_m \times \mathbb{Z}_n)$은 $m$, $n$ 가운데 $p^k$로 나누어떨어지는 것의 개수이다.

1. *$2$, $3$이 아닌 소수.* 여덟 수는
   $$\begin{gathered} 2, \quad 3, \quad 6 = 2 \cdot 3, \\ 12 = 2 \cdot 2 \cdot 3, \quad 18 = 2 \cdot 3 \cdot 3, \\ 36 = 2 \cdot 2 \cdot 3 \cdot 3, \\ 72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3, \\ 108 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 3 \end{gathered}$$
   처럼 $2$와 $3$만의 곱이다. 소수 $p$가 이 가운데 하나를 나누면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid 2$이거나 $p \mid 3$이고, $2$와 $3$은 소수라 양의 약수가 $1$과 자기 자신뿐이므로 $p$는 $2$나 $3$이다. 따라서 $p \notin \{2, 3\}$이면 $p$는 여덟 수를 모두 나누지 않고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p \mid p^k$이므로 $p^k$도 나누지 않는다. 곧 네 군 모두 $\nu_{p,k} = 0$이다.

   *$p = 2$와 $p = 3$.* 각 수를 $4$, $8$, $16$, $9$, $27$, $81$로 나눈 나머지를 보면 다음 표를 얻는다. 표의 칸은 $k = 1, 2, 3$에서 $\nu_{p,k}$, 곧 두 인자 가운데 $p^k$로 나누어떨어지는 것의 개수를 차례로 적은 것이다.

   | | $p = 2$: $k = 1, 2, 3$ | $p = 3$: $k = 1, 2, 3$ |
   |---|---|---|
   | $A$ | $2, 1, 0$ | $2, 1, 0$ |
   | $B$ | $2, 1, 0$ | $2, 1, 0$ |
   | $C$ | $2, 1, 0$ | $1, 1, 1$ |
   | $D$ | $1, 1, 1$ | $2, 1, 0$ |

   예컨대 $C$에서 $3$, $9$, $27$은 $108 = 27 \cdot 4$만 나누고 $2$는 나누지 않으며, $D$에서 $2$, $4$, $8$은 $72 = 8 \cdot 9$만 나누고 $3$은 나누지 않는다. $A$에서 $8$은 $6$도 $36 = 8 \cdot 4 + 4$도 나누지 않고, $C$에서 $8$은 $108 = 8 \cdot 13 + 4$를 나누지 않으며, $27$은 $36 = 27 + 9$를 나누지 않는다. $B$에서 $4$는 $12$만, $9$는 $18$만 나눈다. 또 $16$은 여덟 수를 모두 나누지 않고($72 = 16 \cdot 4 + 8$, $108 = 16 \cdot 6 + 12$), $81$도 모두 나누지 않는다($108 = 81 + 27$). $k \ge 4$이면 소수의 거듭제곱과 그 약수의 (2)에 의해 $16 \mid 2^k$, $81 \mid 3^k$이므로 네 군 모두 $\nu_{2,k} = \nu_{3,k} = 0$이다.

2. *동형인 것.* [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (1)의 (i)과 (iii)의 동치에 의해 두 군이 동형인 것은 정확히 모든 셈 불변량이 같을 때이다. 1의 표에서 $A$와 $B$는 모든 셈 불변량이 같으므로 $A \cong B$이다. $C$는 $\nu_{3,1}$이, $D$는 $\nu_{2,1}$이 $A$와 다르고, $C$와 $D$는 $\nu_{2,1}$이 다르다. 따라서 동형인 것끼리 묶으면 $\{A, B\}$, $\{C\}$, $\{D\}$이다.

   *불변 인자의 열.* 여러 군의 직곱의 (2)와 [[group-isomorphism|군의 동형]]의 (2)의 대칭에 의해 $A \cong \prod_{i=1}^{2} \mathbb{Z}_{d_i}$($d_1 = 6$, $d_2 = 36$)이고, $6 \ge 2$, $36 \ge 2$, $6 \mid 36$이므로 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 정의에 의해 $6, 36$은 $A$의 불변 인자의 열이다. $B \cong A$이므로 군의 동형의 (2)의 추이에 의해 $6, 36$은 $B$의 불변 인자의 열이기도 하다. 같은 방법으로 $2 \mid 108$이므로 $2, 108$은 $C$의, $72 = 3 \cdot 24$이므로 $3, 72$는 $D$의 불변 인자의 열이다.

   *가장 큰 위수.* 기본정리의 (2)의 (iii)에 의해 원소의 위수 가운데 가장 큰 것은 불변 인자의 열의 마지막 항, 곧 $A$와 $B$에서 $36$, $C$에서 $108$, $D$에서 $72$이다.
:::

:::exercise[m과 |G|가 서로소일 때의 m제곱]
$G$가 유한 아벨군이고 $e$가 그 항등원이며, $m$이 $\gcd(m, |G|) = 1$인 자연수라 하자.

1. $T_m(G) = \{e\}$이고 $P_m(G) = G$임을 보여라.
2. 각 $x$를 $x^m$으로 보내는 함수 $G \to G$가 동형사상임을 보여라. 따라서 모든 $y \in G$에 대하여 $x^m = y$인 $x \in G$가 정확히 하나 있다.
:::

:::solution
$T_m(G)$, $P_m(G)$는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것이다.

1. *$T_m(G) = \{e\}$.* $x \in T_m(G)$라 하자. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $x$의 위수는 유한하고 $|G|$를 나눈다. $x^m = e$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(x) \mid m$이다. 곧 $\operatorname{ord}(x)$는 $m$과 $|G|$의 양의 공약수이므로 [[greatest-common-divisor|최대공약수]]의 정의의 조건 2에 의해 $\operatorname{ord}(x) \le 1$이고, 따라서 $\operatorname{ord}(x) = 1$이다. 원소의 위수의 (1)에 의해 $x = e$이다. 거꾸로 $e^m = e$이므로 $e \in T_m(G)$이다.

   *$P_m(G) = G$.* 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (3)에 의해 $|G| = |T_m(G)| \cdot |P_m(G)| = 1 \cdot |P_m(G)|$이다. $P_m(G) \subseteq G$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $P_m(G) = G$이다.

2. 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (1)에 의해 이 함수 $f$는 준동형이고, 핵은 $T_m(G)$, 상은 $P_m(G)$이다. 1과 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $f$는 단사이고, 1과 같은 항목의 (4)에 의해 $f$는 전사이다. 따라서 $f$는 동형사상이다. $f$가 전단사이므로 모든 $y \in G$에 대하여 $f(x) = x^m = y$인 $x$가 정확히 하나 있다.
:::

:::exercise[서로소인 두 수의 꼬임 부분군]
$G$가 아벨군이고 $m$, $n$이 $\gcd(m, n) = 1$인 자연수라 하자. 군 $T_{mn}(G)$가 그 부분군 $T_m(G)$와 $T_n(G)$의 [[internal-direct-product|내부 직곱]]임을 보여라. $G$가 유한군이라고 가정하지 않는다.
:::

:::solution
$T_k(G)$는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것이고, 그 (1)에 의해 $G$의 부분군이다. $e$를 $G$의 항등원이라 하자.

*부분군의 포함.* $m \mid mn$이고 $n \mid mn$이므로 같은 항목의 (2)에 의해 $T_m(G) \subseteq T_{mn}(G)$이고 $T_n(G) \subseteq T_{mn}(G)$이다. 셋 다 $G$의 부분군이므로 [[subgroup|부분군]]의 (6)에 의해 $T_m(G)$와 $T_n(G)$는 군 $T_{mn}(G)$의 부분군이고, 부분군의 (7)에 의해 $T_{mn}(G)$는 아벨군이다.

*교집합.* $x \in T_m(G) \cap T_n(G)$이면 $x^m = e$이므로 $x$의 위수는 유한하고, [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(x)$는 $m$과 $n$을 모두 나눈다. [[greatest-common-divisor|최대공약수]]의 정의의 조건 2에 의해 $\operatorname{ord}(x) \le \gcd(m, n) = 1$이므로 $\operatorname{ord}(x) = 1$이고, 원소의 위수의 (1)에 의해 $x = e$이다. 따라서 $T_m(G) \cap T_n(G) = \{e\}$이다.

*곱.* [[bezout-identity|베주 항등식]]에 의해 $um + vn = 1$인 정수 $u$, $v$가 있다. $x \in T_{mn}(G)$라 하고 $y = x^{vn}$, $z = x^{um}$으로 둔다. [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해
$$\begin{aligned} y^m &= x^{vnm} = (x^{mn})^v = e^v = e, \\ z^n &= x^{umn} = (x^{mn})^u = e, \\ yz &= x^{vn + um} = x^1 = x \end{aligned}$$
이다([[power-in-a-group|군의 거듭제곱]]의 (3)에 의해 $e^v = e$, $e^u = e$). 따라서 $y \in T_m(G)$, $z \in T_n(G)$이고 $x = yz \in T_m(G)T_n(G)$이다. 거꾸로 $T_m(G)T_n(G)$의 원소는 $T_{mn}(G)$의 두 원소의 곱이므로 $T_{mn}(G)$에 든다. 따라서 $T_m(G)T_n(G) = T_{mn}(G)$이다.

*결론.* 내부 직곱의 (6)을 아벨군 $T_{mn}(G)$에 쓰면, 그 두 부분군 $T_m(G)$와 $T_n(G)$의 교집합이 $\{e\}$이고 곱이 $T_{mn}(G)$이므로 $T_{mn}(G)$는 $T_m(G)$와 $T_n(G)$의 내부 직곱이다.
:::

:::exercise[원소가 81개인 아벨군 하나 알아보기]
$G$가 원소를 $81$개 갖는 아벨군이고, $|T_3(G)| = 9$이며, $G$에 위수가 $27$인 원소가 있다고 하자.

1. $\nu_{3,1}(G) = 2$임을 보여라.
2. $G \cong \mathbb{Z}_3 \times \mathbb{Z}_{27}$임을 보여라.
3. 거꾸로 $\mathbb{Z}_3 \times \mathbb{Z}_{27}$이 위의 두 조건을 만족함을 보여라.
:::

:::solution
$T_m$, $P_m$은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]], $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이다.

1. 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (3)에 의해 $81 = |T_3(G)| \cdot |P_3(G)| = 9 \cdot |P_3(G)|$이므로 $|P_3(G)| = 9$이다. 셈 불변량의 (6)에 의해 $81 = 3^{\nu_{3,1}(G)} \cdot 9$이므로 $3^{\nu_{3,1}(G)} = 9 = 3^2$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $\nu_{3,1}(G) = 2$이다.

2. *불변 인자의 길이.* [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 (1)에 의해 $G$의 불변 인자의 열 $d_1, \dots, d_t$가 있다. $G$는 원소가 하나보다 많으므로 기본정리의 (2)의 (iv)에 의해 $t \ge 1$이다. 기본정리의 (2)의 (ii)에 의해 $d_1 \mid 81 = 3^4$이므로 소수의 거듭제곱과 그 약수의 (3)에 의해 $d_1 = 3^j$($0 \le j \le 4$)이고, $d_1 \ge 2$이므로 $j \ge 1$이며, 같은 항목의 (2)에 의해 $3 \mid d_1$이다. [[uniqueness-of-invariant-factors|불변 인자의 유일성]]의 (3)에 의해 $\nu_{3,1}(G) = t$이므로 1에 의해 $t = 2$이다.

   *두 항.* 기본정리의 (2)의 (iii)에 의해 $G$의 모든 원소의 위수는 $d_2$를 나누므로 $27 \mid d_2$이다. $d_2 \mid 81$이므로 위와 같이 $d_2 = 3^j$이고, 소수의 거듭제곱과 그 약수의 (2)의 "$3^3 \mid 3^j$인 것은 정확히 $3 \le j$일 때"에 의해 $d_2$는 $27$이나 $81$이다. 기본정리의 (2)의 (i)에 의해 $d_1 d_2 = 81$이므로, $d_2 = 81$이면 $d_1 = 1$이 되어 $d_1 \ge 2$에 어긋난다. 따라서 $d_2 = 27$이고 $d_1 = 3$이다.

   *결론.* 불변 인자의 열의 조건 (iii)에 의해 $G \cong \prod_{i=1}^{2} \mathbb{Z}_{d_i}$이고, [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\prod_{i=1}^{2} \mathbb{Z}_{d_i} \cong \mathbb{Z}_3 \times \mathbb{Z}_{27}$이다. [[group-isomorphism|군의 동형]]의 (2)의 추이에 의해 $G \cong \mathbb{Z}_3 \times \mathbb{Z}_{27}$이다.

3. $H = \mathbb{Z}_3 \times \mathbb{Z}_{27}$([[external-direct-product|두 군의 직곱]])은 두 군의 직곱의 (3)과 (7)에 의해 원소가 $81$개인 아벨군이다. 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (5)에 의해 $T_3(H) = T_3(\mathbb{Z}_3) \times T_3(\mathbb{Z}_{27})$이고, (6)에 의해 $T_3(\mathbb{Z}_3)$과 $T_3(\mathbb{Z}_{27})$은 원소가 각각 $\gcd(3, 3) = 3$개, $\gcd(3, 27) = 3$개이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $|T_3(H)| = 9$이다. 또 [[order-of-an-element|원소의 위수]]의 (7)에 의해 $\mathbb{Z}_{27}$에서 $\operatorname{ord}([1]) = 27$이고, 두 군의 직곱의 (2)에 의해 $([0], [1])$의 위수는 $\operatorname{lcm}(1, 27) = 27$이다([[least-common-multiple|최소공배수]]의 (4)의 (v)).
:::

:::exercise[꼬임 부분군으로 순환군 알아보기]
$G$가 유한 아벨군이라 하자.

1. 모든 소수 $p$에서 $|T_p(G)| = p^{\nu_{p,1}(G)}$임을 보여라.
2. $G$가 순환군인 것은 정확히 모든 소수 $p$에서 $|T_p(G)| \le p$일 때임을 보여라.
3. 2로 $\mathbb{Z}_6 \times \mathbb{Z}_{35}$가 순환군임을 보여라.
:::

:::solution
$T_m$, $P_m$은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]], $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이다.

1. 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (3)에 의해 $|G| = |T_p(G)| \cdot |P_p(G)|$이고, 셈 불변량의 (6)에 의해 $|G| = p^{\nu_{p,1}(G)} \cdot |P_p(G)|$이다. $P_p(G)$는 부분군이라 항등원을 품으므로 $|P_p(G)| \ne 0$이고, [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $|T_p(G)| = p^{\nu_{p,1}(G)}$이다.

2. *순환군이면.* $G$가 순환군이고 $n = |G|$이면 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (6)에 의해 $T_p(G)$는 원소가 $\gcd(p, n)$개이다. $\gcd(p, n)$은 $p$의 양의 약수이므로 $p$ 이하이다.

   *모든 $p$에서 $|T_p(G)| \le p$이면.* 1에 의해 $p^{\nu_{p,1}(G)} \le p = p^1$이므로, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)의 "$j < r$이면 $p^j < p^r$"에 의해 $\nu_{p,1}(G) \le 1$이다. [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 (1)에 의해 $G$의 불변 인자의 열 $d_1, \dots, d_t$가 있다. $t \ge 2$라 하자. $d_1 \ge 2$이므로 [[prime-factorization-exists|소인수분해의 존재]]에 의해 $d_1$을 나누는 소수 $p$가 있고, [[uniqueness-of-invariant-factors|불변 인자의 유일성]]의 (3)에 의해 $\nu_{p,1}(G) = t \ge 2$가 되어 어긋난다. 따라서 $t \le 1$이고, [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (2)에 의해 $G$는 순환군이다.

3. $H = \mathbb{Z}_6 \times \mathbb{Z}_{35}$([[external-direct-product|두 군의 직곱]])는 두 군의 직곱의 (7)에 의해 유한 아벨군이다. 소수 $p$에서 아벨군의 m-꼬임 부분군과 m제곱 부분군의 (5)에 의해 $T_p(H) = T_p(\mathbb{Z}_6) \times T_p(\mathbb{Z}_{35})$이고, (6)에 의해 두 인자는 원소가 각각 $\gcd(p, 6)$개, $\gcd(p, 35)$개이므로 [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 $|T_p(H)| = \gcd(p, 6) \cdot \gcd(p, 35)$이다. $\gcd(p, 6)$은 $p \mid 6$이면 $p$, 아니면 $1$이고, $\gcd(p, 35)$도 마찬가지이다.
   - $p = 2$나 $p = 3$이면 $p \mid 6$이고 $p \nmid 35$이므로 $|T_p(H)| = p \cdot 1 = p$이다.
   - $p = 5$나 $p = 7$이면 $p \nmid 6$이고 $p \mid 35$이므로 $|T_p(H)| = 1 \cdot p = p$이다.
   - 그 밖의 소수 $p$는 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $6 = 2 \cdot 3$도 $35 = 5 \cdot 7$도 나누지 않으므로 $|T_p(H)| = 1 \le p$이다.

   2에 의해 $H$는 순환군이다.
:::

:::exercise[ℤ₂ × ℤ₄에서 떼어 낼 수 있는 원소와 없는 원소]
$G = \mathbb{Z}_2 \times \mathbb{Z}_4$([[external-direct-product|두 군의 직곱]], 덧셈 표기)에서 $x = ([1], [0])$, $y = ([0], [2])$라 하자. 둘 다 위수가 $2$이다.

1. $\langle x \rangle \cap K = \{0\}$이고 $\langle x \rangle + K = G$인 $G$의 부분군 $K$가 있음을 보여라.
2. $\langle y \rangle \cap K = \{0\}$이고 $\langle y \rangle + K = G$인 $G$의 부분군 $K$는 없음을 보여라.
3. $x$와 $y$는 $G$의 위수가 가장 큰 원소가 아님을 보여라. 곧 [[splitting-off-a-cyclic-subgroup|위수가 가장 큰 원소의 순환 부분군을 떼어 내기]]의 (3)에서 "위수가 가장 큰 원소"라는 가정을 빼면, 같은 위수의 원소라도 떼어 낼 수 있는 것과 없는 것이 있다.
:::

:::solution
$0 = ([0], [0])$이다. 두 군의 직곱의 (2)에 의해 $(u, v)$의 위수는 $\operatorname{lcm}(\operatorname{ord}(u), \operatorname{ord}(v))$이고, $\mathbb{Z}_2$의 $[1]$과 $\mathbb{Z}_4$의 $[2]$는 위수가 $2$이므로($2 \cdot [2] = [4] = [0] \ne [2]$) $x$, $y$의 위수는 [[least-common-multiple|최소공배수]]의 (4)의 (v)에 의해 $\operatorname{lcm}(2, 1) = \operatorname{lcm}(1, 2) = 2$이다. [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $\langle x \rangle = \{0, x\}$, $\langle y \rangle = \{0, y\}$이다. 두 군의 직곱의 (3)에 의해 $|G| = 8$이다.

1. $K = \{[0]\} \times \mathbb{Z}_4$라 하자. 두 군의 직곱의 (4)의 (ii)에 의해 이것은 포함 $\iota_2$의 상이고 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 부분군이며, [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (1)에 의해 원소가 $4$개이다. $x$의 첫째 성분은 $[1] \ne [0]$이므로 $x \notin K$이고, $\langle x \rangle \cap K = \{0\}$이다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (3)에 의해 $|\langle x \rangle + K| = 2 \cdot 4 = 8 = |G|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle x \rangle + K = G$이다.

2. 그런 부분군 $K$가 있다고 하자. 두 부분군의 곱의 원소의 개수의 (2)에 의해 $8 \cdot 1 = 2 \cdot |K|$이므로 $|K| = 4$이다. 또 $y \notin K$이다($y \ne 0$이고 $\langle y \rangle \cap K = \{0\}$).

   *$K$에 위수가 $4$인 원소가 있는 경우.* 그 원소를 $z = (u, v)$라 하자. $\operatorname{ord}(u) \mid 2$이므로 $\operatorname{ord}(v) = 4$여야 한다. $\operatorname{ord}(v) \mid 4$이고 $\operatorname{ord}(v) \ne 4$이면 $\operatorname{ord}(u)$와 $\operatorname{ord}(v)$가 모두 $2$를 나누어 최소공배수의 (2)에 의해 위수가 $2$를 나누기 때문이다. $\mathbb{Z}_4$의 원소 $[0], [1], [2], [3]$의 위수는 차례로 $1, 4, 2, 4$이므로 $v$는 $[1]$이나 $[3]$이다. 그러면 두 군의 직곱의 (2)와 [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해
   $$2 \cdot z = (2 \cdot u, 2 \cdot v) = ([0], [2])$$
   이다($2 \cdot u = [0]$이고, $2 \cdot [1] = [2]$, $2 \cdot [3] = [6] = [2]$). 곧 $y = z + z \in K$가 되어 어긋난다.

   *$K$에 위수가 $4$인 원소가 없는 경우.* [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)을 군 $K$에 쓰면 $K$의 원소의 위수는 $4$를 나누므로 $1$이나 $2$이고, 따라서 $K$의 모든 원소 $z$는 $2 \cdot z = 0$을 만족한다. 곧 $K \subseteq T_2(G)$이다([[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 기호). 그 항목의 (5), (6)에 의해 $T_2(G) = T_2(\mathbb{Z}_2) \times T_2(\mathbb{Z}_4)$이고 두 인자는 원소가 각각 $\gcd(2, 2) = 2$개, $\gcd(2, 4) = 2$개이므로 $|T_2(G)| = 4 = |K|$이다. 유한집합의 부분집합의 (2)에 의해 $K = T_2(G)$이고, $2 \cdot y = ([0], [4]) = 0$이므로 $y \in T_2(G) = K$가 되어 어긋난다.

   두 경우 모두 어긋나므로 그런 $K$는 없다.

3. $([0], [1])$의 위수는 $\operatorname{lcm}(1, 4) = 4$이고 이것은 $x$, $y$의 위수 $2$보다 크다. 따라서 $x$와 $y$는 위수가 가장 큰 원소가 아니다. 1과 2에서 위수가 같은 두 원소 가운데 $x$는 떼어 낼 수 있고 $y$는 떼어 낼 수 없다.
:::
