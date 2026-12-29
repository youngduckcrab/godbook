---
title: 페일리 차이집합
title_en: Paley Difference Set
aliases: [Paley difference set, 제곱이 이루는 차이집합, 이차 잉여 차이집합, quadratic residue difference set]
kind: theorem
field: combinatorics
msc: ["05B10", "11T24"]
level: undergrad
summary: 원소의 개수를 4로 나눈 나머지가 3이고 7 이상인 유한체에서 0이 아닌 제곱 전체는 덧셈군의 차이집합이고, 그 전개는 대칭 설계이다. 나머지가 1이면 차가 나오는 횟수가 제곱인지에 따라 하나씩 달라 차이집합이 아니다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, number-groups, field, ring, integers-modulo-n, congruence-modulo-n, prime-number, prime-power-divisors, characteristic-of-a-ring, order-of-a-finite-field, existence-and-uniqueness-of-finite-fields, squares-in-a-finite-field, quadratic-character-autocorrelation, block-design, complementary-design, symmetric-design, block-design-examples, difference-set, development-of-a-difference-set]
proof: full
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절, 알려진 차이집합의 족의 목록, p.1"
    checked: original
    note: "Paley 의 족으로 매개변수 (v, (v − 1)/2, (v − 3)/4), v = q ≡ 3 (mod 4) 를 적는다. 목록에는 매개변수만 있고 집합과 증명은 적지 않는다. (2)의 매개변수에서 v = q 로 둔 것이다."
  - ref: nica-spectral-graph-theory
    loc: "6절 Squares in finite fields, Lemma 6.4, p. 29; bi-Paley graph 의 정의와 Theorem 6.14, p. 35–36"
    checked: original
    note: "Lemma 6.4 는 차의 개수를 세는 데 쓰는 제곱 판정값의 합의 근거이다. p. 35 는 q 를 4로 나눈 나머지가 3일 때 0 이 아닌 제곱의 집합으로 이분그래프를 만들고, Theorem 6.14 는 색이 같은 두 꼭짓점의 공통 이웃이 (q − 3)/4개임을 보인다. 공통 이웃의 수는 두 제곱의 차로 쓰는 방법의 수이므로 (1)의 (i)이고, 그래프로 적은 (3)의 앞부분이다. 출처는 x² − y² 이 정해진 값인 쌍을 세어 증명한다. q = 3 은 출처도 뺀다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 [[order-of-a-finite-field|유한체]]이고 원소의 개수 $q = |F|$가 홀수라 하자. $s_F$는 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 제곱 판정값이다. 차의 개수 $c_D(u)$와 $(v, k, \lambda)$ 차이집합은 [[difference-set|차이집합]], 전개는 [[development-of-a-difference-set|차이집합의 전개]]의 것이고, 군은 언제나 $F$의 덧셈군 $(F, +)$이다. 이 군의 원소는 $q$개이다.
$$
S = \{x \in F : s_F(x) = 1\}
$$
을 $F$의 $0$이 아닌 제곱 전체의 집합이라 하자. 다음이 성립한다.

1. (차의 개수) $|S| = \frac{q - 1}{2}$이다. $u \in F$이고 $u \ne 0$이면 다음이 성립한다.
   - (i) $q \equiv 3 \pmod 4$이면 $c_S(u) = \frac{q - 3}{4}$이다.
   - (ii) $q \equiv 1 \pmod 4$이면, $u$가 제곱일 때 $c_S(u) = \frac{q - 5}{4}$이고 제곱이 아닐 때 $c_S(u) = \frac{q - 1}{4}$이다.
2. (**페일리 차이집합**) $q \equiv 3 \pmod 4$이고 $q \ge 7$이면 $S$는 $(F, +)$의
   $$
   \left(q,\ \frac{q - 1}{2},\ \frac{q - 3}{4}\right)
   $$
   차이집합이다. $-S$는 제곱이 아닌 원소 전체의 집합이고, 이것도 매개변수가 같은 차이집합이다.
