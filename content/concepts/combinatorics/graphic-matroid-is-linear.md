---
title: 그래프 매트로이드의 벡터 표현
title_en: Graphic Matroids Are Representable over Every Field
aliases: [그래프 매트로이드의 벡터 표현, 그래프 매트로이드는 모든 체 위에서 표현 가능하다, 변의 방향과 벡터, graphic matroids are linear, representation of a graphic matroid, signed incidence vectors]
kind: theorem
field: combinatorics
msc: ["05B35", "05C50"]
level: undergrad
summary: 그래프의 변마다 방향을 하나 정하고 시작하는 꼭짓점의 자리에 1, 끝나는 꼭짓점의 자리에 -1 을 둔 벡터를 대응시키면, 그 벡터들의 선형 매트로이드가 그래프 매트로이드이다. 따라서 그래프 매트로이드는 모든 체 위에서 표현 가능하고, 어떤 체 위에서 표현 가능하지 않은 매트로이드는 그래프에서 나오지 않는다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, recursion-theorem, finite-set, number-of-elements-is-unique, field, vector-space-over-a-field, linear-maps-over-a-field, dimension-over-a-field, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, matroid, rank-function-of-a-matroid, vector-matroid, graphic-matroid]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 4, Example 4.7, p.12–13; Example 4.8 의 마지막 문단, p.13"
    checked: original
    note: "변마다 방향을 정하고, 변을 두 끝의 차로 보내는 단체 사슬의 경계 사상의 값으로 그래프 매트로이드를 표현한다. 독립집합이 같다는 것은 따로 증명하지 않고 랭크를 적는다. (1)의 벡터는 이것과 같은 꼴이다. Example 4.8 의 마지막 문단은 그래프 매트로이드가 'regular' 이고 U_{2,4} 는 그렇지 않으므로 그래프에서 나오지 않는다고 적는다. (3)은 같은 결론을 원소가 둘인 체 하나로 얻는다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.5 A few structural results, Relating various classes 와 Obstructions to representability, p.118"
    checked: original
    note: "그래프 매트로이드가 선형이라는 것과, 그래프 매트로이드인 것이 U_{2,4}, 파노 매트로이드 등 다섯 매트로이드를 마이너로 갖지 않는 것과 같다는 것을 증명 없이 적는다. (2), (3)과 겹친다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Graphic.lean:576 (숲의 벡터의 일차독립), 635 (cycleMatroidRep), 673 (cycleMatroid_representable)"
    checked: original
    note: "변에 방향을 주고 부호가 붙은 결합행렬로 그래프 매트로이드를 모든 체 위에서 표현하는 형식 증명이다. (1), (2)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드와 균등 매트로이드 $U_{k,n}$, 매트로이드의 동형은 [[matroid]], 선형 매트로이드 $M(v)$와 "$K$ 위에서 표현 가능하다"는 [[vector-matroid|선형 매트로이드]], 그래프 매트로이드 $M(G)$는 [[graphic-matroid|그래프 매트로이드]]의 것이다. 그래프, 꼭짓점, 변은 [[graph|그래프]], 연결 성분 전체의 집합 $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $K$는 [[field|체]]이고, 유한집합 $V$에서 $K$로의 함수 전체의 벡터공간 $K^V$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 것이다. $x \in V$에서 값이 $1$이고 다른 모든 점에서 값이 $0$인 함수를 여기서는 $\varepsilon_x \in K^V$로 쓴다(그 항목의 $e_x$이다. $e$는 변을 나타내는 데 쓴다).

$G = (V, E)$는 그래프이다. 변 $e \in E$마다 두 끝을 순서대로 적은 순서쌍 $(x_e, y_e)$, 곧 $e = \{x_e, y_e\}$인 순서쌍이 하나씩 정해져 있다고 하자. 이것을 변의 **방향**이라 하고, 함수 $v : E \to K^V$를
$$
v_e = \varepsilon_{x_e} - \varepsilon_{y_e}
$$
로 정한다. 다음이 성립한다.

