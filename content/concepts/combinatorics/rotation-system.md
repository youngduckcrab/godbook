---
title: 다트와 회전계
title_en: Darts and Rotation Systems
aliases: [회전계, 다트, 고립된 꼭짓점, 다트의 꼬리와 머리, rotation system, dart, isolated vertex, combinatorial map]
kind: theorem
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 그래프의 변마다 두 방향을 붙인 순서쌍을 다트라 하고, 다트 전체의 치환 가운데 꼭짓점마다 그 꼭짓점에서 나가는 다트 전체가 궤도 하나를 이루는 것을 회전계라 한다. 다트는 변의 개수의 2배이고, 모든 그래프에 회전계가 있으며, 차수가 1이나 2인 꼭짓점에서는 회전계가 하나로 정해진다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, partition, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, sum-over-a-finite-set, symmetric-group, power-in-a-group, orbits-of-a-permutation, cycle-permutation, transposition-changes-orbit-count, first-return-permutation, graph, degree-and-handshake-lemma]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Section Preview 의 investigation, source/sec_gt-planar.ptx:34–61, 평면 그래프의 정의 문단 62–68, 면의 문단 136–149"
    checked: original
    note: "출처는 평면 그래프를 '변이 서로 만나지 않게 그릴 수 있는 그래프'로 정의하고(62–68), 그렇게 그린 그림이 평면을 나눈 영역을 면이라 한다(136–149). 같은 절의 미리보기(37–41)는 연결 그래프에 대해서만 이 정의를 말한다. 출처의 정의는 그림과 평면의 영역에 기대고, 다트와 회전계는 출처에 없다(검색어 'rotation', 'dart', 'half-edge', 'cyclic order' 를 2.3절 원본과 그 연습문제·연습 파일에서 찾아 0건). 이 항목은 그림 대신 꼭짓점마다 나가는 다트의 순환 순서로 같은 정보를 적는 정의를 이 사이트가 세운 것이다. 회전계와 평면 위의 그림의 관계는 강의 '조르당 곡선 정리와 평면의 위상'에서 증명한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Definition 5.10.1 (p.126)"
    checked: original
    note: "출처는 그래프가 '변이 교차하지 않게 평면에 그림으로 나타낼 수 있으면' 평면 그래프라 정의한다. 다트와 회전계라는 낱말은 책 전체에 없다(검색어 'rotation' 17줄 20건은 모두 6장의 대칭 회전, 'dart' 0건, 'half-edge' 0건)."
status: reviewed
updated: 2027-01-01
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 평면성은 회전계로 정의하고 이 강의에서는 그림과의 동치를 증명하지 않는다"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 순서쌍과 곱집합 $V \times V$는 [[cartesian-product|곱집합]], 대칭군 $S_D$와 그 곱(합성)은 [[symmetric-group|대칭군]], 거듭제곱 $\rho^n$은 [[power-in-a-group|군의 거듭제곱]], 궤도 $O_\rho(d)$는 [[orbits-of-a-permutation|치환의 궤도]], 순환치환은 [[cycle-permutation|순환치환]], 처음 돌아오는 치환 $\gamma_{\downarrow B}$는 [[first-return-permutation|처음 돌아오는 치환]]의 것이다. 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**다트.** 
$$
D_G = \{(u, w) \in V \times V : \{u, w\} \in E\}
$$
의 원소를 $G$의 **다트**(dart)라 한다. 다트 $d = (u, w)$에서 $u$를 $d$의 **꼬리**(tail), $w$를 $d$의 **머리**(head)라 하고, 변 $\{u, w\}$를 $d$의 **변**이라 한다. 다트 $(w, u)$를 $d$를 **뒤집은 다트**라 한다. $v \in V$에 대하여 꼬리가 $v$인 다트 전체의 집합을
$$
D_G(v) = \{d \in D_G : d\text{의 꼬리가 } v\}
$$
로 쓴다.

**고립된 꼭짓점.** $\deg_G(v) = 0$인 꼭짓점 $v$를 $G$의 **고립된 꼭짓점**(isolated vertex)이라 하고, 그 전체의 집합을 $I_G$로 쓴다.

