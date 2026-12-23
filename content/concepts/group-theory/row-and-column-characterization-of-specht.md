---
title: 행과 열로 슈페히트 표현을 알아보기
title_en: Characterizing Specht representations by rows and columns
aliases: [슈페히트 표현의 행과 열 판정, characterization of Specht modules by row and column stabilizers]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 분할 λ 의 타블로 t 를 하나 고른다. 대칭군의 기약 표현에 행 안정자가 고정하는 0 이 아닌 벡터가 있고 t 의 열 부호 합이 영사상이 아니면, 그 표현은 λ 의 슈페히트 표현과 동형이다. 거꾸로 슈페히트 표현에서는 두 공간이 모두 1차원이다. 두 조건은 지배 순서에서 서로 반대쪽 부등식을 준다.
requires: [integer-partition, dominance-order, standard-young-tableau, semistandard-young-tableau, intertwining-map, irreducible-representation, young-permutation-representation, column-sign-operator, basic-lemma-for-tableaux, specht-representation, irreducible-representations-of-symmetric-group, youngs-rule, averaging-over-a-group, character-table-of-s4]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12. Representations of Sn, Example 4.37 (pp.58–59); 4.13. Proof of Theorem 4.36, Lemma 4.41 (p.59), 정리의 증명 (p.60); 4.14. Induced representations for Sn, Proposition 4.44 (p.60)"
    checked: original
    note: "Lemma 4.41 은 λ > μ 이면 a_λ ℂ[S_n] b_μ = 0 이라는 것이다. 여기서 a_λ 는 행 부분군 위의 평균, b_μ 는 열 부분군 위의 부호 붙은 평균이고 순서는 사전식 순서이다. Proposition 4.44 는 Hom(U_λ, V_μ) = 0 (μ < λ), dim Hom(U_λ, V_λ) = 1 을 준다. (1)의 부등식과 (4)의 행 쪽 차원이 이것에 해당한다. 이 항목은 사전식 순서 대신 지배 순서를 쓰고, 행의 조건과 열의 조건을 한 기약 표현의 판정으로 묶는다. Example 4.37 은 S₄ 의 2차원 기약 표현의 분할이 (2, 2)라고 적으며, '$S_4$의 $2$차원 기약 표현의 분할 찾기'의 결론과 같다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.10.1. A bit of combinatorics: the Young alternative, Theorem 5.10.1 (p.377); 5.10.2. Algebraic consequences: the sandwich lemmas, Theorem 5.10.8 (p.389)"
    checked: original
    note: "Theorem 5.10.8 은 모양이 λ 인 타블로의 행 쪽 합과 모양이 μ 인 타블로의 열 쪽 부호 붙은 합 사이에 치환을 끼운 곱이, λ_1 + ⋯ + λ_i > μ_1 + ⋯ + μ_i 인 i 가 있으면 0 이라고 한다. (1)과 (2)의 부등식은 이 사실을 기약 표현 위에서 본 것에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]], $t$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 뜻의 $\lambda$-타블로이다. 지배 순서 $\trianglerighteq$는 [[dominance-order|지배 순서]], 코스트카 수 $K_{\nu, \lambda}$는 [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 것이다. 행 안정자 $R_t$, 열 안정자 $C_t$, 열 부호 합 $\varkappa_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 기호 $V^H$는 [[young-permutation-representation|영 부분군과 순열 표현]], 슈페히트 표현 $S^\lambda$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. 기약 표현은 [[irreducible-representation|기약 표현]], 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]]의 것이다.

