---
title: 유클리드 그래프가 없는 연결 그래프의 분류
title_en: Connected Graphs without Euclidean Subgraphs
aliases: [딘킨 그래프의 분류, 금지 부분그래프, 유클리드 부분그래프, ADE 분류, ADE graphs, forbidden subgraphs, classification of Dynkin graphs]
kind: theorem
field: ring-theory
msc: ["05C75", "16G20"]
level: undergrad
summary: 연결 그래프가 유클리드 그래프를 부분그래프로 갖지 않으면 한 줄로 늘어선 A 계열, 끝이 두 갈래로 갈라진 D 계열, 그리고 꼭짓점이 여섯, 일곱, 여덟 개인 E 계열의 셋 가운데 하나이다. 사이클이 없고, 차수가 3보다 큰 꼭짓점이 없고, 갈라지는 꼭짓점이 많아야 하나라는 것을 차례로 얻은 뒤 세 가지의 길이를 비교한다.
requires: [euclidean-graphs, classification-of-connected-dynkin-diagrams, graph, graph-isomorphism, subgraph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, unique-paths-in-a-tree, well-ordering-principle]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Theorem 4.2.1 의 증명의 Step 3, p.14"
    checked: original
    note: "출처는 연결 그래프가 딘킨 도형도 유클리드 도형도 아닐 때 유클리드 부분그래프를 찾는 것이 어렵지 않다고만 적는다. 이 항목은 고리와 겹친 변이 없는 그래프에서 이것의 대우에 해당하는 분류를 증명한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.3 (c)–(f), p.79–80"
    checked: original
    note: "출처는 사이클, 차수가 4 인 꼭짓점, 차수가 3 인 두 꼭짓점, 가지가 셋인 세 나무를 차례로 배제한 뒤 남는 도형을 구하게 하는 연습문제이다. 배제하는 차례가 이 항목의 증명과 같다. 출처는 금지된 도형의 행렬식이 0 이라는 것을 쓰고, 이 항목은 유클리드 그래프를 부분그래프로 직접 찾는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관·확인 질문과 출처 메모의 부정확한 문장을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
그래프 $G = (V, E)$, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 부분그래프는 [[subgraph|부분그래프]], 동형사상은 [[graph-isomorphism|그래프의 동형]], 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. $\tilde{\mathrm{A}}_n$, $\tilde{\mathrm{D}}_n$, $\tilde{\mathrm{E}}_6$, $\tilde{\mathrm{E}}_7$, $\tilde{\mathrm{E}}_8$과 유클리드 그래프는 [[euclidean-graphs|유클리드 그래프와 δ 벡터]]의 것이다.

$\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_\ell$($\ell = 6, 7, 8$)은 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 표에 적힌 도형의 그래프이다. 곧 꼭짓점 집합은 $\{1, \dots, \ell\}$이고 변은 다음과 같다.

- $\mathrm{A}_\ell$: $\{i, i + 1\}$($1 \le i \le \ell - 1$)
- $\mathrm{D}_\ell$: $\{i, i + 1\}$($1 \le i \le \ell - 2$)과 $\{\ell - 2, \ell\}$
- $\mathrm{E}_\ell$: $\{1, 3\}$, $\{2, 4\}$와 $\{i, i + 1\}$($3 \le i \le \ell - 1$)

그래프 $G$의 부분그래프 가운데 유클리드 그래프인 것이 있을 때 "$G$가 유클리드 그래프를 부분그래프로 갖는다"고 한다. 유도 부분그래프일 필요는 없다.

다음이 성립한다.

