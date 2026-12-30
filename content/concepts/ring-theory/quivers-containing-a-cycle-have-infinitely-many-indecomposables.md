---
title: 사이클이 있는 퀴버의 직기약 표현
title_en: Quivers Containing a Cycle Have Infinitely Many Indecomposable Representations
aliases: [사이클 퀴버, 고리나 겹화살표가 있는 퀴버의 직기약 표현, 직기약 표현이 끝없이 많은 퀴버, cycle quiver, quivers with loops or multiple arrows, infinitely many indecomposable representations]
kind: theorem
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 꼭짓점이 한 바퀴 둘러 이어진 퀴버를 사이클 퀴버라 한다. 화살표의 방향은 아무래도 좋다. 화살표 하나에 조르당 블록을 놓고 나머지에 항등함수를 놓으면 크기마다 직기약 표현이 하나씩 나온다. 그래서 고리, 두 꼭짓점을 잇는 두 화살표, 이음 그래프의 사이클 가운데 하나라도 있는 퀴버는 직기약 표현이 끝없이 많다.
requires: [set, function, finite-set, field, polynomial-ring, vector-space-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, jordan-block-over-a-ring, basis-of-quotient-of-polynomial-ring, module-of-a-linear-map, rational-and-jordan-normal-forms, endomorphism-ring-of-a-left-module, walk-and-path-in-a-graph, cycle-in-a-graph, tree, quiver, representation-of-a-quiver, extension-by-zero-from-a-subquiver, indecomposable-module, local-endomorphism-ring, indecomposable-modules-over-a-polynomial-ring]
proof: full
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Proposition 5.3.2, Corollary 5.3.3 의 증명, p.19; 9.3 Kronecker quiver representations, p.31"
    checked: original
    note: "형이 Ã_n(n ≥ 0)인 퀴버에서 방향을 아무렇게나 두고, 화살표 하나에 크기 p 이고 고윳값이 0 인 조르당 블록을, 나머지에 항등함수를 놓은 표현 X(p) 의 자기준동형환이 k[t]/(t^p) 와 동형이어서 직기약임을 적는다. (1)과 (2)가 이것이다. 부분 퀴버의 표현을 0 으로 늘려 큰 퀴버로 옮기는 것은 Corollary 5.3.3 의 증명에 있다. 이 항목은 자기준동형환의 계산을 풀어 적었고, 이런 부분 퀴버가 있을 조건을 고리, 두 화살표, 이음 그래프의 사이클로 적은 (3)을 더했다. 9.3 의 R_{p,λ} 는 크로네커 퀴버의 한 화살표에 항등함수를, 다른 화살표에 크기 p 인 조르당 블록을 놓은 표현이다. 예시 '크로네커 퀴버'의 X(m) 은 고윳값이 0 인 경우이고, 예시 '다른 고윳값'은 고윳값을 바꾼 것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Problem 5.3 (c), (d), p.79; Problem 5.4 (a), (c), p.80; Problem 5.39 (a), p.96–97"
    checked: original
    note: "Problem 5.4 는 직기약 표현이 유한 개인 퀴버를 finite type 이라 하고, 그런 퀴버에 고리가 없고 바탕 그래프가 딘킨 도형임을 이차형식이 양수라는 것과 Problem 5.3 으로 보이라고 한다. Problem 5.3 의 (c)는 딘킨 도형에 사이클이 없다는 것이다. 둘을 합하면 (5)의 내용이 들어 있다. 이 항목은 이차형식을 쓰지 않고 직기약 표현의 열을 만들어 얻는다. Problem 5.3 의 (d)는 변이 넷 이상 모이는 꼭짓점이 없다는 것이고, 반례 '사이클이 없어도 끝없이 많을 수 있다'의 퀴버에는 그런 꼭짓점이 있다. Problem 5.39 (a)는 복소수체 위에서, 길이 2 인 순환 퀴버의 한 화살표에 조르당 블록을, 다른 화살표에 항등사상을 놓은 표현이 직기약이고 둘씩 동형이 아님을 보이라는 문제이다. 꼭짓점이 둘인 사이클 퀴버를 이 방향으로 잡고 고윳값이 0 인 블록을 놓으면 (2)의 X(m) 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체 위 작은 행렬의 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$는 [[quiver|퀴버]]이다. 부분 퀴버, 고리, 이음 그래프 $G_Q$, 단순 퀴버는 그 항목의 것이고, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것, 숲은 [[tree|나무와 숲]]의 것이다. [[representation-of-a-quiver|표현]]과 $\operatorname{End}_Q$, $\cong$, 영으로 늘린 표현 $V'|^{Q}$([[extension-by-zero-from-a-subquiver|부분 퀴버의 표현을 영으로 늘리기]])를 쓴다. 조르당 블록 $J_m(0)$은 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 것이고 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이며, 직기약 표현은 [[indecomposable-module|직기약가군과 직기약 표현]]의 것이다.

