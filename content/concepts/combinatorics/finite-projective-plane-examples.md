---
title: 유한 사영평면의 예
title_en: Examples of Finite Projective Planes
aliases: [차 집합으로 만드는 유한 사영평면, 유한체 위의 사영평면, 작은 위수의 유한 사영평면, projective plane over a finite field]
kind: proposition
field: combinatorics
msc: ["05B25", "51E15", "05B10"]
level: undergrad
summary: 법 v의 정수에서 0이 아닌 원소가 차로 꼭 한 번씩 나오는 집합을 옮기거나, 유한체 위의 3차원 공간의 1차원과 2차원 부분공간을 점과 직선으로 하여 유한 사영평면을 만든다. 소수의 거듭제곱인 위수마다 하나씩 있고, 22 이하의 위수를 있는 것, 없는 것, 이 두 결과로는 알 수 없는 것으로 나눈다.
proof: full
requires: [finite-set, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, image-of-finite-set, integers-modulo-n, double-counting, counting-by-fibres, prime-number, prime-power-divisors, congruence-modulo-n, field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, number-of-elements-of-finite-vector-space, existence-and-uniqueness-of-finite-fields, sum-of-two-squares-for-primes, finite-projective-plane, bruck-ryser-theorem]
sources:
  - ref: mathlib4-projective-planes
    loc: "이름공간 ofField, Configuration.lean:471–529 (결합 479–480, ProjectivePlane 인스턴스 516–527)"
    checked: original
    note: "출처는 체 K 의 3차원 공간의 1차원 부분공간을 점으로, 같은 집합을 직선으로도 쓰고 두 벡터의 성분끼리의 곱의 합이 0 이라는 것으로 결합을 정하며, 외적으로 교점과 직선을 만든다. (3)은 직선을 2차원 부분공간으로 두고 원소의 개수를 세어 증명한다."
  - ref: bright-et-al-lam-problem
    loc: "초록과 1절, p.1–2. 2.2절, p.2"
    checked: original
    note: "소수의 거듭제곱인 위수마다 사영평면이 있다는 (3)의 결론을 증명 없이 적는다. 소수의 거듭제곱이 아닌 위수와 위수 10 에 관한 문장은 '소수의 거듭제곱이 아닌 위수에 관하여 출처가 적는 것'의 근거이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절 The Bruck-Ryser Theorem, Theorem 31 뒤의 문단, p.18"
    checked: original
    note: "브루크–라이저 정리가 막는 위수의 목록이 6, 14, 21, 22, 30 으로 시작한다. (4)의 (ii)에 해당한다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절의 Example 1.1, p.7; Example 1.3, p.8; Remark 1.1, p.8–9. 1.4절의 Problem 1.6, p.24"
    checked: original
    note: "Example 1.3 은 유한체 위의 벡터공간의 1차원 부분공간을 점으로, 2차원 부분공간을 블록으로 하고, 점의 개수와 블록의 크기 q + 1 을 적은 뒤 서로 다른 두 1차원 부분공간이 2차원 부분공간 하나를 만든다는 것으로 두 점의 조건을 얻는다. 3차원일 때가 (3)이고 증명의 길도 같다. Example 1.1 의 블록 일곱 개는 점의 번호를 1씩 줄이면 (2)의 (i)의 D 를 한 칸씩 옮긴 것이다. Remark 1.1 은 소수의 거듭제곱인 위수마다 평면이 있다는 것, 다른 위수에는 없으리라는 추측이 풀리지 않았다는 것, 위수 10 의 컴퓨터 탐색, 12 는 어느 쪽으로도 증명되지 않았다는 것을 적는다. (4)의 (iii)에 놓인 수에 관한 말이고, Problem 1.6 이 같은 것을 물음으로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"위수 $n$인 유한 사영평면"은 [[finite-projective-plane|유한 사영평면]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $\mathbb{Z}_v$와 그 원소 $[a]$, 덧셈은 [[integers-modulo-n|법 n의 정수]]의 것이고, $P, Q \in \mathbb{Z}_v$에 대하여 $P - Q$는 $P$에 $Q$의 덧셈의 역원을 더한 것이다. "두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 것이다. 다음이 성립한다.

