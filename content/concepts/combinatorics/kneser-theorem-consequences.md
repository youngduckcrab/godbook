---
title: 크네저 정리의 따름정리
title_en: Consequences of Kneser's Theorem
aliases: [Chowla의 정리, 여러 집합의 크네저 정리, 유한 아벨군의 코시–대븐포트 정리, Chowla's theorem, consequences of Kneser's theorem]
kind: theorem
field: combinatorics
msc: ["11P70", "11B13", "20K01"]
level: undergrad
summary: 크네저 정리에서 여러 집합을 더한 꼴, 덧셈집합이 작을 때 안정자가 커야 한다는 것, 법 n 에서 둘째 집합의 0 아닌 원소가 모두 생성원일 때의 하한인 Chowla의 정리, 유한 부분군의 가장 작은 크기로 적은 코시–대븐포트 정리를 이끌어 낸다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, absolute-value, mathematical-induction, divisibility, prime-number, prime-factorization-exists, greatest-common-divisor, number-groups, integers-modulo-n, group, subgroup, lagrange-theorem, order-of-an-element, order-of-cyclic-subgroup, cyclic-subgroup, generators-of-zn, quotient-group, canonical-homomorphism, sumset, iterated-sumset, stabilizer-of-a-set, cauchy-davenport-theorem, kneser-theorem]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Theorem D.9 안의 Kneser's Theorem, p. 398; Corollary D.4, p. 177"
    checked: original
    note: "398쪽의 크네저 정리는 유한 아벨군에서 한 집합을 h 번 더한 꼴이고, (1)의 마지막 문장에서 G 가 유한군인 경우와 같다. Corollary D.4 는 원소가 m 개인 집합을 h 번 더한 집합의 크기가 군의 크기의 가장 작은 소인수 p 와 hm − h + 1 가운데 작은 쪽 이상이라는 것과 그 등호 조건이며, h = 2 인 하한은 (4)의 (ii)에서 두 집합이 같은 경우이다. 출처는 그것을 다른 정리에서 얻고, 이 항목은 크네저 정리에서 얻는다."
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/CauchyDavenport.lean, 111–118행(cauchy_davenport_minOrder_mul), 185–193행(cauchy_davenport_of_isMulTorsionFree)"
    checked: original
    note: "(4)의 (i)에 해당하는 진술을 아벨군이 아닐 수도 있는 군에서 적는다. 거기서는 자명하지 않은 유한 부분군의 가장 작은 크기를 쓰고, 증명은 크네저 정리를 거치지 않는다. 185–193행은 꼬임이 없는 군에서의 어림을 거기서 얻은 것이고, 아벨군에서는 (4)의 (iii)이다."
  - ref: afp-additive-combinatorics
    loc: "Kneser_Cauchy_Davenport_main_proofs.thy, 813–842행(Cauchy_Davenport)"
    checked: original
    note: "소수를 법으로 한 코시–대븐포트 정리를 크네저 정리에서 얻는다. (4)의 (ii)에서 군이 ℤ_p 인 경우이다."
  - ref: sanders-structure-of-set-addition
    loc: "1. Introduction, Proposition 1.1, p. 2"
    checked: original
    note: "배증이 1.5 보다 작은 집합이 작은 부분군의 잉여류에 든다는 명제를 증명 없이 인용한다. 배증이 2분의 3 보다 작은 집합에 관한 확인 질문은 같은 사실을 크네저 정리에서 얻는다."
  - ref: tringali-cauchy-davenport-semigroups
    loc: "1. Introduction, Theorem 2 (Chowla's theorem)와 그 다음의 설명, p. 3"
    checked: original
    note: "(3)과 같은 진술을 Chowla의 정리라는 이름으로 적고, 크네저 정리가 이 정리를 함의한다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 아벨군이라 하자. $G$는 무한군이어도 된다. 덧셈집합은 [[sumset|덧셈집합]], 여러 집합의 합 $A_1 + \dots + A_k$와 $A^{+k}$는 [[iterated-sumset|여러 겹 덧셈집합]], $\operatorname{Stab}$은 [[stabilizer-of-a-set|집합의 안정자]]의 것이다. 다음이 성립한다.

1. (여러 집합) $k$가 자연수이고 $A_1, \dots, A_k$가 $G$의 공집합이 아닌 유한 부분집합이며 $K = \operatorname{Stab}(A_1 + \dots + A_k)$이면
   $$
   \begin{aligned}
   &|A_1 + \dots + A_k| \\
   &\quad \ge |A_1 + K| + \dots + |A_k + K| \\
   &\qquad - (k - 1)|K|
   \end{aligned}
   $$
   이다. 특히 $A$가 $G$의 공집합이 아닌 유한 부분집합이고 $K = \operatorname{Stab}(A^{+k})$이면 $|A^{+k}| \ge k|A + K| - (k - 1)|K|$이다.
