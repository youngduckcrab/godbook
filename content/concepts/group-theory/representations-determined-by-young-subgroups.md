---
title: 영 부분군의 불변 벡터가 표현을 정한다
title_en: Representations of the symmetric group are determined by the invariants of Young subgroups
aliases: [영 부분군의 불변 벡터의 차원, 불변 벡터로 표현 가려내기, invariants of Young subgroups, fixed-point dimensions of Young subgroups]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 대칭군의 표현 V 에서 영 부분군마다 불변 벡터의 공간의 차원을 재면 그 수들이 V 를 동형을 빼고 정한다. 차원은 기약 성분의 개수에 코스트카 수를 곱해 더한 것이고, 코스트카 수는 지배 순서에서 큰 모양에만 나타나므로 큰 분할부터 차례로 성분의 개수를 되찾을 수 있다.
requires: [integer-partition, dominance-order, semistandard-young-tableau, sum-over-a-finite-set-in-an-abelian-group, symmetric-group, young-permutation-representation, specht-representation, irreducible-representations-of-symmetric-group, youngs-rule, representation-of-a-group, representation-examples, intertwining-map, character-of-a-representation, dimension-of-fixed-vectors, multiplicity-of-irreducible-representation, characters-span-class-functions, dimension-over-a-field, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Generating Λ, Proposition 2.2.10 의 증명, 식 (2.2.8)–(2.2.10) (pp.47–48)"
    checked: original
    note: "슈어 함수를 단항 대칭함수로 전개한 계수 K_{λ,μ} 가 λ 가 μ 를 지배할 때만 0 이 아니고 K_{λ,λ} = 1 이라는 것에서 슈어 함수가 기저임을 얻는다. (2)와 (3)은 같은 삼각꼴을 표현의 기약 성분의 개수에 쓴 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, Proposition 4.44 (p.60); 4.15 The Frobenius character formula, Remark (p.63)"
    checked: original
    note: "Proposition 4.44 는 증명에 쓰는 삼각꼴을 사전식 순서로 적고, Remark 가 그것을 지배 순서와 같은 부분순서로 고친다. Remark 의 식은 삼각꼴을 뒤집어 기약 지표를 유도한 자명한 지표들의 일차결합으로 적은 것이고, (3)은 같은 뒤집기를 불변 벡터의 차원에 쓴 것이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Exercise 7.7 (p.10); 8. Triangularity of Kostka Numbers, Theorem 8.3 (p.11), Theorem 8.5 (p.12)"
    checked: original
    note: "Exercise 7.7 과 Theorem 8.3 은 K_{λ,λ} = 1 이고 K_{λ,μ} 가 0 이 아닌 것이 정확히 λ 가 μ 를 지배할 때라는 것이다. Theorem 8.5 는 이 삼각꼴에서 완전 동차 대칭다항식 h_μ 가 기저임을 얻는다. (2)의 증명이 기대는 것과 같은 삼각꼴이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.2절 Character Table of Some Groups, Example 12.10 (S4) (p.60)"
    checked: original
    note: "S₄ 가 네 원소를 두 쌍으로 나누는 세 방법의 집합 위에 추이적으로 작용한다고 적고, 2차원 기약 표현을 S₃ 과의 관계로 설명한다. '네 사람을 두 쌍으로 나누는 방법'의 V 는 이 작용의 순열 표현이고, 거기서 얻는 2차원 성분이 그 기약 표현이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $(V, \rho)$, $(W, \rho')$은 $S_n$의 [[representation-of-a-group|표현]]이다. 분할과 합성열은 [[integer-partition|수의 분할과 합성열]], $\lambda \trianglerighteq \mu$는 [[dominance-order|지배 순서]], 코스트카 수 $K_{\lambda, \alpha}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]], 영 부분군 $S_\alpha$와 불변 벡터의 공간 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], 슈페히트 표현 $S^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 성분의 개수는 [[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 것이다. 합 $\sum_{\lambda \vdash n}$은 $n$의 분할 전체에 걸친 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이다. $n$의 분할 $\lambda$마다 $m_\lambda$는 $V$에서 $S^\lambda$의 기약 성분의 개수이다.

다음이 성립한다.

1. (불변 벡터의 차원) $\alpha$가 $n$의 합성열이면
   $$
   \dim_{\mathbb{C}} V^{S_\alpha} = \sum_{\lambda \vdash n} m_\lambda K_{\lambda, \alpha}
   $$
   이다.
2. (차원이 표현을 정한다) $V \cong W$인 것은 정확히 $n$의 모든 분할 $\mu$에서 $\dim_{\mathbb{C}} V^{S_\mu} = \dim_{\mathbb{C}} W^{S_\mu}$일 때이다.
3. (성분의 개수를 되찾기) $\mu$가 $n$의 분할이면
   $$
   m_\mu = \dim_{\mathbb{C}} V^{S_\mu} - \sum_{\substack{\lambda \trianglerighteq \mu \\ \lambda \ne \mu}} m_\lambda K_{\lambda, \mu}
   $$
   이다. 합은 $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$인 $n$의 분할 $\lambda$ 전체에 걸친 것이고, 그런 $\lambda$가 없으면 $0$이다. 특히 $m_{(n)} = \dim_{\mathbb{C}} V^{S_n}$이다.

실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다. 증명에서 정수의 계산에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다.
:::

:::english
Let $n$ be a natural number and let $(V, \rho)$ and $(W, \rho')$ be representations of $S_n$. Partitions, weak compositions, the dominance order $\lambda \trianglerighteq \mu$, the Kostka numbers $K_{\lambda, \alpha}$, the Young subgroup $S_\alpha$, the space $V^H$ of invariant vectors and the Specht representation $S^\lambda$ are as in their entries, as are isomorphism $\cong$ of representations and the multiplicity of an irreducible representation. The sum $\sum_{\lambda \vdash n}$ is over all partitions of $n$. For each partition $\lambda$ of $n$ let $m_\lambda$ be the multiplicity of $S^\lambda$ in $V$.

The following hold.

1. (Dimension of the invariant vectors) If $\alpha$ is a weak composition of $n$, then
   $$
   \dim_{\mathbb{C}} V^{S_\alpha} = \sum_{\lambda \vdash n} m_\lambda K_{\lambda, \alpha}.
   $$
2. (The dimensions determine the representation) $V \cong W$ exactly when $\dim_{\mathbb{C}} V^{S_\mu} = \dim_{\mathbb{C}} W^{S_\mu}$ for every partition $\mu$ of $n$.
3. (Recovering the multiplicities) If $\mu$ is a partition of $n$, then
   $$
   m_\mu = \dim_{\mathbb{C}} V^{S_\mu} - \sum_{\substack{\lambda \trianglerighteq \mu \\ \lambda \ne \mu}} m_\lambda K_{\lambda, \mu}.
   $$
   The sum is over all partitions $\lambda$ of $n$ with $\lambda \trianglerighteq \mu$ and $\lambda \ne \mu$, and it is $0$ if there is no such $\lambda$. In particular $m_{(n)} = \dim_{\mathbb{C}} V^{S_n}$.

Real numbers written in place of complex numbers are read by the convention (3) of the entry on the field of complex numbers. For computations with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation accepted in the statement of the well-ordering principle.
:::

## 직관

표현 $V$가 어떤 기약 성분으로 되어 있는지 알려면 보통 지표를 켤레류마다 구합니다. 이 정리는 다른 측정 방법을 줍니다. 영 부분군 $S_\mu$마다 그 부분군이 움직이지 않는 벡터가 몇 차원인지만 잽니다. 벡터가 집합 위의 함수이고 $S_n$이 그 집합의 원소를 옮기는 표현이면, 이 차원은 $S_\mu$의 궤도의 개수라서 세기만 하면 됩니다.

재는 분할의 개수와 기약 표현의 개수가 같으므로 식의 개수와 모르는 수의 개수는 같습니다. 식이 실제로 풀리는 까닭은 코스트카 수의 모양에 있습니다. $K_{\lambda, \mu}$는 $\lambda$가 $\mu$를 지배할 때만 $0$이 아니고 $K_{\mu, \mu} = 1$입니다. 그래서 가장 큰 분할 $(n)$에서 시작하면 $\mu$의 식에 새로 나오는 모르는 수는 $m_\mu$ 하나뿐이고, 큰 분할부터 차례로 풀립니다.

## 증명

:::idea
(1)은 불변 벡터의 차원이 지표의 평균이라는 것과 지표의 전개에서 나온다. (2)는 두 표현의 성분의 개수의 차가 $0$이 아닌 분할 가운데 지배 순서에서 극대인 것을 본다.
:::

:::hint
$\chi_V = \sum_{\lambda \vdash n} m_\lambda \chi^\lambda$의 양변을 $S_\alpha$ 위에서 평균한다.
:::

:::hint
$d_\lambda$가 두 표현에서 $S^\lambda$의 기약 성분의 개수의 차라 하자. 모든 $\mu$에서 $\sum_{\lambda \vdash n} d_\lambda K_{\lambda, \mu} = 0$이다. $d_\mu \ne 0$인 $\mu$ 가운데 극대인 것에서 이 합에 남는 항은 무엇인가?
:::

:::proof
**(1)의 증명.** $\rho$의 정의역을 $S_\alpha$로 좁힌 것은 $S_\alpha$의 표현이고([[representation-examples|표현의 예]]의 (5)의 (i)), 그 지표는 $\chi_V$를 $S_\alpha$로 좁힌 것이며 그 불변 벡터의 공간은 $V^{S_\alpha}$이다. [[dimension-of-fixed-vectors|불변 벡터의 차원]]의 (1)을 $V$와 $S^\lambda$를 이렇게 좁힌 표현들에 쓰고, [[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (6)의 전개를 쓰면
$$
\begin{aligned}
&\dim_{\mathbb{C}} V^{S_\alpha} \\
&\quad = \frac{1}{|S_\alpha|} \sum_{\sigma \in S_\alpha} \chi_V(\sigma) \\
&\quad = \sum_{\lambda \vdash n} m_\lambda \Bigl( \frac{1}{|S_\alpha|} \sum_{\sigma \in S_\alpha} \chi^\lambda(\sigma) \Bigr) \\
&\quad = \sum_{\lambda \vdash n} m_\lambda \dim_{\mathbb{C}} (S^\lambda)^{S_\alpha}
\end{aligned}
$$
이다. 가운데에서 유한한 두 합의 순서를 바꾸었다. [[youngs-rule|영의 규칙]]의 (1)에 의해 $\dim_{\mathbb{C}} (S^\lambda)^{S_\alpha} = K_{\lambda, \alpha}$이다.

**(3)의 증명.** 준표준 영 타블로와 코스트카 수의 (3)에 의해 $K_{\lambda, \mu} \ne 0$이면 $\lambda \trianglerighteq \mu$이고, (4)에 의해 $K_{\mu, \mu} = 1$이다. $\mu \trianglerighteq \mu$이므로 (1)에서 $\alpha = \mu$로 둔 합은 $m_\mu$와, $\lambda \trianglerighteq \mu$이고 $\lambda \ne \mu$인 항들의 합이다. $\mu = (n)$이면 지배 순서의 (2)에 의해 $(n) \trianglerighteq \lambda$이고, 지배 순서는 부분순서이므로 $\lambda \trianglerighteq (n)$인 것은 $\lambda = (n)$뿐이다. $b_{(n)}$은 모든 글자가 $1$이므로 $S_{(n)} = S_n$이다.

**(2)의 증명.** $V \cong W$라 하고 $\Phi : V \to W$를 표현의 동형이라 하자. $\sigma \in S_\mu$, $v \in V$이면 $\rho'(\sigma)\Phi(v) = \Phi(\rho(\sigma)v)$이고 $\Phi$는 단사이므로, $\Phi(v) \in W^{S_\mu}$인 것은 정확히 $v \in V^{S_\mu}$일 때이다. $\Phi$는 전단사인 선형사상이므로 $V^{S_\mu}$의 기저를 $W^{S_\mu}$의 기저로 보내고, 두 차원은 같다.

거꾸로 모든 분할 $\mu$에서 두 차원이 같다고 하자. $m'_\lambda$를 $W$에서 $S^\lambda$의 기약 성분의 개수라 하고 $d_\lambda = m_\lambda - m'_\lambda$라 하면, (1)을 $V$와 $W$에 써서 모든 분할 $\mu$에서
$$
\sum_{\lambda \vdash n} d_\lambda K_{\lambda, \mu} = 0
$$
이다. $d_\lambda \ne 0$인 분할 $\lambda$가 있다고 하자. 지배 순서의 (6)의 (i)에 의해 그런 분할의 집합에는, $d_\lambda \ne 0$이고 $\lambda \trianglerighteq \mu$이면 $\lambda = \mu$인 원소 $\mu$가 있다. 이 $\mu$에서 위의 합의 항 $d_\lambda K_{\lambda, \mu}$가 $0$이 아니면 $d_\lambda \ne 0$이고 $\lambda \trianglerighteq \mu$이므로 $\lambda = \mu$이다. 따라서 합은 $d_\mu K_{\mu, \mu} = d_\mu \ne 0$이 되어 어긋난다. 그러므로 모든 $\lambda$에서 $m_\lambda = m'_\lambda$이다. 대칭군의 기약 표현의 분류의 (5)에 의해 $S_n$의 모든 기약 표현은 어느 $S^\lambda$와 동형이고 동형인 표현의 기약 성분의 개수는 같으므로([[multiplicity-of-irreducible-representation|기약 성분의 개수]]), [[characters-span-class-functions|기약 지표는 류함수 공간을 펼친다]]의 (5)에 의해 $V \cong W$이다.
:::

## 예시와 반례

:::example[네 사람을 두 쌍으로 나누는 방법]
$\{1, 2, 3, 4\}$를 원소 두 개인 집합 둘로 나누는 방법은 $12|34$, $13|24$, $14|23$의 셋입니다. $V$를 이 세 가지의 집합 위의 함수 전체라 하고, $S_4$가 숫자를 옮기는 대로 작용한다고 합시다. $S_\mu$의 불변 벡터는 $S_\mu$의 궤도마다 값이 일정한 함수이므로 차원은 궤도의 개수입니다.

- $S_{(4)}$와 $S_{(3, 1)}$은 셋을 모두 서로 옮기므로 $1$입니다.
- $S_{(2, 2)} = \{e, (1\ 2), (3\ 4), (1\ 2)(3\ 4)\}$는 $12|34$를 고정하고 나머지 둘을 맞바꾸므로 $2$입니다. $S_{(2, 1, 1)} = \{e, (1\ 2)\}$도 $2$입니다.
- $S_{(1^4)} = \{e\}$에서는 $3$입니다.

(3)으로 큰 분할부터 풀면 $m_{(4)} = 1$, $m_{(3, 1)} = 1 - 1 = 0$, $m_{(2^2)} = 2 - 1 - 0 = 1$이고
$$
\begin{aligned}
m_{(2, 1^2)} &= 2 - 1 \cdot 1 - 0 \cdot 2 \\
&\quad - 1 \cdot 1 = 0, \\
m_{(1^4)} &= 3 - 1 \cdot 1 - 0 \cdot 3 \\
&\quad - 1 \cdot 2 - 0 \cdot 3 = 0
\end{aligned}
$$
입니다. 따라서 $V \cong S^{(4)} \oplus S^{(2^2)}$이고, 차원은 $1 + 2 = 3$으로 맞습니다. 지표를 구하지 않았습니다.
:::

:::counterexample[$n = 3$에서 $(1^3)$을 빼고 재면]
분할 하나를 빼면 가려내지 못하는 표현이 생깁니다. $S_3$의 자명한 표현 $S^{(3)}$과 $S^{(3)} \oplus S^{(1^3)}$에서 $S_{(3)}$과 $S_{(2, 1)}$의 불변 벡터의 차원은 모두 $1$입니다. $K_{(1^3), (3)} = K_{(1^3), (2, 1)} = 0$이기 때문입니다. 두 표현은 $S_{(1^3)} = \{e\}$의 불변 벡터, 곧 전체의 차원 $1$과 $2$로 구별됩니다.
:::

:::counterexample[원소가 셋인 순환군의 두 표현]
$S_n$ 대신 아무 유한군을 놓고 모든 부분군의 불변 벡터의 차원을 재어도 표현이 정해지지는 않습니다. $\mathbb{Z}_3$의 생성원을 $1$이 아닌 $1$의 세제곱근 $\omega$를 곱하는 것으로 보내는 $1$차원 표현과 $\omega^2$을 곱하는 것으로 보내는 $1$차원 표현은 지표가 달라 동형이 아닙니다. 그러나 부분군은 자명한 부분군과 전체의 둘뿐이고, 두 표현 모두 불변 벡터의 차원이 차례로 $1$과 $0$입니다.
:::

## 확인 질문

:::check[$S_3$의 표현 $V$에서 $S_{(3)}$, $S_{(2, 1)}$, $S_{(1^3)}$의 불변 벡터의 차원이 $2, 3, 5$이면 $V$는 무엇인가?]
$m_{(3)} = 2$입니다. $K_{(3), (2, 1)} = 1$이므로 $m_{(2, 1)} = 3 - 2 = 1$이고, $K_{(3), (1^3)} = 1$, $K_{(2, 1), (1^3)} = 2$이므로 $m_{(1^3)} = 5 - 2 - 2 = 1$입니다. 따라서 $V$는 $S^{(3)}$ 둘, $S^{(2, 1)}$ 하나, $S^{(1^3)}$ 하나의 직합과 동형입니다.
:::

:::check[$n \ge 2$이고 $V$에서 호환 $(1\ 2)$가 고정하는 벡터가 $0$뿐이면 $V$는 무엇인가?]
$\mu = (2, 1^{n-2})$이면 $S_\mu = \{e, (1\ 2)\}$이므로 $V^{S_\mu} = \{0\}$입니다. (1)에 의해 $m_\lambda K_{\lambda, \mu} = 0$이 모든 $\lambda$에서 성립합니다. $\lambda \ne (1^n)$이면 첫째 행이 $1, 2$로 시작하는 표준 $\lambda$-타블로에서 $1$은 그대로 두고 $2, \dots, n$을 $1, \dots, n-1$로 바꾸어 내용이 $\mu$인 준표준 타블로를 얻으므로 $K_{\lambda, \mu} \ge 1$이고 $m_\lambda = 0$입니다. 남는 것은 $S^{(1^n)}$뿐이므로 $V$는 $\{0\}$이거나 부호 표현 몇 개의 직합과 동형입니다.
:::
