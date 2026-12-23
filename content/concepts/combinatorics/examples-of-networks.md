---
title: 회로망의 예
title_en: Examples of Networks
aliases: [격자, 정수 격자, 나무 회로망, b진 나무, 반직선 회로망, 줄 회로망, integer lattice, lattice, regular tree, half-line network]
kind: proposition
field: combinatorics
msc: ["05C22", "05C63", "05C05"]
level: undergrad
summary: 이 강의가 되풀이해 쓰는 회로망을 정한다. 유한한 그래프의 변마다 전도도 1 을 준 회로망, 정수를 한 줄로 늘어놓은 회로망, d차원 격자, 뿌리에서 갈라져 나가는 나무가 모두 연결 회로망이라는 것과 각 점의 전도도의 합, 한 점에서 r 걸음 안에 갈 수 있는 점을 구한다.
requires: [weighted-network, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, maximum-of-finite-set, mathematical-induction, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, sum-over-a-finite-set, graph, degree-and-handshake-lemma, components-of-a-graph, tree, power-of-a-real-number]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "2.1.1 Random walks on lattices (p.64–65); 2.1.5 The escape probability as a limit of escape probabilities for finite graphs, 첫 문단 (p.68); 1.1.4 An electric network problem: the same problem?, 첫 문단 (p.4), Exercise 1.1.3 (p.6); 1.3.4 Effective resistance and the escape probability, 정육면체 (p.44), Exercise 1.3.7 (p.46); 2.1.7, Exercise 2.1.5 (p.72); 2.2.5 Trees are easy to analyze (p.77–80); 2.2.6 The full binary tree is too big (p.81)"
    checked: original
    note: "(3)의 격자는 출처 2.1.1(p.64)이 'we join each vertex by an undirected line segment to each of its 2d nearest neighbors' 로 만드는 d차원 격자이다. 출처의 꼭짓점은 좌표가 모두 정수인 R^d 의 점이고, 이 항목은 같은 자료를 {1, …, d} 에서 정수로 가는 함수로 적는다. 출처 2.1.5(p.68)는 원점까지의 거리를 변을 따라 가는 가장 짧은 경로의 길이로 정하고, 거리가 r 인 점의 모임이 2차원에서는 정사각형, 3차원에서는 팔면체로 보인다고 한다. (3)의 (iii)은 그 거리가 좌표의 절댓값의 합이라는 것을 증명한 것이다. (2)에서 J 가 {0, …, M} 이고 전도도가 모두 같은 경우는 출처 1.1.4(p.4)가 'We connect equal resistors in series' 로 만드는 회로망이고, Exercise 1.1.3(p.6)은 같은 줄에서 저항이 서로 다른 경우이다. (4)의 𝖳_{2,2} 는 출처 2.2.5(p.77)의 'full binary tree', 𝖳_{3,2} 는 같은 소절(p.80)의 'the tree homogeneous of degree three' 와 같은 모양이다. 출처는 나무를 회로가 없는 그래프로 말하고 그림으로 보이며, 이 항목은 꼭짓점을 자연수의 유한 열로 적어 하나의 집합으로 정한다. 직관의 바둑판과 정글짐은 출처 p.65 가 2차원 격자를 'streets and avenues', 3차원 격자를 'jungle gym' 에 견주는 것과 같은 그림이다. 예시 '정육면체의 단위 전도도 회로망'은 출처 1.3.4(p.44)의 'a unit cube of unit resistors' 이고 Exercise 1.3.7(p.46)도 이 위의 걷기를 묻는다. 예시 '전도도가 두 배씩 커지는 반직선'은 n 과 n + 1 사이의 저항이 1/2^n 인 양쪽으로 끝없는 줄을 다루는 Exercise 2.1.5(p.72)에서 n 이 0 이상인 쪽만 남긴 것이다. 예시 '2차원 격자와 나무의 점의 개수'의 비교는 2.2.6(p.81)에 있는데, 출처는 반지름 r 인 공의 점의 개수가 이 나무들에서는 r 에 대해 지수적으로 늘고 격자에서는 그보다 훨씬 느리게 는다고 말한다."
  - ref: markowsky-palacios-sum-rules-for-effective-resistances
    loc: "3 Foster's Theorems and electric resistance on infinite graphs - a summary of the literature (p.6)"
    checked: original
    note: "출처 p.6 의 'infinite homogeneous binary tree' 는 회로가 없고 모든 꼭짓점의 차수가 3 인 무한 그래프이고, 𝖳_{3,2} 와 같은 모양이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $c_V$, 고리, $n$걸음 경로, 연결 회로망과 $D_r(o)$는 [[weighted-network|회로망과 전도도]]의 것이다. 그래프 $G = (V, E)$는 [[graph|그래프]], 차수 $\deg_G(x)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 절댓값은 [[absolute-value]], $0$ 이상인 정수를 지수로 하는 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다.