**사이클 퀴버.** $n \ge 1$이라 하자. $Q$가 꼭짓점이 $n$개인 **사이클 퀴버**(cycle quiver)인 것은 정확히, $Q_0$의 원소를 한 번씩 늘어놓은 열 $i_1, \dots, i_n$과 $Q_1$의 원소를 한 번씩 늘어놓은 열 $a_1, \dots, a_n$이 있어서, $i_{n+1} = i_1$로 둘 때 $1 \le k \le n$인 모든 $k$에서 $\{\mathsf{s}(a_k), \mathsf{t}(a_k)\} = \{i_k, i_{k+1}\}$일 때이다. 화살표의 방향은 정하지 않는다. $n = 1$이면 고리 하나이고, $n = 2$이면 두 꼭짓점 사이의 두 화살표이다.

**표현 $X(m)$.** $Q$가 사이클 퀴버이고 위와 같은 두 열을 하나 정했다고 하자. $m \ge 1$일 때, 모든 꼭짓점에서 $F^m$이고, $1 \le k < n$인 $a_k$에서는 항등함수, $a_n$에서는 $T_{J_m(0)}$인 $Q$의 표현을 $X(m)$으로 쓴다.

다음이 성립한다.

1. (자기준동형) $Q$가 꼭짓점이 $n$개인 사이클 퀴버이고 $m, m' \ge 1$이라 하자. 묶음 $f = (f_i)$가 $X(m)$에서 $X(m')$으로의 사상인 것은 정확히, 모든 $f_i$가 같은 선형사상 $\varphi : F^m \to F^{m'}$이고 $\varphi \circ T_{J_m(0)} = T_{J_{m'}(0)} \circ \varphi$일 때이다. $\operatorname{End}_Q(X(m))$은 $F$-대수로서 $F[X]/X^mF[X]$와 동형이다.
2. (사이클 퀴버의 직기약 표현) $Q$가 꼭짓점이 $n$개인 사이클 퀴버이면 모든 $X(m)$은 직기약 표현이고, 모든 꼭짓점에서 차원이 $m$이며, $m \ne m'$이면 $X(m)$과 $X(m')$은 동형이 아니다.
3. (사이클 퀴버를 품을 조건) 퀴버 $Q$에 대하여 다음 셋은 동치이다.
   - (가) $Q$의 부분 퀴버 가운데 사이클 퀴버가 있다.
   - (나) $Q$에 고리가 있거나, $\{\mathsf{s}(a), \mathsf{t}(a)\} = \{\mathsf{s}(b), \mathsf{t}(b)\}$인 서로 다른 $a, b \in Q_1$이 있거나, $G_Q$에 사이클이 있다.
   - (다) $Q$가 단순 퀴버가 아니거나 $G_Q$가 숲이 아니다.
4. (직기약 표현이 끝없이 많다) (3)의 조건이 성립하면, $Q$의 유한차원 직기약 표현의 열 $Y(1), Y(2), Y(3), \dots$로서 $m \ne m'$이면 $Y(m)$과 $Y(m')$이 동형이 아닌 것이 있다. $Q'$이 사이클 퀴버인 부분 퀴버이면 $Y(m) = X(m)|^{Q}$로 잡을 수 있고, 그 차원은 $Q'$의 꼭짓점에서 $m$, 나머지 꼭짓점에서 $0$이다.
5. (유한 목록이 있으면) $Q$의 유한차원 직기약 표현 $Z_1, \dots, Z_N$이 있어 $Q$의 모든 유한차원 직기약 표현이 이 가운데 하나와 동형이면($N \ge 0$), $Q$는 단순 퀴버이고 $G_Q$는 숲이다. 특히 $Q$가 연결 퀴버이면 $G_Q$는 나무이다.
:::