**회전계.** $\rho \in S_{D_G}$가 $G$의 **회전계**(rotation system)인 것은 정확히 $V - I_G$의 모든 꼭짓점 $v$에서 $D_G(v)$가 $\rho$의 궤도일 때이다. 곧 $v \in V - I_G$마다 $D_G(v) = O_\rho(d)$인 다트 $d$가 있을 때이다.

다음이 성립한다.

1. (다트)
   - (i) $D_G$는 유한집합이다. $(u, w) \in D_G$이면 $u \ne w$이고, 뒤집은 다트 $(w, u)$도 $D_G$의 원소이며 $(w, u) \ne (u, w)$이다.
   - (ii) $e = \{u, w\} \in E$이면 변이 $e$인 다트는 $(u, w)$와 $(w, u)$의 정확히 두 개이다.
   - (iii) $v \in V$이면 $D_G(v) = \{(v, w) : w \in \Gamma_G(v)\}$이고 $|D_G(v)| = \deg_G(v)$이다. 따라서 $D_G(v) = \emptyset$인 것은 정확히 $v \in I_G$일 때이다.
   - (iv) $\{D_G(v) : v \in V - I_G\}$는 $D_G$의 [[partition|분할]]이고
     $$
     |D_G| = \sum_{v \in V} \deg_G(v) = 2|E|
     $$
     이다.
2. (회전계는 꼬리를 지킨다) $\rho$가 $G$의 회전계이고 $d \in D_G$이며 $v$가 $d$의 꼬리이면 $v \notin I_G$이고 $O_\rho(d) = D_G(v)$이다. 따라서 모든 정수 $n$에서 $\rho^n(d) \in D_G(v)$, 곧 $\rho^n(d)$의 꼬리는 $v$이다.
3. (회전계가 있다) 모든 그래프에는 회전계가 있다. $E = \emptyset$이면 $D_G = \emptyset$이고, $G$의 회전계는 $i_\emptyset$ 하나뿐이다.
4. (차수가 작은 꼭짓점) $\rho$가 $G$의 회전계라 하자.
   - (i) $d \in D_G$이면, $\rho(d) = d$인 것은 정확히 $d$의 꼬리의 차수가 $1$일 때이다.
   - (ii) $v \in V$의 차수가 $2$이면 $D_G(v)$는 서로 다른 두 다트 $d$, $d'$으로 $D_G(v) = \{d, d'\}$이고, $\rho(d) = d'$, $\rho(d') = d$이다.
   - (iii) $G$의 모든 꼭짓점의 차수가 $2$ 이하이면 $G$의 회전계는 하나뿐이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓰고, [[real-number-arithmetic]]의 (K7)에 의해 원소의 개수와 차수를 합의 항으로 쓴다.
:::

:::english
Graphs, vertices, edges and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs, and the degree $\deg_G(v)$ is as in the entry on degrees. Ordered pairs and $V \times V$, the symmetric group $S_D$ with composition, powers $\rho^n$, orbits $O_\rho(d)$, cycles, and first-return permutations $\gamma_{\downarrow B}$ are as before, and $\sum_{x \in A}$ is the sum over a finite set. Below, $G = (V, E)$ is a graph.

**Darts.** The elements of
$$
D_G = \{(u, w) \in V \times V : \{u, w\} \in E\}
$$
are called the **darts** of $G$. For a dart $d = (u, w)$, $u$ is the **tail** of $d$, $w$ is the **head** of $d$, and the edge $\{u, w\}$ is the **edge** of $d$. The dart $(w, u)$ is the **reversed dart** of $d$. For $v \in V$ the set of darts with tail $v$ is written
$$
D_G(v) = \{d \in D_G : \text{the tail of } d \text{ is } v\}.
$$

**Isolated vertices.** A vertex $v$ with $\deg_G(v) = 0$ is an **isolated vertex** of $G$, and the set of isolated vertices is written $I_G$.

**Rotation systems.** A permutation $\rho \in S_{D_G}$ is a **rotation system** of $G$ exactly when, for every vertex $v \in V - I_G$, the set $D_G(v)$ is an orbit of $\rho$; that is, for each $v \in V - I_G$ there is a dart $d$ with $D_G(v) = O_\rho(d)$.

