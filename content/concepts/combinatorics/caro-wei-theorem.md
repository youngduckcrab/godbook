---
title: 카로–웨이 정리
title_en: The Caro–Wei Theorem
aliases: [카로-웨이 부등식, 차수로 얻는 안정집합의 하한, Caro–Wei theorem, Caro-Wei bound, stable set lower bound]
kind: theorem
field: combinatorics
msc: ["05C69", "05D40", "05C35"]
level: undergrad
summary: "그래프의 안정집합의 가장 큰 크기 α(G)가 1/(deg(v) + 1) 의 합 이상이라는 카로–웨이 정리를, 꼭짓점을 무작위 순서로 늘어놓아 증명한다. 여기서 |V|² ≤ α(G)(|V| + 2|E|) 와, 서로 인접한 꼭짓점의 개수로 변의 개수를 누르는 투란의 어림을 얻는다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, function-composition, inverse-function, symmetric-group, finite-set, number-of-elements-is-unique, disjoint-union-count, image-of-finite-set, well-ordering-principle, factorial, number-of-injections, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, graph, degree-and-handshake-lemma, graph-homogeneous-set, turan-theorem, uniform-distribution, expectation-by-indicators, first-moment-principle]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "7.1. Definition and the Caro–Wei theorem, Theorem 7.1.4, p. 320; Example 7.1.5, p. 321; 첫 증명 p. 321–324; Remark 7.1.6, p. 324; 둘째 증명 p. 325–326; Remark 7.1.7 과 Exercise 7.1, p. 326; 7.2. A weaker (but simpler) lower bound, Corollary 7.2.1, p. 326, 증명 p. 328; Lemma 7.2.2, p. 327, 증명 p. 327–328; 7.3. A proof of Turan's theorem, p. 329–330"
    checked: original
    note: "Theorem 7.1.4 가 (1)이고 Corollary 7.2.1 이 (2)의 나눗셈 꼴이다. 첫 증명은 꼭짓점을 늘어놓은 열마다 이웃보다 먼저 나오는 꼭짓점을 모으고 그 크기를 모든 열에 걸쳐 더하며, Remark 7.1.6 은 그것을 확률의 말로 바꾸는 법을 적는다. 이 항목은 그 확률의 꼴이다. v 가 이웃보다 먼저 나올 확률을 출처는 v 를 첫 이웃과 맞바꾸는 함수로 세고, 이 항목은 가장 먼저 나오는 원소에 따라 순서 전체를 나누어 조각들의 크기가 같음을 보인다. (2)는 출처처럼 (1)에서 이끌어 낸다. 그때 쓰는 역수의 합의 어림(Lemma 7.2.2)을 출처는 옌센, 코시–슈바르츠 등 여러 길로 보이고, 이 항목은 항마다의 일차식 어림으로 보인다. 7.3절은 (2)를 여그래프에 써서 투란 정리를 얻는데, (3)이 그 계산이다. 둘째 증명은 차수가 가장 작은 꼭짓점을 고르고 그것과 이웃을 지우는 귀납이다. Example 7.1.5 는 정리가 주는 크기가 2 인데 실제로는 크기 3 인 안정집합이 있는 그래프이고, 반례 '어림이 참값보다 작은 그래프'가 같은 현상이다. Exercise 7.1 은 차수가 모두 1 이상일 때 분자를 2 로 바꾼 합 이상의 크기로 유도 부분그래프가 숲인 집합을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 안정집합, $\omega(G)$, $\alpha(G)$, 여그래프는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. $\sum_{v \in V}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $G = (V, E)$가 그래프이고 $n = |V|$라 하자. 다음이 성립한다.

1. (카로–웨이 정리)
   $$
   \alpha(G) \ge \sum_{v \in V} \frac{1}{\deg_G(v) + 1}
   $$
   이다.
