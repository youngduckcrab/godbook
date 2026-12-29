---
title: 승수로 찾는 차이집합과 없는 차이집합
title_en: Finding and Excluding Difference Sets with Multipliers
aliases: [승수 정리의 예, 위수 111인 아벨군의 차이집합, examples of multipliers, nonexistence of difference sets by multipliers]
kind: proposition
field: combinatorics
msc: ["05B10", "05B25"]
level: undergrad
summary: 소수 승수 하나의 궤도를 늘어놓아 작은 차이집합 다섯 개를 찾는다. 같은 방법으로 위수가 111인 아벨군에 (111, 11, 1) 차이집합이 없다는 것을 비롯해, 브루크–라이저–촐라 정리가 막지 않는 매개변수 넷에서 차이집합이 없음을 보인다.
proof: full
requires: [set, subset, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, greatest-common-divisor, euclids-lemma, fermats-little-theorem, order-modulo-n, integers-modulo-n, group, group-isomorphism, orbits-of-a-permutation, classification-of-finite-abelian-groups, laws-of-exponents, finite-projective-plane-examples, symmetric-design, block-design-examples, bruck-ryser-chowla-theorem, bruck-ryser-chowla-examples, difference-set, development-of-a-difference-set, first-multiplier-theorem, translate-fixed-by-multipliers]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절, p.1–2"
    checked: original
    note: "p.2 는 Hall 과 Ryser 가 승수 7 로 순환군의 (37, 9, 2) 차이집합을 만들었다고 적고, 승수로 없음을 보인 예로 (352, 27, 2)를 든다. (1)의 (v)가 앞의 것과 같은 매개변수이다. p.1 은 Singer 가 소수의 거듭제곱 q 마다 순환군의 (q² + q + 1, q + 1, 1) 차이집합을 얻었다고 적고, (1)의 (i)–(iii)은 q = 2, 3, 4 의 매개변수이다. (1)의 (iv)는 p.1 의 목록에 있는 Paley 의 족에서 v = 11 인 경우이다. 궤도를 합쳐 집합을 찾는 계산은 이 항목에서 했다."
  - ref: nica-spectral-graph-theory
    loc: "Example 3.15, p. 19"
    checked: original
    note: "법 7의 정수의 집합 {1, 2, 4}에서 0 이 아닌 원소가 두 원소의 차로 한 번씩 나온다고 적는다. (1)의 (i)의 집합과 같다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절, Example 18.1, p.189"
    checked: original
    note: "2-(13, 4, 1) 설계를 {2, 3, 5, 11}을 1씩 옮긴 블록 열세 개로 적는다. (1)의 (ii)와 매개변수가 같은 차이집합의 전개이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
차이집합과 $n = k - \lambda$는 [[difference-set|차이집합]], 승수는 [[first-multiplier-theorem|차이집합의 승수와 소수 승수 정리]], $p$-궤도는 [[translate-fixed-by-multipliers|승수가 제자리에 두는 옮김]]의 것이다. $\mathbb{Z}_v$는 [[integers-modulo-n|법 n의 정수]]의 것이고($n = v$로 읽는다) 그 원소 $[a]$를 $a$로 줄여 쓴다. 다음이 성립한다.

1. (찾은 것) 다음 $D$는 $\mathbb{Z}_v$의 $(v, k, \lambda)$ 차이집합이다. 소수 $p$는 $p \mid n$, $p \nmid v$, $p > \lambda$를 만족하고, $pD = D$이다.
   - (i) $(7, 3, 1)$, $p = 2$, $D = \{1, 2, 4\}$
   - (ii) $(13, 4, 1)$, $p = 3$, $D = \{0, 1, 3, 9\}$
   - (iii) $(21, 5, 1)$, $p = 2$, $D = \{7, 14, 9, 18, 15\}$
   - (iv) $(11, 5, 2)$, $p = 3$, $D = \{1, 3, 9, 5, 4\}$
   - (v) $(37, 9, 2)$, $p = 7$이고 $D$는 다음과 같다.
     $$
     \begin{aligned}
     \{&1, 7, 12, 10, 33, \\
     &9, 26, 34, 16\}
     \end{aligned}
     $$