The following hold.

1. (Darts)
   - (i) $D_G$ is a finite set. If $(u, w) \in D_G$, then $u \ne w$, the reversed dart $(w, u)$ also belongs to $D_G$, and $(w, u) \ne (u, w)$.
   - (ii) If $e = \{u, w\} \in E$, then the darts whose edge is $e$ are exactly the two darts $(u, w)$ and $(w, u)$.
   - (iii) If $v \in V$, then $D_G(v) = \{(v, w) : w \in \Gamma_G(v)\}$ and $|D_G(v)| = \deg_G(v)$. Hence $D_G(v) = \emptyset$ exactly when $v \in I_G$.
   - (iv) $\{D_G(v) : v \in V - I_G\}$ is a partition of $D_G$, and
     $$
     |D_G| = \sum_{v \in V} \deg_G(v) = 2|E|.
     $$
2. (Rotation systems preserve tails) If $\rho$ is a rotation system of $G$, $d \in D_G$ and $v$ is the tail of $d$, then $v \notin I_G$ and $O_\rho(d) = D_G(v)$. Hence $\rho^n(d) \in D_G(v)$ for every integer $n$; that is, the tail of $\rho^n(d)$ is $v$.
3. (Existence) Every graph has a rotation system. If $E = \emptyset$, then $D_G = \emptyset$ and $i_\emptyset$ is the only rotation system of $G$.
4. (Vertices of small degree) Let $\rho$ be a rotation system of $G$.
   - (i) For $d \in D_G$, $\rho(d) = d$ exactly when the tail of $d$ has degree $1$.
   - (ii) If $v \in V$ has degree $2$, then $D_G(v) = \{d, d'\}$ for two distinct darts $d$, $d'$, and $\rho(d) = d'$, $\rho(d') = d$.
   - (iii) If every vertex of $G$ has degree at most $2$, then $G$ has exactly one rotation system.

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5) and (Z7) accepted in the well-ordering principle entry, the fact that sums of integers are integers, and (K7) to use numbers of elements and degrees as terms of a sum.
:::

## 직관

종이에 그래프를 그렸다고 해 봅시다. 꼭짓점 $v$ 둘레에 작은 원을 그리고 시계 반대 방향으로 한 바퀴 돌면, $v$에서 나가는 변들을 정해진 차례로 만나게 됩니다. 회전계는 이 차례만 기록한 것입니다. 변 $\{v, w\}$를 "$v$에서 $w$로 나가는 쪽"으로 본 것이 다트 $(v, w)$이고, $\rho$는 각 다트를 같은 꼭짓점에서 나가는 다음 다트로 보냅니다. 그래서 꼬리가 $v$인 다트들이 $\rho$를 따라 한 바퀴 돌며 궤도 하나를 이룹니다.

비유가 정의에 맞는 곳은 이렇습니다. "한 바퀴 돈다"가 $D_G(v)$가 $\rho$의 궤도 하나라는 조건이고, "같은 꼭짓점의 다음 다트"가 (2)의 "꼬리를 지킨다"입니다. 그림이 없어도 회전계는 정의되고 (3)에 의해 늘 있습니다. 한 그래프에 회전계가 여럿일 수 있는데, 그림을 바꿔 그리면 차례가 바뀌는 것과 같습니다. 꺾은선으로 그린 그림에서 회전계를 얻는 방법은 강의 "조르당 곡선 정리와 평면의 위상"에 있고, 이 정의에는 쓰지 않습니다.

변 하나에는 다트가 둘 있습니다. 그래서 다트의 개수는 변의 개수의 $2$배이고, 꼭짓점마다 나가는 다트를 세면 차수가 되므로 이 셈은 악수 보조정리의 다른 모습입니다((1)). 차수가 $1$인 꼭짓점에서는 돌 다트가 하나뿐이어서 $\rho$가 그것을 고정하고, 차수가 $2$이면 두 다트를 맞바꿀 수밖에 없습니다((4)).