:::english
$F$ is a field and $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ is a quiver. Subquivers, loops, the joining graph $G_Q$ and simple quivers are those of that item, cycles those of the item on cycles in a graph, and forests those of the item on trees and forests. Representations, $\operatorname{End}_Q$, $\cong$, and extensions by zero $V'|^{Q}$ are used. Jordan blocks $J_m(0)$ are those of the item on Jordan blocks over a ring, $T_A$ is that of the item on matrices and linear maps over a field, and indecomposable representations are those of the item on indecomposable modules and representations.

**Cycle quiver.** Let $n \ge 1$. $Q$ is a **cycle quiver** with $n$ vertices exactly when there are a sequence $i_1, \dots, i_n$ listing the elements of $Q_0$ once each and a sequence $a_1, \dots, a_n$ listing the elements of $Q_1$ once each such that, with $i_{n+1} = i_1$, $\{\mathsf{s}(a_k), \mathsf{t}(a_k)\} = \{i_k, i_{k+1}\}$ for all $k$ with $1 \le k \le n$. The directions of the arrows are not prescribed. If $n = 1$ it is a single loop, and if $n = 2$ it is two arrows between two vertices.

**The representation $X(m)$.** Let $Q$ be a cycle quiver, with two sequences as above fixed. For $m \ge 1$, $X(m)$ is the representation of $Q$ that is $F^m$ at every vertex, the identity function at $a_k$ for $1 \le k < n$, and $T_{J_m(0)}$ at $a_n$.

The following hold.

