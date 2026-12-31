---
title: 고온 전개
title_en: High-Temperature Expansion
aliases: [고온 전개, 판데르바에르던 전개, 짝수 부분그래프 전개, high-temperature expansion, even subgraph expansion]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "05C38"]
level: undergrad
summary: 이징 모형의 분배함수와 스핀 상관을 스핀 배열이 아니라 변의 집합 위의 합으로 적는다. 분배함수에는 모든 꼭짓점의 차수가 짝수인 변 집합만 남고, 스핀 상관에는 차수가 홀수인 꼭짓점이 정해진 변 집합만 남는다.
requires: [griffiths-first-inequality, ising-model-on-a-finite-graph, graph, degree-and-handshake-lemma, maximum-matching-and-augmenting-path, product-of-finite-sums, product-over-a-finite-set-in-a-commutative-ring, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, cycle-in-a-graph]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절, 식 (4.1), Proposition 4.2 의 식 (4.2)와 그 증명, pp.39–40; 식 (4.3), p.40; 4.3절, Exercise 39, p.49"
    checked: original
    note: "출처의 명제는 모든 변의 상호작용이 같은 β > 0 이고 장이 없는 경우이고, (1)은 변마다 상호작용이 다르고 음수여도 되는 꼴이다. 출처는 지수함수를 일차식으로 바꾸어 펼치고, 홀수 번 나오는 스핀이 있는 항이 사라진다는 것으로 증명한다. (2)의 상관의 식은 (4.3)이다. 밖으로 나가는 변을 외부장으로 바꾼 (3)은 같은 전개를 외부장의 인수에도 쓴 것이다. 외부장을 덧붙인 변으로 바꾸는 발상은 전류를 다루는 출처의 Exercise 39 에도 있다. 출처는 이 전개가 판데르바에르던에게서 왔다고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
유한 그래프 위의 이징 모형, 스핀 배열 $\sigma \in \{-1, 1\}^V$, $\sigma_A = \prod_{x \in A}\sigma_x$, 상호작용 $J$, 외부장 $h$, 분배함수와 $\langle\,\cdot\,\rangle_{G;J,h}$는 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 것이다. 차수 $\deg_G(x)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], $\cosh$와 $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. 유한집합 위의 곱은 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]이고, 공집합 위의 곱은 $1$이다. $G = (V, E)$는 [[graph|그래프]]이고 $J : E \to \mathbb{R}$는 함수이다.

1. (고온 전개) $D \subseteq E$에 대하여 $\operatorname{odd}(D)$는 $\deg_{(V, D)}(x)$가 홀수인 $x \in V$ 전체의 집합이다. 모든 $A \subseteq V$에서
   $$
   \begin{aligned}
   &\sum_{\sigma} \sigma_A \exp\Bigl(\sum_{e \in E} J_e\sigma_e\Bigr) \\
   &\quad = 2^{|V|} \Bigl(\prod_{e \in E} \cosh J_e\Bigr) \\
   &\qquad \cdot \sum_{\substack{D \subseteq E \\ \operatorname{odd}(D) = A}} \prod_{e \in D} \tanh J_e
   \end{aligned}
   $$
   이다.
2. (상관) (1)에서 $W_A$를 $\operatorname{odd}(D) = A$인 $D \subseteq E$ 전체에 대한 $\prod_{e \in D}\tanh J_e$의 합이라 하면 $W_\emptyset > 0$이고
   $$
   \langle \sigma_A \rangle_{G;J,0} = \frac{W_A}{W_\emptyset}
   $$
   이다. $|A|$가 홀수이면 이 값은 $0$이고, 모든 $J_e \ge 0$이면 이 값은 $0$ 이상이다.
