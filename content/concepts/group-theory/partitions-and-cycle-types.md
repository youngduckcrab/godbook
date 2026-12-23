---
title: 순환형의 분할
title_en: Partitions and cycle types
aliases: [순환형과 수의 분할, 대칭군의 켤레류의 개수, 켤레류의 개수와 분할의 개수, cycle type as a partition, number of conjugacy classes of the symmetric group]
kind: theorem
field: group-theory
msc: ["20B30", "05A17"]
level: undergrad
summary: 유한집합의 치환에 궤도의 크기를 큰 것부터 적은 수의 분할을 대응시킨다. 두 치환이 켤레인 것은 이 분할이 같을 때이고 모든 분할이 나오므로, 대칭군 Sₙ 의 켤레류의 개수는 n 의 분할의 개수와 같다. 부호와 서로소인 순환치환의 곱도 이 분할로 읽는다.
requires: [finite-set, number-of-elements-is-unique, injective-surjective-bijective, inverse-function, function-composition, integer-partition, symmetric-group, cycle-permutation, support-of-a-permutation, orbits-of-a-permutation, transposition-changes-orbit-count, cycle-type-of-a-permutation, conjugacy-class, conjugacy-classes-of-symmetric-group, parity-of-a-permutation, sign-of-a-permutation, finite-product-in-a-group, partition, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, prime-power-divisors, well-ordering-principle, even-and-odd, prime-number]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "3.9.2. Symmetric groups, Definition 3.9.6 (p.92), Examples 3.9.7–3.9.8 (pp.92–93), Theorem 3.9.9 (pp.93–94), Corollary 3.9.10 (pp.94–95)"
    checked: original
    note: "출처는 순환형(cycle type)을 처음부터 궤도의 크기를 큰 것부터 적은 분할로 정의한다(Definition 3.9.6). 이 사이트에서 순환형은 궤도의 크기마다 그 개수를 적은 함수이므로, 여기서는 그 함수가 정하는 분할에 따로 이름을 붙였다. (2)는 Theorem 3.9.9 이고 이 사이트에서는 치환의 순환형에 관한 앞의 정리에서 바로 나온다. (3)은 Corollary 3.9.10 의 (a)–(c)이다. 예시 '분할 $(3, 3, 2, 1)$에서 치환 만들기'는 Corollary 3.9.10 (a)의 증명(p.95)이 X 를 크기 λ₁, λ₂, … 인 토막으로 나누어 토막마다 순환치환을 잡는 것과 같은 발상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.13 Proof of Theorem 4.36 (p.60)"
    checked: original
    note: "출처는 'the number of partitions equals the number of conjugacy classes in Sn' 을 증명 없이 쓴다. (3)의 개수에 관한 문장이다."
  - ref: judson-abstract-algebra
    loc: "14.2절 The Class Equation, Example 14.14 (p.171); 6.5절 Exercises, 연습문제 15 (p.79)"
    checked: original
    note: "출처는 S_n 의 켤레류의 개수가 n 을 양의 정수의 합으로 나누는 방법의 수라고 설명하고 S₃ 의 경우를 적는다. (3)의 개수에 관한 문장이다. 6.5절 연습문제 15 는 순환 분해에 나오는 순환의 길이를 순서 없이 늘어놓은 것을 'cycle structure' 라 하고, 그것이 같은 것과 켤레인 것이 같은 조건임을 보이라고 한다. (2)에 해당한다."
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.5. Cauchy product, Hall inner product, self-duality, 각주 129 (p.64)"
    checked: original
    note: "각주는 순환형을 궤도의 길이를 큰 것부터 적은 목록, 곧 |X| 의 분할로 정의한다. 이 항목의 λ(σ) 와 같다. S_n 의 두 치환의 순환형이 같은 것과 켤레인 것이 같은 조건이라는 (2)도 알려진 사실로 적는다. 다른 저자들은 작은 것부터 적거나 multiset 으로 다룬다는 말도 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$X$가 [[finite-set|유한집합]]이고 $n = |X|$라 하자. $X = \emptyset$, $n = 0$이어도 된다. $S_X$와 그 곱(합성), 항등치환 $i_X$, $S_n$은 [[symmetric-group|대칭군]], 순환치환과 그 길이는 [[cycle-permutation|순환치환]], 서로소는 [[support-of-a-permutation|치환의 받침]], 궤도 전체의 집합 $\operatorname{Orb}(\sigma)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]], 순환형과 $\operatorname{Orb}_k(\sigma)$는 [[cycle-type-of-a-permutation|치환의 순환형]], 켤레와 켤레류 $\operatorname{cl}(\sigma)$는 [[conjugacy-class|켤레류]], 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 수의 분할, 항, 길이 $\ell(\lambda)$, 값이 $k$인 항의 개수 $m_k(\lambda)$, 합성열을 크기순으로 놓은 분할은 [[integer-partition|수의 분할과 합성열]]의 것이다.

