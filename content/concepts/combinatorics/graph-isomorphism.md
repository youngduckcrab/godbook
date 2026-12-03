---
title: 그래프의 동형
title_en: Isomorphism of Graphs
aliases: [그래프 동형사상, 동형인 그래프, 꼭짓점의 이름 바꾸기, graph isomorphism, isomorphic graphs]
kind: definition
field: combinatorics
msc: ["05C60"]
level: undergrad
summary: 두 그래프 사이의 동형사상은 꼭짓점 집합 사이의 전단사로서 인접한 두 꼭짓점을 인접한 두 꼭짓점으로, 인접하지 않은 두 꼭짓점을 인접하지 않은 두 꼭짓점으로 보내는 것이다. 동형사상은 변을 변으로 하나씩 짝짓고 차수를 보존하며, 항등함수·역함수·합성도 동형사상이다.
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, function-composition, composition-preserves-injectivity-and-surjectivity, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, symmetric-group, order-of-symmetric-group, graph, degree-and-handshake-lemma]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 소절 What is a Graph?, Definition 2.1.5, source/sec_gt-intro.ptx:691–707 과 앞뒤 문단 594–619, 681–689, 709–714; Example 2.1.4 (621–679), Example 2.1.6 (716–829), isomorphism class 문단 831–840; 2.1 Additional Exercises 의 3, 4, 5, 9, 16번 (source/exercises/gt-intro.ptx:42–55, 57–102, 104–215, 341–435, 657–916); 2.8 Chapter Summary, Chapter Review 의 5, 18번 (source/exercises/gt-conc.ptx:102–287, 700–769)"
    checked: original
    note: "출처의 Definition 2.1.5 는 동형사상을 '{a, b} 가 G_1 의 변인 것은 정확히 {f(a), f(b)} 가 G_2 의 변일 때'인 꼭짓점 사이의 전단사 f : V_1 → V_2 로 정의하고 동형인 두 그래프를 G_1 ≅ G_2 로 쓴다. 이 사이트의 정의와 같다. 군·환·벡터공간의 동형에도 같은 기호 ≅ 를 쓰지만 그래프에 대해서는 이 뜻이다. 출처는 동형사상을 꼭짓점의 이름을 바꾸는 함수라고 설명한다(709–714). 출처의 Example 2.1.6 은 꼭짓점과 변의 개수가 같은 두 그래프에서 다른 꼭짓점과 모두 인접한 꼭짓점끼리, 다른 하나와만 인접한 꼭짓점끼리 짝지어 전단사를 만들고, G_1 의 네 변의 상이 'precisely the edges in G_2' 임을 확인해 동형사상이라고 결론짓는다(814–826). 이것은 이 항목의 (4)(이웃과 차수의 보존)와 (2)(변이 변으로 가고 변의 개수가 같으면 동형사상)를 쓰는 논법이다. 같은 예의 풀이 737 은 꼭짓점과 변의 개수가 같으면 동형일 수 있지만 대개는 그것으로 충분하지 않다고 적고, 878 은 꼭짓점의 개수가 다른 K_6 과 K_4 가 동형이 아니라고 적는다((1)). (5)는 동형사상이 꼭짓점의 이름을 바꾸는 함수라는 676, 687–689, 709–714 의 설명을 진술로 쓴 것이다. (6)의 둘째 문장은 1093–1094 의 '꼭짓점의 개수가 같은 완전그래프는 하나뿐'을 동형으로 진술한 것이다. (3)(항등함수·역함수·합성이 동형사상이고 ≅ 가 반사적·대칭적·추이적이라는 것)은 출처에 명제로 없다. 검색어: 'isomorph'(원본 전체에서 sec_gt-intro.ptx, exercises/gt-intro.ptx, exercises/gt-trees.ptx, exercises/gt-conc.ptx, practice/gt-intro.ptx, practice/gt-conc.ptx, objectives/objectives.yaml 의 모든 건을 읽었다), 'inverse', 'compos', 'equivalence', 'reflexive', 'transitive'(그래프 장의 본문·연습문제에서는 2.6절 sec_gt-relations.ptx 와 그 연습문제에만 있고, 그곳에 'isomorph' 는 없다). 2.1절 Additional Exercises 1–16번과 2.8절 Chapter Review 1–23번은 처음부터 읽었다. 2.6절 Example 2.6.17(source/sec_gt-relations.ptx:786–798)은 차수의 목록이 같은 그래프끼리의 관계가 동치관계라고 보인다. 출처 839 는 서로 동형인 그래프의 모임을 isomorphism class 라 부른다. 이 사이트는 그래프 전체의 모임을 집합으로 다루지 않으므로 그 말을 쓰지 않고 (3)의 세 성질만 적는다. 반례 '꼭짓점 6개, 차수가 모두 2 인 두 그래프'는 Additional Exercises 9번 둘째의 풀이(C_8 과 C_4 두 개)와 같은 발상이고, 차수가 같아도 동형이 아닐 수 있다는 결론은 Additional Exercises 3번의 물음과 Chapter Review 5번 넷째의 풀이('The degree sequence does not determine the graph's isomorphism class')와 같다. 확인 질문 '$V = \\{1, 2, 3, 4\\}$ 위에서 변 집합이 $\\{\\{1, 2\\}, \\{3, 4\\}\\}$인 그래프와 $\\{\\{1, 2\\}, \\{2, 3\\}\\}$인 그래프는 동형인가?'는 Additional Exercises 3번(꼭짓점과 변의 개수가 같은 두 그래프가 동형이 아닐 수 있는가)과 같은 발상이다. 확인 질문 '$K_3$에서 $K_3$으로 가는 동형사상은 몇 개인가?'의 K_3 은 Example 2.1.4 의 두 그래프와 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(동형의 성질이 출처에 명제로 없다는 메모를 원본 검색으로 대조). 자기 검토에서 틀린 부정 주장 2건과 경계 경우에서 틀리거나 모호한 설명 문장 6건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 함수, 상 $f(X)$, 전단사, 역함수 $f^{-1}$, 항등함수 $i_V$, 합성은 [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition|함수의 합성]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**동형사상.** $G = (V, E)$와 $G' = (V', E')$이 그래프라 하자. 함수 $f : V \to V'$이 $G$에서 $G'$으로의 **동형사상**(isomorphism)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) $f : V \to V'$은 전단사이다.
