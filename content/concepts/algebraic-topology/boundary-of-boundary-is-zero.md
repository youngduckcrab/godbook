---
title: 경계의 경계는 0
title_en: The Boundary of a Boundary Is Zero
aliases: [∂∂ = 0, 경계 사상을 두 번 합성하면 영, boundary of a boundary, ∂ squared is zero]
kind: theorem
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 단체 복합체 K 와 모든 정수 p 에서 경계 사상의 합성 ∂_{p−1} ∘ ∂_p (C_p(K; R) 에서 C_{p−2}(K; R) 로 가는 준동형)가 영 준동형임을 보인다. p-단체에서 두 꼭짓점을 빼는 순서 둘이 서로 반대 부호의 항을 주어 상쇄된다는 것을, 꼭짓점의 자리로 쓴 경계 공식과 서로소인 두 조각 위의 합으로 계산한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, cartesian-product, finite-set, adding-or-removing-an-element, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set-in-an-abelian-group, module, module-homomorphism, free-module-on-a-finite-set, abstract-simplicial-complex, simplicial-complex-examples, ordered-simplex-symbol, chain-group, boundary-map]
proof: full
sources:
  - ref: mishra-simplicial-homology
    loc: "Boundary Operator 절, Lemma 'Boundary of a Boundary is Zero' 와 그 증명, 5HomologyGroups.tex:1014–1063; Example 'Verification of ∂_2 ∘ ∂_3 = 0 for a 3-simplex', 1065–1096"
    checked: original
    note: "출처의 증명은 σ = [a_0, …, a_p] 에서 a_i 와 a_j(i < j)를 뺀 (p−2)-단체가 이중합에 두 번, 부호 (−1)^i(−1)^{j−1} 과 (−1)^j(−1)^i 로 나타나 상쇄된다고 한다. a_i 를 먼저 뺀 뒤 a_j 의 자리 번호가 j − 1 이 되는 것은 '(adjusted for indexing after a_i is removed)' 라고 적는다. 이 항목은 자리 번호를 경계 사상 항목의 꼭짓점의 자리 pos_σ 로 바꾸고((가)), 이중합을 순서쌍 (x, y) 의 집합 위의 합으로 쓴 뒤 x < y 인 쌍과 x > y 인 쌍의 두 조각으로 나누어 맞바꾸기로 짝짓는다((다), (라)). Example 'Verification of ∂_2 ∘ ∂_3 = 0 for a 3-simplex' 는 3-단체에서 항 열두 개가 여섯 쌍으로 상쇄되는 것을 직접 계산한다. 이 항목의 예시 '사면체에서 두 번 경계를 잡으면' 이 같은 계산을 크기순 꼭짓점 열 (0, 1, 2, 3) 으로 한 것이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Example 4.1.3 의 끝 문단과 Theorem 4.1.4, p.56"
    checked: original
    note: "출처는 Example 4.1.3 끝에서 ∂_1([v_1, v_2] − [v_0, v_2] + [v_0, v_1]) = 0 을 계산한 뒤 Theorem 4.1.4 로 ∂_{p−1} ∘ ∂_p = 0 을 진술하고, 증명 대신 'Try to prove this yourself from the formula. It is messy but not too hard.' 라고 적는다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:47–49"
    checked: original
    note: "출처는 'A direct computation yields that ∂_k(∂_{k+1}(σ)) = 0 or, equivalently, B_k(Δ; R) ≤ Z_k(Δ; R)' 라고만 적고 계산은 적지 않는다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 경계의 경계 증명의 부호 계산 통독, 출처 인용 대조"
updated: 2026-12-17
---

:::statement
단체 복합체와 $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이다. 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것이고, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것이다. 영 준동형은 [[module-homomorphism|가군 준동형과 동형사상]]의 것이다.

$K$가 단체 복합체이면 모든 정수 $p$에서 합성
$$
\partial_{p-1} \circ \partial_p : C_p(K; R) \to C_{p-2}(K; R)
$$
는 영 준동형이다. 곧 모든 $c \in C_p(K; R)$에서 $\partial_{p-1}(\partial_p(c)) = 0$이다.
:::

:::english
Simplicial complexes and $K^{(p)}$ are as in the entry on simplicial complexes, and $R$ is a commutative ring with unity in the sense of the entry on modules. Chain groups $C_p(K; R)$ are as in the entry on chain groups and the boundary maps $\partial_p$ as in the entry on the boundary map. The zero homomorphism is as in the entry on module homomorphisms.