3. (밖으로 나가는 변) 유한집합 $B$와 함수 $p : B \to V$, $L : B \to \mathbb{R}$가 있고 $x \in V$마다 $h_x = \sum_{b \in B,\, p(b) = x} L_b$라 하자. $D \subseteq E$와 $C \subseteq B$에 대하여 $\deg_{(V, D)}(x)$와 $p(b) = x$인 $b \in C$의 개수의 합이 홀수인 $x$ 전체의 집합을 $\operatorname{odd}(D, C)$로 쓰고
   $$
   \begin{aligned}
   W_A' = {} & \sum_{\substack{D \subseteq E,\, C \subseteq B \\ \operatorname{odd}(D, C) = A}} \Bigl(\prod_{e \in D}\tanh J_e \\
   & \qquad\quad \cdot \prod_{b \in C}\tanh L_b\Bigr)
   \end{aligned}
   $$
   라 하면, $W_\emptyset' > 0$이고 $\langle \sigma_A \rangle_{G;J,h} = W_A'/W_\emptyset'$이다.
:::

:::english
The Ising model on a finite graph, spin configurations $\sigma \in \{-1, 1\}^V$, $\sigma_A = \prod_{x \in A}\sigma_x$, the partition function and $\langle\,\cdot\,\rangle_{G;J,h}$, degrees, $\cosh$ and $\tanh$ are as defined earlier. A product over the empty set is $1$. Let $G = (V, E)$ be a graph and $J : E \to \mathbb{R}$ a function.

1. (High-temperature expansion) For $D \subseteq E$, $\operatorname{odd}(D)$ is the set of all $x \in V$ with $\deg_{(V, D)}(x)$ odd. For every $A \subseteq V$
   $$
   \begin{aligned}
   &\sum_{\sigma} \sigma_A \exp\Bigl(\sum_{e \in E} J_e\sigma_e\Bigr) \\
   &\quad = 2^{|V|} \Bigl(\prod_{e \in E} \cosh J_e\Bigr) \\
   &\qquad \cdot \sum_{\substack{D \subseteq E \\ \operatorname{odd}(D) = A}} \prod_{e \in D} \tanh J_e.
   \end{aligned}
   $$
2. (Correlations) In (1), let $W_A$ be the sum of $\prod_{e \in D}\tanh J_e$ over all $D \subseteq E$ with $\operatorname{odd}(D) = A$. Then $W_\emptyset > 0$ and
   $$
   \langle \sigma_A \rangle_{G;J,0} = \frac{W_A}{W_\emptyset}.
   $$
   This value is $0$ if $|A|$ is odd, and it is at least $0$ if all $J_e \ge 0$.
3. (Edges leading outside) Let a finite set $B$ and functions $p : B \to V$, $L : B \to \mathbb{R}$ be given, and let $h_x = \sum_{b \in B,\, p(b) = x} L_b$ for $x \in V$. For $D \subseteq E$ and $C \subseteq B$ let $\operatorname{odd}(D, C)$ be the set of all $x$ for which the sum of $\deg_{(V, D)}(x)$ and the number of $b \in C$ with $p(b) = x$ is odd, and put
   $$
   \begin{aligned}
   W_A' = {} & \sum_{\substack{D \subseteq E,\, C \subseteq B \\ \operatorname{odd}(D, C) = A}} \Bigl(\prod_{e \in D}\tanh J_e \\
   & \qquad\quad \cdot \prod_{b \in C}\tanh L_b\Bigr).
   \end{aligned}
   $$
   Then $W_\emptyset' > 0$ and $\langle \sigma_A \rangle_{G;J,h} = W_A'/W_\emptyset'$.
:::

## 직관

$\sigma_x\sigma_y$는 $1$이거나 $-1$입니다. 이런 수 $s$에서는 지수함수가 일차식입니다. $\exp(Js) = \cosh J + s\sinh J$이기 때문입니다. 그래서 변마다 하나씩 있는 지수함수의 곱은 변마다 "$1$을 고르거나 $\tanh J_e\,\sigma_x\sigma_y$를 고르는" 곱이 되고, 펼치면 고른 변의 집합 $D$마다 항이 하나씩 나옵니다.

