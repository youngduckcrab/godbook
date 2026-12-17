---
title: 오일러 지표
title_en: Euler Characteristic of a Simplicial Complex
aliases: [단체 복합체의 오일러 지표, 오일러 수, Euler characteristic, Euler number]
kind: definition
field: algebraic-topology
msc: ["55U10", "57Q05"]
level: undergrad
summary: "단체 복합체의 오일러 지표는 p-단체의 개수에 (−1)^p 를 붙여 p = 0 부터 더한 정수이다. 차원보다 큰 곳에서는 단체가 없으므로 어디까지 더하든 같은 값이고, 빈 복합체는 0, 점 복합체와 꽉 찬 단체는 1 이다. 두 복합체의 합집합과 교집합의 오일러 지표의 합은 두 복합체의 오일러 지표의 합과 같다."
requires: [abstract-simplicial-complex, subcomplex-and-skeleton, disjoint-union-count, simplicial-complex-examples, even-and-odd, prime-power-divisors, finite-sums-in-a-ring, binomial-coefficient, binomial-coefficient-identities]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number 소절, Definition 4.1.33, p.69 (postol.txt:3515–3519); Theorem 4.1.36 뒤 문단, p.69 (postol.txt:3525–3527); 4.1.2 Homology Groups 소절, Example 4.1.4, Example 4.1.5, p.57 (postol.txt:2847–2860)"
    checked: original
    note: "출처 Definition 4.1.33 은 유한 복합체 K 의 오일러 지표 χ(K) 를 (−1)^p rank(C_p(K)) 의 합으로 정의하고, 2차원이면 꼭짓점의 수 − 변의 수 + 면의 수라고 적는다. 사슬군의 자유 계수는 p-단체의 개수이므로 이 항목의 정의와 같은 수이다. 이 항목은 기호를 두지 않고, 합의 범위를 0 부터 |V(K)| − 1 까지로 정한다. Theorem 4.1.36 뒤 문단은 X = S² 이면 β_0 = β_2 = 1, β_1 = 0 이므로 χ(X) = 2 라고 적고, 확인 질문 '$\\{0, 1, 2, 3\\}$ 위의 단체의 둘레의 오일러 지표는?' 의 값이 같은 2 이다. 예시 '대각선으로 나눈 정사각형과 그 둘레' 의 두 복합체는 Example 4.1.5 의 대각선을 그은 꽉 찬 정사각형과 Example 4.1.4 의 정사각형의 둘레와 같은 모양이다. 출처의 두 예는 호몰로지를 계산한다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:471–473, 480–484"
    checked: original
    note: "출처는 k차원 단체의 개수를 n_k 로 두고 오일러 지표를 n_0 − n_1 + n_2 − ⋯ 로 정의한다. 480–484 는 공간이 두 부분 복합체의 합집합 X = A ∪ B 일 때 χ(X) = χ(A) + χ(B) − χ(A ∩ B) 라는 포함배제를 증명 없이 적고, 이 항목의 (4)가 같은 등식이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체 계수 차원 공식(보편 계수와 대조)과 예의 스미스 표준형을 확인"
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$, 복합체의 차원은 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 원소의 개수 $|K^{(p)}|$도 그 항목의 것이다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, $0$ 이상인 정수 $p$에 대한 $(-1)^p$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 정수의 거듭제곱($(-1)^0 = 1$)이다. 합의 기호 $\sum_{p=m}^{n}$은 덧셈군 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

**오일러 지표.** $K$가 단체 복합체이고 $N = |V(K)|$이라 하자. 정수
$$
\sum_{p=0}^{N-1} (-1)^p\, |K^{(p)}|
$$
을 $K$의 **오일러 지표**(Euler characteristic)라 한다. $K = \emptyset$이면 $N = 0$이고 이것은 빈 합 $0$이다. 이 사이트는 오일러 지표에 기호를 두지 않는다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이다.