1. (그래프) $G = (V, E)$가 모든 꼭짓점의 차수가 $1$ 이상인 그래프이면, 회로망과 전도도의 (5)의 (i)의 회로망 $(V, c^G)$에서 $c^G_x = \deg_G(x)$이고 $c^G_V = 2|E|$이다. 이것을 $G$의 **단위 전도도 회로망**이라 한다.
2. (줄 회로망) $J$가 다음 셋 가운데 하나라 하자: 자연수 $M$에 대한 $\{0, \dots, M\}$, $0$ 이상인 정수 전체의 집합, $\mathbb{Z}$. $k \in J$이고 $k + 1 \in J$인 정수 $k$마다 양의 실수 $\gamma_k$가 정해져 있다고 하자. 그런 $k$에서 $c(k, k + 1) = c(k + 1, k) = \gamma_k$로 두고 나머지 쌍에서 $c = 0$으로 둔다. $(J, c)$를 전도도 $\gamma_k$의 **줄 회로망**이라 하고, $J$에 따라 차례로 **구간**, **반직선**, **직선** 회로망이라 한다.
   - (i) $(J, c)$는 고리가 없는 연결 회로망이고, $\operatorname{nb}(k)$는 $k - 1$과 $k + 1$ 가운데 $J$에 드는 것의 집합이다.
   - (ii) $k - 1$, $k + 1 \in J$이면 $c_k = \gamma_{k-1} + \gamma_k$이다. 구간과 반직선에서 $c_0 = \gamma_0$이고, 구간에서 $c_M = \gamma_{M-1}$이다.
   - (iii) $0$ 이상인 모든 정수 $r$에서 $D_r(0) = \{k \in J : |k| \le r\}$이다.
3. (격자) $d$가 자연수라 하자. $\{1, \dots, d\}$에서 $\mathbb{Z}$로의 함수 전체의 집합을 $\mathbb{Z}^d$로 쓴다. $x \in \mathbb{Z}^d$에 대하여 $\|x\|_1 = \sum_{i=1}^{d} |x(i)|$로 쓰고, $i$에서 값이 $1$이고 다른 곳에서 값이 $0$인 원소를 $e_i$, 모든 값이 $0$인 원소를 $0$으로 쓴다. 덧셈과 뺄셈은 값마다 한다. $\|y - x\|_1 = 1$이면 $c(x, y) = 1$, 아니면 $c(x, y) = 0$으로 둔다. $(\mathbb{Z}^d, c)$를 **$d$차원 격자**(lattice)라 한다.
   - (i) 격자는 고리가 없는 연결 회로망이다. $\operatorname{nb}(x)$는 $x + e_i$와 $x - e_i$($1 \le i \le d$)의 집합이고 원소가 $2d$개이다. 따라서 $c_x = 2d$이다.
   - (ii) $a \in \mathbb{Z}^d$이면 모든 $x$, $y$에서 $c(x + a, y + a) = c(x, y)$이다.
   - (iii) $D_r(0) = \{x \in \mathbb{Z}^d : \|x\|_1 \le r\}$이다. $\mathbb{Z}^d$는 무한집합이다.
