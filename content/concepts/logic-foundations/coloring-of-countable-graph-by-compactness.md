---
title: 유한 부분그래프가 k-색칠 가능하면 가산 그래프도 k-색칠 가능하다
title_en: A Countable Graph Is k-Colorable if Its Finite Subgraphs Are
aliases: [드 브라이언–에르되시 정리 (가산 그래프), 가산 그래프의 색칠과 콤팩트성, De Bruijn–Erdős theorem for countable graphs, compactness and graph coloring]
kind: theorem
field: logic-foundations
msc: ["05C15", "05C63", "03B05"]
level: undergrad
summary: 가산 그래프 G 와 자연수 k 에 대해, 꼭짓점 집합이 공집합이 아닌 유한집합인 유도 부분그래프가 모두 k-색칠 가능하면 G 도 k-색칠 가능하다. 꼭짓점과 색의 쌍마다 명제 변수를 하나씩 두고 "꼭짓점마다 색이 정확히 하나, 인접한 두 꼭짓점은 같은 색이 아니다"를 논리식의 집합으로 적은 뒤 명제 논리의 콤팩트성 정리를 쓴다. 선택 공리를 쓰지 않는다.
requires: [countable-graph, compactness-theorem-propositional, lindenbaum-lemma-propositional, truth-assignment, tautology-and-satisfiable-formula, propositional-formula, strings-over-countable-alphabet-are-countable, pairing-of-natural-numbers, recursion-theorem, sequence-of-sets, finite-set, subset-of-finite-set, image-and-preimage, injective-surjective-bijective, mathematical-induction, well-ordering-principle, subgraph]
proof: full
sources:
  - ref: kikyo-nakaura-tsuboi-chromatic-countable-graphs
    loc: "2절 Preliminaries and Basic Results, Remark 2 의 2(i)와 그 증명, p.4"
    checked: original
    note: "출처 Remark 2 의 2(i)는 무한 그래프 G 의 채색수가 자연수 n 이면 채색수가 n 인 유한 부분그래프(출처의 뜻으로 유도 부분그래프)가 있다는 것(de Bruijn–Erdős 정리)이고, 출처는 이것을 1차 논리의 이론으로 보인다: 어느 유한 부분그래프의 채색수도 n 이 아니라고 가정하고, R-그래프의 이론과 G 의 diagram 에 'E(x, y) 는 류가 n − 1 개이고 각 류가 R-free 인 동치관계' 라는 문장을 더한 이론 T* 가 'By our assumption' 무모순이라 한 뒤(이 증명 안에서는 콤팩트성이라는 낱말을 적지 않고, 바로 뒤 (ii)의 증명이 이 논법을 'the same finite-satisfiability argument as above' 라 부른다) 모형 G* 에서 χ(G) ≤ χ(G*) < n 을 끌어내 어긋남을 얻는다. 이 항목의 (1)(유한 유도 부분그래프가 모두 k-색칠 가능하면 G 도 그렇다)은 같은 정리를 채색수 없이 적은 꼴이다. 출처의 2(i)은 χ(G) 가 자연수일 때만 진술하므로 그 대우가 (1)과 꼭 같지는 않고, (1)은 χ(G) 가 무한인 경우도 덮는다. (1)의 증명은 이 사이트가 썼다. 출처의 1차 논리 대신 꼭짓점과 색의 쌍마다 명제 변수를 두고 명제 논리의 콤팩트성 정리를 쓰며, 채색수 대신 '올바른 k-색칠이 있다'로 진술한다. 출처는 그래프를 보통 가산 무한으로 둔다(p.3)."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
가산 그래프, 유도 부분그래프 $G[S]$, 유한 유도 부분그래프, $k$-색칠, 올바름, $k$-색칠 가능은 [[countable-graph|가산 그래프와 그 색칠]]의 것이다. 아래에서 $G = (V, E)$는 가산 그래프이고 $k$는 자연수이다.

