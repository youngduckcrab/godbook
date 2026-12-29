---
title: 에르되시–하일브론 정리
title_en: The Erdős–Heilbronn Theorem
aliases: [에르되시–하일브론 추측, 디아스 다 실바–하미둔 정리, 제한된 덧셈집합, restricted sumset, Erdős–Heilbronn conjecture, Dias da Silva–Hamidoune theorem]
kind: theorem
field: combinatorics
msc: ["11B13", "05E40"]
level: undergrad
summary: 소수 p 를 법으로 하는 정수의 두 집합에서 서로 다른 두 원소의 합만 모은 집합의 크기를 아래에서 어림한다. 두 집합의 크기가 다르면 크기의 합에서 2 를 뺀 수와 p 가운데 작은 쪽 이상이고, 언제나 크기의 합에서 3 을 뺀 수와 p 가운데 작은 쪽 이상이다. 코시–대븐포트 정리도 같은 방법으로 다시 증명한다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, number-of-subsets-of-given-size, prime-number, well-ordering-principle, divisibility, euclids-lemma, factorial, integers-modulo-n, ring, ring-examples, integral-domain, characteristic-of-a-ring, binomial-coefficient, binomial-theorem, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, exponent-vectors, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, finite-integral-domain-is-a-field, absolute-value, sumset, cauchy-davenport-theorem, combinatorial-nullstellensatz]
proof: full
sources:
  - ref: michalek-combinatorial-nullstellensatz
    loc: "Theorem 2, pp. 1–2; 그 증명, p. 2"
    checked: original
    note: "Theorem 2 가 이 항목의 (2)이다. 출처는 합의 집합을 크기가 |A| + |B| − 4 인 집합 D 로 넓힌 뒤 ∏(x + y − d) 에 x − y 를 곱한 다항식을 쓰고, x 의 차수가 |A| − 1 이고 y 의 차수가 |B| − 2 인 단항식과 x 의 차수가 |A| − 2 이고 y 의 차수가 |B| − 1 인 단항식 가운데 하나의 계수가 0 이 아니라는 것을 보인다. 이 항목은 크기가 다른 경우의 (1)을 먼저 증명하고 (2)를 거기에서 얻는다. 집합 D 로 넓히는 대신 X + Y 의 거듭제곱을 곱해 차수를 맞춘다. 곱의 최고차 부분은 출처와 같은 꼴이다. min 이 p 인 경우에 출처는 두 집합 A 와 g − B 가 두 점 이상에서 만난다는 것을 쓰고, 이 항목은 B 를 줄여 앞의 경우로 돌린다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "3.6 Sumsets, p. 47; D.3 Restricted sumsets 의 Theorem D.51 과 그 앞뒤 문단, pp. 197–198"
    checked: original
    note: "47쪽은 A 의 서로 다른 원소 h 개의 합 전체의 집합을 restricted h-fold sumset 이라 부른다. h = 2 이면 이 항목의 A ∔ A 이다. Theorem D.51 은 서로 다른 h 개의 원소의 합을 모은 집합의 최소 크기가 p 와 hm − h² + 1 가운데 작은 쪽이라는 정리이다. h = 2 이면 이 항목의 (2)에서 A = B 인 경우의 부등식과 그 부등식이 더 나아질 수 없다는 것이 된다. 증명은 싣지 않는다. 정리의 역사는 이 앞뒤 문단을 따른다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $\mathbb{Z}_p$가 [[integers-modulo-n|법 p의 정수]]라 하자. $A$, $B$는 $\mathbb{Z}_p$의 공집합이 아닌 부분집합이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $\min\{u, v\}$는 [[absolute-value|두 수의 최소]]이다.

$\mathbb{Z}_p$의 부분집합
$$
\begin{aligned}
A \dotplus B = \{a + b :{} &a \in A,\ b \in B, \\
&a \ne b\}
\end{aligned}
$$
를 $A$와 $B$의 **제한된 덧셈집합**(restricted sumset)이라 한다. 조건 $a \ne b$를 뺀 집합은 [[sumset|덧셈집합]] $A + B$이다.

