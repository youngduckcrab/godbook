---
title: K₅와 K₃,₃은 평면 회전계를 갖지 않는다
title_en: K5 and K3,3 Have No Planar Rotation System
aliases: [K5는 평면 그래프가 아니다, "K3,3은 평면 그래프가 아니다", 세 집과 세 공급원 문제, K5 is not planar, "K3,3 is not planar", utilities problem]
kind: proposition
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 꼭짓점이 3개 이상인 부분그래프 가운데 변이 3|V| − 6 보다 많은 것이나, 이분 그래프이면서 변이 2|V| − 4 보다 많은 것이 있으면 그 그래프는 평면 회전계를 갖지 않는다. 이것으로 완전그래프 Kₙ이 평면 회전계를 갖는 것은 정확히 n ≤ 4 일 때이고, m, n ≥ 3 이면 완전 이분 그래프 K_{m,n}은 평면 회전계를 갖지 않음을 보인다. 특히 K₅와 K₃,₃, 그리고 이들과 동형인 부분그래프를 갖는 그래프는 평면 회전계를 갖지 않는다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, symmetric-group, orbits-of-a-permutation, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, components-of-a-graph, bipartite-graph, rotation-system, faces-of-a-rotation-system, euler-inequality-for-rotation-systems, planar-rotation-system, edge-bound-for-planar-rotation-systems]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.4 와 그 증명, p.127 (cgt.txt:5848–5850); Exercises 5.10 의 1번, p.128 (cgt.txt:5905–5907); 1.1 Examples 의 K_5 문단, p.10 (cgt.txt:234–252); Exercises 1.1 의 9번, 10번, p.11 (cgt.txt:275–290)"
    checked: original
    note: "Theorem 5.10.4 는 K_5 가 평면 그래프가 아니라고 진술하고, 증명은 K_5 의 꼭짓점 5 개, 변 10 개가 10 ≤ 3 · 5 − 6 을 만족하지 않으므로 Lemma 5.10.3 에 의해 평면 그래프가 아니라고 한다. 이 항목의 (2)의 n = 5 인 경우가 같은 셈이다. Exercises 5.10 의 1번은 이분 그래프에 대한 Lemma 5.10.3 과 같은 보조정리를 증명하고 Theorem 5.10.4 의 증명처럼 하여 K_{3,3} 이 평면 그래프가 아님을 보이라고 하고, K_{3,3} 의 채색수도 묻는다. (3)이 그 셈이다. 1.1절(p.10)은 평면 그래프가 아닌 그래프의 예로 K_5 를 그리고 몇 분 해 보면 변이 엇갈리지 않게 그릴 수 없다는 것을 납득할 것이라고만 적으며, 연습문제 1.1 의 9번과 10번은 K_5 와 K_{3,3} 을 엇갈림이 한 번뿐이게 그리라고 한다. (2)와 (3)의 두 그래프와 같은 대상이다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs 의 K_5 정리와 증명 source/sec_gt-planar.ptx:548–591, K_{3,3} 문단·정리·증명 593–661, K_{2,3} 을 다시 그린 문단 70–134, investigation 480–517; Practice Problems 의 ww-gt-planar-proof (source/practice/gt-planar.ptx:72–115); 2.8 Chapter Summary 의 Chapter Review 12번, 14번, 15번, 16번 (source/exercises/gt-conc.ptx:530–621)"
    checked: original
    note: "K_5 정리의 증명은 K_5 가 평면 그래프라면 오일러 공식 5 − 10 + f = 2 에서 f = 7 이고, 각 면이 적어도 3 개의 변으로 둘러싸이므로 3f ≤ 2e 인데 21 ≤ 20 이 거짓이라는 것이다. K_{3,3} 정리의 증명은 6 − 9 + f = 2 에서 f = 5 이고, 이분 그래프라 각 면이 4 개 이상의 경계로 둘러싸이므로 4f ≤ 2e 인데 20 ≤ 18 이 거짓이라는 것이다. 이 항목의 (2)와 (3)은 같은 부등식을 '평면 회전계를 갖는 그래프의 변의 개수' 항목의 (2)로 인용해 증명한다. 593–613 은 K_{3,3} 을 'The other simplest graph which is not planar' 라 하고, 그것이 평면 그래프가 아님을 보이는 것이 세 집과 세 공급원을 선이 교차하지 않게 잇는 고전 퍼즐의 답이라고 적는다. 확인 질문 '$K_{3,3}$에서 $3|V| - 6$의 판정은 무엇을 말하는가?'는 K_{3,3} 이 6 − 9 + f = 2 에서 f = 5 를 얻는 출처의 셈(638–641)과 같은 수를 쓴다. investigation(510–515)은 K_n 과 K_{m,n} 이 평면 그래프인 m, n 을 묻는다. (2)와 (3)이 그 물음에 대한 답의 회전계판이다. 연습 파일의 ww-gt-planar-proof 는 6 ≤ v ≤ 15 인 K_v 가 평면 그래프가 아님을 3f ≤ 2e 로 보이게 한다((2)의 n ≥ 6 경우와 같은 셈). Chapter Review 12번의 풀이는 K_{n,n} 이 평면 그래프인 것은 n < 3 일 때뿐이라 하고(542), 14번의 풀이는 K_7 이 채색수 7 이므로 사색 정리의 대우에 의해 평면 그래프가 아니라 하며(575–577), 15번의 풀이는 K_{3,4} 가 K_{3,3} 을 부분그래프로 가지므로 평면 그래프가 아니라 하고(594–595), 16번은 같은 K_{3,4} 를 오일러 공식과 4f ≤ 2e 로 보이게 한다(600–621). 15번은 (4)와, 16번은 (3)의 m = 3, n = 4 경우와 같은 결론이다. 70–134 는 K_{2,3} 을 변이 엇갈리지 않게 다시 그려 평면 그래프임을 보인다. 확인 질문 '$K_{2,n}$은 (3)으로 평면 회전계를 갖지 않는다고 할 수 있는가?'의 K_{2,n} 에서 n = 3 인 그래프이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.2 Drawing graphs, Example 2.2.2 의 (c), pp.13–14 (g.txt:587–637)"
    checked: original
    note: "Example 2.2.2 의 (c)는 K_5 를 그린 그림에서 교차를 모두 없앨 수 있느냐고 묻고, 그것이 조합론이 아니라 위상수학의 질문이며 답은 '아니다'라는 것이 평면 그래프 이론의 고전적인 결과라고 적고(627–634), 어떤 증명이든 해석학이나 위상수학을 써야 한다고 적는다(634–637). 이 사이트는 평면성을 회전계로 정의하므로 이 항목의 (2)는 그 고전적 결과가 아니라 'K_5 의 어떤 회전계도 결손이 0 이 아니다'라는 유한한 진술이다. 두 진술이 같은 것을 말한다는 것은 강의 '조르당 곡선 정리와 평면의 위상'에서 증명한다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이며, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것이다. 이분 그래프, 완전 이분 그래프, $K_{m,n}$은 [[bipartite-graph|이분 그래프]]의 것이고, 평면 회전계와 평면 회전계를 갖는 그래프는 [[planar-rotation-system|평면 회전계]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