:::figure{name="rotation-system" alt="꼭짓점이 1, 2, 3, 4이고 모든 두 꼭짓점이 변으로 이어진 그래프의 그림. 다트마다 꼬리에서 나가는 짧은 화살표가 있고, 꼭짓점마다 시계 반대 방향으로 도는 원이 있다. 다트 (4, 1)과 그다음 다트 (4, 2)가 굵게 표시되어 있다."}
꼭짓점 넷이 서로 모두 이어진 그래프의 회전계 하나입니다. $\rho$는 이 그림에서 꼭짓점 둘레를 시계 반대 방향으로 돌 때 만나는 다음 다트를 줍니다. 다트 $d$(파랑)와 $n$을 바꾸면 $\rho^n(d)$(주황)가 꼬리를 지키며 돌다가, 차수가 $3$이므로 세 번마다 $d$로 돌아옵니다.
:::

## 증명

:::idea
(1)은 다트를 꼬리로 나누어 세는 것과 악수 보조정리이다. (3)은 다트 전체를 한 줄로 늘어놓은 순환치환 $\gamma$를 만들고, 꼭짓점마다 $\gamma$의 $D_G(v)$로의 처음 돌아오는 치환을 쓴다. 처음 돌아오는 치환의 (4)가 $D_G(v)$가 궤도 하나라는 것을 준다.
:::

:::hint
(3)에서 $\gamma$의 궤도는 $D_G$ 하나뿐입니다. 그러면 $\gamma_{\downarrow D_G(v)}$의 궤도는 몇 개인가요?
:::

