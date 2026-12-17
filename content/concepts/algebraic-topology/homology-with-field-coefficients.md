---
title: 체 계수 호몰로지의 차원
title_en: Dimension of Homology with Field Coefficients
aliases: [체 계수 호몰로지, 유리수 계수 호몰로지, 법 q 호몰로지의 차원, homology with field coefficients, mod q Betti numbers]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10", "55N10"]
level: undergrad
summary: "체 F 계수의 p번째 호몰로지 벡터공간의 차원은 p-순환의 차원에서 p-경계의 차원을 뺀 수이고, 정수 경계 행렬의 스미스 표준형의 대각성분 가운데 F 에서 0 이 되지 않는 것을 세어 얻는다. 그래서 표수가 0 인 체에서는 차원이 정수 계수의 베티 수와 같고, 표수가 소수 q 인 체에서는 베티 수에 차원 p 와 p − 1 의 꼬임 계수 가운데 q 로 나누어떨어지는 것의 개수를 더한 수이다."
requires: [abstract-simplicial-complex, ring-homomorphism, field, characteristic-of-a-ring, divisibility-is-transitive, restriction-of-scalars, module, euclidean-domain, dimension-over-a-field, rank-of-free-module-over-a-domain, matrix-over-a-ring, equivalent-matrices, smith-normal-form, chain-group, boundary-map, cycles-and-boundaries, simplicial-homology, boundary-matrix, homology-vanishes-above-dimension, cycles-form-a-direct-summand, homology-as-a-cokernel, betti-numbers-and-torsion-coefficients]
sources:
  - ref: joswig-computing-invariants
    loc: "Definitions 소절, invariants-body.tex:69–73; Algorithms and Complexity 소절, invariants-body.tex:77–80, 99–107"
    checked: original
    note: "출처 69–73 은 보편 계수 정리(다른 책을 가리킨다)를 들어 정수 계수 호몰로지가 유리수와 모든 유한체 계수의 호몰로지를 정한다고 적는다. 77–80 은 계수가 체이면 호몰로지가 벡터공간이고 그 차원이 이웃한 두 경계 행렬의 co-rank 와 rank 의 차로 얻어진다고 적고, 99–107 은 정수 경계 행렬을 스미스 표준형으로 바꾸어 정수 호몰로지를 읽는다고 적는다. 이 항목의 (1)이 77–80 의 차원 셈이고, (2)–(4)는 보편 계수 정리 대신 정수 스미스 표준형의 대각성분을 체로 옮겨 69–73 이 말하는 관계를 차원에 대해 보인다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.3 Homology with Arbitrary Coefficients 소절, Definition 4.1.17, p.60 (postol.txt:3001–3017); 8.4 Universal Coefficient Theorems 절, Theorem 8.4.3, Example 8.4.4, p.178 (postol.txt:8849–8860, 8888–8914)"
    checked: original
    note: "출처 Definition 4.1.17 은 아벨군 G 계수의 사슬군과 호몰로지를 정의하고, 이어서 G = ℤ₂ 이면 경계 사상의 부호가 사라져 방향을 따지지 않는다는 것과, 다른 계수의 호몰로지를 정수 계수 호몰로지에서 얻는 보편 계수 정리를 코호몰로지 장으로 미룬다는 것을 적는다. 이 항목의 (4)는 계수가 표수 q 인 체일 때 그 관계의 차원 셈을 스미스 표준형으로 직접 보인다. 8.4 절의 Theorem 8.4.3 은 자유 사슬 복합체 C 와 아벨군 G 에 대하여 완전열 0 → H_p(C) ⊗ G → H_p(C; G) → Tor(H_{p−1}(C), G) → 0 이 있다고 증명 없이 진술하고, Example 8.4.4 는 클라인 병 K 에서 H_1(K; ℤ₂) ≅ (ℤ ⊕ ℤ₂) ⊗ ℤ₂ ≅ ℤ₂ ⊕ ℤ₂, H_2(K; ℤ₂) ≅ Tor(ℤ ⊕ ℤ₂, ℤ₂) ≅ ℤ₂ 를 얻는다. 이 항목의 (4)에서 차원 p 의 꼬임 계수 가운데 q 로 나누어지는 것이 H_p 와 H_{p+1} 의 차원에 하나씩 더해지는 것이 그 두 항과 같은 셈이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 체 계수 차원 공식(보편 계수와 대조)과 예의 스미스 표준형을 확인"
---

