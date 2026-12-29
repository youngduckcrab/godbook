---
title: 세 항 등차수열이 없는 집합
title_en: Sets without Three-Term Arithmetic Progressions
aliases: [3항 등차수열이 없는 집합, 캡 집합, progression-free set, Salem–Spencer set, cap set, ThreeAPFree]
kind: definition
field: combinatorics
msc: ["11B25", "05D05", "11B30"]
level: undergrad
summary: 아벨군의 부분집합 안에서 x + y = 2z 인 원소가 x = y = z 인 것뿐일 때 그 집합에 세 항 등차수열이 없다고 한다. 1 부터 N 까지의 정수와 유한 아벨군에서 그런 집합의 가장 큰 크기를 정하고, 옮기기와 단조성, 작은 N 에서의 값을 증명한다.
requires: [group, number-groups, power-in-a-group, subgroup, sumset, group-homomorphism, group-isomorphism, injective-surjective-bijective, image-and-preimage, external-direct-product, integers-modulo-n, van-der-waerden-theorem, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, well-ordering-principle]
sources:
  - ref: mathlib4-additive-combinatorics
    loc: "Mathlib/Combinatorics/Additive/AP/Three/Defs.lean:73 (ThreeGPFree), 84 (ThreeGPFree.mono), 263 (mulRothNumber), 407 (rothNumberNat), 429 (rothNumberNat_add_le)"
    checked: original
    note: "곱셈 표기에서 a·c = b·b 이면 a = b 라는 조건으로 등비수열이 없는 집합을 정하고 덧셈 표기로 옮긴다. 0 부터 n − 1 까지의 자연수의 부분집합에 대한 가장 큰 크기를 rothNumberNat 으로 둔다. 이 항목은 1 부터 N 까지를 쓰고, 조건을 x = y = z 로 적는다."
  - ref: green-finite-field-models
    loc: "4. Roth's Theorem and the iteration method, Problem 1.1 과 그 다음 문단들, p. 6; Conjecture 4.3 앞뒤, p. 8"
    checked: original
    note: "1 부터 N 까지의 정수에서 가장 큰 크기를 r₃(N) 으로 쓰고, 2-비틀림이 없는 군 G 에 대해서도 같은 수를 r₃(G) 로 정하는 것이 자연스럽다고 적는다. 이 항목은 같은 수에 다른 기호를 쓴다."
  - ref: ellenberg-gijswijt-cap-sets
    loc: "서론, p. 1"
    checked: original
    note: "아벨군 G 의 부분집합 가운데 세 항 등차수열이 없는 것의 최대 크기를 r₃(G) 로 쓰고, 세 원소의 체 위의 공간에서 가장 큰 것을 찾는 문제를 cap problem 이라 부른다."
  - ref: zhang-roth-type-theorems
    loc: "3.1. Early Motivation, 식 (1)과 Definition 3.3, p. 3"
    checked: original
    note: "세 항 등차수열을 방정식 x + y − 2z = 0 으로 적고, 1 부터 N 까지에서의 최댓값을 N 으로 나눈 비를 r_k(N) 으로 둔다. 이 항목은 나누지 않은 크기를 쓴다."
  - ref: bajnok-additive-combinatorics-menu
    loc: "Appetizers 의 cap-set 을 다루는 대목, pp. 66–68"
    checked: original
    note: "세 원소의 체 위의 공간에서 서로 다른 세 원소의 합이 0 이 되지 않는 집합을 다룬다. 2차원에서 (0,0), (0,1), (1,0), (1,1) 을 가장 큰 예로 들고 이것이 원소가 넷인 cap-set 이라고 적는데, 예시 '(ℤ₃)² 의 캡 집합'과 같은 집합이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 덧셈 표기로 쓰는 [[group|아벨군]]이라 하자. 정수배 $2 \cdot x = x + x$는 [[power-in-a-group|군의 거듭제곱]]의 (4), $x + A$와 $-A$는 [[sumset|덧셈집합]], 상 $\varphi(A)$는 [[image-and-preimage|상과 역상]], $(\mathbb{Z}_3)^n$은 [[external-direct-product|직곱]]의 것이다.

