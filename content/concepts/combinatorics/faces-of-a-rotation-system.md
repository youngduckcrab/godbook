---
title: 회전계의 면
title_en: Faces of a Rotation System
aliases: [면 치환, 면의 길이, 면의 개수, face permutation, face of a rotation system, faces of a combinatorial map]
kind: theorem
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 회전계 ρ에 대하여 다트 (u, w)를 ρ(w, u)로 보내는 치환의 궤도를 면이라 한다. 면을 따라가면 닫힌 걸음이 되고, 면의 길이는 2 이상이며 길이가 2인 것은 변 하나뿐인 연결 성분에서만 생긴다. 면의 길이를 모두 더하면 변의 개수의 2배이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, symmetric-group, power-in-a-group, orbits-of-a-permutation, transposition-changes-orbit-count, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph, bipartite-iff-no-odd-cycle, rotation-system]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Section Preview 의 investigation source/sec_gt-planar.ptx:34–61, 면의 문단 136–149, 소절 Non-planar Graphs 의 K_5 증명 558–591과 K_{3,3} 증명의 경계 셈 644–655, girth 문단 663–685, 오일러 공식의 스케치 392–469, 소절 Non-planar Graphs 의 investigation 480–517; 2.3 Additional Exercises 8번 (source/exercises/gt-planar.ptx:151–174), 12번 (233–263)"
    checked: original
    note: "출처는 평면 그래프를 변이 교차하지 않게 그린 그림이 평면을 나눈 영역을 면이라 하고, 바깥 영역도 면으로 센다(136–149). K_5 증명은 '면을 둘러싼 경계'를 세어 '각 변은 경계로 정확히 두 번 쓰인다'로 B = 2e 를 얻고(574–578), 이 항목의 (4)의 (i)이 이 셈에 해당한다. 같은 증명의 'Each face must be surrounded by at least 3 edges'(573)는 K_5 에서는 맞지만 그래프 일반에서는 거짓이다: 변 하나뿐인 그래프에는 길이 2인 면이 있다('변 하나뿐인 그래프의 길이 2인 면'). 이 항목은 (4)의 (iii)에서 원소가 정확히 2개인 연결 성분이 없다는 가정을 둔다. girth 문단의 'If some number of edges surround a face, then these edges form a cycle'(673–674)도 나무에서 거짓이다('경로 모양 그래프의 면 하나'의 면은 변 {1, 2}를 두 번 지난다). 출처의 각주(684)는 사이클이 없는 숲의 girth 를 무한대로 정의하고 그때는 gf ≤ 2e 가 성립하지 않는다고 적으며, 673–674 의 문장에 대해서는 따로 말하지 않는다. 같은 절의 investigation(480–517)은 K_3 의 면의 개수를 묻고('삼각형의 두 면'과 같은 대상), 오일러 공식의 스케치는 P_2 가 v = 2, e = 1, f = 1 이라 하며(467–468, '변 하나뿐인 그래프의 길이 2인 면'과 같은 그래프), 연습문제 8번의 풀이는 '모든 나무에서 f = 1'이라 쓴다(165. '경로 모양 그래프의 면 하나'와 확인 질문의 별 모양 그래프가 나무이다). 미리보기의 investigation(52–58)은 꼭짓점과 변의 개수가 같고 면의 개수가 다른 두 평면 그래프를 그려 보라고 한다. 예시 '다이아몬드 모양 그래프에서 면의 개수가 다른 두 회전계'는 같은 그래프의 두 회전계에서 면의 개수가 3 과 1 로 다른 예이고, 면이 1 인 쪽은 평면 회전계가 아니다. 연습문제 12번의 풀이(243–245)도 'each face is bounded by at least three edges'로 3f ≤ 2e 를 모든 평면 그래프에 쓰는데, 변 하나뿐인 그래프(f = 1, e = 1)와 꼭짓점 하나뿐인 그래프(f = 1, e = 0)에서 이 부등식은 거짓이다. 면을 다트의 치환의 궤도로 정의하는 것은 출처에 없다(검색어 'rotation', 'dart', 'permutation', 'orbit' 을 2.3절 원본과 그 연습문제·연습 파일에서 찾아 0건)."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Theorem 5.10.2 의 증명과 Lemma 5.10.3 과 그 증명 (p.127)"
    checked: original
    note: "출처는 연결 평면 그래프에서 영역에 닿는 변을 세되 '같은 영역이 변의 양쪽에 있으면 그 변을 두 번 센다'고 하여 영역마다 센 수의 합이 2m 이라 하고, n ≥ 3 이면 모든 영역이 3개 이상의 변으로 둘러싸인다고 한다. 이 항목의 (4)의 (i)과 (3)의 (iii)이 각각 이 두 문장에 해당하며, 다트로 세면 '두 번 센다'가 변의 두 다트가 된다. Theorem 5.10.2(오일러 공식)의 증명은 나무가 평면을 영역 하나로 나눈다고 쓴다('경로 모양 그래프의 면 하나'의 그래프가 나무이다). 출처는 그림의 영역으로 말하고 다트나 치환을 쓰지 않는다(5.10절에서 'permutation', 'orbit', 'walk' 0건)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 다트, 꼬리, 머리, 다트의 변, 뒤집은 다트, $D_G$, $D_G(v)$, 고립된 꼭짓점과 $I_G$, 회전계는 [[rotation-system|다트와 회전계]]의 것이다. 대칭군 $S_D$와 그 곱(합성)은 [[symmetric-group|대칭군]], 거듭제곱은 [[power-in-a-group|군의 거듭제곱]], 궤도 $O_\varphi(d)$는 [[orbits-of-a-permutation|치환의 궤도]], 궤도 전체의 집합 $\operatorname{Orb}(\varphi)$는 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 것이다. 걸음, 길이, 지나는 꼭짓점과 지나는 변은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 닫힌 걸음은 [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 것이며, 이어져 있다, $[v]_G$, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $G = (V, E)$는 그래프이고 $\rho$는 $G$의 회전계이다.