If $K$ is a simplicial complex, then for every integer $p$ the composite
$$
\partial_{p-1} \circ \partial_p : C_p(K; R) \to C_{p-2}(K; R)
$$
is the zero homomorphism. That is, $\partial_{p-1}(\partial_p(c)) = 0$ for all $c \in C_p(K; R)$.
:::

## 직관

삼각형 $\{0, 1, 2\}$의 경계 $[1, 2] - [0, 2] + [0, 1]$은 한 바퀴 도는 길이고, 한 바퀴 도는 길에는 끝점이 없습니다. 실제로 그 경계는 $([2] - [1]) - ([2] - [0]) + ([1] - [0]) = 0$입니다. 꼭짓점 $2$는 변 $[1, 2]$의 끝점으로 한 번, 변 $[0, 2]$의 끝점으로 한 번 나타나는데, 둘째 변에 $-$가 붙어 있어 지워집니다.

일반적으로 $p \ge 2$이고 $p$-단체 $\sigma$에 경계 사상을 두 번 쓰면, 서로 다른 두 꼭짓점 $x$, $y$를 뺀 $(p-2)$-단체 $\sigma - \{x, y\}$가 나옵니다. 이것은 $x$를 먼저 빼고 $y$를 빼는 길과 $y$를 먼저 빼고 $x$를 빼는 길로 정확히 두 번 나옵니다. 부호는 빼는 꼭짓점의 자리, 곧 남은 꼭짓점 가운데 그보다 작은 것의 개수로 정해집니다. $x < y$라 하면, $x$를 먼저 빼는 길에서는 $y$의 자리가 하나 줄고, $y$를 먼저 빼는 길에서는 $x$의 자리가 그대로입니다. 그래서 두 길의 부호가 반대이고 서로 지워집니다.

이 상쇄는 $R$에서 $1 + 1 = 0$인지와 상관없이 일어납니다. 두 항이 $\varepsilon e$와 $-\varepsilon e$로 정확히 맞서기 때문입니다. 합 전체를 $S$라 할 때 $S = -S$만 보이면 $S + S = 0$이 나올 뿐이고, $R$에서 $1 + 1 = 0$이면 여기서 $S = 0$을 얻을 수 없습니다. 그래서 증명은 항을 쌍으로 짝지어 쌍마다 지웁니다.

## 증명

:::idea
$p \le 1$이면 $\partial_{p-1}$이 영 준동형이다. $p \ge 2$이면 기저 $e_\sigma$에서만 보이면 되고, [[boundary-map|경계 사상]]의 (2)의 (i)을 두 번 쓰면 $\partial_{p-1}(\partial_p(e_\sigma))$는 $x \ne y$인 순서쌍 $(x, y) \in \sigma \times \sigma$ 위의 합 $\sum \pm e_{\sigma - \{x, y\}}$이다. 맞바꾸기 $(x, y) \to (y, x)$가 $x < y$인 쌍과 $x > y$인 쌍을 일대일로 잇고 부호를 바꾼다.
:::

:::hint
경계 사상의 (1)의 둘째 문장으로 $x$를 먼저 뺀 뒤의 $y$의 자리와 $y$를 먼저 뺀 뒤의 $x$의 자리를 비교합니다.
:::

:::proof
$p \le 1$이면 $p - 1 \le 0$이므로 경계 사상의 정의에 의해 $\partial_{p-1}$은 영 준동형이고, 모든 $c$에서 $\partial_{p-1}(\partial_p(c)) = 0$이다.

$p \ge 2$라 하자. $\partial_{p-1} \circ \partial_p$와 영 준동형은 둘 다 $C_p(K; R)$에서 $C_{p-2}(K; R)$로의 $R$-준동형이므로([[module-homomorphism|가군 준동형과 동형사상]]의 (3)), [[chain-group|사슬군]]의 (4)의 마지막 문장에 의해 모든 $\sigma \in K^{(p)}$에서 $\partial_{p-1}(\partial_p(e_\sigma)) = 0$임을 보이면 된다. $\sigma \in K^{(p)}$를 고정하고, 정수 $m$과 $R$-가군의 원소 $z$에 대한 $(-1)^m z$는 경계 사상 항목의 뜻으로 쓴다. 아래에서 $\operatorname{pos}$는 경계 사상 항목의 꼭짓점의 자리이다.

