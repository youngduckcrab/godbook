---
title: 회로망과 전도도
title_en: Networks and Conductances
aliases: [회로망, 전도도, 저항, 전기회로망, 가중 그래프, 연결 회로망, network, weighted network, electric network, conductance, resistance]
kind: definition
field: combinatorics
msc: ["05C22", "05C63", "60J10"]
level: undergrad
summary: 점의 집합과 두 점마다의 0 이상인 전도도로 이루어지고 점마다 이웃이 유한 개인 회로망을 정의한다. 유한한 집합의 바깥 이웃과 한 점에서 r 걸음 안에 갈 수 있는 점이 유한 개라는 것, 연결 회로망에서는 그런 집합이 전체를 덮는다는 것, 모두가 아닌 집합에는 바깥 이웃이 있다는 것, 유한한 그래프와의 관계를 증명한다.
requires: [set-operations, function, function-composition, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, image-of-finite-set, mathematical-induction, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, sum-over-a-finite-set, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, components-of-a-graph]
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.1 General resistor networks and reversible Markov chains, 첫 세 문단 (p.29), C_x 의 정의 (p.31), Exercise 1.3.4 (p.34); 2.1.1 Random walks on lattices (p.64); 2.1.5 The escape probability as a limit of escape probabilities for finite graphs, 첫 문단 (p.68); 2.4.1 Random walks on infinite networks (p.101)"
    checked: original
    note: "출처는 유한하고 연결인 그래프의 변마다 저항 R_xy 를 주고 'The conductance of an edge xy is C_xy = 1/R_xy' 로 전도도를 정한 뒤(p.29) C_x 를 y 에 대한 C_xy 의 합으로 둔다(p.31). 이 항목은 전도도를 먼저 두고 저항을 그 역수로 정하며, 한 정의로 점이 무한히 많은 경우까지 담으려고 유한 대신 점마다 이웃이 유한 개라는 조건을 두었다. 출처는 2.1.1(p.64)에서 격자를 무한한 그래프로 다루고, 2.4.1(p.101)에서는 점마다 변의 개수가 정해진 수 E 이하인 무한한 연결 그래프 G 에 전도도 C_xy > 0 을 준 (G, C) 를 'network' 라 부른다. 이 항목의 조건은 이웃의 개수가 점마다 유한하다는 것뿐이고, 한꺼번에 통하는 E 를 요구하지 않는다. 고리, 곧 c(x, x) > 0 인 경우는 Exercise 1.3.4(p.34)가 'allowing a conductance from x to x' 로 허락하는 것이다. D_r(o) 는 2.1.5(p.68)가 격자에서 원점까지의 거리를 변을 따라 가는 가장 짧은 경로의 길이로 정하고 그 거리가 r 이하인 꼭짓점만 남긴 그래프 G^(r) 의 꼭짓점 집합과 같은 발상이다. 출처가 연결 그래프를 정하는 말은 'if it is possible to go between any two points by moving along the edges'(p.29)이다. (1)–(6)은 이 항목의 정의에서 증명한 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합의 연산은 [[set-operations|집합 연산]], 함수와 단사, 전단사, 역함수, 합성은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이다. 유한집합은 [[finite-set|유한집합]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $0$ 이상인 정수 $n$에 대하여 $\{0, \dots, n\} = \{h \in \mathbb{Z} : 0 \le h \le n\}$으로 쓴다.

**회로망.** $V$가 공집합이 아닌 집합이고 $c : V \times V \to \mathbb{R}$가 함수라 하자. $x \in V$에 대하여
$$
\operatorname{nb}(x) = \{y \in V : c(x, y) > 0\}
$$
로 쓴다. 순서쌍 $(V, c)$가 **회로망**(network)인 것은 정확히 다음 세 조건이 성립할 때이다.

- (i) 모든 $x, y \in V$에서 $c(x, y) \ge 0$이다.
- (ii) 모든 $x, y \in V$에서 $c(x, y) = c(y, x)$이다.
- (iii) 모든 $x \in V$에서 $\operatorname{nb}(x)$는 공집합이 아닌 유한집합이다.