2. (**위수가 $111$인 아벨군**) $G$가 $|G| = 111$인 [[group|아벨군]]이면 $G$에는 $(111, 11, 1)$ 차이집합이 없다.
3. ($v$가 소수인 세 경우) $(v, k, 1)$이 다음 표의 것이고 $G$가 $|G| = v$인 아벨군이면 $G$에는 $(v, k, 1)$ 차이집합이 없다. $p$는 증명에 쓰는 승수이다.
   $$
   \begin{array}{c|c|c}
   (v, k, 1) & n & p \\ \hline
   (157, 13, 1) & 12 & 2 \\
   (241, 16, 1) & 15 & 3 \\
   (421, 21, 1) & 20 & 2
   \end{array}
   $$
4. (앞의 정리가 막지 않는다) (2)와 (3)의 네 매개변수에서 $k(k - 1) = \lambda(v - 1)$이고, [[bruck-ryser-chowla-theorem|브루크–라이저–촐라 정리]]의 (2)의 방정식에 $(0, 0, 0)$이 아닌 정수해가 있다.

(2)와 (3)은 아벨군의 차이집합에 관한 것이다. 이 매개변수의 [[symmetric-design|대칭 설계]]가 있는지에 관해서는 말하지 않는다.
:::

:::english
We abbreviate the element $[a]$ of $\mathbb{Z}_v$ to $a$. The following hold.

1. (Found) The following sets $D$ are $(v, k, \lambda)$ difference sets in $\mathbb{Z}_v$. The prime $p$ satisfies $p \mid n$, $p \nmid v$, $p > \lambda$, and $pD = D$.
   - (i) $(7, 3, 1)$, $p = 2$, $D = \{1, 2, 4\}$
   - (ii) $(13, 4, 1)$, $p = 3$, $D = \{0, 1, 3, 9\}$
   - (iii) $(21, 5, 1)$, $p = 2$, $D = \{7, 14, 9, 18, 15\}$
   - (iv) $(11, 5, 2)$, $p = 3$, $D = \{1, 3, 9, 5, 4\}$
   - (v) $(37, 9, 2)$, $p = 7$, $D = \{1, 7, 12, 10, 33, 9, 26, 34, 16\}$
2. (**Abelian groups of order $111$**) If $G$ is an abelian group with $|G| = 111$, then $G$ contains no $(111, 11, 1)$ difference set.
3. (Three cases with $v$ prime) If $(v, k, 1)$ is one of $(157, 13, 1)$, $(241, 16, 1)$, $(421, 21, 1)$ and $G$ is an abelian group with $|G| = v$, then $G$ contains no $(v, k, 1)$ difference set. The table also gives $n$ and the multiplier $p$ used in the proof.
4. (Not excluded by the earlier theorem) For the four parameter triples in (2) and (3) we have $k(k - 1) = \lambda(v - 1)$, and the equation in (2) of the Bruck–Ryser–Chowla theorem has an integer solution other than $(0, 0, 0)$.

Statements (2) and (3) concern difference sets in abelian groups. They say nothing about whether symmetric designs with these parameters exist.
:::

## 직관

여행 가방을 꾸리는데 물건이 낱개가 아니라 묶음으로만 있다고 합시다. 묶음의 크기가 $1$, $2$, $36$, $36$, $36$인데 정확히 $11$개를 담아야 한다면, 무엇을 담을지 고민할 필요가 없습니다. 담을 수 없습니다. (2)의 증명이 이것입니다. 묶음은 $2$를 거듭 곱해 생기는 궤도이고, 차이집합은 묶음을 뜯지 못합니다.

묶음의 크기가 맞으면 후보가 몇 개로 줄어듭니다. (1)의 예들은 이렇게 찾을 수 있습니다. 후보가 되었다고 해서 저절로 차이집합인 것은 아니므로 차를 세어 확인해야 합니다. 그때도 승수가 도와줍니다. $pD = D$이면 $g$와 $p \cdot g$가 차로 나오는 횟수가 같으므로, 궤도마다 원소 하나만 확인하면 됩니다.