**면 치환.** 함수 $\varphi_\rho : D_G \to D_G$를
$$
\varphi_\rho(u, w) = \rho(w, u) \qquad ((u, w) \in D_G)
$$
로 정하고 $\rho$의 **면 치환**(face permutation)이라 한다. 다트 $(u, w)$를 뒤집은 다트 $(w, u)$는 $D_G$의 원소이므로 이 값이 정해진다.

**면.** 아래 (1)에 의해 $\varphi_\rho \in S_{D_G}$이다. $\varphi_\rho$의 궤도, 곧 $\operatorname{Orb}(\varphi_\rho)$의 원소를 $(G, \rho)$의 **면**(face)이라 하고, 면 $O$의 원소의 개수 $|O|$를 $O$의 **길이**라 한다. 면은 다트의 집합이다.

**면의 개수.** 정수
$$
F(G, \rho) = |\operatorname{Orb}(\varphi_\rho)| + |I_G|
$$
를 $(G, \rho)$의 **면의 개수**라 한다. 고립된 꼭짓점은 다트를 갖지 않아 어느 면에도 들어 있지 않지만, 이 수에서는 고립된 꼭짓점 하나마다 $1$을 더한다.

다음이 성립한다.

1. (면 치환)
   - (i) $\varphi_\rho \in S_{D_G}$이다. $d \in D_G$이고 $\rho^{-1}(d) = (x, y)$이면 $\varphi_\rho^{-1}(d) = (y, x)$이다.
   - (ii) $d \in D_G$이면 $\varphi_\rho(d)$의 꼬리는 $d$의 머리이다.
   - (iii) 모든 $d \in D_G$에서 $\varphi_\rho(d) \ne d$이다.
   - (iv) $E = \emptyset$이면 $\varphi_\rho = i_\emptyset$이고 $\operatorname{Orb}(\varphi_\rho) = \emptyset$이며 $I_G = V$이고 $F(G, \rho) = |V|$이다.
2. (면을 따라 도는 닫힌 걸음) $O$가 면이고 $d \in O$이며 $k = |O|$라 하자. $0$ 이상인 정수 $i$에 대하여 $d_i = \varphi_\rho^i(d)$로 둔다.
   - (i) $k$는 $2$ 이상인 정수이고, $d_0, d_1, \dots, d_{k-1}$은 서로 다르며 $O = \{d_i : 0 \le i \le k - 1\}$이고 $d_k = d_0$이다.
   - (ii) $0 \le i \le k$인 정수 $i$에서의 값이 $d_i$의 꼬리인 함수 $w : \{0, \dots, k\} \to V$는 $G$의 길이 $k$인 닫힌 걸음이다. $1 \le i \le k$이면 $d_{i-1} = (w(i - 1), w(i))$이고, $w$가 지나는 변 $\{w(i - 1), w(i)\}$는 $d_{i-1}$의 변이다. 따라서 $w$가 지나는 변 전체의 집합은 $O$의 다트의 변 전체의 집합이다.
   - (iii) $C = [d\text{의 꼬리}]_G$라 하면 $O$의 모든 다트의 꼬리와 머리는 $C$에 있고, $O$의 모든 다트 $d'$에서 $[d'\text{의 꼬리}]_G = C$이다. 곧 이 연결 성분은 $O$에서 하나로 정해진다.
