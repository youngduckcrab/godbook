---
title: 쾨니그의 정리
title_en: König's Theorem
aliases: [쾨니그 정리, 쾨니그–에게르바리 정리, 이분 그래프의 최대 매칭과 최소 꼭짓점 덮개, König's theorem, Kőnig's theorem, König–Egerváry theorem, Kőnig–Egerváry theorem]
kind: theorem
field: combinatorics
msc: ["05C70"]
level: undergrad
summary: 이분 그래프에서 최대 매칭의 크기는 최소 꼭짓점 덮개의 원소의 개수와 같다. 최대 매칭으로 덮이지 않은 한쪽 꼭짓점에서 교대 경로로 닿는 꼭짓점의 집합 Z 를 잡아, 한쪽에서는 Z 밖의 꼭짓점을, 다른 쪽에서는 Z 안의 꼭짓점을 모으면 매칭과 크기가 같은 꼭짓점 덮개가 된다. 이 정리에서 홀의 정리가 나온다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, counting-by-fibres, prime-number, well-ordering-principle, even-and-odd, order-properties-of-reals, graph, walk-and-path-in-a-graph, bipartite-graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path, berge-theorem, vertex-cover]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.4 König and Hall–König, 첫 문단 (g.txt:16802–16809, p.348), Proposition 8.4.5 다음 문장 (g.txt:16861–16862, p.349), Theorem 8.4.6, Theorem 8.4.7 과 Theorem 8.3.4 를 Theorem 8.4.7 로 증명하는 부분, p.349–350 (g.txt:16864–16899), Theorem 8.4.6 을 Theorem 8.4.7 로 증명하는 부분과 각주 117, p.350–351 (g.txt:16900–16939), 거꾸로 가는 두 스케치, p.351–352 (g.txt:16940–17010); 8.3.1 Generalities, Proposition 8.3.1 (b), (e), p.344 (g.txt:16640–16652); 9.5 Application: Deriving Hall–König, p.389–390 (g.txt:18869–18943); 10.2.3 Applications, Hall–König matching theorem 의 새 증명, p.435–438 (g.txt:21130–21293)"
    checked: original
    note: "Theorem 8.4.6 은 이분 그래프에서 매칭의 최대 크기 m 과 vertex cover 의 최소 크기 c 가 같다고 진술한다. (1)과 같은 진술이다. 첫 문단은 이 정리를 Dénes Kőnig 와 Jenő Egerváry 가 1931년에 따로 발견했다고 적는다. 출처는 Theorem 8.4.7(Hall–König matching theorem: 매칭 M 과 U ⊆ X 로 |M| ≥ |N(U)| + |X| − |U| 인 것이 있다)에서 홀의 정리와 쾨니그의 정리를 끌어내고, Theorem 8.4.7 자신은 9.5절에서 최대 흐름–최소 절단 정리로, 10.2.3 소절에서 Gallai–Milgram 정리로 증명한다. 이 항목의 (1)의 증명은 흐름을 쓰지 않고 교대 경로와 '베르주의 정리'로 한다. 쾨니그의 정리를 끌어낼 때 출처가 쓰는 덮개 C := (X∖U) ∪ N(U) 는 한쪽의 일부와 다른 쪽의 일부를 모은 꼴이라는 점에서 이 항목의 C = (A − Z) ∪ (B ∩ Z) 와 같은 모양이다. 출처는 Theorem 8.4.7 을 홀의 정리에서 끌어내는 스케치('dummy vertices' 를 Y 에 더한다)와 쾨니그의 정리에서 끌어내는 스케치(U := X∖C)를 싣는다. 직관에 적은 거꾸로 가는 길(홀의 정리에서 쾨니그의 정리를 끌어낸다)은 앞의 스케치(홀의 정리로 Theorem 8.4.7 을 얻는다)와 Theorem 8.4.6 을 Theorem 8.4.7 로 증명하는 부분을 이은 것과 같은 결론이다. 직관의 길은 Theorem 8.4.7 을 거치지 않고 최소 꼭짓점 덮개를 두 쪽으로 나누어 홀의 정리를 두 번 쓴다. Proposition 8.4.5 다음 문장은 일반적으로 m < c 일 수 있지만 이분 그래프에서는 등식이 성립한다고 적는다. 반례 '다섯 꼭짓점의 사이클'은 m < c 인 그래프 하나이다. Proposition 8.3.1 은 (b) |M| ≤ |X|, (e) |M| ≥ |X| 이면 M 은 X-complete 라고 진술한다. (3)의 (i)과 같은 내용이다. Theorem 8.3.4 를 Theorem 8.4.7 로 증명하는 부분이 홀 조건에서 |N(U)| ≥ |U| 를 얻어 |M| ≥ |X| 로 가는 것은 (3)의 (ii)가 홀 조건에서 덮개의 크기 |A| 이상을 얻는 것과 같은 발상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.5 Matchings, 이름표 알고리즘, p.86–87 (cgt.txt:4088–4121), Theorem 4.5.5 와 그 증명, Theorem 4.5.6, p.88 (cgt.txt:4161–4181), 그다음 문단과 Figure 4.5.6, p.89 (cgt.txt:4184–4200), Exercises 4.5 의 1, 2 (cgt.txt:4206–4221, p.89); 5.11 Directed Graphs, Corollary 5.11.8 과 그 증명, p.133–134 (cgt.txt:6140–6175)"
    checked: original
    note: "출처의 이름표 알고리즘은 M 의 변에 붙지 않은 v_i 에 (S, 0) 을 붙이고, 이름표가 붙은 v_i 에서 M 밖의 변으로 w_j 에, 이름표가 붙은 w_i 에서 M 의 변으로 v_j 에 이름표를 붙이는 일을 새 이름표가 없을 때까지 되풀이한다. 이름표가 붙는 꼭짓점은 덮이지 않은 v 에서 교대로 닿는 꼭짓점이고, 이 항목의 Z 와 같은 발상이다. Theorem 4.5.5 는 알고리즘이 실패할 때(덮이지 않은 w 에 이름표가 붙지 않을 때) 이름표가 붙은 w_i 전체 L 과 이름표가 없는 v_i 전체 U 의 합집합 S 가 vertex cover 이고 |M| = |S| 라고 진술한다. 증명은 S 가 덮개임을 변의 경우로 나눠 보이고, S 의 꼭짓점을 그것에 붙은 M 의 변으로 보내는 단사 f : S → M 을 만든다. 이 항목의 (1)의 증명의 (마), (바)와 같은 길이고, L 과 U 가 이 항목의 B ∩ Z 와 A − Z 이다. 출처는 알고리즘의 실패를 가정으로 쓰고, 이 항목은 M 이 최대 매칭이라는 가정과 '베르주의 정리'로 B ∩ Z 의 꼭짓점이 덮인다는 것을 얻는다. Theorem 4.5.6 은 이분 그래프에서 maximum matching 의 크기와 minimum vertex cover 의 크기가 같다고 진술한다. (1)과 같은 진술이다. 그다음 문단은 이 정리가 sdr 에 관한 Theorem 4.2.1 과 동치라고 적고, Figure 4.5.6 은 네 양의 '=?' 가운데 셋이 성립하면 넷째도 성립한다고 적는다. Exercise 4.5.1 은 주어진 이분 그래프에서 이 절의 알고리즘으로 최대 매칭과 최소 vertex cover 를 찾으라는 문제이다. 예시 '홀 조건이 깨지는 이분 그래프'는 작은 그래프에서 같은 일을 하는 것이다. 5.11절의 Corollary 5.11.8 은 같은 진술을 다시 적고, 새 꼭짓점 s, t 를 더한 네트워크의 최대 흐름–최소 절단 정리로 증명한다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(교대 경로 정의와 (3)(iv) 대조, E = ∅ 경계, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 이분할은 [[bipartite-graph|이분 그래프]]의 것이다. 이웃 집합 $\Gamma_G(S)$, 매칭, "$M$이 $A$를 덮는다", 홀 조건은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이고, 매칭의 크기, 최대 매칭, $V_M$은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 것이며, 꼭짓점 덮개와 최소 꼭짓점 덮개는 [[vertex-cover|꼭짓점 덮개]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