2. (작은 덧셈집합의 안정자) $A$, $B$가 $G$의 공집합이 아닌 유한 부분집합이고 $K = \operatorname{Stab}(A + B)$이면 $|K| \ge |A| + |B| - |A + B|$이다. 특히 $|A + B| \le |A| + |B| - 2$이면 $K \ne \{0\}$이다.
3. (Chowla의 정리) $n$이 자연수이고 $A$, $B$가 [[integers-modulo-n|법 n의 정수]]의 덧셈군 $\mathbb{Z}_n$의 부분집합이며 $A \ne \emptyset$, $[0] \in B$라 하자. $[b] \in B$이고 $[b] \ne [0]$인 모든 정수 $b$가 $\gcd(b, n) = 1$을 만족하면
   $$
   |A + B| \ge \min\{n, |A| + |B| - 1\}
   $$
   이다.
4. (가장 작은 부분군과 하한) $A$, $B$가 $G$의 공집합이 아닌 유한 부분집합이라 하자.
   - (i) $q$가 자연수이고 $G$의 $\{0\}$이 아닌 유한 [[subgroup|부분군]]이 모두 원소를 $q$개 이상 가지면 $|A + B| \ge \min\{q, |A| + |B| - 1\}$이다.
   - (ii) $G$가 유한군이고 $|G| \ge 2$이며 $q$가 $|G|$를 나누는 가장 작은 [[prime-number|소수]]이면 $|A + B| \ge \min\{q, |A| + |B| - 1\}$이다.
   - (iii) $0$이 아닌 $G$의 원소의 [[order-of-an-element|위수]]가 모두 무한하면 $|A + B| \ge |A| + |B| - 1$이다.
:::

:::english
Let $G$ be an abelian group written additively. The group $G$ may be infinite. Sumsets are as in the entry on sumsets, the sum $A_1 + \dots + A_k$ of several sets and $A^{+k}$ are as in the entry on iterated sumsets, and $\operatorname{Stab}$ is the stabilizer of a set. The following hold.

1. (Several sets) If $k$ is a positive integer, $A_1, \dots, A_k$ are nonempty finite subsets of $G$ and $K = \operatorname{Stab}(A_1 + \dots + A_k)$, then
   $$
   \begin{aligned}
   &|A_1 + \dots + A_k| \\
   &\quad \ge |A_1 + K| + \dots + |A_k + K| \\
   &\qquad - (k - 1)|K|.
   \end{aligned}
   $$
   In particular, if $A$ is a nonempty finite subset of $G$ and $K = \operatorname{Stab}(A^{+k})$, then $|A^{+k}| \ge k|A + K| - (k - 1)|K|$.