1. (벡터 표현) $M(v) = M(G)$이다. 방향을 어떻게 정해도 그렇다.
2. (모든 체 위에서) $M(G)$는 모든 체 위에서 표현 가능하다. $F \subseteq E$이면
   $$
   \begin{aligned}
   &\dim_K \operatorname{span}_K v(F) \\
   &\quad = |V| - |\mathcal{C}_{(V, F)}|
   \end{aligned}
   $$
   이다.
3. (그래프에서 나오지 않는 매트로이드) 매트로이드 $N$이 표현 가능하지 않은 체가 하나라도 있으면, $N$은 어떤 그래프의 그래프 매트로이드와도 동형이 아니다. 특히 $U_{2,4}$가 그렇다.
:::

:::english
Matroids, the uniform matroids $U_{k,n}$ and isomorphisms of matroids are as in the entry on matroids; the vector matroid $M(v)$ and the phrase "representable over $K$" are as in the entry on vector matroids; the graphic matroid $M(G)$ is as in the entry on graphic matroids. Graphs, vertices, edges and the set $\mathcal{C}_G$ of all connected components are as in the entries on graphs. $K$ is a field, and the vector space $K^V$ of all functions from a finite set $V$ to $K$ is as in the entry on function spaces on a finite set. For $x \in V$, the function with value $1$ at $x$ and value $0$ at every other point is written $\varepsilon_x \in K^V$ here (it is $e_x$ in that entry; we use $e$ for edges).

Let $G = (V, E)$ be a graph. Suppose that for each edge $e \in E$ an ordered pair $(x_e, y_e)$ listing its two ends in order, that is, with $e = \{x_e, y_e\}$, is fixed. We call this the **direction** of the edge, and define a function $v : E \to K^V$ by
$$
v_e = \varepsilon_{x_e} - \varepsilon_{y_e}.
$$
The following hold.

1. (Representation by vectors) $M(v) = M(G)$. This is so however the directions are chosen.
2. (Over every field) $M(G)$ is representable over every field. If $F \subseteq E$, then
   $$
   \begin{aligned}
   &\dim_K \operatorname{span}_K v(F) \\
   &\quad = |V| - |\mathcal{C}_{(V, F)}|.
   \end{aligned}
   $$
3. (Matroids that do not come from graphs) If there is even one field over which a matroid $N$ is not representable, then $N$ is not isomorphic to the graphic matroid of any graph. In particular, this is so for $U_{2,4}$.
:::

## 직관

변을 "$x$에서 출발해 $y$에 도착하는 한 걸음"으로 보고 $\varepsilon_x - \varepsilon_y$라는 벡터로 적습니다. 걸음을 이어 가면 가운데 꼭짓점의 자리는 $+1$과 $-1$이 만나 지워지고 처음과 끝만 남습니다. 사이클을 한 바퀴 돌면 처음과 끝이 같으므로 모두 지워져 $0$이 됩니다. 이것이 사이클의 변의 벡터들이 일차종속인 까닭입니다.

숲에서는 이렇게 지워지는 일이 없습니다. 숲의 변 $d$를 지우면 그래프가 두 쪽으로 갈라지는데, 한쪽에 있는 꼭짓점의 좌표를 모두 더해 보면 $d$만 그 합에 흔적을 남깁니다. 나머지 변은 두 끝이 같은 쪽에 있어 더하면 $0$이기 때문입니다. 그래서 $d$의 계수를 읽어 낼 수 있습니다.

이 계산에서 체에 관하여 쓴 것은 $1 \ne 0$뿐입니다. 그래서 어떤 체에서도 같은 매트로이드가 나옵니다. 매트로이드가 그래프에서 나오는지 물을 때, 표현 가능하지 않은 체를 하나 찾는 것이 아니라고 답하는 한 방법이 됩니다.

## 증명

:::idea
$V$의 부분집합 $S$의 좌표를 모두 더하는 범함수 $\lambda_S$를 쓴다. 숲에서 변 $d$를 뺀 그래프의 한 연결 성분을 $S$로 잡으면 $\lambda_S$는 $d$의 벡터에서만 $0$이 아니다. 사이클에서는 변의 벡터에 알맞은 부호를 붙여 더하면 $0$이 된다.
:::