1. (차가 한 번씩 나오는 집합) $n \ge 2$가 자연수이고 $v = n^2 + n + 1$이라 하자. $D \subseteq \mathbb{Z}_v$가 원소를 $n + 1$개 갖고, $[0]$이 아닌 모든 $g \in \mathbb{Z}_v$마다 $g = s - t$인 $s, t \in D$의 쌍 $(s, t)$가 정확히 하나 있다고 하자. $i \in \mathbb{Z}_v$마다 $D + i = \{s + i : s \in D\}$라 하면, $(\mathbb{Z}_v, \{D + i : i \in \mathbb{Z}_v\})$는 위수 $n$인 유한 사영평면이다.
2. (작은 예) 다음 $D$는 (1)의 조건을 만족한다. 따라서 위수 $2$, $3$, $4$인 유한 사영평면이 있다.
   - (i) $n = 2$, $v = 7$, $D = \{[0], [1], [3]\}$
   - (ii) $n = 3$, $v = 13$, $D = \{[0], [1], [3], [9]\}$
   - (iii) $n = 4$, $v = 21$, $D = \{[0], [1], [4], [14], [16]\}$
3. (유한체에서 얻는 평면) $F$가 원소가 $q$개인 [[field|체]]라 하자. [[vector-space-over-a-field|벡터공간]] $F^3$의 $1$차원 부분공간 전체의 집합을 $X$라 하고, $F^3$의 $2$차원 부분공간 $W$마다 $X_W = \{P \in X : P \subseteq W\}$라 하자. $\mathcal{L}$이 이런 $X_W$ 전체의 집합이면 $(X, \mathcal{L})$은 위수 $q$인 유한 사영평면이다. 따라서 $p$가 [[prime-number|소수]]이고 $r$이 자연수이면 위수 $p^r$인 유한 사영평면이 있다.
4. ($22$ 이하의 위수) $2 \le n \le 22$라 하자.
   - (i) $n$이 $2$, $3$, $4$, $5$, $7$, $8$, $9$, $11$, $13$, $16$, $17$, $19$ 가운데 하나이면 위수 $n$인 유한 사영평면이 있다.
   - (ii) $n$이 $6$, $14$, $21$, $22$ 가운데 하나이면 위수 $n$인 유한 사영평면은 없다.
   - (iii) 나머지 $10$, $12$, $15$, $18$, $20$은 소수의 거듭제곱이 아니고, $4$로 나눈 나머지가 $0$이나 $3$이거나 두 제곱수의 합이다. 곧 (3)도 [[bruck-ryser-theorem|브루크–라이저 정리]]도 이 위수에 관해서는 아무것도 말하지 않는다.
:::

:::english
For $P, Q \in \mathbb{Z}_v$, $P - Q$ denotes the sum of $P$ and the additive inverse of $Q$. The following hold.

1. (Sets in which each difference occurs once) Let $n \ge 2$ be a natural number and $v = n^2 + n + 1$. Suppose that $D \subseteq \mathbb{Z}_v$ has $n + 1$ elements and that for every $g \in \mathbb{Z}_v$ other than $[0]$ there is exactly one pair $(s, t)$ with $s, t \in D$ and $g = s - t$. Put $D + i = \{s + i : s \in D\}$ for $i \in \mathbb{Z}_v$. Then $(\mathbb{Z}_v, \{D + i : i \in \mathbb{Z}_v\})$ is a finite projective plane of order $n$.
2. (Small examples) The following sets $D$ satisfy the condition in (1). Hence there are finite projective planes of orders $2$, $3$ and $4$.
   - (i) $n = 2$, $v = 7$, $D = \{[0], [1], [3]\}$
   - (ii) $n = 3$, $v = 13$, $D = \{[0], [1], [3], [9]\}$
   - (iii) $n = 4$, $v = 21$, $D = \{[0], [1], [4], [14], [16]\}$