:::statement
$F$는 [[field|체]]이고 $K$는 [[abstract-simplicial-complex|단체 복합체]]이며 $p$는 정수이다. $C_p(K; F)$는 [[chain-group|사슬군]]의 것, $Z_p(K; F)$, $B_p(K; F)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; F)$는 [[simplicial-homology|단체 호몰로지]]의 것이고, 셋 모두 그 항목들의 (6)에 의해 $F$ 위의 벡터공간이며 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 나열과 경계 행렬 $[\partial_p]_{h'h}$는 [[boundary-matrix|경계 행렬]]의 것, $\eta : \mathbb{Z} \to F$는 [[restriction-of-scalars|스칼라의 제한]]의 (6)의 환 준동형(정수 $k$를 $k \cdot 1$로 보내는 것), $\operatorname{char} F$는 [[characteristic-of-a-ring|환의 표수]]의 것, 스미스 표준형은 [[smith-normal-form|스미스 표준형]]의 것, 베티 수 $b_p(K)$와 꼬임 계수는 [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 것이다. $n = |K^{(p)}|$이다.

1. (차원의 차) $\dim_F H_p(K; F) = \dim_F Z_p(K; F) - \dim_F B_p(K; F)$이다. $K^{(p)} \ne \emptyset$이면 이것은 $n - \dim_F B_{p-1}(K; F) - \dim_F B_p(K; F)$이다.
2. (정수 행렬에서 세기) $p \ge 1$이고 $K^{(p)} \ne \emptyset$이며, $h$, $h'$이 $K^{(p)}$, $K^{(p-1)}$의 나열이고, $A$가 $\mathbb{Z}$ 계수 경계 행렬 $[\partial_p]_{h'h}$이며, $S$가 $A$의 ($\mathbb{Z}$ 위의) 스미스 표준형이고 $d_1, \dots, d_t$가 그 영이 아닌 대각성분이라 하자. 그러면 $\dim_F B_{p-1}(K; F)$는 $\eta(d_i) \ne 0$인 $i \in \{1, \dots, t\}$의 개수, 곧 $\operatorname{char} F$가 $d_i$를 나누지 않는 $i$의 개수이다.
3. (표수가 $0$인 체) $\operatorname{char} F = 0$이면 $\dim_F H_p(K; F) = b_p(K)$이다. 특히 $\dim_{\mathbb{R}} H_p(K; \mathbb{R}) = b_p(K)$이다.
4. (표수가 소수인 체) $\operatorname{char} F = q$가 소수이고, 정수 $k$마다 $u_k$를 $K$의 차원 $k$의 꼬임 계수 가운데 $q$로 나누어떨어지는 것의 개수라 하자. 그러면
   $$
   \begin{aligned}
   &\dim_F H_p(K; F) \\
   &\quad = b_p(K) + u_p + u_{p-1}
   \end{aligned}
   $$
   이다.
:::

:::english
$F$ is a field, $K$ a simplicial complex and $p$ an integer. $C_p(K; F)$, $Z_p(K; F)$, $B_p(K; F)$ and $H_p(K; F)$ are as in the entries on chain groups, cycles and boundaries, and simplicial homology; by (6) of those entries they are vector spaces over $F$, and $\dim_F$ is the dimension over a field. Listings and boundary matrices $[\partial_p]_{h'h}$ are as in the entry on boundary matrices, $\eta : \mathbb{Z} \to F$ is the ring homomorphism of (6) of the entry on restriction of scalars (sending an integer $k$ to $k \cdot 1$), $\operatorname{char} F$ is the characteristic, Smith normal forms are as in their entry, and the Betti number $b_p(K)$ and torsion coefficients are as in the entry on Betti numbers. Let $n = |K^{(p)}|$.

1. (Difference of dimensions) $\dim_F H_p(K; F) = \dim_F Z_p(K; F) - \dim_F B_p(K; F)$. If $K^{(p)} \ne \emptyset$, this equals $n - \dim_F B_{p-1}(K; F) - \dim_F B_p(K; F)$.
2. (Counting from the integer matrix) Let $p \ge 1$ and $K^{(p)} \ne \emptyset$, let $h$, $h'$ be listings of $K^{(p)}$, $K^{(p-1)}$, let $A$ be the integer boundary matrix $[\partial_p]_{h'h}$, and let $S$ be a Smith normal form of $A$ (over $\mathbb{Z}$) with nonzero diagonal entries $d_1, \dots, d_t$. Then $\dim_F B_{p-1}(K; F)$ is the number of $i \in \{1, \dots, t\}$ with $\eta(d_i) \ne 0$, that is, the number of $i$ such that $\operatorname{char} F$ does not divide $d_i$.
3. (Characteristic $0$) If $\operatorname{char} F = 0$, then $\dim_F H_p(K; F) = b_p(K)$. In particular $\dim_{\mathbb{R}} H_p(K; \mathbb{R}) = b_p(K)$.
4. (Prime characteristic) Let $\operatorname{char} F = q$ be a prime, and for each integer $k$ let $u_k$ be the number of torsion coefficients of $K$ in dimension $k$ that are divisible by $q$. Then
   $$
   \begin{aligned}
   &\dim_F H_p(K; F) \\
   &\quad = b_p(K) + u_p + u_{p-1}.
   \end{aligned}
   $$
