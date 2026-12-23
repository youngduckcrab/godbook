---
title: 무르나간–나카야마 규칙
title_en: The Murnaghan–Nakayama Rule
aliases: [무르나간 나카야마 규칙, 대칭군의 지표의 점화식, Murnaghan–Nakayama rule, recursion for characters of symmetric groups]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 치환이 원소 r개인 궤도를 가지면, 대칭군의 기약 지표의 값은 그 궤도를 뺀 더 작은 대칭군의 기약 지표의 값들을 부호를 붙여 더한 것이다. 더할 항은 λ 의 번호 집합에서 수 하나를 r만큼 줄이는 방법과 짝지어지고, 부호는 뛰어넘은 수의 개수로 정해진다. r = 1 이면 분기 규칙의 지표 꼴이다.
requires: [finite-set, disjoint-union-count, prime-number, well-ordering-principle, prime-power-divisors, symmetric-group, orbits-of-a-permutation, cycle-type-of-a-permutation, conjugacy-class, integer-partition, partitions-and-cycle-types, young-diagram, sum-over-a-finite-set-in-an-abelian-group, character-of-a-representation, complex-field, specht-representation, specht-representation-examples, branching-rule-for-symmetric-groups, power-sums-and-permutation-characters, alternant-polynomials, power-sum-times-alternant, bialternant-formula, frobenius-character-formula]
proof: full
sources:
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "1. Introduction, Theorem 1.1, Example 1.2 과 그 뒤의 역사 설명 (pp. 1–2), References [7], [10], [11] (p. 21)"
    checked: original
    note: "Theorem 1.1 이 같은 규칙이다. 출처는 순환치환 하나와 나머지 수의 치환 π 의 곱에서의 값을, λ 에서 'border strip' 을 떼어 낸 분할 전체에 걸친 합으로 적고 부호의 지수를 띠가 놓인 행의 개수에서 1 을 뺀 수로 준다. 이 항목의 (1)은 같은 합을 번호 집합으로 적은 것이다. 출처의 증명은 표준 기저에 관한 순환치환의 행렬의 대각합을 세는 것이고, 이 항목은 프로베니우스 지표 공식에서 계수를 비교한다. 출처는 2쪽에서 프로베니우스 공식의 따름으로 얻는 증명이 가장 처음의 것이었다고 적는다. Example 1.2 는 S₁₂ 의 치환 하나에서 이 규칙을 되풀이해 쓴다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.17.10. An outlook on the Murnaghan–Nakayama rule, Definition 5.17.38 (p. 545), Theorem 5.17.40 과 그 뒤의 문단 (p. 546); 5.17.5. Quotients and direct sums, Example 5.17.21 (p. 522)"
    checked: original
    note: "출처는 기운 모양의 슈페히트 표현까지 다루며, 궤도를 하나씩 떼는 대신 모든 궤도의 크기를 내용으로 갖는 'rim hook tableau' 전체에 걸친 합으로 진술한다. (1)과 (5)를 궤도가 없어질 때까지 되풀이하면 곧은 모양에서의 그 합을 얻는다. 출처는 증명을 싣지 않고 다른 책을 가리키며, 여러 책의 되풀이하는 꼴의 규칙이 이 정리와 동치라고 적는다. Example 5.17.21 의 고정점의 개수에서 1 을 뺀 지표는 '$n \\ge 2$일 때 $\\lambda = (n - 1, 1)$에 이 규칙을 쓰면 고정점의 개수에서 1을 뺀 수가 나오나요?'에서 규칙으로 다시 얻는 값이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수, $\lambda$는 $n$의 [[integer-partition|분할]], $r$는 $1 \le r \le n$인 정수이다. $\chi^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]] $S^\lambda$의 지표이고, 그 값은 정수이다. $\sigma \in S_n$([[symmetric-group|대칭군]])이고 $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$이 $\sigma$의 [[orbits-of-a-permutation|궤도]]라 하자. $r < n$이면 $\sigma$를 $\{1, \dots, n - r\}$로 제한한 것은 $S_{n-r}$의 원소이고, 이것을 $\pi$로 쓴다. 정수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$N$은 $N \ge \ell(\lambda)$인 정수이고 $M = M_N(\lambda) = \{\lambda_i + N - i : 1 \le i \le N\}$은 $\lambda$의 길이 $N$인 [[bialternant-formula|번호 집합]]이다.