아래에서 $G = (V, E)$는 그래프이고 $(A, B)$는 $G$의 이분할이다.

1. (쾨니그의 정리) $M$이 $G$의 최대 매칭이면 $|C| = |M|$인 $G$의 꼭짓점 덮개 $C$가 있고, 그 $C$는 최소 꼭짓점 덮개이다. 따라서 이분 그래프에서 최대 매칭의 크기는 최소 꼭짓점 덮개의 원소의 개수와 같다.
2. (덮개의 크기로 매칭을 얻는다) $k \ge 0$이 정수이고 $G$의 모든 꼭짓점 덮개가 원소를 $k$개 이상 가지면, $G$에는 크기가 $k$ 이상인 매칭이 있고, 크기가 정확히 $k$인 매칭도 있다.
3. (홀의 정리가 나온다)
   - (i) $M$이 $G$의 매칭이면 $|M| \le |A|$이다. $|M| \ge |A|$이면 $|M| = |A|$이고 $M$은 $A$를 덮는다.
   - (ii) $G$와 $(A, B)$가 홀 조건을 만족하면 $G$의 모든 꼭짓점 덮개는 원소를 $|A|$개 이상 갖는다. 따라서 (2)와 (i)에 의해 $A$를 덮는 매칭이 있다. 곧 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (3)(홀의 정리)이 (1)에서 나온다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 모든 정수가 짝수이거나 홀수이고 둘 다인 정수는 없다는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. 정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)이다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, and bipartitions are as in the entry on bipartite graphs. The neighbourhood $\Gamma_G(S)$, matchings, "$M$ covers $A$" and Hall's condition are as in the entry on matchings and Hall's theorem; the size of a matching, maximum matchings and $V_M$ are as in the entry on maximum matchings and augmenting paths; vertex covers and minimum vertex covers are as in the entry on vertex covers. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