1. (크기가 다를 때) $|A| \ne |B|$이면
   $$
   \begin{aligned}
   &|A \dotplus B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 2\}
   \end{aligned}
   $$
   이다.
2. (에르되시–하일브론) 언제나
   $$
   \begin{aligned}
   &|A \dotplus B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 3\}
   \end{aligned}
   $$
   이다. 특히 $|A \dotplus A| \ge \min\{p,\ 2|A| - 3\}$이다.
3. (코시–대븐포트) $|A + B| \ge \min\{p,\ |A| + |B| - 1\}$이다.

(3)은 [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (1)과 같은 진술이다. 여기서는 그 정리를 쓰지 않고 [[combinatorial-nullstellensatz|조합적 영점정리]]로 다시 증명한다.
:::

:::english
Let $p$ be a prime number and let $\mathbb{Z}_p$ be the integers modulo $p$. Let $A$ and $B$ be nonempty subsets of $\mathbb{Z}_p$, and let $|A|$ denote the number of elements of $A$. $\min\{u, v\}$ is the minimum of the two numbers $u$, $v$.

The subset
$$
\begin{aligned}
A \dotplus B = \{a + b :{} &a \in A,\ b \in B, \\
&a \ne b\}
\end{aligned}
$$
of $\mathbb{Z}_p$ is called the **restricted sumset** of $A$ and $B$. Without the condition $a \ne b$ it is the sumset $A + B$.

1. (Different sizes) If $|A| \ne |B|$, then
   $$
   \begin{aligned}
   &|A \dotplus B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 2\}.
   \end{aligned}
   $$
2. (Erdős–Heilbronn) In all cases
   $$
   \begin{aligned}
   &|A \dotplus B| \\
   &\quad \ge \min\{p,\ |A| + |B| - 3\}.
   \end{aligned}
   $$
   In particular $|A \dotplus A| \ge \min\{p,\ 2|A| - 3\}$.
3. (Cauchy–Davenport) $|A + B| \ge \min\{p,\ |A| + |B| - 1\}$.

Statement (3) is the same as (1) of the Cauchy–Davenport theorem. Here it is proved again from the Combinatorial Nullstellensatz, without using that theorem.
:::

## 직관

$\{0, 1, \dots, r - 1\}$의 두 원소를 더하면 $0$부터 $2r - 2$까지 $2r - 1$개의 수가 나옵니다. 같은 수를 두 번 쓰지 못하게 하면 $0 = 0 + 0$과 $2r - 2 = (r - 1) + (r - 1)$이 빠져 $2r - 3$개가 남습니다($r \ge 2$일 때). 이 정리는 소수 $p$를 법으로 할 때, $2r - 3$이 $p$를 넘지 않으면 원소가 $r$개인 어떤 집합에서도 이보다 적게 나올 수 없다고 말합니다.

덧셈집합의 증명에서는 두 집합을 따로따로 옮기거나 두 집합의 원소를 주고받아도 문제가 되지 않습니다. 제한된 덧셈집합에서는 $a \ne b$라는 조건이 그런 조작에 망가집니다. 다항식 방법에서는 이 조건을 인수 $X - Y$ 하나로 적습니다. $A \dotplus B$의 원소 $c$마다 $X + Y - c$를 곱하고 여기에 $X - Y$를 곱하면, $a = b$인 점에서는 $X - Y$가, $a \ne b$인 점에서는 어떤 $X + Y - c$가 $0$이 되어 $A \times B$의 모든 점에서 값이 $0$입니다.

이제 남은 일은 가장 높은 차수의 계수 하나가 $\mathbb{Z}_p$에서 $0$이 아님을 보는 것입니다. 그 계수에는 $|A| - |B|$가 인수로 나타납니다. 그래서 크기가 다르면 바로 끝나고, 크기가 같으면 한쪽에서 원소 하나를 빼야 합니다. (1)과 (2)의 오른쪽이 $1$만큼 다른 까닭입니다.

## 증명

:::idea
$|A| = k + 1$, $|B| = l + 1$로 두고, 집합 $C = A \dotplus B$가 작다고 가정하여 $A \times B$ 위에서 모두 $0$이고 전체 차수가 $k + l$인 다항식을 만든다. $X^k Y^l$의 계수는 두 이항계수의 차이고, $k \ne l$이면 $p$로 나누어떨어지지 않는다.
:::