$$
\begin{aligned}
&E = \{m \in M : \\
&\qquad m \ge r,\ m - r \notin M\}
\end{aligned}
$$
으로 두고, $m \in E$마다
$$
\begin{aligned}
&t_m = \\
&\quad |\{x \in M : m - r < x < m\}|
\end{aligned}
$$
으로 둔다. $(M - \{m\}) \cup \{m - r\}$은 $0$ 이상인 정수 $N$개의 집합이므로, 이것을 길이 $N$인 번호 집합으로 갖는 수의 분할이 정확히 하나 있다(슈어 다항식의 행렬식 공식의 (1)). 그 분할을 $\lambda^{\langle m \rangle}$으로 쓴다. $\lambda^{\langle m \rangle}$은 $n - r$의 분할이다. $E$, $t_m$, $\lambda^{\langle m \rangle}$은 $r$와 $N$에 따라 정해지지만 기호에는 적지 않는다.

**$r = n$일 때의 약속.** $r = n$이면 $\lambda^{\langle m \rangle} = \emptyset$이다. 이때 $\pi$는 정하지 않고, $\chi^{\emptyset}(\pi)$라는 식은 $1$로 읽는다.

다음이 성립한다.

1. (무르나간–나카야마 규칙)
   $$
   \chi^\lambda(\sigma) = \sum_{m \in E} (-1)^{t_m}\, \chi^{\lambda^{\langle m \rangle}}(\pi)
   $$
   이다. $m \ne m'$이면 $\lambda^{\langle m \rangle} \ne \lambda^{\langle m' \rangle}$이다. 특히 $r = n$이면 $E$의 원소는 많아야 하나이다.
2. (줄일 수 없을 때) $E = \emptyset$이면 $\chi^\lambda(\sigma) = 0$이다.
3. ($N$에 무관함) $N$을 $N + 1$로 바꾸면 $E$는 $\{m + 1 : m \in E\}$로 바뀌고, $m + 1$이 주는 분할과 부호의 지수는 $N$에서 $m$이 준 $\lambda^{\langle m \rangle}$, $t_m$과 같다. 따라서 (1)의 합의 항들은 $N \ge \ell(\lambda)$인 $N$을 어떻게 잡아도 같다.
4. ($r = 1$) $n \ge 2$이고 $r = 1$이면, 모든 $m \in E$에서 $t_m = 0$이고, $\lambda^{\langle m \rangle}$($m \in E$)은 $\lambda$에서 [[young-diagram|떼어 낼 수 있는 칸]] $c$를 뗀 분할 $\lambda - c$ 전체이다. 이때 (1)은 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (4)와 같은 등식이다.
5. (다른 치환) $\tau \in S_n$이 원소가 $r$개인 궤도를 가지면, 위의 조건을 만족하면서 $\tau$와 켤레인 $\sigma \in S_n$이 있고 $\chi^\lambda(\tau) = \chi^\lambda(\sigma)$이다. $r < n$이면 $\pi$의 [[partitions-and-cycle-types|순환형의 분할]]은 $\tau$의 순환형의 분할에서 값이 $r$인 항 하나를 뺀 것이다.