(가) **부호 함수.** $P = \{(x, y) \in \sigma \times \sigma : x \ne y\}$로 두고, $(x, y) \in P$에서
$$
s(x, y) = \operatorname{pos}_\sigma(x) + \operatorname{pos}_{\sigma - \{x\}}(y)
$$
로 둔다. $x < y$이면 경계 사상의 (1)의 둘째 문장에 의해 $\operatorname{pos}_{\sigma - \{x\}}(y) = \operatorname{pos}_\sigma(y) - 1$이고 $\operatorname{pos}_{\sigma - \{y\}}(x) = \operatorname{pos}_\sigma(x)$이므로
$$
s(y, x) = s(x, y) + 1
$$
이다. 따라서 $x < y$이면 $(-1)^{s(y, x)} = -(-1)^{s(x, y)}$이다.

(나) **이중합으로 쓰기.** 경계 사상의 (2)의 (i)에 의해 $\partial_p(e_\sigma) = \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)} e_{\sigma - \{x\}}$이고 모든 $x \in \sigma$에서 $\sigma - \{x\} \in K^{(p-1)}$이다. $\partial_{p-1}$은 덧셈군의 준동형이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)과 가군 준동형과 동형사상의 (1)에 의해
$$
\begin{aligned}
&\partial_{p-1}(\partial_p(e_\sigma)) \\
&\quad = \sum_{x \in \sigma} (-1)^{\operatorname{pos}_\sigma(x)}\, \partial_{p-1}(e_{\sigma - \{x\}})
\end{aligned}
$$
이다. $p - 1 \ge 1$이므로 경계 사상의 (2)의 (i)을 $\sigma - \{x\} \in K^{(p-1)}$에 쓰면
$$
\begin{aligned}
&\partial_{p-1}(e_{\sigma - \{x\}}) \\
&\quad = \sum_{y \in \sigma - \{x\}} (-1)^{\operatorname{pos}_{\sigma - \{x\}}(y)} e_{\sigma - \{x, y\}}
\end{aligned}
$$
이고, 여기서 $\sigma - \{x, y\} = (\sigma - \{x\}) - \{y\} \in K^{(p-2)}$이다. 이 합에 $(-1)^{\operatorname{pos}_\sigma(x)}$를 곱하면 같은 항목의 (4)의 (i)에 의해 항마다 곱한 합이 된다. 곧 $(x, y) \in \sigma \times \sigma$에서의 값이 $x \ne y$이면 $(-1)^{s(x, y)} e_{\sigma - \{x, y\}}$, $x = y$이면 $0$인 함수를 $t : \sigma \times \sigma \to C_{p-2}(K; R)$라 하면, 같은 항목의 (7)의 (iii)에 의해 모든 $x \in \sigma$에서
$$
(-1)^{\operatorname{pos}_\sigma(x)}\, \partial_{p-1}(e_{\sigma - \{x\}}) = \sum_{y \in \sigma} t(x, y)
$$
이다. 같은 항목의 (9)와 (7)의 (iii)에 의해
$$
\begin{aligned}
\partial_{p-1}(\partial_p(e_\sigma)) &= \sum_{(x, y) \in \sigma \times \sigma} t(x, y) \\
&= \sum_{(x, y) \in P} t(x, y)
\end{aligned}
$$
이다.

(다) **두 조각으로 나누기.** $P_< = \{(x, y) \in P : x < y\}$, $P_> = \{(x, y) \in P : x > y\}$로 두면, 서로 다른 두 정수는 어느 한쪽이 더 작으므로 $P = P_< \cup P_>$이고 $P_< \cap P_> = \emptyset$이다. 아벨군 값의 유한집합 위의 합의 (7)의 (i)에 의해
$$
\begin{aligned}
&\sum_{(x, y) \in P} t(x, y) \\
&\quad = \sum_{(x, y) \in P_<} t(x, y) + \sum_{(x, y) \in P_>} t(x, y)
\end{aligned}
$$
이다.