3. (짧은 면) $O$가 면이고 $d = (u, w) \in O$라 하자.
   - (i) $|O| \ge 2$이다.
   - (ii) $|O| = 2$인 것은 정확히 $\deg_G(u) = \deg_G(w) = 1$일 때이다. 이때 $O = \{(u, w), (w, u)\}$이고 $[u]_G = \{u, w\}$이다.
   - (iii) 연결 성분 $[u]_G$가 원소를 $3$개 이상 가지면 $|O| \ge 3$이다.
4. (면의 길이의 합)
   - (i) 다음이 성립한다.
     $$
     \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = |D_G| = 2|E|
     $$
   - (ii) $|\operatorname{Orb}(\varphi_\rho)| \le |E|$이다.
   - (iii) $G$에 원소를 정확히 $2$개 갖는 연결 성분이 없으면 $3\,|\operatorname{Orb}(\varphi_\rho)| \le 2|E|$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓰고, [[real-number-arithmetic]]의 (K7)과 [[order-properties-of-reals|부등식의 기본 성질]]의 (10)에 의해 원소의 개수를 합의 항으로 쓰고 합의 부등식을 정수의 부등식으로 읽는다.
:::

:::english
Graphs, vertices, edges and $\Gamma_G(v)$ are as in the entry on graphs, and $\deg_G(v)$ is the degree. Darts, tails, heads, the edge of a dart, reversed darts, $D_G$, $D_G(v)$, isolated vertices and $I_G$, and rotation systems are as in the entry on darts and rotation systems. The symmetric group $S_D$ with composition, powers, orbits $O_\varphi(d)$ and the set of orbits $\operatorname{Orb}(\varphi)$ are as before. Walks, their length, the vertices and edges a walk passes through, closed walks, being connected, $[v]_G$ and $\mathcal{C}_G$ are as in the entries on walks, odd cycles and components, and $\sum_{x \in A}$ is the sum over a finite set. Below, $G = (V, E)$ is a graph and $\rho$ is a rotation system of $G$.

**Face permutation.** Define $\varphi_\rho : D_G \to D_G$ by
$$
\varphi_\rho(u, w) = \rho(w, u) \qquad ((u, w) \in D_G)
$$
and call it the **face permutation** of $\rho$. The value is defined because the reversed dart $(w, u)$ of $(u, w)$ belongs to $D_G$.

**Faces.** By (1) below, $\varphi_\rho \in S_{D_G}$. The orbits of $\varphi_\rho$, that is, the elements of $\operatorname{Orb}(\varphi_\rho)$, are called the **faces** of $(G, \rho)$, and the number of elements $|O|$ of a face $O$ is called the **length** of $O$. A face is a set of darts.

**Number of faces.** The integer
$$
F(G, \rho) = |\operatorname{Orb}(\varphi_\rho)| + |I_G|
$$
is called the **number of faces** of $(G, \rho)$. An isolated vertex has no darts and lies in no face, but this number adds $1$ for each isolated vertex.

The following hold.

1. (Face permutation)
   - (i) $\varphi_\rho \in S_{D_G}$. If $d \in D_G$ and $\rho^{-1}(d) = (x, y)$, then $\varphi_\rho^{-1}(d) = (y, x)$.
   - (ii) If $d \in D_G$, then the tail of $\varphi_\rho(d)$ is the head of $d$.
   - (iii) $\varphi_\rho(d) \ne d$ for every $d \in D_G$.
   - (iv) If $E = \emptyset$, then $\varphi_\rho = i_\emptyset$, $\operatorname{Orb}(\varphi_\rho) = \emptyset$, $I_G = V$ and $F(G, \rho) = |V|$.