**정의.** $A \subseteq G$라 하자. $x, y, z \in A$이고 $x + y = 2 \cdot z$인 순서쌍 $(x, y, z)$를 $A$ 안의 **$x + y = 2 \cdot z$의 해**라 하고, $x = y = z$인 해를 **자명한 해**라 한다. $A$ 안의 $x + y = 2 \cdot z$의 해가 모두 자명할 때 $A$를 **세 항 등차수열이 없는 집합**(three-term progression free set)이라 한다. $G = (\mathbb{Z}_3)^n$일 때에는 **캡 집합**(cap set)이라고도 한다.

**가장 큰 크기.** 공집합에는 세 항 등차수열이 없다. $G$가 유한군이면 세 항 등차수열이 없는 $A \subseteq G$의 원소의 개수 $|A|$ 가운데 가장 큰 것을 $\mathrm{r}_{\mathrm{AP}}(G)$로 쓴다. $N \ge 0$이 정수이면 $\mathbb{Z}$에서 세 항 등차수열이 없는 $A \subseteq \{1, \dots, N\}$의 원소의 개수 가운데 가장 큰 것을 $\mathrm{r}_{\mathrm{AP}}(N)$으로 쓴다.

다음이 성립한다. (1)과 (5)에서는 $0$이 아닌 모든 $g \in G$에서 $2 \cdot g \ne 0$이라고 가정한다. $\mathbb{Z}$와 원소의 개수가 홀수인 군은 이 조건을 만족한다.

1. (해의 모양) $x, y, z \in G$이고 $x + y = 2 \cdot z$이면 $d = z - x$에 대하여 $(x, y, z) = (x,\ x + 2 \cdot d,\ x + d)$이다. $d = 0$이면 $x = y = z$이고, $d \ne 0$이면 $x$, $y$, $z$는 서로 다르다. $A \subseteq \mathbb{Z}$에 세 항 등차수열이 없는 것은 정확히 $A$가 어떤 길이 $3$의 [[van-der-waerden-theorem|등차수열]]의 항도 모두 포함하지는 않을 때이다.
2. (옮기기) $A \subseteq G$라 하자.
   - (i) $A$에 세 항 등차수열이 없고 $B \subseteq A$이면 $B$에도 없다.
   - (ii) $g \in G$라 하자. $A$에 세 항 등차수열이 없는 것은 정확히 $g + A$에 없을 때이고, 정확히 $-A$에 없을 때이다.
   - (iii) $\varphi : G \to G'$이 아벨군 사이의 단사인 [[group-homomorphism|군 준동형]]이면, $A$에 세 항 등차수열이 없는 것은 정확히 $\varphi(A)$에 없을 때이다.
   - (iv) $a$, $q$가 정수이고 $q \ge 1$이며 $B \subseteq \mathbb{Z}$이면, $B$에 세 항 등차수열이 없는 것은 정확히 $\{a + qj : j \in B\}$에 없을 때이다.
3. (정수 구간의 최댓값) $M$, $N$이 $0$ 이상인 정수라 하자.
   - (i) $\mathrm{r}_{\mathrm{AP}}(N) \le \mathrm{r}_{\mathrm{AP}}(N + 1) \le \mathrm{r}_{\mathrm{AP}}(N) + 1$이다. $N \ge 1$이면 $1 \le \mathrm{r}_{\mathrm{AP}}(N) \le N$이다.
   - (ii) $\mathrm{r}_{\mathrm{AP}}(M + N) \le \mathrm{r}_{\mathrm{AP}}(M) + \mathrm{r}_{\mathrm{AP}}(N)$이다.
   - (iii) $N \ge 1$이고 $P$가 항이 $N$개인 등차수열의 항 전체이며 $A \subseteq P$에 세 항 등차수열이 없으면 $|A| \le \mathrm{r}_{\mathrm{AP}}(N)$이다.