(2)–(4)를 함께 보면 두 가지 물음이 갈립니다. 브루크–라이저–촐라 정리는 대칭 설계가 없다는 것을 보이는 정리이고, 이 네 매개변수에서는 아무 말도 하지 않습니다. 승수는 아벨군이 고르게 옮기는 설계가 없다는 것만 보입니다. 그런 대칭성이 없는 설계에 관해서는 이 방법이 아무 말도 하지 않습니다.

## 증명

:::idea
(1)은 차를 세는 것이고, (v)에서는 $c_D(7g) = c_D(g)$를 써서 두 번만 센다. (2)와 (3)에서는 $0$이 아닌 원소의 궤도가 거의 모두 $k$보다 크다는 것을 보인다.
:::

:::hint
(2)에서 $37$로 나누어떨어지지 않는 $x$에 $2$를 거듭 곱해 다시 $x$가 되려면 적어도 몇 번 곱해야 합니까? $\mathbb{Z}_{37}$에서 $2$의 거듭제곱을 보세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓰고, 합동식의 계산은 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 것이다. $\operatorname{ord}_q(x)$는 [[order-modulo-n|법 n에서의 위수]]의 것이다.

**(1)의 증명.** $n$은 차례로 $2, 3, 4, 3, 7$이므로 $p$의 조건이 성립한다. $D$의 원소를 적은 차례에서 (i), (iv), (v)는 앞의 원소에 $p$를 곱하면 다음 원소가 되고 마지막에 $p$를 곱하면 처음으로 돌아온다. (ii)는 $\{0\}$과 $1, 3, 9$가, (iii)은 $7, 14$와 $9, 18, 15$가 그렇다. 따라서 $pD = D$이다.

(i), (ii), (iii)에는 [[finite-projective-plane-examples|유한 사영평면의 예]]의 (2)를 쓴다. 그 $\{0, 1, 3\}$, $\{0, 1, 3, 9\}$, $\{0, 1, 4, 14, 16\}$에서는 $0$이 아닌 원소가 차로 한 번씩 나오고 $1 < k < v - 1$이므로 $\lambda = 1$인 차이집합이다. $\{0, 1, 3\} + 1 = \{1, 2, 4\}$이고 $\{0, 1, 4, 14, 16\} + 14 = \{14, 15, 18, 7, 9\}$이므로 차이집합의 (3)에 의해 $D$도 차이집합이다.

(iv)의 전개는 [[block-design-examples|블록 설계의 예]]의 (5)의 $2$-$(11, 5, 2)$ 설계이므로 [[development-of-a-difference-set|차이집합의 전개]]의 (1)에 의해 $D$는 차이집합이다.

(v) $7D = D$이고 $7$을 곱하는 것은 $\mathbb{Z}_{37}$의 전단사이다. $(d, d')$에 $(7d, 7d')$을 대응시키면 $c_D(7g) = c_D(g)$이다. 또 차이집합의 (1)에 의해 $c_D(-g) = c_D(g)$이다. $0$이 아닌 원소 $36$개는 다음 네 $7$-궤도로 나뉜다.
$$
\begin{array}{c|l}
1 & 1, 7, 9, 10, 12, 16, 26, 33, 34 \\
-1 & 3, 4, 11, 21, 25, 27, 28, 30, 36 \\
2 & 2, 14, 15, 18, 20, 24, 29, 31, 32 \\
-2 & 5, 6, 8, 13, 17, 19, 22, 23, 35
\end{array}
$$
따라서 $c_D(1) = c_D(2) = 2$임을 보이면 된다. $D$의 원소 $1, 7, 9, 10, 12, 16, 26, 33, 34$ 가운데 차가 $1$인 순서쌍은 $(10, 9)$와 $(34, 33)$뿐이고, 차가 $2$인 순서쌍은 $(9, 7)$과 $(12, 10)$뿐이다. $D$의 원소 $d$마다 $d - 1$, $d - 2$가 $D$에 속하는지 보면 되고, $1 - 1 = 0$, $1 - 2 = 36$은 $D$에 속하지 않는다.

