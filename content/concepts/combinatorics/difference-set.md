---
title: 차이집합
title_en: Difference Set
aliases: ["(v, k, λ) 차이집합", 아벨군의 차이집합, difference set, abelian difference set, "(v, k, λ) difference set"]
kind: definition
field: combinatorics
msc: ["05B10"]
level: undergrad
summary: 유한 아벨군의 부분집합 가운데 두 원소의 차로 0이 아닌 원소를 모두 같은 횟수만큼 만드는 것이 차이집합이다. 차가 나오는 횟수는 옮긴 두 집합의 교집합의 크기와 같다. 옮긴 것, 뒤집은 것, 여집합, 군의 위수와 서로소인 수를 곱한 것도 차이집합이다.
proof: full
requires: [set, subset, set-operations, cartesian-product, finite-set, number-of-elements-is-unique, injective-surjective-bijective, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, greatest-common-divisor, bezout-identity, group, number-groups, power-in-a-group, order-divides-group-order, group-homomorphism, integers-modulo-n, matrix-over-a-ring, sum-over-a-finite-set-in-an-abelian-group, finite-projective-plane-examples]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절, p.1"
    checked: original
    note: "정의와 n = k − λ, 자명한 경우를 빼는 조건 1 < k < v − 1 이 있고, 여집합이 다시 차이집합이라고 증명 없이 적는다. 출처는 n 을 차이집합의 order 라 부르고, 이 항목은 글자 n 으로만 적는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "20.1절, 정의와 Proposition 20.1, p.211; Corollary 20.1, p.211; p.212. 20.6절 Problems, 163, p.223"
    checked: original
    note: "정의에 1 < k < v − 1 이라는 조건은 붙어 있지 않다. p.212 는 옮긴 두 특성함수가 함께 1 이 되는 점이 λ개라고 적고, 이것이 (1)에서 D 가 차이집합인 경우이다. 문제 163 이 (4)이다. 예시 '여섯 점의 차이집합'의 매개변수는 Corollary 20.1 에서 n = 4 로 둔 것과 같다."
  - ref: nica-spectral-graph-theory
    loc: "Example 3.15, p. 19"
    checked: original
    note: "법 7의 정수의 집합 {1, 2, 4}에서 0 이 아닌 원소가 두 원소의 차로 한 번씩 나온다고 적는다. 예시 '일곱 자리의 시계판'의 집합과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|아벨군]]이고 [[number-groups|덧셈 표기]]로 쓴다고 하자. $v = |G|$로 둔다. 이 항목에서는 아벨군만 다룬다. $D \subseteq G$, $g \in G$, $m \in \mathbb{Z}$에 대하여
$$
\begin{aligned}
D + g &= \{d + g : d \in D\}, \\
-D &= \{-d : d \in D\}, \\
mD &= \{m \cdot d : d \in D\}
\end{aligned}
$$
로 쓴다. $m \cdot d$는 [[power-in-a-group|군의 거듭제곱]]의 (4)의 $m$배이다.

**차의 개수.** $D \subseteq G$, $g \in G$에 대하여 $d - d' = g$인 $(d, d') \in D \times D$의 개수를 $c_D(g)$로 쓴다.

**차이집합.** $D \subseteq G$, $k = |D|$이고 $\lambda$가 정수라 하자. $1 < k < v - 1$이고 $0$이 아닌 모든 $g \in G$에서 $c_D(g) = \lambda$일 때 $D$를 $G$의 **$(v, k, \lambda)$ 차이집합**(difference set)이라 한다. 이때 $n = k - \lambda$로 쓴다.

다음이 성립한다. (1)에서 $D$는 $G$의 아무 부분집합이고, (2)–(5)에서 $D$는 $G$의 $(v, k, \lambda)$ 차이집합이며 $n = k - \lambda$이다.

1. (교집합의 크기는 차의 개수) $D \subseteq G$이고 $g, h \in G$이면 $|D + g| = |D|$이고
   $$
   |(D + g) \cap (D + h)| = c_D(h - g)
   $$
   이다. 또 $c_D(0) = |D|$, $c_D(-g) = c_D(g)$, $\sum_{g \in G} c_D(g) = |D|^2$이다.