:::hint
$|C|$가 모자라면 $X + Y$를 더 곱해 전체 차수를 $k + l$로 맞춥니다. 상수 $c$는 최고차 부분에 영향을 주지 않으므로 $(X - Y)(X + Y)^{k+l-1}$의 계수만 셈하면 됩니다.
:::

:::hint
$k + l > p$이면 $B$를 $k + l' = p$가 되는 크기까지 줄여 봅니다. 줄인 뒤에도 $k \ne l'$일까요?
:::

:::proof
**쓰는 사실.** $\mathbb{Z}_p$는 정역이고([[integral-domain|영인자와 정역]]의 (3)) 유한집합이므로 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]]). $\operatorname{char} \mathbb{Z}_p = p$이므로 정수 $q$에 대하여 $q \cdot [1] = [q]$가 $0$인 것은 정확히 $p \mid q$일 때이다([[characteristic-of-a-ring|환의 표수]]의 (1), (4)). $P = \mathbb{Z}_p[X, Y]$이고, 이항계수 $C(m, j)$는 [[binomial-coefficient|이항계수]]의 것이다. 유한집합 $C$의 원소마다 인수를 하나씩 둔 곱 $\prod_{c \in C}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이다. $|A| = k + 1$, $|B| = l + 1$로 두면 $0 \le k, l \le p - 1$이다.