4. (유한군의 최댓값) $G$가 유한군이고 $H$가 $G$의 [[subgroup|부분군]]이며 $g \in G$라 하자. $A \subseteq G$에 세 항 등차수열이 없으면 $|A \cap (g + H)| \le \mathrm{r}_{\mathrm{AP}}(H)$이다. $G$와 $G'$이 [[group-isomorphism|동형]]인 유한 아벨군이면 $\mathrm{r}_{\mathrm{AP}}(G) = \mathrm{r}_{\mathrm{AP}}(G')$이다.
5. (해의 개수) $A \subseteq G$가 세 항 등차수열이 없는 유한집합이면 $A$ 안의 $x + y = 2 \cdot z$의 해는 꼭 $|A|$개이다.
6. (법 $3$) $n$이 자연수이고 $x, y, z \in (\mathbb{Z}_3)^n$이라 하자. $x + y = 2 \cdot z$인 것은 정확히 $x + y + z = 0$일 때이다. $0$이 아닌 모든 $g \in (\mathbb{Z}_3)^n$에서 $2 \cdot g = -g \ne 0$이다.
7. (작은 값) $\mathrm{r}_{\mathrm{AP}}(0) = 0$이고 $1 \le N \le 8$에서 다음과 같다.

   | $N$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
   |---|---|---|---|---|---|---|---|---|
   | $\mathrm{r}_{\mathrm{AP}}(N)$ | $1$ | $2$ | $2$ | $3$ | $4$ | $4$ | $4$ | $4$ |
:::

:::english
Let $G$ be an additively written abelian group.

**Definition.** Let $A \subseteq G$. A triple $(x, y, z)$ of elements of $A$ with $x + y = 2 \cdot z$ is called a **solution of $x + y = 2 \cdot z$ in $A$**; it is **trivial** if $x = y = z$. The set $A$ is **free of three-term progressions** if every solution in $A$ is trivial. In $(\mathbb{Z}_3)^n$ such a set is also called a **cap set**.

**Largest size.** The empty set is progression-free. For a finite group $G$ let $\mathrm{r}_{\mathrm{AP}}(G)$ be the largest value of $|A|$ over progression-free $A \subseteq G$. For an integer $N \ge 0$ let $\mathrm{r}_{\mathrm{AP}}(N)$ be the largest value of $|A|$ over $A \subseteq \{1, \dots, N\}$ that are progression-free in $\mathbb{Z}$.

The following hold. In (1) and (5) we assume $2 \cdot g \ne 0$ for every nonzero $g \in G$; this is true for $\mathbb{Z}$ and for groups with an odd number of elements.

1. (Shape of solutions) If $x, y, z \in G$ and $x + y = 2 \cdot z$, put $d = z - x$. Then $(x, y, z) = (x,\ x + 2 \cdot d,\ x + d)$. If $d = 0$ then $x = y = z$; if $d \ne 0$ then $x$, $y$, $z$ are pairwise distinct. A set $A \subseteq \mathbb{Z}$ is progression-free exactly when it does not contain all the terms of any arithmetic progression of length $3$.
2. (Transport) Let $A \subseteq G$.
   - (i) Subsets of progression-free sets are progression-free.
   - (ii) For $g \in G$, the sets $A$, $g + A$ and $-A$ are progression-free or not simultaneously.
   - (iii) If $\varphi : G \to G'$ is an injective homomorphism of abelian groups, then $A$ is progression-free exactly when $\varphi(A)$ is.
   - (iv) If $a$ and $q \ge 1$ are integers and $B \subseteq \mathbb{Z}$, then $B$ is progression-free exactly when $\{a + qj : j \in B\}$ is.
