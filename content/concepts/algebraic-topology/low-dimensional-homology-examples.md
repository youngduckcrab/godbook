---
title: 저차원 호몰로지의 예
title_en: Examples of Low-Dimensional Homology
aliases: [꼭짓점을 공유하는 두 삼각형, 꼭짓점을 공유하는 두 삼각형의 둘레, 떨어진 두 꽉 찬 삼각형, 삼각형의 둘레 위의 뿔, examples of low-dimensional homology]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 꼭짓점 0 을 공유하는 두 꽉 찬 삼각형은 0 에서 뿔 조건을 만족해 비순환이고, 그 1-뼈대인 두 삼각형의 둘레는 두 삼각형의 둘레를 도는 순환의 류를 기저로 하는 1 번째 호몰로지를 갖는다. 떨어진 두 꽉 찬 삼각형은 0 번째 호몰로지가 길이 2 인 기저를 갖고, 삼각형의 둘레 위의 뿔에서는 둘레를 도는 순환이 세 삼각형의 합의 경계가 된다.
requires: [set, subset, set-operations, function, finite-set, power-set, graph, components-of-a-graph, module, module-homomorphism, submodule, kernel-and-image-of-module-homomorphism, quotient-module, independence-and-basis-of-modules, free-module, free-module-on-a-finite-set, direct-sum-of-modules, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, graph-of-a-simplicial-complex, ordered-simplex-symbol, chain-group, boundary-map, boundary-of-boundary-is-zero, cycles-and-boundaries, simplicial-homology, homology-vanishes-above-dimension, homology-of-small-complexes, zeroth-homology-and-components, augmentation-and-reduced-homology, homology-of-disjoint-union, homology-of-a-graph, cone-is-acyclic]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 소절, Example 4.1.5, p.57"
    checked: original
    note: "출처 Example 4.1.5 는 대각선 e_5 로 나눈 속 찬 정사각형에서 1-순환의 조건 n_1 = n_2, n_3 = n_4, n_5 = n_3 − n_2 를 풀어 Z_1 의 기저 둘을 얻고, 두 기저 원소가 각각 두 삼각형의 경계이므로 H_1 = 0, 두 삼각형의 2-사슬은 계수가 모두 0 일 때만 순환이므로 H_2 = 0 이라고 계산한다. 출처의 두 삼각형은 변 e_5 를 공유한다. 이 항목의 (1)은 꼭짓점 하나를 공유하는 두 꽉 찬 삼각형의 복합체 T_2 에서 z_1, z_2 가 각 삼각형의 경계임을 보이고, (2)는 두 삼각형의 둘레 W 에서 Z_1 의 기저 둘을 구한다(W 에서는 B_1 = 0 이다)."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Examples 소절, invariants-body.tex:145–148"
    checked: original
    note: "출처는 꼭짓점 하나에서 붙인 두 복합체(쐐기)에 대하여 k ≥ 1 에서 H_k(Δ ∨ Δ'; R) ≅ H_k(Δ; R) ⊕ H_k(Δ'; R) 가 'immediate' 라고 적는다(축약 호몰로지가 아니라 k ≥ 1 의 호몰로지에 대한 진술이다). 이 항목의 (2)의 복합체는 두 삼각형의 둘레를 꼭짓점 0 에서 붙인 것이고, (2)는 그 1 번째 호몰로지를 직접 계산한다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. Postol Thm 4.1.11 뒤 문단과 Thm 4.2.1 을 원문으로, 자유로운 단체의 극대성 논법과 반례 제목을 확인"
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$, 생성하는 단체 복합체는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 뼈대 $K^{\le q}$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이다. 꽉 찬 단체, 단체의 둘레, 그래프의 복합체 $K(G)$, 뿔 $\operatorname{Cone}_w(K)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이고, 연결된 복합체는 [[graph-of-a-simplicial-complex|단체 복합체의 그래프와 연결]]의 것이다. $R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고, $R$-준동형, 동형사상, $\cong$은 [[module-homomorphism|가군 준동형과 동형사상]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것, 직합 $R \oplus R$는 [[direct-sum-of-modules|가군의 유한 직합]]의 것이다. $e_x$와 $j_{Y,X}$는 [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 것이고, 사슬군 $C_p(K; R)$는 [[chain-group|사슬군]]의 것, 방향 기호 $[a, b]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 것, 경계 사상 $\partial_p$는 [[boundary-map|경계 사상]]의 것, $Z_p(K; R)$와 $B_p(K; R)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; R)$와 호몰로지류는 [[simplicial-homology|단체 호몰로지]]의 것이다. 첨가 사상 $\varepsilon$, $\tilde{H}_0$, $R$ 계수로 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이고, 뿔 조건과 뿔 연산자 $\kappa^w_p$는 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것이다.

다음 네 복합체를 둔다.

- $T_2$: $\{\{0, 1, 2\}, \{0, 3, 4\}\}$가 생성하는 단체 복합체(꼭짓점 $0$을 공유하는 두 꽉 찬 삼각형).
- $W$: 꼭짓점 집합이 $\{0, 1, 2, 3, 4\}$이고 변 집합이 여섯 변 $\{0,1\}$, $\{0,2\}$, $\{1,2\}$, $\{0,3\}$, $\{0,4\}$, $\{3,4\}$로 이루어진 그래프 $G_W$의 복합체 $K(G_W)$(꼭짓점 $0$을 공유하는 두 삼각형의 둘레).
- $D$: $\{\{0, 1, 2\}, \{3, 4, 5\}\}$가 생성하는 단체 복합체(떨어진 두 꽉 찬 삼각형).
- $C$: $\{0, 1, 2\}$ 위의 단체의 둘레 $P$에 대한 $\operatorname{Cone}_3(P)$(삼각형의 둘레 위의 뿔).

또 $1$-사슬
$$
\begin{aligned}
z_1 &= [0, 1] + [1, 2] + [2, 0], \\
z_2 &= [0, 3] + [3, 4] + [4, 0]
\end{aligned}
$$
를 둔다. 곧 $z_1 = e_{\{0,1\}} + e_{\{1,2\}} - e_{\{0,2\}}$이고 $z_2 = e_{\{0,3\}} + e_{\{3,4\}} - e_{\{0,4\}}$이며, $z_1$은 $W$, $T_2$, $P$의 $1$-사슬로, $z_2$는 $W$, $T_2$의 $1$-사슬로 본다. 다음이 성립한다.

1. (꼭짓점을 공유하는 두 꽉 찬 삼각형) $T_2$의 단체는 $\{0, 1, 2\}$나 $\{0, 3, 4\}$의 공집합이 아닌 부분집합이다. $T_2$는 꼭짓점 $0$에서 뿔 조건을 만족하고, 따라서 모든 $R$에서 $R$ 계수로 비순환이다. $T_2^{\le 1} = W$이고, $T_2$에서 $z_1 = \partial_2(e_{\{0,1,2\}})$, $z_2 = \partial_2(e_{\{0,3,4\}})$이다.
2. (꼭짓점을 공유하는 두 삼각형의 둘레) $z_1$, $z_2$는 $W$의 $1$-순환이고, 모든 $c \in Z_1(W; R)$에서
   $$
   c = c(\{1,2\})\, z_1 + c(\{3,4\})\, z_2
   $$
   이다. 길이 $2$인 열 $z_1, z_2$는 $Z_1(W; R)$의 기저이고, $B_1(W; R) = \{0\}$이므로 그 류 $z_1 + B_1(W; R)$, $z_2 + B_1(W; R)$는 $H_1(W; R)$의 기저이다. 따라서 $H_1(W; R) \cong R^2$이다. 또 $r$을 $r e_{\{0\}} + B_0(W; R)$로 보내는 함수 $R \to H_0(W; R)$는 동형사상이고, $p \notin \{0, 1\}$에서 $H_p(W; R)$는 영가군이다.
3. (떨어진 두 꽉 찬 삼각형) $D$에 대하여 $(r, s) \in R \oplus R$를 $r e_{\{0\}} + s e_{\{3\}} + B_0(D; R)$로 보내는 함수 $R \oplus R \to H_0(D; R)$는 동형사상이다. 따라서 $e_{\{0\}} + B_0(D; R)$, $e_{\{3\}} + B_0(D; R)$는 $H_0(D; R)$의 기저이다. $p \ne 0$이면 $H_p(D; R)$는 영가군이다. $(e_{\{3\}} - e_{\{0\}}) + B_0(D; R)$는 $\tilde{H}_0(D; R)$의 $0$이 아닌 원소이고, $D$는 어떤 $R$에서도 $R$ 계수로 비순환이 아니다.
4. (삼각형의 둘레 위의 뿔) $C$는 꼭짓점 $3$에서 뿔 조건을 만족하고 모든 $R$에서 $R$ 계수로 비순환이다. $C^{(2)} = \{\{0,1,3\}, \{0,2,3\}, \{1,2,3\}\}$이다. $P$의 $1$-순환 $z_1$을 영으로 넓힌 것을 $x = j_{P^{(1)}, C^{(1)}}(z_1)$이라 하면
   $$
   \begin{aligned}
   \kappa^3_1(x) &= e_{\{0,1,3\}} + e_{\{1,2,3\}} \\
   &\qquad - e_{\{0,2,3\}}
   \end{aligned}
   $$
   이고 $x = \partial_2(\kappa^3_1(x))$이다. 한편 $P$에서는 $z_1$의 류가 $0$이 아니다.
:::

:::english
Simplicial complexes, generated complexes, skeleta, full simplices, boundaries of simplices, complexes of graphs, cones, connectedness, chains, orientation symbols, boundary maps, cycles, boundaries, homology, the augmentation, reduced homology, acyclicity, the cone condition and the cone operator are as in the earlier entries; $R$ is a commutative ring with identity.

Let $T_2$ be the complex generated by $\{0,1,2\}$ and $\{0,3,4\}$; $W = K(G_W)$ where $G_W$ has vertices $0, \dots, 4$ and edges $01, 02, 12, 03, 04, 34$; $D$ the complex generated by $\{0,1,2\}$ and $\{3,4,5\}$; and $C = \operatorname{Cone}_3(P)$ where $P$ is the boundary of the simplex on $\{0, 1, 2\}$. Put $z_1 = [0,1] + [1,2] + [2,0]$ and $z_2 = [0,3] + [3,4] + [4,0]$.

1. $T_2$ satisfies the cone condition at $0$, hence is acyclic with coefficients in every $R$; $T_2^{\le 1} = W$, and $z_1 = \partial_2(e_{\{0,1,2\}})$, $z_2 = \partial_2(e_{\{0,3,4\}})$ in $T_2$.
2. $z_1, z_2$ are $1$-cycles of $W$, every $c \in Z_1(W; R)$ equals $c(\{1,2\}) z_1 + c(\{3,4\}) z_2$, $z_1, z_2$ is a basis of $Z_1(W; R)$ and their classes form a basis of $H_1(W; R) \cong R^2$. Moreover $r \mapsto r e_{\{0\}} + B_0(W; R)$ is an isomorphism $R \to H_0(W; R)$ and $H_p(W; R) = 0$ for $p \notin \{0, 1\}$.
3. $(r, s) \mapsto r e_{\{0\}} + s e_{\{3\}} + B_0(D; R)$ is an isomorphism $R \oplus R \to H_0(D; R)$, $H_p(D; R) = 0$ for $p \ne 0$, the class of $e_{\{3\}} - e_{\{0\}}$ is a nonzero element of $\tilde{H}_0(D; R)$, and $D$ is not acyclic with coefficients in any $R$.
4. $C$ satisfies the cone condition at $3$ and is acyclic; $C^{(2)} = \{\{0,1,3\}, \{0,2,3\}, \{1,2,3\}\}$, and the extension by zero of the $1$-cycle $z_1$ of $P$ is the boundary of $e_{\{0,1,3\}} + e_{\{1,2,3\}} - e_{\{0,2,3\}}$, its image under $\kappa^3_1$, whereas the class of $z_1$ in $P$ is nonzero.
:::

## 직관

네 복합체는 모두 꼭짓점이 대여섯 개뿐이지만, 호몰로지가 무엇을 재는지를 차원 $0$과 $1$에서 하나씩 보여 줍니다. 두 삼각형의 둘레 $W$에는 서로 다른 두 사이클이 있어 $H_1$의 기저가 둘이고, 사이클마다 그 사이클에만 있는 변 하나($\{1, 2\}$와 $\{3, 4\}$)에서의 값이 순환을 정합니다. 같은 사이클을 속이 찬 삼각형으로 메운 $T_2$에서는 두 사이클의 순환이 각각 삼각형의 경계가 되어 $H_1$이 사라집니다. $W$는 $T_2$의 $1$-뼈대이므로 두 복합체의 $1$-순환은 같고, 달라지는 것은 경계뿐입니다.

$T_2$와 $D$는 둘 다 꽉 찬 삼각형 두 개로 이루어지지만, 꼭짓점을 공유하느냐에 따라 $H_0$이 다릅니다. 떨어진 $D$에서는 두 삼각형의 꼭짓점을 잇는 걸음이 없어 $e_{\{3\}} - e_{\{0\}}$이 경계가 되지 않습니다. 삼각형의 둘레 위의 뿔 $C$는 둘레의 사이클을 새 꼭짓점 $3$까지 덮어 메운 것이고, 뿔 연산자가 그 덮개를 계산해 줍니다.

## 증명

:::idea
$T_2$와 $C$는 뿔 조건으로 비순환입니다. $W$에서는 순환에서 $z_1$과 $z_2$를 알맞게 빼면 변 $\{1, 2\}$와 $\{3, 4\}$에서 $0$인 순환이 남는데, 꼭짓점 $1, 2, 3, 4$마다 그 꼭짓점을 지나는 변이 둘뿐이라 순환의 조건이 남은 계수를 모두 $0$으로 만듭니다. $D$는 꼭짓점이 겹치지 않는 두 꽉 찬 단체로 나뉘므로 서로소 합의 호몰로지와 뿔의 비순환성을 함께 씁니다.
:::

:::proof
**(1)의 증명.** [[abstract-simplicial-complex|단체 복합체]]의 생성하는 단체 복합체의 정의에서 $T_2$의 단체는 $\{0, 1, 2\}$나 $\{0, 3, 4\}$의 공집합이 아닌 부분집합이다. $\rho$가 $\{0, 1, 2\}$의 공집합이 아닌 부분집합이면 $\rho \cup \{0\}$도 그렇고, $\{0, 3, 4\}$에 대해서도 같으므로 $T_2$의 모든 단체 $\rho$에서 $\rho \cup \{0\} \in T_2$이다. $0 \in V(T_2)$이므로 $T_2$는 꼭짓점 $0$에서 뿔 조건을 만족하고, [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (3)에 의해 $R$ 계수로 비순환이다. [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 정의에서 $T_2^{\le 1}$은 원소가 $2$개 이하인 $T_2$의 단체, 곧 $\{0\}, \dots, \{4\}$와 여섯 변 $\{0,1\}$, $\{0,2\}$, $\{1,2\}$, $\{0,3\}$, $\{0,4\}$, $\{3,4\}$이고, 이것은 [[simplicial-complex-examples|단체 복합체의 예]]의 $K(G_W)$의 정의와 같으므로 $T_2^{\le 1} = W$이다. [[boundary-map|경계 사상]]의 (4)의 (ii)와 [[chain-group|사슬군]]의 (3)에 의해
$$
\begin{aligned}
\partial_2(e_{\{0,1,2\}}) &= [1, 2] - [0, 2] + [0, 1] \\
&= z_1, \\
\partial_2(e_{\{0,3,4\}}) &= [3, 4] - [0, 4] + [0, 3] \\
&= z_2
\end{aligned}
$$
이다($[2, 0] = -[0, 2]$, $[4, 0] = -[0, 4]$는 [[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (2)).

**(2)의 증명.** [[homology-vanishes-above-dimension|차원보다 큰 곳의 호몰로지]]의 (3)의 (i)과 (iii)을 $T_2$와 $q = 1$에 쓰면 $C_1(W; R) = C_1(T_2; R)$이고 $Z_1(W; R) = Z_1(T_2; R)$이다. (1)과 [[boundary-of-boundary-is-zero|경계의 경계는 0]]에 의해 $\partial_1(z_1) = \partial_1(\partial_2(e_{\{0,1,2\}})) = 0$이고 $z_2$도 같으므로, $z_1$, $z_2$는 $W$의 $1$-순환이다.

$c \in Z_1(W; R)$이고 $c' = c - c(\{1,2\}) z_1 - c(\{3,4\}) z_2$라 하자. $c'$은 $1$-순환이고, $z_1(\{1,2\}) = 1$, $z_2(\{1,2\}) = 0$, $z_1(\{3,4\}) = 0$, $z_2(\{3,4\}) = 1$이므로 $c'(\{1,2\}) = c'(\{3,4\}) = 0$이다. $W$의 변 가운데 꼭짓점 $1$을 품는 것은 $\{0,1\}$과 $\{1,2\}$뿐이므로, 경계 사상의 (2)의 (iii)을 $\tau = \{1\}$에 쓰면($\operatorname{pos}_{\{0,1\}}(0) = 0$, $\operatorname{pos}_{\{1,2\}}(2) = 1$)
$$
\begin{aligned}
0 &= \partial_1(c')(\{1\}) \\
&= c'(\{0,1\}) - c'(\{1,2\}) = c'(\{0,1\})
\end{aligned}
$$
이다. 같은 식으로 $\tau = \{2\}$에서 $0 = c'(\{0,2\}) + c'(\{1,2\})$, $\tau = \{3\}$에서 $0 = c'(\{0,3\}) - c'(\{3,4\})$, $\tau = \{4\}$에서 $0 = c'(\{0,4\}) + c'(\{3,4\})$이므로 $c'(\{0,2\}) = c'(\{0,3\}) = c'(\{0,4\}) = 0$이다. 따라서 $c'$은 여섯 변 모두에서 $0$이고 $c' = 0$이다. 이것이 $c$의 식이다.

그러면 $z_1$, $z_2$는 $Z_1(W; R)$를 생성한다. $a z_1 + b z_2 = 0$이면 $\{1, 2\}$와 $\{3, 4\}$에서의 값을 보아 $a = 0$, $b = 0$이므로 일차독립이고, $z_1, z_2$는 $Z_1(W; R)$의 기저이다([[independence-and-basis-of-modules|가군의 일차독립과 기저]]). $W^{(2)} = \emptyset$이므로 [[homology-of-a-graph|그래프의 호몰로지]]의 (1)에 의해 $B_1(W; R) = \{0\}$이고 $\pi_{B_1(W; R)}$는 동형사상이며, 가군의 일차독립과 기저의 (6)의 (iv)에 의해 두 류는 $H_1(W; R)$의 기저이다. [[free-module|자유 가군과 기저의 보편 성질]]의 (1)에 의해 $R^2 \cong H_1(W; R)$이다. $0$과 다른 모든 꼭짓점 $v$에서 $\{0, v\} \in W$이므로 [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (1)에 의해 $H_0$의 함수는 동형사상이고, $p \notin \{0, 1\}$이면 그래프의 호몰로지의 (1)에 의해 $H_p(W; R)$는 영가군이다.

**(3)의 증명.** $K_1$을 $\{0, 1, 2\}$ 위의 꽉 찬 단체, $K_2$를 $\{3, 4, 5\}$ 위의 꽉 찬 단체라 하자. 단체 복합체의 예의 (1)에 의해 둘은 $D$의 부분 복합체이고, $D$의 단체는 $\{0,1,2\}$나 $\{3,4,5\}$의 공집합이 아닌 부분집합이므로 $K_1$이나 $K_2$의 단체이다. $V(K_1) = \{0, 1, 2\}$와 $V(K_2) = \{3, 4, 5\}$는 서로소이다. 따라서 [[homology-of-disjoint-union|꼭짓점이 서로소인 부분 복합체들의 호몰로지]]의 (3)에 의해, $p$마다 $(x_1, x_2)$를 $J^1_p(x_1) + J^2_p(x_2)$로 보내는 함수 $H_p(K_1; R) \oplus H_p(K_2; R) \to H_p(D; R)$는 동형사상이다. 뿔 연산자와 뿔의 비순환성의 (5)와 (3)에 의해 $K_1$, $K_2$는 비순환이므로 $p \ne 0$이면 $H_p(K_1; R)$, $H_p(K_2; R)$가 영가군이고, 따라서 $H_p(D; R)$도 영가군이다. $p = 0$이면 $\varphi_0 : R \to H_0(K_1; R)$와 $\varphi_3 : R \to H_0(K_2; R)$가 동형사상이고, [[direct-sum-of-modules|가군의 유한 직합]]의 (6)에 의해 $(r, s)$를 $(\varphi_0(r), \varphi_3(s))$로 보내는 함수는 동형사상이다. 이것과 위의 동형사상의 합성은 $(r, s)$를
$$
\begin{aligned}
&J^1_0(r e_{\{0\}} + B) + J^2_0(s e_{\{3\}} + B) \\
&\quad = r e_{\{0\}} + s e_{\{3\}} + B_0(D; R)
\end{aligned}
$$
로 보낸다(꼭짓점의 기저 원소를 영으로 넓히면 같은 꼭짓점의 기저 원소이다 — [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (7)의 (i)). 따라서 (3)의 함수는 동형사상이고([[module-homomorphism|가군 준동형과 동형사상]]), $R \oplus R$의 기저 $(1, 0)$, $(0, 1)$의 상인 두 류는 $H_0(D; R)$의 기저이다(가군의 일차독립과 기저의 (6)의 (iv)).

$(-1, 1) \ne 0$이므로 그 상 $(e_{\{3\}} - e_{\{0\}}) + B_0(D; R)$는 $0$이 아니다. [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (1)에 의해 $\varepsilon(e_{\{3\}} - e_{\{0\}}) = 1 - 1 = 0$이므로, 그 항목의 (1)의 (ii)에 의해 이 류는 $\tilde{H}_0(D; R)$의 원소이다. 따라서 $\tilde{H}_0(D; R)$는 영가군이 아니고 $D$는 $R$ 계수로 비순환이 아니다.

**(4)의 증명.** $3 \notin \{0, 1, 2\} = V(P)$이므로 뿔 연산자와 뿔의 비순환성의 (4)에 의해 $C$는 꼭짓점 $3$에서 뿔 조건을 만족하고 비순환이다. 단체 복합체의 예의 (4)의 (iii)에 의해 $C^{(2)}$는 $P^{(2)} = \emptyset$과 $\{\sigma \cup \{3\} : \sigma \in P^{(1)}\}$의 합집합이고, $P^{(1)} = \{\{0,1\}, \{0,2\}, \{1,2\}\}$이므로 $C^{(2)}$는 위의 세 집합이다. 그 항목의 (4)의 (i)에 의해 $P$는 $C$의 부분 복합체이고, $x = j_{P^{(1)}, C^{(1)}}(z_1)$로 두면 유한집합 위의 자유 가군의 (7)의 (i)에 의해 $x = e_{\{0,1\}} + e_{\{1,2\}} - e_{\{0,2\}}$($C_1(C; R)$의 원소)이다. 뿔 연산자와 뿔의 비순환성의 (1)에 의해, $3$은 $\{0,1,3\}$, $\{1,2,3\}$, $\{0,2,3\}$의 가장 큰 원소라 자리가 $2$이므로
$$
\begin{aligned}
\kappa^3_1(x) &= e_{\{0,1,3\}} + e_{\{1,2,3\}} \\
&\qquad - e_{\{0,2,3\}}
\end{aligned}
$$
이다. [[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (5)에 의해 $z_1$은 $P$의 $1$-순환이므로 [[cycles-and-boundaries|순환과 경계]]의 (5)에 의해 $x$는 $C$의 $1$-순환이고, 뿔 연산자와 뿔의 비순환성의 (3)에 의해 $x = \partial_2(\kappa^3_1(x))$이다. 작은 복합체의 호몰로지의 (5)에 의해 $r$을 $r z_1 + B_1(P; R)$로 보내는 함수는 동형사상이므로 $z_1 + B_1(P; R) \ne 0$이다($1 \ne 0$).
:::

## 예시와 반례

:::example[세 삼각형의 경계를 직접 더하기]
(4)의 식을 직접 확인해 봅시다. 경계 사상의 (4)의 (ii)로
$$
\begin{aligned}
\partial_2(e_{\{0,1,3\}}) &= [1, 3] - [0, 3] + [0, 1], \\
\partial_2(e_{\{1,2,3\}}) &= [2, 3] - [1, 3] + [1, 2], \\
\partial_2(e_{\{0,2,3\}}) &= [2, 3] - [0, 3] + [0, 2]
\end{aligned}
$$
이고, 첫째와 둘째를 더하고 셋째를 빼면 꼭짓점 $3$을 품는 변 $[0, 3]$, $[1, 3]$, $[2, 3]$이 모두 지워져 $[0, 1] + [1, 2] - [0, 2]$, 곧 $z_1$이 남습니다. 뿔의 옆을 이루는 세 삼각형이 꼭짓점 $3$으로 가는 변을 서로 지우며 둘레의 순환만 남기는 것입니다.
:::

:::counterexample[$W$는 사이클이 둘이지만 $H_0(W; R) \cong R$이다]
$W$의 그래프에는 사이클이 두 개 있지만 연결된 복합체이므로 (2)에 의해 $H_0(W; R) \cong R$입니다. 사이클이 만드는 순환은 $H_1$이 세고, $H_0$은 연결된 덩어리의 개수를 셉니다. 반대로 $D$에서는 $1$-순환이 모두 경계이지만(두 삼각형이 속이 차 있어 $H_1(D; R)$는 영가군입니다) 덩어리가 둘이어서 $H_0(D; R)$의 기저가 둘입니다.
:::

## 확인 질문

:::check[$W$의 $1$-순환 $c$가 $c(\{1,2\}) = 2$, $c(\{3,4\}) = -1$을 만족하면 $c(\{0,3\})$은?]
(2)에 의해 $c = 2z_1 - z_2$이고 $z_2(\{0,3\}) = 1$, $z_1(\{0,3\}) = 0$이므로 $c(\{0,3\}) = -1$입니다.
:::

:::check[$D$에서 꼭짓점 $1$과 $4$의 류의 차는 $0$인가?]
아닙니다. $1$과 $0$은 같은 삼각형의 꼭짓점이라 $e_{\{1\}} + B = e_{\{0\}} + B$이고, 같은 식으로 $e_{\{4\}} + B = e_{\{3\}} + B$입니다([[homology-of-small-complexes|작은 복합체의 호몰로지]]의 (1)을 각 삼각형에 쓴 뒤 영으로 넓힙니다). 따라서 차는 $(e_{\{3\}} - e_{\{0\}}) + B$이고, (3)에 의해 $0$이 아닙니다.
:::