3. (대칭 설계) $q \equiv 3 \pmod 4$이고 $q \ge 7$이면 $S$의 전개 $(F, (S + g)_{g \in F})$는 대칭 $2$-$\left(q, \frac{q - 1}{2}, \frac{q - 3}{4}\right)$ 설계이다. 그 [[complementary-design|여설계]]는 $-S \cup \{0\}$의 전개이고 대칭 $2$-$\left(q, \frac{q + 1}{2}, \frac{q + 1}{4}\right)$ 설계이다.
4. (나머지가 $1$일 때) $q \equiv 1 \pmod 4$이면 $S$는 $(F, +)$의 차이집합이 아니다.
5. (덧셈군) $q = p^r$이고 $p$가 [[prime-number|소수]], $r$이 자연수라 하자. $F$의 모든 원소 $x$에서 $p \cdot x = 0$이다. 따라서 $r \ge 2$이면 $(F, +)$는 한 원소의 정수배로 이루어진 군이 아니다.

$q = 3$이면 $S = \{1\}$이고 $|S| = 1$이다. 차이집합의 정의는 $1 < k$를 요구하므로 (2)에서 $q \ge 7$로 둔다. $q \equiv 3 \pmod 4$이고 $q > 3$이면 $q \ge 7$이다.
:::

:::english
Let $F$ be a finite field whose number of elements $q = |F|$ is odd, and let $s_F$ be the quadratic character of $F$. The number of differences $c_D(u)$, $(v, k, \lambda)$ difference sets and developments are those of the respective items, and the group is always the additive group $(F, +)$, which has $q$ elements. Let
$$
S = \{x \in F : s_F(x) = 1\}
$$
be the set of all nonzero squares of $F$. The following hold.

1. (Number of differences) $|S| = \frac{q - 1}{2}$. For $u \in F$ with $u \ne 0$ the following hold.
   - (i) If $q \equiv 3 \pmod 4$, then $c_S(u) = \frac{q - 3}{4}$.
   - (ii) If $q \equiv 1 \pmod 4$, then $c_S(u) = \frac{q - 5}{4}$ when $u$ is a square and $c_S(u) = \frac{q - 1}{4}$ when it is not.
2. (**Paley difference set**) If $q \equiv 3 \pmod 4$ and $q \ge 7$, then $S$ is a
   $$
   \left(q,\ \frac{q - 1}{2},\ \frac{q - 3}{4}\right)
   $$
   difference set in $(F, +)$. The set $-S$ is the set of all nonsquares, and it is a difference set with the same parameters.
3. (Symmetric designs) If $q \equiv 3 \pmod 4$ and $q \ge 7$, then the development $(F, (S + g)_{g \in F})$ of $S$ is a symmetric $2$-$\left(q, \frac{q - 1}{2}, \frac{q - 3}{4}\right)$ design. Its complementary design is the development of $-S \cup \{0\}$ and is a symmetric $2$-$\left(q, \frac{q + 1}{2}, \frac{q + 1}{4}\right)$ design.
4. (Remainder $1$) If $q \equiv 1 \pmod 4$, then $S$ is not a difference set in $(F, +)$.
5. (The additive group) Let $q = p^r$ with $p$ a prime and $r$ a natural number. Then $p \cdot x = 0$ for every element $x$ of $F$. Hence, if $r \ge 2$, the group $(F, +)$ does not consist of the integer multiples of a single element.

If $q = 3$, then $S = \{1\}$ and $|S| = 1$. The definition of a difference set requires $1 < k$, so we take $q \ge 7$ in (2). If $q \equiv 3 \pmod 4$ and $q > 3$, then $q \ge 7$.
:::

## 직관

둥근 탁자에 의자가 $q$개 있고, 그 절반이 조금 안 되는 자리에 불을 켭니다. 같은 모양의 판을 한 장 더 만들어 몇 칸 돌려 겹쳤을 때, 몇 칸을 돌렸든 불이 함께 켜진 자리의 수가 같다면 불을 켠 자리는 차이집합입니다. 불을 켤 자리를 $0$이 아닌 제곱의 자리로 잡으면 그렇게 됩니다.