- (ii) 모든 $u, v \in V$에 대하여, $\{u, v\} \in E$인 것은 정확히 $\{f(u), f(v)\} \in E'$일 때이다.

$G$와 $G'$이 **동형**(isomorphic)인 것은 정확히 $G$에서 $G'$으로의 동형사상이 있을 때이고, 이를 $G \cong G'$으로 쓴다. 군이나 벡터공간의 동형에도 같은 기호를 쓰지만, 그래프에 대해서는 이 뜻이다.

다음이 성립한다. 아래에서 $G = (V, E)$, $G' = (V', E')$, $G'' = (V'', E'')$은 그래프이다.

1. (변의 짝짓기) $f : V \to V'$이 $G$에서 $G'$으로의 동형사상이면, 모든 $e \in E$에서 상 $f(e)$는 $E'$의 원소이고, $e = \{u, v\}$이면 $f(e) = \{f(u), f(v)\}$이다. $e \in E$에 $f(e)$를 대응시키는 함수 $E \to E'$은 전단사이다. 따라서 $|V| = |V'|$이고 $|E| = |E'|$이다.
2. (동형사상의 판정) $f : V \to V'$이 전단사라 하자. $f$가 $G$에서 $G'$으로의 동형사상인 것은 정확히 모든 $e \in E$에서 $f(e) \in E'$이고 $|E| = |E'|$일 때이다.
3. (항등, 역, 합성)
   - (i) 항등함수 $i_V : V \to V$는 $G$에서 $G$로의 동형사상이다.
   - (ii) $f : V \to V'$이 $G$에서 $G'$으로의 동형사상이면 역함수 $f^{-1} : V' \to V$는 $G'$에서 $G$로의 동형사상이다.
   - (iii) $f : V \to V'$이 $G$에서 $G'$으로, $g : V' \to V''$이 $G'$에서 $G''$으로의 동형사상이면 $g \circ f : V \to V''$은 $G$에서 $G''$으로의 동형사상이다.
   - 따라서 $G \cong G$이고, $G \cong G'$이면 $G' \cong G$이며, $G \cong G'$이고 $G' \cong G''$이면 $G \cong G''$이다.