4. (나무) $a$, $b$가 자연수라 하자. $n$이 $0$ 이상인 정수이고 $t(1) \le a$, $2 \le i \le n$에서 $t(i) \le b$인 함수 $t : \{1, \dots, n\} \to \mathbb{N}$ 전체의 집합을 $L_n$이라 하고, $t \in L_n$에 대하여 $|t| = n$을 $t$의 **깊이**라 한다. $L_0$의 원소는 빈 열 $\emptyset$ 하나이다. 모든 $L_n$의 합집합을 $\mathsf{T}_{a,b}$라 한다. $t \in L_n$이고 $j$가 $n = 0$이면 $j \le a$, $n \ge 1$이면 $j \le b$인 자연수일 때, $t$의 끝에 $j$를 덧붙인 $L_{n+1}$의 원소를 $t^{\frown} j$로 쓴다. 두 원소 가운데 하나가 다른 하나의 끝에 자연수 하나를 덧붙인 것이면 $c = 1$, 아니면 $c = 0$으로 둔다.
   - (i) $(\mathsf{T}_{a,b}, c)$는 고리가 없는 연결 회로망이고 $\mathsf{T}_{a,b}$는 무한집합이다. $c_\emptyset = a$이고, $t \ne \emptyset$이면 $c_t = b + 1$이다.
   - (ii) $D_r(\emptyset) = \{t \in \mathsf{T}_{a,b} : |t| \le r\}$이고, $n \ge 1$이면 $|L_n| = a\, b^{n-1}$이다.
   - (iii) $\mathsf{T}_{b,b}$를 **$b$진 나무**라 한다. 거기서는 점마다 끝에 덧붙일 수 있는 자연수가 $b$개이다. $\mathsf{T}_{b+1,b}$에서는 모든 점 $t$에서 $c_t = b + 1$이다.
:::

:::english
A network $(V, c)$, $\operatorname{nb}(x)$, $c_x$, $c_V$, loops, $n$-step paths, connected networks and $D_r(o)$ are as in the entry on networks and conductances. A graph $G = (V, E)$ is as in the entry on graphs, the degree $\deg_G(x)$ is as in the entry on degree and the handshake lemma, and connected graphs are as in the entry on connected graphs and components. Sums over a finite set are as in the entry on such sums, absolute values are as in the entry on absolute value, and powers with nonnegative integer exponents are as in the entry on powers of a real number.

1. (Graphs) If $G = (V, E)$ is a graph in which every vertex has degree at least $1$, then in the network $(V, c^G)$ of (5) (i) of the entry on networks and conductances we have $c^G_x = \deg_G(x)$ and $c^G_V = 2|E|$. We call it the **unit conductance network** of $G$.
2. (Line networks) Let $J$ be one of the following three: $\{0, \dots, M\}$ for a natural number $M$, the set of all nonnegative integers, or $\mathbb{Z}$. For each integer $k$ with $k \in J$ and $k + 1 \in J$ let a positive real number $\gamma_k$ be given. For such $k$ put $c(k, k + 1) = c(k + 1, k) = \gamma_k$, and put $c = 0$ for all other pairs. We call $(J, c)$ the **line network** with conductances $\gamma_k$ and, according to $J$, an **interval**, **half-line** or **full-line** network.
   - (i) $(J, c)$ is a connected network without loops, and $\operatorname{nb}(k)$ is the set of those of $k - 1$ and $k + 1$ that lie in $J$.
   - (ii) If $k - 1$, $k + 1 \in J$, then $c_k = \gamma_{k-1} + \gamma_k$. For an interval and a half-line $c_0 = \gamma_0$, and for an interval $c_M = \gamma_{M-1}$.
   - (iii) $D_r(0) = \{k \in J : |k| \le r\}$ for every nonnegative integer $r$.