다음이 성립한다.

1. (변의 개수로 하는 판정) $G$의 부분그래프 $H = (V_H, E_H)$로서 다음 둘 가운데 하나를 만족하는 것이 있으면 $G$는 평면 회전계를 갖지 않는다.
   - (i) $|V_H| \ge 3$이고 $|E_H| > 3|V_H| - 6$이다.
   - (ii) $H$가 이분 그래프이고 $|V_H| \ge 3$이며 $|E_H| > 2|V_H| - 4$이다.
2. (완전그래프) 자연수 $n$에 대하여 $K_n$이 평면 회전계를 갖는 것은 정확히 $n \le 4$일 때이다. 특히 $K_5$는 평면 회전계를 갖지 않는다.
3. (완전 이분 그래프) $m$, $n$이 $3$ 이상인 정수이면 $K_{m,n}$은 평면 회전계를 갖지 않는다. 특히 $K_{3,3}$은 평면 회전계를 갖지 않는다. $K_{3,3}$은 꼭짓점이 $6$개, 변이 $9$개이므로 $|E| \le 3|V| - 6$을 만족한다.
4. (동형인 부분그래프) $n \ge 5$인 $K_n$이나, $m, n \ge 3$인 $K_{m,n}$과 동형인 부분그래프를 $G$가 가지면 $G$는 평면 회전계를 갖지 않는다. 특히 $K_5$나 $K_{3,3}$과 동형인 부분그래프를 가지면 그렇다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, complete graphs and $K_n$ are as in the entry on graphs, isomorphisms and $\cong$ are as in the entry on graph isomorphism, and subgraphs and $G[S]$ are as in the entry on subgraphs. Bipartite graphs, complete bipartite graphs and $K_{m,n}$ are as in the entry on bipartite graphs, and planar rotation systems and graphs with a planar rotation system are as in the entry on planar rotation systems. Below, $G = (V, E)$ is a graph.

