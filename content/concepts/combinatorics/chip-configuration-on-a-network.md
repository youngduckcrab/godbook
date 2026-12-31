---
title: 칩 배치와 칩 발사
title_en: Chip Configurations and Chip Firing
aliases: [칩 배치, 칩 발사, 정수 회로망, 그래프 위의 인자, 그래프 위의 제수, 모래 더미, chip configuration, chip firing, divisor on a graph, sandpile, integral network]
kind: definition
field: combinatorics
msc: ["05C57", "05C50"]
level: undergrad
summary: 전도도가 정수인 유한한 연결 회로망의 점마다 정수 개의 칩을 놓은 것을 칩 배치라 한다. 한 점이 이웃마다 전도도만큼 칩을 보내는 발사를 라플라스 연산으로 적고, 발사가 칩의 수를 바꾸지 않으며 순서에 상관없다는 것과, 라플라스 연산의 값이 0인 함수는 상수뿐이라는 것을 보인다.
requires: [set, set-operations, function, finite-set, even-and-odd, prime-number, well-ordering-principle, real-number-arithmetic, maximum-of-finite-set, sum-over-a-finite-set, indicator-function, group, number-groups, group-homomorphism, homomorphism-kernel-and-image, weighted-network, harmonic-function-on-a-network]
sources:
  - ref: baker-norine-riemann-roch
    loc: "1.2–1.3절 (p.2–4), 1.5절 (p.6), Remark 1.13 (ii) (p.8), Lemma 4.3 의 증명 (p.17–18)"
    checked: original
    note: "출처의 그래프는 겹친 변을 허락하고 고리가 없는 유한한 연결 그래프이다. 여기서는 두 점 사이의 변의 수를 전도도로 적어 이 사이트의 회로망으로 옮겼고, 점이 둘 이상이라는 조건을 더했다. 출처의 divisor 를 칩 배치, effective 를 빚이 없다로 적는다. 라플라스 연산은 1.3절의 것과 같다. (4)는 Lemma 4.3 의 증명이 괄호 안에서 말하는, 움직임의 순서가 상관없다는 것이다. Remark 1.13 (ii)의 두 점을 변 m개로 이은 그래프에서 칩이 m개씩 옮겨 간다는 식은 예시 '두 점과 변 여러 개'의 것이다. '정수 회로망'은 이 강의에서만 쓰는 이름이다."
  - ref: baker-shokrieh-chip-firing
    loc: "2절 (p.3–4), 3.4절 Lemma 3.7, Corollary 3.8 (p.6), 4.1절 (p.6–7)"
    checked: original
    note: "(3)의 부등식은 Lemma 3.7 (a)이고, 상수가 아닌 함수에 관한 말은 Corollary 3.8 의 최대 원리이다. 증명도 같은 길이다."
  - ref: perkinson-perlman-wilmes-sandpiles
    loc: "Notation 2.3, Definition 2.4 (p.4), Definition 2.7 과 그 뒤 (p.5), 7절 (p.29)"
    checked: original
    note: "출처의 모래 더미는 한 점(sink)에 떨어진 모래를 세지 않고, 방향이 있는 그래프를 다룬다. 여기서는 모든 점의 칩을 센다. 모든 점의 칩을 세는 divisor 는 출처의 7절에 나온다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