**(2)의 증명.** $111 = 3 \cdot 37$은 소수의 제곱으로 나누어떨어지지 않으므로 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (2)에 의해 $G$는 순환군이고 $\mathbb{Z}_{111}$과 [[group-isomorphism|동형]]이다. 차이집합의 (5)에 의해 $G = \mathbb{Z}_{111}$이라 해도 된다. $(111, 11, 1)$ 차이집합 $D$가 있다고 하자. $n = 10$이고 $2 \mid 10$, $2 \nmid 111$, $2 > 1$이므로 차이집합의 승수와 소수 승수 정리의 (4)에 의해 $2$는 승수이다. $\lambda = 1$이므로 승수가 제자리에 두는 옮김의 (3)과 (4)에 의해 $D_0$은 $2$-궤도들의 합집합이다.

*$37 \nmid x$이면 $x$의 $2$-궤도의 원소는 $36$개 이상이다.* 궤도의 원소의 개수를 $j$라 하면 [[orbits-of-a-permutation|치환의 궤도]]의 (6)의 (i)에 의해 $2^j x \equiv x \pmod{111}$이므로 $37 \mid (2^j - 1)x$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $2^j \equiv 1 \pmod{37}$이다. 법 n에서의 위수의 (2)에 의해 $\operatorname{ord}_{37}(2) \mid j$이다. [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $\operatorname{ord}_{37}(2)$는 $36$의 약수이다. $36$보다 작은 $36$의 양의 약수는 모두 $12$나 $18$을 나눈다. 그런데
$$
\begin{aligned}
2^6 &= 64 \equiv -10, \\
2^{12} &\equiv 100 \equiv 26, \\
2^{18} &\equiv -260 \equiv -1 \pmod{37}
\end{aligned}
$$
이므로 $\operatorname{ord}_{37}(2) = 36$이고 $j \ge 36$이다.

$D_0$의 원소는 $11$개이므로 $37 \nmid x$인 $x$를 담을 수 없다. 따라서 $D_0 \subseteq \{0, 37, 74\}$이고, 원소가 $11$개일 수 없다. 모순이다.

**(3)의 증명.** $157$, $241$, $421$은 소수이다. 제곱이 각 수 이하인 소수 $2, 3, 5, 7, 11, 13, 17, 19$로 나누어떨어지지 않기 때문이다. (2)에서처럼 $G = \mathbb{Z}_v$라 해도 된다. $D$가 있다고 하자. $p \mid n$이고 $p \nmid v$, $p > 1$이므로 $p$는 승수이고, $D_0$은 $p$-궤도들의 합집합이다. $0$이 아닌 $x$의 궤도의 원소가 $j$개이면 (2)에서처럼 $p^j \equiv 1 \pmod v$이고 $j$는 $e = \operatorname{ord}_v(p)$의 배수이다. $e$는 $v - 1$의 약수이다. $e > k$임을 보이면 $D_0 \subseteq \{0\}$이 되어 $k \ge 2$와 모순이다. $e \le k$라 하자.

- $v = 157$, $p = 2$, $k = 13$이면 $e$는 $156$의 약수이고 $13$ 이하이므로 $12$나 $13$을 나눈다. $2^{12} = 4096 = 26 \cdot 157 + 14$이므로 $2^{12} \equiv 14$, $2^{13} \equiv 28$이고 둘 다 $1$과 합동이 아니다.
- $v = 241$, $p = 3$, $k = 16$이면 $e$는 $240$의 약수이고 $16$ 이하이므로 $10$, $12$, $15$, $16$ 가운데 하나를 나눈다. $3^5 = 243 \equiv 2$이므로 $3^{10} \equiv 4$, $3^{12} \equiv 36$, $3^{15} \equiv 8$, $3^{16} \equiv 24$이고 어느 것도 $1$과 합동이 아니다.
- $v = 421$, $p = 2$, $k = 21$이면 $e$는 $420$의 약수이고 $21$ 이하이므로 $12$, $14$, $15$, $20$, $21$ 가운데 하나를 나눈다. $2^{12} = 4096 = 9 \cdot 421 + 307$이고 차례로 $2^{14} \equiv 386$, $2^{15} \equiv 351$, $2^{20} \equiv 286$, $2^{21} \equiv 151$이므로 어느 것도 $1$과 합동이 아니다.

모두 $p^e \equiv 1$에 어긋난다.

**(4)의 증명.** $11 \cdot 10 = 110$, $13 \cdot 12 = 156$, $16 \cdot 15 = 240$, $21 \cdot 20 = 420$이다. $(111, 11, 1)$은 [[bruck-ryser-chowla-examples|브루크–라이저–촐라 정리가 막는 매개변수]]의 (5)에 있다. $157$, $241$, $421$은 $4$로 나눈 나머지가 $1$이므로 방정식은 $z^2 = nx^2 + y^2$이고 $(0, 1, 1)$이 해이다.
:::

## 예시와 반례

:::example[스물한 점에서 찾는 과정]
$\mathbb{Z}_{21}$에 $(21, 5, 1)$ 차이집합이 있다고 하고 찾아봅시다. $n = 4$이므로 $2$가 승수입니다. $2$-궤도는 다음 여섯 개입니다.

$$
\begin{array}{c|l}
1 & \{0\} \\
2 & \{7, 14\} \\
3 & \{3, 6, 12\},\ \{9, 18, 15\} \\
6 & \{1, 2, 4, 8, 16, 11\} \\
6 & \{5, 10, 20, 19, 17, 13\}
\end{array}
$$

왼쪽은 원소의 개수입니다. 서로 다른 궤도의 크기를 더해 $5$를 만드는 방법은 $2 + 3$뿐이므로 후보는 $\{7, 14, 3, 6, 12\}$와 $\{7, 14, 9, 18, 15\}$ 둘입니다. 뒤의 것은 (1)의 (iii)이고 앞의 것은 거기에 $-1$을 곱한 것이므로 둘 다 차이집합입니다. 따라서 $\mathbb{Z}_{21}$의 $(21, 5, 1)$ 차이집합은 모두 이 둘 가운데 하나를 옮긴 것입니다.
:::

:::counterexample[크기가 맞아도 차이집합이 아닌 후보]
$\mathbb{Z}_{31}$의 $(31, 6, 1)$ 차이집합을 찾는다고 합시다. $n = 5$이므로 $5$가 승수입니다. $5^3 = 125 = 4 \cdot 31 + 1$이므로 $0$이 아닌 원소의 $5$-궤도는 모두 크기가 $3$이고, $D_0$은 그런 궤도 둘의 합집합입니다. $\{1, 5, 25\}$와 $\{2, 10, 19\}$를 고르면 크기는 $6$입니다. 그러나 $10 - 2 = 8$이고 $2 - 25 = -23 = 8$이어서 $8$이 차로 두 번 나옵니다. 궤도의 합집합이라는 것은 필요조건입니다. $\{2, 10, 19\}$과 $\{3, 15, 13\}$을 고르면 차이집합이 됩니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $2$ 대신 $5$를 써도 됩니까?]
됩니다. $5 \mid 10$, $5 \nmid 111$, $5 > 1$이므로 $5$도 승수입니다. $37 \nmid x$인 $x$의 $5$-궤도도 원소가 $36$개 이상인지 보면 됩니다. $36$보다 작은 $36$의 약수는 $12$나 $18$을 나누고, $5^2 = 25$, $5^4 \equiv -4$, $5^{12} \equiv -64 \equiv 10$, $5^{18} \equiv 10 \cdot (-4) \cdot 25 \equiv -1 \pmod{37}$이므로 그렇습니다.
:::

:::check[(2)에서 "아벨군"이라는 말을 빼고 "점이 $111$개인 대칭 $2$-$(111, 11, 1)$ 설계에는 (2)가 무엇을 말해 줍니까?"라고 물으면 무엇이라고 답하겠습니까?]
그런 설계가 있다면, 아벨군이 차이집합의 전개의 (4)의 조건 (i), (ii)를 만족하게 점들에 작용할 수 없다는 것을 말해 줍니다. 그런 작용이 있으면 $(111, 11, 1)$ 차이집합이 생기기 때문입니다. 설계가 있는지 없는지는 (2)에서 나오지 않습니다.
:::