3. (Lattices) Let $d$ be a natural number. We write $\mathbb{Z}^d$ for the set of all functions from $\{1, \dots, d\}$ to $\mathbb{Z}$. For $x \in \mathbb{Z}^d$ we write $\|x\|_1 = \sum_{i=1}^{d} |x(i)|$; we write $e_i$ for the element with value $1$ at $i$ and $0$ elsewhere, and $0$ for the element all of whose values are $0$. Addition and subtraction are carried out value by value. Put $c(x, y) = 1$ if $\|y - x\|_1 = 1$ and $c(x, y) = 0$ otherwise. We call $(\mathbb{Z}^d, c)$ the **$d$-dimensional lattice**.
   - (i) The lattice is a connected network without loops. $\operatorname{nb}(x)$ is the set of all $x + e_i$ and $x - e_i$ ($1 \le i \le d$) and has $2d$ elements. Hence $c_x = 2d$.
   - (ii) If $a \in \mathbb{Z}^d$, then $c(x + a, y + a) = c(x, y)$ for all $x$, $y$.
   - (iii) $D_r(0) = \{x \in \mathbb{Z}^d : \|x\|_1 \le r\}$. The set $\mathbb{Z}^d$ is infinite.
4. (Trees) Let $a$, $b$ be natural numbers. For a nonnegative integer $n$ let $L_n$ be the set of all functions $t : \{1, \dots, n\} \to \mathbb{N}$ with $t(1) \le a$ and $t(i) \le b$ for $2 \le i \le n$, and for $t \in L_n$ call $|t| = n$ the **depth** of $t$. The only element of $L_0$ is the empty sequence $\emptyset$. Let $\mathsf{T}_{a,b}$ be the union of all the $L_n$. If $t \in L_n$ and $j$ is a natural number with $j \le a$ when $n = 0$ and $j \le b$ when $n \ge 1$, we write $t^{\frown} j$ for the element of $L_{n+1}$ obtained by appending $j$ to $t$. Put $c = 1$ for two elements if one is obtained from the other by appending one natural number, and $c = 0$ otherwise.
   - (i) $(\mathsf{T}_{a,b}, c)$ is a connected network without loops, and $\mathsf{T}_{a,b}$ is an infinite set. We have $c_\emptyset = a$, and $c_t = b + 1$ if $t \ne \emptyset$.
   - (ii) $D_r(\emptyset) = \{t \in \mathsf{T}_{a,b} : |t| \le r\}$, and $|L_n| = a\, b^{n-1}$ for $n \ge 1$.
   - (iii) We call $\mathsf{T}_{b,b}$ the **$b$-ary tree**. There every point has $b$ natural numbers that can be appended to it. In $\mathsf{T}_{b+1,b}$ we have $c_t = b + 1$ at every point $t$.
:::

## 직관

네 가지 모두 그림으로 그릴 수 있는 회로망입니다. 그래프는 변마다 저항이 $1$인 도선을 놓은 것이고, 줄 회로망은 저항을 한 줄로 이은 것입니다. $1$차원 격자는 전도도가 모두 $1$인 직선 회로망과 점의 이름만 다릅니다. $2$차원 격자는 바둑판, $3$차원 격자는 정글짐 같은 뼈대입니다.

격자에서 한 걸음은 좌표 하나를 $1$만큼 바꾸므로 $\|x\|_1$은 원점에서 $x$까지 가는 데 필요한 걸음의 수입니다. 그래서 $D_r(0)$은 $2$차원에서 마름모 모양이고, 그 점의 개수는 $r$이 커질 때 $r^2$에 비례하는 빠르기로 늘어납니다. 나무에서는 같은 $D_r(\emptyset)$의 점이 $b \ge 2$이면 $b^r$에 비례하는 빠르기로 늘어납니다.

나무의 점은 뿌리 $\emptyset$에서 그 점까지 가며 고른 갈림길의 번호를 차례로 적은 열입니다. 뿌리에서는 $a$갈래, 다른 점에서는 위로 $b$갈래와 아래로 한 갈래가 있습니다. $a = b = 1$이면 갈림길이 없어서 전도도가 모두 $1$인 반직선 회로망과 같은 모양이 됩니다. 조합론과 그래프 이론 강의의 [[tree|나무]]는 유한한 그래프에 대한 정의이고, 점이 무한히 많은 $\mathsf{T}_{a,b}$의 이름 "$b$진 나무"는 이 항목이 따로 정한 말입니다.

## 증명

