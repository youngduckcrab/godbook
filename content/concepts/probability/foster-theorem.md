---
title: 포스터 정리
title_en: Foster's Theorem
aliases: [포스터의 첫째 정리, 유효저항의 합 공식, Foster's first theorem, Foster's network theorem, sum rule for effective resistances]
kind: theorem
field: probability
msc: ["94C05", "05C50", "31C20"]
level: undergrad
summary: 유한한 연결 회로망에서 이웃한 두 점마다 전도도와 유효저항을 곱해 모두 더하면 점의 개수보다 하나 작은 수가 된다는 것을 증명한다. 모든 변이 대칭으로 서로 옮겨지는 그래프에서는 이웃한 두 점 사이의 유효저항이 이것만으로 정해진다.
requires: [weighted-network, examples-of-networks, harmonic-function-on-a-network, effective-conductance, effective-resistance-examples, unit-current-potential, commute-time-identity, graph, degree-and-handshake-lemma, function, injective-surjective-bijective, cartesian-product, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: markowsky-palacios-sum-rules-for-effective-resistances
    loc: "2 Foster's Theorems, 식 (1) (p.4); 3 Foster's Theorems and electric resistance on infinite graphs - a summary of the literature, 식 (5) (p.5), 나무에 관한 설명 (p.6)"
    checked: original
    note: "식 (1)은 변의 저항이 모두 1 인 유한 그래프에서 이웃한 순서쌍마다 유효저항을 더하면 2(n − 1) 이라는 것이고 R. M. Foster 의 결과라고 적는다. 증명은 다른 논문을 가리킨다. (2)가 이것을 변마다 한 번씩 센 꼴이다. 식 (5)(p.5)는 꼭짓점과 변이 모두 대칭인 k-정칙 그래프에서 이웃한 두 점의 유효저항이 2(n − 1)/(kn) 이라는 것이고, (3)의 (iii)이 정칙이라는 가정 없이 이것을 담는다. p.6 은 무한한 이진나무에 같은 셈을 그대로 옮기면 이웃한 점의 저항이 2/3 으로 나와 실제 값 1 과 어긋난다는 것을 지적한다. (1)의 증명은 이 사이트가 적었다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric (p.7)"
    checked: original
    note: "출처 p.7 은 정칙이고 변이 대칭으로 옮겨지는 그래프에서 변 ab 의 유효저항이 (|V| − 1)/|E| 라고 적는다. (3)의 (iii)이다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.3.4 Effective resistance and the escape probability, 정육면체의 계산 (p.44–45)"
    checked: original
    note: "출처는 정육면체의 이웃한 두 점 사이의 유효저항 7/12 를 전압이 같은 점을 모은 뒤 직렬과 병렬로 줄여 얻는다. 예시 '정육면체의 변의 유효저항을 셈 없이'가 같은 값을 (3)의 (iii)으로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{Reff}(x, y)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이며 $\operatorname{Reff}(x, x) = 0$이다([[unit-current-potential|단위 전류의 전위]]). 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이라 하자. 다음이 성립한다.

1. (포스터 정리)
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in V \times V} c(x, y) \operatorname{Reff}(x, y) \\
   &\quad = |V| - 1
   \end{aligned}
   $$
   이다. 고리의 항은 $0$이고, 서로 다른 두 이웃은 $(x, y)$와 $(y, x)$로 두 번 들어간다.
2. (그래프) $G = (V, E)$가 모든 꼭짓점의 차수가 $1$ 이상인 연결 그래프이고 $c = c^G$가 [[examples-of-networks|회로망의 예]]의 (1)의 단위 전도도 회로망이라 하자. $G$의 변 $e = \{x, y\}$에 대하여 $\operatorname{Reff}(e) = \operatorname{Reff}(x, y)$로 쓰면
   $$
   \sum_{e \in E} \operatorname{Reff}(e) = |V| - 1
   $$
   이다.