$\sigma \in S_X$에 대하여, 모든 자연수 $k$에서
$$
m_k(\lambda(\sigma)) = |\operatorname{Orb}_k(\sigma)|
$$
인 $n$의 분할 $\lambda(\sigma)$가 정확히 하나 있다. $\lambda(\sigma)$를 $\sigma$의 **순환형의 분할**(cycle type of $\sigma$ as a partition)이라 한다. 순환형은 궤도의 크기마다 그 개수를 적은 함수이고, $\lambda(\sigma)$는 같은 자료를 분할로 적은 것이다. 원소가 하나인 궤도는 값이 $1$인 항이 된다.

다음이 성립한다. 아래에서 $\sigma, \tau \in S_X$이다.

1. (궤도의 크기를 큰 것부터) $\ell(\lambda(\sigma)) = |\operatorname{Orb}(\sigma)|$이다. $\ell = \ell(\lambda(\sigma))$라 하면, $1 \le i \le \ell$인 모든 $i$에서 $|h(i)| = \lambda(\sigma)_i$인 [[injective-surjective-bijective|전단사]] $h : \{1, \dots, \ell\} \to \operatorname{Orb}(\sigma)$가 있다.
2. (켤레 판정) 다음 세 조건은 서로 동치이다.
   - (i) $\sigma$와 $\tau$는 $S_X$에서 켤레이다.
   - (ii) $\sigma$와 $\tau$는 순환형이 같다.
   - (iii) $\lambda(\sigma) = \lambda(\tau)$이다.
3. (모든 분할이 나온다) $n$의 모든 분할 $\lambda$에 대하여 $\lambda(\sigma) = \lambda$인 $\sigma \in S_X$가 있다. $\operatorname{cl}(\sigma)$에 $\lambda(\sigma)$를 대응시키는 것은 $S_X$의 켤레류 전체의 집합에서 $n$의 분할 전체의 집합으로 가는 전단사이다. 따라서 $S_X$의 켤레류의 개수는 $n$의 분할의 개수와 같다. 특히 $S_1$, $S_2$, $S_3$, $S_4$, $S_5$의 켤레류는 차례로 $1$, $2$, $3$, $5$, $7$개이다.
4. (부호) $\operatorname{sgn} \sigma = (-1)^{n - \ell(\lambda(\sigma))}$이다. $\operatorname{sgn} \sigma = 1$인 것은 정확히 $\lambda(\sigma)$의 항 가운데 짝수인 것의 개수가 짝수일 때이다.
5. (순환 분해에서 읽기) $r \ge 0$이 정수이고 $\gamma_1, \dots, \gamma_r$가 $S_X$의 순환치환의 열로서 서로 다른 자리의 두 항이 서로소이며 $\gamma_1 \cdots \gamma_r = \sigma$라 하자. $\gamma_i$의 길이를 $l_i$라 하면 $l_1 + \cdots + l_r \le n$이고, $\lambda(\sigma)$는 열 $l_1, \dots, l_r$ 뒤에 $1$을 $n - (l_1 + \cdots + l_r)$개 붙인 $n$의 합성열을 크기순으로 놓은 분할이다.