1. (그래프를 넣기) $H = (V_H, E_H)$와 $G = (V, E)$가 그래프이고 $f : V_H \to V$가 단사이며, 모든 $\{u, v\} \in E_H$에서 $\{f(u), f(v)\} \in E$라 하자. 그러면 $H$와 동형인 $G$의 부분그래프가 있다. 특히 $H$가 유클리드 그래프이면 $G$는 유클리드 그래프를 부분그래프로 갖는다.
2. (분류) $G$가 연결 그래프이고 유클리드 그래프를 부분그래프로 갖지 않으면, $G$는 $\mathrm{A}_\ell$($\ell \ge 1$), $\mathrm{D}_\ell$($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$ 가운데 정확히 하나와 동형이다.
:::

:::english
Graphs, neighbour sets, subgraphs, isomorphisms, degrees and connected graphs are as in the corresponding entries. The graphs $\tilde{\mathrm{A}}_n$, $\tilde{\mathrm{D}}_n$, $\tilde{\mathrm{E}}_6$, $\tilde{\mathrm{E}}_7$, $\tilde{\mathrm{E}}_8$ and the notion of a Euclidean graph are as in the entry on Euclidean graphs.

$\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathrm{D}_\ell$ ($\ell \ge 4$) and $\mathrm{E}_\ell$ ($\ell = 6, 7, 8$) are the graphs of the diagrams in the table of connected Dynkin diagrams: the vertex set is $\{1, \dots, \ell\}$ and the edges are

- $\mathrm{A}_\ell$: $\{i, i + 1\}$ for $1 \le i \le \ell - 1$;
- $\mathrm{D}_\ell$: $\{i, i + 1\}$ for $1 \le i \le \ell - 2$, and $\{\ell - 2, \ell\}$;
- $\mathrm{E}_\ell$: $\{1, 3\}$, $\{2, 4\}$, and $\{i, i + 1\}$ for $3 \le i \le \ell - 1$.

We say that $G$ has a Euclidean graph as a subgraph if some subgraph of $G$, not necessarily induced, is a Euclidean graph.

1. (Embedding a graph) Let $H = (V_H, E_H)$ and $G = (V, E)$ be graphs and $f : V_H \to V$ an injection with $\{f(u), f(v)\} \in E$ for all $\{u, v\} \in E_H$. Then $G$ has a subgraph isomorphic to $H$. In particular, if $H$ is a Euclidean graph, then $G$ has a Euclidean graph as a subgraph.
2. (Classification) If $G$ is a connected graph having no Euclidean graph as a subgraph, then $G$ is isomorphic to exactly one of $\mathrm{A}_\ell$ ($\ell \ge 1$), $\mathrm{D}_\ell$ ($\ell \ge 4$), $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$.
:::

## 직관

유클리드 그래프는 금지된 모양의 목록입니다. 이 목록에 있는 것을 하나씩 금지하면 그래프가 가질 수 있는 모양이 빠르게 줄어듭니다.

사이클을 금지하면 나무가 됩니다. 한 점에서 넷 이상으로 갈라지는 것을 금지하면 갈림길은 모두 세 갈래입니다. 세 갈래 갈림길이 둘이면 그 사이의 길과 네 끝이 $\tilde{\mathrm{D}}_n$ 모양을 이루므로 갈림길은 많아야 하나입니다. 갈림길이 없으면 한 줄이고, 하나 있으면 한 점에서 가지 셋이 뻗은 모양입니다.

남은 것은 세 가지의 길이뿐입니다. 짧은 쪽부터 $p \le q \le r$이라 하면 $(2, 2, 2)$, $(1, 3, 3)$, $(1, 2, 5)$가 각각 $\tilde{\mathrm{E}}_6$, $\tilde{\mathrm{E}}_7$, $\tilde{\mathrm{E}}_8$입니다. 어느 것도 품지 않으려면 $p = 1$이고, $q = 1$이거나 $q = 2$, $r \le 4$이어야 합니다. 앞의 것이 D 계열이고 뒤의 것이 E 계열의 셋입니다. E 계열이 여덟에서 멈추는 것은 $\tilde{\mathrm{E}}_8$이 금지되어 있기 때문입니다.

## 증명

:::idea
금지된 그래프를 찾을 때마다 꼭짓점에서 꼭짓점으로 가는 단사 함수를 적고 변이 변으로 가는지만 본다. 유도 부분그래프가 아니어도 되므로 다른 변이 더 있는지는 볼 필요가 없다. 사이클, 차수가 $4$ 이상인 꼭짓점, 차수가 $3$인 두 꼭짓점을 차례로 없애고, 마지막에 가지의 길이를 견준다.
:::

:::hint
나무에서 경로 $z_0, z_1, \dots, z_l$의 끝 $z_l$에 $z_{l-1}$이 아닌 이웃 $u$가 있으면, $u$는 이 경로 위에 있을 수 없다. 있으면 사이클이 생긴다.
:::

:::hint
차수가 $3$인 꼭짓점 $z$가 하나뿐이면, $z$의 이웃마다 $z$에서 그쪽으로 나가는 가장 긴 경로를 잡아라. 그 끝에서는 더 갈 수 없고, 중간에서는 갈라질 수 없다.
:::

:::proof
정수의 집합의 최소 원소와 최대 원소가 있다는 것은 [[well-ordering-principle|정렬 원리]]의 2와 4이다. 차수가 이웃의 개수라는 것은 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)이다.