2. (The closed walk around a face) Let $O$ be a face, $d \in O$ and $k = |O|$. For integers $i \ge 0$ put $d_i = \varphi_\rho^i(d)$.
   - (i) $k$ is an integer at least $2$, the darts $d_0, d_1, \dots, d_{k-1}$ are distinct, $O = \{d_i : 0 \le i \le k - 1\}$, and $d_k = d_0$.
   - (ii) The function $w : \{0, \dots, k\} \to V$ whose value at an integer $i$ with $0 \le i \le k$ is the tail of $d_i$ is a closed walk of length $k$ in $G$. For $1 \le i \le k$ we have $d_{i-1} = (w(i - 1), w(i))$, and the edge $\{w(i - 1), w(i)\}$ that $w$ passes through is the edge of $d_{i-1}$. Hence the set of edges that $w$ passes through is the set of edges of the darts in $O$.
   - (iii) Let $C = [\text{tail of } d]_G$. Then the tails and heads of all darts in $O$ lie in $C$, and $[\text{tail of } d']_G = C$ for every dart $d'$ in $O$; that is, this component is determined by $O$.
3. (Short faces) Let $O$ be a face and $d = (u, w) \in O$.
   - (i) $|O| \ge 2$.
   - (ii) $|O| = 2$ exactly when $\deg_G(u) = \deg_G(w) = 1$. In that case $O = \{(u, w), (w, u)\}$ and $[u]_G = \{u, w\}$.
   - (iii) If the component $[u]_G$ has at least $3$ elements, then $|O| \ge 3$.
4. (Sum of the lengths of the faces)
   - (i) The following holds.
     $$
     \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = |D_G| = 2|E|
     $$
   - (ii) $|\operatorname{Orb}(\varphi_\rho)| \le |E|$.
   - (iii) If $G$ has no component with exactly $2$ elements, then $3\,|\operatorname{Orb}(\varphi_\rho)| \le 2|E|$.

The proof uses, for the arithmetic and order of integers, (Z1), (Z3), the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the entries on primes and the well-ordering principle, the fact that sums of integers are integers, and (K7) together with (10) of the entry on properties of inequalities to use numbers of elements as terms of a sum and to read inequalities between sums as inequalities between integers.
:::

## 직관

회전계를 평면 위의 그림에서 읽었다고 생각해 봅시다. 변 $\{u, w\}$를 $u$에서 $w$로 따라가다가 $w$에 도착하면, 들어온 변 $(w, u)$에서 $w$ 둘레를 돌아 다음 변 $\rho(w, u)$로 빠져나갑니다. 이렇게 "도착하면 다음 변으로 꺾는다"를 되풀이하면 한 영역의 가장자리를 따라 한 바퀴 돌게 됩니다. 면 치환 $\varphi_\rho$가 이 한 걸음이고, 한 바퀴 동안 지나는 다트 전체가 면입니다. 면은 그림 없이 치환의 궤도로만 정의되며, 그림의 영역과 어떻게 대응하는지는 강의 "조르당 곡선 정리와 평면의 위상"에서 증명합니다.

(2)는 "한 바퀴 돈다"를 정확히 말한 것입니다. 한 걸음마다 다트의 머리가 다음 다트의 꼬리가 되므로((1)의 (ii)) 꼬리들을 차례로 적으면 걸음이 되고, 궤도를 다 돌면 처음 다트로 돌아오므로 닫힌 걸음입니다.

면의 가장자리에는 같은 변이 두 번 나올 수 있습니다. 나무를 그리면 영역이 하나뿐이고 그 가장자리는 모든 변을 양쪽에서 한 번씩 지납니다. 그래서 면이 사이클이라고 할 수는 없고, 면의 길이도 변의 개수가 아니라 다트의 개수로 셉니다. 다트로 세면 변마다 다트가 둘이므로 모든 면의 길이를 더하면 정확히 $2|E|$가 됩니다((4)의 (i)). 영역마다 둘레의 변을 세면 변 하나가 양쪽 영역에서 한 번씩, 모두 두 번 세어진다는 셈을 그림 없이 한 것입니다.

$F(G, \rho)$에서 고립된 꼭짓점마다 $1$을 더하는 것은, 연결 성분을 하나씩 따로 그렸을 때 꼭짓점 하나만 있는 그림에도 영역이 하나 있기 때문입니다. 이 수는 연결 성분마다 센 면을 모두 더한 것이고, 연결되지 않은 그래프를 한 장에 그린 그림의 영역의 개수와는 다를 수 있습니다.

## 증명

:::idea
(1)은 회전계가 꼬리를 지킨다는 것에서 바로 나온다. 특히 $\varphi_\rho(d)$의 꼬리는 $d$의 머리이고 머리는 꼬리와 다르므로 고정점이 없다. (2)는 궤도의 모양에서 원소를 차례로 적고, 그 꼬리를 늘어놓는다. (3)은 길이 $2$인 면을 직접 풀고, (4)는 다트를 면으로 나누어 센다.
:::

:::hint
(3)의 (ii)에서 $O = \{d, \varphi_\rho(d)\}$이고 $\varphi_\rho(\varphi_\rho(d)) = d$입니다. 두 다트의 꼬리와 머리를 (1)의 (ii)로 맞추면 $\varphi_\rho(d)$는 무엇이어야 하나요?
:::

:::proof
**(1)** (i) 먼저 $\varphi_\rho$가 [[injective-surjective-bijective|단사이고 전사]]임을 보인다. $\varphi_\rho(u, w) = \varphi_\rho(u', w')$이면 $\rho(w, u) = \rho(w', u')$이고 $\rho$가 단사이므로 $(w, u) = (w', u')$, 곧 [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 $w = w'$, $u = u'$이다. 따라서 $(u, w) = (u', w')$이다. $d \in D_G$이면 $\rho^{-1} \in S_{D_G}$([[symmetric-group|대칭군]]의 (1))이므로 $\rho^{-1}(d) = (x, y)$인 $(x, y) \in D_G$가 있고, [[rotation-system|다트와 회전계]]의 (1)의 (i)에 의해 $(y, x) \in D_G$이다. 그러면 $\varphi_\rho(y, x) = \rho(x, y) = \rho(\rho^{-1}(d)) = d$이다([[inverse-function|역함수]]의 $\rho \circ \rho^{-1} = i_{D_G}$). 따라서 $\varphi_\rho$는 전사이고 $\varphi_\rho \in S_{D_G}$이다. 또 $\varphi_\rho(y, x) = d$의 양변에 $\varphi_\rho^{-1}$을 적용하면 $\varphi_\rho^{-1}(d) = (y, x)$이다.

(ii) $d = (u, w)$이면 $\varphi_\rho(d) = \rho(w, u)$이고, 다트와 회전계의 (2)에 의해 $\rho(w, u)$의 꼬리는 $(w, u)$의 꼬리 $w$, 곧 $d$의 머리이다.

(iii) $d = (u, w)$이면 다트와 회전계의 (1)의 (i)에 의해 $u \ne w$이다. (ii)에 의해 $\varphi_\rho(d)$의 꼬리는 $w$이고 $d$의 꼬리는 $u$이므로 두 다트는 다르다.

(iv) $E = \emptyset$이면 다트와 회전계의 (3)에 의해 $D_G = \emptyset$이고, 대칭군의 (2)에 의해 $S_\emptyset = \{i_\emptyset\}$이므로 $\varphi_\rho = i_\emptyset$이다. $\operatorname{Orb}(\varphi_\rho) = \{O_{\varphi_\rho}(x) : x \in \emptyset\} = \emptyset$이다. 모든 $v \in V$에서 $\Gamma_G(v)$의 원소 $x$는 $\{v, x\} \in E$를 만족해야 하므로 $\Gamma_G(v) = \emptyset$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = 0$이다. 따라서 $I_G = V$이고 $F(G, \rho) = 0 + |V| = |V|$이다.

**(2)** (i) $O$는 $\varphi_\rho$의 궤도이고 $d \in O$이므로 [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $O = O_{\varphi_\rho}(d)$이다. 다트와 회전계의 (1)의 (i)에 의해 $D_G$는 유한집합이므로 같은 항목의 (5)에 의해 $O$는 유한집합이고, (6)에 의해 $k$는 자연수이며 $d_0, \dots, d_{k-1}$은 서로 다르고 $O = \{d_i : 0 \le i \le k - 1\}$이며 $d_k = \varphi_\rho^k(d) = d = d_0$이다. $k = 1$이면 $O = \{d\}$이므로 치환의 궤도의 (4)에 의해 $\varphi_\rho(d) = d$가 되어 (1)의 (iii)에 어긋난다. 따라서 $k \ne 1$이고, $k \ge 1$이므로 (Z5)와 (Z1)에 의해 $k \ge 2$이다.

(ii) $1 \le i \le k$이면 [[power-in-a-group|군의 거듭제곱]]의 (2)에 의해 $d_i = \varphi_\rho(d_{i-1})$이므로, (1)의 (ii)에 의해 $d_i$의 꼬리 $w(i)$는 $d_{i-1}$의 머리이다. $d_{i-1}$의 꼬리는 $w(i - 1)$이므로 $d_{i-1} = (w(i - 1), w(i))$이다. $d_{i-1} \in D_G$이므로 $\{w(i - 1), w(i)\} \in E$이고 이 변은 $d_{i-1}$의 변이다. 따라서 $w$는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 뜻으로 길이 $k$인 걸음이고, $d_k = d_0$이므로 $w(k) = w(0)$, 곧 [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 뜻으로 닫힌 걸음이다. $w$가 지나는 변 전체는 $\{d_{i-1}\text{의 변} : 1 \le i \le k\} = \{d_j\text{의 변} : 0 \le j \le k - 1\}$이고, (i)에 의해 이것은 $O$의 다트의 변 전체이다.

(iii) $0 \le i \le k$이면 그래프의 걸음과 경로의 (2)의 (iii)에 의해 $w$의 $0$부터 $i$까지의 부분은 $w(0)$에서 $w(i)$로 가는 걸음이므로 $w(0)$과 $w(i)$는 $G$에서 이어져 있고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (2)에 의해 $w(i) \in [w(0)]_G = C$이며 $[w(i)]_G = C$이다. (i)에 의해 $O$의 다트는 어떤 $0 \le j \le k - 1$에서 $d_j = (w(j), w(j + 1))$이므로 그 꼬리 $w(j)$와 머리 $w(j + 1)$은 $C$에 있고, 그 꼬리의 연결 성분 $[w(j)]_G$는 $C$이다.

**(3)** (i) (2)의 (i)이다.

(ii) $|O| = 2$라 하자. (2)의 (i)에서 $k = 2$로 두면 $d_1 = \varphi_\rho(d)$이고 $\varphi_\rho(d_1) = d_2 = d$이다. (1)의 (ii)에 의해 $d_1$의 꼬리는 $d$의 머리 $w$이고, $d = \varphi_\rho(d_1)$의 꼬리 $u$는 $d_1$의 머리이다. 따라서 $d_1 = (w, u)$이다. 그러면 $\rho(w, u) = \varphi_\rho(u, w) = d_1 = (w, u)$이고 $\rho(u, w) = \varphi_\rho(w, u) = d = (u, w)$이므로, 다트와 회전계의 (4)의 (i)에 의해 $\deg_G(w) = 1$이고 $\deg_G(u) = 1$이다.

거꾸로 $\deg_G(u) = \deg_G(w) = 1$이라 하자. 다트와 회전계의 (4)의 (i)에 의해 $\rho$는 $(u, w)$와 $(w, u)$를 고정하므로 $\varphi_\rho(u, w) = \rho(w, u) = (w, u)$이고 $\varphi_\rho(w, u) = \rho(u, w) = (u, w)$이다. 따라서 $\varphi_\rho^2(d) = d$이고, (1)의 (iii)에 의해 $\varphi_\rho(d) \ne d$이다. 치환의 궤도의 (6)의 (i)에 의해 $|O|$는 $\varphi_\rho^n(d) = d$인 자연수 $n$ 가운데 가장 작은 것이므로 $|O| \le 2$이고 $|O| \ne 1$이다. (Z1), (Z5)에 의해 $|O| = 2$이다.

이때 (2)의 (i)에 의해 $O = \{d_0, d_1\} = \{(u, w), (w, u)\}$이다. 또 차수와 악수 보조정리의 (1)에 의해 $\Gamma_G(u)$는 원소를 $\deg_G(u) = 1$개 갖고 $w$를 원소로 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\Gamma_G(u) = \{w\}$이며, 같은 논법으로 $\Gamma_G(w) = \{u\}$이다. 따라서 $S = \{u, w\}$는 공집합이 아니고 모든 $v \in S$에서 $\Gamma_G(v) \subseteq S$이므로, 연결 그래프와 그래프의 연결 성분의 (4)의 (i)에 의해 $[u]_G \subseteq S$이다. 거꾸로 $u \in [u]_G$이고, $\{u, w\} \in E$이므로 그래프의 걸음과 경로의 (1)의 (iii)에 의해 $u$와 $w$는 이어져 있어 $w \in [u]_G$이다. 따라서 $[u]_G = \{u, w\}$이다.

(iii) (i)에 의해 $|O| \ge 2$이다. $|O| = 2$이면 (ii)에 의해 $[u]_G = \{u, w\}$이고, $u \ne w$이므로 이 집합은 원소를 $2$개 가져 가정에 어긋난다. 따라서 $|O| \ne 2$이고 (Z5)와 (Z1)에 의해 $|O| \ge 3$이다.

**(4)** (i) $d$에 $O_{\varphi_\rho}(d)$를 대응시키는 함수 $p : D_G \to \operatorname{Orb}(\varphi_\rho)$를 생각한다. $O \in \operatorname{Orb}(\varphi_\rho)$이면 치환의 궤도의 (2)에 의해 $d \in O$인 것은 정확히 $O_{\varphi_\rho}(d) = O$일 때이므로 $\{d \in D_G : p(d) = O\} = O$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)와 (6), 그리고 다트와 회전계의 (1)의 (iv)에 의해
$$
\begin{aligned}
|D_G| &= \sum_{d \in D_G} 1 = \sum_{O \in \operatorname{Orb}(\varphi_\rho)} \sum_{d \in O} 1 \\
&= \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = 2|E|
\end{aligned}
$$
이다.

(ii) (3)의 (i)에 의해 모든 면 $O$에서 $2 \le |O|$이므로, 유한집합 위의 합의 (4)의 (iv)와 (ii), 그리고 (i)에 의해
$$
\begin{aligned}
2\,|\operatorname{Orb}(\varphi_\rho)| &= \sum_{O \in \operatorname{Orb}(\varphi_\rho)} 2 \\
&\le \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = 2|E|
\end{aligned}
$$
이다. 양쪽은 정수이므로 [[order-properties-of-reals|부등식의 기본 성질]]의 (10)에 의해 이것은 정수의 부등식이다. $|E| < |\operatorname{Orb}(\varphi_\rho)|$라 하면 (Z1)에 의해 $|E| + 1 \le |\operatorname{Orb}(\varphi_\rho)|$이고, (Z3)과 (Z6)에 의해 $2|E| + 2 \le 2\,|\operatorname{Orb}(\varphi_\rho)| \le 2|E|$에서 $2|E| + 2 \le 2|E|$이어서 (Z7)에 의해 $2 \le 0$이 되어 $0 < 2$와 (L1)에 어긋난다. 따라서 (Z5)에 의해 $|\operatorname{Orb}(\varphi_\rho)| \le |E|$이다.

(iii) $O$가 면이면 $O = O_{\varphi_\rho}(x)$인 $x$가 있고 $x \in O$이다. $x = (u, w)$로 두면 $w \in \Gamma_G(u)$이므로 연결 그래프와 그래프의 연결 성분의 (3)의 (i)에 의해 $u$, $w$는 $[u]_G$의 원소이고, 다트와 회전계의 (1)의 (i)에 의해 $u \ne w$이므로 $\{u, w\}$는 원소를 $2$개 가지며, 유한집합의 부분집합의 (1)에 의해 $|[u]_G| \ge |\{u, w\}| = 2$이다. 가정에 의해 $|[u]_G| \ne 2$이므로 (Z5)와 (Z1)에 의해 $|[u]_G| \ge 3$이고, (3)의 (iii)에 의해 $|O| \ge 3$이다. (ii)와 같이 더하면
$$
\begin{aligned}
3\,|\operatorname{Orb}(\varphi_\rho)| &= \sum_{O \in \operatorname{Orb}(\varphi_\rho)} 3 \\
&\le \sum_{O \in \operatorname{Orb}(\varphi_\rho)} |O| = 2|E|
\end{aligned}
$$
이고, (ii)에서처럼 부등식의 기본 성질의 (10)에 의해 이것은 정수의 부등식이다.
:::

## 예시와 반례

:::example[삼각형의 두 면]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}\}$이라 합시다. 모든 꼭짓점의 차수가 $2$이므로 [[rotation-system|다트와 회전계]]의 (4)에 의해 회전계 $\rho$는 하나뿐이고 꼭짓점마다 두 다트를 맞바꿉니다. 면 치환을 따라가면
$$
\begin{aligned}
\varphi_\rho(1, 2) &= \rho(2, 1) = (2, 3), \\
\varphi_\rho(2, 3) &= \rho(3, 2) = (3, 1), \\
\varphi_\rho(3, 1) &= \rho(1, 3) = (1, 2)
\end{aligned}
$$
이므로 $\{(1, 2), (2, 3), (3, 1)\}$이 면이고, 같은 계산으로 $\{(2, 1), (1, 3), (3, 2)\}$도 면입니다. 면은 이 둘이고 길이의 합은 $6 = 2|E|$입니다((4)의 (i)). 고립된 꼭짓점이 없으므로 $F(G, \rho) = 2$입니다.
:::

:::example[경로 모양 그래프의 면 하나]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$이라 합시다. 모든 꼭짓점의 차수가 $2$ 이하이므로 다트와 회전계의 (4)에 의해 회전계는 하나뿐이고 $(1, 2)$, $(3, 2)$를 고정하며 $(2, 1)$과 $(2, 3)$을 맞바꿉니다. 그러면
$$
\begin{aligned}
&(1, 2) \to (2, 3) \to (3, 2) \\
&\quad \to (2, 1) \to (1, 2)
\end{aligned}
$$
로 돌아오므로(화살표는 $\varphi_\rho$를 한 번 적용한 것) 면은 네 다트 전체 하나뿐이고 $F(G, \rho) = 1$입니다. (2)의 닫힌 걸음은 $1, 2, 3, 2, 1$이고 변 $\{1, 2\}$와 $\{2, 3\}$을 각각 두 번 지납니다. 이 면의 다트의 변들은 사이클을 이루지 않습니다.
:::

:::example[다이아몬드 모양 그래프에서 면의 개수가 다른 두 회전계]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{1, 3\}, \{2, 3\}, \{2, 4\}, \{3, 4\}\}$라 합시다. 꼭짓점 $1$, $4$는 차수가 $2$이므로 회전계는 거기서 두 다트를 맞바꿉니다. 꼭짓점 $2$에서는 $(2, 1) \to (2, 3) \to (2, 4) \to (2, 1)$로 돌린다고 정합니다(화살표는 $\rho$). 꼭짓점 $3$에서 $(3, 1) \to (3, 4) \to (3, 2) \to (3, 1)$로 돌리면 면은
$$
\begin{gathered}
\{(1, 2), (2, 3), (3, 1)\}, \\
\{(1, 3), (3, 4), (4, 2), (2, 1)\}, \\
\{(2, 4), (4, 3), (3, 2)\}
\end{gathered}
$$
의 셋이고 $F(G, \rho) = 3$입니다. 꼭짓점 $3$에서 거꾸로 $(3, 1) \to (3, 2) \to (3, 4) \to (3, 1)$로 돌리면, $(1, 2)$에서 시작한 면 치환이
$$
\begin{aligned}
&(1, 2),\ (2, 3),\ (3, 4),\ (4, 2),\ (2, 1), \\
&(1, 3),\ (3, 2),\ (2, 4),\ (4, 3),\ (3, 1)
\end{aligned}
$$
을 차례로 지난 뒤 $(1, 2)$로 돌아오므로 열 개의 다트 전체가 면 하나이고 $F(G, \rho) = 1$입니다. 같은 그래프라도 회전계에 따라 면의 개수가 다릅니다. 앞의 회전계에서는 $|V| - |E| + F(G, \rho) = 4 - 5 + 3 = 2$이고, 뒤의 회전계에서는 $4 - 5 + 1 = 0$입니다.
:::