:::

## 직관

체 위에서는 모든 것이 벡터공간이므로 호몰로지의 크기는 차원 하나로 정해지고, 그 차원은 순환과 경계의 차원의 차입니다. 경계의 차원은 경계 행렬을 체 위에서 줄인 행렬의 영이 아닌 대각성분의 개수입니다. 그런데 경계 행렬의 성분은 모두 정수이므로, 먼저 정수 위에서 스미스 표준형으로 줄이고 그 대각성분을 체로 옮겨도 됩니다. 이때 정수 대각성분 $d$가 체에서 $0$이 되는 것은 정확히 체의 표수가 $d$를 나눌 때입니다.

표수가 $0$이면 아무 대각성분도 사라지지 않으므로 체 계수의 차원은 정수 계수의 베티 수와 같습니다. 꼬임은 보이지 않습니다. 표수가 소수 $q$이면 $q$로 나누어떨어지는 대각성분이 사라지고, 사라진 하나마다 경계가 한 차원씩 줄어 호몰로지가 한 차원씩 늘어납니다. $[\partial_{p+1}]$에서 사라진 것은 차원 $p$의 꼬임 계수이고, $[\partial_p]$에서 사라진 것은 차원 $p - 1$의 꼬임 계수입니다. 그래서 차원 $p - 1$의 꼬임도 $H_p(K; F)$를 키웁니다.

## 증명