이제 스핀에 대하여 더합니다. 한 꼭짓점의 스핀이 홀수 번 곱해진 항은 그 스핀이 $1$일 때와 $-1$일 때가 상쇄되어 사라집니다. 남는 것은 스핀이 모두 짝수 번씩 곱해진 항뿐이고, 그 항은 스핀과 무관한 수입니다. 분배함수에서는 이것이 모든 꼭짓점의 차수가 짝수인 $D$, 곧 닫힌 고리들로 된 $D$입니다.

이 식이 고온에서 쓸모 있는 까닭은 $\beta$가 작으면 $\tanh\beta$도 작아서 변이 많은 $D$의 항이 작기 때문입니다. $\langle\sigma_x\sigma_y\rangle$의 분자에는 $x$와 $y$를 잇는 경로를 포함하는 $D$만 나타나므로, $x$와 $y$가 멀면 모든 항이 작습니다. 등식 자체는 $\beta$의 크기와 관계없이 성립합니다.

## 증명

:::idea
$s \in \{-1, 1\}$이면 $\exp(Js) = \cosh J\,(1 + s\tanh J)$이다. 곱을 펼치고 스핀에 대하여 먼저 더한다.
:::

:::hint
$k_x$가 정수일 때 $\prod_x \sigma_x^{k_x}$를 모든 스핀 배열에서 더하면, $k_x$가 모두 짝수일 때만 $0$이 아니다.
:::