2. (변의 개수로 쓴 꼴) $n^2 \le \alpha(G) \cdot (n + 2|E|)$이다.
3. (변의 개수의 상한) $\omega(G) \cdot 2|E| \le (\omega(G) - 1) \cdot n^2$이다.
:::

:::english
Graphs are as in the entry on graphs, the degree $\deg_G(v)$ as in the entry on degrees and the handshake lemma, and stable sets, $\omega(G)$, $\alpha(G)$ and complements as in the entry on homogeneous sets. The sum $\sum_{v \in V}$ is as in the entry on sums over a finite set. Let $G = (V, E)$ be a graph and $n = |V|$. The following hold.

1. (Caro–Wei theorem)
   $$
   \alpha(G) \ge \sum_{v \in V} \frac{1}{\deg_G(v) + 1}.
   $$
2. (In terms of the number of edges) $n^2 \le \alpha(G) \cdot (n + 2|E|)$.
3. (An upper bound for the number of edges) $\omega(G) \cdot 2|E| \le (\omega(G) - 1) \cdot n^2$.
:::

## 직관

서로 아는 사람이 없는 모임을 크게 만들고 싶습니다. 사람들을 무작위 순서로 한 줄로 세우고, 자기가 아는 사람 모두보다 앞에 선 사람만 뽑습니다. 뽑힌 두 사람이 서로 안다면 둘 다 상대보다 앞에 서야 하므로 그런 일은 없습니다. 그래서 뽑힌 사람들은 언제나 서로 모르는 사이입니다.

아는 사람이 $d$명인 사람이 뽑히려면, 자기와 그 $d$명을 합친 $d + 1$명 가운데 맨 앞이어야 합니다. $d + 1$명이 맨 앞에 설 가능성은 모두 같으므로 확률은 $1/(d + 1)$입니다. 이것을 모두 더한 것이 뽑히는 사람 수의 평균이고, 평균 이상을 뽑는 순서가 있습니다.

(2)는 차수를 하나하나 모를 때 변의 개수만으로 쓰는 꼴입니다. 변이 적으면 큰 안정집합이 있다는 것이 부등식으로 나타납니다. (3)은 변이 있고 없음을 뒤집어 읽은 것입니다. 서로 인접한 꼭짓점의 집합이 크지 않으면 변이 너무 많을 수 없습니다.

(2)와 (3)의 부등식은 [[turan-theorem|투란 정리]]의 (4)와 (2)에서도 나옵니다. (3)은 투란 정리의 (2)에서 $r = \omega(G)$로 둔 것입니다. 투란 정리의 (1)은 이 어림보다 정밀해서 나머지까지 정확히 맞춘 값을 주지만, 이 항목의 증명은 투란 정리를 쓰지 않습니다. 거꾸로 (1)은 꼭짓점마다의 차수를 쓰므로, 변의 개수만 쓰는 (2)보다 큰 값을 줄 때가 있습니다.

## 증명

:::idea
전단사 $V \to \{1, \dots, n\}$ 전체의 균등 확률공간에서, 이웃 모두보다 번호가 작은 꼭짓점의 집합은 언제나 안정집합이고, 그 크기의 기댓값이 오른쪽의 합이다.
:::

:::hint
$X = \Gamma_G(v) \cup \{v\}$로 두고, $X$에서 번호가 가장 작은 원소가 $u$인 순서 전체를 $R_u$라 합시다. $R_v$와 $R_u$ 사이의 전단사를 찾아보세요. $u$와 $v$의 번호를 맞바꾸면 됩니다.
:::

:::hint
(2)에는 $x > 0$일 때 $1/x \ge 2c - c^2 x$라는 부등식을 씁니다. $c$를 어떻게 잡으면 좋을까요?
:::