거듭제곱 $(-1)^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $\sum_{m \in E}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다. 증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$, and $r$ an integer with $1 \le r \le n$. $\chi^\lambda$ is the character of the Specht representation $S^\lambda$; its values are integers. Let $\sigma \in S_n$, and suppose that $\{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$ is an orbit of $\sigma$. If $r < n$, the restriction of $\sigma$ to $\{1, \dots, n - r\}$ is an element of $S_{n-r}$, written $\pi$. Integers used in place of complex numbers follow the convention of (3) of the complex field.

$N$ is an integer with $N \ge \ell(\lambda)$, and $M = M_N(\lambda) = \{\lambda_i + N - i : 1 \le i \le N\}$ is the set of numbers of $\lambda$ of length $N$. Put $E = \{m \in M : m \ge r,\ m - r \notin M\}$, and for $m \in E$ put $t_m = |\{x \in M : m - r < x < m\}|$. Since $(M - \{m\}) \cup \{m - r\}$ is a set of $N$ nonnegative integers, exactly one partition has it as its set of numbers of length $N$ ((1) of the bialternant formula). Write $\lambda^{\langle m \rangle}$ for that partition. It is a partition of $n - r$. The objects $E$, $t_m$, $\lambda^{\langle m \rangle}$ depend on $r$ and $N$, which the notation does not record.

**Convention for $r = n$.** If $r = n$ then $\lambda^{\langle m \rangle} = \emptyset$. In this case $\pi$ is not defined, and the expression $\chi^{\emptyset}(\pi)$ is read as $1$.

The following hold.

1. (Murnaghan–Nakayama rule) $\chi^\lambda(\sigma) = \sum_{m \in E} (-1)^{t_m}\, \chi^{\lambda^{\langle m \rangle}}(\pi)$. If $m \ne m'$ then $\lambda^{\langle m \rangle} \ne \lambda^{\langle m' \rangle}$. In particular, if $r = n$ then $E$ has at most one element.
2. (Nothing to lower) If $E = \emptyset$ then $\chi^\lambda(\sigma) = 0$.
3. (Independence of $N$) Replacing $N$ by $N + 1$ changes $E$ to $\{m + 1 : m \in E\}$, and the partition and the sign exponent given by $m + 1$ equal the $\lambda^{\langle m \rangle}$ and $t_m$ given by $m$ for $N$. Hence the terms of the sum in (1) are the same for every choice of $N \ge \ell(\lambda)$.
4. ($r = 1$) If $n \ge 2$ and $r = 1$, then $t_m = 0$ for all $m \in E$, and the $\lambda^{\langle m \rangle}$ ($m \in E$) are exactly the partitions $\lambda - c$ obtained by removing a removable cell $c$ of $\lambda$. Then (1) is the same identity as (4) of the branching rule for symmetric groups.
5. (Other permutations) If $\tau \in S_n$ has an orbit with $r$ elements, there is a $\sigma \in S_n$ conjugate to $\tau$ satisfying the condition above, and $\chi^\lambda(\tau) = \chi^\lambda(\sigma)$. If $r < n$, the cycle type of $\pi$ as a partition is that of $\tau$ with one part equal to $r$ removed.

The powers $(-1)^k$ are those of the entry on divisors of a prime power, and $\sum_{m \in E}$ is the sum over a finite set with values in an abelian group. For computations and inequalities of integers the proof uses (Z1) and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

지표의 값을 다항식의 계수로 읽는 공식은 이미 있습니다. 다만 부정원이 많아지면 다항식을 펼치는 일이 큽니다. 이 규칙은 다항식을 없애고 정수의 집합 $M$ 하나만 남깁니다.

$M$의 수를 수직선 위에 놓인 구슬이라고 생각해 보세요. 원소가 $r$개인 궤도 하나를 떼는 것은 구슬 하나를 왼쪽으로 $r$칸 옮기는 것에 대응합니다. 옮긴 자리가 $0$보다 왼쪽이거나 이미 구슬이 있으면 그렇게 옮길 수 없습니다. 옮기면서 뛰어넘은 구슬이 짝수 개이면 $+$, 홀수 개이면 $-$입니다.

부호는 교대다항식에서 나옵니다. 교대다항식의 지수를 하나 바꾼 뒤 다시 크기순으로 놓으려면 뛰어넘은 구슬의 개수만큼 이웃한 것끼리 맞바꾸어야 하고, 한 번 맞바꿀 때마다 부호가 바뀝니다.