3. (변의 유효저항의 평균) $G$가 (2)의 것이고 $m = \frac{|V| - 1}{|E|}$라 하자.
   - (i) $\operatorname{Reff}(e) \le m$인 $e \in E$와 $\operatorname{Reff}(e') \ge m$인 $e' \in E$가 있다.
   - (ii) 모든 변의 유효저항이 같으면 모든 $e \in E$에서 $\operatorname{Reff}(e) = m$이다.
   - (iii) 모든 $\{x, y\}, \{x', y'\} \in E$에 대하여, $\{\sigma(x), \sigma(y)\} = \{x', y'\}$이고 모든 $z, w \in V$에서 $c(\sigma(z), \sigma(w)) = c(z, w)$인 전단사 $\sigma : V \to V$가 있으면, 모든 $e \in E$에서 $\operatorname{Reff}(e) = m$이다.
:::

:::english
Networks $(V, c)$ and connected networks are as in the entry on networks and conductances, and $\operatorname{Reff}(x, y)$ is as in the entry on effective conductance and effective resistance, with $\operatorname{Reff}(x, x) = 0$ as in the entry on the potential of a unit current. Sums over finite sets are as in the entry on sums over a finite set. Let $(V, c)$ be a connected network with $V$ finite. The following hold.

1. (Foster's theorem)
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{(x, y) \in V \times V} c(x, y) \operatorname{Reff}(x, y) \\
   &\quad = |V| - 1.
   \end{aligned}
   $$
   The terms of loops are $0$, and two distinct neighbours enter twice, as $(x, y)$ and as $(y, x)$.
2. (Graphs) Let $G = (V, E)$ be a connected graph in which every vertex has degree at least $1$, and let $c = c^G$ be its unit conductance network, as in (1) of the entry on examples of networks. Writing $\operatorname{Reff}(e) = \operatorname{Reff}(x, y)$ for an edge $e = \{x, y\}$ of $G$, we have
   $$
   \sum_{e \in E} \operatorname{Reff}(e) = |V| - 1.
   $$
3. (The average effective resistance of an edge) Let $G$ be as in (2) and let $m = \frac{|V| - 1}{|E|}$.
   - (i) There are $e \in E$ with $\operatorname{Reff}(e) \le m$ and $e' \in E$ with $\operatorname{Reff}(e') \ge m$.
   - (ii) If all edges have the same effective resistance, then $\operatorname{Reff}(e) = m$ for all $e \in E$.
   - (iii) Suppose that for all $\{x, y\}, \{x', y'\} \in E$ there is a bijection $\sigma : V \to V$ with $\{\sigma(x), \sigma(y)\} = \{x', y'\}$ and $c(\sigma(z), \sigma(w)) = c(z, w)$ for all $z, w \in V$. Then $\operatorname{Reff}(e) = m$ for all $e \in E$.
:::

## 직관

전도도와 유효저항의 곱 $c(x, y) \operatorname{Reff}(x, y)$는 두 점을 잇는 변이 얼마나 없어서는 안 되는지를 재는 수입니다. 변이 유일한 길이면 유효저항이 변의 저항과 같아 곱이 $1$이고, 다른 길이 많으면 $0$에 가까워집니다. 포스터 정리는 이 수들을 모두 더하면 회로망의 모양과 전도도에 관계없이 점의 개수에서 $1$을 뺀 수가 된다고 말합니다.

나무에서는 모든 변이 유일한 길이므로 곱이 모두 $1$이고, 변의 개수가 점의 개수보다 하나 작다는 것과 같은 말입니다. 점을 그대로 두고 변을 더 넣으면 이미 있던 변의 몫은 줄거나 그대로이고, 새 변의 몫까지 더한 합은 변하지 않습니다.

합이 이렇게 간단한 까닭은 증명의 마지막 줄에 있습니다. 점 $x$마다 단위 전류를 넣고 정해 둔 점 $b$에서 빼냅니다. 전류를 넣은 점에서 나가는 양은 $1$이고, 그것을 $b$가 아닌 모든 점에서 더하면 점의 개수보다 하나 작은 수가 됩니다.

## 증명

:::idea
점 $b$를 하나 정하고 $\operatorname{Reff}(x, y)$를 $x$에서 $b$로의 전위와 $y$에서 $b$로의 전위로 적는다. 두 몫이 대칭이어서 합은 $x$에서 나가는 양의 합이 된다.
:::

:::hint
단위 전류의 전위의 (4)에서 $\varphi_{x,y}$를 $\varphi_{x,b}$와 $\varphi_{b,y}$로 적고 $x$에서의 값을 봅니다.
:::

:::proof
**(1)의 증명.** $V$는 공집합이 아니므로 $b \in V$를 하나 정한다. $x, y \in V$라 하자. 단위 전류의 전위의 (4)에 의해
$$
\begin{aligned}
&\operatorname{Reff}(x, y) = \varphi_{x,y}(x) \\
&\ = \varphi_{x,b}(x) + \varphi_{b,y}(x) - \varphi_{x,b}(y)
\end{aligned}
$$
이고, $\varphi_{b,y}(x) = \operatorname{Reff}(y, b) - \varphi_{y,b}(x) = \varphi_{y,b}(y) - \varphi_{y,b}(x)$이다. 따라서 $t(x, y) = \varphi_{x,b}(x) - \varphi_{x,b}(y)$로 두면 $\operatorname{Reff}(x, y) = t(x, y) + t(y, x)$이다. $c$가 대칭이고 $(x, y)$를 $(y, x)$로 보내는 함수가 $V \times V$의 전단사이므로, 유한집합 위의 합의 (3)과 (7)에 의해
$$
\begin{aligned}
&\frac{1}{2} \sum_{(x, y) \in V \times V} c(x, y) \operatorname{Reff}(x, y) \\
&\ = \sum_{(x, y) \in V \times V} c(x, y)\, t(x, y) \\
&\ = \sum_{x \in V} \sum_{y \in V} c(x, y) \\
&\qquad\quad \cdot \bigl(\varphi_{x,b}(x) - \varphi_{x,b}(y)\bigr) \\
&\ = \sum_{x \in V} \mathrm{L}_c \varphi_{x,b}(x)
\end{aligned}
$$
이다. 마지막 등호는 회로망과 전도도의 (1)의 (ii)이다. $x \ne b$이면 $\mathrm{L}_c \varphi_{x,b}(x) = 1$이고 $x = b$이면 $\varphi_{b,b} = 0$이므로 $0$이다. 그러므로 합은 $|V - \{b\}| = |V| - 1$이다.

**(2)의 증명.** (1)의 왼쪽에서 $0$이 아닌 항은 $\{x, y\} \in E$인 $(x, y)$의 항이다. 변 $\{x, y\}$마다 그런 순서쌍이 $(x, y)$와 $(y, x)$ 둘이고 항의 값은 모두 $\operatorname{Reff}(\{x, y\})$이다. 유한집합 위의 합의 (6)으로 변마다 나누어 더한다.

**(3)의 증명.** 모든 꼭짓점의 차수가 $1$ 이상이고 $V$가 공집합이 아니므로 $|E| \ge 1$이다. 모든 $e$에서 $\operatorname{Reff}(e) > m$이면, 차 $\operatorname{Reff}(e) - m$은 모두 양수인데 (2)에 의해 그 합은 $0$이다. 이것은 유한집합 위의 합의 (5)의 (iii)과 어긋난다. 모든 $e$에서 $\operatorname{Reff}(e) < m$일 때도 같다. 모든 변의 유효저항이 $s$이면 (2)에 의해 $|E|\, s = |V| - 1$이다. (iii)의 가정이 성립하면 유효 전도도와 유효저항의 (7)에 의해 $\operatorname{Reff}(\sigma(x), \sigma(y)) = \operatorname{Reff}(x, y)$이고, 유효저항이 대칭이므로 임의의 두 변의 유효저항이 같다. (ii)를 쓴다.
:::

## 예시와 반례

:::example[정육면체의 변의 유효저항을 셈 없이]
정육면체의 꼭짓점은 $8$개, 변은 $12$개입니다. 한 자리의 값을 맞바꾸는 것과 자리의 순서를 바꾸는 것을 이으면 아무 변이나 다른 변으로 옮길 수 있으므로, 이웃한 두 점 사이의 유효저항은 $\frac{7}{12}$입니다. [[effective-resistance-examples|유효저항의 계산 예]]의 (4)에서 전압을 모두 적어 얻은 값과 같습니다.
:::

:::example[전도도가 다른 삼각형에서 합이 2]
$c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$인 세 점 회로망에서 유효저항은 차례로 $\frac{5}{11}$, $\frac{4}{11}$, $\frac{3}{11}$입니다. 전도도를 곱해 더하면 $\frac{5}{11} + \frac{8}{11} + \frac{9}{11} = 2$이고 $|V| - 1$과 같습니다.
:::

:::counterexample[차수가 모두 같아도 변의 유효저항이 다른 그래프]
삼각형 두 개 $\{1, 2, 3\}$, $\{4, 5, 6\}$을 변 $\{1, 4\}$, $\{2, 5\}$, $\{3, 6\}$으로 이은 그래프는 모든 꼭짓점의 차수가 $3$이고 변이 $9$개라 (3)의 $m$은 $\frac{5}{9}$입니다. 그러나 삼각형의 변의 유효저항은 $\frac{8}{15}$, 두 삼각형을 잇는 변의 유효저항은 $\frac{3}{5}$으로 다릅니다. 합은 $6 \cdot \frac{8}{15} + 3 \cdot \frac{3}{5} = 5$로 맞습니다. 차수만 같아서는 (iii)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[점이 하나뿐인 회로망에서 (1)은 무엇을 말하는가?]
$V = \{a\}$이면 항은 고리의 $c(a, a) \operatorname{Reff}(a, a) = 0$ 하나이고 오른쪽은 $1 - 1 = 0$입니다.
:::

:::check[이웃한 두 점 사이의 통근 시간을 모두 더하면?]
$G$가 (2)의 그래프이고 $V = \{1, \dots, r\}$이면, [[commute-time-identity|통근 시간 등식]]의 (3)에 의해 변마다 통근 시간은 $2|E| \operatorname{Reff}(e)$입니다. 모두 더하면 $2|E|(|V| - 1)$입니다. 변 하나에서의 평균은 $2(|V| - 1)$이고 변의 개수가 나타나지 않습니다.
:::