:::hint
사이클을 따라 $\varepsilon_{w(0)} - \varepsilon_{w(1)}$, $\varepsilon_{w(1)} - \varepsilon_{w(2)}$, …를 모두 더하면 무엇이 됩니까? 이 차들은 변의 벡터와 어떤 관계입니까?
:::

:::hint
숲 $(V, F)$에서 변 $d = \{x, y\}$를 지우면 $x$와 $y$가 갈라집니다. $x$ 쪽의 꼭짓점의 좌표만 더하는 범함수를 $\sum_{e \in F} c(e) v_e = 0$에 써 보십시오.
:::

:::proof
$S \subseteq V$에 대하여 함수 $\lambda_S : K^V \to K$를 $\lambda_S(f) = \sum_{x \in S} f(x)$로 정한다. 이것은 $K$-선형사상이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (4)의 (i)과 (6)의 (i)). $\lambda_S(\varepsilon_x)$는 $x \in S$이면 $1$이고 아니면 $0$이다. 따라서 변 $e$에 대하여 다음이 성립한다.

- $e$의 두 끝이 모두 $S$에 있거나 모두 $S$ 밖에 있으면 $\lambda_S(v_e) = 0$이다. 한 끝만 $S$에 있으면 $\lambda_S(v_e)$는 $1$이거나 $-1$이다. ($*$)

체에서 $1 \ne 0$이므로 $-1 \ne 0$이다.

**(1)의 증명.** $F \subseteq E$라 하자. $(V, F)$가 숲인 것과 $F$가 $v$에 관하여 일차독립인 것이 같음을 보인다.

*$(V, F)$가 숲이라 하자.* $c : F \to K$가 $\sum_{e \in F} c(e)v_e = 0$이라 하고 $d = \{x, y\} \in F$를 잡는다. $S$를 $(V, F - \{d\})$에서 $x$를 포함하는 연결 성분이라 하자. [[tree|나무와 숲]]의 (5)에 의해 $y \notin S$이므로 $\lambda_S(v_d)$는 $1$이거나 $-1$이다. $e \in F - \{d\}$이면 $e$는 $(V, F - \{d\})$의 변이므로 두 끝이 한 연결 성분에 있고, ($*$)에 의해 $\lambda_S(v_e) = 0$이다. $\lambda_S$를 관계식에 쓰면
$$
0 = \sum_{e \in F} c(e)\,\lambda_S(v_e) = c(d)\,\lambda_S(v_d)
$$
이다(같은 항목의 (5)의 (i), (4)의 (iv)). 따라서 $c(d) = 0$이다. $d$는 $F$의 아무 원소이므로 $F$는 일차독립이다.

*$(V, F)$가 숲이 아니라 하자.* $(V, F)$에 길이 $k$인 사이클 $w$가 있다. $1 \le i \le k$에서 $d_i = \{w(i - 1), w(i)\}$로 두면 $d_1, \dots, d_k$는 $F$의 서로 다른 변이다([[cycle-in-a-graph|그래프의 사이클]]의 (1)). $v_{d_i}$는 $\varepsilon_{w(i-1)} - \varepsilon_{w(i)}$이거나 그 덧셈의 역원이므로
$$
\varepsilon_{w(i-1)} - \varepsilon_{w(i)} = \sigma_i v_{d_i}
$$
인 $\sigma_i \in \{1, -1\}$이 있다. $w(0) = w(k)$이고 $w(0), \dots, w(k - 1)$이 서로 다르므로, $w(1), \dots, w(k)$도 서로 다르고 두 열은 같은 꼭짓점의 집합을 늘어놓은 것이다. 따라서
$$
\begin{aligned}
\sum_{i=1}^{k} \sigma_i v_{d_i} &= \sum_{i=1}^{k} \varepsilon_{w(i-1)} \\
&\quad - \sum_{i=1}^{k} \varepsilon_{w(i)} = 0
\end{aligned}
$$
이다. $c(d_i) = \sigma_i$이고 $F$의 나머지 변에서 값이 $0$인 함수 $c : F \to K$를 잡으면 $\sum_{e \in F} c(e)v_e = 0$이고(같은 항목의 (3)과 (7)의 (iii)) $c(d_1) \ne 0$이므로 $F$는 일차독립이 아니다.