(4)의 거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다($(-1)^0 = 1$). 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1), [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z6), (Z7)을 쓰고, 짝수와 홀수에 관하여 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Let $X$ be a finite set and $n = |X|$; the case $X = \emptyset$, $n = 0$ is allowed. $S_X$ with its product (composition), the identity permutation $i_X$ and $S_n$ are as in the entry on symmetric groups; cycles and their lengths, disjointness, the set $\operatorname{Orb}(\sigma)$ of all orbits, the cycle type and $\operatorname{Orb}_k(\sigma)$, conjugacy and conjugacy classes $\operatorname{cl}(\sigma)$, and the sign $\operatorname{sgn}$ are those of their entries. Integer partitions, parts, the length $\ell(\lambda)$, the number $m_k(\lambda)$ of parts equal to $k$, and the partition obtained by sorting a weak composition are as in the entry on integer partitions.

For $\sigma \in S_X$ there is exactly one partition $\lambda(\sigma)$ of $n$ such that
$$
m_k(\lambda(\sigma)) = |\operatorname{Orb}_k(\sigma)|
$$
for every natural number $k$. We call $\lambda(\sigma)$ the **cycle type of $\sigma$ as a partition**. The cycle type is the function recording, for each size, the number of orbits of that size, and $\lambda(\sigma)$ is the same data written as a partition. An orbit with one element gives a part equal to $1$.

The following hold, where $\sigma, \tau \in S_X$.

1. (Sizes of orbits in decreasing order) $\ell(\lambda(\sigma)) = |\operatorname{Orb}(\sigma)|$. Writing $\ell = \ell(\lambda(\sigma))$, there is a bijection $h : \{1, \dots, \ell\} \to \operatorname{Orb}(\sigma)$ with $|h(i)| = \lambda(\sigma)_i$ for all $1 \le i \le \ell$.
2. (Conjugacy criterion) The following three conditions are equivalent.
   - (i) $\sigma$ and $\tau$ are conjugate in $S_X$.
   - (ii) $\sigma$ and $\tau$ have the same cycle type.
   - (iii) $\lambda(\sigma) = \lambda(\tau)$.
3. (Every partition occurs) For every partition $\lambda$ of $n$ there is $\sigma \in S_X$ with $\lambda(\sigma) = \lambda$. Sending $\operatorname{cl}(\sigma)$ to $\lambda(\sigma)$ is a bijection from the set of conjugacy classes of $S_X$ to the set of partitions of $n$. Hence the number of conjugacy classes of $S_X$ equals the number of partitions of $n$. In particular $S_1$, $S_2$, $S_3$, $S_4$, $S_5$ have $1$, $2$, $3$, $5$, $7$ conjugacy classes respectively.
4. (Sign) $\operatorname{sgn} \sigma = (-1)^{n - \ell(\lambda(\sigma))}$. We have $\operatorname{sgn} \sigma = 1$ exactly when the number of even parts of $\lambda(\sigma)$ is even.
5. (Reading it from a cycle decomposition) Let $r \ge 0$ be an integer and let $\gamma_1, \dots, \gamma_r$ be a sequence of cycles in $S_X$ such that any two terms in different places are disjoint and $\gamma_1 \cdots \gamma_r = \sigma$. If $l_i$ is the length of $\gamma_i$, then $l_1 + \cdots + l_r \le n$, and $\lambda(\sigma)$ is the partition obtained by sorting the weak composition of $n$ consisting of $l_1, \dots, l_r$ followed by $n - (l_1 + \cdots + l_r)$ terms equal to $1$.

The powers $(-1)^k$ in (4) are those of the entry on divisors of prime powers, with $(-1)^0 = 1$. In the proof we use, about computations and inequalities for integers, (Z1) of the entry on prime numbers and the rules of computation and (Z6), (Z7) accepted in the statement of the well-ordering principle, and, about even and odd integers, the facts accepted in the entry on even and odd numbers.
:::