The following hold.

1. (A test by counting edges) If $G$ has a subgraph $H = (V_H, E_H)$ satisfying one of the following two conditions, then $G$ has no planar rotation system.
   - (i) $|V_H| \ge 3$ and $|E_H| > 3|V_H| - 6$.
   - (ii) $H$ is bipartite, $|V_H| \ge 3$ and $|E_H| > 2|V_H| - 4$.
2. (Complete graphs) For a natural number $n$, $K_n$ has a planar rotation system exactly when $n \le 4$. In particular, $K_5$ has no planar rotation system.
3. (Complete bipartite graphs) If $m$ and $n$ are integers at least $3$, then $K_{m,n}$ has no planar rotation system. In particular, $K_{3,3}$ has none. $K_{3,3}$ has $6$ vertices and $9$ edges, so it satisfies $|E| \le 3|V| - 6$.
4. (Isomorphic subgraphs) If $G$ has a subgraph isomorphic to $K_n$ with $n \ge 5$ or to $K_{m,n}$ with $m, n \ge 3$, then $G$ has no planar rotation system. In particular, this holds if $G$ has a subgraph isomorphic to $K_5$ or to $K_{3,3}$.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, and the fact that sums, differences and products of integers are integers.
:::

## 직관

[[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]는 평면 회전계를 갖는 그래프의 변이 많지 않다고 말합니다. 평면 회전계를 갖는 그래프의 부분그래프도 평면 회전계를 가지므로, 변이 지나치게 많은 부분이 한 군데라도 있으면 그래프 전체가 평면 회전계를 갖지 못합니다. $K_5$는 꼭짓점 $5$개에 변 $10$개로 상한 $9$를 넘습니다.

$K_{3,3}$은 꼭짓점 $6$개에 변 $9$개라 상한 $3 \cdot 6 - 6 = 12$를 넘지 않습니다. 이분 그래프라는 것을 써서 면이 짧지 않다는 것까지 넣어야 더 낮은 상한 $2 \cdot 6 - 4 = 8$을 넘는다는 것을 알 수 있습니다. 그림으로 말하면 세 집과 세 공급원을 선이 교차하지 않게 이을 수 없다는 것이지만, 이 항목의 진술은 회전계에 관한 유한한 진술입니다. 그림에 관한 진술은 강의 "조르당 곡선 정리와 평면의 위상"에서 증명합니다.

## 증명

:::idea
평면 회전계를 갖는 그래프의 부분그래프는 평면 회전계를 가지므로 변의 개수의 상한을 만족해야 한다. $K_n$과 $K_{m,n}$에서는 변의 개수가 상한을 넘는 것을 인수분해 $(n - 3)(n - 4)$, $(m - 2)(n - 2)$로 본다.
:::

:::hint
$K_n$의 변은 $\tfrac{n(n - 1)}{2}$개입니다. $n(n - 1) > 6n - 12$를 정리하면 무엇이 되나요?
:::

:::proof
**(1)** $G$가 평면 회전계를 갖는다고 하자. [[planar-rotation-system|평면 회전계]]의 (3)에 의해 $H$도 평면 회전계를 갖는 그래프이고, $|V_H| \ge 3$이므로 [[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]의 (3)에 의해 $|E_H| \le 3|V_H| - 6$이며, $H$가 이분 그래프이면 $|E_H| \le 2|V_H| - 4$이다. 이것은 (i)과도 (ii)와도 어긋난다.

**(2)** $K_n$의 변 집합을 $E_n$이라 하면 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $2|E_n| = n(n - 1)$이다. $n \ge 5$이면
$$
\begin{aligned}
&n(n - 1) - (6n - 12) \\
&\quad = n^2 - 7n + 12 \\
&\quad = (n - 3)(n - 4)
\end{aligned}
$$
이고 $n - 3 \ge 2$, $n - 4 \ge 1$이므로 이 수는 양수이다. 따라서 $2|E_n| > 6n - 12$, 곧 $|E_n| > 3n - 6$이고, $n \ge 3$이므로 [[subgraph|부분그래프]]의 (2)의 (iii)에 의해 $K_n$ 자신을 $H$로 하여 (1)의 (i)을 쓰면 $K_n$은 평면 회전계를 갖지 않는다.

$K_4$의 다트 위에서 $\rho$를
$$
\begin{gathered}
(1, 2) \to (1, 4) \to (1, 3) \to (1, 2), \\
(2, 3) \to (2, 4) \to (2, 1) \to (2, 3), \\
(3, 1) \to (3, 4) \to (3, 2) \to (3, 1), \\
(4, 1) \to (4, 2) \to (4, 3) \to (4, 1)
\end{gathered}
$$
로 정한다(각 줄의 화살표는 $\rho$가 왼쪽의 다트를 오른쪽의 다트로 보낸다는 뜻이다). 꼭짓점 $v$마다 꼬리가 $v$인 다트 셋이 한 줄에서 차례로 돌므로 $D_{K_4}(v)$는 $\rho$의 궤도이고, [[rotation-system|다트와 회전계]]의 정의에 의해 $\rho$는 $K_4$의 회전계이다. 면 치환 $\varphi_\rho(u, w) = \rho(w, u)$를 계산하면
$$
\begin{gathered}
(1, 2) \to (2, 3) \to (3, 1) \to (1, 2), \\
(1, 4) \to (4, 2) \to (2, 1) \to (1, 4), \\
(1, 3) \to (3, 4) \to (4, 1) \to (1, 3), \\
(2, 4) \to (4, 3) \to (3, 2) \to (2, 4)
\end{gathered}
$$
이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 면은 이 네 줄의 다트의 집합 넷이다. $K_4$에는 고립된 꼭짓점이 없으므로 $F(K_4, \rho) = 4$이고, $K_4$는 연결 그래프이므로([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5))
$$
\operatorname{def}(K_4, \rho) = 2 \cdot 1 - (4 - 6 + 4) = 0
$$
이다. 곧 $\rho$는 $K_4$의 평면 회전계이다. $n \le 3$이면 $S = \{1, \dots, n\}$은 $\{1, 2, 3, 4\}$의 공집합이 아닌 부분집합이고 $K_4[S]$의 변 집합은 원소가 $2$개인 $S$의 부분집합 전체이므로 $K_4[S] = K_n$이다. 평면 회전계의 (3)에 의해 $K_n$은 평면 회전계를 갖는다.

**(3)** [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $K_{m,n}$은 이분 그래프이고 꼭짓점이 $m + n \ge 6$개, 변이 $mn$개이다. 
$$
\begin{aligned}
&mn - \bigl(2(m + n) - 4\bigr) \\
&\quad = mn - 2m - 2n + 4 \\
&\quad = (m - 2)(n - 2)
\end{aligned}
$$
이고 $m - 2 \ge 1$, $n - 2 \ge 1$이므로 이 수는 양수이다. 따라서 $K_{m,n}$ 자신을 $H$로 하여 (1)의 (ii)를 쓰면 $K_{m,n}$은 평면 회전계를 갖지 않는다. $K_{3,3}$에서는 $|V| = 6$, $|E| = 9$이고 $9 \le 3 \cdot 6 - 6 = 12$이다.

**(4)** $H = (V_H, E_H)$가 $G$의 부분그래프이고 $f$가 $H$에서 $K$로의 동형사상이라 하자. 여기서 $K$는 $n \ge 5$인 $K_n$이거나 $m, n \ge 3$인 $K_{m,n}$이다. [[graph-isomorphism|그래프의 동형]]의 (1)에 의해 $H$와 $K$는 꼭짓점의 개수와 변의 개수가 같다. $K = K_n$이면 (2)의 증명의 셈에 의해 $|V_H| = n \ge 3$이고 $|E_H| > 3|V_H| - 6$이다. $K = K_{m,n}$이면 그래프의 동형의 (3)의 (ii)에 의해 $f^{-1}$은 $K$에서 $H$로의 동형사상이므로 이분 그래프의 (4)의 (ii)에 의해 $H$는 이분 그래프이고, (3)의 증명의 셈에 의해 $|V_H| = m + n \ge 3$이며 $|E_H| > 2|V_H| - 4$이다. 어느 쪽이든 (1)에 의해 $G$는 평면 회전계를 갖지 않는다.
:::

## 예시와 반례

:::example[$K_5$에서 변 하나를 지운 그래프]
$K_5$에서 변 $\{1, 2\}$를 지운 그래프는 꼭짓점이 $5$개, 변이 $9$개이고 $9 = 3 \cdot 5 - 6$이므로, 그래프 자신은 (1)의 (i)을 만족하지 않습니다. 부분그래프에서도 마찬가지입니다. 꼭짓점이 $k$개인 부분그래프의 변은 $k = 3, 4$이면 $K_3$, $K_4$의 변의 개수 $3$, $6$ 이하이고 $k = 5$이면 $9$ 이하인데, 이것은 각각 $3k - 6 = 3, 6, 9$ 이하입니다. 이분 그래프인 부분그래프는 이분할 $(A, B)$에서 변이 $|A| \cdot |B|$개 이하이므로([[bipartite-graph|이분 그래프]]의 (2)) $k = 3, 4, 5$이면 변이 $2$, $4$, $6$개 이하이고, 이것은 각각 $2k - 4 = 2, 4, 6$ 이하입니다. 그래서 이 그래프가 평면 회전계를 갖는지는 이 항목만으로 알 수 없고, 회전계를 직접 다루어야 합니다.
:::

:::counterexample[$K_5$에 떨어진 꼭짓점 다섯을 더한 그래프]
$K_5$에 꼭짓점 $6, 7, 8, 9, 10$을 변 없이 더한 그래프는 꼭짓점이 $10$개, 변이 $10$개이고 $10 \le 3 \cdot 10 - 6 = 24$입니다. 그래프 전체의 변의 개수만 보면 상한 안에 있지만, 부분그래프 $K_5$가 (1)의 (i)을 만족하므로 평면 회전계를 갖지 않습니다. (1)이 그래프 자신이 아니라 부분그래프의 변을 세는 까닭입니다.
:::

## 확인 질문

:::check[$K_{3,3}$에서 $3|V| - 6$의 판정은 무엇을 말하는가?]
아무것도 말하지 않습니다. $K_{3,3}$은 $9 \le 12$로 (1)의 (i)의 부등식을 만족하지 않습니다. 평면 회전계를 가졌다면 연결 그래프이므로 면이 $2 - 6 + 9 = 5$개였을 것이고, 이분 그래프이므로 [[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]의 (2)의 (ii)에 의해 $2 \cdot 5 \le 9$여야 하는데 이것이 거짓입니다.
:::

:::check[$K_{2,n}$은 (3)으로 평면 회전계를 갖지 않는다고 할 수 있는가?]
할 수 없습니다. $m = 2$이면 $(m - 2)(n - 2) = 0$이어서 변의 개수 $2n$이 $2(n + 2) - 4 = 2n$과 같고, (1)의 (ii)의 부등식이 성립하지 않습니다. 이 항목은 $K_{2,n}$이 평면 회전계를 갖는지에 대해 아무것도 말하지 않습니다.
:::