이때 $V$의 원소를 회로망의 **점**, $c(x, y)$를 $x$와 $y$ 사이의 **전도도**(conductance)라 하고, $\operatorname{nb}(x)$의 원소를 $x$의 **이웃**이라 한다. $c(x, y) > 0$이면 $\frac{1}{c(x, y)}$을 $x$와 $y$ 사이의 **저항**(resistance)이라 한다. $c(x, y) = 0$이면 저항을 말하지 않는다. $c(x, x) > 0$이어도 되고, 이때 $x$에 **고리**(loop)가 있다고 하며 $x$는 자기 자신의 이웃이다. $V$는 유한집합이어도 되고 무한집합이어도 된다. $x \in V$에 대하여
$$
c_x = \sum_{y \in \operatorname{nb}(x)} c(x, y)
$$
로 쓴다. $V$가 유한집합이면 $c_V = \sum_{x \in V} c_x$로 쓴다.

**경로와 연결.** $(V, c)$가 회로망이고 $n$이 $0$ 이상인 정수라 하자. $1 \le h \le n$인 모든 정수 $h$에서 $\omega(h) \in \operatorname{nb}(\omega(h - 1))$인 함수 $\omega : \{0, \dots, n\} \to V$를 $\omega(0)$에서 $\omega(n)$으로 가는 **$n$걸음 경로**($n$-step path)라 한다. 같은 점을 여러 번 지나도 되고, $n = 0$이면 조건이 없다. 단사인 $n$걸음 경로를 **단순 경로**(simple path)라 한다. 모든 $x, y \in V$에 대하여 $x$에서 $y$로 가는 $n$걸음 경로가 있는 $0$ 이상인 정수 $n$이 있을 때 $(V, c)$를 **연결 회로망**(connected network)이라 한다.

**가까운 점과 바깥 이웃.** $o \in V$와 $0$ 이상인 정수 $r$에 대하여, $n \le r$인 어떤 $n$에서 $o$에서 $x$로 가는 $n$걸음 경로가 있는 $x \in V$ 전체의 집합을 $D_r(o)$로 쓴다. $A \subseteq V$에 대하여
$$
\begin{aligned}
\partial A = \{y \in V - A :{} & y \in \operatorname{nb}(x)\text{인} \\
& x \in A\text{가 있다}\}
\end{aligned}
$$
로 쓰고, 그 원소를 $A$의 **바깥 이웃**이라 한다. 위상공간의 부분집합의 경계도 $\partial A$로 쓰지만 다른 대상이다. 회로망의 $\partial A$는 $A$와 서로소이다.

다음이 성립한다. 아래에서 $(V, c)$는 회로망이고 $x, y, o \in V$이며 $r$, $s$는 $0$ 이상인 정수이다.

1. (이웃과 합)
   - (i) $c_x > 0$이다. $y \in \operatorname{nb}(x)$인 것은 정확히 $x \in \operatorname{nb}(y)$일 때이다. $V = \{x\}$이면 $\operatorname{nb}(x) = \{x\}$이고 $c_x = c(x, x) > 0$이다.
   - (ii) $S$가 $\operatorname{nb}(x) \subseteq S \subseteq V$인 유한집합이고 $f : S \to \mathbb{R}$가 함수이면
     $$
     \begin{aligned}
     &\sum_{y \in S} c(x, y) f(y) \\
     &\quad = \sum_{y \in \operatorname{nb}(x)} c(x, y) f(y)
     \end{aligned}
     $$
     이다. 특히 $c_x = \sum_{y \in S} c(x, y)$이다.
   - (iii) $A$가 $V$의 유한 부분집합이면 $\partial A$는 유한집합이다. $\partial \emptyset = \emptyset$이고 $\partial V = \emptyset$이다.
2. (경로와 가까운 점)
   - (i) $\omega$가 $x$에서 $y$로 가는 $n$걸음 경로이면, $h$에서의 값이 $\omega(n - h)$인 함수는 $y$에서 $x$로 가는 $n$걸음 경로이다. $\eta$가 $y$에서 $z$로 가는 $m$걸음 경로이면, $0 \le h \le n$에서 값이 $\omega(h)$이고 $n \le h \le n + m$에서 값이 $\eta(h - n)$인 함수는 $x$에서 $z$로 가는 $(n + m)$걸음 경로이다.
   - (ii) $x$에서 $y$로 가는 $n$걸음 경로가 있으면, $k \le n$이고 $x$에서 $y$로 가는 $k$걸음 단순 경로가 있다.
   - (iii) $D_0(o) = \{o\}$이고 $D_{r+1}(o) = D_r(o) \cup \partial D_r(o)$이다. $D_r(o)$는 유한집합이고, $x \in D_r(o)$이면 $\operatorname{nb}(x) \subseteq D_{r+1}(o)$이다.
   - (iv) $x \in D_r(y)$인 것은 정확히 $y \in D_r(x)$일 때이다. $y \in D_s(x)$이면 $D_r(y) \subseteq D_{r+s}(x)$이다.