## 직관

카드 $n$장을 섞는 방법 하나를 정하고 같은 방법으로 거듭 섞으면, 카드의 자리들은 몇 개의 무리로 나뉘어 각 무리 안에서만 돕니다. 무리의 크기를 큰 것부터 적은 것이 순환형의 분할입니다. 자리의 이름을 바꾸어 붙여도 무리의 크기는 그대로이고, 거꾸로 무리의 크기가 모두 같은 두 섞기는 자리의 이름만 다른 같은 섞기입니다. "이름만 바꾼다"가 군에서는 켤레입니다. 이 비유에서 움직이지 않는 자리는 눈에 띄지 않지만, 분할에는 크기 $1$인 무리로 반드시 적습니다. 그래야 항의 합이 $n$이 됩니다.

(3)이 이 강의의 출발점입니다. 유한군의 복소 기약 표현은 동형인 것을 하나로 셀 때 켤레류의 개수만큼 있습니다. 대칭군에서는 켤레류에 분할이라는 이름이 붙으므로, 기약 표현도 분할 하나마다 하나씩 만들 수 있으리라고 기대할 수 있습니다.

(4)의 $n - \ell$은 치환을 호환의 곱으로 쓸 때 드는 호환의 개수로 읽을 수 있습니다. 크기 $k$인 궤도 하나를 돌리는 데 호환 $k - 1$개가 들고, 그 합이 $n - \ell$입니다.

## 증명

:::idea
순환형은 $\sum_k k \cdot (\text{크기가 } k \text{인 궤도의 개수}) = n$인 자료이고, 수의 분할은 바로 그런 자료와 일대일로 대응한다. 모든 분할이 나온다는 것은 $X$의 원소를 한 줄로 세우고 $\lambda_1$개, $\lambda_2$개, …씩 끊어 각 토막을 돌리면 된다.
:::

:::hint
$X$를 궤도로 나누어 원소를 세면 어떤 등식이 나오는가?
:::

:::hint
(5)에서 길이가 $2$ 이상인 궤도의 개수는 순환치환의 길이에서 바로 읽힌다. 크기가 $1$인 궤도의 개수는 항의 합이 $n$이라는 데서 정해진다.
:::