2. (매개변수) $k(k - 1) = \lambda(v - 1)$이고 $\lambda \ge 1$, $n \ge 2$, $k^2 = n + \lambda v$이다.
3. (옮기기와 뒤집기) $a \in G$이면 $D + a$와 $-D$도 $(v, k, \lambda)$ 차이집합이다.
4. (여집합) $G - D$는 $(v, v - k, v - 2k + \lambda)$ 차이집합이다. $(v - k) - (v - 2k + \lambda) = n$이다.
5. (군을 옮기기) $G'$이 덧셈 표기로 쓰는 아벨군이고 $\varphi : G \to G'$이 [[injective-surjective-bijective|전단사]]인 [[group-homomorphism|준동형]]이면 $\{\varphi(d) : d \in D\}$는 $G'$의 $(v, k, \lambda)$ 차이집합이다. 특히 $m$이 $\gcd(m, v) = 1$인 정수이면 $mD$는 $G$의 $(v, k, \lambda)$ 차이집합이다.
:::

:::english
Let $G$ be a finite abelian group written additively and put $v = |G|$. Only abelian groups are treated in this entry. For $D \subseteq G$, $g \in G$ and $m \in \mathbb{Z}$ we write $D + g = \{d + g : d \in D\}$, $-D = \{-d : d \in D\}$ and $mD = \{m \cdot d : d \in D\}$.