까닭은 제곱 판정값의 표가 옮긴 자신과 언제나 똑같이 어긋난다는 데 있습니다. [[quadratic-character-autocorrelation|옮겨 곱한 합]]은 옮긴 거리와 관계없이 $-1$입니다. 남는 것은 $0$이 적힌 두 자리의 영향인데, $q$를 $4$로 나눈 나머지가 $3$이면 두 자리의 영향이 서로 지워지고, 나머지가 $1$이면 같은 쪽으로 겹칩니다. 그래서 앞의 경우에는 차이집합이 되고 뒤의 경우에는 되지 않습니다.

탁자 비유는 $q$가 소수일 때만 맞습니다. $q = 27$이면 체의 덧셈군은 한 원소를 거듭 더해 한 바퀴 도는 군이 아닙니다. 증명은 체의 덧셈과 곱셈만 쓰므로 이때에도 그대로 통합니다.

## 증명

:::idea
$c_S(u)$는 $x$와 $x + u$가 모두 $0$이 아닌 제곱인 $x$의 개수이다. 이것은 앞 항목에서 센 수이다.
:::

:::hint
$d - d' = u$이고 $d, d' \in S$인 쌍은 $d'$ 하나로 정해집니다. $d'$이 만족해야 하는 조건은 무엇입니까?
:::

:::proof
**(1).** 유한체의 제곱인 원소의 (1)에 의해 $|S| = \frac{q - 1}{2}$이다. $d - d' = u$인 $(d, d') \in S \times S$에 $x = d'$을 대응시키면, 이런 쌍은 $s_F(x) = 1$이고 $s_F(x + u) = 1$인 $x \in F$와 하나씩 짝지어진다. [[quadratic-character-autocorrelation|제곱 판정값을 옮겨 곱한 합]]의 (3)에서 $\alpha = \beta = 1$로 두면
$$
4c_S(u) = q - 3 - s_F(-u) - s_F(u)
$$
이다. $q \equiv 3 \pmod 4$이면 같은 항목의 (1)에 의해 $s_F(-u) = -s_F(u)$이므로 $4c_S(u) = q - 3$이다. $q \equiv 1 \pmod 4$이면 $s_F(-u) = s_F(u)$이므로 $4c_S(u) = q - 3 - 2s_F(u)$이고, $s_F(u)$가 $1$이면 $q - 5$, $-1$이면 $q - 1$이다.

**(2).** $k = \frac{q - 1}{2}$라 하자. $q \ge 7$이므로 $k \ge 3 > 1$이고 $k < q - 1$이다. (1)의 (i)에 의해 $0$이 아닌 모든 $u$에서 $c_S(u) = \frac{q - 3}{4}$이므로 $S$는 차이집합이다. $x \in F$에서 $s_F(-x) = -s_F(x)$이므로 $-S = \{x \in F : s_F(x) = -1\}$이고, 차이집합의 (3)에 의해 이것도 매개변수가 같은 차이집합이다.

**(3).** 전개의 (1)에 의해 $S$의 전개는 대칭 $2$-$(q, k, \lambda)$ 설계이다($\lambda = \frac{q - 3}{4}$). $F - S = -S \cup \{0\}$이고, 전개의 (2)에 의해 여설계는 이 집합의 전개이다. $k - \lambda = \frac{q + 1}{4} \ge 2$이므로 [[symmetric-design|대칭 설계]]의 (8)에 의해 여설계는 대칭 설계이고 매개변수는
$$
\begin{aligned}
q - k &= \frac{q + 1}{2}, \\
q - 2k + \lambda &= 1 + \frac{q - 3}{4} = \frac{q + 1}{4}
\end{aligned}
$$
이다.