3. (연결 회로망은 가까운 점으로 덮인다) $(V, c)$가 연결 회로망이라 하자. 모든 점 $x$에 대하여 $x \in D_r(o)$인 $r$이 있다. $K$가 $V$의 유한 부분집합이면 $K \subseteq D_r(o)$인 $r$이 있다. $V$가 무한집합이면 모든 $r$에서 $D_r(o) \ne V$이다.
4. (바깥 이웃이 있다) $(V, c)$가 연결 회로망이고 $A \subseteq V$, $A \ne \emptyset$, $A \ne V$이면 $\partial A \ne \emptyset$이다. 특히 $V$가 두 점 이상이면 모든 $x$에 $x$가 아닌 이웃이 있고 $c_x - c(x, x) > 0$이다.
5. (그래프와의 관계) 그래프 $G$, 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 걸음과 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다.
   - (i) $G = (V, E)$가 모든 꼭짓점의 차수가 $1$ 이상인 그래프라 하자. $\{x, y\} \in E$이면 $c^G(x, y) = 1$, 아니면 $c^G(x, y) = 0$으로 정하면 $(V, c^G)$는 고리가 없는 회로망이고, 모든 $x$에서 $\operatorname{nb}(x) = \Gamma_G(x)$, $c^G_x = \deg_G(x)$이다. 이 회로망의 $n$걸음 경로는 $G$의 길이 $n$인 걸음과 같고, 단순 경로는 $G$의 경로와 같다. $(V, c^G)$가 연결 회로망인 것은 정확히 $G$가 연결 그래프일 때이다.
   - (ii) $V$가 유한집합이라 하자. $E_c$를 $x \ne y$이고 $c(x, y) > 0$인 $x, y \in V$의 집합 $\{x, y\}$ 전체의 집합이라 하면 $G_c = (V, E_c)$는 그래프이고, 모든 $x$에서 $\Gamma_{G_c}(x) = \operatorname{nb}(x) - \{x\}$이다. $(V, c)$의 단순 경로는 $G_c$의 경로와 같고, $(V, c)$가 연결 회로망인 것은 정확히 $G_c$가 연결 그래프일 때이다.
6. (점의 이름 바꾸기) $V'$이 집합이고 $\varphi : V \to V'$이 전단사라 하자. $c'(\varphi(x), \varphi(y)) = c(x, y)$로 정하면 $(V', c')$은 회로망이고 $\operatorname{nb}(\varphi(x)) = \varphi(\operatorname{nb}(x))$, $c'_{\varphi(x)} = c_x$이다. $\omega : \{0, \dots, n\} \to V$가 $(V, c)$의 $n$걸음 경로인 것은 정확히 $\varphi \circ \omega$가 $(V', c')$의 $n$걸음 경로일 때이고, $(V, c)$가 연결 회로망인 것은 정확히 $(V', c')$이 연결 회로망일 때이다.
:::

:::english
Set operations are as in the entry on set operations, and functions, injections, bijections, inverse functions and composition are as in the entries on those notions. Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on uniqueness of the number of elements, and the sum over a finite set $\sum_{x \in A}$ is as in the entry on sums over a finite set. For a nonnegative integer $n$ we write $\{0, \dots, n\} = \{h \in \mathbb{Z} : 0 \le h \le n\}$.

**Networks.** Let $V$ be a nonempty set and $c : V \times V \to \mathbb{R}$ a function. For $x \in V$ we write
$$
\operatorname{nb}(x) = \{y \in V : c(x, y) > 0\}.
$$
The ordered pair $(V, c)$ is a **network** exactly when the following three conditions hold.

- (i) $c(x, y) \ge 0$ for all $x, y \in V$.
- (ii) $c(x, y) = c(y, x)$ for all $x, y \in V$.
- (iii) $\operatorname{nb}(x)$ is a nonempty finite set for every $x \in V$.