3. (Planes from finite fields) Let $F$ be a field with $q$ elements. Let $X$ be the set of all one-dimensional subspaces of the vector space $F^3$, and for each two-dimensional subspace $W$ of $F^3$ put $X_W = \{P \in X : P \subseteq W\}$. If $\mathcal{L}$ is the set of all these $X_W$, then $(X, \mathcal{L})$ is a finite projective plane of order $q$. Hence, if $p$ is a prime and $r$ is a natural number, there is a finite projective plane of order $p^r$.
4. (Orders up to $22$) Let $2 \le n \le 22$.
   - (i) If $n$ is one of $2$, $3$, $4$, $5$, $7$, $8$, $9$, $11$, $13$, $16$, $17$, $19$, then there is a finite projective plane of order $n$.
   - (ii) If $n$ is one of $6$, $14$, $21$, $22$, then there is no finite projective plane of order $n$.
   - (iii) The remaining numbers $10$, $12$, $15$, $18$, $20$ are not prime powers, and each of them leaves remainder $0$ or $3$ on division by $4$ or is a sum of two squares. That is, neither (3) nor the Bruck–Ryser theorem says anything about these orders.
:::

## 직관

(1)은 집합 하나를 돌려 가며 평면 전체를 만드는 방법입니다. $\mathbb{Z}_7$을 원 위에 같은 간격으로 놓인 일곱 점으로 그리고 $[0]$, $[1]$, $[3]$에 표시를 합니다. 이 무늬를 한 칸씩 돌리면 직선 일곱 개가 나옵니다. 서로 다른 두 점이 몇 칸 떨어져 있든, 그 간격이 무늬 안에 꼭 한 번 나타나므로 두 점을 함께 덮는 위치도 꼭 하나입니다.

(3)은 원점을 지나는 직선을 점으로, 원점을 지나는 평면을 직선으로 부르는 방법입니다. 원점을 지나는 서로 다른 두 직선은 평면 하나에 함께 놓입니다. 원점을 지나는 서로 다른 두 평면은 원점에서 이미 만나므로 평행할 수 없고, 교집합이 직선입니다. 스칼라가 유한 개인 체이면 이런 직선도 유한 개입니다.

(3)은 소수의 거듭제곱인 위수를 모두 채우고, 브루크–라이저 정리는 몇 위수를 막습니다. (4)는 두 결과를 작은 수에서 겹쳐 본 표입니다. 두 결과 사이에 아무 말도 듣지 못하는 수가 남습니다.

## 증명

:::idea
(1)에서는 두 점 $x$, $y$를 함께 품는 $D + i$를 찾는 일이 차 $x - y$를 $D$의 두 원소의 차로 쓰는 일과 같다. (3)에서는 $0$이 아닌 벡터를 그것이 만드는 $1$차원 부분공간마다 나누어 센다.
:::

:::hint
$x \in D + i$이고 $y \in D + i$이면 $x = s + i$, $y = t + i$인 $s, t \in D$가 있습니다. $s - t$는 무엇입니까?
:::

:::hint
$F^3$에서 $0$이 아닌 벡터는 $q^3 - 1$개이고, $1$차원 부분공간 하나에는 그런 벡터가 $q - 1$개 있습니다.
:::

:::proof
**(1)의 증명.** [[finite-projective-plane|유한 사영평면]]의 정의의 세 조건을 확인한다. 법 n의 정수의 (1)에 의해 $|\mathbb{Z}_v| = v$이므로 (가)가 성립한다. $s$에 $s + i$를 대응시키는 함수 $D \to D + i$는 전단사이므로 $|D + i| = n + 1$이고 (나)가 성립한다. (다)를 보이자. $x, y \in \mathbb{Z}_v$이고 $x \ne y$라 하자. $x - y \ne [0]$이므로 $x - y = s - t$인 $s, t \in D$의 쌍이 정확히 하나 있다. $i = x - s$라 하면 $x = s + i$이고 $y = x - (s - t) = t + i$이므로 $D + i$는 $x$와 $y$를 품는다. 거꾸로 $j \in \mathbb{Z}_v$이고 $D + j$가 $x$와 $y$를 품으면, $x = s' + j$, $y = t' + j$인 $s', t' \in D$가 있고 $s' - t' = x - y$이다. 쌍이 하나뿐이므로 $s' = s$이고 $j = x - s = i$이다. 따라서 $x$와 $y$를 품는 직선은 $D + i$ 하나이다.

**(2)의 증명.** $D$에서 서로 다른 두 원소의 쌍 $(s, t)$는 $(n + 1)n = v - 1$개이고, $[0]$이 아닌 $\mathbb{Z}_v$의 원소도 $v - 1$개이다. $s = t$이면 $s - t = [0]$이다. 그러므로 서로 다른 두 원소의 차로 $[0]$이 아닌 원소가 모두 나오는 것을 보이면, 유한집합의 상의 2에 의해 꼭 한 번씩 나온다. $a > b$인 두 수의 차 $a - b$와 $v - (a - b)$를 차례로 적는다.