구슬이 몇 개인지는 중요하지 않습니다. 구슬을 하나 늘리면 원래의 구슬이 모두 한 칸씩 오른쪽으로 가고 $0$에 새 구슬이 놓입니다. 전에 왼쪽 끝 밖이라서 갈 수 없던 자리 하나가 이번에는 구슬이 있어서 갈 수 없는 자리가 됩니다.

되풀이하면 $n$이 줄어들고, 마지막에는 부호만 남습니다. 그래서 기약 지표의 값은 모두 $1$과 $-1$을 몇 번 더한 것으로 계산됩니다.

## 증명

:::idea
프로베니우스 지표 공식을 궤도 하나를 뗀 꼴로 쓰면, $\chi^\lambda(\sigma)$는 $\chi^\nu(\pi)$에 $\mathsf{p}_r \mathbf{a}_{M_N(\nu)}$의 계수 하나를 곱해 더한 것이다. 그 계수는 멱합과 교대다항식의 곱에서 알고 있다. $\nu$의 번호 하나를 $r$만큼 늘려 $M$이 되는 것과 $M$의 번호 하나를 $r$만큼 줄이는 것은 서로 거꾸로 가는 일이다.
:::

:::hint
$M_N(\nu)$의 원소 $m_0$을 $m_0 + r$로 바꾸었더니 $M$이 되었다고 하자. $m = m_0 + r$는 $E$에 속하는가?
:::

:::hint
$M_N(\nu)$와 $M$은 어느 두 수에서만 다른가? 그 두 수 사이에 있는 원소의 개수를 견주어 보아라.
:::

:::proof
$n \ge 1$이므로 $\ell(\lambda) \ge 1$이고 $N \ge 1$이다. $m \in E$일 때 $M_m = (M - \{m\}) \cup \{m - r\}$으로 쓴다. $m \in M$이고 $m - r \notin M$이며 $m - r \ge 0$이므로 $M_m$은 $0$ 이상인 정수 $N$개의 집합이다. $M_m$의 원소의 합은 $M$의 원소의 합보다 $r$만큼 작으므로 [[bialternant-formula|슈어 다항식의 행렬식 공식]]의 (1)에 의해 $|\lambda^{\langle m \rangle}| = n - r$이다. $r = n$이면 $0$의 분할은 $\emptyset$ 하나이므로 $\lambda^{\langle m \rangle} = \emptyset$이다.