The elements of $V$ are then called the **points** of the network, $c(x, y)$ is the **conductance** between $x$ and $y$, and the elements of $\operatorname{nb}(x)$ are the **neighbours** of $x$. If $c(x, y) > 0$, then $\frac{1}{c(x, y)}$ is called the **resistance** between $x$ and $y$. If $c(x, y) = 0$ we do not speak of a resistance. We allow $c(x, x) > 0$; in that case we say that there is a **loop** at $x$, and $x$ is a neighbour of itself. The set $V$ may be finite or infinite. For $x \in V$ we write
$$
c_x = \sum_{y \in \operatorname{nb}(x)} c(x, y).
$$
If $V$ is finite we write $c_V = \sum_{x \in V} c_x$.

**Paths and connectedness.** Let $(V, c)$ be a network and $n$ a nonnegative integer. A function $\omega : \{0, \dots, n\} \to V$ with $\omega(h) \in \operatorname{nb}(\omega(h - 1))$ for every integer $h$ with $1 \le h \le n$ is called an **$n$-step path** from $\omega(0)$ to $\omega(n)$. It may pass through the same point several times, and for $n = 0$ there is no condition. An injective $n$-step path is called a **simple path**. We call $(V, c)$ a **connected network** when for all $x, y \in V$ there is a nonnegative integer $n$ for which there is an $n$-step path from $x$ to $y$.

**Nearby points and outer neighbours.** For $o \in V$ and a nonnegative integer $r$ we write $D_r(o)$ for the set of all $x \in V$ such that for some $n \le r$ there is an $n$-step path from $o$ to $x$. For $A \subseteq V$ we write
$$
\begin{aligned}
\partial A = \{y \in V - A :{} & y \in \operatorname{nb}(x) \\
& \text{for some } x \in A\}
\end{aligned}
$$
and call its elements the **outer neighbours** of $A$. The boundary of a subset of a topological space is also written $\partial A$, but it is a different object. For a network, $\partial A$ is disjoint from $A$.

The following hold. Below, $(V, c)$ is a network, $x, y, o \in V$, and $r$, $s$ are nonnegative integers.

1. (Neighbours and sums)
   - (i) $c_x > 0$. We have $y \in \operatorname{nb}(x)$ exactly when $x \in \operatorname{nb}(y)$. If $V = \{x\}$, then $\operatorname{nb}(x) = \{x\}$ and $c_x = c(x, x) > 0$.
   - (ii) If $S$ is a finite set with $\operatorname{nb}(x) \subseteq S \subseteq V$ and $f : S \to \mathbb{R}$ is a function, then
     $$
     \begin{aligned}
     &\sum_{y \in S} c(x, y) f(y) \\
     &\quad = \sum_{y \in \operatorname{nb}(x)} c(x, y) f(y).
     \end{aligned}
     $$
     In particular $c_x = \sum_{y \in S} c(x, y)$.
   - (iii) If $A$ is a finite subset of $V$, then $\partial A$ is a finite set. We have $\partial \emptyset = \emptyset$ and $\partial V = \emptyset$.
2. (Paths and nearby points)
   - (i) If $\omega$ is an $n$-step path from $x$ to $y$, then the function whose value at $h$ is $\omega(n - h)$ is an $n$-step path from $y$ to $x$. If $\eta$ is an $m$-step path from $y$ to $z$, then the function with value $\omega(h)$ for $0 \le h \le n$ and value $\eta(h - n)$ for $n \le h \le n + m$ is an $(n + m)$-step path from $x$ to $z$.
   - (ii) If there is an $n$-step path from $x$ to $y$, then for some $k \le n$ there is a $k$-step simple path from $x$ to $y$.
   - (iii) $D_0(o) = \{o\}$ and $D_{r+1}(o) = D_r(o) \cup \partial D_r(o)$. The set $D_r(o)$ is finite, and if $x \in D_r(o)$ then $\operatorname{nb}(x) \subseteq D_{r+1}(o)$.
   - (iv) We have $x \in D_r(y)$ exactly when $y \in D_r(x)$. If $y \in D_s(x)$, then $D_r(y) \subseteq D_{r+s}(x)$.