:::proof
**(1)의 증명.** $\mathcal{S}$를 $V$에서 $\{1, \dots, n\}$으로의 전단사 전체의 집합이라 하자. $\mathcal{S}$는 공집합이 아닌 유한집합이다([[number-of-injections|단사의 개수]]의 (8)). $\mathcal{S}$ 위의 [[uniform-distribution|균등 확률공간]]을 생각하고 그 확률을 $P$라 하자. $\sigma \in \mathcal{S}$에 대하여
$$
\begin{aligned}
J_\sigma = \{v \in V :{} & \text{모든 } u \in \Gamma_G(v)\text{에서} \\
& \sigma(v) < \sigma(u)\}
\end{aligned}
$$
로 두자. $J_\sigma$는 안정집합이다. $u, v \in J_\sigma$이고 $\{u, v\} \in E$이면 $u \in \Gamma_G(v)$, $v \in \Gamma_G(u)$이므로 $\sigma(v) < \sigma(u)$이고 $\sigma(u) < \sigma(v)$가 되어 모순이기 때문이다. 따라서 모든 $\sigma$에서 $|J_\sigma| \le \alpha(G)$이다.

$v \in V$를 하나 잡고 $X = \Gamma_G(v) \cup \{v\}$로 두자. $v \notin \Gamma_G(v)$이므로 $|X| = \deg_G(v) + 1$이다. $u \in X$마다
$$
\begin{aligned}
R_u = \{&\sigma \in \mathcal{S} : \\
& \text{모든 } w \in X - \{u\}\text{에서} \\
& \sigma(u) < \sigma(w)\}
\end{aligned}
$$
로 두자. $\sigma \in \mathcal{S}$이면 자연수의 집합 $\{\sigma(w) : w \in X\}$에 최소 원소가 있고 $\sigma$는 단사이므로, $\sigma \in R_u$인 $u \in X$가 정확히 하나 있다. 곧 $R_u$ ($u \in X$)들은 둘씩 서로소이고 합집합이 $\mathcal{S}$이다.

$u \in X$라 하고 $\tau : V \to V$를 $u$와 $v$를 맞바꾸고 다른 원소는 그대로 두는 전단사라 하자($u = v$이면 항등함수). $\tau \circ \tau$는 항등함수이고 $\tau$는 $X$를 $X$로 옮긴다. $\sigma \in R_v$이면 $\sigma \circ \tau \in R_u$이다. $(\sigma \circ \tau)(u) = \sigma(v)$이고, $w \in X - \{u\}$이면 $\tau(w) \in X - \{v\}$이므로 $(\sigma \circ \tau)(w) = \sigma(\tau(w)) > \sigma(v)$이기 때문이다. 같은 까닭으로 $\sigma \in R_u$이면 $\sigma \circ \tau \in R_v$이다. 두 대응은 서로 역이므로 $|R_u| = |R_v|$이다. 따라서 $|\mathcal{S}| = |X| \cdot |R_v|$이고
$$
P(R_v) = \frac{|R_v|}{|\mathcal{S}|} = \frac{1}{\deg_G(v) + 1}
$$
이다. $X - \{v\} = \Gamma_G(v)$이므로 "$\sigma \in R_v$"는 "$v \in J_\sigma$"와 같은 조건이다.