**(1)의 증명.** $m, m' \in E$이고 $m \ne m'$이면 $m \in M_{m'}$이고 $m \notin M_m$이므로 $M_m \ne M_{m'}$이다. 따라서 $\lambda^{\langle m \rangle} \ne \lambda^{\langle m' \rangle}$이다. $r = n$이면 이 분할들은 모두 $\emptyset$이므로 $E$의 원소는 많아야 하나이다.

$l_i = \lambda_i + N - i$라 하고, $f \in \mathbb{Z}[X_1, \dots, X_N]$에서 $X_1^{\,l_1} \cdots X_N^{\,l_N}$의 계수를 [[frobenius-character-formula|프로베니우스 지표 공식]]에서처럼 $[\lambda]_N f$로 쓴다. $\nu$가 $\ell(\nu) \le N$인 $n - r$의 분할일 때
$$
c_\nu = [\lambda]_N \bigl( \mathsf{p}_r\, \mathbf{a}_{M_N(\nu)} \bigr)
$$
로 둔다. $\mathsf{p}_r$는 [[power-sums-and-permutation-characters|멱합]], $\mathbf{a}_{M_N(\nu)}$는 [[alternant-polynomials|교대다항식]]이다. 다음을 보인다.

> (가) $\nu = \lambda^{\langle m \rangle}$인 $m \in E$가 있으면 $c_\nu = (-1)^{t_m}$이고, 없으면 $c_\nu = 0$이다.

$M$의 원소를 작은 것부터 적으면 $l_N < \cdots < l_1$이다. 그러므로 [[power-sum-times-alternant|멱합과 교대다항식의 곱]]의 (2)를 그 항목의 $M$을 $M_N(\nu)$로, $M'$을 이 증명의 $M$으로 두고 쓸 수 있다. 그것에 따르면 $c_\nu$는 다음 조건 (나)를 만족하는 $m_0$이 있으면 $(-1)^{q}$이고 없으면 $0$이다. 여기서 $q = |\{x \in M_N(\nu) : m_0 < x < m_0 + r\}|$이다.

> (나) $m_0 \in M_N(\nu)$이고 $m_0 + r \notin M_N(\nu)$이며 $M = (M_N(\nu) - \{m_0\}) \cup \{m_0 + r\}$이다.

(나)를 만족하는 $m_0$이 있다고 하자. $m = m_0 + r$로 두면 $m \in M$이고 $m \ge r$이다. $m_0 \ne m_0 + r$이므로 $m - r = m_0 \notin M$이다. 따라서 $m \in E$이다. 또 $m_0 + r \notin M_N(\nu)$이므로 $M_m = (M - \{m\}) \cup \{m_0\} = M_N(\nu)$이고, $\nu = \lambda^{\langle m \rangle}$이다.

거꾸로 $m \in E$이고 $\nu = \lambda^{\langle m \rangle}$이라 하자. $m_0 = m - r$로 두면 $M_N(\nu) = M_m$이므로 $m_0 \in M_N(\nu)$이고 $m_0 + r = m \notin M_N(\nu)$이다. $m - r \notin M$이므로 $(M_m - \{m - r\}) \cup \{m\} = M$이다. 곧 (나)가 성립한다.

두 경우에 $M_N(\nu)$와 $M$은 $m - r$와 $m$에서만 다르므로, $m - r < x < m$인 $x$에 대하여 $x \in M_N(\nu)$인 것과 $x \in M$인 것은 같은 말이다. 따라서 $q = t_m$이다. 이로써 (가)가 성립한다.

$r < n$이면 프로베니우스 지표 공식의 (3)의 (i)에 의해 $\chi^\lambda(\sigma)$는 $\ell(\nu) \le N$인 $n - r$의 분할 $\nu$ 전체에 걸친 $c_\nu\, \chi^\nu(\pi)$의 합이다. (가)에 의해 $\lambda^{\langle m \rangle}$ 꼴이 아닌 $\nu$의 항은 $0$이고, 서로 다른 $m$은 서로 다른 분할을 준다. 그러므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)과 (3)에 의해 합은 $\sum_{m \in E} (-1)^{t_m} \chi^{\lambda^{\langle m \rangle}}(\pi)$이다.

$r = n$이면 같은 공식의 (3)의 (ii)에 의해 $\chi^\lambda(\sigma) = c_\emptyset$이다. $E = \{m\}$이면 $\lambda^{\langle m \rangle} = \emptyset$이므로 (가)에 의해 $c_\emptyset = (-1)^{t_m}$이고, $E = \emptyset$이면 $c_\emptyset = 0$이다. 약속에 따라 읽으면 이것이 (1)의 등식이다.

**(2)의 증명.** (1)의 오른쪽이 빈 합이다.

**(3)의 증명.** $\lambda_{N+1} = 0$이므로
$$
\begin{aligned}
&M_{N+1}(\lambda) \\
&\quad = \{x + 1 : x \in M\} \cup \{0\}
\end{aligned}
$$
이다. 이 집합을 $M^{+}$로, $M^{+}$에서 정한 $E$를 $E^{+}$로 쓴다. $m' \in E^{+}$이면 $m' - r \ge 0$이고 $m' - r \notin M^{+}$이다. $0 \in M^{+}$이므로 $m' - r \ge 1$이고 $m' \ne 0$이다. $m' = m + 1$로 쓰면 $m \in M$, $m - r \ge 0$이고 $m - r \notin M$이므로 $m \in E$이다. 거꾸로 $m \in E$이면 $m + 1 \in M^{+}$이고, $m + 1 - r \ge 1$이며 $m - r \notin M$이므로 $m + 1 - r \notin M^{+}$이다. 따라서 $E^{+} = \{m + 1 : m \in E\}$이다.