(라) **맞바꾸어 짝짓기.** $(x, y) \in P_<$에서의 값이 $(y, x)$인 함수 $\varphi : P_< \to P_>$는 전단사이다($P_>$에서 $P_<$로 같은 식으로 정한 함수가 역함수이다). 아벨군 값의 유한집합 위의 합의 (3)에 의해 $\sum_{(x, y) \in P_>} t(x, y) = \sum_{(x, y) \in P_<} t(y, x)$이다. $(x, y) \in P_<$이면 $\sigma - \{y, x\} = \sigma - \{x, y\}$이고 (가)에 의해 $t(y, x) = -t(x, y)$이므로, 같은 항목의 (4)의 (i)에 의해
$$
\sum_{(x, y) \in P_>} t(x, y) = -\sum_{(x, y) \in P_<} t(x, y)
$$
이다. (다)의 식에 넣으면 $\partial_{p-1}(\partial_p(e_\sigma)) = 0$이다.
:::

## 예시와 반례

:::example[사면체에서 두 번 경계를 잡으면]
$\sigma = \{0, 1, 2, 3\}$ 위의 꽉 찬 단체에서
$$
\begin{aligned}
\partial_3(e_\sigma) &= e_{\{1, 2, 3\}} - e_{\{0, 2, 3\}} \\
&\quad + e_{\{0, 1, 3\}} - e_{\{0, 1, 2\}}
\end{aligned}
$$
입니다. 각 항에 $\partial_2$를 쓰면 변 $\{2, 3\}$은 $e_{\{1, 2, 3\}}$에서 $+e_{\{2, 3\}}$로($1$을 뺐고 $\{1, 2, 3\}$에서 $1$의 자리는 $0$), $-e_{\{0, 2, 3\}}$에서 $-e_{\{2, 3\}}$로($0$을 뺐고 자리는 $0$) 나타나 지워집니다. 변 $\{0, 3\}$은 $-e_{\{0, 2, 3\}}$에서 $2$를 빼 $-(-1)^1 e_{\{0, 3\}} = +e_{\{0, 3\}}$로, $e_{\{0, 1, 3\}}$에서 $1$을 빼 $(-1)^1 e_{\{0, 3\}} = -e_{\{0, 3\}}$로 나타나 지워집니다. 여섯 변이 모두 이렇게 두 번씩 반대 부호로 나타나므로 $\partial_2(\partial_3(e_\sigma)) = 0$입니다.
:::

:::counterexample[부호를 모두 빼면 두 번 경계를 잡은 값이 0이 아니다]
$\mathbb{Z}$ 계수에서 경계 사상의 부호를 빼고 $\delta_p(e_\sigma) = \sum_{x \in \sigma} e_{\sigma - \{x\}}$로 정한 준동형을 생각하면, $\{0, 1, 2\}$ 위의 꽉 찬 단체에서
$$
\begin{aligned}
&\delta_1(\delta_2(e_{\{0, 1, 2\}})) \\
&\quad = \delta_1(e_{\{1, 2\}} + e_{\{0, 2\}} + e_{\{0, 1\}}) \\
&\quad = 2e_{\{0\}} + 2e_{\{1\}} + 2e_{\{2\}}
\end{aligned}
$$
이고, 이것은 $C_0$의 영원이 아닙니다. 정리의 상쇄에는 자리로 정한 부호 $(-1)^{\operatorname{pos}_\sigma(x)}$가 쓰입니다. 같은 식으로 $R$ 계수에서 $\delta_p$를 정하면, $R$에서 $1 + 1 = 0$일 때는 $-1 = 1$이므로 $\delta_p$와 $\partial_p$가 같은 준동형이고 위의 값도 $0$입니다.
:::

## 확인 질문

:::check[$p = 1$일 때 정리가 말하는 것은?]
$\partial_0 \circ \partial_1 = 0$입니다. $\partial_0$이 영 준동형이므로 계산 없이 성립합니다. 상쇄가 실제로 일어나는 가장 작은 경우는 $p = 2$입니다.
:::

:::check[$\{0, 1, 2\}$ 위의 단체의 둘레 $P$에서 $c = e_{\{0, 1\}} + e_{\{1, 2\}} - e_{\{0, 2\}}$는 어떤 2-사슬의 경계인가?]
아닙니다. $P^{(2)} = \emptyset$이므로 $C_2(P; R)$는 영가군이고 그 경계는 $0$뿐인데 $c \ne 0$입니다. 한편 [[boundary-map|경계 사상]]의 (2)의 (i)로 계산하면 $\partial_1(c) = 0$입니다. 같은 사슬을 꽉 찬 단체 $T$의 $1$-사슬로 보면 $c = \partial_2(e_{\{0, 1, 2\}})$입니다.
:::