회로망 $(V, c)$, 전도도 $c(x, y)$, $c_x$, 연결 회로망, 바깥 이웃 $\partial A$는 [[weighted-network|회로망과 전도도]]의 것이고, 라플라스 연산 $\mathrm{L}_c$는 [[harmonic-function-on-a-network|회로망 위의 조화함수]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다.

**정수 회로망.** 회로망 $(V, c)$가 **정수 회로망**(integral network)인 것은 정확히 다음이 모두 성립할 때이다. $(V, c)$는 연결 회로망이고, $V$는 $|V| \ge 2$인 유한집합이며, 모든 $x, y \in V$에서 $c(x, y)$는 정수이고 $c(x, x) = 0$이다. 이때 $c(x, y)$를 $x$와 $y$를 잇는 **변의 수**로 읽는다. $c(x, y)$가 $2$ 이상이면 겹친 변이 있는 셈이고, 고리는 없다.

아래에서 $(V, c)$는 정수 회로망이다. $x \in V$, $A \subseteq V$일 때
$$
c(x, A) = \sum_{y \in A} c(x, y)
$$
로 쓴다. 이것은 $x$에서 $A$의 점으로 가는 변의 수이고, $c(x, V) = c_x$이다. $\chi_A$는 언제나 $V$ 위의 지시함수이고, $\chi_{\{x\}}$를 $\chi_x$로 쓴다.

**칩 배치.** 함수 $\xi : V \to \mathbb{Z}$를 $(V, c)$ 위의 **칩 배치**(chip configuration)라 하고, 칩 배치 전체의 집합을 $\operatorname{Chip}(V)$로 쓴다. $\xi(x)$는 $x$에 놓인 칩의 수이며 음수이면 $x$가 그만큼 **빚**을 진 것으로 읽는다. 모든 $x \in V$에서 $\xi(x) \ge 0$이면 $\xi$는 **빚이 없다**(effective)고 하고 $\xi \ge 0$으로 쓴다. 정수
$$
\deg \xi = \sum_{x \in V} \xi(x)
$$
를 $\xi$의 **칩의 수**(degree)라 한다. $\operatorname{Chip}(V)$는 값마다의 덧셈으로 아벨군이고, $\deg$는 $(\mathbb{Z}, +)$로 가는 준동형이다. 그 핵, 곧 칩의 수가 $0$인 칩 배치 전체의 부분군을 $\operatorname{Chip}^0(V)$로 쓴다.

**발사와 거두기.** $f : V \to \mathbb{Z}$이면 $\mathrm{L}_c f$는 $x$에서의 값이
$$
\sum_{y \in V} c(x, y) \bigl(f(x) - f(y)\bigr)
$$
인 칩 배치이다. $\xi$에서 점 $x$를 **발사**(fire)한다는 것은 $\xi$를 $\xi - \mathrm{L}_c \chi_x$로 바꾸는 것이고, $x$에서 **거둔다**(borrow)는 것은 $\xi$를 $\xi + \mathrm{L}_c \chi_x$로 바꾸는 것이다. $A \subseteq V$일 때 $A$를 **한꺼번에 발사**한다는 것은 $\xi$를 $\xi - \mathrm{L}_c \chi_A$로 바꾸는 것이다. 발사하는 점의 칩이 모자라도 된다.

다음이 성립한다.

1. (발사의 값) $\xi \in \operatorname{Chip}(V)$이고 $A \subseteq V$이면 $\xi - \mathrm{L}_c \chi_A$의 $x$에서의 값은
   $$
   \begin{cases}
   \xi(x) - c(x, V - A) & (x \in A) \\
   \xi(x) + c(x, A) & (x \notin A)
   \end{cases}
   $$
   이다. 특히 $x$를 발사하면 $x$는 칩을 $c_x$개 잃고, $x$가 아닌 점 $y$는 $c(x, y)$개 얻는다.
2. (칩의 수는 그대로이다) $f$에 $\mathrm{L}_c f$를 대응시키는 함수는 $\operatorname{Chip}(V)$에서 $\operatorname{Chip}^0(V)$로 가는 준동형이다. 특히 $\deg \mathrm{L}_c f = 0$이다. $f$가 상수함수이면 $\mathrm{L}_c f = 0$이고, $V$ 전체를 한꺼번에 발사하면 아무것도 바뀌지 않는다.
3. (최댓값을 갖는 점) $f : V \to \mathbb{Z}$이고 $M$이 $f$의 값의 최댓값이며 $A = \{x \in V : f(x) = M\}$이라 하자.
   - (i) 모든 $x \in A$에서 $\mathrm{L}_c f(x) \ge c(x, V - A) \ge 0$이다.
   - (ii) $f$가 상수함수가 아니면 $c(x, V - A) \ge 1$인 $x \in A$가 있다. 따라서 $\mathrm{L}_c f = 0$인 것은 정확히 $f$가 상수함수일 때이다.
4. (순서에 상관없다) $\xi$에서 점 $x_1, \dots, x_k$를 차례로 발사하면(같은 점이 되풀이되어도 된다) $\xi - \mathrm{L}_c f$가 된다. 여기서 $f(x)$는 $x_i = x$인 $i$의 개수이다. 따라서 결과는 발사하는 순서에 따라 달라지지 않고, $A$를 한꺼번에 발사한 것은 $A$의 점을 한 번씩 차례로 발사한 것과 같다.
:::

:::english
Networks $(V, c)$, conductances, $c_x$, connected networks, the outer neighbours $\partial A$, the Laplace operator $\mathrm{L}_c$, sums over finite sets and the indicator function $\chi_A$ are as in the earlier items.

**Integral networks.** A network $(V, c)$ is an **integral network** if and only if it is connected, $V$ is finite with $|V| \ge 2$, and for all $x, y \in V$ the number $c(x, y)$ is an integer and $c(x, x) = 0$. We then read $c(x, y)$ as the **number of edges** joining $x$ and $y$. If $c(x, y) \ge 2$ there are multiple edges; there are no loops.

Below, $(V, c)$ is an integral network. For $x \in V$ and $A \subseteq V$ write $c(x, A) = \sum_{y \in A} c(x, y)$. This is the number of edges from $x$ to points of $A$, and $c(x, V) = c_x$. Here $\chi_A$ is always the indicator function on $V$, and $\chi_{\{x\}}$ is written $\chi_x$.

**Chip configurations.** A function $\xi : V \to \mathbb{Z}$ is called a **chip configuration** on $(V, c)$, and the set of all of them is written $\operatorname{Chip}(V)$. We read $\xi(x)$ as the number of chips at $x$; if it is negative, $x$ is in **debt** by that amount. If $\xi(x) \ge 0$ for all $x \in V$ we say that $\xi$ is **effective** and write $\xi \ge 0$. The integer $\deg \xi = \sum_{x \in V} \xi(x)$ is the **degree** (number of chips) of $\xi$. Under pointwise addition $\operatorname{Chip}(V)$ is an abelian group, and $\deg$ is a homomorphism to $(\mathbb{Z}, +)$. Its kernel, the subgroup of configurations of degree $0$, is written $\operatorname{Chip}^0(V)$.

**Firing and borrowing.** If $f : V \to \mathbb{Z}$, then $\mathrm{L}_c f$ is the chip configuration with value $\sum_{y \in V} c(x, y)(f(x) - f(y))$ at $x$. To **fire** a point $x$ from $\xi$ is to replace $\xi$ by $\xi - \mathrm{L}_c \chi_x$, and to **borrow** at $x$ is to replace $\xi$ by $\xi + \mathrm{L}_c \chi_x$. For $A \subseteq V$, to fire $A$ **at once** is to replace $\xi$ by $\xi - \mathrm{L}_c \chi_A$. A point may fire even if it has too few chips.

The following hold.

1. (Values after firing) If $\xi \in \operatorname{Chip}(V)$ and $A \subseteq V$, then the value of $\xi - \mathrm{L}_c \chi_A$ at $x$ is $\xi(x) - c(x, V - A)$ for $x \in A$ and $\xi(x) + c(x, A)$ for $x \notin A$. In particular, when $x$ fires it loses $c_x$ chips and each point $y \ne x$ gains $c(x, y)$ chips.
2. (The degree is preserved) The map sending $f$ to $\mathrm{L}_c f$ is a homomorphism from $\operatorname{Chip}(V)$ to $\operatorname{Chip}^0(V)$. In particular $\deg \mathrm{L}_c f = 0$. If $f$ is constant then $\mathrm{L}_c f = 0$, and firing all of $V$ at once changes nothing.
3. (Points where the maximum is attained) Let $f : V \to \mathbb{Z}$, let $M$ be the maximum of the values of $f$, and let $A = \{x \in V : f(x) = M\}$.
   - (i) For all $x \in A$ we have $\mathrm{L}_c f(x) \ge c(x, V - A) \ge 0$.
   - (ii) If $f$ is not constant, there is $x \in A$ with $c(x, V - A) \ge 1$. Hence $\mathrm{L}_c f = 0$ if and only if $f$ is constant.
4. (The order does not matter) Firing points $x_1, \dots, x_k$ one after another from $\xi$ (repetitions allowed) gives $\xi - \mathrm{L}_c f$, where $f(x)$ is the number of $i$ with $x_i = x$. Hence the result does not depend on the order of firing, and firing $A$ at once is the same as firing the points of $A$ once each, one after another.
:::

## 직관

사람들이 둘러앉아 돈을 주고받는 놀이를 떠올려 봅시다. 점은 사람이고 $c(x, y)$는 두 사람을 잇는 통로의 수입니다. 어떤 사람이 발사하면 자기에게 닿은 통로마다 한 개씩 칩을 내보냅니다. 받는 사람은 자기와 이어진 통로의 수만큼 받습니다. 칩은 통로를 따라 옮겨 갈 뿐이므로 모두 몇 개인지는 달라지지 않습니다.

모두가 한 번씩 발사하면 통로마다 두 칩이 엇갈려 지나가고, 결과는 처음과 같습니다. 그래서 $A$의 사람들이 함께 발사하면 $A$ 안의 통로에서는 상쇄가 일어나고, $A$와 바깥을 잇는 통로로만 칩이 흘러 나갑니다. (1)의 식에 $c(x, V - A)$만 남는 까닭입니다.

(3)은 이 단원에서 되풀이해 쓰는 도구입니다. 점마다 발사한 횟수를 $f$로 적으면, 가장 많이 발사한 점들은 자기들끼리의 통로에서는 비기고 바깥으로 난 통로에서는 반드시 손해를 봅니다. 연속인 세계에서 조화함수가 안쪽에서 최댓값을 갖기 어렵다는 것과 같은 생각입니다.

## 성질의 증명

:::proof
유한집합 위의 합의 (n)을 "합의 (n)"으로 쓴다. 정수의 합과 곱은 정수이므로([[even-and-odd]]에서 받아들인 사실) 정수의 유한 합도 정수이고, 진술의 $c(x, A)$, $\deg \xi$, $\mathrm{L}_c f(x)$는 정수이다. $c(x, y) = 0$인 항은 합을 바꾸지 않으므로(회로망과 전도도의 (1)의 (ii)) 진술에 적은 $\mathrm{L}_c f(x)$는 회로망 위의 조화함수의 $\mathrm{L}_c f(x)$와 같고, $c(x, V) = c_x$이다. $\operatorname{Chip}(V)$가 값마다의 덧셈으로 아벨군이라는 것은 $(\mathbb{Z}, +)$가 아벨군이라는 것([[number-groups|수로 이루어진 군]]의 (1))을 점마다 쓴 것이고, $\deg$가 준동형이라는 것은 합의 (4)의 (i)이다. 준동형의 핵은 부분군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (1)).