4. (이웃과 차수의 보존) $f : V \to V'$이 $G$에서 $G'$으로의 동형사상이고 $v \in V$이면
   $$
   \begin{gathered}
   f(\Gamma_G(v)) = \Gamma_{G'}(f(v)), \\
   \deg_{G'}(f(v)) = \deg_G(v)
   \end{gathered}
   $$
   이다. 따라서 정수 $k$마다, 차수가 $k$인 $G$의 꼭짓점 전체의 집합과 차수가 $k$인 $G'$의 꼭짓점 전체의 집합은 원소의 개수가 같다.
5. (꼭짓점을 옮긴 그래프) $W$가 집합이고 $f : V \to W$가 전단사이면, $(W, \{f(e) : e \in E\})$는 그래프이고 $f$는 $G$에서 이 그래프로의 동형사상이다. 꼭짓점 집합이 $W$인 그래프 가운데 $f$가 $G$에서 그것으로의 동형사상이 되는 것은 이것 하나뿐이다. 특히 꼭짓점이 $n$개인 그래프는 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프와 동형이다.
6. (변이 없는 그래프와 완전그래프) $V$, $V'$이 공집합이 아닌 유한집합이고 $|V| = |V'|$이라 하자. $V$에서 $V'$으로의 모든 전단사는 $V$ 위의 변이 없는 그래프에서 $V'$ 위의 변이 없는 그래프로의 동형사상이고, $V$ 위의 완전그래프에서 $V'$ 위의 완전그래프로의 동형사상이다. 또 자연수 $n$에 대하여 $G \cong K_n$인 것은 정확히 $|V| = n$이고 $G$가 $V$ 위의 완전그래프일 때이다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, edgeless and complete graphs and $K_n$ are as in the entry on graphs, and the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma. Functions, images $f(X)$, bijections, inverse functions $f^{-1}$, the identity function $i_V$ and composition are as in the entries on functions, images and preimages, injections, surjections and bijections, inverse relations and inverse functions, and composition of functions, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Isomorphisms.** Let $G = (V, E)$ and $G' = (V', E')$ be graphs. A function $f : V \to V'$ is an **isomorphism** from $G$ to $G'$ exactly when the following two conditions hold.

- (i) $f : V \to V'$ is a bijection.
- (ii) For all $u, v \in V$, $\{u, v\} \in E$ exactly when $\{f(u), f(v)\} \in E'$.

$G$ and $G'$ are **isomorphic** exactly when there is an isomorphism from $G$ to $G'$, and we then write $G \cong G'$. The same symbol is used for isomorphisms of groups and vector spaces, but for graphs it has this meaning.

The following hold. Below, $G = (V, E)$, $G' = (V', E')$ and $G'' = (V'', E'')$ are graphs.

1. (Matching of edges) If $f : V \to V'$ is an isomorphism from $G$ to $G'$, then for every $e \in E$ the image $f(e)$ is an element of $E'$, and if $e = \{u, v\}$ then $f(e) = \{f(u), f(v)\}$. The function $E \to E'$ sending $e \in E$ to $f(e)$ is a bijection. Hence $|V| = |V'|$ and $|E| = |E'|$.
2. (Criterion for isomorphisms) Let $f : V \to V'$ be a bijection. Then $f$ is an isomorphism from $G$ to $G'$ exactly when $f(e) \in E'$ for every $e \in E$ and $|E| = |E'|$.
3. (Identity, inverse, composition)
   - (i) The identity function $i_V : V \to V$ is an isomorphism from $G$ to $G$.
   - (ii) If $f : V \to V'$ is an isomorphism from $G$ to $G'$, then the inverse function $f^{-1} : V' \to V$ is an isomorphism from $G'$ to $G$.
   - (iii) If $f : V \to V'$ is an isomorphism from $G$ to $G'$ and $g : V' \to V''$ is an isomorphism from $G'$ to $G''$, then $g \circ f : V \to V''$ is an isomorphism from $G$ to $G''$.
   - Hence $G \cong G$; if $G \cong G'$ then $G' \cong G$; and if $G \cong G'$ and $G' \cong G''$ then $G \cong G''$.
4. (Preservation of neighbourhoods and degrees) If $f : V \to V'$ is an isomorphism from $G$ to $G'$ and $v \in V$, then
   $$
   \begin{gathered}
   f(\Gamma_G(v)) = \Gamma_{G'}(f(v)), \\
   \deg_{G'}(f(v)) = \deg_G(v).
   \end{gathered}
   $$
   Hence, for every integer $k$, the set of vertices of $G$ of degree $k$ and the set of vertices of $G'$ of degree $k$ have the same number of elements.
5. (Transporting the vertices) If $W$ is a set and $f : V \to W$ is a bijection, then $(W, \{f(e) : e \in E\})$ is a graph and $f$ is an isomorphism from $G$ to this graph. It is the only graph with vertex set $W$ to which $f$ is an isomorphism from $G$. In particular, a graph with $n$ vertices is isomorphic to a graph with vertex set $\{1, \dots, n\}$.
6. (Edgeless and complete graphs) Let $V$ and $V'$ be nonempty finite sets with $|V| = |V'|$. Every bijection from $V$ to $V'$ is an isomorphism from the edgeless graph on $V$ to the edgeless graph on $V'$, and an isomorphism from the complete graph on $V$ to the complete graph on $V'$. Moreover, for a natural number $n$, $G \cong K_n$ exactly when $|V| = n$ and $G$ is the complete graph on $V$.
:::

## 직관

두 그래프가 같다는 것은 꼭짓점 집합과 변 집합이 모두 같다는 것이어서, 꼭짓점의 이름만 바꿔도 다른 그래프가 될 수 있습니다. 동형사상은 이름표를 바꿔 다는 일입니다. 모든 꼭짓점에 새 이름을 하나씩 붙이되 서로 다른 꼭짓점에 같은 이름을 붙이지 않고(전단사), 옛 이름으로 이어져 있던 두 꼭짓점은 새 이름으로도 이어져 있고 이어져 있지 않던 두 꼭짓점은 새 이름으로도 이어져 있지 않게 합니다(조건 (ii)).

조건 (ii)는 "이면"이 아니라 "정확히 ~일 때"입니다. 변을 변으로 보내기만 하는 전단사는 변이 없던 곳에 변을 만들 수 있기 때문입니다. 다만 두 그래프의 변의 개수가 같으면, 변을 변으로 보내는 전단사는 저절로 변이 없는 곳도 지킵니다. 이것이 (2)이고, 동형사상을 확인할 때는 변을 하나씩 옮겨 보고 변의 개수를 세면 됩니다.

동형인 그래프는 이름표만 다르므로 꼭짓점과 변의 개수, 차수가 $k$인 꼭짓점의 개수처럼 이름에 기대지 않는 수가 모두 같습니다((1), (4)). 거꾸로 그런 수가 하나라도 다르면 두 그래프는 동형이 아닙니다. 그러나 그런 수가 모두 같아도 동형이 아닐 수 있어서(반례 '꼭짓점 6개, 차수가 모두 2 인 두 그래프'), 동형이 아님을 보일 때는 동형사상이 보존하는 성질 가운데 한쪽에만 있는 것을 찾습니다.

## 증명

:::idea
(1)은 조건 (ii)를 $e = \{u, v\}$에 쓴 것이고, (2)는 단사인 함수 $E \to E'$이 원소의 개수가 같으면 전사라는 것이다. (3)–(6)은 (1), (2)와 함수의 합성·역함수의 성질에서 나온다.
:::

:::hint
(2)의 "정확히"의 뒤 방향에서 $\{f(u), f(v)\} \in E'$이면 이 변이 어떤 $e \in E$의 상 $f(e)$인지 보고, $f$가 단사라는 것으로 $e = \{u, v\}$를 얻습니다.
:::

:::hint
(4)는 $u \in \Gamma_G(v)$와 $f(u) \in \Gamma_{G'}(f(v))$가 조건 (ii)에 의해 같다는 것과 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)입니다.
:::

:::proof
**먼저 쓰는 사실.** $f : V \to V'$이 단사이고 $X$, $Y$가 $V$의 부분집합이며 $f(X) = f(Y)$이면 $X = Y$이다. 실제로 $x \in X$이면 $f(x) \in f(X) = f(Y)$이므로 [[image-and-preimage|상과 역상]]의 1에 의해 $f(x) = f(y)$인 $y \in Y$가 있고, 단사이므로 $x = y \in Y$이다. 같은 논법으로 $Y \subseteq X$이다. 또 상의 정의에 의해 $f(\{u, v\}) = \{f(u), f(v)\}$이다.

**(1)의 증명.** $e \in E$이면 [[graph|그래프]]의 (1)의 (ii)에 의해 서로 다른 $u$, $v$로 $e = \{u, v\}$이고, 조건 (ii)에 의해 $f(e) = \{f(u), f(v)\} \in E'$이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $e$에 $f(e)$를 대응시키는 함수 $\varphi : E \to E'$이 있다. 먼저 쓰는 사실에 의해 $\varphi$는 단사이다. $\varphi$는 전사이다. $e' \in E'$이면 서로 다른 $u'$, $v'$으로 $e' = \{u', v'\}$이고 $u', v' \in V'$이다. [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $f^{-1} : V' \to V$가 있으므로 $u = f^{-1}(u')$, $v = f^{-1}(v')$로 두면 [[inverse-function|역관계와 역함수]]의 $f \circ f^{-1} = i_{V'}$에 의해 $f(u) = u'$, $f(v) = v'$이다. $\{f(u), f(v)\} = e' \in E'$이므로 조건 (ii)에 의해 $\{u, v\} \in E$이고 $\varphi(\{u, v\}) = e'$이다. $f : V \to V'$과 $\varphi$가 전단사이므로 [[number-of-elements-is-unique]]의 2에 의해 $|V| = |V'|$, $|E| = |E'|$이다. $E$, $E'$이 유한집합이라는 것은 그래프의 (2)의 (iv)이다.

**(2)의 증명.** $f$가 동형사상이면 (1)에 의해 두 조건이 성립한다. 거꾸로 모든 $e \in E$에서 $f(e) \in E'$이고 $|E| = |E'|$이라 하자. (1)의 증명에서처럼 함수 $\varphi : E \to E'$, $\varphi(e) = f(e)$가 있고 단사이다. [[image-of-finite-set|유한집합의 상]]의 2에 의해 $\varphi(E)$는 원소를 $|E| = |E'|$개 갖는 $E'$의 부분집합이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $\varphi(E) = E'$이다. 이제 $u, v \in V$라 하자. $\{u, v\} \in E$이면 가정에 의해 $\{f(u), f(v)\} = f(\{u, v\}) \in E'$이다. $\{f(u), f(v)\} \in E'$이면 $\varphi(E) = E'$이므로 $f(e) = \{f(u), f(v)\} = f(\{u, v\})$인 $e \in E$가 있고, 먼저 쓰는 사실에 의해 $e = \{u, v\}$이므로 $\{u, v\} \in E$이다. 따라서 조건 (ii)가 성립한다.

**(3)의 증명.** (i) $i_V$는 전단사이고 $\{i_V(u), i_V(v)\} = \{u, v\}$이다. (ii) [[finite-set]]의 (F3)에 의해 $f^{-1} : V' \to V$는 전단사이다. $u', v' \in V'$이고 $u = f^{-1}(u')$, $v = f^{-1}(v')$로 두면 $f(u) = u'$, $f(v) = v'$이므로, $f$의 조건 (ii)에 의해 $\{u, v\} \in E$인 것은 정확히 $\{u', v'\} \in E'$일 때이다. 곧 $\{f^{-1}(u'), f^{-1}(v')\} \in E$인 것은 정확히 $\{u', v'\} \in E'$일 때이다. (iii) [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3에 의해 $g \circ f$는 전단사이다. $u, v \in V$이면 $f$의 조건 (ii)에 의해 $\{u, v\} \in E$인 것은 정확히 $\{f(u), f(v)\} \in E'$일 때이고, $g$의 조건 (ii)에 의해 이것은 정확히 $\{g(f(u)), g(f(v))\} \in E''$일 때이다. [[function-composition|함수의 합성]]에 의해 $g(f(u)) = (g \circ f)(u)$이다. 마지막 문장은 (i)–(iii)에서 동형사상이 있다는 것을 읽은 것이다.

**(4)의 증명.** $u' \in f(\Gamma_G(v))$이면 $u' = f(u)$, $\{u, v\} \in E$인 $u$가 있고 조건 (ii)에 의해 $\{f(u), f(v)\} \in E'$이므로 $u' \in \Gamma_{G'}(f(v))$이다. 거꾸로 $u' \in \Gamma_{G'}(f(v))$이면 $u = f^{-1}(u')$로 두어 $f(u) = u'$이고 $\{f(u), f(v)\} \in E'$이므로 조건 (ii)에 의해 $\{u, v\} \in E$, 곧 $u \in \Gamma_G(v)$이고 $u' \in f(\Gamma_G(v))$이다. $f$는 $\Gamma_G(v)$ 위에서 단사이므로 유한집합의 상의 2와 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_{G'}(f(v)) = |\Gamma_{G'}(f(v))| = |\Gamma_G(v)| = \deg_G(v)$이다.

정수 $k$에 대하여 $D = \{v \in V : \deg_G(v) = k\}$, $D' = \{v' \in V' : \deg_{G'}(v') = k\}$로 두자. 방금 것에 의해 $f(D) \subseteq D'$이다. $v' \in D'$이면 $v = f^{-1}(v')$에서 $\deg_G(v) = \deg_{G'}(v') = k$이므로 $v \in D$이고 $v' = f(v) \in f(D)$이다. 따라서 $f(D) = D'$이고, 유한집합의 상의 2에 의해 $|D'| = |D|$이다.

**(5)의 증명.** $F = \{f(e) : e \in E\}$로 두자. $V$는 유한집합이므로 (F4)에 의해 $W$도 원소를 $|V|$개 갖는 유한집합이고, $V$의 원소 $v$에 대해 $f(v) \in W$이므로 $W$는 공집합이 아니다. $e \in E$이면 $e = \{u, v\}$($u \ne v$, $u, v \in V$)이고 $f(e) = \{f(u), f(v)\}$는 $W$의 부분집합이며, $f$가 단사이므로 $f(u) \ne f(v)$이어서 그래프의 (1)의 (i)에 의해 원소를 $2$개 갖는다. 따라서 $(W, F)$는 그래프이다. $f(e) \in F$가 모든 $e \in E$에서 성립하고, $e$에 $f(e)$를 대응시키는 함수 $E \to F$는 먼저 쓰는 사실에 의해 단사이며 $F$의 정의에 의해 전사이므로 $|E| = |F|$이다. (2)에 의해 $f$는 $G$에서 $(W, F)$로의 동형사상이다. $(W, F')$도 그래프이고 $f$가 $G$에서 그것으로의 동형사상이면 (1)에 의해 $F = \{f(e) : e \in E\} = F'$이다. $|V| = n$이면 전단사 $h : \{1, \dots, n\} \to V$가 있고 (F3)에 의해 $h^{-1} : V \to \{1, \dots, n\}$이 전단사이므로, 방금 것을 $f = h^{-1}$에 쓰면 된다.

**(6)의 증명.** $f : V \to V'$이 전단사이고 $u, v \in V$라 하자. 변이 없는 그래프에서는 $\{u, v\} \in \emptyset$도 $\{f(u), f(v)\} \in \emptyset$도 거짓이므로 조건 (ii)가 성립한다. 완전그래프에서는 $\{u, v\} \subseteq V$이므로 [[graph|그래프]]의 (1)의 (i)에 의해 $\{u, v\}$가 $V$ 위의 완전그래프의 변인 것은 정확히 $u \ne v$일 때이고, 같은 이유로 $\{f(u), f(v)\}$가 $V'$ 위의 완전그래프의 변인 것은 정확히 $f(u) \ne f(v)$일 때이다. $f$는 단사이므로 $u \ne v$인 것은 정확히 $f(u) \ne f(v)$일 때이다. 따라서 조건 (ii)가 성립한다.

마지막 문장. $|V| = n$이고 $G$가 $V$ 위의 완전그래프라 하자. (F2)에 의해 $\{1, \dots, n\}$도 원소를 $n$개 가지므로 (F5)에 의해 전단사 $V \to \{1, \dots, n\}$이 있고, 방금 것에 의해 이것은 $G$에서 $K_n$으로의 동형사상이다. 거꾸로 $G \cong K_n$이라 하고 $K_n$의 변 집합을 $E_n$이라 하자. (1)에 의해 $|V| = n$이고 $|E| = |E_n|$이다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $2|E_n| = n(n - 1)$이므로 $2|E| = |V|(|V| - 1)$이고, 같은 (5)의 등호 조건에 의해 $G$는 $V$ 위의 완전그래프이다.
:::

## 예시와 반례

:::example[삼각형에 꼭짓점 둘을 이어 붙인 두 그래프]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{2, 3\}, \{4, 5\}\}$인 $G$와 $V' = \{a, b, c, d, x\}$, $E' = \{\{a, x\}, \{b, x\}, \{c, x\}, \{a, b\}, \{c, d\}\}$인 $G'$을 봅시다($a, b, c, d, x$는 서로 다른 글자). 두 그래프는 꼭짓점 집합이 달라 같지 않습니다. 함수 $f$를
$$
\begin{gathered}
f(1) = x,\ f(2) = a,\ f(3) = b, \\
f(4) = c,\ f(5) = d
\end{gathered}
$$
로 정하면 $V$의 서로 다른 원소를 서로 다른 글자로 보내고 $V'$의 모든 원소가 값으로 나오므로 전단사입니다. 변을 하나씩 옮기면
$$
\begin{aligned}
f(\{1, 2\}) &= \{x, a\}, \\
f(\{1, 3\}) &= \{x, b\}, \\
f(\{1, 4\}) &= \{x, c\}, \\
f(\{2, 3\}) &= \{a, b\}, \\
f(\{4, 5\}) &= \{c, d\}
\end{aligned}
$$
으로 모두 $E'$의 원소이고, $E$와 $E'$은 둘 다 원소를 $5$개 가지므로 (2)에 의해 $f$는 동형사상이고 $G \cong G'$입니다. 조건 (ii)의 "정확히"를 쌍마다 확인하지 않아도 되는 것이 (2)입니다. (4)에 맞게 $\deg_G(1) = 3 = \deg_{G'}(x)$, $\deg_G(5) = 1 = \deg_{G'}(d)$입니다.
:::

:::counterexample[꼭짓점 6개, 차수가 모두 2 인 두 그래프]
$V = \{1, 2, 3, 4, 5, 6\}$ 위에서
$$
\begin{aligned}
E &= \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \\
&\qquad \{4, 5\}, \{5, 6\}, \{6, 1\}\}, \\
E' &= \{\{1, 2\}, \{2, 3\}, \{3, 1\}, \\
&\qquad \{4, 5\}, \{5, 6\}, \{6, 4\}\}
\end{aligned}
$$
로 두고 $G = (V, E)$, $G' = (V, E')$이라 합시다. 두 그래프 모두 변이 $6$개이고 모든 꼭짓점의 차수가 $2$이므로 (1)과 (4)가 말하는 수는 모두 같습니다. 그래도 두 그래프는 동형이 아닙니다. $G'$에서 꼭짓점 $1$의 두 이웃 $2$, $3$은 서로 인접합니다. 동형사상 $f : V \to V$가 $G'$에서 $G$로 있다면 (4)에 의해 $f(1)$의 이웃 집합은 $\{f(2), f(3)\}$이고 조건 (ii)에 의해 $\{f(2), f(3)\} \in E$입니다. 그런데 $G$에서 꼭짓점 $v$의 이웃 집합은 $2 \le v \le 5$이면 $\{v - 1, v + 1\}$, $v = 1$이면 $\{6, 2\}$, $v = 6$이면 $\{5, 1\}$이고, 이 여섯 집합의 두 수의 차는 $2$ 또는 $4$입니다. $E$의 변은 두 수의 차가 $1$ 또는 $5$이므로 어느 이웃 집합도 $E$의 원소가 아닙니다. 따라서 그런 $f$는 없습니다.
:::

## 확인 질문

:::check[$V = \{1, 2, 3, 4\}$ 위에서 변 집합이 $\{\{1, 2\}, \{3, 4\}\}$인 그래프와 $\{\{1, 2\}, \{2, 3\}\}$인 그래프는 동형인가?]
아닙니다. 꼭짓점과 변의 개수는 같지만, 앞의 그래프에서는 모든 꼭짓점의 차수가 $1$이고 뒤의 그래프에서는 꼭짓점 $4$의 차수가 $0$입니다. (4)에 의해 차수가 $0$인 꼭짓점의 개수가 $0$과 $1$로 다르므로 동형이 아닙니다.
:::

:::check[$K_3$에서 $K_3$으로 가는 동형사상은 몇 개인가?]
$6$개입니다. (6)에 의해 $\{1, 2, 3\}$에서 $\{1, 2, 3\}$으로의 전단사는 모두 동형사상이고, 동형사상은 정의에 의해 전단사이므로 동형사상 전체는 [[symmetric-group|대칭군]] $S_3$과 같은 집합입니다. [[order-of-symmetric-group|대칭군의 위수]]의 (6)에 의해 $|S_3| = 6$입니다.
:::