$(V, \rho)$는 $S_n$의 기약 표현이다. $V$ 위의 $\varkappa_t$의 상을
$$
\varkappa_t(V) = \{\varkappa_t v : v \in V\}
$$
로 쓴다. 다음이 성립한다. (1), (2)에서 $\nu$는 $V \cong S^\nu$인 $n$의 분할이다. 이런 $\nu$는 정확히 하나 있다([[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (5)).

1. (행의 조건) $\dim_{\mathbb{C}} V^{R_t} = K_{\nu, \lambda}$이다. $V^{R_t} \ne \{0_V\}$이면 $\nu \trianglerighteq \lambda$이다.
2. (열의 조건) $\varkappa_t(V) \ne \{0_V\}$이면 $\lambda \trianglerighteq \nu$이다.
3. (판정) $V \cong S^\lambda$인 것은 정확히 $V^{R_t} \ne \{0_V\}$이고 $\varkappa_t(V) \ne \{0_V\}$일 때이다.
4. (차원) $V \cong S^\lambda$이면 $V^{R_t}$와 $\varkappa_t(V)$는 모두 $1$차원이다.

$t$는 $\lambda$-타블로이면 무엇이어도 된다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $t$ a $\lambda$-tableau. The dominance order $\trianglerighteq$, Kostka numbers $K_{\nu, \lambda}$, the row stabilizer $R_t$, the column stabilizer $C_t$, the signed column sum $\varkappa_t$, the notation $V^H$, Specht representations $S^\lambda$, irreducible representations and isomorphism $\cong$ are as in their entries.

Let $(V, \rho)$ be an irreducible representation of $S_n$. We write
$$
\varkappa_t(V) = \{\varkappa_t v : v \in V\}
$$
for the image of $\varkappa_t$ on $V$. The following hold. In (1) and (2), $\nu$ is the partition of $n$ with $V \cong S^\nu$; there is exactly one.

1. (Rows) $\dim_{\mathbb{C}} V^{R_t} = K_{\nu, \lambda}$. If $V^{R_t} \ne \{0_V\}$, then $\nu \trianglerighteq \lambda$.
2. (Columns) If $\varkappa_t(V) \ne \{0_V\}$, then $\lambda \trianglerighteq \nu$.
3. (Criterion) $V \cong S^\lambda$ if and only if $V^{R_t} \ne \{0_V\}$ and $\varkappa_t(V) \ne \{0_V\}$.
4. (Dimensions) If $V \cong S^\lambda$, then $V^{R_t}$ and $\varkappa_t(V)$ are both of dimension $1$.

Any $\lambda$-tableau $t$ may be used.
:::

## 직관

$S_n$의 기약 표현 $V$가 하나 주어졌는데 어느 분할의 것인지 모른다고 합시다. 타블로 $t$를 하나 그려 놓고 두 가지를 물어봅니다. 같은 행의 글자를 아무리 섞어도 변하지 않는 벡터가 있는가? 같은 열의 글자를 섞을 때마다 치환의 부호만큼만 바뀌는 벡터가 있는가? 뒤의 벡터 전체가 $\varkappa_t$의 상입니다.

두 질문은 서로 반대쪽에서 $V$를 조입니다. $V \cong S^\nu$라 하면, 첫째 질문에 있다고 답하려면 $\nu \trianglerighteq \lambda$여야 합니다. 행이 길수록 함께 섞는 글자가 많아서 변하지 않기가 어렵기 때문입니다. 둘째 질문은 거꾸로 $\lambda \trianglerighteq \nu$를 요구합니다. 둘을 모두 통과하는 것은 $\nu = \lambda$뿐입니다.

이 판정이 쓸모 있는 것은 $V$가 어떻게 만들어졌는지 묻지 않기 때문입니다. $V$가 $M^\lambda$ 안에 들어 있을 필요도, 지표를 알 필요도 없습니다. 예를 들어 $S^\lambda$에 부호를 곱해 만든 표현이 어느 분할의 것인지도 이 두 질문으로 알아낼 수 있습니다.

## 증명

:::idea
$V$를 $S^\nu$로 바꾸어 생각한다. 행의 조건은 코스트카 수가 $0$이 아니라는 말이고, 열의 조건은 $M^\nu$ 위에서 $\varkappa_t$가 영사상이 아니라는 말이다. 두 조건이 주는 부등식과 지배 순서의 반대칭성으로 $\nu = \lambda$를 얻는다.
:::

:::hint
$S^\nu$는 $M^\nu$의 부분표현이다. $t$가 $\nu$-타블로가 아니라 $\lambda$-타블로일 때 $M^\nu$ 위의 $\varkappa_t$가 영사상이 되는 것은 언제인가?
:::

:::proof
$\psi : S^\nu \to V$를 표현의 동형사상이라 하자. 먼저 두 공간이 $\psi$로 옮겨진다는 것을 확인한다. $\psi$와 $\psi^{-1}$은 모두 얽힘 사상이므로([[intertwining-map|얽힘 사상과 표현의 동형]]의 (3)의 (i)), $S^\nu$에서 $R_t$의 원소가 모두 고정하는 벡터를 $\psi$는 $V$에서 그런 벡터로 보내고 $\psi^{-1}$은 거꾸로 보낸다. 곧 $\psi$는 $(S^\nu)^{R_t}$를 $V^{R_t}$ 위로 일대일로 보낸다. 또 행 안정자와 열 안정자, 열 부호 합의 (4)에 의해 모든 $w \in S^\nu$에서 $\psi(\varkappa_t w) = \varkappa_t \psi(w)$이고 $\psi$는 전사이므로, $\psi$는 $\varkappa_t(S^\nu)$를 $\varkappa_t(V)$ 위로 일대일로 보낸다. 따라서
$$
\begin{aligned}
\dim_{\mathbb{C}} V^{R_t} &= \dim_{\mathbb{C}} (S^\nu)^{R_t}, \\
\dim_{\mathbb{C}} \varkappa_t(V) &= \dim_{\mathbb{C}} \varkappa_t(S^\nu)
\end{aligned}
$$
이다.

**(1)의 증명.** [[youngs-rule|영의 규칙]]의 (4)를 $S^\nu$와 $\lambda$-타블로 $t$에 쓰면 $\dim_{\mathbb{C}} (S^\nu)^{R_t} = K_{\nu, \lambda}$이다. 이 수가 $0$이 아니면 준표준 영 타블로와 코스트카 수의 (3)에 의해 $\nu \trianglerighteq \lambda$이다.

**(2)의 증명.** $\varkappa_t(V) \ne \{0_V\}$이면 $\varkappa_t(S^\nu) \ne \{0\}$이다. $S^\nu$는 $M^\nu$의 $S_n$-불변 부분공간이므로, 행 안정자와 열 안정자, 열 부호 합의 (4)에 의해 $S^\nu$ 위의 $\varkappa_t$는 $M^\nu$ 위의 $\varkappa_t$를 제한한 것이다. 따라서 $M^\nu$ 위의 $\varkappa_t$는 영사상이 아니고, [[basic-lemma-for-tableaux|타블로와 단어의 기본 보조정리]]의 (4)에 의해 $\lambda \trianglerighteq \nu$이다.

**(3)과 (4)의 증명.** 두 공간이 모두 $\{0_V\}$가 아니라 하자. (1), (2)에 의해 $\nu \trianglerighteq \lambda$이고 $\lambda \trianglerighteq \nu$이므로, 지배 순서가 부분순서라는 것([[dominance-order|지배 순서]]의 (1))에서 $\nu = \lambda$이다. 곧 $V \cong S^\lambda$이다.

거꾸로 $V \cong S^\lambda$라 하자. $\nu = \lambda$이다. (1)과 준표준 영 타블로와 코스트카 수의 (4)에 의해 $\dim_{\mathbb{C}} V^{R_t} = K_{\lambda, \lambda} = 1$이다. 폴리타블로이드와 슈페히트 표현의 (1)과 (4)에 의해 $\varkappa_t(S^\lambda) = \operatorname{span}_{\mathbb{C}}(\mathbf{e}_t)$이고 $\mathbf{e}_t \ne 0$이므로 $\dim_{\mathbb{C}} \varkappa_t(V) = 1$이다. 이것이 (4)이고, 특히 두 공간은 $\{0_V\}$가 아니므로 (3)도 증명되었다.
:::

## 예시와 반례

:::example[$S_3$의 세 기약 표현과 $\lambda = (2, 1)$]
첫째 행이 $1, 2$이고 둘째 행이 $3$인 $t$를 잡으면 $R_t = \{e, (1\ 2)\}$, $C_t = \{e, (1\ 3)\}$입니다.

- 자명한 표현에서는 모든 벡터가 $R_t$에 고정되지만 $\varkappa_t$는 $v - v = 0$이어서 영사상입니다.
- 부호 표현에서는 $\varkappa_t v = v + v = 2v$이지만 $(1\ 2)$가 모든 벡터를 $-1$배 하므로 고정되는 벡터는 $0$뿐입니다.
- $\{z \in \mathbb{C}^3 : z_1 + z_2 + z_3 = 0\}$에서는 $(1, 1, -2)$가 $(1\ 2)$에 고정되고, $\varkappa_t z = (z_1 - z_3, 0, z_3 - z_1)$은 영사상이 아닙니다.

두 조건을 모두 만족하는 것은 셋째뿐이고, 이것이 $S^{(2, 1)}$입니다.
:::

:::example[$S_4$의 $2$차원 기약 표현의 분할 찾기]
지표가 [[character-table-of-s4|S₄ 의 지표표]]의 $\xi$인 $2$차원 기약 표현 $V$를 봅시다. $\xi$의 값은 항등원과 $(1\ 2)(3\ 4)$ 꼴의 원소에서 $2$, 호환에서 $0$입니다. 첫째 행이 $1, 2$, 둘째 행이 $3, 4$인 $(2, 2)$-타블로 $t$를 잡으면
$$
\begin{aligned}
R_t &= \{e, (1\ 2), (3\ 4), (1\ 2)(3\ 4)\}, \\
C_t &= \{e, (1\ 3), (2\ 4), (1\ 3)(2\ 4)\}
\end{aligned}
$$
입니다. $R_t$ 위의 평균은 $V^{R_t}$로의 사영이고 그 대각합은 $\frac{1}{4}(2 + 0 + 0 + 2) = 1$이므로 $V^{R_t}$는 $1$차원입니다([[averaging-over-a-group|군에 대한 평균]]). $V$ 위의 $\varkappa_t$의 대각합은 $2 - 0 - 0 + 2 = 4$로 $0$이 아니므로 $\varkappa_t$는 영사상이 아닙니다. 따라서 (3)에 의해 $V \cong S^{(2, 2)}$입니다. 폴리타블로이드를 만들어 보지 않고 분할을 알아낸 것입니다.
:::

:::counterexample[행의 조건만 만족하는 $S^{(3, 1)}$]
$\lambda = (2, 2)$이고 $V = S^{(3, 1)}$이면 $K_{(3, 1), (2, 2)} = 1$이므로 $V^{R_t}$는 $1$차원입니다. 그러나 $(2, 2) \trianglerighteq (3, 1)$이 아니므로 (2)에 의해 $V$ 위의 $\varkappa_t$는 영사상입니다. 행의 조건 하나로는 $S^{(2, 2)}$를 가려낼 수 없습니다.
:::

:::counterexample[기약이 아닌 표현 $S^{(3)} \oplus S^{(1^3)}$]
$n = 3$, $\lambda = (2, 1)$이라 합시다. 자명한 표현과 부호 표현의 직합에서는 자명한 쪽의 벡터가 $R_t$에 고정되고, 부호 쪽의 벡터에서 $\varkappa_t v = 2v$입니다. 두 조건이 모두 성립하지만 이 표현에는 $S^{(2, 1)}$이 기약 성분으로 들어 있지 않습니다. 두 조건을 서로 다른 조각이 하나씩 채웠기 때문입니다.
:::

## 확인 질문

:::check[$\lambda = (n)$과 $\lambda = (1^n)$에서 두 조건은 무엇을 말하는가?]
$\lambda = (n)$이면 $R_t = S_n$이고 $C_t = \{e\}$입니다. $\varkappa_t$는 항등사상이므로 열의 조건은 늘 성립하고, 행의 조건은 $S_n$이 모두 고정하는 $0$이 아닌 벡터가 있다는 것, 곧 기약인 $V$가 자명한 표현과 동형이라는 것입니다.

$\lambda = (1^n)$이면 $R_t = \{e\}$, $C_t = S_n$입니다. 행의 조건은 늘 성립하고, 열의 조건은 모든 $\pi \in S_n$에서 $\rho(\pi)v = \operatorname{sgn}(\pi)v$인 $0$이 아닌 $v$가 있다는 것이므로 $V$가 부호 표현과 동형이라는 것입니다. $n = 1$이면 두 경우가 같고 두 조건은 모두 성립합니다.
:::

:::check[두 조건이 모두 깨지는 기약 표현도 있는가?]
있습니다. $n = 6$, $\lambda = (4, 1, 1)$, $V = S^{(3, 3)}$이라 합시다. 두 분할은 지배 순서에서 비교 가능하지 않습니다(지배 순서의 (4)). 따라서 (1)과 (2)에 의해 $V^{R_t} = \{0_V\}$이고 $\varkappa_t(V) = \{0_V\}$입니다.
:::

:::check[타블로를 $\sigma \circ t$로 바꾸면 두 공간은 어떻게 달라지는가?]
행 안정자와 열 안정자, 열 부호 합의 (2)에 의해 $R_{\sigma \circ t} = \sigma R_t \sigma^{-1}$이고 $\varkappa_{\sigma \circ t} = \rho(\sigma) \circ \varkappa_t \circ \rho(\sigma)^{-1}$입니다. 따라서 두 공간은 각각 $\rho(\sigma)$로 옮겨집니다. 공간은 달라질 수 있어도 차원은 같으므로, 판정에는 계산하기 편한 타블로를 쓰면 됩니다.
:::