**최고차 부분.** $m$이 $0$ 이상인 정수이고 $g \in P$가 $X + Y - c$($c \in \mathbb{Z}_p$) 꼴의 다항식 $m$개의 곱이라 하자. 인수마다 전체 차수가 $1$이고 $1$차 동차 부분이 $X + Y$이므로, [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (iii)을 $m$에 대한 귀납법으로 되풀이해 쓰면
$$
\begin{aligned}
&\operatorname{tdeg} g = m, \\
&g_{(m)} = (X + Y)^m
\end{aligned}
$$
이다($m = 0$이면 $g = 1$이다). [[binomial-theorem|이항정리]]의 (1)에 의해 $i + j = m$인 $0$ 이상의 정수 $i$, $j$에서 $X^i Y^j$의 $(X + Y)^m$에서의 계수는 $[C(m, i)]$이다. 지수 벡터 $(i, j)$의 전체 차수가 $m$이므로 $g$에서의 계수도 같다.

**1의 증명.** $k \ne l$이라 하자. 보일 것은 $C = A \dotplus B$에 대하여 $|C| \ge \min\{p, k + l\}$이다.

*(가) $k + l \le p$인 경우.* $M = k + l$로 두면 $k \ne l$이므로 $M \ge 1$이다. $|C| \le M - 1$이라 가정하고 $m = M - 1$로 두자.
$$
\begin{aligned}
g &= (X + Y)^{m - |C|} \\
&\quad \cdot \prod_{c \in C} (X + Y - c), \\
f &= (X - Y)\, g
\end{aligned}
$$
로 두면 $g$는 위와 같은 꼴의 인수 $m$개의 곱이고, $\operatorname{tdeg} f = m + 1 = k + l$이다. $a \in A$, $b \in B$이면 $f(a, b) = 0$이다: $a = b$이면 $X - Y$의 값이 $0$이고, $a \ne b$이면 $a + b \in C$이므로 $c = a + b$인 인수의 값이 $0$이다. $|A| > k$, $|B| > l$이므로 [[combinatorial-nullstellensatz|조합적 영점정리]]의 (2)에 의해 $f$에서 $X^k Y^l$의 계수는 $0$이다.

이 계수를 셈하자. $Xg$에서 $X^kY^l$의 계수는 $k \ge 1$이면 $g$에서 $X^{k-1}Y^l$의 계수 $[C(m, k - 1)]$이고, $k = 0$이면 $0 = [C(m, -1)]$이다. $Yg$에서의 계수는 $l \ge 1$이면 $g$에서 $X^kY^{l-1}$의 계수 $[C(m, k)]$이고, $l = 0$이면 $k = m + 1$이므로 $0 = [C(m, k)]$이다([[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (4)의 (iv), 이항계수의 (2)). 따라서 $f$에서의 계수는
$$
\begin{aligned}
&[D], \\
&D = C(m, k - 1) - C(m, k)
\end{aligned}
$$
이다. $p \nmid D$를 보이면 모순이 된다.

- $k = 0$이면 $D = 0 - 1 = -1$이고, $l = 0$이면 $k = m + 1$이므로 $D = 1 - 0 = 1$이다.
- $k, l \ge 1$이면 $M \ge 2$이다. 이항계수의 (4)에 의해 $k\, C(M, k) = M\, C(m, k - 1)$이고 $l\, C(M, l) = M\, C(m, l - 1)$이다. 이항계수의 (3)에 의해 $C(M, l) = C(M, k)$이고 $m - (l - 1) = k$이므로 $C(m, l - 1) = C(m, k)$이다. 두 식을 빼면
  $$
  M D = (k - l)\, C(M, k)
  $$
  이다. 양변에 $k!\, l!$을 곱하고 이항계수의 (6)과 $M! = (M - 1)! \cdot M$([[factorial|계승]]의 (1))을 쓴 뒤 $M$을 지우면
  $$
  \begin{aligned}
  &k!\, l!\, D \\
  &\quad = (k - l) \cdot (M - 1)!
  \end{aligned}
  $$
  이다. $(M - 1)!$은 $1$ 이상 $M - 1 \le p - 1$ 이하인 정수들의 곱이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$로 나누어떨어지지 않는다. $k - l$은 $0$이 아니고 절댓값이 $M$보다 작으므로 역시 $p$로 나누어떨어지지 않는다. 유클리드 보조정리의 (1)에 의해 오른쪽은 $p$로 나누어떨어지지 않고, 따라서 $p \nmid D$이다.

두 경우 모두 $f$에서의 $X^kY^l$의 계수가 $0$이라는 것에 어긋난다. 그러므로 $|C| \ge M = k + l$이다.

*(나) $k + l > p$인 경우.* $l' = p - k$로 두자. $k \le p - 1$이므로 $l' \ge 1$이고, $k + l > p$이므로 $l' < l$이다. $k = l'$이라면 $p = 2k$이고 $p$가 소수이므로 $k = 1$, $p = 2$인데, 그러면 $l \le p - 1 = 1$이어서 $k + l \le 2 = p$가 되어 모순이다. 따라서 $k \ne l'$이다. 원소가 $l' + 1$개인 $B$의 부분집합 $B'$을 잡자([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]). $k + l' = p$이므로 (가)에 의해 $|A \dotplus B'| \ge p$이고, $A \dotplus B' \subseteq A \dotplus B$이므로 $|A \dotplus B| \ge p$이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)).

**2의 증명.** $|A| \ne |B|$이면 (1)에서 나온다. $|A| = |B| = 1$이면 오른쪽이 $-1$ 이하이므로 성립한다. $|A| = |B| \ge 2$이면 $b \in B$를 하나 잡아 $B' = B - \{b\}$로 두자. $B' \ne \emptyset$이고 $|B'| = |B| - 1 \ne |A|$이므로 (1)에 의해
$$
\begin{aligned}
|A \dotplus B| &\ge |A \dotplus B'| \\
&\ge \min\{p,\ |A| + |B| - 3\}
\end{aligned}
$$
이다. $B = A$로 두면 뒤의 문장이 된다.

**3의 증명.** $C = A + B$라 하자. 보일 것은 $|C| \ge \min\{p, k + l + 1\}$이다.

먼저 $k + l \le p - 1$이라 하자. $|C| \le k + l$이라 가정하고 $m = k + l$,
$$
\begin{aligned}
g &= (X + Y)^{m - |C|} \\
&\quad \cdot \prod_{c \in C} (X + Y - c)
\end{aligned}
$$
로 두자. $\operatorname{tdeg} g = k + l$이고, $a \in A$, $b \in B$이면 $c = a + b$인 인수 때문에 $g(a, b) = 0$이다. 조합적 영점정리의 (2)에 의해 $g$에서 $X^kY^l$의 계수 $[C(k + l, k)]$는 $0$이다. 그런데 $k = 0$이거나 $l = 0$이면 $C(k + l, k) = 1$이고, $k, l \ge 1$이면 $k!\, l!\, C(k + l, k) = (k + l)!$이며 $k + l \le p - 1$이므로 오른쪽은 $p$로 나누어떨어지지 않는다. 어느 쪽이든 $p \nmid C(k + l, k)$이므로 모순이다. 따라서 $|C| \ge k + l + 1$이다.

$k + l \ge p$이면 $l' = p - 1 - k$로 두자. $0 \le l' < l$이므로 원소가 $l' + 1$개인 $B' \subseteq B$가 있고, $k + l' = p - 1$이므로 앞의 경우에 의해 $|A + B| \ge |A + B'| \ge p$이다.
:::

## 예시와 반례

:::example[법 7 에서 셈한 제한된 덧셈집합]
$\mathbb{Z}_7$에서 $A = \{[0], [1], [2], [3]\}$이면 서로 다른 두 원소의 합은 $[1]$, $[2]$, $[3]$, $[4]$, $[5]$이고 $|A \dotplus A| = 5 = 2 \cdot 4 - 3$입니다. 같은 원소를 두 번 써도 되면 $[0]$과 $[6]$이 더 나와 $|A + A| = 7$입니다. $B = \{[0], [1]\}$이면 $A \dotplus B = \{[1], [2], [3], [4]\}$이므로 $|A \dotplus B| = 4 = |A| + |B| - 2$입니다.
:::

:::counterexample[크기가 같은 두 집합]
$A = B = \{[0], [1]\}$이면 서로 다른 두 원소의 합은 $[0] + [1]$과 $[1] + [0]$이고 둘은 같으므로 $|A \dotplus B| = 1$입니다. $|A| + |B| - 2 = 2 \le p$이므로 (1)의 부등식은 성립하지 않습니다. (2)의 오른쪽은 $1$입니다.
:::

:::counterexample[법 8 의 짝수들]
소수가 아닌 $8$을 법으로 $A = \{[0], [2], [4], [6]\} \subseteq \mathbb{Z}_8$을 봅시다. 짝수끼리의 합은 짝수이므로 $A \dotplus A \subseteq A$이고, $|A \dotplus A| \le 4$입니다. $\min\{8,\ 2 \cdot 4 - 3\} = 5$이므로 (2)와 같은 부등식은 $\mathbb{Z}_8$에서 성립하지 않습니다.
:::

## 역사와 맥락

Bajnok의 책(197–198쪽)에 따르면, 한 집합에서 서로 다른 원소 $h$개의 합을 모은 집합의 최소 크기에 관한 물음이 1960년대부터 에르되시–하일브론 추측으로 알려져 있었습니다. (2)에서 $A = B$인 경우는 그 추측의 $h = 2$인 경우입니다. 약 삼십 년 뒤에 디아스 다 실바(Dias da Silva)와 하미둔(Hamidoune)이 이것을 증명했고, 앨런(Alon), 네이선슨(Nathanson), 루자(Ruzsa)가 다른 방법으로 다시 증명하고 넓혔습니다.

## 확인 질문

:::check[$p \ge 3$이 소수이고 $A \subseteq \mathbb{Z}_p$가 원소를 세 개 가지면 $|A \dotplus A|$는 얼마인가?]
언제나 $3$입니다. 세 원소에서 서로 다른 둘을 고르는 방법은 순서를 빼고 세 가지이므로 합은 많아야 세 개입니다. (2)에 의해 $|A \dotplus A| \ge \min\{p, 3\} = 3$입니다.
:::

:::check[$|A| = 1$이고 $|B| = 4$이면 $|A \dotplus B|$는 얼마까지 작아질 수 있는가?]
$\mathbb{Z}_p$에 원소가 네 개 이상 있어야 하므로 $p \ge 5$입니다. $A = \{a\}$이면 $A \dotplus B$는 $a$와 다른 $b \in B$마다 $a + b$를 모은 것이므로 $a \in B$이면 $3$개, $a \notin B$이면 $4$개입니다. 가장 작은 값 $3$은 (1)의 $|A| + |B| - 2 = 3$과 같습니다.
:::