**(1)의 증명.** $V' = f(V_H)$, $E' = \{\{f(u), f(v)\} : \{u, v\} \in E_H\}$로 둔다. $V'$은 공집합이 아니고 $E' \subseteq E$의 원소는 모두 $V'$의 부분집합이므로 $(V', E')$은 $G$의 부분그래프이다([[subgraph|부분그래프]]의 (1)). $f$의 공역을 $V'$으로 바꾼 함수는 전단사이므로 [[graph-isomorphism|그래프의 동형]]의 (5)에 의해 $H$에서 $(V', E')$으로의 동형사상이다. $H$가 유클리드 그래프이면 표의 어떤 그래프와 동형이고, 동형사상의 합성은 동형사상이므로(그 항목의 (3)) $(V', E')$도 유클리드 그래프이다.

**(2)의 증명.** $G = (V, E)$가 연결 그래프이고 유클리드 그래프를 부분그래프로 갖지 않는다고 하자. 아래에서 "표의 $H$를 $(v_1, \dots, v_{n+1})$에 넣는다"는 것은 $H$의 꼭짓점 $i$를 $v_i$로 보내는 함수를 뜻한다. $v_i$가 서로 다르고 $H$의 변이 모두 $G$의 변으로 가면 (1)에 의해 모순이다.

**1단계: $G$는 나무이다.** $w$가 길이 $k \ge 3$인 $G$의 사이클이라 하자. $w(0), \dots, w(k - 1)$은 서로 다르고 이웃한 것끼리, 그리고 $w(k - 1)$과 $w(0)$이 변으로 이어진다. $\tilde{\mathrm{A}}_{k-1}$을 $(w(0), \dots, w(k - 1))$에 넣으면 모순이다. 따라서 $G$에는 사이클이 없고, 연결 그래프이므로 $G$는 [[tree|나무]]이다.

다음 사실을 여러 번 쓴다.

(가) $z_0, z_1, \dots, z_l$이 길이 $l \ge 0$인 $G$의 경로의 꼭짓점을 차례로 적은 것이고, $u \in \Gamma_G(z_l)$이며, $l \ge 1$이면 $u \ne z_{l-1}$이라 하자. 그러면 $u$는 $z_0, \dots, z_l$의 어느 것과도 다르고, $z_0, \dots, z_l, u$는 길이 $l + 1$인 경로이다.

$u = z_m$이라 하자. 그래프의 변의 두 끝은 다르므로 $m \ne l$이고, 가정에 의해 $m \ne l - 1$이므로 $m \le l - 2$이다. $z_m, \dots, z_l$은 길이 $l - m \ge 2$인 경로이고 $\{z_l, z_m\} \in E$이므로 [[cycle-in-a-graph|그래프의 사이클]]의 (4)의 (ii)에 의해 사이클이 생겨 모순이다. 따라서 $u$는 모든 $z_m$과 다르고, 뒤에 $u$를 이은 걸음은 경로이다.

**2단계: 모든 꼭짓점의 차수는 $3$ 이하이다.** $v$에 서로 다른 이웃 $u_1, u_2, u_3, u_4$가 있으면 $\tilde{\mathrm{D}}_4$를 $(u_1, u_2, v, u_3, u_4)$에 넣어 모순을 얻는다.