**(4).** $q \ge 5$이고, 유한체의 제곱인 원소의 (1)에 의해 $F$에는 $0$이 아닌 제곱과 제곱이 아닌 원소가 모두 있다. (1)의 (ii)에 의해 두 원소에서 $c_S$의 값이 $1$만큼 다르므로, $0$이 아닌 모든 $u$에서 $c_S(u) = \lambda$인 정수 $\lambda$가 없다.

**(5).** [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (3)에 의해 $\operatorname{char} F = p$이고, [[characteristic-of-a-ring|환의 표수]]의 (6)에 의해 모든 $x \in F$에서 $p \cdot x = 0$이다. 따라서 $x$의 정수배는 $0 \cdot x, 1 \cdot x, \dots, (p - 1) \cdot x$ 가운데 하나이므로 $p$개 이하이다. $r \ge 2$이면 $p < p^r = q$이므로 $x$의 정수배로 $F$를 채울 수 없다.
:::

## 예시와 반례

:::example[소수인 q]
$0$이 아닌 제곱을 모으면 다음과 같습니다.

- $\mathbb{Z}_7$: $\{1, 2, 4\}$, $(7, 3, 1)$ 차이집합
- $\mathbb{Z}_{11}$: $\{1, 3, 4, 5, 9\}$, $(11, 5, 2)$ 차이집합
- $\mathbb{Z}_{19}$: $\{1, 4, 5, 6, 7, 9, 11, 16, 17\}$, $(19, 9, 4)$ 차이집합

둘째 것의 전개는 [[block-design-examples|블록 설계의 예]]의 (5)에 있는 설계입니다.
:::

:::example[원소가 스물일곱인 체]
$27 = 3^3 \equiv 3 \pmod 4$이므로 원소가 $27$개인 체의 $0$이 아닌 제곱 $13$개는 $(27, 13, 6)$ 차이집합입니다. 이 체의 덧셈군에서는 모든 $x$가 $3 \cdot x = 0$을 만족하므로, 이것은 $\mathbb{Z}_{27}$의 차이집합이 아니라 다른 아벨군의 차이집합입니다.
:::

:::counterexample[원소가 열셋인 체]
$13 \equiv 1 \pmod 4$입니다. $\mathbb{Z}_{13}$의 $0$이 아닌 제곱은 $S = \{1, 3, 4, 9, 10, 12\}$입니다. 차 $1$은 $4 - 3$, $10 - 9$의 두 번 나오고, 차 $2$는 $3 - 1$, $12 - 10$, $1 - 12$의 세 번 나옵니다. $1$은 제곱이고 $2$는 제곱이 아니므로 (1)의 (ii)의 $\frac{13 - 5}{4} = 2$, $\frac{13 - 1}{4} = 3$과 맞습니다. 횟수가 다르므로 차이집합이 아닙니다.
:::

:::counterexample[체가 아닌 법 15의 정수]
$15 \equiv 3 \pmod 4$이지만 $\mathbb{Z}_{15}$는 체가 아닙니다. $0$이 아닌 제곱은 $1$, $4$, $6$, $9$, $10$의 다섯 개이고, $5 \cdot 4 = 20$은 $14$의 배수가 아니므로 [[difference-set|차이집합]]의 (2)에 의해 이 집합은 차이집합이 아닙니다.
:::

## 확인 질문

:::check[$q = 23$이면 페일리 차이집합의 매개변수는 무엇입니까?]
$23 \equiv 3 \pmod 4$이므로 $\left(23, \frac{22}{2}, \frac{20}{4}\right) = (23, 11, 5)$입니다. $11 \cdot 10 = 5 \cdot 22$로 차이집합의 (2)의 등식과 맞습니다.
:::

:::check[$q \equiv 3 \pmod 4$일 때 $0$이 아닌 모든 $u$에 대하여 $u$와 $-u$ 가운데 정확히 하나가 $S$에 속합니까?]
그렇습니다. $s_F(-u) = -s_F(u)$이므로 둘 가운데 하나만 제곱입니다. $q \equiv 1 \pmod 4$이면 둘 다 $S$에 속하거나 둘 다 속하지 않습니다.
:::