3. (Intervals of integers) Let $M, N \ge 0$ be integers.
   - (i) $\mathrm{r}_{\mathrm{AP}}(N) \le \mathrm{r}_{\mathrm{AP}}(N + 1) \le \mathrm{r}_{\mathrm{AP}}(N) + 1$, and $1 \le \mathrm{r}_{\mathrm{AP}}(N) \le N$ if $N \ge 1$.
   - (ii) $\mathrm{r}_{\mathrm{AP}}(M + N) \le \mathrm{r}_{\mathrm{AP}}(M) + \mathrm{r}_{\mathrm{AP}}(N)$.
   - (iii) If $N \ge 1$, $P$ is the set of terms of an arithmetic progression with $N$ terms, and $A \subseteq P$ is progression-free, then $|A| \le \mathrm{r}_{\mathrm{AP}}(N)$.
4. (Finite groups) Let $G$ be finite, $H$ a subgroup and $g \in G$. If $A \subseteq G$ is progression-free then $|A \cap (g + H)| \le \mathrm{r}_{\mathrm{AP}}(H)$. Isomorphic finite abelian groups have the same value of $\mathrm{r}_{\mathrm{AP}}$.
5. (Number of solutions) A finite progression-free set $A \subseteq G$ contains exactly $|A|$ solutions of $x + y = 2 \cdot z$.
6. (Modulo $3$) For $x, y, z \in (\mathbb{Z}_3)^n$ with $n \ge 1$, we have $x + y = 2 \cdot z$ exactly when $x + y + z = 0$. Moreover $2 \cdot g = -g \ne 0$ for every nonzero $g$.
7. (Small values) $\mathrm{r}_{\mathrm{AP}}(0) = 0$, and for $N = 1, 2, \dots, 8$ the values are $1, 2, 2, 3, 4, 4, 4, 4$.
:::

## 직관

세 수가 같은 간격으로 놓였다는 것은 가운데 수가 양 끝의 평균이라는 것입니다. 나눗셈을 피해 쓰면 양 끝의 합이 가운데의 두 배, 곧 $x + y = 2z$입니다. 이렇게 쓰면 순서가 없는 군에서도 같은 말을 할 수 있습니다.

이 방정식에는 늘 성립하는 해 $x = y = z$가 있습니다. 집합에서 이것을 몰아낼 수는 없으므로, 그 밖의 해가 없다는 것을 정의로 삼습니다. 두 배가 $0$이 되는 원소가 $0$뿐이면 자명하지 않은 해의 세 원소는 서로 다르고, 말 그대로 세 항의 등차수열이 됩니다.

이런 집합을 크게 만들려고 하면 원소 둘을 넣을 때마다 여러 자리가 막힙니다. $\{1, \dots, N\}$에서 얼마나 큰 집합이 가능한지를 나타내는 수가 $\mathrm{r}_{\mathrm{AP}}(N)$입니다. (3)의 (iii)은 이 수가 구간이 아니라 등차수열 위에서도 똑같이 통한다는 말입니다. 간격을 $1$로 줄여도 등차수열은 등차수열로 남기 때문입니다. 법 $3$의 정수로 이루어진 군에서는 $2 = -1$이어서 식이 $x + y + z = 0$으로 대칭이 되고, 세 원소 가운데 어느 것을 가운데로 보아도 됩니다.

## 증명

:::idea
(1)–(6)은 방정식 $x + y = 2 \cdot z$가 평행이동과 단사인 준동형에서 그대로 유지된다는 것을 확인하는 일이다. (7)의 위쪽 한계는 $\{1, \dots, 8\}$을 앞뒤 네 개씩으로 나누어 한쪽에 원소가 셋 있는 경우만 따진다.
:::

:::hint
$x = y$, $x = z$, $y = z$ 가운데 하나를 가정하고 $2 \cdot g \ne 0$이라는 조건을 써 본다.
:::