1. (유한 부분그래프에서 전체로) $G$의 유한 유도 부분그래프가 모두 $k$-색칠 가능하면 $G$는 $k$-색칠 가능하다.
2. (동치) $G$가 $k$-색칠 가능한 것은 정확히 $G$의 유한 유도 부분그래프가 모두 $k$-색칠 가능할 때이다.
3. (유도가 아닌 부분그래프) $S$가 $V$의 공집합이 아닌 유한 부분집합이고 $E'$이 $\{e \in E : e \subseteq S\}$의 부분집합이면 $(S, E')$은 [[subgraph|부분그래프]]의 뜻으로 $G[S]$의 부분그래프인 그래프이다. 이런 그래프 $(S, E')$이 모두 $k$-색칠 가능한 것은 정확히 $G$의 유한 유도 부분그래프가 모두 $k$-색칠 가능할 때이다. 따라서 (1), (2)에서 "유한 유도 부분그래프"를 이런 "유한 부분그래프"로 바꿔 읽어도 된다.
:::

:::english
Let $G = (V, E)$ be a countable graph and $k$ a natural number.

1. If every finite induced subgraph of $G$ is $k$-colorable, then $G$ is $k$-colorable.
2. $G$ is $k$-colorable if and only if every finite induced subgraph of $G$ is $k$-colorable.
3. If $S$ is a nonempty finite subset of $V$ and $E' \subseteq \{e \in E : e \subseteq S\}$, then $(S, E')$ is a graph that is a subgraph of $G[S]$. All such graphs $(S, E')$ are $k$-colorable if and only if all finite induced subgraphs of $G$ are $k$-colorable. Hence "finite induced subgraph" in (1) and (2) may be read as "finite subgraph" in this sense.
:::

## 직관

유한 부분그래프마다 $k$가지 색으로 칠하는 방법이 있어도, 그 방법들은 부분그래프마다 다를 수 있습니다. 작은 부분그래프의 색칠을 큰 부분그래프로 넓히려 하면 앞의 선택을 바꿔야 할 수도 있으므로, 유한한 색칠을 차례로 이어 붙여 전체의 색칠을 얻는 것은 바로 되지 않습니다.

콤팩트성 정리가 이 일을 대신합니다. "꼭짓점 $v$의 색이 $i$이다"를 명제 변수 $q_{v,i}$로 두면, "$G$의 올바른 $k$-색칠"은 세 종류의 논리식을 모두 참으로 만드는 할당과 같은 것입니다.

- 꼭짓점마다 색이 적어도 하나: $(q_{v,1} \lor \cdots \lor q_{v,k})$.
- 꼭짓점마다 색이 많아야 하나: $\neg(q_{v,i} \land q_{v,j})$ ($i < j$).
- 인접한 두 꼭짓점은 같은 색이 아님: $\neg(q_{u,i} \land q_{w,i})$.

유한 개의 논리식은 유한 개의 꼭짓점만 말하므로 유한 부분그래프의 색칠로 만족시킬 수 있습니다. 콤팩트성 정리가 이 유한한 만족을 전체의 만족으로 바꿔 주고, 그 할당을 읽으면 전체의 색칠이 됩니다.

## 증명

:::idea
꼭짓점과 색의 쌍마다 서로 다른 명제 변수를 두고 "올바른 $k$-색칠"을 논리식의 집합 $\Gamma$로 적는다. $\Gamma$를 꼭짓점 번호로 자른 증가열의 합집합으로 만들면, 유한 부분집합은 한 조각에 들고 그 조각은 유한 유도 부분그래프의 색칠로 만족된다. 콤팩트성 정리로 $\Gamma$를 만족하는 할당을 얻어 색을 읽는다.
:::

:::proof
아래에서 할당과 $\models$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, "할당 (k)"는 그 항목의 (k)를 뜻한다. 정수의 순서에 관해서는 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8)을 쓴다.