- (i) $1$, $3$, $2$와 $6$, $4$, $5$이다. $1$부터 $6$까지 모두 있다.
- (ii) $1$, $3$, $9$, $2$, $8$, $6$과 $12$, $10$, $4$, $11$, $5$, $7$이다. $1$부터 $12$까지 모두 있다.
- (iii) $1$, $4$, $14$, $16$, $3$, $13$, $15$, $10$, $12$, $2$와 $20$, $17$, $7$, $5$, $18$, $8$, $6$, $11$, $9$, $19$이다. $1$부터 $20$까지 모두 있다.

(1)을 쓴다.

**(3)의 증명.** 체에는 $0 \ne 1$이므로 $q \ge 2$이다. $V$가 $F^3$의 $d$차원 부분공간이고 $d \ge 1$이라 하자. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (3)에 의해 $|V| = q^d$이다. $V$에 포함되는 $1$차원 부분공간 전체의 집합을 $X_V$로 쓴다. $V = F^3$이면 $X_V = X$이고([[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $d = 3$), $V = W$가 $2$차원이면 진술의 $X_W$이다.

$h(a) = \operatorname{span}_F(a)$인 함수 $h : V - \{0\} \to X_V$를 생각하자. $0$이 아닌 벡터 $a$ 하나로 된 열은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)에 의해 일차독립이므로 $\operatorname{span}_F(a)$는 $1$차원이고, 같은 항목의 (2)의 (ii)에 의해 $V$에 포함된다. $P \in X_V$ 위의 $h$의 섬유는 $P - \{0\}$이다. $a \in P$이고 $a \ne 0$이면 $\operatorname{span}_F(a) \subseteq P$이고 두 부분공간의 차원이 같으므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 $\operatorname{span}_F(a) = P$이고, 거꾸로 $\operatorname{span}_F(a) = P$이면 $a \in P$이기 때문이다. $|P| = q$이므로 섬유는 원소가 $q - 1$개이고, $q - 1 \ge 1$이므로 $h$는 전사이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $X_V$는 유한집합이고, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해
$$
q^d - 1 = |X_V| \cdot (q - 1)
$$
이다. $q^3 - 1 = (q^2 + q + 1)(q - 1)$이고 $q^2 - 1 = (q + 1)(q - 1)$이므로 $|X| = q^2 + q + 1$이고, $2$차원인 $W$마다 $|X_W| = q + 1$이다. (가)와 (나)가 성립한다.

(다)를 보이자. $P, Q \in X$이고 $P \ne Q$라 하자. $P \cap Q$에 $0$이 아닌 $a$가 있으면 앞 문단에 의해 $P = \operatorname{span}_F(a) = Q$이므로, $P \cap Q = \{0\}$이다. [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (iii)에 의해 $P + Q$는 $2$차원이고, $X_{P+Q}$는 $P$와 $Q$를 원소로 갖는다. $W$가 $2$차원이고 $P, Q \in X_W$이면 그 (2)에 의해 $P + Q \subseteq W$이고, 차원이 같으므로 $W = P + Q$이다. 따라서 $P$와 $Q$를 원소로 갖는 $\mathcal{L}$의 원소는 $X_{P+Q}$ 하나이다.

$p$가 소수이고 $r$이 자연수이면 [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $p^r$개인 체가 있다.

**(4)의 증명.** (i) 적은 수는 모두 [[prime-power-divisors|소수의 거듭제곱]]이다. $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $16 = 2^4$이고 나머지는 소수이다. (3)을 쓴다. (ii) $6 = 2 \cdot 3$, $14 = 2 \cdot 7$, $22 = 2 \cdot 11$에 브루크–라이저 정리의 (3)을 쓴다. $21 = 3 \cdot 7 \equiv 1 \pmod 4$이고 $21$에서 $3$의 지수는 $1$이므로 그 (2)를 쓴다. (iii) $10 = 2 \cdot 5$, $12 = 2^2 \cdot 3$, $15 = 3 \cdot 5$, $18 = 2 \cdot 3^2$, $20 = 2^2 \cdot 5$는 서로 다른 두 소수로 나누어떨어지므로 소수의 거듭제곱이 아니다. $10 = 1^2 + 3^2$이고 $18 = 3^2 + 3^2$이며, $12$와 $20$을 $4$로 나눈 나머지는 $0$, $15$를 $4$로 나눈 나머지는 $3$이다.
:::

## 예시와 반례

:::example[원소가 두 개인 체에서 얻는 평면]
$F$의 원소가 $0$, $1$뿐이면 $1$차원 부분공간에는 $0$이 아닌 벡터가 하나씩 있습니다. 그래서 점은 $F^3$의 $0$이 아닌 벡터 일곱 개와 하나씩 짝지어집니다. $2$차원 부분공간에는 $0$이 아닌 벡터가 세 개 있고, 서로 다른 두 벡터 $a$, $b$를 품으면 셋째 벡터는 $a + b$입니다. 예를 들어 $(1, 0, 0)$과 $(0, 1, 1)$이 주는 두 점을 지나는 직선에는 $(1, 1, 1)$이 주는 점이 더 있습니다.
:::

:::example[법 13에서 두 점을 지나는 직선 찾기]
(2)의 (ii)에서 점 $[2]$와 $[7]$을 지나는 직선을 찾아봅시다. $[7] - [2] = [5]$이고, $D$의 두 원소의 차가 $[5]$인 쌍은 $[1] - [9] = [-8] = [5]$ 하나입니다. $i = [7] - [1] = [6]$이고 직선은 $D + [6] = \{[6], [7], [9], [2]\}$입니다.
:::

:::counterexample[법 7에서 이웃한 세 원소]
$\mathbb{Z}_7$에서 $D = \{[0], [1], [2]\}$로 잡으면 차 $[1]$이 $[1] - [0]$과 $[2] - [1]$로 두 번 나오고 차 $[3]$은 나오지 않습니다. 이때 $D$와 $D + [1] = \{[1], [2], [3]\}$은 서로 다른데 점 $[1]$과 $[2]$를 함께 품습니다. 또 $[0]$과 $[3]$을 함께 품는 $D + i$는 없습니다.
:::

:::remark[소수의 거듭제곱이 아닌 위수에 관하여 출처가 적는 것]
2020년에 공개된 Bright 등의 논문은 소수의 거듭제곱이 아닌 위수의 사영평면이 하나도 알려지지 않았고, 위수는 소수의 거듭제곱이어야 한다는 추측이 있다고 적습니다. 위수 $10$에 대해서는 1989년에 Lam, Thiel, Swiercz 가 한 컴퓨터 탐색과 2011년의 독립된 검증이 그런 평면을 찾지 못했다고 적고, 논문 자신도 다른 종류의 프로그램으로 그런 평면이 없다는 계산 기록을 만들었습니다. 논문은 이 결과가 컴퓨터로 확인된 형식 증명이 없는 앞선 결과들에 기댄다는 것도 밝힙니다. 이 사이트는 위수 $10$에 관한 이 계산을 증명하거나 확인하지 않았으므로 (4)의 (iii)에 $10$을 그대로 둡니다.
:::

## 확인 질문

:::check[위수 $4$인 평면을 (3)으로 만들 때 $\mathbb{Z}_4$를 써도 됩니까?]
안 됩니다. $\mathbb{Z}_4$에서는 $[2] \cdot [2] = [0]$이므로 $[2]$에 곱셈의 역원이 없고 $\mathbb{Z}_4$는 체가 아닙니다. (3)에는 원소가 네 개인 체가 필요하고, 그런 체는 $4 = 2^2$이므로 있습니다. 점은 $4^2 + 4 + 1 = 21$개입니다.
:::

:::check[$\mathbb{Z}_{43}$에는 원소가 $7$개이고 $[0]$이 아닌 원소가 차로 꼭 한 번씩 나오는 부분집합이 있습니까?]
없습니다. $43 = 6^2 + 6 + 1$이므로 그런 집합이 있으면 (1)에 의해 위수 $6$인 유한 사영평면이 있는데, 이것은 (4)의 (ii)와 어긋납니다. 부분집합을 하나도 살펴보지 않고 얻는 결론입니다.
:::