:::proof
**(1)** (i) [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $V \times V$는 유한집합이고, $D_G \subseteq V \times V$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $D_G$는 유한집합이다. $(u, w) \in D_G$이면 $\{u, w\} \in E$이므로 [[graph|그래프]]의 (2)의 (i)에 의해 $u \ne w$이다. 집합으로서 $\{w, u\} = \{u, w\} \in E$이므로 $(w, u) \in D_G$이고, 두 순서쌍은 첫째 성분이 $w \ne u$로 다르므로 [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 $(w, u) \ne (u, w)$이다.

(ii) $(u, w)$와 $(w, u)$는 (i)에 의해 변이 $e$인 서로 다른 두 다트이다. 거꾸로 $(x, y) \in D_G$의 변이 $e$, 곧 $\{x, y\} = e$라 하자. $x \in e$이므로 $x = u$이거나 $x = w$이다. $x = u$이면 $y \in e$이고 $y \ne x$이므로((i)) $y \in e - \{u\}$이며, 그래프의 (1)의 (ii)에 의해 $e - \{u\} = \{w\}$이므로 $y = w$이다. $x = w$이면 같은 논법으로 $y = u$이다. 따라서 $(x, y)$는 $(u, w)$이거나 $(w, u)$이다.

(iii) $(x, y) \in D_G(v)$인 것은 정확히 $x = v$이고 $\{v, y\} \in E$일 때이고, $\{v, y\} = \{y, v\}$이므로 이것은 정확히 $x = v$이고 $y \in \Gamma_G(v)$일 때이다. 따라서 $D_G(v) = \{(v, w) : w \in \Gamma_G(v)\}$이다. $w \in \Gamma_G(v)$에 $(v, w)$를 대응시키는 함수 $\Gamma_G(v) \to D_G(v)$는 둘째 성분이 같은 다트가 같으므로 단사이고, 방금 본 등식에 의해 전사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). 따라서 [[number-of-elements-is-unique|원소의 개수]]의 (2)와 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|D_G(v)| = |\Gamma_G(v)| = \deg_G(v)$이다. [[finite-set|유한집합]]의 (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로, $D_G(v) = \emptyset$인 것은 정확히 $\deg_G(v) = 0$, 곧 $v \in I_G$일 때이다.

(iv) $v \in V - I_G$이면 (iii)에 의해 $D_G(v)$는 공집합이 아닌 $D_G$의 부분집합이다. $d \in D_G$의 꼬리를 $v$라 하면 $d \in D_G(v)$이므로 $D_G(v) \ne \emptyset$이고, (iii)에 의해 $v \in V - I_G$이다. 서로 다른 $v$, $v'$에서 $D_G(v)$와 $D_G(v')$은 꼬리가 달라 공통인 원소가 없다. 따라서 분할의 세 조건이 성립한다.

$d$에 그 꼬리를 대응시키는 함수 $p : D_G \to V$에서 $v$의 조각 $\{d \in D_G : p(d) = v\}$는 $D_G(v)$이다. 유한집합 위의 합의 (4)의 (iv)와 (6), (iii)과 차수와 악수 보조정리의 (2)에 의해
$$
\begin{aligned}
|D_G| &= \sum_{d \in D_G} 1 = \sum_{v \in V} \sum_{d \in D_G(v)} 1 \\
&= \sum_{v \in V} |D_G(v)| \\
&= \sum_{v \in V} \deg_G(v) = 2|E|
\end{aligned}
$$
이다.

**(2)** $d \in D_G(v)$이므로 $D_G(v) \ne \emptyset$이고 (1)의 (iii)에 의해 $v \notin I_G$이다. 회전계의 정의에 의해 $D_G(v)$는 $\rho$의 궤도이고 $d$를 원소로 가지므로, [[orbits-of-a-permutation|치환의 궤도]]의 (2)에 의해 $D_G(v) = O_\rho(d)$이다. 같은 항목의 (2)에 의해 모든 정수 $n$에서 $\rho^n(d) \in O_\rho(d) = D_G(v)$이다.

**(3)** $E = \emptyset$이면 $D_G$의 원소 $(u, w)$는 $\{u, w\} \in E$를 만족해야 하므로 $D_G = \emptyset$이다. 이때 [[symmetric-group|대칭군]]의 (2)에 의해 $S_\emptyset = \{i_\emptyset\}$이고, (1)의 (iii)에 의해 모든 $v$에서 $D_G(v) = \emptyset$이므로 $V - I_G = \emptyset$이어서 회전계의 조건은 확인할 꼭짓점이 없다. 따라서 $i_\emptyset$은 회전계이고 회전계는 이것뿐이다.

$E \ne \emptyset$이라 하자. $N = |D_G| = 2|E|$이고 $|E| \ge 1$이므로 $N \ge 2$이다. $D_G$는 원소를 $N$개 가지므로 전단사 $g : \{1, \dots, N\} \to D_G$가 있다([[finite-set|유한집합]]). $g$가 단사이므로 $g(1), \dots, g(N)$은 $D_G$의 서로 다른 원소이고, [[cycle-permutation|순환치환]]의 정의와 (1)에 의해 $\gamma = (g(1)\ g(2)\ \cdots\ g(N))$은 $S_{D_G}$의 원소이다. 같은 항목의 (4)와 $g$가 전사라는 것에 의해 $O_\gamma(g(1)) = \{g(1), \dots, g(N)\} = D_G$이고, 치환의 궤도의 (2)에 의해 모든 $d \in D_G$에서 $O_\gamma(d) = D_G$이다.

$v \in V - I_G$마다 $\gamma_v = \gamma_{\downarrow D_G(v)}$로 둔다. [[first-return-permutation|처음 돌아오는 치환]]의 (2)에 의해 $\gamma_v \in S_{D_G(v)}$이고, 같은 항목의 (4)에 의해 $d \in D_G(v)$이면 $O_{\gamma_v}(d) = O_\gamma(d) \cap D_G(v) = D_G \cap D_G(v) = D_G(v)$이다. 이제 $\rho : D_G \to D_G$를 $\rho(d) = \gamma_v(d)$($v$는 $d$의 꼬리)로 정한다. (1)의 (iv)에서 본 대로 $d$의 꼬리 $v$는 $V - I_G$에 있고 $d \in D_G(v)$이므로 이 값이 정해지며, $\rho(d) \in D_G(v)$이므로 $\rho(d)$의 꼬리는 $d$의 꼬리와 같다.

$\rho$는 단사이다: $\rho(d) = \rho(d')$이면 두 다트의 꼬리는 각각 $\rho(d)$, $\rho(d')$의 꼬리와 같으므로 같은 꼭짓점 $v$이고, $\gamma_v(d) = \gamma_v(d')$에서 $\gamma_v$가 단사이므로 $d = d'$이다. $\rho$는 전사이다: $d' \in D_G$의 꼬리를 $v$라 하면 $\gamma_v$가 $D_G(v)$ 위의 전사이므로 $\gamma_v(d) = d'$인 $d \in D_G(v)$가 있고 $\rho(d) = d'$이다. 따라서 $\rho \in S_{D_G}$이다.

$v \in V - I_G$이고 $d \in D_G(v)$라 하자. $0$ 이상인 정수 $n$에서 $\rho^n(d) = \gamma_v^n(d)$임을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 두 쪽 모두 $d$이다. $\rho^n(d) = \gamma_v^n(d)$이면 이 다트는 $D_G(v)$에 있으므로 $\rho$의 정의와 [[power-in-a-group|군의 거듭제곱]]의 (2)에 의해 $\rho^{n+1}(d) = \rho(\gamma_v^n(d)) = \gamma_v(\gamma_v^n(d)) = \gamma_v^{n+1}(d)$이다. $D_G$와 $D_G(v)$는 유한집합이므로 [[transposition-changes-orbit-count|호환을 곱하면 궤도의 개수가 하나 바뀐다]]의 (1)을 $\rho$와 $\gamma_v$에 쓰면
$$
\begin{aligned}
O_\rho(d) &= \{\rho^n(d) : n \ge 0\} \\
&= \{\gamma_v^n(d) : n \ge 0\} \\
&= O_{\gamma_v}(d) = D_G(v)
\end{aligned}
$$
이다. 따라서 $D_G(v)$는 $\rho$의 궤도이고 $\rho$는 회전계이다.

**(4)** (i) $v$를 $d$의 꼬리라 하자. $\rho(d) = d$이면 치환의 궤도의 (4)에 의해 $O_\rho(d) = \{d\}$이고, (2)에 의해 $D_G(v) = \{d\}$이므로 (1)의 (iii)에 의해 $\deg_G(v) = 1$이다. 거꾸로 $\deg_G(v) = 1$이면 $D_G(v)$는 원소를 $1$개 갖고 $\{d\} \subseteq D_G(v)$이므로 유한집합의 부분집합의 (2)에 의해 $D_G(v) = \{d\}$이다. (2)에 의해 $\rho(d) \in D_G(v)$이므로 $\rho(d) = d$이다.

(ii) $\deg_G(v) = 2$이면 (1)의 (iii)에 의해 $D_G(v)$는 원소를 $2$개 가지므로 전단사 $h : \{1, 2\} \to D_G(v)$가 있고, $d = h(1)$, $d' = h(2)$는 서로 다르며 $D_G(v) = \{d, d'\}$이다. (2)에 의해 $\rho(d) \in D_G(v)$이고, (i)에 의해 $\rho(d) \ne d$이므로 $\rho(d) = d'$이다. 같은 논법으로 $\rho(d') = d$이다.