**(2)의 증명.** $f, g : V \to \mathbb{Z}$이면 합의 (4)의 (i)에 의해 모든 $x$에서 $\mathrm{L}_c(f + g)(x) = \mathrm{L}_c f(x) + \mathrm{L}_c g(x)$이다. 또 합의 (7)과 $c(x, y) = c(y, x)$에 의해
$$
\begin{aligned}
&\sum_{x \in V} \sum_{y \in V} c(x, y) f(y) \\
&\quad = \sum_{y \in V} \sum_{x \in V} c(y, x) f(y) \\
&\quad = \sum_{x \in V} \sum_{y \in V} c(x, y) f(x)
\end{aligned}
$$
이다. 마지막 등식은 첨자의 이름을 바꾼 것이다. 맨 윗줄과 맨 아랫줄의 차가 $\deg \mathrm{L}_c f$이므로 $\deg \mathrm{L}_c f = 0$이다. $f$가 상수함수이면 $\mathrm{L}_c f(x)$의 모든 항이 $0$이다. $\chi_V$는 상수함수이므로 마지막 문장도 나온다.

**(1)의 증명.** $x \in A$이면 $\chi_A(x) - \chi_A(y)$는 $y \in A$일 때 $0$, $y \notin A$일 때 $1$이므로 $\mathrm{L}_c \chi_A(x) = c(x, V - A)$이다. $x \notin A$이면 이 차가 $y \in A$일 때 $-1$, $y \notin A$일 때 $0$이므로 $\mathrm{L}_c \chi_A(x) = -c(x, A)$이다. $A = \{x\}$이면 $c(x, x) = 0$이므로 $c(x, V - \{x\}) = c_x$이고, $y \ne x$에서 $c(y, \{x\}) = c(x, y)$이다.