:::idea
(1)은 [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 체판과 베티 수의 (5)이다. (2)는 정수 스미스 표준형을 성분마다 $\eta$로 옮긴 행렬이 다시 스미스 표준형이라는 것이다. 나누어떨어짐이 차례로 이어지므로 $0$이 되는 대각성분은 끝쪽에 모인다. (3), (4)는 (2)를 $[\partial_p]$와 $[\partial_{p+1}]$에 쓰고, $q$로 나누어떨어지는 대각성분이 $2$ 이상이라 꼬임 계수라는 것을 쓴다.
:::

:::proof
**(1)** [[euclidean-domain|유클리드 정역]]의 (4)에 의해 $F$는 유클리드 정역이다. 베티 수와 꼬임 계수의 (5)에 의해 $\dim_F H_p(K; F) = b_p(K; F)$이다. 같은 항목의 (1), (2)와 [[rank-of-free-module-over-a-domain|정역 위 자유 가군의 자유 계수]]의 (4)의 (iv)에 의해, $K^{(p)} \ne \emptyset$이면 $b_p(K; F) = \dim_F Z_p(K; F) - \dim_F B_p(K; F)$이고, $K^{(p)} = \emptyset$이면 $b_p(K; F) = 0$이며 순환과 경계의 (4)의 (ii)에 의해 $Z_p(K; F) = B_p(K; F) = \{0\}$이므로 오른쪽도 $0 - 0$이다. $K^{(p)} \ne \emptyset$일 때의 둘째 꼴은 [[cycles-form-a-direct-summand|순환 가군은 사슬군의 직합 성분]]의 (3)의 (iii)에 의해 $\dim_F Z_p(K; F) = n - \dim_F B_{p-1}(K; F)$이기 때문이다.

**(2)** [[boundary-matrix|경계 행렬]]의 (3)에 의해 $F$ 계수 경계 행렬 $[\partial_p]_{h'h}$는 $\eta(A)$이다. $\eta(1) = 1$이므로 [[equivalent-matrices|동치인 행렬]]의 (5)에 의해 $\eta(S)$는 $F$ 위에서 $\eta(A)$와 동치이다.

$\operatorname{char} F$를 $c$라 하자. [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 정수 $d$에서 $\eta(d) = d \cdot 1 = 0$인 것은 정확히 $c \mid d$일 때이다. $r$를 $\eta(d_i) \ne 0$인 $i \in \{1, \dots, t\}$의 개수라 하자. $1 \le i < t$에서 $d_i \mid d_{i+1}$이므로, $c \mid d_i$이면 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $c \mid d_{i+1}$이다. 따라서 $\eta(d_i) = 0$인 $i$가 있으면 그보다 큰 $i$에서도 $\eta(d_i) = 0$이고, $\eta(d_i) \ne 0$인 $i$는 정확히 $1 \le i \le r$인 것이다.

그러면 $\eta(S)$는 $F$ 위의 스미스 표준형이고 그 영이 아닌 대각성분은 $\eta(d_1), \dots, \eta(d_r)$이다. 실제로 $\eta(S)$의 $(i, i)$ 성분은 $i \le t$이면 $\eta(d_i)$이고 다른 성분은 $\eta(0) = 0$이며, $i \le r$이면 $\eta(d_i) \ne 0$, $r < i \le t$이면 $\eta(d_i) = 0$이다. $F$에서 $0$이 아닌 $a$는 모든 $b$를 나누므로($b = a(a^{-1}b)$) $\eta(d_i) \mid \eta(d_{i+1})$도 성립한다. 따라서 $\eta(S)$는 $\eta(A)$의 스미스 표준형이고, [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 (2)의 (i)를 유클리드 정역 $F$에 쓰면 $B_{p-1}(K; F)$의 자유 계수는 $r$이다. 정역 위 자유 가군의 자유 계수의 (4)의 (iv)에 의해 이것이 $\dim_F B_{p-1}(K; F)$이다.

**(3), (4)의 준비.** 정수 $k$마다 $t_k$를 $B_{k-1}(K)$의 ($\mathbb{Z}$ 위의) 자유 계수, $s_k$를 $\dim_F B_{k-1}(K; F)$라 하자. $\operatorname{char} F = 0$이면 $u_k = 0$으로 두고, 모든 정수 $k$에서
$$
s_k = t_k - u_{k-1}
$$
임을 보인다.

$k \le 0$이거나 $K^{(k)} = \emptyset$이면 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (2)의 마지막 문장을 $\mathbb{Z}$와 $F$에 써서 $t_k = s_k = 0$이다. 이때 $u_{k-1} = 0$이다. 표수가 $0$이면 정의이고, 그렇지 않으면 베티 수와 꼬임 계수의 (3)의 마지막 문장에 의해 $K^{(k-1)} = \emptyset$이거나 $K^{(k)} = \emptyset$이면 차원 $k - 1$의 꼬임 계수가 없기 때문이다($k \le 0$이면 $K^{(k-1)} = \emptyset$이다).

$k \ge 1$이고 $K^{(k)} \ne \emptyset$이라 하자. [[abstract-simplicial-complex|단체 복합체]]의 (3)에 의해 $K^{(k)}$의 단체에서 꼭짓점 하나를 뺀 것이 $K^{(k-1)}$에 들므로 $K^{(k-1)} \ne \emptyset$이다. $h$, $h'$을 $K^{(k)}$, $K^{(k-1)}$의 나열이라 하고, [[smith-normal-form|스미스 표준형]]의 (5)에 의해 $\mathbb{Z}$ 계수 경계 행렬 $[\partial_k]_{h'h}$의 스미스 표준형 $S$로서 영이 아닌 대각성분 $d_1, \dots, d_t$가 모두 양수인 것을 잡는다. 경계 행렬의 스미스 표준형으로 읽는 호몰로지의 (2)의 (i)에 의해 $t = t_k$이고, (2)에 의해 $s_k$는 $\operatorname{char} F$가 $d_i$를 나누지 않는 $i$의 개수이다. 표수가 $0$이면 $0 \mid d_i$는 $d_i = 0$을 뜻하므로 그런 $i$가 없고 $s_k = t_k$이다. 표수가 소수 $q$이면, $q \mid d_i$인 $d_i$는 $1$이 아니므로 $2$ 이상이다. 베티 수와 꼬임 계수의 (3)을 차원 $k - 1$에 쓰면(이때 $[\partial_{(k-1)+1}]_{h'h}$가 $[\partial_k]_{h'h}$이다) 차원 $k - 1$의 꼬임 계수는 $d_1, \dots, d_t$ 가운데 $2$ 이상인 것을 늘어놓은 열이다. 따라서 $q \mid d_i$인 $i$의 개수는 $u_{k-1}$이고 $s_k = t_k - u_{k-1}$이다.

**(3), (4)의 증명.** $K^{(p)} = \emptyset$이면 [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (1)에 의해 $H_p(K; F)$는 영가군이라 왼쪽은 $0$이다. 베티 수와 꼬임 계수의 (1)에 의해 $b_p(K) = 0$이고 $u_p = 0$이며, 위 준비의 경우 나눔에서처럼 $u_{p-1} = 0$이므로 오른쪽도 $0$이다.

$K^{(p)} \ne \emptyset$이면 (1)과 준비에 의해
$$
\begin{aligned}
\dim_F H_p(K; F) &= n - s_p - s_{p+1} \\
&= (n - t_p - t_{p+1}) \\
&\qquad + u_{p-1} + u_p
\end{aligned}
$$
이다. 베티 수와 꼬임 계수의 (2)에 의해 $n - t_p - t_{p+1} = b_p(K)$이다. 표수가 $0$이면 $u_{p-1} = u_p = 0$이므로 (3)이고, 표수가 소수이면 (4)이다. [[characteristic-of-a-ring|환의 표수]]의 (3)에 의해 체의 표수는 $0$이거나 소수이므로 두 경우뿐이다. 같은 항목의 (4)에 의해 $\operatorname{char} \mathbb{R} = 0$이다.
:::

## 예시와 반례

:::example[꽉 찬 삼각형을 아무 체 계수로]
$T$를 $\{0, 1, 2\}$ 위의 꽉 찬 단체라 합시다. [[homology-as-a-cokernel|경계 행렬의 스미스 표준형으로 읽는 호몰로지]]의 예에서 $[\partial_1]_{h'h}$와 $[\partial_2]_{hg}$의 정수 스미스 표준형의 영이 아닌 대각성분은 각각 $1, 1$과 $1$이고, $\eta(1) = 1 \ne 0$입니다. (2)에 의해 어느 체 $F$에서나 $\dim_F B_0(T; F) = 2$, $\dim_F B_1(T; F) = 1$이므로 (1)에 의해
$$
\begin{aligned}
\dim_F H_0(T; F) &= 3 - 0 - 2 = 1, \\
\dim_F H_1(T; F) &= 3 - 2 - 1 = 0, \\
\dim_F H_2(T; F) &= 1 - 1 - 0 = 0
\end{aligned}
$$
입니다. [[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 예의 $b_0(T) = 1$, $b_1(T) = b_2(T) = 0$과 같고, 꼬임 계수가 없으니 (3), (4)와도 맞습니다.
:::

## 확인 질문

:::check[정수 스미스 표준형의 대각성분만 주어졌을 때 체마다의 차원은?]
어떤 복합체 $K$에서 $|K^{(p)}| = 6$이고, $[\partial_p]$의 양수 스미스 표준형의 영이 아닌 대각성분이 $1, 2$, $[\partial_{p+1}]$의 것이 $1, 2, 6$이라 합시다(이런 복합체가 있는지는 여기서 따지지 않습니다). $\mathbb{R}$, 표수 $2$인 체, 표수 $3$인 체에서 $H_p$의 차원은?

$b_p(K) = 6 - 2 - 3 = 1$이고, 차원 $p$의 꼬임 계수는 $2, 6$, 차원 $p - 1$의 꼬임 계수는 $2$입니다. (3)에 의해 $\mathbb{R}$에서는 $1$입니다. 표수 $2$이면 $u_p = 2$, $u_{p-1} = 1$이므로 (4)에 의해 $1 + 2 + 1 = 4$이고, 표수 $3$이면 $u_p = 1$, $u_{p-1} = 0$이므로 $2$입니다. (2)로 직접 세어도 표수 $2$에서 $\dim B_{p-1} = 1$, $\dim B_p = 1$이라 $6 - 1 - 1 = 4$입니다.
:::

:::check[맨 위 차원에서는 차원 $p$의 꼬임이 끼어들지 않는 까닭은?]
$K^{(p)} \ne \emptyset$이고 $K^{(p+1)} = \emptyset$이며 $F$의 표수가 소수 $q$이면 왜 $\dim_F H_p(K; F) = b_p(K) + u_{p-1}$인가요?

[[betti-numbers-and-torsion-coefficients|베티 수와 꼬임 계수]]의 (3)의 마지막 문장에 의해 $K^{(p+1)} = \emptyset$이면 차원 $p$의 꼬임 계수가 없으므로 $u_p = 0$이고, (4)가 이 꼴이 됩니다. 그래서 이때 체에 따라 차원이 달라진다면 그 까닭은 차원 $p - 1$의 꼬임 계수뿐입니다.
:::