:::counterexample[변 하나뿐인 그래프의 길이 2인 면]
$V = \{1, 2\}$, $E = \{\{1, 2\}\}$이면 회전계는 두 다트를 고정하는 것 하나이고, $\varphi_\rho(1, 2) = \rho(2, 1) = (2, 1)$, $\varphi_\rho(2, 1) = (1, 2)$이므로 면은 $\{(1, 2), (2, 1)\}$ 하나이며 길이가 $2$입니다. (3)의 (ii)의 경우입니다. 여기서 $3\,|\operatorname{Orb}(\varphi_\rho)| = 3 > 2 = 2|E|$이므로 (4)의 (iii)의 부등식은 성립하지 않습니다. 원소가 정확히 $2$개인 연결 성분이 없다는 가정을 빼면 (4)의 (iii)은 거짓입니다.
:::

## 확인 질문

:::check[변이 없는 그래프의 면과 면의 개수는 무엇인가?]
(1)의 (iv)에 의해 다트가 없으므로 면이 하나도 없고, 모든 꼭짓점이 고립된 꼭짓점이므로 $F(G, \rho) = |V|$입니다. 예를 들어 꼭짓점이 하나인 그래프에서는 $F(G, \rho) = 1$이고 $|V| - |E| + F(G, \rho) = 1 - 0 + 1 = 2$입니다.
:::

:::check[$V = \{0, 1, 2, 3\}$, $E = \{\{0, 1\}, \{0, 2\}, \{0, 3\}\}$인 그래프에서 회전계가 $(0, 1) \to (0, 2) \to (0, 3) \to (0, 1)$로 돌릴 때 면은 무엇인가?]
$(1, 0)$, $(2, 0)$, $(3, 0)$은 $\rho$가 고정하므로 $\varphi_\rho(0, j) = \rho(j, 0) = (j, 0)$이고, $\varphi_\rho(1, 0) = \rho(0, 1) = (0, 2)$, $\varphi_\rho(2, 0) = (0, 3)$, $\varphi_\rho(3, 0) = (0, 1)$입니다. 따라서
$$
\begin{aligned}
&(0, 1) \to (1, 0) \to (0, 2) \\
&\quad \to (2, 0) \to (0, 3) \to (3, 0)
\end{aligned}
$$
을 지나 $(0, 1)$로 돌아오므로 여섯 다트 전체가 면 하나이고 $F(G, \rho) = 1$입니다. 길이 $6 = 2|E|$입니다.
:::