**3단계: 차수가 $3$인 꼭짓점은 많아야 하나이다.** $u \ne v$이고 두 꼭짓점의 차수가 모두 $3$이라 하자. $G$는 연결 그래프이므로 $u$에서 $v$로 가는 경로 $u = z_0, z_1, \dots, z_l = v$가 있고, $u \ne v$이므로 $l \ge 1$이다. $u$의 이웃 가운데 $z_1$이 아닌 둘을 $a, b$, $v$의 이웃 가운데 $z_{l-1}$이 아닌 둘을 $c, d$라 하자. (가)를 이 경로에 쓰면 $c$와 $d$는 모든 $z_m$과 다르고 $z_0, \dots, z_l, c$는 경로이다. 거꾸로 간 경로 $c, z_l, \dots, z_0$에 (가)를 쓰면($z_0$의 앞의 꼭짓점은 $z_1$이다) $a$와 $b$는 모든 $z_m$과 $c$와 다르다. $c$를 $d$로 바꾸어 같은 일을 하면 $a$와 $b$는 $d$와도 다르다. 따라서
$$
a,\ b,\ z_0,\ z_1,\ \dots,\ z_l,\ c,\ d
$$
는 서로 다른 $l + 5$개의 꼭짓점이다. $\tilde{\mathrm{D}}_{l+4}$를 이 차례로 넣는다. $n = l + 4$이면 $z_0$은 $3$번째, $z_l$은 $l + 3 = n - 1$번째, $c$와 $d$는 $n$번째와 $n + 1$번째이므로, $\{1, 3\}$, $\{2, 3\}$은 $\{a, u\}$, $\{b, u\}$로, $\{i, i + 1\}$($3 \le i \le n - 2$)은 경로의 변으로, 나머지 둘은 $\{v, c\}$, $\{v, d\}$로 간다. 모순이다.

**4단계: 차수가 $3$인 꼭짓점이 없는 경우.** 모든 차수가 $2$ 이하이다. 경로의 길이는 $|V| - 1$ 이하이므로([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)) 길이가 가장 큰 경로 $z_1, \dots, z_\ell$($\ell \ge 1$)이 있다. $S = \{z_1, \dots, z_\ell\}$이라 하고 모든 $m$에서 $\Gamma_G(z_m) \subseteq S$임을 보인다. $1 < m < \ell$이면 $z_{m-1}$, $z_{m+1}$이 $z_m$의 서로 다른 두 이웃이므로 이웃은 이 둘뿐이다. $z_\ell$에 $z_{\ell-1}$이 아닌($\ell = 1$이면 아무) 이웃이 있으면 (가)에 의해 더 긴 경로가 생겨 모순이다. 거꾸로 간 경로를 보면 $z_1$에 $z_2$가 아닌 이웃이 있어도 모순이다. 따라서 $\Gamma_G(z_m)$은 $z_{m-1}$, $z_{m+1}$ 가운데 있는 것들의 집합이다. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)과 (5)에 의해 $V = [z_1]_G \subseteq S$이므로 $V = S$이고, $E$는 $\{z_m, z_{m+1}\}$($1 \le m \le \ell - 1$) 전체이다. 그러므로 $m$을 $z_m$으로 보내는 함수는 $\mathrm{A}_\ell$에서 $G$로의 동형사상이다.

**5단계: 차수가 $3$인 꼭짓점이 하나인 경우의 모양.** 그 꼭짓점을 $z$라 하고 이웃을 $u_1, u_2, u_3$이라 하자. $k = 1, 2, 3$마다 $z_0 = z$, $z_1 = u_k$인 길이 $1$ 이상의 경로가 있고($z, u_k$가 그 예이다) 길이는 $|V| - 1$ 이하이므로, 그 가운데 길이가 가장 큰 것 하나를 $z, x^k_1, x^k_2, \dots, x^k_{r_k}$로 쓴다. $x^k_1 = u_k$이고 $r_k \ge 1$이다.