:::hint
$\{1, 2, 3, 4\}$에서 원소가 셋인 것은 $\{1, 2, 4\}$와 $\{1, 3, 4\}$뿐이다. 이 셋이 $5, 6, 7, 8$ 가운데 무엇을 막는지 본다.
:::

:::proof
**가정에 관하여.** $\mathbb{Z}$에서 $2g = 0$이면 $g = 0$이다. $|G| = 2m + 1$이고 $2 \cdot g = 0$이면 $|G| \cdot g = 0$이므로 $g = (2m + 1) \cdot g - m \cdot (2 \cdot g) = 0$이다. $G$가 유한군이거나 $A \subseteq \{1, \dots, N\}$이면 $|A|$가 될 수 있는 값은 $|G|$ 또는 $N$ 이하이고, 공집합이 있으므로 가장 큰 값이 있다([[well-ordering-principle|정렬 원리]]의 (4)).

**(1)** $z = x + d$이고 $y = 2 \cdot z - x = x + 2 \cdot d$이다. $d = 0$이면 셋은 같다. $d \ne 0$이면 가정에 의해 $2 \cdot d \ne 0$이므로 세 원소의 차 $z - x = d$, $y - z = d$, $y - x = 2 \cdot d$는 모두 $0$이 아니다. $A \subseteq \mathbb{Z}$라 하자. 자명하지 않은 해가 있으면 $x$와 $y$를 바꾸어도 해이므로 $d > 0$으로 잡을 수 있고, $x$, $x + d$, $x + 2d$는 첫 항이 $x$이고 공차가 $d$인 길이 $3$의 등차수열이다. 거꾸로 길이 $3$의 등차수열 $a, a + d, a + 2d$의 항이 모두 $A$에 있으면 $(a, a + 2d, a + d)$는 자명하지 않은 해이다.

**(2)** (i) $B$ 안의 해는 $A$ 안의 해이다. (iii) $\varphi$가 준동형이고 단사이므로, $x, y, z \in A$에서 $\varphi(x) + \varphi(y) = 2 \cdot \varphi(z)$인 것은 $\varphi(x + y) = \varphi(2 \cdot z)$, 곧 $x + y = 2 \cdot z$인 것과 같다. 또 $\varphi(x) = \varphi(y) = \varphi(z)$인 것은 $x = y = z$인 것과 같다. (ii) $x + y = 2 \cdot z$인 것은 $(g + x) + (g + y) = 2 \cdot (g + z)$인 것과 같고, $(-x) + (-y) = 2 \cdot (-z)$인 것과도 같다. (iv) $j$에 $qj$를 대응시키는 함수는 $\mathbb{Z}$에서 $\mathbb{Z}$로의 단사인 준동형이다. (iii)과 (ii)를 차례로 쓴다.

**(3)** (i) $\{1, \dots, N\}$의 부분집합은 $\{1, \dots, N + 1\}$의 부분집합이므로 첫 부등식이 성립한다. $A \subseteq \{1, \dots, N + 1\}$에 세 항 등차수열이 없으면 $A - \{N + 1\}$에도 없으므로 $|A| \le \mathrm{r}_{\mathrm{AP}}(N) + 1$이다. $N \ge 1$이면 $\{1\}$에 세 항 등차수열이 없다. (ii) $A \subseteq \{1, \dots, M + N\}$에 세 항 등차수열이 없다고 하자. $A$의 원소 가운데 $M$ 이하인 것 전체에는 세 항 등차수열이 없고, $M$보다 큰 것 전체에서 $M$을 뺀 집합도 (2)에 의해 그렇다. 두 집합은 $\{1, \dots, M\}$과 $\{1, \dots, N\}$에 들어 있다. (iii) $P = \{a + qj : 1 \le j \le N\}$, $q \ge 1$로 쓰면 $B = \{j : a + qj \in A\} \subseteq \{1, \dots, N\}$에는 (2)의 (iv)에 의해 세 항 등차수열이 없고 $|B| = |A|$이다.