:::idea
이웃을 직접 적어 회로망의 조건을 확인하고, $D_r$은 "한 걸음에 $|k|$, $\|x\|_1$, 깊이가 많아야 $1$ 변한다"는 것과 "그 값이 양수이면 $1$ 줄이는 이웃이 있다"는 것으로 구한다. 연결은 모든 점이 어떤 $D_r$에 든다는 것에서 따른다.
:::

:::hint
$V$의 함수 $\lambda$가 $0$ 이상인 정수를 값으로 갖고, $\lambda(x) = 0$인 점이 $o$ 하나뿐이며, 이웃한 두 점에서 $\lambda$의 차가 $1$ 이하이고, $\lambda(x) \ge 1$인 점에 $\lambda$가 $1$ 작은 이웃이 있으면 $D_r(o) = \{x : \lambda(x) \le r\}$입니다.
:::

:::proof
정수의 순서와 계산은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것으로, 회로망에 관한 사실은 [[weighted-network|회로망과 전도도]]의 번호로 인용한다.

**보조정리.** $(V, c)$가 회로망이고 $o \in V$이며 $\lambda$가 $V$에서 $0$ 이상인 정수의 집합으로의 함수라 하자. (가) $\lambda(x) = 0$인 것은 정확히 $x = o$일 때이고, (나) $y \in \operatorname{nb}(x)$이면 $\lambda(y) \le \lambda(x) + 1$이며, (다) $\lambda(x) \ge 1$이면 $\lambda(y) = \lambda(x) - 1$인 $y \in \operatorname{nb}(x)$가 있다고 하자. 그러면 $0$ 이상인 모든 정수 $r$에서 $D_r(o) = \{x \in V : \lambda(x) \le r\}$이고 $(V, c)$는 연결 회로망이다.

증명. $\omega$가 $o$에서 $x$로 가는 $n$걸음 경로이면 (나)와 $h$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\lambda(\omega(h)) \le h$이므로 $\lambda(x) \le n$이다. 따라서 $x \in D_r(o)$이면 $\lambda(x) \le r$이다. 거꾸로 $\lambda(x) = m$이면 $o$에서 $x$로 가는 $m$걸음 경로가 있다는 것을 $m$에 대한 귀납법으로 보인다. $m = 0$이면 (가)에 의해 $x = o$이고 $0$걸음 경로가 있다. $\lambda(x) = m + 1$이면 (다)의 $y$에 대하여 $o$에서 $y$로 가는 $m$걸음 경로가 있고, $x \in \operatorname{nb}(y)$이므로 (2)의 (i)로 한 걸음을 잇는다. 따라서 $\lambda(x) \le r$이면 $x \in D_r(o)$이다. 모든 점은 어떤 $D_r(o)$에 들고, (2)의 (i)에 의해 $x$에서 $o$로 가는 경로와 $o$에서 $y$로 가는 경로를 이을 수 있으므로 $(V, c)$는 연결 회로망이다.

**(1)의 증명.** 첫 식은 (5)의 (i)이다. 악수 보조정리의 (2)에 의해 $c^G_V = \sum_{x \in V} \deg_G(x) = 2|E|$이다.

**(2)의 증명.** $c$는 대칭이고 값이 $0$ 이상이며, $c(k, l) > 0$인 것은 정확히 $k, l \in J$이고 $l = k + 1$이거나 $l = k - 1$일 때이다. $J$는 두 점 이상이고, 구간에서 $k < M$이면 $k + 1 \in J$, $k = M$이면 $M \ge 1$이므로 $k - 1 \in J$이다. 반직선과 직선에서는 늘 $k + 1 \in J$이다. 따라서 $\operatorname{nb}(k)$는 공집합이 아니고 원소가 많아야 $2$개이다. (ii)는 $c_k$의 정의이다. (iii)과 연결은 보조정리를 $o = 0$, $\lambda(k) = |k|$로 쓴다. (가)는 [[absolute-value]]의 (2)이다. $|k \pm 1| \le |k| + 1$이므로 (나)가 성립한다. $k \ge 1$이면 $k - 1 \in J$이고 $|k - 1| = |k| - 1$이며, $k \le -1$이면 $J = \mathbb{Z}$이고 $|k + 1| = |k| - 1$이므로 (다)가 성립한다.