$m \in E$라 하자. $m + 1 - r < y < m + 1$이고 $y \in M^{+}$이면 $y \ge 2$이므로 $y = x + 1$, $x \in M$, $m - r < x < m$이다. 거꾸로 이런 $x$는 그런 $y$를 준다. 따라서 부호의 지수는 $t_m$으로 같다. $\mu = \lambda^{\langle m \rangle}$이라 하면 $\ell(\mu) \le N$이므로
$$
\begin{aligned}
&M_{N+1}(\mu) \\
&\quad = \{x + 1 : x \in M_m\} \cup \{0\} \\
&\quad = (M^{+} - \{m + 1\}) \\
&\qquad \cup \{m + 1 - r\}
\end{aligned}
$$
이다. 곧 $m + 1$이 주는 분할은 $\mu$이다. $N$에서 시작하여 하나씩 늘려 가면, 두 $N$의 항들은 언제나 같다.

**(4)의 증명.** $m \in E$이면 $m - 1 < x < m$인 정수 $x$가 없으므로 $t_m = 0$이다. $1 \le i \le N$이라 하자. $l_i \in E$인 것은 $l_i \ge 1$이고 $l_i - 1 \notin M$이라는 것이다. $i < N$이면 $l_i > l_{i+1} \ge 0$이므로 $l_i \ge 1$이고, $l_i - 1 \in M$인 것은 정확히 $l_{i+1} = l_i - 1$, 곧 $\lambda_{i+1} = \lambda_i$일 때이다. $i = N$이면 $l_N = \lambda_N$은 $M$의 가장 작은 원소이므로 $l_N \in E$인 것은 정확히 $\lambda_N \ge 1$, 곧 $\lambda_N > \lambda_{N+1}$일 때이다. 따라서 $l_i \in E$인 것은 정확히 $\lambda_i > \lambda_{i+1}$, 곧 $c = (i, \lambda_i)$가 떼어 낼 수 있는 칸일 때이다([[young-diagram|영 그림과 켤레 분할]]의 (4)). 떼어 낼 수 있는 칸 $(i, j)$는 $i \le \ell(\lambda) \le N$이므로 모두 이렇게 얻어진다. $\lambda - c$는 $i$번째 항만 $1$ 작으므로 $M_N(\lambda - c) = (M - \{l_i\}) \cup \{l_i - 1\}$이고, $\lambda^{\langle l_i \rangle} = \lambda - c$이다.

$r = 1$이면 $\{n\}$이 $\sigma$의 궤도이므로 $\sigma(n) = n$이다. $\pi$는 $\sigma$를 $\{1, \dots, n - 1\}$로 제한한 치환이므로 (1)의 등식은 분기 규칙의 (4)의 등식이다.

**(5)의 증명.** $X = \{1, \dots, n\}$, $Y = \{x \in \mathbb{Z} : n - r + 1 \le x \le n\}$이라 하고, $O$를 $\tau$의 궤도로서 $|O| = r$인 것이라 하자. $|O| = |Y|$이고 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|X - O| = |X - Y|$이므로, [[finite-set|유한집합]]의 (F5)에 의해 전단사 $O \to Y$와 $X - O \to X - Y$가 있다. 둘을 합친 $\omega \in S_n$은 $\omega(O) = Y$를 만족한다. $\sigma = \omega\tau\omega^{-1}$이라 하면 [[cycle-type-of-a-permutation|치환의 순환형]]의 (4)에 의해 $Y$는 $\sigma$의 궤도이고 $\sigma$와 $\tau$는 순환형이 같다. $\sigma$와 $\tau$는 [[conjugacy-class|켤레]]이므로 [[character-of-a-representation|표현의 지표]]의 (2)에 의해 $\chi^\lambda(\tau) = \chi^\lambda(\sigma)$이다.