:::proof
**$\lambda(\sigma)$가 정해지는 것.** [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $\operatorname{Orb}(\sigma)$는 $X$의 [[partition|분할]]이다. $X$의 원소를 그것이 속한 궤도로, 다시 궤도를 그 크기로 나누어 $1$을 더하면, [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8)과 (4)의 (iii)에 의해
$$
n = \sum_{O \in \operatorname{Orb}(\sigma)} |O| = \sum_{k=1}^{n} k\,|\operatorname{Orb}_k(\sigma)|
$$
이다. 궤도의 크기는 $1$ 이상 $n$ 이하이기 때문이다. 따라서 수의 분할과 합성열의 (4)의 (ii)에 의해 $1 \le k \le n$에서 $m_k(\lambda(\sigma)) = |\operatorname{Orb}_k(\sigma)|$인 $n$의 분할이 정확히 하나 있고, $k > n$이면 양쪽이 모두 $0$이다.

**(1)의 증명.** $r = |\operatorname{Orb}(\sigma)|$라 하고 전단사 $g : \{1, \dots, r\} \to \operatorname{Orb}(\sigma)$를 하나 정한다. $\alpha_i = |g(i)|$인 열 $\alpha$는 $n$의 합성열이고, 값이 $k$인 항은 $|\operatorname{Orb}_k(\sigma)|$개이므로 $\alpha$를 크기순으로 놓은 분할은 $\lambda(\sigma)$이다. 모든 $\alpha_i \ge 1$이므로 수의 분할과 합성열의 (5)에 의해 $\ell(\lambda(\sigma)) = r$이고, 모든 $i$에서 $\alpha_i = \lambda(\sigma)_{\theta(i)}$인 전단사 $\theta : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다. $h = g \circ \theta^{-1}$로 두면 $|h(j)| = \alpha_{\theta^{-1}(j)} = \lambda(\sigma)_j$이다.

**(2)의 증명.** (i)과 (ii)는 [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)에 의해 동치이다. 순환형이 같다는 것은 모든 $k$에서 $|\operatorname{Orb}_k(\sigma)| = |\operatorname{Orb}_k(\tau)|$, 곧 $m_k(\lambda(\sigma)) = m_k(\lambda(\tau))$라는 것이고, 이것은 수의 분할과 합성열의 (4)의 (ii)에 의해 $\lambda(\sigma) = \lambda(\tau)$와 동치이다.

**(5)의 증명.** 치환의 순환형의 (2)에 의해 $k \ge 2$이면 $l_i = k$인 $i$는 $|\operatorname{Orb}_k(\sigma)|$개이다. 순환치환의 길이는 $2$ 이상이므로 $\sum_{i=1}^{r} l_i = \sum_{k=2}^{n} k\,|\operatorname{Orb}_k(\sigma)| = n - |\operatorname{Orb}_1(\sigma)|$이다($n = 0$이면 $S_X = \{i_X\}$이고 $r = 0$이어서 모두 $0$이다). 따라서 $l_1 + \cdots + l_r \le n$이고, $n - (l_1 + \cdots + l_r) = |\operatorname{Orb}_1(\sigma)|$이다. 진술의 합성열은 모든 자연수 $k$에서 값이 $k$인 항을 $|\operatorname{Orb}_k(\sigma)|$개 가지므로, 크기순으로 놓으면 $\lambda(\sigma)$이다.

**(3)의 증명.** $\lambda$가 $n$의 분할이라 하자. 전단사 $x : \{1, \dots, n\} \to X$를 하나 정하고 $x_j = x(j)$로 쓴다. $1 \le i \le \ell(\lambda)$에 대하여 $b_i = \sum_{j=1}^{i-1} \lambda_j$로 두고 $I_i = \{j \in \mathbb{Z} : b_i < j \le b_i + \lambda_i\}$라 하자. $b_{i+1} = b_i + \lambda_i$이므로 $I_i$들은 $\{1, \dots, n\}$을 서로소인 조각으로 나눈다. $\lambda_i \ge 2$인 $i$는 앞에서부터 $r$개($r \ge 0$)이고, 그런 $i$마다
$$
\gamma_i = (x_{b_i + 1}\ \ x_{b_i + 2}\ \ \cdots\ \ x_{b_i + \lambda_i})
$$
로 둔다. $I_i$들이 서로소이므로 순환치환의 (6)에 의해 $\gamma_1, \dots, \gamma_r$는 둘씩 서로소이다. $\sigma = \gamma_1 \cdots \gamma_r$라 하면, (5)에 의해 $\lambda(\sigma)$는 $\lambda_1, \dots, \lambda_r$ 뒤에 $1$을 $n - (\lambda_1 + \cdots + \lambda_r)$개 붙인 것을 크기순으로 놓은 분할이다. $i > r$인 항 $\lambda_i$는 모두 $1$이므로 붙인 $1$의 개수는 $\ell(\lambda) - r$이고, 이 합성열은 $\lambda$ 자신이다. 따라서 $\lambda(\sigma) = \lambda$이다.

(2)에 의해 $\operatorname{cl}(\sigma) = \operatorname{cl}(\tau)$인 것은 정확히 $\lambda(\sigma) = \lambda(\tau)$일 때이다. 그러므로 $\operatorname{cl}(\sigma)$에 $\lambda(\sigma)$를 대응시키는 것은 잘 정해진 단사함수이고, 방금 보인 것에 의해 전사이다. $n = 1, \dots, 5$에서의 개수는 수의 분할과 합성열의 (6)이다.

**(4)의 증명.** 치환의 부호의 (2)에 의해 $\operatorname{sgn} \sigma = 1$인 것은 정확히 $n - |\operatorname{Orb}(\sigma)|$가 짝수일 때이고, (1)에 의해 이 수는 $n - \ell(\lambda(\sigma)) \ge 0$이다. $q \ge 0$이 정수이면 $(-1)^{2q} = ((-1)^2)^q = 1$이고 $(-1)^{2q+1} = -1$이므로 첫 등식이 성립한다. $\lambda = \lambda(\sigma)$, $\ell = \ell(\lambda)$라 하면 $n - \ell = \sum_{i=1}^{\ell} (\lambda_i - 1)$이다. $\lambda_i$가 홀수이면 $\lambda_i - 1 = 2q_i$, 짝수이면 $\lambda_i - 1 = 2q_i + 1$인 정수 $q_i$가 있다. 더하면 $n - \ell = 2\sum_{i=1}^{\ell} q_i + t$이고, $t$는 짝수인 항의 개수이다. 따라서 $n - \ell$이 짝수인 것은 정확히 $t$가 짝수일 때이다. $\square$
:::

## 예시와 반례

:::example[$S_7$의 치환 $(1\ 4\ 2)(3\ 6)$의 순환형의 분할]
$\sigma = (1\ 4\ 2)(3\ 6)$은 서로소인 두 순환치환의 곱이고 길이는 $3$과 $2$입니다. 남은 원소는 $5$와 $7$이므로 (5)에 의해 $\lambda(\sigma) = (3, 2, 1, 1)$입니다. 궤도로 세면 $\{1, 4, 2\}$, $\{3, 6\}$, $\{5\}$, $\{7\}$의 넷이고 $\ell(\lambda(\sigma)) = 4$입니다. (4)에 의해 $\operatorname{sgn} \sigma = (-1)^{7 - 4} = -1$이고, 짝수인 항이 $2$ 하나뿐이라는 것과 맞습니다. 같은 식 $(1\ 4\ 2)(3\ 6)$을 $S_6$의 원소로 읽으면 분할은 $(3, 2, 1)$입니다. 분할은 어느 집합의 치환인지에 따라 $1$의 개수가 달라집니다.
:::

:::example[분할 $(3, 3, 2, 1)$에서 치환 만들기]
(3)의 증명을 $X = \{1, \dots, 9\}$에서 그대로 따라 하면 $1$부터 $9$까지를 $3$개, $3$개, $2$개, $1$개로 끊어
$$
\sigma = (1\ 2\ 3)(4\ 5\ 6)(7\ 8)
$$
을 얻습니다. $9$는 고정점입니다.
:::

:::counterexample[서로소가 아닌 두 순환치환 $(1\ 2)$와 $(2\ 3)$의 곱]
(5)에서 순환치환들이 서로소라는 가정이 필요합니다. $S_4$에서 $\sigma = (1\ 2)(2\ 3)$은 길이가 $2$인 순환치환 둘의 곱이지만 $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$이므로 $\sigma = (1\ 2\ 3)$이고 순환형의 분할은 $(2, 2)$가 아니라 $(3, 1)$입니다.
:::

## 확인 질문

:::check[$S_8$에서 순환형의 분할이 $(4, 2, 2)$인 치환의 부호는 무엇인가?]
$n - \ell = 8 - 3 = 5$이므로 부호는 $-1$입니다. 짝수인 항이 $4$, $2$, $2$의 세 개로 홀수 개라는 것에서도 나옵니다.
:::

:::check[$S_4$의 켤레류마다 치환을 하나씩 적으면 어떻게 되는가?]
$4$의 분할 $(4)$, $(3, 1)$, $(2^2)$, $(2, 1^2)$, $(1^4)$에 차례로 $(1\ 2\ 3\ 4)$, $(1\ 2\ 3)$, $(1\ 2)(3\ 4)$, $(1\ 2)$, 항등치환을 잡을 수 있습니다. 켤레류는 이 다섯입니다.
:::