1. (Endomorphisms) Let $Q$ be a cycle quiver with $n$ vertices and $m, m' \ge 1$. A family $f = (f_i)$ is a morphism from $X(m)$ to $X(m')$ exactly when all $f_i$ are the same linear map $\varphi : F^m \to F^{m'}$ and $\varphi \circ T_{J_m(0)} = T_{J_{m'}(0)} \circ \varphi$. $\operatorname{End}_Q(X(m))$ is isomorphic to $F[X]/X^mF[X]$ as an $F$-algebra.
2. (Indecomposable representations of a cycle quiver) If $Q$ is a cycle quiver with $n$ vertices, then every $X(m)$ is an indecomposable representation, has dimension $m$ at every vertex, and $X(m)$ and $X(m')$ are not isomorphic if $m \ne m'$.
3. (When a quiver contains a cycle quiver) For a quiver $Q$ the following three are equivalent.
   - (a) Some subquiver of $Q$ is a cycle quiver.
   - (b) $Q$ has a loop, or there are distinct $a, b \in Q_1$ with $\{\mathsf{s}(a), \mathsf{t}(a)\} = \{\mathsf{s}(b), \mathsf{t}(b)\}$, or $G_Q$ has a cycle.
   - (c) $Q$ is not a simple quiver or $G_Q$ is not a forest.
4. (There is no end of indecomposable representations) If the condition of (3) holds, there is a sequence $Y(1), Y(2), Y(3), \dots$ of finite-dimensional indecomposable representations of $Q$ such that $Y(m)$ and $Y(m')$ are not isomorphic if $m \ne m'$. If $Q'$ is a subquiver that is a cycle quiver, one can take $Y(m) = X(m)|^{Q}$, whose dimension is $m$ at the vertices of $Q'$ and $0$ at the other vertices.
5. (If there is a finite list) If there are finite-dimensional indecomposable representations $Z_1, \dots, Z_N$ of $Q$ such that every finite-dimensional indecomposable representation of $Q$ is isomorphic to one of them ($N \ge 0$), then $Q$ is a simple quiver and $G_Q$ is a forest. In particular, if $Q$ is a connected quiver, $G_Q$ is a tree.
:::

## 직관

꼭짓점이 한 줄로 이어져 있으면 화살표마다의 동형사상을 기저를 잘 골라 모두 항등함수로 만들 수 있습니다. 첫 꼭짓점에서 기저를 고르고 화살표를 따라 옮기면 됩니다. 그런데 꼭짓점이 한 바퀴 둘러 이어져 있으면 처음 자리로 돌아왔을 때 옮겨 온 기저가 처음의 기저와 같다는 보장이 없습니다. 그 어긋남이 선형사상 $F^m \to F^m$ 하나로 남습니다.

$X(m)$은 이 어긋남을 화살표 $a_n$에 모아 놓은 표현입니다. $a_1, \dots, a_{n-1}$이 항등함수이므로 사상의 모든 성분이 같아야 하고, 남는 조건은 고리 퀴버의 것과 똑같습니다. 고리 퀴버의 직기약 표현은 조르당 블록의 크기마다 있으므로 사이클 퀴버에서도 그렇습니다.

방향을 따질 필요가 없다는 점이 중요합니다. 항등함수는 어느 쪽으로 놓아도 "양쪽의 성분이 같다"는 같은 조건을 주기 때문입니다. 방향 있는 순환이 없는 퀴버, 곧 경로 대수가 유한차원인 퀴버에서도 이음 그래프에 사이클이 있으면 직기약 표현이 끝없이 많습니다.

(5)는 분류를 시작할 때 살필 퀴버를 크게 줄여 줍니다. 직기약 표현이 유한 가지인 연결 퀴버를 찾으려면 나무 모양만 보면 됩니다. 나무 모양이라고 모두 유한 가지인 것은 아닙니다.

## 증명

:::idea
항등함수가 놓인 화살표는 양 끝의 성분이 같다고 말한다. 그런 화살표 $a_1, \dots, a_{n-1}$이 모든 꼭짓점을 잇는다. 그래서 사상은 $J_m(0)$과 맞물리는 선형사상 하나이고, 자기준동형환은 고리 퀴버에서 구한 국소환이다. 다른 퀴버로는 영으로 늘려 옮긴다.
:::

:::hint
$V_a$와 $W_a$가 모두 항등함수이면 $W_a \circ f_{\mathsf{s}(a)} = f_{\mathsf{t}(a)} \circ V_a$는 무엇을 말하는가? 화살표의 방향을 뒤집으면 달라지는가?
:::

:::hint
$G_Q$의 길이 $k$인 사이클은 서로 다른 변 $k$개를 지난다. 변마다 그 두 끝을 잇는 화살표를 하나씩 고른다.
:::

:::proof
**(1).** $f = (f_i)$를 선형사상 $f_i : F^m \to F^{m'}$의 묶음이라 하자. $1 \le k < n$이면 $X(m)$과 $X(m')$은 $a_k$에서 모두 항등함수이므로 $a_k$에서의 사상의 조건은 $f_{\mathsf{s}(a_k)} = f_{\mathsf{t}(a_k)}$이다. $\{\mathsf{s}(a_k), \mathsf{t}(a_k)\} = \{i_k, i_{k+1}\}$이므로 이것은 방향과 상관없이 $f_{i_k} = f_{i_{k+1}}$이라는 것과 같다. 따라서 $a_1, \dots, a_{n-1}$에서의 조건은 $f_{i_1} = f_{i_2} = \cdots = f_{i_n}$이라는 것과 같다. 이 공통의 선형사상을 $\varphi$라 하면 $a_n$에서의 조건은 $T_{J_{m'}(0)} \circ \varphi = \varphi \circ T_{J_m(0)}$이다.

$m' = m$이라 하자. [[module-of-a-linear-map|선형사상이 정하는 가군]]의 (5)에 의해 $\varphi \circ T_{J_m(0)} = T_{J_m(0)} \circ \varphi$인 선형사상 $\varphi$는 정확히 $T_{J_m(0)}$이 정하는 $F[X]$-가군 $F^m_{J_m(0)}$의 자기준동형이다. 따라서 $f$를 $\varphi$로 보내는 함수는 $\operatorname{End}_Q(X(m))$에서 $\operatorname{End}_{F[X]}(F^m_{J_m(0)})$으로의 전단사이고, 합과 상수배와 합성이 꼭짓점마다의 것이므로 $F$-대수의 동형사상이다. [[rational-and-jordan-normal-forms|유리 표준형과 조르당 표준형]]의 (1)에 의해 $F^m_{J_m(0)} \cong F[X]/X^mF[X]$이고, [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (1)의 (iii)과 (6), [[indecomposable-modules-over-a-polynomial-ring|고리 퀴버의 직기약 표현]]의 (2)에 의해 $\operatorname{End}_{F[X]}(F^m_{J_m(0)})$은 $F$-대수로 $F[X]/X^mF[X]$와 동형이다.

**(2).** $X$는 모닉 기약 다항식이므로 고리 퀴버의 직기약 표현의 (2)에 의해 $F[X]/X^mF[X]$와 동형인 $\operatorname{End}_{F[X]}(F[X]/X^mF[X])$는 국소환이다. (1)에 의해 $\operatorname{End}_Q(X(m))$도 국소환이고, $X(m)$은 영표현이 아니므로 [[local-endomorphism-ring|국소환과 직기약가군의 자기준동형환]]의 (5)에 의해 직기약 표현이다. 동형인 유한차원 표현은 꼭짓점마다의 차원이 같으므로([[representation-of-a-quiver|퀴버의 표현과 사상]]의 (4)의 (i)) $m \ne m'$이면 $X(m)$과 $X(m')$은 동형이 아니다.

**(3) (가)⇒(나).** 사이클 퀴버 $Q'$이 $Q$의 부분 퀴버이고 $i_1, \dots, i_n$, $a_1, \dots, a_n$이 정의의 두 열이라 하자. $n = 1$이면 $a_1$은 고리이다. $n = 2$이면 $a_1 \ne a_2$이고 둘의 양 끝의 집합은 모두 $\{i_1, i_2\}$이다. $n \ge 3$이라 하자. $1 \le k \le n$에서 $i_k \ne i_{k+1}$이고 $a_k$의 양 끝의 집합이 $\{i_k, i_{k+1}\}$이므로 $\{i_k, i_{k+1}\}$은 $G_Q$의 변이다. 따라서 $0 \le k \le n$에서 값이 $i_{k+1}$인 함수는 $G_Q$의 길이 $n$인 [[walk-and-path-in-a-graph|걸음]]이고, $0$과 $n$에서의 값이 같으며 $\{0, \dots, n - 1\}$에서 단사이므로 길이 $n$인 사이클이다.

**(나)⇒(가).** $a : i \to i$가 고리이면 꼭짓점 집합이 $\{i\}$, 화살표 집합이 $\{a\}$인 부분 퀴버([[quiver|퀴버]]의 (2)의 (i))는 $n = 1$인 사이클 퀴버이다. 서로 다른 $a$, $b$의 양 끝의 집합이 같다고 하자. 그 집합의 원소가 하나이면 $a$가 고리이므로 앞의 경우이고, $\{i, j\}$($i \ne j$)이면 꼭짓점 집합이 $\{i, j\}$, 화살표 집합이 $\{a, b\}$인 부분 퀴버는 $n = 2$인 사이클 퀴버이다. $w$가 $G_Q$의 길이 $n \ge 3$인 사이클이라 하자. $1 \le k \le n$에서 $i_k = w(k - 1)$로 두면 $i_1, \dots, i_n$은 서로 다르고, $i_{n+1} = w(n) = w(0) = i_1$이다. $\{i_k, i_{k+1}\}$은 $G_Q$의 변이므로 양 끝의 집합이 $\{i_k, i_{k+1}\}$인 $a_k \in Q_1$이 있다. 유한 개의 $k$마다 하나씩 고른다. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 이 $n$개의 변은 서로 다르므로 $a_1, \dots, a_n$도 서로 다르다. 꼭짓점 집합이 $\{i_1, \dots, i_n\}$, 화살표 집합이 $\{a_1, \dots, a_n\}$인 부분 퀴버는 사이클 퀴버이다.

**(나)⇔(다).** 단순 퀴버가 아니라는 것은 고리가 있거나 양 끝의 집합이 같은 서로 다른 두 화살표가 있다는 것이고, 숲이 아니라는 것은 사이클이 있다는 것이다.

**(4).** $Q'$이 사이클 퀴버인 $Q$의 부분 퀴버라 하고 $Q'$의 표현 $X(m)$으로 $Y(m) = X(m)|^{Q}$라 하자. (2)와 직기약가군과 직기약 표현의 (5)의 (iii)에 의해 $Y(m)$은 직기약 표현이다. 부분 퀴버의 표현을 영으로 늘리기의 (2)의 (iv)에 의해 $Y(m)$은 유한차원이고 차원은 진술한 대로이다. 그 (2)의 (i)에 의해 $m \ne m'$이면 $Y(m)$과 $Y(m')$은 동형이 아니다.

**(5).** $Q$가 단순 퀴버가 아니거나 $G_Q$가 숲이 아니라 하자. (3)과 (4)에 의해 어느 둘도 동형이 아닌 유한차원 직기약 표현 $Y(1), \dots, Y(N + 1)$이 있다. 각 $Y(m)$은 $Z_1, \dots, Z_N$ 가운데 하나와 동형이고, $N + 1 > N$이므로 $m \ne m'$인 두 $Y(m)$, $Y(m')$이 같은 $Z_j$와 동형이 되어 서로 동형이다. 이것은 모순이다. $Q$가 연결 퀴버이면 $G_Q$는 연결 그래프인 숲이므로 [[tree|나무]]이다.
:::

## 예시와 반례

:::example[크로네커 퀴버]
화살표가 $a, b : 1 \to 2$인 크로네커 퀴버는 $n = 2$인 사이클 퀴버입니다. $X(m)$은 $a$에 항등함수를, $b$에 $J_m(0)$을 놓은 표현입니다. $m = 1$이면 $a$가 항등함수이고 $b$가 $0$인 $F \to F$입니다. 이 퀴버에는 방향 있는 순환이 없고 경로 대수는 $4$차원이지만, 직기약 표현은 끝없이 많습니다.
:::

:::example[방향을 섞은 삼각형]
꼭짓점이 $1$, $2$, $3$이고 화살표가 $1 \to 2$, $3 \to 2$, $1 \to 3$인 퀴버는 $n = 3$인 사이클 퀴버입니다. $X(m)$의 사상은 $(\varphi, \varphi, \varphi)$ 꼴이고 $\varphi$는 $J_m(0)$과 교환합니다. $m = 2$이면 $\varphi$의 행렬은 $\begin{pmatrix} p & q \\ 0 & p \end{pmatrix}$이므로 자기준동형환은 $2$차원입니다.
:::

:::example[다른 고윳값]
$a_n$에 $J_m(0)$ 대신 $J_m(\lambda)$를 놓아도 같은 계산으로 직기약 표현을 얻습니다. $m = 1$이면 모든 꼭짓점이 $F$이고 $a_n$이 $\lambda$를 곱하는 표현입니다. $n \ge 2$인 사이클 퀴버에서도 $\lambda$가 다르면 동형이 아닙니다. 모든 성분이 같은 $\varphi \ne 0$이고 $\lambda'\varphi = \varphi\lambda$여야 하기 때문입니다. $F$가 무한집합이면 차원벡터 하나에도 동형이 아닌 직기약 표현이 끝없이 많습니다.
:::

:::counterexample[사이클이 없어도 끝없이 많을 수 있다]
(5)의 역은 성립하지 않습니다. 꼭짓점 $1, 2, 3, 4$에서 $5$로 화살표가 하나씩 있는 퀴버의 이음 그래프는 나무입니다. $F$가 무한집합일 때, $V_5 = F^2$ 안에 $e_1$, $e_2$, $e_1 + e_2$, $e_1 + \lambda e_2$가 생성하는 네 직선을 놓고 화살표에 포함을 놓은 표현을 봅시다. 자기준동형은 네 직선을 저마다 자기 자신으로 보내는 $F^2$의 선형사상입니다. 처음 셋을 보존하면 상수배이므로 이 표현은 직기약입니다. $\lambda$가 $0$과 $1$이 아니고 서로 다르면 동형이 아닙니다. 앞의 세 직선을 저마다 자기 자신으로 보내는 사상은 상수배뿐이고, 상수배는 넷째 직선을 바꾸지 못하기 때문입니다.
:::

:::counterexample[모든 화살표가 항등함수이면 크기를 키울 수 없다]
$n \ge 2$인 사이클 퀴버의 모든 꼭짓점에 $F^m$을, 모든 화살표에 항등함수를 놓으면 사상은 아무 선형사상 $\varphi$ 하나입니다. 자기준동형환이 $m \times m$ 행렬 전체의 환과 동형이므로 $m \ge 2$이면 직기약이 아닙니다. 한 화살표에 놓은 $J_m(0)$이 조각들을 붙들고 있는 것입니다.
:::

## 확인 질문

:::check[Jₘ(0) 을 놓을 화살표를 aₙ 대신 다른 것으로 골라도 될까요?]
됩니다. 정의의 두 열은 시작하는 자리를 바꾸어 늘어놓을 수 있으므로 어느 화살표든 마지막 $a_n$이 되게 할 수 있습니다. $J_m(0)$이 놓이지 않은 $n - 1$개의 화살표가 모든 꼭짓점을 잇는다는 것만 쓰입니다.
:::

:::check[X(m) 은 멱영표현일까요?]
퀴버의 방향에 달려 있습니다. 방향 있는 순환이 없으면 모든 유한차원 표현이 멱영표현입니다. 모든 화살표가 한 방향으로 도는 사이클 퀴버에서는 한 바퀴 도는 경로가 $J_m(0)$을 주고, $m$바퀴를 돌면 $J_m(0)^m = O$이므로 역시 멱영표현입니다. $J_m(0)$ 대신 $\lambda \ne 0$인 $J_m(\lambda)$를 놓으면 그렇지 않습니다.
:::