:::proof
**(1)** [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (2)를 $\mathcal{C} = E$, $K_e = J_e$로 쓴 것이다. $D \subseteq E$에서 $x \in e$인 $e \in D$의 개수가 $\deg_{(V, D)}(x)$이므로, 그 항목의 $o(D)$가 여기의 $\operatorname{odd}(D)$이다.

**(2)** (1)의 왼쪽은 $A = \emptyset$일 때 분배함수이고 양수이다. $\cosh J_e \ge 1$이므로 $W_\emptyset > 0$이다. (1)을 $A$와 $\emptyset$에 써서 나누면 등식을 얻는다. 차수와 악수 보조정리의 (3)의 (ii)에 의해 그래프 $(V, D)$에서 차수가 홀수인 꼭짓점은 짝수 개이므로, $|A|$가 홀수이면 $\operatorname{odd}(D) = A$인 $D$가 없고 $W_A = 0$이다. $J_e \ge 0$이면 $\tanh J_e \ge 0$이므로 $W_A \ge 0$이다.

**(3)** $\sum_{x \in V}h_x\sigma_x = \sum_{b \in B}L_b\sigma_{p(b)}$이다. $s \in \{-1, 1\}$이고 $u$가 실수이면 쌍곡코사인과 쌍곡사인의 (1)과 (2)에 의해 $\exp(us) = \cosh u\,(1 + s\tanh u)$이므로, [[product-of-finite-sums|유한 합들의 곱]]의 (4)에 의해
$$
\begin{aligned}
&\exp\Bigl(\sum_{x \in V}h_x\sigma_x\Bigr) = \Bigl(\prod_{b \in B}\cosh L_b\Bigr) \\
&\qquad \cdot \sum_{C \subseteq B}\Bigl(\prod_{b \in C}\tanh L_b\Bigr)\sigma_{o(C)}
\end{aligned}
$$
이다. 여기서 $o(C)$는 $p(b) = x$인 $b \in C$의 개수가 홀수인 $x$ 전체의 집합이고, $\sigma_x^2 = 1$이므로 $\prod_{b \in C}\sigma_{p(b)} = \sigma_{o(C)}$이다. 유한 그래프 위의 이징 모형의 (7)에 의해 $\sigma_A\sigma_{o(C)} = \sigma_{A \triangle o(C)}$이다. $C$마다 (1)을 $A \mathbin{\triangle} o(C)$에 쓰면 $\operatorname{odd}(D) = A \mathbin{\triangle} o(C)$인 $D$가 남는데, 이것은 $\operatorname{odd}(D, C) = \operatorname{odd}(D) \mathbin{\triangle} o(C) = A$와 같은 말이다. 따라서
$$
\begin{aligned}
&\sum_\sigma \sigma_A\,w_{G;J,h}(\sigma) \\
&= 2^{|V|}\Bigl(\prod_{e \in E}\cosh J_e\prod_{b \in B}\cosh L_b\Bigr)W_A'
\end{aligned}
$$
이다. $A = \emptyset$일 때 왼쪽은 양수이므로 $W_\emptyset' > 0$이고, 나누면 된다.
:::

## 예시와 반례

:::example[사이클과 숲]
$G$가 꼭짓점 $N \ge 3$개가 사이클 하나를 이루는 그래프이고 모든 $J_e = \beta$라 합시다. 모든 차수가 짝수인 변 집합은 $\emptyset$과 $E$ 둘뿐입니다. 변 하나가 들면 그 끝점에서 다음 변도 들어야 하기 때문입니다. 따라서
$$
Z = 2^N(\cosh\beta)^N\bigl(1 + (\tanh\beta)^N\bigr)
$$
입니다. 사이클이 없는 그래프에서는 $\emptyset$ 하나뿐이므로 $Z = 2^{|V|}\prod_{e \in E}\cosh J_e$입니다. 공집합이 아닌 $D$의 차수가 모두 짝수이면 차수가 $1$ 이상인 꼭짓점의 차수가 $2$ 이상이고, [[cycle-in-a-graph|그래프의 사이클]]의 (6)에 의해 사이클이 있기 때문입니다.
:::

:::example[삼각형의 상관]
꼭짓점이 $1$, $2$, $3$인 완전그래프에서 모든 $J_e = \beta$이고 $t = \tanh\beta$라 합시다. $\operatorname{odd}(D) = \{1, 2\}$인 $D$는 변 $\{1, 2\}$ 하나와, $1$에서 $3$을 거쳐 $2$로 가는 두 변입니다. 따라서
$$
\langle\sigma_1\sigma_2\rangle = \frac{t + t^2}{1 + t^3}
$$
입니다. $t = \frac{1}{2}$이면 $\frac{2}{3}$이고, 변 $\{1, 2\}$만 있을 때의 값 $\frac{1}{2}$보다 큽니다.
:::

:::counterexample[상호작용이 음수이면 상관이 음수일 수 있다]
꼭짓점이 둘이고 변 하나의 상호작용이 $J$이면 $\langle\sigma_1\sigma_2\rangle = \tanh J$이고, $J < 0$이면 음수입니다. 상호작용이 음수인 변이 있다고 해서 늘 음수인 상관이 있는 것은 아닙니다. 한 줄로 놓인 세 꼭짓점에서 두 변의 상호작용이 모두 $-1$이면 양 끝의 상관은 $(\tanh 1)^2 > 0$입니다.
:::

## 확인 질문

:::check[장이 없는 이징 모형에서 상호작용의 부호를 모두 바꾸면 분배함수가 변하는가?]
변할 수도 있고 변하지 않을 수도 있습니다. $\tanh(-J) = -\tanh J$이므로 변이 홀수 개인 항의 부호만 바뀝니다. 상자 격자 그래프처럼 모든 사이클의 길이가 짝수이면 차수가 모두 짝수인 변 집합은 서로소인 사이클들로 나뉘어 변이 짝수 개이므로 변하지 않습니다. 삼각형에서는 $1 + t^3$이 $1 - t^3$으로 바뀝니다.
:::

:::check[스핀 하나의 평균은 장이 있을 때 왜 0 이 아닐 수 있는가?]
(3)에서 $C$가 공집합이 아닐 수 있기 때문입니다. 꼭짓점이 $x$ 하나이고 $B$의 원소도 $b$ 하나이면 $\operatorname{odd}(\emptyset, \{b\}) = \{x\}$이므로 $W_{\{x\}}' = \tanh L_b$이고 $W_\emptyset' = 1$입니다. 따라서 $\langle\sigma_x\rangle = \tanh h_x$입니다.
:::
