---
title: 승수가 제자리에 두는 옮김
title_en: The Translate Fixed by All Multipliers
aliases: [승수가 고정하는 차이집합, 원소의 합이 0인 옮김, translate fixed by multipliers, normalized difference set]
kind: theorem
field: combinatorics
msc: ["05B10"]
level: undergrad
summary: k와 v가 서로소이면 차이집합을 옮긴 것 가운데 원소의 합이 0인 것이 꼭 하나 있고, 모든 승수가 그것을 제자리에 둔다. 그래서 그 차이집합은 승수 하나를 거듭 곱해 생기는 궤도 몇 개의 합집합이다. λ = 1이면 언제나 이 경우이다.
proof: full
requires: [set, subset, finite-set, number-of-elements-is-unique, injective-surjective-bijective, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, greatest-common-divisor, bezout-identity, prime-power-divisors, symmetric-group, orbits-of-a-permutation, partition, matrix-over-a-ring, group, number-groups, power-in-a-group, laws-of-exponents, order-divides-group-order, sum-over-a-finite-set-in-an-abelian-group, difference-set, first-multiplier-theorem]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절, 승수의 정의와 그 쓰임, p.2"
    checked: original
    note: "출처는 승수를 미리 알면 차이집합을 만들 때와 매개변수를 배제할 때 쓸 수 있다고 적는다. 이 항목은 그 쓰임의 바탕이 되는 사실을 증명한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 유한 [[group|아벨군]]이고 $D$가 $G$의 $(v, k, \lambda)$ [[difference-set|차이집합]]이며 $n = k - \lambda$라 하자. 승수는 [[first-multiplier-theorem|차이집합의 승수와 소수 승수 정리]]의 것이다. 이 항목에서 $A \subseteq G$의 원소의 합을 $\operatorname{s}(A) = \sum_{x \in A} x$로 쓴다.

**곱하기의 궤도.** $m$이 $\gcd(m, v) = 1$인 정수이면 $x$에 $m \cdot x$를 대응시키는 함수는 $G$의 치환이다. 이 치환의 [[orbits-of-a-permutation|궤도]]를 **$m$-궤도**라 한다. $x$의 $m$-궤도는 $\{m^i \cdot x : i \ge 0\}$이고, $m$-궤도 전체는 $G$를 분할한다.

다음이 성립한다.

1. (합이 $0$인 옮김) $\gcd(k, v) = 1$이면 $\operatorname{s}(D + g) = 0$인 $g \in G$가 정확히 하나 있다. 이 $g$에 대하여 $D_0 = D + g$로 쓴다.
2. (모든 승수가 제자리에 둔다) $\gcd(k, v) = 1$이면 $D$의 모든 승수 $m$에서 $mD_0 = D_0$이다.
3. (궤도의 합집합) $\gcd(k, v) = 1$이고 $m$이 $D$의 승수 하나이면, $D_0$은 서로 다른 $m$-궤도 몇 개의 합집합이다. 따라서 $k$는 서로 다른 $m$-궤도 몇 개의 원소의 개수의 합이다.
4. ($\lambda = 1$) $\lambda = 1$이면 $v = nk + 1$이고 $\gcd(k, v) = 1$이다. 이때 (1)–(3)을 언제나 쓸 수 있다.
:::

:::english
Let $G$ be a finite abelian group written additively, $D$ a $(v, k, \lambda)$ difference set in $G$, and $n = k - \lambda$. In this entry we write $\operatorname{s}(A) = \sum_{x \in A} x$ for the sum of the elements of $A \subseteq G$.

**Orbits of multiplication.** If $m$ is an integer with $\gcd(m, v) = 1$, the function sending $x$ to $m \cdot x$ is a permutation of $G$. The orbits of this permutation are called **$m$-orbits**. The $m$-orbit of $x$ is $\{m^i \cdot x : i \ge 0\}$, and the $m$-orbits partition $G$.

The following hold.