$r < n$이면 $x \in X - Y$의 $\pi$에 의한 궤도는 $\sigma$에 의한 궤도와 같다. 따라서 $\pi$의 궤도 전체는 $\sigma$의 궤도 전체에서 $Y$를 뺀 것이고, 크기가 $k$인 궤도의 개수는 $k = r$일 때만 하나 줄어든다. 순환형의 분할은 이 개수들로 정해지므로 뒤의 문장이 성립한다([[partitions-and-cycle-types|순환형의 분할]]).
:::

## 예시와 반례

:::example[λ = (4, 2, 1) 에서 원소가 셋인 궤도 떼기]
$N = 3$이면 $M = \{6, 3, 1\}$입니다. $r = 3$이라 합시다. $6 - 3 = 3$은 이미 $M$에 있고, $1 < 3$이므로 $6$과 $1$은 줄일 수 없습니다. $3 - 3 = 0$은 $M$에 없으므로 $E = \{3\}$입니다. $0$과 $3$ 사이에 $1$이 있어 $t_3 = 1$입니다. 새 집합 $\{6, 1, 0\}$은 분할 $(4)$의 것입니다. 따라서
$$
\chi^{(4,2,1)}(\sigma) = -\chi^{(4)}(\pi) = -1
$$
입니다. $\chi^{(4)}$의 값은 늘 $1$이므로([[specht-representation-examples|슈페히트 표현의 예]]의 (1)), $S_7$에서 원소가 셋인 궤도를 갖는 치환이면 나머지 네 수를 어떻게 옮기든 $\chi^{(4,2,1)}$의 값은 $-1$입니다.
:::

:::example[떼는 차례를 바꾸어 두 번 계산하기]
$\lambda = (3, 3, 1)$이고 순환형의 분할이 $(3, 2, 2)$인 치환에서 값을 구해 봅시다. $N = 3$이면 $M = \{5, 4, 1\}$입니다.

크기가 $3$인 궤도부터 뗍니다. $5$만 $2$로 줄일 수 있고 $4$ 하나를 뛰어넘어 $\{4, 2, 1\}$, 곧 $(2, 1, 1)$이 됩니다. 값은 $-\chi^{(2,1,1)}$입니다. 이어서 크기가 $2$인 궤도를 뗍니다. $\{4, 2, 1\}$에서 $2$만 $0$으로 줄일 수 있고 $1$을 뛰어넘어 $\{4, 1, 0\}$, 곧 $(2)$가 됩니다. $\chi^{(2)}$의 값은 $1$이므로 $\chi^{(2,1,1)}$의 값은 $-1$이고, 구하는 값은 $1$입니다.

이번에는 크기가 $2$인 궤도부터 뗍니다. $4$는 $2$로 줄어 $\{5, 2, 1\}$, 곧 $(3, 1, 1)$을 주고 부호는 $+$입니다. $5$는 $3$으로 줄며 $4$를 뛰어넘어 $\{4, 3, 1\}$, 곧 $(2, 2, 1)$을 주고 부호는 $-$입니다. 남은 순환형의 분할은 $(3, 2)$입니다.

- $\{5, 2, 1\}$에서는 $3$만큼 줄일 수 있는 수가 없으므로 값은 $0$입니다.
- $\{4, 3, 1\}$에서는 $3$만 $0$으로 줄일 수 있고 $1$을 뛰어넘어 $\{4, 1, 0\}$, 곧 $(2)$를 줍니다. 값은 $-1$입니다.

따라서 $0 - (-1) = 1$이고, 앞의 계산과 같습니다.
:::