1. (어디까지 더해도 같다) $p > m$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$인 정수 $m \ge -1$이 있으면, $K$의 오일러 지표는 $\sum_{p=0}^{m} (-1)^p\, |K^{(p)}|$이다. 특히 $K \ne \emptyset$이고 $d$가 $K$의 차원이면 $K$의 오일러 지표는 $\sum_{p=0}^{d} (-1)^p\, |K^{(p)}|$이다.
2. (부호) $0$ 이상인 모든 정수 $p$에서 $(-1)^p$는 $p$가 짝수이면 $1$, 홀수이면 $-1$이고, $(-1)^{p+1} = -(-1)^p$이다.
3. (작은 예) 빈 복합체의 오일러 지표는 $0$이고, 점 복합체의 오일러 지표는 $1$이다. $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 [[simplicial-complex-examples|단체 복합체의 예]]의 (1)의 $V$ 위의 꽉 찬 단체의 오일러 지표는 $1$이다.
4. (합집합과 교집합) $K_1$, $K_2$가 단체 복합체이면 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (2)에 의해 $K_1 \cup K_2$와 $K_1 \cap K_2$는 단체 복합체이고, $K_1 \cup K_2$의 오일러 지표와 $K_1 \cap K_2$의 오일러 지표의 합은 $K_1$의 오일러 지표와 $K_2$의 오일러 지표의 합과 같다.
:::

:::english
Simplicial complexes, the vertex set $V(K)$, $K^{(p)}$ and the dimension of a complex are as in the entry on simplicial complexes, and so is the number of elements $|K^{(p)}|$. Even and odd integers are as in their entry, and for an integer $p \ge 0$, $(-1)^p$ is the integer power of the entry on prime powers and their divisors ($(-1)^0 = 1$). The sum $\sum_{p=m}^{n}$ is the finite sum in the additive group $(\mathbb{Z}, +)$.

**Euler characteristic.** Let $K$ be a simplicial complex and $N = |V(K)|$. The integer
$$
\sum_{p=0}^{N-1} (-1)^p\, |K^{(p)}|
$$
is called the **Euler characteristic** of $K$. If $K = \emptyset$, then $N = 0$ and this is the empty sum $0$. This site gives the Euler characteristic no symbol.

The following hold, where $K$ is a simplicial complex.

1. (Where to stop does not matter) If there is an integer $m \ge -1$ such that $K^{(p)} = \emptyset$ for every integer $p > m$, then the Euler characteristic of $K$ is $\sum_{p=0}^{m} (-1)^p\, |K^{(p)}|$. In particular, if $K \ne \emptyset$ and $d$ is the dimension of $K$, the Euler characteristic of $K$ is $\sum_{p=0}^{d} (-1)^p\, |K^{(p)}|$.
2. (Signs) For every integer $p \ge 0$, $(-1)^p$ is $1$ if $p$ is even and $-1$ if $p$ is odd, and $(-1)^{p+1} = -(-1)^p$.
3. (Small examples) The empty complex has Euler characteristic $0$ and a point complex has Euler characteristic $1$. If $V$ is a nonempty finite subset of $\mathbb{Z}$, the full simplex on $V$ of (1) of the entry on examples of simplicial complexes has Euler characteristic $1$.
4. (Union and intersection) If $K_1$, $K_2$ are simplicial complexes, then by (2) of the entry on subcomplexes and skeleta $K_1 \cup K_2$ and $K_1 \cap K_2$ are simplicial complexes, and the sum of the Euler characteristics of $K_1 \cup K_2$ and $K_1 \cap K_2$ equals the sum of the Euler characteristics of $K_1$ and $K_2$.
:::

## 직관

꼭짓점은 더하고, 변은 빼고, 삼각형은 다시 더합니다. 삼각형 하나를 꽉 채우면 꼭짓점 셋, 변 셋, 삼각형 하나로 $3 - 3 + 1 = 1$이고, 둘레만 남기면 $3 - 3 = 0$입니다. 이 수는 단체를 세기만 하면 얻어집니다.

정의의 합은 $0$부터 $|V(K)| - 1$까지인데, 원소가 $|V(K)|$개보다 많은 단체는 없으니 그 위로는 더할 것이 없습니다. (1)은 더 일찍 멈추어도, 더 늦게 멈추어도 그 사이의 항이 모두 $0$이라 값이 같다는 말입니다.