[[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $\sigma$에서의 값이 $|J_\sigma|$인 확률변수의 기댓값은 (1)의 오른쪽의 합이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (4)에 의해 $|J_\sigma|$가 그 합 이상인 $\sigma$가 있고, $\alpha(G) \ge |J_\sigma|$이다.

**(2)의 증명.** $c > 0$, $x > 0$인 실수에 대하여 $(1 - cx)^2 \ge 0$이므로 $1 \ge 2cx - c^2x^2$이고, $x$로 나누면 $1/x \ge 2c - c^2 x$이다. $K = n + 2|E|$로 두면 $n \ge 1$이므로 $K > 0$이고, 악수 보조정리(차수와 악수 보조정리의 (2))에 의해 $\sum_{v \in V} (\deg_G(v) + 1) = K$이다. $c = n/K$로 두고 $x = \deg_G(v) + 1$에 부등식을 쓴 뒤 모든 $v$에서 더하면
$$
\begin{aligned}
\sum_{v \in V} \frac{1}{\deg_G(v) + 1} &\ge 2cn - c^2 K \\
&= \frac{2n^2}{K} - \frac{n^2}{K} = \frac{n^2}{K}
\end{aligned}
$$
이다. (1)에 의해 $\alpha(G) \ge n^2/K$이고, 양변에 $K$를 곱하면 된다.

**(3)의 증명.** 여그래프를 $\overline{G} = (V, E')$이라 하자. 원소가 $2$개인 $V$의 부분집합은 $E$와 $E'$ 가운데 정확히 하나에 들므로 차수와 악수 보조정리의 (5)에 의해 $2|E| + 2|E'| = n(n - 1)$이고, $n + 2|E'| = n^2 - 2|E|$이다. 동질 부분집합과 ω(G), α(G)의 (3)에 의해 $\alpha(\overline{G}) = \omega(G)$이다. (2)를 $\overline{G}$에 쓰면
$$
n^2 \le \omega(G) \cdot (n^2 - 2|E|)
$$
이고, 옮겨 적으면 (3)이다.
:::

## 예시와 반례

:::example[서로 떨어진 완전그래프들]
꼭짓점이 여섯이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$과 $\{4, 5\}$뿐인 그래프를 봅시다. 차수는 차례로 $2, 2, 2, 1, 1, 0$이므로 (1)의 오른쪽은 $3 \cdot \frac{1}{3} + 2 \cdot \frac{1}{2} + 1 = 3$입니다. 안정집합은 $\{1, 2, 3\}$, $\{4, 5\}$, $\{6\}$에서 하나씩만 고를 수 있으므로 $\alpha(G) = 3$이고 등호입니다. (2)는 $36 \le 3 \cdot (6 + 8) = 42$로 등호가 아닙니다. 차수가 모두 같지 않으면 (2)에서 잃는 것이 있습니다.
:::

:::example[변이 없는 그래프와 완전그래프]
변이 없으면 모든 차수가 $0$이므로 (1)의 오른쪽은 $n$이고 $\alpha(G) = n$입니다. 완전그래프이면 모든 차수가 $n - 1$이므로 오른쪽은 $n \cdot \frac{1}{n} = 1$이고 $\alpha(G) = 1$입니다. 두 경우 모두 등호이고, 꼭짓점이 하나인 그래프는 두 경우에 다 들어갑니다.
:::

:::counterexample[어림이 참값보다 작은 그래프]
꼭짓점 $0$이 $1, 2, 3, 4$와 인접하고 다른 변이 없는 그래프에서 (1)의 오른쪽은 $\frac{1}{5} + 4 \cdot \frac{1}{2} = \frac{11}{5}$이므로 정리가 주는 것은 $\alpha(G) \ge 3$입니다. 실제로는 $\{1, 2, 3, 4\}$가 안정집합이어서 $\alpha(G) = 4$입니다. (1)이 늘 등호인 것은 아닙니다.
:::

## 확인 질문

:::check[차수가 모두 d 이하일 때]
모든 꼭짓점의 차수가 $d$ 이하이면 $\alpha(G)$에 대해 무엇을 알 수 있나요?

---

(1)의 각 항이 $1/(d + 1)$ 이상이므로 $\alpha(G) \ge n/(d + 1)$입니다. $d = 0$이면 $\alpha(G) \ge n$, 곧 모든 꼭짓점이 안정집합을 이룬다는 것이 됩니다.
:::

:::check[삼각형이 없는 그래프의 변의 개수]
서로 인접한 세 꼭짓점이 없는 그래프에서 (3)은 무엇을 말하나요?

---

$\omega(G) \le 2$입니다. $\omega(G) = 2$이면 (3)은 $4|E| \le n^2$입니다. $\omega(G) = 1$이면 변이 없으므로 같은 부등식이 성립합니다. 따라서 어느 경우에나 변은 $n^2/4$개 이하입니다.
:::
