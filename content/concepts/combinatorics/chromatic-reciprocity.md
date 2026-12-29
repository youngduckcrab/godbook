---
title: 채색다항식의 상호 법칙
title_en: Reciprocity for the Chromatic Polynomial
aliases: [비순환 방향, 그래프의 방향, 스탠리의 비순환 방향 정리, acyclic orientation, orientation of a graph, Stanley's theorem on acyclic orientations, chromatic reciprocity]
kind: theorem
field: combinatorics
msc: ["05C31", "05C15", "06A07"]
level: undergrad
summary: "그래프의 변마다 방향을 정하되 방향을 따라 돌아오는 길이 없게 하면 꼭짓점 집합에 부분순서가 생긴다. 올바른 색칠은 이런 방향을 하나씩 정하므로 채색다항식은 순서다항식들의 합으로 쓰인다. 여기서 채색다항식에 음의 정수를 넣은 값의 뜻을 얻고, 특히 −1 을 넣으면 부호를 빼고 이런 방향의 개수가 나온다."
requires: [graph, graph-coloring, chromatic-polynomial, chromatic-polynomial-examples, tree, evaluation-homomorphism, partial-order, order-preserving-map, polynomial-function, coefficients-of-polynomial-function, order-polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "6.3.3 절 Theorem 6.3.5 와 Corollary 6.3.6, p.99; 6.4 절의 예 3 (Braid arrangement), p.102; 7.7.2 절 Colorings 와 Acyclic orientations, p.123–124"
    checked: original
    note: "출처는 방향을 준 변을 따라 도는 사이클이 없는 방향을 정하고, 그 개수가 채색다항식의 −1 에서의 값의 절댓값과 같다는 것을 초평면 배치의 영역의 개수로 증명한다. (4)가 이것이다. 여기서는 초평면 배치를 쓰지 않고 순서다항식의 상호 법칙에서 얻으며, −1 이 아닌 음의 정수에서의 값인 (3)도 함께 적는다. 7.7.2 절은 채색다항식을 텃 다항식으로 적은 식과, 비순환 방향의 수가 텃 다항식의 (2, 0) 에서의 값이라는 것을 증명 없이 적으며, 둘을 합쳐도 (4)가 나온다. 예시 '삼각형' 은 6.4 절의 예 3 에서 n = 3 인 경우이다. 그 예는 완전그래프의 채색다항식에 해당하는 식과 영역의 수 n! 을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G = (V, E)$는 [[graph|그래프]]이고 $d = |V|$이다. $V \ne \emptyset$이므로 $d \ge 1$이다. 올바른 $n$-색칠은 [[graph-coloring|꼭짓점 색칠과 채색수]], $\operatorname{Chr}_G$는 [[chromatic-polynomial|채색다항식]], $\operatorname{Op}_Q$와 $\operatorname{Op}^{<}_Q$는 [[order-polytope|순서 다포체와 순서다항식]]의 것이다.

**방향.** $o \subseteq V \times V$가 $G$의 **방향**(orientation)인 것은 정확히 다음 두 조건이 성립할 때이다.

- $(u, v) \in o$이면 $\{u, v\} \in E$이다.
- $\{u, v\} \in E$이면 $(u, v)$와 $(v, u)$ 가운데 정확히 하나가 $o$에 든다.

곧 변마다 두 끝 가운데 어느 쪽에서 어느 쪽으로 가는지를 정한 것이다.

**비순환 방향.** $k \ge 1$이고 $1 \le i \le k$인 모든 $i$에서 $(v_{i-1}, v_i) \in o$인 $V$의 원소의 열 $v_0, v_1, \dots, v_k$를 $v_0$에서 $v_k$까지 $o$를 따라가는 열이라 하자. $v_0 = v_k$인 이런 열이 없으면 $o$를 $G$의 **비순환 방향**(acyclic orientation)이라 한다. $G$의 비순환 방향 전체의 집합을 $\operatorname{Ao}(G)$로 쓴다. 이것은 유한집합이다. [[tree|비순환 그래프]]는 방향이 없는 그래프에 관한 다른 말이다.

다음이 성립한다. $n$은 자연수이다.

1. (비순환 방향이 정하는 순서) $o \in \operatorname{Ao}(G)$라 하자. $u = v$이거나 $u$에서 $v$까지 $o$를 따라가는 열이 있는 것을 $u \preceq_o v$로 쓰면, $\preceq_o$는 $V$ 위의 [[partial-order|부분순서]]이다. $Q_o = (V, \preceq_o)$로 쓴다. 함수 $f : V \to \{1, \dots, n\}$이 $Q_o$에서 [[order-preserving-map|순서를 지키는]] 것은 정확히 모든 $(u, v) \in o$에서 $f(u) \le f(v)$일 때이고, 엄격하게 순서를 지키는 것은 정확히 모든 $(u, v) \in o$에서 $f(u) < f(v)$일 때이다.
2. (자연수에서의 값)
   $$
   \operatorname{Chr}_G(n) = \sum_{o \in \operatorname{Ao}(G)} \operatorname{Op}^{<}_{Q_o}(n)
   $$
   이다.
3. (상호 법칙)
   $$
   (-1)^d \operatorname{Chr}_G(-n) = \sum_{o \in \operatorname{Ao}(G)} \operatorname{Op}_{Q_o}(n)
   $$
   이다. 곧 $(-1)^d \operatorname{Chr}_G(-n)$은, $o$가 $G$의 비순환 방향이고 $f : V \to \{1, \dots, n\}$이 모든 $(u, v) \in o$에서 $f(u) \le f(v)$인 함수인 순서쌍 $(o, f)$의 개수이다. $f$는 올바른 색칠이 아니어도 된다.
4. (비순환 방향의 개수) $(-1)^d \operatorname{Chr}_G(-1) = |\operatorname{Ao}(G)|$이다.
:::

:::english
$G = (V, E)$ is a graph and $d = |V|$. Since $V \ne \emptyset$, we have $d \ge 1$. Proper $n$-colorings are those of the entry on vertex colorings, $\operatorname{Chr}_G$ is the chromatic polynomial, and $\operatorname{Op}_Q$ and $\operatorname{Op}^{<}_Q$ are those of the entry on order polytopes and order polynomials.

**Orientations.** $o \subseteq V \times V$ is an **orientation** of $G$ exactly when the following two conditions hold.

- If $(u, v) \in o$, then $\{u, v\} \in E$.
- If $\{u, v\} \in E$, then exactly one of $(u, v)$ and $(v, u)$ is in $o$.

That is, for each edge it is decided from which end to which end it goes.

**Acyclic orientations.** Call a sequence $v_0, v_1, \dots, v_k$ of elements of $V$ with $k \ge 1$ and $(v_{i-1}, v_i) \in o$ for all $i$ with $1 \le i \le k$ a sequence following $o$ from $v_0$ to $v_k$. If there is no such sequence with $v_0 = v_k$, then $o$ is called an **acyclic orientation** of $G$. The set of all acyclic orientations of $G$ is written $\operatorname{Ao}(G)$. It is a finite set. An acyclic graph is a different notion, about graphs without orientation.

The following hold. $n$ is a natural number.

1. (The order given by an acyclic orientation) Let $o \in \operatorname{Ao}(G)$. Write $u \preceq_o v$ when $u = v$ or there is a sequence following $o$ from $u$ to $v$. Then $\preceq_o$ is a partial order on $V$. We write $Q_o = (V, \preceq_o)$. A function $f : V \to \{1, \dots, n\}$ is order-preserving on $Q_o$ exactly when $f(u) \le f(v)$ for all $(u, v) \in o$, and strictly order-preserving exactly when $f(u) < f(v)$ for all $(u, v) \in o$.
2. (Values at natural numbers) We have
   $$
   \operatorname{Chr}_G(n) = \sum_{o \in \operatorname{Ao}(G)} \operatorname{Op}^{<}_{Q_o}(n).
   $$
3. (Reciprocity) We have
   $$
   (-1)^d \operatorname{Chr}_G(-n) = \sum_{o \in \operatorname{Ao}(G)} \operatorname{Op}_{Q_o}(n).
   $$
   That is, $(-1)^d \operatorname{Chr}_G(-n)$ is the number of ordered pairs $(o, f)$ where $o$ is an acyclic orientation of $G$ and $f : V \to \{1, \dots, n\}$ is a function with $f(u) \le f(v)$ for all $(u, v) \in o$. $f$ need not be a proper coloring.
4. (The number of acyclic orientations) $(-1)^d \operatorname{Chr}_G(-1) = |\operatorname{Ao}(G)|$.
:::

## 직관

색에 $1$부터 $n$까지 번호를 붙이면 올바른 색칠은 변마다 어느 쪽 끝의 번호가 큰지를 정해 줍니다. 작은 쪽에서 큰 쪽으로 화살표를 그립시다. 화살표를 따라가면 번호가 계속 커지므로 처음 자리로 돌아올 수 없습니다. 이렇게 해서 색칠마다 비순환 방향이 하나 나옵니다. 거꾸로 비순환 방향을 먼저 정해 두면, 그 방향을 주는 색칠은 화살표를 따라 번호가 커지는 함수입니다.

색칠을 비순환 방향에 따라 나누어 세면 채색다항식은 엄격한 순서다항식의 합입니다. 순서다항식의 상호 법칙은 엄격한 부등호와 등호를 허락하는 부등호를 맞바꿉니다. 그래서 음의 정수를 넣으면 화살표를 따라 번호가 줄지 않기만 하면 되는 함수가 세어집니다.

번호가 $1$ 하나뿐이면 그런 함수는 방향마다 하나씩 있습니다. $-1$가지 색으로 색칠한다는 말에는 뜻이 없지만, 다항식의 값은 비순환 방향의 개수라는 뜻을 갖습니다.

## 증명

:::idea
비순환이라는 조건은 따라가는 열이 있다는 관계가 비반사적이라는 것이므로 부분순서가 나온다. 올바른 색칠 $c$에 $c$가 커지는 쪽으로 준 방향을 짝지으면 (2)이다. (2)의 양쪽은 다항식이므로 $-n$을 넣고 순서다항식의 상호 법칙을 쓴다.
:::

:::hint
$c$가 올바른 색칠이고 $o$의 모든 변에서 커지면, $o$는 $c$가 커지는 쪽으로 준 방향과 같습니다. 두 방향이 모두 변마다 순서쌍을 정확히 하나 갖기 때문입니다.
:::

:::proof
$V \times V$는 유한집합이므로 그 부분집합은 유한 개이고, $\operatorname{Ao}(G)$는 유한집합이다.

**(1)의 증명.** $u$에서 $v$까지 $o$를 따라가는 열이 있는 것을 $u \sqsubset v$로 쓰자. $u \sqsubset v$이고 $v \sqsubset w$이면 두 열을 이어 $u$에서 $w$까지 $o$를 따라가는 열을 얻으므로 $\sqsubset$은 추이적이다. $o$가 비순환이므로 $u \sqsubset u$인 $u$는 없다. 따라서 $\sqsubset$은 엄격한 부분순서이고, 부분순서와 전순서의 (2)에 의해 $\preceq_o$는 부분순서이며 그 엄격한 부분은 $\sqsubset$이다. 특히 $(u, v) \in o$이면 $u \prec_o v$이다.

$f$가 순서를 지키면 $(u, v) \in o$일 때 $u \preceq_o v$이므로 $f(u) \le f(v)$이다. 거꾸로 모든 $(u, v) \in o$에서 $f(u) \le f(v)$이면, $u$에서 $v$까지 $o$를 따라가는 열 $v_0, \dots, v_k$에서 $f(v_0) \le f(v_1) \le \cdots \le f(v_k)$이므로 $f(u) \le f(v)$이다. 따라서 $f$는 순서를 지킨다. $k \ge 1$이므로 $\le$를 모두 $<$로 바꾼 같은 논증이 엄격한 경우의 증명이다.

**(2)의 증명.** $c : V \to \{1, \dots, n\}$이 올바른 색칠이라 하자.
$$
\begin{aligned}
o_c = \{&(u, v) \in V \times V : \\
&\{u, v\} \in E,\ c(u) < c(v)\}
\end{aligned}
$$
로 둔다. $\{u, v\} \in E$이면 $c(u) \ne c(v)$이므로 $(u, v)$와 $(v, u)$ 가운데 정확히 하나가 $o_c$에 들고, $o_c$는 $G$의 방향이다. $o_c$를 따라가는 열 $v_0, \dots, v_k$에서 $c(v_0) < c(v_k)$이므로 $v_0 \ne v_k$이다. 따라서 $o_c \in \operatorname{Ao}(G)$이다. (1)에 의해 $c$는 $Q_{o_c}$에서 엄격하게 순서를 지킨다.

거꾸로 $o \in \operatorname{Ao}(G)$이고 $f : V \to \{1, \dots, n\}$이 $Q_o$에서 엄격하게 순서를 지킨다고 하자. $\{u, v\} \in E$이면 $(u, v)$나 $(v, u)$가 $o$에 들므로 (1)에 의해 $f(u) \ne f(v)$이고, $f$는 올바른 색칠이다. $(u, v) \in o$이면 $f(u) < f(v)$이므로 $o \subseteq o_f$이다. 두 방향은 변마다 두 순서쌍 가운데 정확히 하나를 가지므로 $o = o_f$이다.

따라서 올바른 $n$-색칠 $c$마다 $c$가 $Q_o$에서 엄격하게 순서를 지키는 $o \in \operatorname{Ao}(G)$가 정확히 하나 있고, 이런 $o$에서 엄격하게 순서를 지키는 함수는 모두 올바른 색칠이다. 채색다항식의 (1)의 (i)에 의해 올바른 $n$-색칠은 $\operatorname{Chr}_G(n)$개이므로 (2)의 등식이 나온다.

**(3)의 증명.** $o \in \operatorname{Ao}(G)$이면 $|V| = d \ge 1$이므로 순서 다포체와 순서다항식의 (3)과 (4)를 $Q_o$에 쓸 수 있다. 자연수 $n$에서 $\operatorname{Op}^{<}_{Q_o}(n) = (-1)^d \operatorname{Op}_{Q_o}(-n)$이다. $\operatorname{Chr}_G$의 계수로 만든 [[polynomial-function|다항함수]]를 $p$라 하자. 정수 $k$에서 $p(k) = \operatorname{Chr}_G(k)$이다([[evaluation-homomorphism|대입 준동형]]). $x$에서의 값이
$$
\sum_{o \in \operatorname{Ao}(G)} (-1)^d \operatorname{Op}_{Q_o}(-x)
$$
인 함수도 다항함수이고, (2)에 의해 모든 자연수에서 $p$와 값이 같다. [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (ii)에 의해 두 함수는 같다. $x = -n$을 넣고 $(-1)^d$을 곱하면 (3)의 등식이다. 둘째 문장은 (1)에 의해 $\operatorname{Op}_{Q_o}(n)$이 모든 $(u, v) \in o$에서 $f(u) \le f(v)$인 $f$의 개수라는 데서 나온다.

**(4)의 증명.** (3)에 $n = 1$을 넣는다. $V \to \{1\}$인 함수는 하나뿐이고 순서를 지키므로 모든 $o$에서 $\operatorname{Op}_{Q_o}(1) = 1$이다.
:::

## 예시와 반례

:::example[변이 없는 그래프]
$E = \emptyset$이면 방향은 $\emptyset$ 하나뿐이고 비순환입니다. $Q_\emptyset$에서는 서로 다른 두 꼭짓점이 비교 가능하지 않으므로 $\operatorname{Op}_{Q_\emptyset}(n) = n^d$입니다. [[chromatic-polynomial-examples|채색다항식의 예]]의 (1)에 의해 $\operatorname{Chr}_G = X^d$이고 (3)은 $(-1)^d(-n)^d = n^d$입니다. 꼭짓점이 하나인 그래프는 $d = 1$인 경우입니다.
:::

:::example[삼각형]
$G = K_3$이면 $\operatorname{Chr}_G = X(X - 1)(X - 2)$입니다. $-\operatorname{Chr}_G(-1) = 1 \cdot 2 \cdot 3 = 6$이므로 비순환 방향은 $6$개입니다. 변이 셋이므로 방향은 모두 $2^3 = 8$개이고, 한 바퀴 도는 것 두 개가 빠집니다. 비순환 방향마다 $Q_o$는 원소 $3$개의 사슬이고 $\operatorname{Op}_{Q_o}(n) = C(n + 2, 3)$입니다. (3)의 오른쪽은 $6\,C(n + 2, 3) = n(n + 1)(n + 2)$이고, 왼쪽 $-(-n)(-n - 1)(-n - 2)$와 같습니다.
:::

:::example[나무와 사이클]
$G$가 [[tree|나무]]이면 $\operatorname{Chr}_G = X(X - 1)^{d-1}$이므로 비순환 방향은 $2^{d-1}$개입니다. 변이 $d - 1$개이므로 모든 방향이 비순환입니다. $d \ge 3$이고 $G$의 변이 길이 $d$인 사이클 하나를 이루면 $\operatorname{Chr}_G = (X - 1)^d + (-1)^d(X - 1)$이고, 비순환 방향은 $2^d - 2$개입니다. 방향 $2^d$개에서 한 바퀴 도는 두 개를 뺀 수입니다.
:::

:::counterexample[비순환이라는 조건을 빼면]
(4)에서 비순환 방향 대신 모든 방향을 세면 안 됩니다. $G = K_3$에서 방향은 $8$개이지만 $-\operatorname{Chr}_G(-1) = 6$입니다. $o = \{(1, 2), (2, 3), (3, 1)\}$에서는 $o$를 따라 $f$가 엄격하게 커지는 함수가 하나도 없고, 따라가는 열로 정한 관계에서 $1$과 $2$가 서로의 앞에 있으므로 부분순서도 나오지 않습니다.
:::

## 확인 질문

:::check[두 색에서의 값]
$G$가 변 하나로 이어진 두 꼭짓점으로 된 그래프일 때 $\operatorname{Chr}_G(-2)$를 다항식으로 구하고, (3)의 순서쌍을 세어 확인해 보세요.

---

$\operatorname{Chr}_G = X(X - 1)$이므로 $\operatorname{Chr}_G(-2) = 6$입니다. 비순환 방향은 두 개이고, 방향마다 $f(u) \le f(v)$인 $f : \{u, v\} \to \{1, 2\}$는 $(1, 1)$, $(1, 2)$, $(2, 2)$의 세 개입니다. 모두 $6$개입니다. $f$가 상수인 것도 세어지고, 이런 $f$는 두 방향에서 한 번씩 세어집니다.
:::

:::check[모든 그래프에 비순환 방향이 있는가]
(4)를 쓰지 않고, 어떤 그래프에도 비순환 방향이 있음을 보여 보세요.

---

꼭짓점에 $1$부터 $d$까지 서로 다른 번호를 붙이고 변마다 번호가 작은 쪽에서 큰 쪽으로 방향을 줍니다. 따라가는 열에서 번호가 계속 커지므로 처음 자리로 돌아올 수 없습니다. 이 번호 붙이기는 올바른 $d$-색칠이고, 이 방향은 (2)의 증명의 $o_c$입니다.
:::