1. (The translate with sum $0$) If $\gcd(k, v) = 1$, there is exactly one $g \in G$ with $\operatorname{s}(D + g) = 0$. For this $g$ we write $D_0 = D + g$.
2. (Fixed by every multiplier) If $\gcd(k, v) = 1$, then $mD_0 = D_0$ for every multiplier $m$ of $D$.
3. (Union of orbits) If $\gcd(k, v) = 1$ and $m$ is one multiplier of $D$, then $D_0$ is a union of some distinct $m$-orbits. Hence $k$ is a sum of the sizes of some distinct $m$-orbits.
4. (The case $\lambda = 1$) If $\lambda = 1$, then $v = nk + 1$ and $\gcd(k, v) = 1$. In this case (1)–(3) always apply.
:::

## 직관

똑같이 생긴 의자 여러 개를 줄 맞춰 놓으려면 기준점을 하나 정해야 합니다. 무게중심을 원점에 맞추기로 하면 자리가 하나로 정해집니다. 차이집합을 옮긴 $v$개의 집합 가운데 하나를 고르는 방법도 같습니다. 원소의 합이 $0$인 것을 고르는 것입니다.

$g$만큼 옮기면 원소 $k$개가 저마다 $g$씩 커지므로 합은 $k \cdot g$만큼 커집니다. $\gcd(k, v) = 1$이면 $k$를 곱하는 것이 원소를 다시 늘어놓는 일이어서, 합을 $0$으로 만드는 $g$가 꼭 하나입니다.

이렇게 고른 $D_0$에 승수 $m$을 곱하면 옮긴 것이 되고, 합은 $m \cdot 0 = 0$ 그대로입니다. 합이 $0$인 옮김은 하나뿐이므로 $D_0$ 자신입니다. 승수가 원래의 $D$를 옮기는 만큼은 승수마다 다를 수 있지만, $D_0$은 모든 승수에 대해 한꺼번에 제자리에 있습니다.

그래서 $D_0$에 $x$가 들어 있으면 $m \cdot x$, $m^2 \cdot x$, …도 모두 들어 있습니다. 원소를 하나씩 고르는 대신 궤도를 통째로 고르게 되므로, 궤도가 클수록 살펴볼 경우가 줄어듭니다. 궤도의 크기를 더해 $k$를 만들 수 없으면 그런 차이집합은 없습니다.

## 증명

:::idea
$\operatorname{s}(D + g) = \operatorname{s}(D) + k \cdot g$이고, $\gcd(k, v) = 1$이면 $k$배가 전단사이다.
:::

:::hint
$mD_0 = D_0 + h$라 쓰고 양쪽의 원소의 합을 비교하세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. "합의 ($i$)"는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 ($i$)이고, 배수의 계산은 [[laws-of-exponents|지수법칙]]의 (6)이다.

**곱하기의 궤도.** $\gcd(m, v) = 1$이라 하자. [[bezout-identity|베주 항등식]]에 의해 $am + bv = 1$인 정수 $a$, $b$가 있고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $v \cdot x = 0$이다. 따라서 $x = a \cdot (m \cdot x) = m \cdot (a \cdot x)$이고, $x$에 $m \cdot x$를 대응시키는 함수 $\mu_m$은 전단사이다. $\mu_m$을 $i$번 거듭한 것은 $x$에 $m^i \cdot x$를 대응시킨다. $G$는 유한집합이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (5)와 (6)의 (ii)에 의해 $x$의 궤도는 $\{m^i \cdot x : i \ge 0\}$이고, 같은 항목의 (2)에 의해 궤도 전체는 $G$의 [[partition|분할]]이다.

**(1)의 증명.** 합의 (3)과 (4)에 의해 $\operatorname{s}(D + g) = \sum_{d \in D}(d + g) = \operatorname{s}(D) + k \cdot g$이다. $\gcd(k, v) = 1$이므로 $\mu_k$는 전단사이고, $k \cdot g = -\operatorname{s}(D)$인 $g$가 정확히 하나 있다.

**(2)의 증명.** $m$이 $D$의 승수라 하자. 차이집합의 승수와 소수 승수 정리의 (2)에 의해 $m$은 $D_0$의 승수이므로 $mD_0 = D_0 + h$인 $h \in G$가 있다. $\mu_m$은 단사인 준동형이므로 합의 (3)과 (5)의 (i)에 의해 $\operatorname{s}(mD_0) = m \cdot \operatorname{s}(D_0) = 0$이다. 한편 $\operatorname{s}(D_0 + h) = \operatorname{s}(D_0) + k \cdot h = k \cdot h$이다. 따라서 $k \cdot h = 0 = k \cdot 0$이고, $\mu_k$가 단사이므로 $h = 0$이다.