**(3)의 증명.** $V$가 공집합이 아닌 유한집합이므로 $M$이 있고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)) $A \ne \emptyset$이다. $x \in A$라 하자. $y \in A$이면 $f(x) - f(y) = 0$이고, $y \notin A$이면 $f(y) < M$이므로 [[prime-number]]의 (Z1)에 의해 $f(x) - f(y) \ge 1$이다. $c(x, y) \ge 0$을 곱해 더하면
$$
\begin{aligned}
\mathrm{L}_c f(x) &= \sum_{y \in V - A} c(x, y)\bigl(M - f(y)\bigr) \\
&\ge c(x, V - A) \ge 0
\end{aligned}
$$
이다. 이것이 (i)이다. $f$가 상수함수가 아니면 $A \ne V$이므로 회로망과 전도도의 (4)에 의해 $\partial A \ne \emptyset$이다. $y \in \partial A$이면 $y \notin A$이고 $c(x, y) > 0$인 $x \in A$가 있다. $c(x, y)$는 정수이므로 (Z1)에 의해 $c(x, V - A) \ge c(x, y) \ge 1$이다. 따라서 이 $x$에서 $\mathrm{L}_c f(x) \ge 1$이고 $\mathrm{L}_c f \ne 0$이다. 역은 (2)이다.

