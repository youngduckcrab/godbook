---
title: 무작위 그래프의 채색수의 집중
title_en: Concentration of the Chromatic Number of a Random Graph
aliases: [채색수의 집중, 꼭짓점 노출 마팅게일, 변 노출 마팅게일, 무작위 그래프의 양의 집중, concentration of the chromatic number, vertex exposure martingale, edge exposure martingale, Shamir-Spencer theorem]
kind: theorem
field: probability
msc: ["05C80", "60C05", "60E15", "05C15"]
level: undergrad
summary: "꼭짓점이 여럿인 무작위 그래프의 채색수는 평균에서 꼭짓점 수의 제곱근의 몇 배 안에 거의 언제나 든다. 꼭짓점 하나에 붙은 변을 바꾸어도 채색수가 하나 이하로 변한다는 것과 맥디아미드 부등식에서 나온다. 꼭짓점이나 변 하나에 둔감한 모든 양에 같은 방법이 통한다."
requires: [graph, graph-coloring, graph-homogeneous-set, random-graph, number-of-subsets-of-given-size, binomial-coefficient, expectation, independent-random-variables, mcdiarmid-inequality]
proof: full
sources:
  - ref: afp-markov-chains-and-martingales
    loc: "McDiarmid_Inequality.thy:732"
    checked: original
    note: "증명에 쓰는 맥디아미드 부등식의 진술이다. 출처의 진술은 독립인 확률변수와 좌표 하나의 변화가 c_i 이하인 함수에 대한 것이다. 이 항목은 변 전체를 꼭짓점마다 나누어 묶은 것을 그 확률변수로, 채색수를 그 함수로 두고 c_i = 1 로 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프와 변은 [[graph|그래프]]의 것이고, 올바른 색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다. $n \ge 2$인 정수와 $0 \le p \le 1$인 실수 $p$에 대하여, $V = \{1, \dots, n\}$, $\mathscr{P}_2(V)$, 이산 확률공간 $(\Omega, m)$, $\Omega$의 원소 $E$를 변 집합으로 하는 그래프 $G_E = (V, E)$는 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이다. $N = |\mathscr{P}_2(V)| = C(n, 2)$이다. $\Omega$ 위의 확률변수의 [[expectation|기댓값]]을 $\mathbb{E}$로 쓰고, $E$에서의 값이 $\chi(G_E)$인 확률변수를 $\chi$로 쓴다. $\lambda$는 $0$ 이상인 실수이다.