3. (Nearby points cover a connected network) Let $(V, c)$ be a connected network. For every point $x$ there is an $r$ with $x \in D_r(o)$. If $K$ is a finite subset of $V$, there is an $r$ with $K \subseteq D_r(o)$. If $V$ is infinite, then $D_r(o) \ne V$ for every $r$.
4. (Outer neighbours exist) If $(V, c)$ is a connected network and $A \subseteq V$, $A \ne \emptyset$, $A \ne V$, then $\partial A \ne \emptyset$. In particular, if $V$ has at least two points, then every $x$ has a neighbour other than $x$, and $c_x - c(x, x) > 0$.
5. (Relation to graphs) A graph $G$ and its neighbourhoods $\Gamma_G(x)$ are as in the entry on graphs, degrees are as in the entry on degree and the handshake lemma, walks and paths are as in the entry on walks and paths in a graph, and connected graphs are as in the entry on connected graphs and components.
   - (i) Let $G = (V, E)$ be a graph in which every vertex has degree at least $1$. Put $c^G(x, y) = 1$ if $\{x, y\} \in E$ and $c^G(x, y) = 0$ otherwise. Then $(V, c^G)$ is a network without loops, and $\operatorname{nb}(x) = \Gamma_G(x)$ and $c^G_x = \deg_G(x)$ for every $x$. The $n$-step paths of this network are the walks of length $n$ in $G$, and its simple paths are the paths in $G$. $(V, c^G)$ is a connected network exactly when $G$ is a connected graph.
   - (ii) Let $V$ be finite. If $E_c$ is the set of all sets $\{x, y\}$ with $x, y \in V$, $x \ne y$ and $c(x, y) > 0$, then $G_c = (V, E_c)$ is a graph and $\Gamma_{G_c}(x) = \operatorname{nb}(x) - \{x\}$ for every $x$. The simple paths of $(V, c)$ are the paths in $G_c$, and $(V, c)$ is a connected network exactly when $G_c$ is a connected graph.
6. (Renaming the points) Let $V'$ be a set and $\varphi : V \to V'$ a bijection. Putting $c'(\varphi(x), \varphi(y)) = c(x, y)$ makes $(V', c')$ a network with $\operatorname{nb}(\varphi(x)) = \varphi(\operatorname{nb}(x))$ and $c'_{\varphi(x)} = c_x$. A function $\omega : \{0, \dots, n\} \to V$ is an $n$-step path of $(V, c)$ exactly when $\varphi \circ \omega$ is an $n$-step path of $(V', c')$, and $(V, c)$ is a connected network exactly when $(V', c')$ is.
:::

## 직관

점을 네거리로, 전도도가 양수인 두 점 사이를 길로 생각하면 회로망은 길마다 폭이 적힌 지도입니다. 전도도가 클수록 넓은 길이고, 저항은 그 역수라서 넓은 길일수록 작습니다. 길이 없는 곳은 전도도가 $0$인 것으로 적습니다. 저항으로 적으면 길이 없는 곳에 무한대를 적어야 하므로 전도도를 기본으로 삼았습니다. $c_x$는 $x$에 붙은 길의 폭을 모두 더한 것입니다.

점마다 이웃이 유한 개라는 조건 (iii) 덕분에, 점이 무한히 많은 회로망에서도 한 점 둘레의 계산은 유한 합입니다. $r$걸음 안에 갈 수 있는 곳도 유한 개입니다((2)의 (iii)). 그래서 무한한 회로망을 $D_0(o) \subseteq D_1(o) \subseteq \cdots$라는 유한한 조각으로 안에서부터 채울 수 있습니다((3)).

바깥 이웃 $\partial A$는 $A$에서 한 걸음에 나갈 수 있는 $A$ 밖의 점들입니다. 연결 회로망에서 $A$ 안의 점에서 밖의 점으로 가는 경로를 따라가면 처음으로 $A$를 벗어나는 순간이 있고, 그때 밟는 점이 $\partial A$에 있습니다((4)).

이 강의의 "$n$걸음 경로"는 같은 점을 다시 지나도 되는 열이고, 그래프 이론의 걸음에 해당합니다. 그래프 이론의 "경로"(꼭짓점이 되풀이되지 않는 걸음)에 해당하는 것은 이 강의의 단순 경로입니다((5)).

## 성질의 증명

:::proof
정수의 순서는 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