**(4)** $A \cap (g + H)$에는 세 항 등차수열이 없고, 이것을 $-g$만큼 옮긴 집합은 $H$의 부분집합이다. (2)의 (ii)와 [[sumset|덧셈집합]]의 (3)의 (iii)에 의해 첫 주장이 나온다. 동형사상과 그 역함수에 (2)의 (iii)을 쓰면 둘째 주장이 나온다.

**(5)** 해는 $a \in A$마다 $(a, a, a)$ 하나씩이다.

**(6)** 모든 $g \in (\mathbb{Z}_3)^n$에서 $3 \cdot g = 0$이므로 $2 \cdot g = -g$이고, $g \ne 0$이면 $-g \ne 0$이다. $x + y = 2 \cdot z = -z$인 것은 $x + y + z = 0$인 것과 같다.

**(7)** $\mathrm{r}_{\mathrm{AP}}(0) = 0$, $\mathrm{r}_{\mathrm{AP}}(1) = 1$, $\mathrm{r}_{\mathrm{AP}}(2) = 2$는 분명하다. $\{1, 2, 3\}$은 등차수열이므로 $\mathrm{r}_{\mathrm{AP}}(3) = 2$이다. $\{1, 2, 4\}$에는 세 항 등차수열이 없고 $\{1, 2, 3, 4\}$에는 있으므로 $\mathrm{r}_{\mathrm{AP}}(4) = 3$이다. $\{1, 2, 4, 5\}$에서 두 원소의 합이 짝수인 것은 $1 + 5 = 6$과 $2 + 4 = 6$뿐이고 그 절반 $3$이 없으므로 $\mathrm{r}_{\mathrm{AP}}(5) \ge 4$이다.

이제 $\mathrm{r}_{\mathrm{AP}}(8) \le 4$를 보이면 (3)의 (i)에 의해 나머지 값이 모두 $4$이다. $A \subseteq \{1, \dots, 8\}$에 세 항 등차수열이 없고 $|A| \ge 5$라 하자. $\{1, 2, 3, 4\}$와 $\{5, 6, 7, 8\}$ 가운데 하나에 $A$의 원소가 $3$개 이상 있다. $A$를 $\{9 - a : a \in A\}$로 바꾸어도 가정이 유지되므로((2)의 (ii)) 앞쪽이 그렇다고 하자. $\{1, 2, 3\}$과 $\{2, 3, 4\}$는 등차수열이므로 $A \cap \{1, 2, 3, 4\}$는 $\{1, 2, 4\}$이거나 $\{1, 3, 4\}$이다.

- $\{1, 2, 4\}$일 때: $2, 4, 6$과 $1, 4, 7$이 등차수열이므로 $6$과 $7$은 $A$에 없다. $2, 5, 8$이 등차수열이므로 $5$와 $8$ 가운데 많아야 하나가 $A$에 있다.
- $\{1, 3, 4\}$일 때: $3, 4, 5$와 $1, 4, 7$이 등차수열이므로 $5$와 $7$은 $A$에 없다. $4, 6, 8$이 등차수열이므로 $6$과 $8$ 가운데 많아야 하나가 $A$에 있다.

어느 경우에나 $|A| \le 4$이므로 모순이다.
:::

## 예시와 반례

:::example[2의 거듭제곱]
$\{1, 2, 4, 8, \dots\}$에는 세 항 등차수열이 없습니다. $a < b$일 때 $2^a + 2^b = 2^a(1 + 2^{b - a})$이고 괄호 안은 $1$보다 큰 홀수이므로 이 합은 $2$의 거듭제곱이 아닙니다. 그러니 $2 \cdot 2^c = 2^{c+1}$과 같을 수 없습니다. 다만 이 집합은 $\{1, \dots, N\}$에서 원소가 아주 적습니다. $N = 16$이면 $5$개입니다.
:::