Below, $G = (V, E)$ is a graph and $(A, B)$ is a bipartition of $G$.

1. (König's theorem) If $M$ is a maximum matching of $G$, then there is a vertex cover $C$ of $G$ with $|C| = |M|$, and this $C$ is a minimum vertex cover. Hence, in a bipartite graph, the size of a maximum matching equals the number of elements of a minimum vertex cover.
2. (Matchings from the size of covers) If $k \ge 0$ is an integer and every vertex cover of $G$ has at least $k$ elements, then $G$ has a matching of size at least $k$, and also a matching of size exactly $k$.
3. (Hall's theorem follows)
   - (i) If $M$ is a matching of $G$, then $|M| \le |A|$. If $|M| \ge |A|$, then $|M| = |A|$ and $M$ covers $A$.
   - (ii) If $G$ and $(A, B)$ satisfy Hall's condition, then every vertex cover of $G$ has at least $|A|$ elements. Hence, by (2) and (i), there is a matching covering $A$. That is, (3) (Hall's theorem) of the entry on matchings and Hall's theorem follows from (1).

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted fact that every integer is even or odd but not both. That the order of the integers agrees with the order of the reals is (10) of the entry on order properties of the reals.
:::

## 직관

[[vertex-cover|꼭짓점 덮개]]의 (2)에 의해 매칭의 크기는 꼭짓점 덮개의 원소의 개수를 넘지 못합니다. 이분 그래프에서는 이 부등식이 등식이 되는 매칭과 덮개의 짝이 늘 있다는 것이 쾨니그의 정리입니다. 이분 그래프가 아니면 등식이 깨질 수 있으므로(반례 '다섯 꼭짓점의 사이클'), 이분할이라는 가정이 증명의 어딘가에서 쓰여야 합니다. 증명에서 가장 중요하게 쓰이는 곳은 교대 경로 위의 꼭짓점이 $A$와 $B$를 번갈아 지난다는 사실((가))이고, (마)와 (바)도 변마다 $A$와 $B$에 꼭짓점이 하나씩 있다는 것을 씁니다. (가) 덕분에, 덮이지 않은 $A$의 꼭짓점에서 시작하는 길이 $1$ 이상의 교대 경로가 $A$의 꼭짓점에서 끝나면 마지막 변은 매칭의 변이고, $B$의 꼭짓점에서 끝나면 매칭 밖의 변입니다.

덮개를 만드는 방법은 이렇습니다. 최대 매칭 $M$이 덮지 않는 $A$의 꼭짓점에서 출발해 $M$ 밖의 변과 $M$의 변을 번갈아 따라가며 닿을 수 있는 꼭짓점을 모두 모아 $Z$라 합니다. $A$에서는 $Z$ 밖의 꼭짓점을, $B$에서는 $Z$ 안의 꼭짓점을 고릅니다. $Z$ 안의 $B$의 꼭짓점이 덮이지 않았다면 그리로 가는 길이 증가 경로가 되므로, [[berge-theorem|베르주의 정리]]에 의해 그런 일은 없습니다. 그래서 고른 꼭짓점은 모두 $M$으로 덮이고, $M$의 변 하나가 고른 꼭짓점을 둘 품는 일도 없습니다. 고른 꼭짓점의 개수가 $|M|$을 넘지 못하는 까닭이 이것입니다.

(3)은 이 정리에서 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 홀의 정리가 나온다는 것입니다. $A$에서 덮개 밖에 있는 꼭짓점들의 이웃은 모두 덮개 안에 있고, 홀 조건이 성립하면 그 이웃의 개수가 그 꼭짓점들의 개수 이상이므로 덮개는 원소를 $|A|$개 이상 갖습니다. 그러면 쾨니그의 정리가 크기 $|A|$인 매칭을 줍니다. 거꾸로 홀의 정리에서 쾨니그의 정리를 끌어낼 수도 있습니다. 최소 꼭짓점 덮개 $C$를 $C \cap A$와 $C \cap B$로 나누면, 덮개가 최소라는 것에서 $C \cap A$와 $B - C$ 사이, $C \cap B$와 $A - C$ 사이에 각각 홀 조건이 나오고, 두 쪽에서 얻은 매칭을 합치면 크기가 $|C|$인 매칭이 됩니다. 이 항목은 쾨니그의 정리를 교대 경로로 증명하고, 홀의 정리에서 끌어내는 길은 증명하지 않습니다.

## 증명

:::idea
최대 매칭 $M$이 덮지 않는 $A$의 꼭짓점에서 시작하는 $M$-교대 경로의 끝점 전체를 $Z$라 하고 $C = (A - Z) \cup (B \cap Z)$로 둔다. $C$가 덮개라는 것은 경로를 자르거나 한 꼭짓점 늘여서 보이고, $|C| \le |M|$은 $C$의 꼭짓점을 그것을 덮는 $M$의 변으로 보내는 함수의 섬유가 원소를 많아야 하나 갖는다는 것으로 보인다. 반대 부등식은 [[vertex-cover|꼭짓점 덮개]]의 (2)이다.
:::

:::proof
**(1)의 증명.** $U = A - V_M$을 $M$이 덮지 않는 $A$의 꼭짓점 전체의 집합이라 하자. $Z$를, 길이 $k \ge 0$인 $M$-교대 경로 $p$로서 $p(0) \in U$이고 $p(k) = v$인 것이 있는 꼭짓점 $v \in V$ 전체의 집합이라 하고
$$
C = (A - Z) \cup (B \cap Z)
$$
로 둔다. $C \subseteq V$이다.

(가) $p$가 길이 $k$인 $M$-교대 경로이고 $p(0) \in U$이면, $0 \le i \le k$인 정수 $i$에서 $p(i) \in A$인 것은 정확히 $i$가 짝수일 때이다. 실제로 $p(0) \in A$이므로 [[bipartite-graph|이분 그래프]]의 (3)에 의해 $i$가 짝수이면 $p(i) \in A$이고, $i$가 홀수이면 $p(i) \in B$인데 $A \cap B = \emptyset$이므로 $p(i) \notin A$이다. 모든 정수는 짝수이거나 홀수이므로 주장이 성립한다.

(나) $U \subseteq Z$이다. $u \in U$이면 $u$에 머무는 길이 $0$인 경로는 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (3)의 (i)에 의해 $M$-교대 경로이다.

(다) $v \in B \cap Z$이면 $M$은 $v$를 덮는다. $p$를 $p(0) \in U$, $p(k) = v$인 길이 $k$인 $M$-교대 경로라 하자. $v \in B$이고 $A \cap B = \emptyset$이므로 $v \notin A$이고, (가)에 의해 $k$는 짝수가 아니므로 홀수이고 $k \ge 1$이다. $M$이 $p(0)$을 덮지 않으므로, $M$이 $v$를 덮지 않는다면 $p$는 $M$-증가 경로이다. $M$은 최대 매칭이므로 [[berge-theorem|베르주의 정리]]의 (2)에 의해 $M$-증가 경로가 없다. 따라서 $M$은 $v$를 덮는다.

(라) $v \in B \cap Z$이고 $f \in M$이 $v$를 품으면 $f$의 다른 꼭짓점 $a$는 $A \cap Z$에 있다. $f \cap B$는 원소가 $1$개이고 $v \in f \cap B$이므로 $a \notin B$이고, $a \in A$이다. (다)에서처럼 $p$를 $p(0) \in U$, $p(k) = v$인 길이 $k$인 $M$-교대 경로라 하면 $k$는 홀수이다. 어떤 $j$에서 $a = p(j)$이면 $p$의 $0$부터 $j$까지의 부분이 (3)의 (i)에 의해 $a$로 끝나는 $M$-교대 경로이므로 $a \in Z$이다. 그렇지 않으면 $a$는 $p(0), \dots, p(k)$와 다르고, $\{p(k), a\} = f \in E$이며, $f \in M$이고 $k + 1$은 짝수이므로 "$f \in M$인 것은 정확히 $k + 1$이 짝수일 때"가 성립한다. 따라서 (3)의 (iv)에 의해 $p$를 $a$로 늘인 길이 $k + 1$인 $M$-교대 경로가 있고, $a \in Z$이다.

(마) $C$는 꼭짓점 덮개이다. $e \in E$라 하자. 이분할의 정의에 의해 $e \cap A$와 $e \cap B$는 원소를 $1$개씩 가지므로 $e = \{a, b\}$, $a \in A$, $b \in B$로 쓸 수 있다. $a \notin Z$이면 $a \in A - Z \subseteq C$이다. $a \in Z$라 하고, $p$를 $p(0) \in U$, $p(k) = a$인 길이 $k$인 $M$-교대 경로라 하자. (가)에 의해 $k$는 짝수이다. $b \in B \cap Z$임을 보이면 된다.

- $e \in M$인 경우. $M$이 $a$를 덮으므로 $a \notin U$이고, $p(0) \in U$이므로 $k \ne 0$이다. $k$는 $1$ 이상인 짝수이므로 교대 조건에 의해 변 $\{p(k - 1), a\}$는 $M$에 있다. [[matching-and-hall-theorem|매칭과 홀의 정리]]의 (1)의 (iii)에 의해 $a$를 품는 $M$의 변은 하나뿐이므로 $\{p(k - 1), a\} = e = \{a, b\}$이고, $p(k - 1) \ne a$이므로 $b = p(k - 1)$이다. $p$의 $0$부터 $k - 1$까지의 부분이 (3)의 (i)에 의해 $b$로 끝나는 $M$-교대 경로이므로 $b \in Z$이다.
- $e \notin M$인 경우. 어떤 $j$에서 $b = p(j)$이면 $p$의 $0$부터 $j$까지의 부분으로 $b \in Z$이다. 그렇지 않으면 $b$는 $p(0), \dots, p(k)$와 다르고, $\{p(k), b\} = e \in E$이며, $e \notin M$이고 $k + 1$은 홀수여서 짝수가 아니므로 "$e \in M$인 것은 정확히 $k + 1$이 짝수일 때"가 성립한다. (3)의 (iv)에 의해 $p$를 $b$로 늘인 $M$-교대 경로가 있고 $b \in Z$이다.

어느 경우든 $b \in B \cap Z \subseteq C$이므로 $e \cap C \ne \emptyset$이다.

(바) $|C| \le |M|$이다. 먼저 $C \subseteq V_M$이다. $v \in A - Z$이면 (나)에 의해 $v \notin U$이고 $v \in A$이므로 $v \in V_M$이다. $v \in B \cap Z$이면 (다)에 의해 $v \in V_M$이다. $v \in C$에 $v$를 품는 $M$의 변(매칭과 홀의 정리의 (1)의 (iii)에 의해 하나뿐이다)을 대응시키는 함수를 $\psi : C \to M$이라 하자. $f \in M$ 위의 섬유가 원소를 많아야 $1$개 가짐을 보이자. $v, w \in C$, $v \ne w$이고 $\psi(v) = \psi(w) = f$라 하면 $v, w \in f$이고 $f$는 원소가 $2$개이므로 $f = \{v, w\}$이다. $f \cap A$와 $f \cap B$가 원소를 $1$개씩 가지므로 $v$와 $w$ 가운데 하나는 $A$에, 다른 하나는 $B$에 있다. $A$에 있는 것을 $a$, $B$에 있는 것을 $b$라 하자. $A \cap B = \emptyset$이므로 $C \cap A = A - Z$이고 $C \cap B = B \cap Z$이다. 따라서 $a \notin Z$이고 $b \in B \cap Z$이다. 그런데 $f \in M$이 $b$를 품으므로 (라)에 의해 $a \in Z$이고, 이것은 모순이다.

그러므로 모든 $f \in M$에서 섬유 $\psi^{-1}(\{f\})$는 $f$의 부분집합으로 원소를 $1$개 이하 갖는다. $M$은 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (iv)에 의해
$$
|C| = \sum_{f \in M} \bigl|\psi^{-1}(\{f\})\bigr| \le \sum_{f \in M} 1 = |M|
$$
이다(정수의 순서와 실수의 순서가 같다는 것은 [[order-properties-of-reals]]의 (10)).

(사) [[vertex-cover|꼭짓점 덮개]]의 (2)에 의해 $|M| \le |C|$이므로 (L2)에 의해 $|C| = |M|$이고, 꼭짓점 덮개의 (3)에 의해 $C$는 최소 꼭짓점 덮개이다. 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 각각 하나로 정해지므로([[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (1)의 (ii), 꼭짓점 덮개의 (1)의 (iii)) 둘은 같다.

**(2)의 증명.** 최대 매칭과 증가 경로의 (1)의 (ii)에 의해 최대 매칭 $M$이 있고, (1)에 의해 $|C| = |M|$인 꼭짓점 덮개 $C$가 있다. 가정에 의해 $|C| \ge k$이므로 $|M| \ge k$이다. $n = |M|$이라 하고 [[finite-set|유한집합]]의 정의에 의해 전단사 $h : \{1, \dots, n\} \to M$을 잡자. $k \le n$이므로 $\{1, \dots, k\} \subseteq \{1, \dots, n\}$이고, $N = h(\{1, \dots, k\})$는 $M$의 부분집합이므로 최대 매칭과 증가 경로의 (1)의 (i)에 의해 매칭이다. $h$를 $\{1, \dots, k\}$에 제한한 함수는 단사이고 상이 $N$이므로 $\{1, \dots, k\}$에서 $N$으로의 전단사이고, $|N| = k$이다.

**(3)의 증명.** (i): $e \in M$에 $e \cap A$의 하나뿐인 원소를 대응시키는 함수를 $\alpha : M \to A$라 하자. $\alpha(e) = \alpha(e') = a$이면 $a \in e \cap e'$이므로 매칭의 정의에 의해 $e = e'$이다. $\alpha(M) \subseteq A$는 유한집합이고, $\alpha(M)$ 위의 함수로 본 $\alpha$는 섬유가 모두 원소를 $1$개 가지고, [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|M| = |\alpha(M)|$이다. $\alpha(M) \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|M| \le |A|$이다. $|M| \ge |A|$이면 (L2)에 의해 $|\alpha(M)| = |M| = |A|$이고, 유한집합의 부분집합의 2에 의해 $\alpha(M) = A$이다. 곧 모든 $a \in A$에 $a = \alpha(e)$인 $e \in M$이 있어 $a \in e$이므로 $M$은 $A$를 덮는다.

(ii): $C$가 꼭짓점 덮개이고 $S = A - C$라 하자. $u \in \Gamma_G(S)$이면 $\{s, u\} \in E$인 $s \in S$가 있다. 매칭과 홀의 정리의 (1)의 (ii)에 의해 $u \in B$이다. 변 $\{s, u\}$는 $C$의 꼭짓점을 품고 $s \notin C$이므로 $u \in C$이다. 따라서 $\Gamma_G(S) \subseteq C \cap B$이고, 홀 조건과 유한집합의 부분집합의 1에 의해 $|S| \le |\Gamma_G(S)| \le |C \cap B|$이다. $A$는 서로소인 $A \cap C$와 $A - C$의 합집합이고, $A \cup B = V$, $A \cap B = \emptyset$이므로 $C$는 서로소인 $C \cap A$와 $C \cap B$의 합집합이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해
$$
\begin{aligned}
|A| &= |A \cap C| + |A - C| \\
&\le |C \cap A| + |C \cap B| = |C|
\end{aligned}
$$
이다. 이제 (2)를 $k = |A|$로 쓰면 크기가 $|A|$ 이상인 매칭이 있고, (i)에 의해 그 매칭은 $A$를 덮는다.
:::

## 예시와 반례

:::example[홀 조건이 깨지는 이분 그래프]
$A = \{1, 2, 3\}$, $B = \{4, 5, 6\}$이고 변이 $\{1, 4\}$, $\{1, 5\}$, $\{2, 4\}$, $\{3, 4\}$인 그래프를 봅시다. $(A, B)$는 이분할이고, $S = \{2, 3\}$에서 $\Gamma_G(S) = \{4\}$이므로 홀 조건이 깨집니다. $M = \{\{1, 5\}, \{2, 4\}\}$는 크기가 $2$인 매칭입니다.

증명의 덮개를 만들어 봅시다. $V_M = \{1, 2, 4, 5\}$이므로 $U = \{3\}$입니다. $3$에서 $M$ 밖의 변 $\{3, 4\}$로 $4$에, $4$에서 $M$의 변 $\{2, 4\}$로 $2$에 갑니다. $2$에 붙은 변은 $\{2, 4\}$뿐이므로 더 갈 곳이 없고, $Z = \{2, 3, 4\}$입니다. 따라서 $C = (A - Z) \cup (B \cap Z) = \{1\} \cup \{4\} = \{1, 4\}$이고, 네 변이 모두 $1$이나 $4$를 품습니다. $|C| = |M| = 2$이므로 $M$은 최대 매칭이고 $C$는 최소 꼭짓점 덮개입니다. 꼭짓점 $6$은 어느 변에도 속하지 않고 $Z$에도 $C$에도 들지 않습니다.
:::

:::counterexample[다섯 꼭짓점의 사이클]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프는 이분 그래프가 아닙니다. 이분할 $(A, B)$가 있다면 $(B, A)$도 이분할이므로 $1 \in A$라 해도 되고, 그러면 $2$, $4$는 $B$에, $3$, $5$는 $A$에 있어야 하는데 변 $\{5, 1\}$의 두 꼭짓점이 모두 $A$에 있게 됩니다. [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (2)에 의해 $2|M| \le 5$이므로 매칭의 크기는 $2$ 이하이고, $\{\{1, 2\}, \{3, 4\}\}$가 최대 매칭입니다. 한편 꼭짓점마다 그것을 품는 변은 $2$개씩이므로, 원소가 $2$개인 집합의 원소를 품는 변은 많아야 $4$개이고, 그런 집합은 꼭짓점 덮개가 아닙니다. $\{1, 3, 4\}$는 꼭짓점 덮개이므로 최소 꼭짓점 덮개는 원소가 $3$개입니다. 이분할이라는 가정을 빼면 (1)이 성립하지 않습니다.
:::

## 확인 질문

:::check[$M$이 최대 매칭이 아니면 증명의 $C$는 어떻게 되는가?]
$V = \{1, 2, 3, 4\}$, 변 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $A = \{1, 3\}$, $B = \{2, 4\}$, $M = \emptyset$이라 합시다. $U = \{1, 3\}$이고, 길이 $1$인 경로 $1, 2$와 $3, 2$와 $3, 4$가 $M$-교대 경로이며, 길이 $2$인 $M$-교대 경로는 둘째 변이 $M$에 있어야 하므로 없습니다. 따라서 $Z = V$이고 $C = \{2, 4\}$입니다. $C$는 여전히 꼭짓점 덮개입니다((마)는 최대성을 쓰지 않는다). 그러나 $|C| = 2 > 0 = |M|$입니다. 깨지는 곳은 (다)입니다. $2 \in B \cap Z$를 $M$이 덮지 않고, 경로 $1, 2$가 $M$-증가 경로입니다.
:::

:::check[변이 없는 이분 그래프에서 $Z$와 $C$는 무엇인가?]
$E = \emptyset$이면 매칭은 $\emptyset$뿐이고 $U = A$입니다. 길이가 $1$ 이상인 경로는 변을 지나야 하므로 없고, $Z = A$입니다. 따라서 $C = (A - A) \cup (B \cap A) = \emptyset$이고, $|C| = 0 = |M|$입니다. $A$가 공집합인 이분할 $(\emptyset, V)$를 잡아도 $U = Z = \emptyset$이어서 $C = \emptyset$입니다.
:::