**(3)** $(S, E')$은 $S$가 공집합이 아닌 유한집합이고 $E'$의 원소가 $S$의 부분집합이며 원소를 $2$개 갖는 $E$의 원소이므로 그래프이고, $E' \subseteq \{e \in E : e \subseteq S\}$이므로 $G[S]$의 부분그래프이다. $E' = \{e \in E : e \subseteq S\}$이면 $(S, E') = G[S]$이므로, 이런 그래프가 모두 $k$-색칠 가능하면 유한 유도 부분그래프도 모두 그렇다. 거꾸로 $c$가 $G[S]$의 올바른 $k$-색칠이면, $E'$의 원소 $\{u, w\}$는 $G[S]$의 변이므로 $c(u) \ne c(w)$이고, $c$는 $(S, E')$의 올바른 $k$-색칠이다.

**(2)** 한 방향은 [[countable-graph|가산 그래프와 그 색칠]]의 (4)이고, 거꾸로는 (1)이다.

**(1)** 가정을 두고, 단계로 나누어 보인다.

(가) 명제 변수. $V$는 가산이므로 [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열은 가산이다]]의 (2)에 의해 단사 $h : V \to \mathbb{N}$이 있다. 이런 $h$ 하나를 잡는다. [[pairing-of-natural-numbers|자연수의 짝짓기]]의 전단사 $\pi : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$으로, $v \in V$와 자연수 $i$마다
$$
q_{v,i} = p_{\pi(h(v), i)}
$$
로 둔다. $(v, i) \ne (v', i')$이면 $h$와 $\pi$가 단사이므로 $\pi(h(v), i) \ne \pi(h(v'), i')$이고, 첨자가 다른 명제 변수는 서로 다르므로([[propositional-formula|명제 논리식]]의 알파벳) $q_{v,i} \ne q_{v',i'}$이다.

(나) 꼭짓점마다의 논리합. $v \in V$마다, $\mathrm{Frm}$의 원소 $A$와 자연수 $j$에서 $g_v(j, A) = (A \lor q_{v,j+1})$로 둔 함수 $g_v : \mathbb{N} \times \mathrm{Frm} \to \mathrm{Frm}$에 [[recursion-theorem|재귀 정리]]를 쓰면 $x_v(1) = q_{v,1}$, $x_v(j+1) = (x_v(j) \lor q_{v,j+1})$인 함수 $x_v : \mathbb{N} \to \mathrm{Frm}$이 하나로 정해진다. $D_v = x_v(k)$로 둔다. 모든 할당 $y$와 자연수 $j$에서 "$y \models x_v(j)$인 것은 정확히 $y \models q_{v,i}$인 $i \in \{1, \dots, j\}$가 있을 때이다"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 1$이면 $\{1\}$의 원소는 $1$뿐이므로 성립한다. $j$에서 성립하면 할당 (2)의 (v)에 의해 $y \models x_v(j+1)$인 것은 정확히 $y \models x_v(j)$이거나 $y \models q_{v,j+1}$일 때이고, 귀납 가정과 $\{1, \dots, j+1\} = \{1, \dots, j\} \cup \{j+1\}$([[finite-set]]의 (F1))에 의해 이것은 정확히 $y \models q_{v,i}$인 $i \in \{1, \dots, j+1\}$이 있을 때이다. 특히 $y \models D_v$인 것은 정확히 $y \models q_{v,i}$인 $i \in \{1, \dots, k\}$가 있을 때이다.

(다) 논리식의 집합. 자연수 $N$마다 $V_N = \{v \in V : h(v) \le N\}$으로 두고, $\Gamma_N$을 다음 세 종류의 논리식 전체의 집합, 곧 이 셋 가운데 어느 꼴로 쓸 수 있는 $\mathrm{Frm}$의 원소 전체로 둔다.

- (A) $v \in V_N$인 $D_v$.
- (B) $v \in V_N$이고 $1 \le i < j \le k$인 $\neg(q_{v,i} \land q_{v,j})$.
- (C) $u, w \in V_N$, $\{u, w\} \in E$이고 $1 \le i \le k$인 $\neg(q_{u,i} \land q_{w,i})$.

$h(v) \le N$이면 $h(v) \le N + 1$이므로 $V_N \subseteq V_{N+1}$이고 $\Gamma_N \subseteq \Gamma_{N+1}$이다. 곧 $(\Gamma_N)$은 $\mathrm{Frm}$의 증가하는 집합열이다([[sequence-of-sets|집합열]]). $\Gamma = \bigcup_{N=1}^{\infty} \Gamma_N$으로 둔다.

(라) 각 $\Gamma_N$은 만족가능하다. $V_N = \emptyset$이면 세 꼴의 논리식이 하나도 없으므로 $\Gamma_N = \emptyset$이고, [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (4)의 (ii)에 의해 만족가능하다. $V_N \ne \emptyset$이라 하자. $h$의 $V_N$으로의 제한은 단사이고 그 상 $h(V_N)$은 $\{1, \dots, N\}$의 부분집합이므로 [[subset-of-finite-set]]의 (1)에 의해 유한집합이며, 공역을 $h(V_N)$으로 선언한 제한은 $V_N$에서 $h(V_N)$으로의 전단사이다. [[finite-set]]의 (F3), (F4)에 의해 $V_N$은 유한집합이다. 가정에 의해 $G[V_N]$의 올바른 $k$-색칠 $c : V_N \to \{1, \dots, k\}$가 있다. 이런 $c$ 하나를 잡고, 할당 $y$를 명제 변수 $p$마다 "$p = q_{v, c(v)}$인 $v \in V_N$이 있으면 $T$, 없으면 $F$"로 정한다([[recursion-theorem|재귀 정리]]의 (1)). $v \in V_N$이고 $i$가 자연수이면, $y \models q_{v,i}$인 것은 정확히 $i = c(v)$일 때이다. 실제로 $y \models q_{v,i}$이면 $q_{v,i} = q_{v', c(v')}$인 $v' \in V_N$이 있고 (가)에 의해 $v = v'$, $i = c(v)$이다. 거꾸로는 $y$의 정의이다(할당 (2)의 (ii)).

이제 $\Gamma_N$의 원소를 꼴마다 본다. (A) $D_v$: $c(v) \in \{1, \dots, k\}$이고 $y \models q_{v, c(v)}$이므로 (나)에 의해 $y \models D_v$이다. (B) $\neg(q_{v,i} \land q_{v,j})$, $i < j$: $y \models q_{v,i}$이고 $y \models q_{v,j}$이면 $i = c(v) = j$가 되어 $i < j$에 어긋나므로, 할당 (2)의 (iv)에 의해 $y \not\models (q_{v,i} \land q_{v,j})$이고 (iii)에 의해 $y \models \neg(q_{v,i} \land q_{v,j})$이다. (C) $\neg(q_{u,i} \land q_{w,i})$, $\{u, w\} \in E$, $u, w \in V_N$: $\{u, w\} \subseteq V_N$이므로 $\{u, w\}$는 $G[V_N]$의 변이고 $c(u) \ne c(w)$이다. $y \models q_{u,i}$이고 $y \models q_{w,i}$이면 $c(u) = i = c(w)$이 되어 어긋나므로, 같은 방법으로 $y \models \neg(q_{u,i} \land q_{w,i})$이다. 따라서 $y \models \Gamma_N$이다.

(마) $\Gamma$는 만족가능하다. $\Gamma_0$이 $\Gamma$의 유한 부분집합이면 [[lindenbaum-lemma-propositional|린덴바움 보조정리]]의 (1)에 의해 $\Gamma_0 \subseteq \Gamma_N$인 $N$이 있고, (라)의 할당이 $\Gamma_N$을, 따라서 $\Gamma_0$을 만족한다(할당 (3)). 곧 $\Gamma$는 유한 만족가능하고, [[compactness-theorem-propositional|명제 논리의 콤팩트성 정리]]의 (1)에 의해 $z \models \Gamma$인 할당 $z$가 있다. 이런 $z$ 하나를 잡는다.

(바) 색을 읽는다. $u \in V$이면 $N = h(u)$에서 $u \in V_N$이므로 $D_u \in \Gamma_N \subseteq \Gamma$이고 $z \models D_u$이다. (나)에 의해 $z \models q_{u,i}$인 $i \in \{1, \dots, k\}$가 있다. 그런 $i$는 하나뿐이다. $i < j$인 두 값이 있으면 (B)의 $\neg(q_{u,i} \land q_{u,j}) \in \Gamma_{h(u)}$를 $z$가 만족하는 데 할당 (2)의 (iii), (iv)로 어긋난다((Z5)에 의해 서로 다른 두 정수 가운데 하나는 작다). 그래서 $c(u)$를 "$z \models q_{u,i}$인 하나뿐인 $i \in \{1, \dots, k\}$"로 두면 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $c : V \to \{1, \dots, k\}$는 함수, 곧 $G$의 $k$-색칠이다.

(사) $c$는 올바르다. $\{u, w\} \in E$라 하자. $N = h(u) + h(w)$이면 $h(u) \le N$, $h(w) \le N$이므로 $u, w \in V_N$이고, $i = c(u)$에서 $\neg(q_{u,i} \land q_{w,i}) \in \Gamma_N \subseteq \Gamma$이다. $c(w) = c(u) = i$라면 $z \models q_{u,i}$, $z \models q_{w,i}$이므로 할당 (2)의 (iv)에 의해 $z \models (q_{u,i} \land q_{w,i})$이고 (iii)에 의해 $z \not\models \neg(q_{u,i} \land q_{w,i})$가 되어 $z \models \Gamma$에 어긋난다. 따라서 $c(u) \ne c(w)$이다.

이 증명에서 "하나를 잡는다"는 곳은 (가)의 $h$, (라)의 $c$, (마)의 $z$로, 모두 존재가 증명된 대상 하나를 잡는 것이다. 꼭짓점마다나 번호마다 따로 고르는 곳은 없다.
:::

## 예시와 반례

:::example[변이 없는 가산 그래프]
$V = \mathbb{N}$, $E = \emptyset$이면 모든 유한 유도 부분그래프는 변이 없으므로 $1$-색칠 가능하고, (1)에 의해 $G$도 $1$-색칠 가능합니다. 실제로 모든 꼭짓점에 색 $1$을 주는 함수가 올바른 $1$-색칠입니다. 증명의 $\Gamma$로 보면 (B)와 (C)의 꼴은 하나도 없고 $D_v = q_{v,1}$이므로, 모든 $q_{v,1}$을 참으로 하는 할당이 $\Gamma$를 만족합니다.
:::

:::counterexample[색의 개수가 부분그래프마다 다르면]
$V = \mathbb{N}$이고 원소를 $2$개 갖는 $\mathbb{N}$의 부분집합이 모두 변인 가산 그래프(자연수 위의 완전그래프)에서는, 원소를 $m$개 갖는 공집합이 아닌 유한집합 $S$마다 $G[S]$가 $m$-색칠 가능합니다. 그러나 [[countable-graph|가산 그래프와 그 색칠]]의 반례에서 본 것처럼 어떤 자연수 $k$에서도 $G$는 $k$-색칠 가능하지 않습니다. (1)의 가정은 하나의 $k$가 모든 유한 유도 부분그래프에 통한다는 것이고, 이 그래프에서는 그런 $k$가 없습니다. 예를 들어 $S = \{1, \dots, k+1\}$이면 $G[S]$는 $k$-색칠 가능하지 않습니다.
:::

## 확인 질문

:::check[(라)에서 $c$를 $G[V_N]$의 올바른 $k$-색칠로 잡을 때, 다른 $N$에서 잡은 색칠과 맞아야 하는가?]
아닙니다. (라)는 $N$마다 $\Gamma_N$이 만족가능하다는 것만 보이고, $N$이 다르면 다른 색칠과 다른 할당을 써도 됩니다. 그 할당들을 하나로 모으는 일은 콤팩트성 정리가 합니다. (바)에서 읽는 색칠은 콤팩트성 정리가 준 $z$에서 나오고, (라)의 어느 색칠과도 같을 필요가 없습니다.
:::

:::check[$G$가 유한 그래프(꼭짓점 집합이 유한집합)이면 (1)은 무엇을 말하는가?]
$V$가 유한집합이면 $G[V] = G$가 그 자신의 유한 유도 부분그래프이므로([[countable-graph|가산 그래프와 그 색칠]]의 (2)), (1)의 가정에 이미 "$G$가 $k$-색칠 가능하다"가 들어 있습니다. (1)이 새로 말하는 것은 $V$가 무한집합일 때입니다.
:::