(iii) (3)에 의해 회전계가 있다. $\rho$와 $\rho'$이 둘 다 회전계이고 $d \in D_G$라 하자. $d$의 꼬리 $v$는 $D_G(v) \ni d$이므로 (1)의 (iii)에 의해 차수가 $1$ 이상이고, 가정에 의해 $2$ 이하이므로 (Z1), (Z5)에 의해 $1$ 또는 $2$이다. 차수가 $1$이면 (i)에 의해 $\rho(d) = d = \rho'(d)$이다. 차수가 $2$이면 (ii)에 의해 $D_G(v) = \{d, d''\}$인 $d'' \ne d$가 있고 $\rho(d) = d'' = \rho'(d)$이다. 따라서 $\rho = \rho'$이다.
:::

## 예시와 반례

:::example[사이클 모양 그래프의 회전계]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 1\}\}$인 그래프를 생각합시다. 다트는 $8$개이고 $2|E| = 8$과 맞습니다((1)). 모든 꼭짓점의 차수가 $2$이므로 (4)에 의해 회전계는 하나뿐이고, 꼭짓점마다 두 다트를 맞바꿉니다. 예를 들어 $D_G(1) = \{(1, 2), (1, 4)\}$이므로 $\rho(1, 2) = (1, 4)$이고 $\rho(1, 4) = (1, 2)$입니다.
:::