:::example[3진법에 2가 나오지 않는 수]
$1 + \sum_{i=1}^{m} x_i 3^{i-1}$에서 $x_i$가 모두 $0$이나 $1$인 수를 모읍시다. $m = 3$이면
$$
\{1, 2, 4, 5, 10, 11, 13, 14\}
$$
입니다. $x + y = 2z$를 $1$씩 뺀 수의 자릿수로 비교하면 양쪽의 자릿수가 모두 $0$, $1$, $2$ 가운데 하나여서 받아올림이 없고, 자리마다 $x_i + y_i = 2z_i$입니다. $z_i = 0$이면 $x_i = y_i = 0$, $z_i = 1$이면 $x_i = y_i = 1$이므로 $x = y = z$입니다. 따라서 $\mathrm{r}_{\mathrm{AP}}(14) \ge 8$입니다. 일반적으로 이 집합은 원소가 $2^m$개이고 가장 큰 원소가 $\frac{3^m + 1}{2}$입니다.
:::

:::example[(ℤ₃)² 의 캡 집합]
$(\mathbb{Z}_3)^2$에서 $A = \{(0,0), (0,1), (1,0), (1,1)\}$이라 합시다($[0]$, $[1]$을 $0$, $1$로 적었습니다). 각 성분이 $0$이나 $1$인 세 원소의 합이 $0$이 되려면 성분마다 세 값의 합이 $0$이나 $3$이어야 하므로 세 값이 같습니다. 그래서 $A$는 캡 집합입니다. 여기에 $(2, 2)$를 넣으면 $(0,0) + (1,1) + (2,2) = 0$이 되어 더는 캡 집합이 아닙니다.
:::

:::counterexample[두 배가 0 이 되는 원소가 있는 군]
$G = \mathbb{Z}_4$에서 $A = \{[0], [2]\}$라 합시다. $[0] + [0] = [0] = 2 \cdot [2]$이므로 $([0], [0], [2])$는 자명하지 않은 해인데 앞의 두 성분이 같습니다. $2 \cdot [2] = [0]$이어서 (1)의 가정이 깨진 것입니다. 모든 원소의 두 배가 $0$인 $(\mathbb{Z}_2)^n$에서는 $x = y$이고 $z$가 다른 원소이면 언제나 해가 되므로, 세 항 등차수열이 없는 집합은 원소가 하나 이하인 것뿐입니다.
:::

## 역사와 맥락

$\{1, \dots, N\}$에서 세 항 등차수열이 없는 집합이 얼마나 클 수 있는지는 에르되시와 투란이 1936년에 처음 물었습니다(Green의 글 4절). 같은 글은 $(\mathbb{Z}_3)^n$에서의 물음을, 정수에서의 물음을 다루는 방법들이 단순한 꼴로 나타나는 모형으로 소개합니다.

## 확인 질문

:::check[$\{1, 3, 4, 6\}$에는 세 항 등차수열이 있나요?]
없습니다. 합이 짝수인 서로 다른 두 원소는 $1, 3$과 $4, 6$이고 그 절반은 $2$와 $5$인데 둘 다 집합에 없습니다. $\{1, 2, 4, 5\}$와 함께 크기가 $4$인 또 하나의 예입니다.
:::

:::check[$A$에 세 항 등차수열이 없으면 $A + A$의 원소는 적어도 몇 개일까요?]
정수의 집합에서 $A$가 공집합이 아니면 $2|A| - 1$개 이상입니다. 이것은 세 항 등차수열이 없다는 조건과 상관없이 성립합니다. 조건이 더해 주는 정보는 두 배 $2a$들에 관한 것입니다. $2a$를 서로 다른 두 원소의 합으로 쓸 수 없으므로, $2a$ 꼴의 $|A|$개는 $x \ne y$인 합 $x + y$들과 겹치지 않습니다.
:::