**Number of differences.** For $D \subseteq G$ and $g \in G$ we write $c_D(g)$ for the number of pairs $(d, d') \in D \times D$ with $d - d' = g$.

**Difference set.** Let $D \subseteq G$, $k = |D|$ and let $\lambda$ be an integer. If $1 < k < v - 1$ and $c_D(g) = \lambda$ for every nonzero $g \in G$, then $D$ is called a **$(v, k, \lambda)$ difference set** in $G$. In this case we write $n = k - \lambda$.

In (1), $D$ is an arbitrary subset of $G$. In (2)–(5), $D$ is a $(v, k, \lambda)$ difference set in $G$ and $n = k - \lambda$.

1. (Intersections are counted by differences) If $D \subseteq G$ and $g, h \in G$, then $|D + g| = |D|$ and $|(D + g) \cap (D + h)| = c_D(h - g)$. Moreover $c_D(0) = |D|$, $c_D(-g) = c_D(g)$ and $\sum_{g \in G} c_D(g) = |D|^2$.
2. (Parameters) $k(k - 1) = \lambda(v - 1)$, $\lambda \ge 1$, $n \ge 2$ and $k^2 = n + \lambda v$.
3. (Translation and reflection) If $a \in G$, then $D + a$ and $-D$ are also $(v, k, \lambda)$ difference sets.
4. (Complement) $G - D$ is a $(v, v - k, v - 2k + \lambda)$ difference set. We have $(v - k) - (v - 2k + \lambda) = n$.
5. (Changing the group) If $G'$ is an abelian group written additively and $\varphi : G \to G'$ is a bijective homomorphism, then $\{\varphi(d) : d \in D\}$ is a $(v, k, \lambda)$ difference set in $G'$. In particular, if $m$ is an integer with $\gcd(m, v) = 1$, then $mD$ is a $(v, k, \lambda)$ difference set in $G$.
:::

## 직관

둥근 시계판에 구멍을 몇 개 뚫은 투명한 판 두 장을 겹쳐 놓았다고 합시다. 두 판은 똑같이 생겼습니다. 하나를 조금 돌리면 어떤 구멍들은 여전히 겹치고 어떤 구멍들은 어긋납니다. 제자리로 돌아오지 않는 한 얼마를 돌리든 겹치는 구멍의 수가 같도록 구멍을 뚫을 수 있을까요? 그런 구멍의 자리가 차이집합입니다.

$g$만큼 돌렸을 때 겹치는 구멍은, 처음 판에서 $g$만큼 떨어진 구멍의 쌍에서 나옵니다. 그래서 겹치는 수는 차가 $g$인 순서쌍의 수와 같습니다. 이것이 (1)입니다. 돌려 가며 겹쳐 보지 않고 차의 표 하나만 만들면 됩니다.

시계판은 $\mathbb{Z}_v$입니다. 정의에서는 돌릴 수 있는 것이 시계판일 필요가 없고, 유한 아벨군이면 무엇이든 됩니다.

$k$가 $0$이나 $1$이거나 $v - 1$이나 $v$인 부분집합은 어느 군에서나 차가 고르게 나옵니다. 새로 알려 주는 것이 없으므로 정의에서 뺍니다.

이름이 비슷한 차집합 $A - B$는 다른 말입니다. $G - D$는 언제나 차집합, 곧 $D$의 여집합을 뜻합니다.

## 증명

:::idea
$D + g$와 $D + h$에 함께 든 원소는 $d + g = d' + h$로 쓴 것이고, 이때 $d - d' = h - g$이다. 나머지는 모두 차의 개수를 세는 것이다.
:::

:::hint
$x \in G$가 $G - D$에도 들고 $(G - D) + g$에도 드는지는 $x$가 $D$나 $D + g$에 드는지로 알 수 있습니다. 합집합의 원소의 개수를 쓰세요.
:::

:::hint
(5)의 뒷부분에서는 $m$배를 하는 함수가 단사인지만 보면 됩니다. $am + bv = 1$인 정수 $a$, $b$와 $v \cdot x = 0$을 쓰세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** $x \in G$에 $x + g$를 대응시키는 함수는 $G$에서 $G$로의 전단사이므로 $|D + g| = |D|$이다. $x \in (D + g) \cap (D + h)$에 $(x - g, x - h)$를 대응시키면 두 성분은 $D$에 속하고 그 차는 $h - g$이다. 거꾸로 $d, d' \in D$이고 $d - d' = h - g$이면 $d + g = d' + h$는 두 집합에 함께 속하고, 이 대응은 앞의 것의 역이다. 따라서 $|(D + g) \cap (D + h)| = c_D(h - g)$이다. $d - d' = 0$인 순서쌍은 $(d, d)$뿐이므로 $c_D(0) = |D|$이다. $(d, d')$에 $(d', d)$를 대응시키면 차가 $g$인 것과 $-g$인 것이 짝지어진다. $D \times D$의 원소를 차에 따라 나누어 세면([[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (8)) 마지막 식을 얻는다.

**(2)의 증명.** (1)에서 $k^2 = c_D(0) + \sum_{g \ne 0} c_D(g) = k + \lambda(v - 1)$이다. $k \ge 2$이므로 $\lambda(v - 1) = k(k - 1) > 0$이고 $\lambda \ge 1$이다. $0 < k < v - 1$이므로 $\lambda(v - 1) = k(k - 1) < (v - 1)(k - 1)$이고 $\lambda < k - 1$, 곧 $n \ge 2$이다. 또 $k^2 = k - \lambda + \lambda v = n + \lambda v$이다.

**(3)의 증명.** $(d + a) - (d' + a) = d - d'$이므로 $c_{D + a} = c_D$이다. $(-d) - (-d') = d' - d$이므로 $c_{-D}(g) = c_D(-g) = c_D(g)$이다. 원소의 개수는 (1)과 $x$에 $-x$를 대응시키는 전단사에 의해 모두 $k$이다.

**(4)의 증명.** $E = G - D$라 하자. $E + g = G - (D + g)$이고, (1)에 의해 $c_E(g) = |E \cap (E + g)|$이다($(E + 0) \cap (E + g)$에 쓴다). $E \cap (E + g)$는 $D \cup (D + g)$의 여집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2와 3에 의해
$$
\begin{aligned}
c_E(g) &= v - |D \cup (D + g)| \\
&= v - 2k + c_D(g)
\end{aligned}
$$
이다. $g \ne 0$이면 이 값은 $v - 2k + \lambda$이다. $1 < k < v - 1$이므로 $1 < v - k < v - 1$이다.

**(5)의 증명.** $\varphi$가 단사인 준동형이므로 $d, d' \in D$에 대하여 $\varphi(d) - \varphi(d') = \varphi(g)$인 것은 정확히 $d - d' = g$일 때이다. $\varphi$는 전사이고, $\varphi(g) = 0$인 것은 정확히 $g = 0$일 때이므로 첫 문장이 성립한다.

$\gcd(m, v) = 1$이라 하자. $x \in G$에 $m \cdot x$를 대응시키는 함수는 $G$가 아벨군이므로 준동형이다. $m \cdot x = m \cdot y$이면 $m \cdot (x - y) = 0$이다. [[bezout-identity|베주 항등식]]에 의해 $am + bv = 1$인 정수 $a$, $b$가 있고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $v \cdot (x - y) = 0$이므로 $x - y = (am + bv) \cdot (x - y) = 0$이다. 곧 이 함수는 단사이고, 유한집합 $G$에서 자신으로 가는 단사이므로 전단사이다. 앞의 결과를 쓴다.
:::

## 예시와 반례

:::example[일곱 자리의 시계판]
$G = \mathbb{Z}_7$([[integers-modulo-n|법 7의 정수]])이고 $D = \{1, 2, 4\}$라 합시다. 원소 $[a]$를 $a$로 줄여 씁니다. 서로 다른 두 원소의 차는 다음과 같습니다.

$$
\begin{aligned}
&2 - 1 = 1,\quad 4 - 2 = 2,\quad 4 - 1 = 3, \\
&1 - 4 = 4,\quad 2 - 4 = 5,\quad 1 - 2 = 6
\end{aligned}
$$

$0$이 아닌 원소가 한 번씩 나오므로 $D$는 $(7, 3, 1)$ 차이집합입니다. $-D = \{3, 5, 6\}$도 $(7, 3, 1)$ 차이집합이고, 여집합 $\{0, 3, 5, 6\}$은 $(7, 4, 2)$ 차이집합입니다. $2D = \{2, 4, 1\} = D$입니다.

[[finite-projective-plane-examples|유한 사영평면의 예]]의 (1)의 조건은 $D$가 $\mathbb{Z}_{n^2+n+1}$의 $(n^2 + n + 1, n + 1, 1)$ 차이집합이라는 말과 같습니다.
:::

:::example[여섯 점의 차이집합]
$G = \mathbb{Z}_2^4$([[matrix-over-a-ring|환 위의 행렬]]의 (1)의 덧셈군)이라 하고 $(x_1, x_2, x_3, x_4)$를 네 자리로 붙여 씁시다. 다음 여섯 원소의 집합 $D$는 $(16, 6, 2)$ 차이집합입니다.

$$
\begin{aligned}
D = \{&1100,\ 1101,\ 1110, \\
&0011,\ 0111,\ 1011\}
\end{aligned}
$$

이 군에서는 $-x = x$이므로 차와 합이 같고, 순서 없는 두 원소의 합을 모두 적어 $0000$이 아닌 원소 $15$개가 한 번씩 나오는지 보면 됩니다. 순서를 구별하면 두 번씩이 됩니다. 처음 세 원소끼리의 합은 $0001$, $0010$, $0011$이고, 뒤의 세 원소끼리의 합은 $0100$, $1000$, $1100$입니다. 앞의 것과 뒤의 것의 합은 다음 아홉 개입니다.

$$
\begin{array}{c|ccc}
 & 0011 & 0111 & 1011 \\ \hline
1100 & 1111 & 1011 & 0111 \\
1101 & 1110 & 1010 & 0110 \\
1110 & 1101 & 1001 & 0101
\end{array}
$$

모두 다르고, 앞의 여섯 개와 합쳐 $15$개입니다. $\mathbb{Z}_2^4$은 원소 하나로 생성되지 않으므로 시계판의 예가 아닙니다.
:::

:::counterexample[차가 빠진 집합]
$\mathbb{Z}_8$에서 $D = \{0, 1, 3\}$이라 하면 서로 다른 두 원소의 차는 $1$, $2$, $3$, $5$, $6$, $7$이고 $4$가 나오지 않습니다. 따라서 차이집합이 아닙니다. 원소가 세 개인 $\mathbb{Z}_8$의 부분집합은 어느 것도 차이집합이 아닙니다. (2)의 $6 = 7\lambda$를 만족하는 정수 $\lambda$가 없기 때문입니다.
:::

:::counterexample[정의에서 뺀 부분집합]
$v \ge 3$이고 $D = G - \{0\}$이면 $k = v - 1$이고, (4)의 증명의 식을 $\{0\}$에 쓰면 $g \ne 0$에서 $c_D(g) = v - 2$입니다. 차는 고르게 나오지만 $k < v - 1$이 아니므로 차이집합이라 부르지 않습니다. 이때 $k - (v - 2) = 1$이고 (2)의 $n \ge 2$가 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{13}$의 부분집합 $\{0, 1, 3, 9\}$가 차이집합이면 $\lambda$는 얼마여야 합니까?]
(2)에서 $4 \cdot 3 = 12\lambda$이므로 $\lambda = 1$입니다. 실제로 유한 사영평면의 예의 (2)의 (ii)에 의해 $(13, 4, 1)$ 차이집합입니다.
:::

:::check[(5)에서 $\gcd(m, v) = 1$을 빼면 어떤 일이 생길 수 있습니까?]
$\mathbb{Z}_2^4$에서 $m = 2$이면 모든 $x$에서 $2 \cdot x = 0$이므로 $2D = \{0\}$입니다. 원소가 하나뿐이어서 차이집합이 아닙니다.
:::