**(3)의 증명.** (i) $\|y - x\|_1 = \|x - y\|_1$이므로 $c$는 대칭이고 $\|0\|_1 = 0$이므로 고리가 없다. $z \in \mathbb{Z}^d$가 $\|z\|_1 = 1$이라 하자. $|z(i)|$는 $0$ 이상인 정수이고 모두 $0$이면 합이 $0$이므로 $|z(i)| \ge 1$인 $i$가 있다. 나머지 자리의 합은 $1 - |z(i)| \le 0$이고 $0$ 이상인 항의 합이므로 $|z(i)| = 1$이고 나머지 자리의 값은 모두 $0$이다. 곧 $z = e_i$이거나 $z = -e_i$이다. 거꾸로 $\|e_i\|_1 = \|-e_i\|_1 = 1$이다. 따라서 $\operatorname{nb}(x) = \{x + e_i, x - e_i : 1 \le i \le d\}$이다. $e_1, \dots, e_d, -e_1, \dots, -e_d$는 $0$이 아닌 값을 갖는 자리와 그 값이 서로 달라 $2d$개의 서로 다른 원소이므로 $|\operatorname{nb}(x)| = 2d$이고, 유한집합 위의 합의 (4)의 (iv)에 의해 $c_x = 2d$이다.

(ii) $(y + a) - (x + a) = y - x$이다.

(iii) 보조정리를 $o = 0$, $\lambda(x) = \|x\|_1$로 쓴다. (가) $0$ 이상인 항의 합이 $0$인 것은 정확히 모든 항이 $0$일 때이다. (나) $|x(i) \pm 1| \le |x(i)| + 1$이고 다른 항은 그대로이다. (다) $\|x\|_1 \ge 1$이면 $x(i) \ne 0$인 $i$가 있다. $x(i) > 0$이면 $y = x - e_i$, $x(i) < 0$이면 $y = x + e_i$로 두면 $\|y\|_1 = \|x\|_1 - 1$이다. 그래서 연결 회로망이고 $D_r(0)$은 진술과 같다. $\mathbb{Z}^d$가 유한집합이면 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 $\{x(1) : x \in \mathbb{Z}^d\} = \mathbb{Z}$가 최댓값을 가져야 하는데, 정수 $k$마다 $k + 1$이 있으므로 그럴 수 없다([[image-of-finite-set|유한집합의 상]]의 (1)).

**(4)의 증명.** (i) $c$는 대칭이다. 덧붙이면 깊이가 $1$ 커지므로 고리가 없다. $t \in L_n$, $n \ge 1$이면 $t$는 $t$의 $\{1, \dots, n - 1\}$로의 제한 $t'$에 $t(n)$을 덧붙인 것이고, $t = s^{\frown} j$이면 $s = t'$, $j = t(n)$이다. 따라서 $\operatorname{nb}(t)$는 깊이가 $n - 1$인 $t'$과 깊이가 $n + 1$이고 서로 다른 $t^{\frown} 1, \dots, t^{\frown} b$로 이루어져 원소가 $b + 1$개이다. $\operatorname{nb}(\emptyset)$은 $\emptyset^{\frown} 1, \dots, \emptyset^{\frown} a$로 이루어져 원소가 $a$개이다. 그래서 회로망이고 $c_\emptyset = a$, $c_t = b + 1$이다. 보조정리를 $o = \emptyset$, $\lambda(t) = |t|$로 쓰면 연결이라는 것과 (ii)의 첫 문장을 얻는다. $n$마다 모든 값이 $1$인 원소가 $L_n$에 있으므로 $\{|t| : t \in \mathsf{T}_{a,b}\}$는 $0$ 이상인 정수 전체이고, (3)의 끝과 같은 까닭으로 $\mathsf{T}_{a,b}$는 무한집합이다.