**(1)의 증명.** (i) $\operatorname{nb}(x)$는 공집합이 아닌 유한집합이고 그 위에서 $c(x, y) > 0$이다. $y_0 \in \operatorname{nb}(x)$를 하나 잡으면 유한집합 위의 합의 (5)의 (iii)과 (1)의 (iii)에 의해 $c_x \ge c(x, y_0) > 0$이다. 둘째 문장은 조건 (ii)이다. $V = \{x\}$이면 $\operatorname{nb}(x)$는 $\{x\}$의 공집합이 아닌 부분집합이므로 $\{x\}$이다.

(ii) $y \in S - \operatorname{nb}(x)$이면 $c(x, y) = 0$이므로 $c(x, y) f(y) = 0$이다. 유한집합 위의 합의 (5)의 (iii)의 등호를 쓴다. $f = 1$로 두면 뒤의 말이 된다.

(iii) $V$의 유한 부분집합 $A$에 대하여 $N(A) = \{y \in V : y \in \operatorname{nb}(x)\text{인 } x \in A\text{가 있다}\}$로 쓴다. $\partial A \subseteq N(A)$이므로 $N(A)$가 유한집합임을 보이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 충분하다. $|A|$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $|A| = 0$이면 $N(\emptyset) = \emptyset$이다. $|A| = k + 1$이고 $a \in A$이면 [[adding-or-removing-an-element]]의 (b)에 의해 $|A - \{a\}| = k$이고, $N(A) = N(A - \{a\}) \cup \operatorname{nb}(a)$는 두 유한집합의 합집합이므로 유한집합 위의 합의 (5)의 (iv)에 의해 유한집합이다. $\partial \emptyset \subseteq N(\emptyset) = \emptyset$이고 $\partial V \subseteq V - V = \emptyset$이다.

**(2)의 증명.** (i) 첫 함수는 $1 \le h \le n$에서 $\omega(n - h + 1) \in \operatorname{nb}(\omega(n - h))$이므로 (1)의 (i)에 의해 $\omega(n - h) \in \operatorname{nb}(\omega(n - h + 1))$이다. 둘째 함수는 $h = n$에서 두 값이 $y$로 같으므로 정해지고, 이웃한 두 시각은 함께 $\{0, \dots, n\}$에 들거나 함께 $\{n, \dots, n + m\}$에 드므로 조건이 성립한다.

(ii) $x$에서 $y$로 가는 $k$걸음 경로가 있는 $0$ 이상인 정수 $k$ 전체의 집합은 $n$을 원소로 가지므로 정렬 원리의 (3)에 의해 최소 원소 $k$가 있고 $k \le n$이다. $\omega$를 $x$에서 $y$로 가는 $k$걸음 경로라 하자. $a < b$이고 $\omega(a) = \omega(b)$라 가정하면, $0 \le h \le a$에서 $\omega(h)$이고 $a \le h \le k - (b - a)$에서 $\omega(h + b - a)$인 함수는 $h = a$에서 두 값이 같으므로 정해지고, $x$에서 $y$로 가는 $(k - (b - a))$걸음 경로이다. 이것은 $k$가 최소라는 것에 어긋난다. 따라서 $\omega$는 단사이다.

(iii) $0$걸음 경로는 $\omega(0) = \omega(n)$이므로 $D_0(o) = \{o\}$이다. $x \in D_r(o)$이고 $y \in \operatorname{nb}(x)$이면 $o$에서 $x$로 가는 $n$걸음 경로($n \le r$)에 $x$에서 $y$로 가는 $1$걸음 경로를 (i)로 이어 $y \in D_{r+1}(o)$이다. 정의에 의해 $D_r(o) \subseteq D_{r+1}(o)$이므로 $D_r(o) \cup \partial D_r(o) \subseteq D_{r+1}(o)$이다. 거꾸로 $x \in D_{r+1}(o) - D_r(o)$이면 $o$에서 $x$로 가는 $(r + 1)$걸음 경로 $\omega$가 있다. $\{0, \dots, r\}$로의 제한을 보면 $\omega(r) \in D_r(o)$이고 $x = \omega(r + 1) \in \operatorname{nb}(\omega(r))$이므로 $x \in \partial D_r(o)$이다. 유한하다는 것은 $r$에 대한 귀납법으로, $D_0(o)$는 원소가 하나이고 $D_r(o)$가 유한집합이면 (1)의 (iii)과 유한집합 위의 합의 (5)의 (iv)에 의해 $D_{r+1}(o)$도 유한집합이다.