**(4)의 증명.** 차례로 빼면 $\xi - \mathrm{L}_c \chi_{x_1} - \cdots - \mathrm{L}_c \chi_{x_k}$이고, (2)에 의해 이것은 $\xi - \mathrm{L}_c(\chi_{x_1} + \cdots + \chi_{x_k})$이다. $\chi_{x_1} + \cdots + \chi_{x_k}$의 $x$에서의 값은 $x_i = x$인 $i$의 개수이다. $A$의 점을 한 번씩 늘어놓으면 이 함수는 $\chi_A$이다. $k = 0$이면 $f = 0$이고 아무것도 바뀌지 않는다.
:::

## 예시와 반례

:::example[겹친 변이 있는 세 점]
$V = \{1, 2, 3\}$이고 $c(1, 2) = 2$, $c(2, 3) = 1$, $c(1, 3) = 0$이라 합시다. 칩 배치를 $(\xi(1), \xi(2), \xi(3))$으로 적습니다. $(0, 3, -1)$에서 점 $2$를 발사하면 $2$는 $c_2 = 3$개를 잃고 $1$은 $2$개, $3$은 $1$개를 얻어 $(2, 0, 0)$이 됩니다. 칩의 수는 앞뒤 모두 $2$입니다.

여기서 $\{1, 2\}$를 한꺼번에 발사하면 바깥으로 난 변은 $2$와 $3$을 잇는 하나뿐이므로 $(2, -1, 1)$이 됩니다. $1$과 $2$를 차례로 발사해도 $(2, 0, 0)$, $(0, 2, 0)$, $(2, -1, 1)$로 같은 결과입니다.
:::

:::example[두 점과 변 여러 개]
$V = \{1, 2\}$이고 $c(1, 2) = m \ge 1$이면 $1$을 발사할 때마다 칩 $m$개가 $1$에서 $2$로 옮겨 갑니다. $(a, b)$에서 발사와 거두기로 갈 수 있는 배치는 $(a - tm, b + tm)$, $t \in \mathbb{Z}$입니다.
:::

:::counterexample[연결이 아닐 때의 상수 아닌 함수]
점 $1, 2$를 변 하나로, 점 $3, 4$를 변 하나로 잇고 다른 변은 두지 않으면 연결 회로망이 아닙니다. $f = \chi_{\{1, 2\}}$는 상수함수가 아니지만 모든 이웃한 두 점에서 값이 같으므로 $\mathrm{L}_c f = 0$입니다. (3)의 (ii)에서는 연결이라는 조건이 필요합니다.
:::

## 확인 질문

:::check[모든 점을 한 번씩 거두게 하면 배치는 어떻게 바뀌는가?]
바뀌지 않습니다. $\xi + \mathrm{L}_c \chi_V$이고 (2)에 의해 $\mathrm{L}_c \chi_V = 0$입니다. 같은 까닭으로, $x$를 뺀 나머지 점을 모두 한 번씩 발사하는 것은 $x$에서 한 번 거두는 것과 같습니다.
:::

:::check[삼각형의 세 점에 칩을 하나씩 놓고 한 점을 발사하면 빚이 생기는가?]
전도도가 모두 $1$인 삼각형에서 $c_x = 2$이므로 발사한 점은 $1 - 2 = -1$이 되어 빚을 집니다. 나머지 두 점은 $2$가 됩니다. 두 점을 한꺼번에 발사하면 두 점은 바깥으로 난 변이 하나씩이라 $0$이 되고 남은 점은 $3$이 되어 빚이 없습니다.
:::