(ii) $L_1$의 원소는 $a$개이다. $n \ge 1$이면 $(t, j)$를 $t^{\frown} j$로 보내는 함수 $L_n \times \{1, \dots, b\} \to L_{n+1}$이 전단사이므로 유한집합 위의 합의 (7)에 의해 $|L_{n+1}| = |L_n|\, b$이다. 귀납법으로 $|L_n| = a\, b^{n-1}$이다.

(iii) (i)에서 $a = b$, $a = b + 1$로 둔 것이다.
:::

## 예시와 반례

:::example[정육면체의 단위 전도도 회로망]
꼭짓점이 $\{0, 1\}$의 원소의 길이 $3$인 열 $8$개이고 한 자리만 다른 두 열을 변으로 이은 그래프를 $G$라 합시다. 모든 꼭짓점의 차수가 $3$이므로 $c^G_x = 3$이고 $c^G_V = 24$입니다. (1)에 의해 변은 $12$개입니다. $o = (0, 0, 0)$에서 $D_0(o)$, $D_1(o)$, $D_2(o)$, $D_3(o)$의 점은 차례로 $1$, $4$, $7$, $8$개입니다.
:::

:::example[전도도가 두 배씩 커지는 반직선]
반직선 회로망에서 $\gamma_k = 2^k$으로 두면 $c_0 = 1$이고 $k \ge 1$이면 $c_k = 2^{k-1} + 2^k = 3 \cdot 2^{k-1}$입니다. 점 $k \ge 1$에 붙은 전도도 가운데 오른쪽 몫은 $2^k / (3 \cdot 2^{k-1}) = \tfrac{2}{3}$이고 왼쪽 몫은 $\tfrac{1}{3}$입니다.
:::

:::example[2차원 격자와 나무의 점의 개수]
$2$차원 격자에서 $\|x\|_1 \le 2$인 점은 $1 + 4 + 8 = 13$개이고 $\|x\|_1 \le 3$인 점은 $25$개입니다. $\mathsf{T}_{3,2}$에서 깊이가 $2$ 이하인 점은 $1 + 3 + 6 = 10$개, 깊이가 $3$ 이하인 점은 $22$개입니다. 깊이를 $6$까지 늘리면 격자는 $85$개이고 나무는 $190$개라서 나무가 앞서 있습니다.
:::

:::counterexample[대각선 이웃까지 이은 바둑판]
$\mathbb{Z}^2$에서 $x \ne y$이고 $|x(1) - y(1)| \le 1$, $|x(2) - y(2)| \le 1$일 때 $c(x, y) = 1$로 두면 역시 연결 회로망이지만 이 항목의 격자는 아닙니다. 이웃이 $8$개라 $c_x = 8$이고, 원점에서 값이 $(1, 1)$인 점까지 한 걸음에 갑니다. $D_r(0)$은 두 좌표의 절댓값이 모두 $r$ 이하인 점의 집합이 됩니다.
:::

## 확인 질문

:::check[1차원 격자와 직선 회로망은 어떻게 다른가?]
$\mathbb{Z}^1$의 원소는 $\{1\}$에서 $\mathbb{Z}$로의 함수이고 직선 회로망의 점은 정수입니다. $x$를 $x(1)$로 보내는 전단사는 $1$차원 격자의 전도도를 $\gamma_k = 1$인 직선 회로망의 전도도로 옮깁니다. [[weighted-network|회로망과 전도도]]의 (6)에 의해 이웃, 경로, $D_r$에 관한 말은 이 전단사로 그대로 옮겨집니다.
:::

:::check[$\mathsf{T}_{2,1}$ 은 어떤 모양인가?]
뿌리에서 두 갈래가 나가고 그 뒤로는 갈라지지 않으므로 직선 회로망의 모양입니다. 첫 값이 $1$인 깊이 $n$의 점을 $n$으로, 첫 값이 $2$인 깊이 $n$의 점을 $-n$으로, $\emptyset$을 $0$으로 보내면 전도도가 모두 $1$인 직선 회로망으로 옮겨집니다. 모든 점에서 $c_t = 2$이고 (4)의 (iii)의 $b = 1$인 경우입니다.
:::