$g : \Omega \to \mathbb{R}$가 함수이고 $c$가 양의 실수라 하자. $v \in V$이고 $E, E' \in \Omega$가 $v$를 원소로 갖지 않는 쌍을 똑같이 가지면 언제나 $|g(E) - g(E')| \le c$일 때, $g$가 **꼭짓점마다 $c$ 이하로 변한다**고 하자. $e_0 \in \mathscr{P}_2(V)$이고 $E, E' \in \Omega$가 $E - \{e_0\} = E' - \{e_0\}$을 만족하면 언제나 $|g(E) - g(E')| \le c$일 때, $g$가 **변마다 $c$ 이하로 변한다**고 하자.

다음이 성립한다.

1. (꼭짓점 하나의 영향) $\chi$는 꼭짓점마다 $1$ 이하로 변한다.
2. (채색수의 집중)
   $$
   \begin{aligned}
   &P\bigl(|\chi - \mathbb{E}(\chi)| \ge \lambda\sqrt{n - 1}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2)
   \end{aligned}
   $$
   이다.
3. (꼭짓점마다 조금 변하는 양) $g$가 꼭짓점마다 $c$ 이하로 변하면
   $$
   \begin{aligned}
   &P\bigl(|g - \mathbb{E}(g)| \ge \lambda c\sqrt{n - 1}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2)
   \end{aligned}
   $$
   이다.
4. (변마다 조금 변하는 양) $g$가 변마다 $c$ 이하로 변하면
   $$
   \begin{aligned}
   &P\bigl(|g - \mathbb{E}(g)| \ge \lambda c\sqrt{N}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2)
   \end{aligned}
   $$
   이다.
:::

:::english
Graphs and edges are as in the entry on graphs; proper colourings and the chromatic number $\chi(G)$ are as in the entry on graph colouring. For an integer $n \ge 2$ and a real number $p$ with $0 \le p \le 1$, the set $V = \{1, \dots, n\}$, $\mathscr{P}_2(V)$, the discrete probability space $(\Omega, m)$ and the graph $G_E = (V, E)$ with edge set $E \in \Omega$ are as in the entry on the random graph with edge probability $p$. $N = |\mathscr{P}_2(V)| = C(n, 2)$. The expectation of random variables on $\Omega$ is written $\mathbb{E}$, and $\chi$ is the random variable whose value at $E$ is $\chi(G_E)$. $\lambda$ is a nonnegative real number.

Let $g : \Omega \to \mathbb{R}$ be a function and $c$ a positive real number. We say that $g$ **changes by at most $c$ per vertex** if $|g(E) - g(E')| \le c$ whenever $v \in V$ and $E, E' \in \Omega$ have the same pairs among those not containing $v$. We say that $g$ **changes by at most $c$ per edge** if $|g(E) - g(E')| \le c$ whenever $e_0 \in \mathscr{P}_2(V)$ and $E, E' \in \Omega$ satisfy $E - \{e_0\} = E' - \{e_0\}$.

The following hold.

1. (Influence of one vertex) $\chi$ changes by at most $1$ per vertex.
2. (Concentration of the chromatic number)
   $$
   \begin{aligned}
   &P\bigl(|\chi - \mathbb{E}(\chi)| \ge \lambda\sqrt{n - 1}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2).
   \end{aligned}
   $$
3. (Quantities changing little per vertex) If $g$ changes by at most $c$ per vertex, then
   $$
   \begin{aligned}
   &P\bigl(|g - \mathbb{E}(g)| \ge \lambda c\sqrt{n - 1}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2).
   \end{aligned}
   $$
4. (Quantities changing little per edge) If $g$ changes by at most $c$ per edge, then
   $$
   \begin{aligned}
   &P\bigl(|g - \mathbb{E}(g)| \ge \lambda c\sqrt{N}\bigr) \\
   &\quad \le 2\exp(-2\lambda^2).
   \end{aligned}
   $$
:::

## 직관

채색수는 정의대로 셈하려면 색칠을 하나하나 살펴야 하는 양입니다. 그런데 무작위 그래프의 채색수가 얼마나 흔들리는지는 채색수를 하나도 셈하지 않고 말할 수 있습니다. 꼭짓점이 $10000$개이면 채색수는 거의 언제나 평균에서 $200$ 안에 있습니다. $\lambda = 2$를 넣으면 벗어날 확률이 $2\exp(-8)$ 이하, 곧 $0.0007$보다 작습니다.

쓰는 것은 한 가지뿐입니다. 꼭짓점 하나에 붙은 변을 마음대로 바꾸어도 채색수는 $1$ 이하로 변합니다. 바뀐 꼭짓점에 아무도 쓰지 않은 새 색을 칠하면 되기 때문입니다. 그래서 무작위 그래프를 꼭짓점 하나씩 공개하면, $j$번째 꼭짓점과 앞의 꼭짓점들 사이의 변을 볼 때마다 예측이 조금씩만 고쳐집니다. 이것을 꼭짓점 노출이라 부릅니다.

변을 하나씩 공개할 수도 있습니다. 그러면 걸음의 수가 $C(n, 2)$로 늘어나므로 채색수에는 불리합니다. $\sqrt{n - 1}$ 대신 $n$ 정도의 폭을 얻고, 채색수는 어차피 $n$ 이하이므로 거의 쓸모가 없습니다. 변을 꼭짓점별로 묶는 것이 핵심입니다.

이 정리는 평균 $\mathbb{E}(\chi)$가 얼마인지는 말해 주지 않습니다. 어디에 모이는지는 모르지만 모인다는 것은 안다는, 이 방법의 전형적인 결과입니다.

## 증명

:::idea
쌍 $\{i, j\}$($i < j$)를 큰 쪽 $j$에 맡긴다. $j = 2, \dots, n$마다 맡은 쌍 가운데 변인 것의 집합은 서로 독립이고, 그 하나를 바꾸는 것은 꼭짓점 $j$에 붙은 변만 바꾸는 것이다. 독립인 변수가 $n - 1$개인 함수에 맥디아미드 부등식을 쓴다.
:::

:::hint
$G_{E'}$의 올바른 색칠에서 꼭짓점 $v$의 색만 새 색으로 바꾸면 $G_E$의 올바른 색칠이 된다.
:::

:::proof
**(1)** $E$, $E'$이 $v$를 원소로 갖지 않는 쌍에서 같다고 하고 $k = \chi(G_{E'})$라 하자. $G_{E'}$의 올바른 $k$-색칠 $h$를 잡고, $v$에는 $k + 1$, 다른 꼭짓점 $u$에는 $h(u)$를 칠한 것을 $h'$이라 하자. $e \in E$이고 $v \in e$이면 $e$의 두 끝 가운데 $v$만 색이 $k + 1$이다. $e \in E$이고 $v \notin e$이면 $e \in E'$이므로 두 끝의 색이 다르다. 따라서 $h'$은 $G_E$의 올바른 $(k+1)$-색칠이고 $\chi(G_E) \le \chi(G_{E'}) + 1$이다. $E$와 $E'$을 바꾸어도 같으므로 $|\chi(G_E) - \chi(G_{E'})| \le 1$이다.

**(3)** $2 \le j \le n$에 대하여 $B_j = \{\{i, j\} : 1 \le i < j\}$로 두자. $B_2, \dots, B_n$은 쌍마다 서로소이고 합집합은 $\mathscr{P}_2(V)$이다. $Y_j(E) = E \cap B_j$로 정한 $Y_j : \Omega \to \Omega$는 $B_j$로 정해지므로 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 (4)의 (i)에 의해 $Y_2, \dots, Y_n$은 서로 독립이다. $\Omega$의 원소의 열 $y = (y_2, \dots, y_n)$에 대하여
$$
f(y) = g\Bigl(\bigcup_{j=2}^{n} (y_j \cap B_j)\Bigr)
$$
로 두면 $f(Y_2(E), \dots, Y_n(E)) = g(E)$이다. $y$와 $y'$이 $j$번째 항만 다르면 두 합집합은 $B_j$에 들지 않는 쌍에서 같다. $B_j$의 쌍은 모두 $j$를 원소로 가지므로 $v = j$로 두고 가정을 쓰면 $|f(y) - f(y')| \le c$이다. 번호를 $1, \dots, n - 1$로 바꾸어 [[mcdiarmid-inequality|맥디아미드 부등식]]의 (2)를 쓰면 (3)이다. $n - 1 \ge 1$이므로 쓸 수 있다.

**(2)** (1)에 의해 $\chi$에 (3)을 $c = 1$로 쓴다.

**(4)** $\mathscr{P}_2(V)$의 원소를 $e_1, \dots, e_N$으로 늘어놓고 $Y_l(E) = E \cap \{e_l\}$로 두자. (3)과 같은 까닭으로 $Y_1, \dots, Y_N$은 서로 독립이고, $f(y) = g\bigl(\bigcup_{l=1}^{N} (y_l \cap \{e_l\})\bigr)$로 두면 $f(Y_1(E), \dots, Y_N(E)) = g(E)$이다. $y$와 $y'$이 $l$번째 항만 다르면 두 합집합은 $e_l$을 뺀 곳에서 같으므로 $|f(y) - f(y')| \le c$이다. 맥디아미드 부등식의 (2)를 변수가 $N$개일 때 쓴다.
:::

## 예시와 반례

:::example[가장 큰 인접 집합과 안정집합]
[[graph-homogeneous-set|동질 부분집합]]의 $\omega(G)$는 서로 인접한 꼭짓점의 집합의 가장 큰 크기이고 $\alpha(G)$는 안정집합의 가장 큰 크기이다. 꼭짓점 $v$에 붙은 변만 바꾸면, 가장 큰 집합에서 $v$를 뺀 것은 바뀐 그래프에서도 같은 성질을 가진다. 따라서 두 양은 꼭짓점마다 $1$ 이하로 변하고, (3)에 의해 (2)와 같은 부등식을 만족한다.
:::

:::example[따로 떨어진 꼭짓점의 수]
이웃이 없는 꼭짓점의 수를 $g(E)$라 하자. 변 하나를 넣거나 빼면 그 변의 두 끝만 영향을 받으므로 $g$는 변마다 $2$ 이하로 변한다. (4)는 폭 $2\lambda\sqrt{N}$을 준다. $N = C(n, 2)$이므로 이 폭은 $\sqrt{2}\,\lambda n$ 정도이고 $g \le n$이므로 $\lambda \ge 1$이면 새로운 내용이 없다. 한편 꼭짓점 하나에 붙은 변을 모두 바꾸면 $g$는 $n$만큼 변할 수도 있다. 두 노출 모두 이 양에는 쓸 만한 상계를 주지 못한다.
:::

:::counterexample[삼각형의 수]
$n \ge 4$이고 세 꼭짓점이 서로 인접한 것의 수를 $g(E)$라 하자. 변 $\{u, v\}$ 하나를 넣으면 $u$, $v$와 함께 이웃인 꼭짓점의 수만큼 삼각형이 늘어나고, 이 수는 $n - 2$까지 될 수 있다. 그러므로 $g$는 변마다 $1$ 이하로 변한다고 할 수 없고 $c = n - 2$로 두어야 한다. "변 하나는 별것 아니다"라는 느낌은 양마다 확인해야 한다.
:::

:::example[양 끝의 확률]
$p = 0$이면 확률 $1$로 변이 없고 $\chi = 1$이며, $p = 1$이면 확률 $1$로 완전그래프이고 $\chi = n$이다. 두 경우에는 조금도 흔들리지 않는다. (2)는 $p$에 관계없이 성립하는 상계이므로 이런 경우에 가장 느슨하다.
:::

## 확인 질문

:::check[변 노출로 채색수에 (4)를 쓰면 어떤 폭이 나오는가?]
변 하나를 바꾸면 채색수는 $1$ 이하로 변하므로 폭은 $\lambda\sqrt{C(n, 2)}$이다. $n = 10000$이면 $\sqrt{C(n, 2)}$는 약 $7071$이고 (2)의 $\sqrt{n - 1}$은 약 $100$이다. 같은 부등식이라도 독립인 변수를 어떻게 묶는지에 따라 결과가 크게 다르다.
:::

:::check[$n - 1$개의 변수로 충분한 까닭은? 꼭짓점은 $n$개이다.]
쌍을 큰 쪽 끝에 맡기면 꼭짓점 $1$이 맡는 쌍은 없다. 첫 꼭짓점을 공개할 때 알게 되는 변이 없는 것이다. 그래서 독립인 변수는 $Y_2, \dots, Y_n$의 $n - 1$개이다.
:::