이 증명에서 방향에 관하여 쓴 것은 $e = \{x_e, y_e\}$뿐이다.

**(2)의 증명.** $V$의 나열을 하나 잡고 변마다 두 끝 가운데 먼저 나오는 것을 $x_e$, 나중에 나오는 것을 $y_e$로 두면 방향이 정해진다. $K^V$는 유한차원이므로([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)) (1)에 의해 $M(G)$는 $K$ 위에서 표현 가능하다. 차원의 식은 [[vector-matroid|선형 매트로이드]]의 (3)의 (i)과 [[graphic-matroid|그래프 매트로이드]]의 (1)에서 나온다.

**(3)의 증명.** $N$이 어떤 그래프 $G$의 $M(G)$와 동형이면, (2)와 [[vector-matroid|선형 매트로이드]]의 (4)의 (iii)에 의해 $N$은 모든 체 위에서 표현 가능하다. 같은 항목의 (5)에 의해 $U_{2,4}$는 $\mathbb{Z}_2$ 위에서 표현 가능하지 않다.
:::

## 예시와 반례

:::example[삼각형의 세 변]
$V = \{1, 2, 3\}$이고 변 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$의 방향을 $(1, 2)$, $(2, 3)$, $(1, 3)$으로 정합시다. $K^V$를 $K^3$으로 보면 벡터는 $(1, -1, 0)$, $(0, 1, -1)$, $(1, 0, -1)$입니다. 앞의 둘을 더하면 셋째가 되고, 어느 둘도 일차독립입니다. 어떤 체에서도 그렇습니다. $M(K_3)$이 $U_{2,3}$과 동형이라는 것과 맞습니다.
:::

:::example[원소가 둘인 체에서는 방향이 사라진다]
$K = \mathbb{Z}_2$이면 $-1 = 1$이므로 $v_e = \varepsilon_{x_e} + \varepsilon_{y_e}$이고, 방향을 바꾸어도 벡터가 그대로입니다. 변 $e$를 두 끝의 자리에만 $1$이 있는 벡터로 적는 것입니다. 이때 변의 집합 $F$의 벡터의 합이 $0$인 것은 모든 꼭짓점에 $F$의 변이 짝수 개 붙어 있다는 뜻입니다.
:::

:::counterexample[부호를 빼면 안 되는 체]
$K = \mathbb{R}$에서 부호 없이 $\varepsilon_{x_e} + \varepsilon_{y_e}$를 쓰면 삼각형의 세 변은 $(1, 1, 0)$, $(0, 1, 1)$, $(1, 0, 1)$이 됩니다. $a(1, 1, 0) + b(0, 1, 1) + c(1, 0, 1) = 0$이면 $a + c = a + b = b + c = 0$이고, 그래서 $a = b = c = 0$입니다. 세 벡터가 일차독립이므로 그 선형 매트로이드는 $M(K_3)$이 아닙니다.
:::

## 확인 질문

:::check[벡터 $v_e$들이 $K^V$ 전체를 생성할 수 있는가?]
없습니다. $V$ 전체의 좌표를 더하는 $\lambda_V$는 모든 $v_e$에서 $0$이지만 $\varepsilon_x$에서는 $1$이기 때문입니다. (2)로 보아도 차원은 $|V| - |\mathcal{C}_G|$이고 연결 성분은 하나 이상 있으므로 $|V|$보다 작습니다.
:::

:::check[방향을 하나 바꾸면 매트로이드가 그대로인 까닭을 선형 매트로이드의 말로 하면?]
방향을 바꾼 변의 벡터는 $-v_e$가 됩니다. 벡터에 $0$이 아닌 스칼라를 곱해도 선형 매트로이드는 바뀌지 않으므로 그대로입니다.
:::