## 증명

:::proof
**(2)** $p = 0$이면 $0 = 2 \cdot 0$은 짝수이고 $(-1)^0 = 1$이다. $p$에서 성립한다고 하자. 소수의 거듭제곱과 그 약수의 (1)의 (i)에 의해 $(-1)^{p+1} = (-1)^p \cdot (-1) = -(-1)^p$이다. $p = 2a$이면 $p + 1 = 2a + 1$은 홀수이고 $(-1)^{p+1} = -1$이며, $p = 2a + 1$이면 $p + 1 = 2(a + 1)$은 짝수이고 $(-1)^{p+1} = -(-1) = 1$이다. 짝수와 홀수의 받아들인 사실에 의해 $p + 1$은 둘 가운데 정확히 하나이므로 $p + 1$에서도 성립한다. $p$에 대한 귀납법으로 (2)가 따른다.

**(1)** $N = |V(K)|$이라 하자. [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $p \ge N$이면 $K^{(p)} = \emptyset$이다. 따라서 $p > m$이거나 $p \ge N$이면 $|K^{(p)}| = 0$이고 $(-1)^p\, |K^{(p)}| = 0$이다.

$m \ge N - 1$이면 [[finite-sums-in-a-ring|환의 유한 합]]의 (4)를 $l = N - 1$에 써서
$$
\begin{aligned}
&\sum_{p=0}^{m} (-1)^p\, |K^{(p)}| \\
&\quad = \sum_{p=0}^{N-1} (-1)^p\, |K^{(p)}| \\
&\qquad + \sum_{p=N}^{m} (-1)^p\, |K^{(p)}|
\end{aligned}
$$
이고, 둘째 합의 항은 모두 $0$이므로 같은 항목의 (6)의 (iv)에 의해 $0$이다. $m < N - 1$이면 같은 (4)를 $l = m$에 써서 정의의 합을 $\sum_{p=0}^{m}$과 $\sum_{p=m+1}^{N-1}$로 쪼개고, 둘째 합의 항은 가정에 의해 모두 $0$이므로 그 합은 $0$이다. 두 경우 모두 (4)를 쓸 수 있는 것은 $-1 \le m$이고 $-1 \le N - 1$이기 때문이다.

$K \ne \emptyset$이고 $d$가 차원이면, 단체 복합체의 (4)에 의해 $d \ge 0$이고 $p > d$에서 $K^{(p)} = \emptyset$이므로 $m = d$로 둔다.

**(3)** 빈 복합체는 $V(\emptyset) = \emptyset$이라 정의의 합이 빈 합 $0$이다. 점 복합체 $\{\{v\}\}$는 $V = \{v\}$, $N = 1$이고 $K^{(0)} = \{\{v\}\}$이므로 환의 유한 합의 (1)에 의해 그 값은 $(-1)^0 \cdot 1 = 1$이다.

$V$가 원소를 $n \ge 1$개 갖고 $K$가 $V$ 위의 꽉 찬 단체라 하자. 단체 복합체의 예의 (1)에 의해 $V(K) = V$이고 $|K^{(p)}| = C(n, p + 1)$이다. 환의 유한 합의 (5)로 첨자를 $1$만큼 옮기고 (2)의 $(-1)^{k-1} = -(-1)^k$와 같은 항목의 (6)의 (ii)를 쓰면
$$
\begin{aligned}
&\sum_{p=0}^{n-1} (-1)^p\, C(n, p+1) \\
&\quad = \sum_{k=1}^{n} (-1)^{k-1} C(n, k) \\
&\quad = -\sum_{k=1}^{n} (-1)^k C(n, k)
\end{aligned}
$$
이다. [[binomial-coefficient-identities|이항계수의 항등식]]의 (1)에 의해 $\sum_{k=0}^{n} (-1)^k C(n, k) = 0$이고, 환의 유한 합의 (2)로 첫 항을 떼면 [[binomial-coefficient|이항계수]]의 (2)의 $C(n, 0) = 1$에 의해 $\sum_{k=1}^{n} (-1)^k C(n, k) = 0 - 1 = -1$이다. 따라서 오일러 지표는 $1$이다.

**(4)** $L = K_1 \cup K_2$, $M = K_1 \cap K_2$, $N = |V(L)|$이라 하자. 부분 복합체와 뼈대의 (2)에 의해 모든 정수 $p$에서 $L^{(p)} = K_1^{(p)} \cup K_2^{(p)}$이고 $M^{(p)} = K_1^{(p)} \cap K_2^{(p)}$이다. 단체 복합체의 (2)에 의해 $p > N - 1$이면 $L^{(p)} = \emptyset$이고, 따라서 $K_1^{(p)}$, $K_2^{(p)}$, $M^{(p)}$도 공집합이다. (1)을 $m = N - 1$로 네 복합체에 쓰면 네 오일러 지표는 모두 $p = 0$부터 $N - 1$까지의 합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 모든 $p$에서
$$
\begin{aligned}
&|L^{(p)}| + |M^{(p)}| \\
&\quad = |K_1^{(p)}| + |K_2^{(p)}|
\end{aligned}
$$
이므로, 양변에 $(-1)^p$를 곱해 환의 유한 합의 (6)의 (i)과 (3)으로 더하면 (4)가 나온다.
:::

## 예시와 반례

:::example[삼각형의 둘레와 꽉 찬 삼각형]
$\{0, 1, 2\}$ 위의 단체의 둘레([[simplicial-complex-examples|단체 복합체의 예]]의 (2))는 $0$-단체가 $3$개, $1$-단체가 $3$개이고 $2$-단체가 없으므로 오일러 지표가 $3 - 3 + 0 = 0$입니다. $\{0, 1, 2\}$ 위의 꽉 찬 단체는 $2$-단체 $\{0, 1, 2\}$가 하나 더 있어 $3 - 3 + 1 = 1$이고, (3)과 맞습니다.
:::

:::example[대각선으로 나눈 정사각형과 그 둘레]
단체 복합체의 예의 (5)의 $Q$는 $|Q^{(0)}| = 4$, $|Q^{(1)}| = 5$, $|Q^{(2)}| = 2$이므로 오일러 지표가 $4 - 5 + 2 = 1$입니다. 정사각형의 둘레 $P$는 꼭짓점 $4$개, 변 $4$개이므로 $4 - 4 = 0$입니다.
:::

:::counterexample[개수만 같으면 오일러 지표는 같지만 복합체는 다를 수 있다]
꼭짓점 $\{0, 1, 2\}$와 변 $\{0, 1\}$, $\{1, 2\}$로 된 복합체와, 꼭짓점 $\{0, 1, 2\}$와 변 $\{0, 1\}$, $\{0, 2\}$로 된 복합체는 서로 다른 집합이지만 둘 다 $3 - 2 = 1$입니다. 오일러 지표는 각 차원의 단체의 개수만 보므로, 단체를 어떻게 이었는지는 보지 않습니다.
:::

## 확인 질문

:::check[변 없이 꼭짓점만 셋인 복합체의 오일러 지표는?]
$\{\{0\}, \{1\}, \{2\}\}$는 $0$-단체만 $3$개이므로 오일러 지표가 $3$입니다. 정의의 합은 $p = 0, 1, 2$까지이지만 $p = 1, 2$의 항은 $0$입니다.
:::

:::check[$\{0, 1, 2, 3\}$ 위의 단체의 둘레의 오일러 지표는?]
꽉 찬 단체의 $p$-단체 개수는 $C(4, p + 1)$, 곧 $4, 6, 4, 1$이고, 단체의 둘레는 $3$-단체 $\{0, 1, 2, 3\}$만 없습니다. 따라서 $4 - 6 + 4 = 2$입니다. (3)의 꽉 찬 단체의 값 $1$에서 $(-1)^3 \cdot 1$을 뺀 것과 같습니다.
:::