2. (Stabilizers of small sumsets) If $A$, $B$ are nonempty finite subsets of $G$ and $K = \operatorname{Stab}(A + B)$, then $|K| \ge |A| + |B| - |A + B|$. In particular, if $|A + B| \le |A| + |B| - 2$, then $K \ne \{0\}$.
3. (Chowla's theorem) Let $n$ be a positive integer and let $A$, $B$ be subsets of the additive group $\mathbb{Z}_n$ of integers modulo $n$ with $A \ne \emptyset$ and $[0] \in B$. If every integer $b$ with $[b] \in B$ and $[b] \ne [0]$ satisfies $\gcd(b, n) = 1$, then
   $$
   |A + B| \ge \min\{n, |A| + |B| - 1\}.
   $$
4. (Smallest subgroups and lower bounds) Let $A$, $B$ be nonempty finite subsets of $G$.
   - (i) If $q$ is a positive integer and every finite subgroup of $G$ other than $\{0\}$ has at least $q$ elements, then $|A + B| \ge \min\{q, |A| + |B| - 1\}$.
   - (ii) If $G$ is a finite group with $|G| \ge 2$ and $q$ is the smallest prime number dividing $|G|$, then $|A + B| \ge \min\{q, |A| + |B| - 1\}$.
   - (iii) If every element of $G$ other than $0$ has infinite order, then $|A + B| \ge |A| + |B| - 1$.
:::

## 직관

크네저 정리를 쓰는 방법은 거의 언제나 같습니다. 덧셈집합의 안정자 $K$가 $\{0\}$이면 [[cauchy-davenport-theorem|코시–대븐포트 정리]]와 같은 하한 $|A| + |B| - 1$을 얻습니다. $\{0\}$이 아니면 $K$는 부분군이므로, 그 군에 어떤 부분군이 있는지를 살핍니다. 이 항목의 (3)과 (4)는 둘째 경우를 서로 다른 방법으로 처리한 것입니다.

(4)에서는 부분군이 모두 큽니다. $K$가 $\{0\}$이 아니면 $K$만으로도 원소가 $q$개 이상이고, 덧셈집합은 $K$의 잉여류를 적어도 하나 품습니다. (3)에서는 부분군이 작을 수 있지만, $B$의 $[0]$ 아닌 원소가 모두 $\mathbb{Z}_n$ 전체를 만들어 내므로 어떤 진부분군에도 들지 못합니다. 그래서 $B + K$가 $B$보다 넉넉히 커지고, 크네저 정리의 하한에서 뺀 $|K|$를 메웁니다.

## 증명

:::idea
안정자 $K$가 $\{0\}$인 경우와 아닌 경우를 나눕니다. 여러 집합의 부등식은 $K$로 나눈 몫군으로 옮겨 안정자를 $\{0\}$으로 만든 뒤 집합의 개수에 대한 귀납법을 씁니다.
:::

:::hint
$A_1 + \dots + A_k$의 안정자가 $\{0\}$이면 $A_1 + \dots + A_{k-1}$의 안정자는 무엇인가요?
:::

:::hint
(3)에서 $K \ne \mathbb{Z}_n$이면 $K \cap B$의 원소는 무엇인가요? $B + K$에는 $K$ 말고 무엇이 더 있나요?
:::

:::proof
**(1)** 먼저 $K = \{0\}$이면 $|A_1 + \dots + A_k| \ge |A_1| + \dots + |A_k| - (k - 1)$임을 모든 아벨군에서 한꺼번에 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 양쪽이 같다. $k \ge 2$이고 $k - 1$에서 성립한다고 하자. $T = A_1 + \dots + A_{k-1}$이라 하면 $T + A_k$의 안정자가 $\{0\}$이고 $\operatorname{Stab}(T) \subseteq \operatorname{Stab}(T + A_k)$이므로([[stabilizer-of-a-set|집합의 안정자]]의 (2)의 (ii)) $\operatorname{Stab}(T) = \{0\}$이다. [[kneser-theorem|크네저 정리]]의 (1)과 귀납 가정에 의해
$$
\begin{aligned}
&|T + A_k| \\
&\quad \ge |T| + |A_k| - 1 \\
&\quad \ge |A_1| + \dots + |A_k| - (k - 1)
\end{aligned}
$$
이다.

일반적인 경우에는 $\pi : G \to G/K$가 [[canonical-homomorphism|표준 준동형]]이라 하자. $\pi(A_1) + \dots + \pi(A_k) = \pi(A_1 + \dots + A_k)$이고([[iterated-sumset|여러 겹 덧셈집합]]의 (3)의 (ii)), 이 집합의 안정자는 [[quotient-group|몫군]] $G/K$에서 $\{0\}$이다(집합의 안정자의 (4)의 (ii)). 따라서 앞의 결과에 의해
$$
\begin{aligned}
&|\pi(A_1 + \dots + A_k)| \\
&\quad \ge |\pi(A_1)| + \dots + |\pi(A_k)| \\
&\qquad - (k - 1)
\end{aligned}
$$
이다. 양쪽에 $|K|$를 곱하면 [[sumset|덧셈집합]]의 (8)의 (ii)에 의해 (1)을 얻는다. $A_1 + \dots + A_k$에 $K$를 더해도 그대로이기 때문이다. $A_1 = \dots = A_k = A$로 두면 마지막 문장이다.

**(2)** 크네저 정리의 (2)의 (i)을 옮겨 적은 것이다. $|A + B| \le |A| + |B| - 2$이면 $|K| \ge 2$이다.

**(3)** $K = \operatorname{Stab}(A + B)$라 하자. $K = \mathbb{Z}_n$이면 $A + B$는 공집합이 아니고 모든 평행이동에 그대로이므로 $A + B = \mathbb{Z}_n$이고 $|A + B| = n$이다. $K \ne \mathbb{Z}_n$이라 하자. $K \cap B$에 $[0]$이 아닌 원소 $[b]$가 있으면 $\gcd(b, n) = 1$이므로 $[b]$는 $\mathbb{Z}_n$의 생성원이고([[generators-of-zn|ℤ_n의 생성원]]의 (2)), $[b]$를 품는 부분군 $K$는 $\mathbb{Z}_n$이 되어 모순이다. 따라서 $K \cap B = \{[0]\}$이다. $[0] \in B$이고 $[0] \in K$이므로 $B + K$는 $K$와 $B - \{[0]\}$을 모두 품고, 이 둘은 서로소이다. 그러므로 $|B + K| \ge |K| + |B| - 1$이고, 크네저 정리의 (1)에 의해
$$
\begin{aligned}
&|A + B| \\
&\quad \ge |A + K| + |B + K| - |K| \\
&\quad \ge |A| + |B| - 1
\end{aligned}
$$
이다.

**(4)** (i) $K = \operatorname{Stab}(A + B)$는 유한 부분군이다. $K = \{0\}$이면 크네저 정리의 (1)에 의해 $|A + B| \ge |A| + |B| - 1$이다. $K \ne \{0\}$이면 집합의 안정자의 (1)의 (iii)에 의해 $|A + B| \ge |K| \ge q$이다.

(ii) $L$이 $G$의 $\{0\}$이 아닌 부분군이면 $|L| \ge 2$이고 $|L|$은 $|G|$를 나눈다([[lagrange-theorem|라그랑주 정리]]의 (1)). $|L|$을 나누는 소수 $r$이 있고([[prime-factorization-exists|소인수분해의 존재]]) $r$은 $|G|$도 나누므로 $|L| \ge r \ge q$이다. (i)을 쓴다.

(iii) $L$이 $G$의 유한 부분군이고 $g \in L$이면 $g$가 만드는 [[cyclic-subgroup|순환 부분군]]이 $L$에 들어 있어 유한하므로 $g$의 위수는 유한하고([[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (3)), 가정에 의해 $g = 0$이다. 따라서 유한 부분군은 $\{0\}$뿐이고, $\operatorname{Stab}(A + B) = \{0\}$이므로 크네저 정리의 (1)에서 따라 나온다.
:::

## 예시와 반례

:::example[법 15에서 세 번 더하기]
$\mathbb{Z}_{15}$에서 $A = \{[0], [1], [5], [6], [10]\}$이고 $K = \{[0], [5], [10]\}$이라 합시다. $A$는 두 잉여류 $K$와 $[1] + K$의 합집합에서 $[11]$을 뺀 것이고, $A^{+3}$은 네 잉여류 $K$, $[1] + K$, $[2] + K$, $[3] + K$의 합집합이어서 원소가 $12$개이고 안정자는 $K$입니다. (1)의 하한은 $3 \cdot 6 - 2 \cdot 3 = 12$로 꼭 맞습니다. 안정자를 생각하지 않은 $3|A| - 2 = 13$은 하한이 되지 못합니다.
:::

:::example[Chowla의 정리로 얻는 하한]
$\mathbb{Z}_{10}$에서 $B = \{[0], [1], [3], [7]\}$이면 $1$, $3$, $7$은 $10$과 서로소이므로, 공집합이 아닌 모든 $A \subseteq \mathbb{Z}_{10}$에서 $|A + B| \ge \min\{10, |A| + 3\}$입니다. (4)의 (ii)가 주는 하한은 $q = 2$여서 $\min\{2, |A| + 3\} = 2$뿐입니다. 부분군이 작아도 $B$의 모양을 쓰면 훨씬 나은 하한을 얻습니다.
:::

:::counterexample[둘째 집합에 0이 없는 경우]
$\mathbb{Z}_4$에서 $A = \{[0], [2]\}$, $B = \{[1], [3]\}$이면 $B$의 원소는 모두 생성원이지만 $A + B = \{[1], [3]\}$이고 $2 < \min\{4, 3\}$입니다. (3)에서 $[0] \in B$라는 조건은 뺄 수 없습니다. $B$를 $[0]$이 들도록 옮기면 $\{[0], [2]\}$가 되어 $[2]$가 생성원이 아닙니다.
:::

:::counterexample[법의 가장 작은 소인수를 넘는 하한]
$\mathbb{Z}_{35}$에서 $A = B = \{[0], [7], [14], [21], [28]\}$이면 $A + B = A$이고 $|A + B| = 5$입니다. $|A| + |B| - 1 = 9$이지만 (4)의 (ii)의 하한은 $q = 5$이고, 이 예에서 등호입니다. $q$를 더 큰 소인수 $7$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[크네저 정리로, $|A + A| < \frac{3}{2}|A|$이면 $A$가 $A + A$의 안정자의 잉여류 하나에 들어 있다는 것을 보일 수 있나요?]
$K = \operatorname{Stab}(A + A)$이고 $A$가 $K$의 잉여류 $r$개와 만난다고 합시다. $|A + K| = r|K|$이므로 크네저 정리에 의해 $|A + A| \ge (2r - 1)|K|$이고, $|A| \le r|K|$이므로 $|A + A| < \frac{3}{2}r|K|$입니다. 따라서 $2r - 1 < \frac{3}{2}r$, 곧 $r < 2$이고 $r = 1$입니다.
:::

:::check[$\mathbb{Z}_n$에서 $n$이 짝수이면 (4)의 (ii)는 무엇을 말하나요?]
$q = 2$이므로 $|A + B| \ge \min\{2, |A| + |B| - 1\}$입니다. 이것은 두 집합 가운데 하나라도 원소가 둘 이상이면 덧셈집합의 원소도 둘 이상이라는 당연한 말입니다. 실제로 $\{[0], [\frac{n}{2}]\}$은 부분군이어서 자기 자신과 더해도 원소가 $2$개입니다.
:::