:::counterexample[λ = (1, 1) 에서 부호를 빼면 틀린다]
$\lambda = (1, 1)$이고 $\sigma = (1\ 2) \in S_2$라 합시다. $N = 2$이면 $M = \{2, 1\}$, $r = 2$이고 $E = \{2\}$, $t_2 = 1$이므로 값은 $-1$입니다. $\chi^{(1,1)}$은 치환의 부호이므로 맞는 값입니다. $(-1)^{t_m}$을 빼고 더하면 $1$이 되어 틀립니다.
:::

:::counterexample[λ = (2, 2) 에서 번호 대신 분할의 항을 줄이면 틀린다]
$\lambda = (2, 2)$이고 $r = 2$라 합시다. 항 하나에서 $2$를 빼는 방법으로는 $(2)$만 얻습니다. 번호 집합은 $M = \{3, 2\}$이고, $3$은 $2$를 뛰어넘어 $1$로, $2$는 $0$으로 줄일 수 있습니다. 새 집합 $\{2, 1\}$과 $\{3, 0\}$은 $(1, 1)$과 $(2)$의 것이므로 규칙은
$$
\chi^{(2,2)}(\sigma) = \chi^{(2)}(\pi) - \chi^{(1,1)}(\pi)
$$
를 줍니다. $\pi$가 호환이면 $1 - (-1) = 2$이고, 첫째 항만으로는 $1$입니다.
:::

## 역사와 맥락

코하르와 와일던은 스탠리의 책을 인용하여, 이 규칙을 처음 증명한 것은 리틀우드와 리처드슨의 1934년 논문이고 그 증명은 프로베니우스 공식의 따름정리로 얻는 것이었다고 적습니다. 무르나간은 1937년 논문에서 비슷하지만 독립된 방법으로 규칙을 얻었고, 나카야마는 1941년에 나온 논문에서 무르나간의 논문을 인용하며 역시 프로베니우스 공식에서 더 짧은 증명을 했다고 합니다.

## 확인 질문

:::check[원소가 둘인 궤도를 갖는 모든 치환에서 $\chi^{(3,2,1)}$의 값은 무엇인가요?]
$0$입니다. $N = 3$이면 $M = \{5, 3, 1\}$이고, $5 - 2 = 3$과 $3 - 2 = 1$은 이미 $M$에 있으며 $1 < 2$입니다. $E = \emptyset$이므로 (2)와 (5)에 의해 값은 $0$입니다.
:::

:::check[$n \ge 2$일 때 $\lambda = (n - 1, 1)$에 이 규칙을 쓰면 고정점의 개수에서 1을 뺀 수가 나오나요?]
$\sigma$가 원소 $r$개인 궤도 하나와 고정점 $n - r$개로 이루어진 경우를 봅시다($2 \le r \le n$). $N = 2$이면 $M = \{n, 1\}$이고 $1$은 줄일 수 없습니다.

- $r \le n - 2$이면 $n$이 $n - r \ge 2$로 줄고 뛰어넘는 수가 없습니다. 새 분할은 $(n - r - 1, 1)$이고 $\pi$는 항등원이므로 값은 $S^{(n-r-1,1)}$의 차원 $n - r - 1$입니다.
- $r = n - 1$이면 $n - r = 1$이 이미 $M$에 있으므로 값은 $0$입니다.
- $r = n$이면 $n$이 $0$으로 줄며 $1$을 뛰어넘으므로 값은 $-1$입니다.

세 경우 모두 $(n - r) - 1$이고, 슈페히트 표현의 예의 (3)과 같습니다.
:::

:::check[$N$을 $\ell(\lambda)$보다 크게 잡으면 더할 항이 늘어나나요?]
아닙니다. (3)에 의해 항은 그대로입니다. 예를 들어 $\lambda = (4, 2, 1)$, $r = 3$에서 $N = 4$로 잡으면 $M = \{7, 4, 2, 0\}$이고, $4$만 $1$로 줄일 수 있으며 $2$를 뛰어넘습니다. 새 집합 $\{7, 2, 1, 0\}$은 다시 $(4)$의 것입니다. $N = 3$일 때 $0$으로 가던 구슬이 이번에는 $1$로 갑니다.
:::