:::example[별 모양 그래프의 회전계는 둘]
$V = \{0, 1, 2, 3\}$, $E = \{\{0, 1\}, \{0, 2\}, \{0, 3\}\}$이라 합시다. 꼭짓점 $1$, $2$, $3$은 차수가 $1$이므로 (4)의 (i)에 의해 회전계는 $(1, 0)$, $(2, 0)$, $(3, 0)$을 고정합니다. 회전계 $\rho$는 (2)에 의해 $D_G(0) = \{(0, 1), (0, 2), (0, 3)\}$을 자기 자신으로 보내므로, [[first-return-permutation|처음 돌아오는 치환]]의 (1)의 (iv)에 의해 $\rho_{\downarrow D_G(0)}$는 $\rho$를 $D_G(0)$에 제한한 치환이고, 같은 항목의 (4)에 의해 그 궤도는 $D_G(0)$ 하나입니다. 원소가 둘 이상인 궤도가 정확히 하나이므로 이것은 길이 $3$인 순환치환입니다([[cycle-permutation|순환치환]]의 (8)). 거꾸로 $D_G(0)$ 위의 길이 $3$인 순환치환에 세 다트 $(1, 0)$, $(2, 0)$, $(3, 0)$을 고정하는 것을 붙이면 회전계가 됩니다. 돌려 적기((3))로 $(0, 1)$에서 시작해 적으면 그런 순환치환은
$$
\begin{aligned}
&((0, 1)\ (0, 2)\ (0, 3)), \\
&((0, 1)\ (0, 3)\ (0, 2))
\end{aligned}
$$
의 둘이고, 이 둘은 $(0, 1)$의 상이 달라 서로 다릅니다. 따라서 이 그래프의 회전계는 정확히 둘입니다.
:::

:::counterexample[꼬리를 지키지만 회전계가 아닌 치환]
위 별 모양 그래프에서 $(0, 1)$과 $(0, 2)$를 맞바꾸고 나머지 네 다트를 고정하는 치환 $\pi$를 봅시다. $\pi$는 모든 다트의 꼬리를 지킵니다. 그러나 $\pi$의 궤도 가운데 $D_G(0)$의 원소를 품는 것은 $\{(0, 1), (0, 2)\}$와 $\{(0, 3)\}$이고, 어느 것도 $D_G(0)$이 아닙니다. 따라서 $\pi$는 회전계가 아닙니다. 회전계의 조건은 꼬리를 지키는 것보다 강해서, 한 꼭짓점의 다트를 모두 한 바퀴로 이어야 합니다.
:::

## 확인 질문

:::check[$V = \{1, 2, 3\}$, $E = \{\{1, 2\}\}$인 그래프의 다트, 고립된 꼭짓점, 회전계는 무엇인가?]
다트는 $(1, 2)$와 $(2, 1)$의 두 개이고 $2|E| = 2$와 맞습니다. 꼭짓점 $3$은 차수가 $0$이므로 $I_G = \{3\}$입니다. 꼭짓점 $1$과 $2$의 차수가 $1$이므로 (4)의 (i)에 의해 회전계는 두 다트를 모두 고정하고, (4)의 (iii)에 의해 그것 하나뿐입니다. 곧 회전계는 $D_G$ 위의 항등치환입니다.
:::

:::check[회전계 $\rho$가 $D_G$ 위의 항등치환이면 $G$는 어떤 그래프인가?]
(4)의 (i)에 의해 모든 다트의 꼬리의 차수가 $1$이므로, 모든 꼭짓점의 차수는 $0$이거나 $1$입니다. 곧 어느 두 변도 꼭짓점을 공유하지 않습니다. 거꾸로 모든 꼭짓점의 차수가 $1$ 이하이면 (4)의 (iii)에 의해 회전계는 하나뿐이고 (4)의 (i)에 의해 그것은 항등치환입니다.
:::