(iv) 첫 문장은 (i)의 거꾸로 가기, 둘째 문장은 (i)의 잇기이다.

**(3)의 증명.** 첫 문장은 연결의 정의이다. $K = \emptyset$이면 $r = 0$으로 된다. $K \ne \emptyset$이라 하자. $x \in K$마다 $o$에서 $x$로 가는 $n$걸음 경로가 있는 $0$ 이상인 정수 $n$ 가운데 가장 작은 것을 $\ell(x)$라 한다(정렬 원리의 (3)과 (1)에 의해 정확히 하나 있다). [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $\{\ell(x) : x \in K\}$는 공집합이 아닌 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $r$을 갖는다. 그러면 모든 $x \in K$에서 $x \in D_r(o)$이다. $V$가 무한집합이면 $D_r(o)$는 (2)의 (iii)에 의해 유한집합이므로 $V$와 다르다.

**(4)의 증명.** $x \in A$와 $y \in V - A$를 잡고 $\omega$를 $x$에서 $y$로 가는 $n$걸음 경로라 하자. $\omega(h) \notin A$인 $h \in \{0, \dots, n\}$의 집합은 $n$을 원소로 가지므로 최소 원소 $t$가 있고, $\omega(0) \in A$이므로 $t \ge 1$이다. $\omega(t - 1) \in A$이고 $\omega(t) \in \operatorname{nb}(\omega(t - 1))$, $\omega(t) \notin A$이므로 $\omega(t) \in \partial A$이다. $V$가 두 점 이상이면 $A = \{x\} \ne V$에서 $\partial \{x\} \ne \emptyset$이고, 그 원소 $y$는 $x$가 아닌 이웃이다. (1)의 (ii)와 유한집합 위의 합의 (5)에 의해 $c_x - c(x, x) = \sum_{z \in \operatorname{nb}(x) - \{x\}} c(x, z) \ge c(x, y) > 0$이다($x \notin \operatorname{nb}(x)$이면 $c(x, x) = 0$이다).

**(5)의 증명.** (i) $c^G \ge 0$이고 $\{x, y\} = \{y, x\}$이므로 대칭이다. $c^G(x, y) > 0$인 것은 정확히 $\{x, y\} \in E$일 때이므로 $\operatorname{nb}(x) = \Gamma_G(x)$이고, 이것은 그래프의 (2)의 (iv)에 의해 유한집합이며 차수와 악수 보조정리의 (1)에 의해 원소가 $\deg_G(x) \ge 1$개이다. 따라서 회로망이고, 그래프의 (2)의 (i)에 의해 고리가 없으며, 유한집합 위의 합의 (4)의 (iv)에 의해 $c^G_x = \deg_G(x)$이다. $n$걸음 경로의 조건 $\{\omega(h - 1), \omega(h)\} \in E$는 길이 $n$인 걸음의 조건 그대로이고, 단순 경로와 경로는 각각 그 가운데 단사인 것이다. 연결 그래프의 정의는 모든 두 꼭짓점 사이에 걸음이 있다는 것이므로 마지막 말이 따른다.

(ii) $E_c$의 원소는 그래프의 (1)의 (i)에 의해 원소가 $2$개인 $V$의 부분집합이므로 $G_c$는 그래프이다. $y \in \Gamma_{G_c}(x)$인 것은 정확히 $y \ne x$이고 $c(x, y) > 0$일 때이다. 단사인 함수 $\omega$에서는 $\omega(h - 1) \ne \omega(h)$이므로 $\omega(h) \in \operatorname{nb}(\omega(h - 1))$인 것과 $\{\omega(h - 1), \omega(h)\} \in E_c$인 것이 같다. 따라서 단순 경로와 $G_c$의 경로가 같다. (2)의 (ii)에 의해 $(V, c)$가 연결 회로망인 것은 정확히 모든 두 점 사이에 단순 경로가 있을 때이고, 그래프의 걸음과 경로의 (3)에 의해 $G_c$가 연결 그래프인 것은 정확히 모든 두 꼭짓점 사이에 경로가 있을 때이다.

**(6)의 증명.** $\varphi$가 전단사이므로 $c'$은 $V' \times V'$ 전체에서 하나로 정해지고 세 조건이 그대로 옮겨진다. $c'(\varphi(x), \varphi(y)) > 0$인 것과 $c(x, y) > 0$인 것이 같으므로 이웃과 경로에 관한 말이 따르고, 유한집합 위의 합의 (3)에 의해 $c'_{\varphi(x)} = c_x$이다. $V'$의 $n$걸음 경로는 모두 $\varphi \circ \omega$ 꼴이므로($\omega = \varphi^{-1} \circ \omega'$) 연결에 관한 말이 따른다.
:::

## 예시와 반례

:::example[점 하나와 고리]
$V = \{1\}$이고 $c(1, 1) = 3$이면 $(V, c)$는 연결 회로망이고 $c_1 = 3$입니다. $n$마다 $n$걸음 경로는 $1$에 머무는 것 하나뿐이고, 단순 경로는 $0$걸음 경로뿐입니다. $D_r(1) = \{1\}$이고 $\partial \{1\} = \emptyset$입니다. $c(1, 1) = 0$이면 $\operatorname{nb}(1) = \emptyset$이라 조건 (iii)이 깨집니다.
:::

:::example[네 점과 고리 하나]
$V = \{1, 2, 3, 4\}$에서
$$
\begin{gathered}
c(1, 2) = 2, \quad c(2, 3) = 1, \\
c(3, 4) = 3, \quad c(1, 4) = 1, \\
c(3, 3) = 1
\end{gathered}
$$
로 두고 대칭으로 채운 뒤 나머지를 $0$으로 둡니다. $\operatorname{nb}(3) = \{2, 3, 4\}$이고
$$
\begin{gathered}
c_1 = 3, \quad c_2 = 3, \\
c_3 = 1 + 3 + 1 = 5, \quad c_4 = 4
\end{gathered}
$$
이므로 $c_V = 15$입니다. 서로 다른 두 점의 전도도의 합 $7$을 두 번, 고리의 전도도 $1$을 한 번 센 값입니다. $D_1(1) = \{1, 2, 4\}$이고 $\partial D_1(1) = \{3\}$이며 $D_2(1) = V$입니다. $G_c$는 꼭짓점 넷이 한 바퀴 이어진 그래프이고 고리는 나타나지 않습니다.
:::

:::counterexample[점 하나에 이웃이 무한히 많은 경우]
$V = \{0, 1, 2, \dots\}$이고 자연수 $k$마다 $c(0, k) = c(k, 0) = 1$, 나머지는 $0$이라 합시다. (i), (ii)는 성립하지만 $\operatorname{nb}(0)$이 모든 자연수의 집합이라 (iii)이 깨집니다. $c_0$을 유한 합으로 정할 수 없고, $0$에서 한 걸음에 갈 수 있는 점이 무한히 많아 (1)의 (iii)과 (2)의 (iii) 같은 말도 성립하지 않습니다.
:::

:::counterexample[두 덩어리로 나뉜 회로망]
$V = \{1, 2, 3, 4\}$에서 $c(1, 2) = c(2, 1) = 1$, $c(3, 4) = c(4, 3) = 1$이고 나머지가 $0$이면 회로망이지만 연결 회로망은 아닙니다. $A = \{1, 2\}$는 공집합도 $V$도 아닌데 $\partial A = \emptyset$이고, 모든 $r \ge 1$에서 $D_r(1) = \{1, 2\}$라서 $V$를 덮지 못합니다. (3)과 (4)에는 연결이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[고리만 있는 점이 연결 회로망에 들어 있을 수 있는가?]
점이 하나뿐일 때만 그렇습니다. $x$의 이웃이 $x$뿐이면 $\partial \{x\} = \emptyset$이므로, 연결 회로망이면 (4)에 의해 $V = \{x\}$입니다. 점이 둘 이상인 연결 회로망에서는 모든 점에서 $c_x > c(x, x)$입니다.
:::

:::check[두 점 사이의 $n$걸음 경로의 $n$은 어떤 값이 될 수 있는가?]
$V = \{1, 2\}$, $c(1, 2) = c(2, 1) = 1$이고 고리가 없으면 $1$에서 $2$로 가는 $n$걸음 경로는 $n$이 홀수일 때 하나 있고 짝수일 때는 없습니다. $c(1, 1) = 1$인 고리를 더하면 $1$에 한 번 머물 수 있으므로 $n \ge 1$인 모든 $n$에서 있습니다. 단순 경로는 두 경우 모두 $1$걸음인 것 하나뿐입니다.
:::