**(3)의 증명.** (2)에 의해 $x \in D_0$이면 $m \cdot x \in D_0$이고, 되풀이하면 $0$ 이상인 모든 정수 $i$에서 $m^i \cdot x \in D_0$이다. 곧 $D_0$은 자신의 원소의 $m$-궤도를 모두 담고, 따라서 그 궤도들의 합집합이다. 서로 다른 궤도는 서로소이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1을 되풀이해 쓰면 둘째 문장을 얻는다.

**(4)의 증명.** 차이집합의 (2)에서 $k(k - 1) = v - 1$이고 $n = k - 1$이므로 $v = nk + 1$이다. $k$와 $v$의 공약수는 $v - nk = 1$을 나눈다.
:::

## 예시와 반례

:::example[ℤ₇에서 합이 0인 옮김]
$\mathbb{Z}_7$의 $(7, 3, 1)$ 차이집합 $D = \{0, 1, 3\}$에서 $\operatorname{s}(D) = 4$입니다. $4 + 3 \cdot g = 0$인 $g$는 $1$이므로 $D_0 = \{1, 2, 4\}$입니다. $2$는 승수이고, $2$-궤도는 $\{0\}$, $\{1, 2, 4\}$, $\{3, 6, 5\}$입니다. $D_0$은 그 가운데 하나입니다. 처음의 $D$는 $2D = \{0, 2, 6\} \ne D$이므로 궤도의 합집합이 아닙니다.
:::

:::example[열세 점에서 찾기]
$\mathbb{Z}_{13}$에 $(13, 4, 1)$ 차이집합이 있다면 어떤 모양일까요? $n = 3$이므로 $3$이 승수이고, $3$-궤도는 다음과 같습니다.

$$
\begin{gathered}
\{0\},\quad \{1, 3, 9\},\quad \{2, 6, 5\}, \\
\{4, 12, 10\},\quad \{7, 8, 11\}
\end{gathered}
$$

$4 = 1 + 3$으로만 쓸 수 있으므로 $D_0$은 $\{0\}$과 원소가 세 개인 궤도 하나의 합집합입니다. 원소가 네 개인 부분집합은 $715$개이지만 살펴볼 것은 네 개입니다. 그 가운데 $\{0, 1, 3, 9\}$는 실제로 차이집합입니다.
:::

:::counterexample[$\gcd(k, v) = 1$을 빼면]
$\mathbb{Z}_2^4$([[matrix-over-a-ring|환 위의 행렬]]의 (1)의 덧셈군)의 $(16, 6, 2)$ 차이집합 $D$에서는 $\gcd(6, 16) = 2$입니다. 모든 $g$에서 $6 \cdot g = 0$이므로 $\operatorname{s}(D + g) = \operatorname{s}(D)$입니다. 옮긴 열여섯 개의 합이 모두 같아서, 합으로는 하나를 골라낼 수 없습니다.
:::

## 확인 질문

:::check[$D_0$이 모든 승수에 대해 제자리에 있다면, $0 \in D_0$인지는 무엇으로 알 수 있습니까?]
$\{0\}$은 언제나 혼자서 궤도를 이룹니다. 승수 하나 $m$의 나머지 궤도의 크기로 $k$를 만들 수 있는지, $k - 1$을 만들 수 있는지를 보면 됩니다. $\mathbb{Z}_{13}$의 예에서는 나머지 궤도의 크기가 모두 $3$이고 $k = 4$이므로 $0 \in D_0$입니다. 두 가지가 다 가능하면 궤도의 크기만으로는 정해지지 않습니다.
:::

:::check[$(11, 5, 2)$ 차이집합에도 (1)–(3)을 쓸 수 있습니까?]
쓸 수 있습니다. $\lambda = 1$은 아니지만 $\gcd(5, 11) = 1$입니다. $n = 3$이고 $3 \nmid 11$, $3 > 2$이므로 $3$이 승수입니다. $3$-궤도는 $\{0\}$, $\{1, 3, 9, 5, 4\}$, $\{2, 6, 7, 10, 8\}$이므로 $D_0$은 뒤의 둘 가운데 하나입니다.
:::
