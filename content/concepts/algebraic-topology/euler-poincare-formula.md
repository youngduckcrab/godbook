---
title: 오일러–푸앵카레 공식
title_en: Euler–Poincaré Formula
aliases: [오일러-푸앵카레 공식, 오일러–푸앵카레 정리, Euler–Poincaré formula, Euler-Poincare theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "단체 복합체의 오일러 지표는 베티 수에 (−1)^p 를 붙여 더한 정수와 같다. 계수가 유클리드 정역이면 그 베티 수로, 계수가 체이면 호몰로지 벡터공간의 차원으로 같은 등식이 성립하므로, 차원의 교대합은 체에 따라 달라지지 않는다. 증명은 단체의 개수에서 베티 수를 뺀 것이 이웃한 두 경계 가군의 자유 계수의 합이라는 것과 망원 합이다."
requires: [abstract-simplicial-complex, field, euclidean-domain, dimension-over-a-field, rank-of-free-module-over-a-domain, finite-sums-in-a-ring, simplicial-homology, cycles-and-boundaries, homology-vanishes-above-dimension, homology-of-small-complexes, cycles-form-a-direct-summand, homology-as-a-cokernel, betti-numbers-and-torsion-coefficients, homology-with-field-coefficients, euler-characteristic-of-a-complex]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number 소절, Theorem 4.1.36, p.69 (postol.txt:3520–3522)"
    checked: original
    note: "출처 Theorem 4.1.36 은 β_p = rank(H_p(K)/T_p(K)) 로 두고 χ(K) = Σ(−1)^p β_p 라고 진술하며, 바로 앞 문장에서 Munkres 가 이것을 증명한다고만 적는다. 증명은 출처에 없다. 이 항목의 (1)의 D = ℤ 인 경우가 이 진술이다."
  - ref: robins-algebraic-topology
    loc: "Basic properties of homology groups 소절, arxiv_version.tex:474; Smith normal form for homology 소절, arxiv_version.tex:878–882"
    checked: original
    note: "출처는 Euler-Poincaré theorem 이라는 이름으로 베티 수의 교대합이 오일러 지표와 같다고 적고 Munkres 를 가리킨다. 증명은 출처에 없다. Smith normal form for homology 소절은 k-단체의 개수 m_k 와 경계 행렬의 스미스 표준형의 영이 아닌 대각성분의 개수 l_k 로 베티 수를 m_k − l_k − l_{k+1} 이라고 적는다(878–882). 이 셈을 k 에 대해 교대로 더하면 l_k 가 지워지므로, 이 항목의 (4)의 단체의 개수와 베티 수 사이의 등식과 같은 셈이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체 계수 차원 공식(보편 계수와 대조)과 예의 스미스 표준형을 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것, 오일러 지표와 $(-1)^p$는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것, 합의 기호는 덧셈군 $(\mathbb{Z}, +)$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다. 유클리드 정역 $D$ 계수의 베티 수 $b_p(K; D)$와 $b_p(K) = b_p(K; \mathbb{Z})$는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이고, 체 $F$ 계수의 $H_p(K; F)$와 그 차원 $\dim_F$는 [[simplicial-homology|단체 호몰로지]]와 [[dimension-over-a-field|체 위의 차원]]의 것이다.

$K$가 단체 복합체이고 $N = |V(K)|$이라 하자.

1. (베티 수) $D$가 [[euclidean-domain|유클리드 정역]]이면
   $$
   \sum_{p=0}^{N-1} (-1)^p\, b_p(K; D)
   $$
   은 $K$의 오일러 지표와 같다. 특히 $\sum_{p=0}^{N-1} (-1)^p\, b_p(K)$는 $K$의 오일러 지표이다.
2. (체 계수) $F$가 [[field|체]]이면 $\sum_{p=0}^{N-1} (-1)^p \dim_F H_p(K; F)$는 $K$의 오일러 지표와 같다. 따라서 이 교대합은 $F$에 따라 달라지지 않고 $\sum_{p=0}^{N-1} (-1)^p\, b_p(K)$와 같다.
3. (멈추는 곳) $p > m$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$인 정수 $m \ge -1$이 있으면, (1), (2)의 합을 $p = 0$부터 $m$까지의 합으로 바꾸어도 같은 값이다. 특히 $K \ne \emptyset$이고 $d$가 $K$의 차원이면 $\sum_{p=0}^{d} (-1)^p\, b_p(K)$는 $K$의 오일러 지표이다.
4. (단체의 개수와 경계) $D$가 유클리드 정역이고, 정수 $p$마다 $B_{p-1}(K; D)$의 자유 계수를 $t_p$라 하면, 모든 정수 $p$에서
   $$
   |K^{(p)}| - b_p(K; D) = t_p + t_{p+1}
   $$
   이다. 여기서 $B_{p-1}(K; D)$가 자유 가군이라는 것은 [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (2)의 (i)이다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes, the Euler characteristic and $(-1)^p$ as in the entry on the Euler characteristic, and sums are finite sums in the additive group $(\mathbb{Z}, +)$. The Betti numbers $b_p(K; D)$ with coefficients in a Euclidean domain $D$ and $b_p(K) = b_p(K; \mathbb{Z})$ are as in the entry on Betti numbers and torsion coefficients, and $H_p(K; F)$ with coefficients in a field $F$ and its dimension $\dim_F$ are as in the entries on simplicial homology and dimension over a field.

Let $K$ be a simplicial complex and $N = |V(K)|$.

1. (Betti numbers) If $D$ is a Euclidean domain, then
   $$
   \sum_{p=0}^{N-1} (-1)^p\, b_p(K; D)
   $$
   equals the Euler characteristic of $K$. In particular, $\sum_{p=0}^{N-1} (-1)^p\, b_p(K)$ is the Euler characteristic of $K$.
2. (Field coefficients) If $F$ is a field, then $\sum_{p=0}^{N-1} (-1)^p \dim_F H_p(K; F)$ equals the Euler characteristic of $K$. Hence this alternating sum does not depend on $F$ and equals $\sum_{p=0}^{N-1} (-1)^p\, b_p(K)$.
3. (Where to stop) If there is an integer $m \ge -1$ such that $K^{(p)} = \emptyset$ for every integer $p > m$, the sums in (1) and (2) have the same value when taken from $p = 0$ to $m$. In particular, if $K \ne \emptyset$ and $d$ is the dimension of $K$, then $\sum_{p=0}^{d} (-1)^p\, b_p(K)$ is the Euler characteristic of $K$.
4. (Numbers of simplices and boundaries) Let $D$ be a Euclidean domain and, for each integer $p$, let $t_p$ be the free rank of $B_{p-1}(K; D)$. Then for every integer $p$,
   $$
   |K^{(p)}| - b_p(K; D) = t_p + t_{p+1}.
   $$
   That $B_{p-1}(K; D)$ is free is (2)(i) of the entry on cycles forming a direct summand.
:::

## 직관

$p$-단체 하나하나는 사슬군 $C_p$의 기저 하나입니다. $C_p$의 자유 계수 $|K^{(p)}|$는 세 몫으로 나뉩니다. 경계 사상 $\partial_p$가 $0$으로 보내지 않는 몫이 $B_{p-1}$의 자유 계수 $t_p$이고, $0$으로 보내는 몫인 순환 가운데 다시 경계인 몫이 $t_{p+1}$, 나머지가 베티 수 $b_p$입니다. 그래서 $|K^{(p)}| = b_p + t_p + t_{p+1}$입니다.

교대합을 취하면 $t_{p+1}$은 $p$번째 항에서 한 번, $p + 1$번째 항에서 반대 부호로 한 번 나와 서로 지워집니다. 남는 것은 양 끝의 $t_0$과 $t_N$인데, 둘 다 $0$입니다. $(-1)$-단체가 없고, $N$-단체도 없기 때문입니다.

## 증명

:::idea
(4)는 순환 가군의 자유 계수 공식과 베티 수의 (2)를 합친 것이다. (1)은 (4)에 $(-1)^p$를 곱해 더한 망원 합이고, (2)는 체 위에서 베티 수가 차원이라는 것, (3)은 위쪽 베티 수가 $0$이라는 것이다.
:::

:::proof
**(4)** $n = |K^{(p)}|$이라 하자. $K^{(p)} \ne \emptyset$이면, $t_p$와 $t_{p+1}$은 정의에 의해 $B_{p-1}(K; D)$와 $B_p(K; D)$의 자유 계수이므로 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 (2)에 의해 $b_p(K; D) = n - t_p - t_{p+1}$이다. $K^{(p)} = \emptyset$이면 $n = 0$이고, 같은 항목의 (1)에 의해 $b_p(K; D) = 0$이다. [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (2)의 마지막 문장에 의해 $t_p = 0$이다. [[cycles-and-boundaries|순환과 경계]]의 (4)의 (ii)에 의해 $B_p(K; D) = \{0\}$이고, [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (i)에 의해 영가군의 자유 계수는 $0$이므로 $t_{p+1} = 0$이다. 따라서 양쪽이 모두 $0$이다.

**(1)** 정수 $p \ge 0$마다 $a_p = (-1)^p\, t_p$로 둔다. 오일러 지표의 (2)에 의해 $(-1)^{p+1} = -(-1)^p$이므로, (4)와 정수의 분배법칙에 의해
$$
\begin{aligned}
&(-1)^p \bigl(|K^{(p)}| - b_p(K; D)\bigr) \\
&\quad = (-1)^p t_p + (-1)^p t_{p+1} \\
&\quad = a_p - a_{p+1}
\end{aligned}
$$
이다. 왼쪽 합에서 오른쪽 합을 빼면 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (ii)와 (3)에 의해
$$
\begin{aligned}
&\sum_{p=0}^{N-1} (-1)^p |K^{(p)}| \\
&\qquad - \sum_{p=0}^{N-1} (-1)^p b_p(K; D) \\
&\quad = \sum_{p=0}^{N-1} (a_p - a_{p+1})
\end{aligned}
$$
이고, 같은 항목의 (6)의 (ii)와 망원 합 (6)의 (vi)에 의해 이것은 $-(a_N - a_0) = a_0 - a_N$이다($N = 0$이어도 두 합은 빈 합이고 $a_0 - a_0 = 0$이다). 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (2)의 마지막 문장에 의해 $p = 0$이면 $B_{-1}(K; D) = \{0\}$이므로 $t_0 = 0$이고 $a_0 = 0$이다. [[abstract-simplicial-complex|단체 복합체]]의 (2)에 의해 $K^{(N)} = \emptyset$이므로 순환과 경계의 (4)의 (iii)에 의해 $B_{N-1}(K; D) = \{0\}$이고, $t_N = 0$, $a_N = 0$이다. 따라서 두 합의 차는 $0$이고, 첫째 합은 [[euler-characteristic-of-a-complex|오일러 지표]]의 정의 그대로 $K$의 오일러 지표이다. $D = \mathbb{Z}$는 유클리드 정역의 (2)에 의해 유클리드 정역이다.

**(2)** 유클리드 정역의 (4)에 의해 $F$는 유클리드 정역이고, 베티 수와 꼬임 계수의 (5)에 의해 모든 $p$에서 $b_p(K; F) = \dim_F H_p(K; F)$이다. 따라서 (1)을 $D = F$에 쓰면 된다. 둘째 문장은 (1)의 $D = \mathbb{Z}$인 경우와 비교한 것이다.

**(3)** $p > m$이면 $K^{(p)} = \emptyset$이므로 베티 수와 꼬임 계수의 (1)에 의해 $b_p(K; D) = 0$이다. 따라서 [[euler-characteristic-of-a-complex|오일러 지표]]의 (1)의 증명과 똑같이, 환의 유한 합의 (4)로 합을 $p = m$에서 쪼개면 뒤쪽 합의 항이 모두 $0$이고 그 합은 같은 항목의 (6)의 (iv)에 의해 $0$이다. 또 단체 복합체의 (2)에 의해 $p \ge N$에서도 $K^{(p)} = \emptyset$이라 $b_p(K; D) = 0$이므로 $m \ge N$인 경우에도 뒤쪽 합이 $0$이다. 체 계수의 합은 (2)의 증명처럼 베티 수의 합이다. 마지막 문장은 단체 복합체의 (4)에 의해 $m = d$로 둘 수 있기 때문이다.
:::

## 예시와 반례

:::example[꽉 찬 삼각형]
$\{0, 1, 2\}$ 위의 꽉 찬 단체 $T$는 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (4)에 의해 $H_0(T) \cong \mathbb{Z}$이고 다른 $H_p(T)$는 영가군이므로 $b_0(T) = 1$, $b_1(T) = b_2(T) = 0$입니다. 교대합 $1 - 0 + 0 = 1$은 오일러 지표 $3 - 3 + 1 = 1$과 같습니다. (4)를 $p = 0, 1, 2$에 차례로 쓰면 $t_0 = 0$, $t_3 = 0$에서
$$
\begin{aligned}
3 - 1 &= 0 + t_1, \\
3 - 0 &= t_1 + t_2, \\
1 - 0 &= t_2 + 0
\end{aligned}
$$
이므로 $t_1 = 2$, $t_2 = 1$이고 가운데 식도 맞습니다. 곧 $B_0(T)$의 자유 계수는 $2$, $B_1(T)$의 자유 계수는 $1$입니다.
:::

:::counterexample[삼각형의 둘레와 빈 복합체는 오일러 지표가 0으로 같지만 0번째 호몰로지가 다르다]
$\{0, 1, 2\}$ 위의 단체의 둘레는 오일러 지표가 $3 - 3 = 0$이고, 빈 복합체도 $0$입니다. 그런데 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 삼각형의 둘레의 $H_0$과 $H_1$은 모두 $\mathbb{Z}$와 동형이고, 빈 복합체의 호몰로지는 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)의 (ii)에 의해 모두 영가군입니다. 오일러 지표는 베티 수의 교대합 하나만 알려 주므로, $1 - 1 = 0 - 0$처럼 서로 다른 베티 수가 같은 값을 낼 수 있습니다.
:::

## 확인 질문

:::check[변 없이 꼭짓점만 셋인 복합체에서 공식을 확인하면?]
$\{\{0\}, \{1\}, \{2\}\}$는 오일러 지표가 $3$입니다. $1$-단체가 없으므로 $t_1 = 0$이고 (4)에 의해 $b_0 = 3 - 0 - 0 = 3$, $p \ge 1$에서는 단체가 없어 $b_p = 0$입니다. 교대합은 $3$으로 같습니다.
:::

:::check[(4)의 $t_{p+1}$이 맨 위 차원에서 0인 까닭은?]
$K \ne \emptyset$이고 $d$가 $K$의 차원이면 $K^{(d+1)} = \emptyset$이므로 [[cycles-and-boundaries|순환과 경계]]의 (4)의 (iii)에 의해 $B_d(K; D) = \{0\}$이고 $t_{d+1} = 0$입니다. 그래서 맨 위 차원에서는 $|K^{(d)}| - b_d = t_d$이고, $b_d$는 $d$-순환의 자유 계수와 같습니다.
:::