- $x^k_m$의 이웃: $1 \le m \le r_k$라 하고 $x^k_0 = z$로 쓴다. $x^k_m \ne z$이므로 그 차수는 $2$ 이하이다. $m < r_k$이면 $x^k_{m-1}$과 $x^k_{m+1}$이 서로 다른 이웃이므로 이웃은 이 둘뿐이다. $m = r_k$이면 $x^k_{m-1}$이 아닌 이웃이 있을 때 (가)에 의해 $z$, $u_k$로 시작하는 더 긴 경로가 생기므로, 이웃은 $x^k_{m-1}$뿐이다.
- 가지는 서로 겹치지 않는다: $k \ne k'$이고 $x^k_m = x^{k'}_{m'}$이면 $z$에서 이 꼭짓점으로 가는 두 경로 $z, x^k_1, \dots, x^k_m$과 $z, x^{k'}_1, \dots, x^{k'}_{m'}$이 있다. $G$는 나무이므로 [[unique-paths-in-a-tree|나무의 경로의 유일성]]의 (3)에 의해 두 경로는 같고, 둘째 꼭짓점을 견주면 $u_k = u_{k'}$이 되어 모순이다.

$z$와 모든 $x^k_m$의 집합을 $S$라 하면 $S$의 꼭짓점의 이웃은 모두 $S$에 속하므로, 4단계와 같은 근거로 $V = S$이다. 곧 $G$의 꼭짓점은 $z$와 서로 다른 $r_1 + r_2 + r_3$개의 $x^k_m$이고, 변은 $k = 1, 2, 3$과 $1 \le m \le r_k$에 대한 $\{x^k_{m-1}, x^k_m\}$ 전체이다. 번호 $k$를 바꾸어 $r_1 \le r_2 \le r_3$이라 해도 된다. $(p, q, r) = (r_1, r_2, r_3)$으로, $x_m = x^1_m$, $y_m = x^2_m$, $t_m = x^3_m$으로 쓴다. $1 \le p \le q \le r$이다.

**6단계: 가지의 길이.** 아래에서 넣는 꼭짓점은 모두 서로 다르다.

- $p \ge 2$이면 $q, r \ge 2$이다. $\tilde{\mathrm{E}}_6$을 $(x_2, y_1, x_1, z, t_1, t_2, y_2)$에 넣는다. 변 $\{1, 3\}$, $\{3, 4\}$는 $x$의 가지로, $\{4, 2\}$, $\{2, 7\}$은 $y$의 가지로, $\{4, 5\}$, $\{5, 6\}$은 $t$의 가지로 간다. 모순이다.
- $p = 1$이고 $q \ge 3$이면 $r \ge 3$이다. $\tilde{\mathrm{E}}_7$을 $(y_2, x_1, y_1, z, t_1, t_2, t_3, y_3)$에 넣는다. 변 $\{4, 2\}$는 $x$의 가지로, $\{4, 3\}$, $\{3, 1\}$, $\{1, 8\}$은 $y$의 가지로, $\{4, 5\}$, $\{5, 6\}$, $\{6, 7\}$은 $t$의 가지로 간다. 모순이다.
- $p = 1$, $q = 2$이고 $r \ge 5$이면 $\tilde{\mathrm{E}}_8$을 $(y_2, x_1, y_1, z, t_1, t_2, t_3, t_4, t_5)$에 넣는다. 변 $\{4, 2\}$는 $x$의 가지로, $\{4, 3\}$, $\{3, 1\}$은 $y$의 가지로, $\{i, i + 1\}$($4 \le i \le 8$)은 $t$의 가지로 간다. 모순이다.

따라서 $p = 1$이고, $q = 1$이거나 $q = 2$, $2 \le r \le 4$이다.

- $p = q = 1$이면 $\ell = r + 3 \ge 4$로 두고 $1, \dots, r$을 $t_r, t_{r-1}, \dots, t_1$로, $r + 1 = \ell - 2$를 $z$로, $\ell - 1$과 $\ell$을 $x_1$과 $y_1$로 보낸다. $\mathrm{D}_\ell$의 변 $\{i, i + 1\}$($1 \le i \le \ell - 3$)은 $t$의 가지의 변 $r$개로, $\{\ell - 2, \ell - 1\}$과 $\{\ell - 2, \ell\}$은 $\{z, x_1\}$과 $\{z, y_1\}$로 간다. $G$의 변은 이것이 전부이므로 이 전단사는 $\mathrm{D}_\ell$에서 $G$로의 동형사상이다([[graph-isomorphism|그래프의 동형]]의 (2)).
- $p = 1$, $q = 2$, $2 \le r \le 4$이면 $\ell = r + 4 \in \{6, 7, 8\}$로 두고 $1, 2, 3, 4$를 $y_2, x_1, y_1, z$로, $5, \dots, \ell$을 $t_1, \dots, t_r$로 보낸다. $\mathrm{E}_\ell$의 변 $\{2, 4\}$는 $\{x_1, z\}$로, $\{1, 3\}$, $\{3, 4\}$는 $y$의 가지의 변 둘로, $\{i, i + 1\}$($4 \le i \le \ell - 1$)은 $t$의 가지의 변 $r$개로 간다. $G$의 변은 $1 + 2 + r$개로 이것이 전부이므로 이 전단사는 $\mathrm{E}_\ell$에서 $G$로의 동형사상이다.

**7단계: 정확히 하나.** 표의 도형 $\mathrm{A}_\ell$, $\mathrm{D}_\ell$, $\mathrm{E}_\ell$의 변의 겹수는 모두 $1$이고 화살표는 없으므로, 두 도형의 그래프의 동형사상은 도형의 동형사상이다. $G$가 이 가운데 서로 다른 둘과 동형이면 그 둘이 서로 동형이 되어 [[classification-of-connected-dynkin-diagrams|연결된 딘킨 도형의 분류]]의 (2)에 모순이다.
:::

## 예시와 반례

:::example[가지의 길이가 1, 2, 5인 나무]
한 꼭짓점에서 길이가 $1$, $2$, $5$인 가지가 뻗은 나무는 꼭짓점이 $1 + 1 + 2 + 5 = 9$개이고 그 자체가 $\tilde{\mathrm{E}}_8$과 동형입니다. 긴 가지의 끝을 지우면 $\mathrm{E}_8$과 동형인 나무가 됩니다. 긴 가지를 하나 더 늘인 $(1, 2, 6)$은 유클리드 그래프가 아니지만 $\tilde{\mathrm{E}}_8$을 부분그래프로 가지므로 역시 (2)의 목록에 없습니다.
:::

:::example[완전그래프]
$K_4$의 네 꼭짓점은 모두 서로 이어져 있습니다. 세 꼭짓점을 고르면 $\tilde{\mathrm{A}}_2$와 동형인 부분그래프가 있고, 네 꼭짓점을 차례로 돌면 $\tilde{\mathrm{A}}_3$과 동형인 부분그래프도 있습니다. 뒤의 것은 대각선 둘을 버린 것이므로 유도 부분그래프가 아닙니다.
:::

:::counterexample[연결 그래프라는 조건을 빼면 목록에 없는 그래프가 나온다]
꼭짓점이 둘이고 변이 없는 그래프에는 유클리드 그래프가 부분그래프로 들어 있지 않습니다. 유클리드 그래프에는 꼭짓점이 셋 이상 있기 때문입니다. 그러나 $\mathrm{A}_2$에는 변이 하나 있으므로 이 그래프는 목록의 어느 것과도 동형이 아닙니다. 이 그래프는 $\mathrm{A}_1$ 두 개를 나란히 놓은 것입니다.
:::

## 확인 질문

:::check[꼭짓점이 5개인 연결 그래프 가운데 유클리드 그래프를 부분그래프로 갖지 않는 것은 몇 가지일까요?]
동형인 것을 하나로 세면 $\mathrm{A}_5$와 $\mathrm{D}_5$의 두 가지입니다. 꼭짓점이 $5$개인 나무는 이 둘과 가운데 하나에 넷이 붙은 나무뿐인데, 마지막 것은 $\tilde{\mathrm{D}}_4$입니다. 나무가 아닌 연결 그래프에는 사이클이 있습니다.
:::

:::check[(2)의 증명은 목록의 그래프에 유클리드 그래프가 들어 있지 않다는 것도 보일까요?]
아닙니다. (2)는 유클리드 그래프가 없으면 목록에 있다는 한 방향만 말합니다. 반대 방향은 따로 확인해야 합니다. 예를 들어 $\mathrm{E}_8$에 $\tilde{\mathrm{E}}_7$이 들어 있지 않다는 것은 꼭짓점의 개수가 같으므로 가지의 길이 $(1, 2, 4)$와 $(1, 3, 3)$을 견주면 알 수 있습니다.
:::
