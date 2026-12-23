---
title: 그래프의 섀넌 용량
title_en: Shannon Capacity of a Graph
aliases: [섀넌 용량, 혼동 그래프, 오류 확률이 0인 채널 부호, Shannon capacity, zero-error capacity, confusion graph]
kind: definition
field: combinatorics
msc: ["05C69", "94A24", "05C76"]
level: undergrad
summary: 그래프 G 의 강한 거듭제곱마다 안정집합의 최대 크기의 k제곱근을 잡고 그 상한을 섀넌 용량 Θ(G) 라 한다. Θ(G) 는 α(G) 이상이고 여그래프의 채색수 이하이다. 채널에서 헷갈릴 수 있는 두 글자를 이은 그래프가 G 이면, 오류 확률이 0 인 채널 부호의 전송률의 상한이 ln Θ(G) 이다.
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, prime-number, well-ordering-principle, finite-set, number-of-elements-is-unique, image-of-finite-set, order-properties-of-reals, real-number-arithmetic, upper-bound-and-supremum, least-upper-bound-property, power-of-a-real-number, square-root-exists, nth-root, sum-over-a-finite-set, finite-product-of-reals, natural-logarithm, laws-of-logarithm, graph, graph-isomorphism, subgraph, graph-coloring, graph-homogeneous-set, strong-product-of-graphs, discrete-memoryless-channel, channel-code-and-error-probability, channel-capacity, capacity-of-symmetric-channels]
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "2.2 The Shannon capacity of graphs, pp. 10–12; Definition 2.24, Theorem 2.8, p. 11; Theorem 2.9, 2.13, 2.14, p. 12; 2.4 Concluding preliminaries, Theorem 2.22, p. 15, Theorem 2.24, p. 16; 5절의 첫머리, p. 28"
    checked: original
    note: "2.2절 첫머리는 채널의 글자를 꼭짓점으로 하고 같은 출력이 나올 수 있는 두 글자를 이은 confusion graph 를 정하고, k 번 쓰는 채널의 confusion graph 가 k 번째 강한 거듭제곱이라고 말로 설명한다. (7)의 (i)–(iii)이 그 내용이고, 이 항목은 채널 부호의 오류 확률로 진술해 증명한다. Definition 2.24 는 Θ(G) 를 상한으로 정하고 극한과 같다고 적는다. 이 항목은 상한만 쓴다. Theorem 2.8 이 (3)이고 출처의 증명은 극한 꼴에서 바로 얻는다. Theorem 2.9 가 (4), Theorem 2.14 가 (5)의 뒤 문장의 두 부등식이다. Theorem 2.22 는 α(G) ≤ Θ(G) 와 Θ(G) ≤ χ(Ḡ) 를 로바스 수와 분수 독립수를 사이에 넣어 적는다. Theorem 2.13 은 서로소인 사본 m 개의 합의 섀넌 용량이 m Θ(G) 라는 것이다. 확인 질문 '변이 없는 그래프와 곱하면 섀넌 용량은 몇 배가 될까요?'의 그래프는 그런 합과 동형이고, 출처는 합과 곱의 쌍대 정리로, 이 항목은 안정집합을 나누어 보인다. 예시 '꼭짓점 네 개를 한 줄로 이은 그래프'의 값 2 는 경로 그래프의 값을 적은 Theorem 2.24 의 ℓ = 4 인 경우이고, 반례 '다섯 글자가 둥글게 헷갈리는 채널'의 5-사이클은 5절의 첫머리가 Θ 와 α 가 다른 예로 든다."
  - ref: sason-strongly-regular-friendship
    loc: "Definition 2.1, 2.2, p. 3"
    checked: original
    note: "여그래프, 채색수, independence number α(G) 의 정의가 이 항목이 쓰는 것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 변이 없는 그래프, 완전그래프는 [[graph|그래프]]의 것이고, $\cong$은 [[graph-isomorphism|그래프의 동형]], 부분그래프는 [[subgraph|부분그래프]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 안정집합과 $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 강한 곱 $G \boxtimes G'$, 강한 거듭제곱 $G^{\boxtimes k}$, 비인접을 지키는 함수는 [[strong-product-of-graphs|그래프의 강한 곱]]의 것이다. 상한은 [[upper-bound-and-supremum|상계와 상한]], $k$제곱근 $\sqrt[k]{a}$는 [[nth-root|n제곱근]]의 것이고 원소의 개수는 실수로 본다. 아래에서 $G = (V, E)$와 $G' = (V', E')$은 그래프이고 $k$는 자연수이다.

**섀넌 용량.** 실수의 집합 $\bigl\{\sqrt[k]{\alpha(G^{\boxtimes k})} : k \in \mathbb{N}\bigr\}$은 공집합이 아니고 $|V|$를 상계로 갖는다(아래 증명). 그 상한을
$$
\Theta(G) = \sup_{k \in \mathbb{N}} \sqrt[k]{\alpha(G^{\boxtimes k})}
$$
로 쓰고 $G$의 **섀넌 용량**(Shannon capacity)이라 한다. 기호 $\Theta$에는 늘 그래프를 괄호에 넣어 쓴다.

**혼동 그래프.** $A$, $B$가 공집합이 아닌 유한집합이고 $W$가 $A$에서 $B$로의 [[discrete-memoryless-channel|채널]]일 때, 꼭짓점 집합이 $A$이고 서로 다른 두 $a, a' \in A$를 "$W(a, b) > 0$이고 $W(a', b) > 0$인 $b \in B$가 있을 때" 정확히 잇는 그래프를 $W$의 **혼동 그래프**(confusion graph)라 하고 $\operatorname{Conf}(W)$로 쓴다.

다음이 성립한다.

1. (범위) $1 \le \alpha(G) \le \Theta(G) \le \chi(\overline{G}) \le |V|$이다. 특히 $\alpha(G) = \chi(\overline{G})$이면 $\Theta(G) = \alpha(G)$이다.
2. (판정) $0$ 이상인 실수 $t$에 대하여, $\Theta(G) \le t$인 것은 정확히 모든 자연수 $k$에서 $\alpha(G^{\boxtimes k}) \le t^k$일 때이다. 특히 모든 $k$에서 $\alpha(G^{\boxtimes k}) \le \Theta(G)^k$이다.
3. (거듭제곱) $\Theta(G^{\boxtimes k}) = \Theta(G)^k$이다.
4. (강한 곱) $\Theta(G \boxtimes G') \ge \Theta(G)\,\Theta(G')$이다.
5. (견주기) $G$에서 $G'$으로 비인접을 지키는 함수가 있으면 $\Theta(G) \le \Theta(G')$이다. 특히 $G \cong G'$이면 $\Theta(G) = \Theta(G')$이고, $G$가 $G'$의 유도 부분그래프이거나 $G'$이 $G$의 생성 부분그래프이면 $\Theta(G) \le \Theta(G')$이다.
6. (두 끝의 경우와 여그래프)
   - (i) $\Theta(G) = 1$인 것은 정확히 $G$가 완전그래프일 때이다.
   - (ii) $\Theta(G) = |V|$인 것은 정확히 $E = \emptyset$일 때이다. $E \ne \emptyset$이면 $\chi(\overline{G}) \le |V| - 1$이다.
   - (iii) $\alpha(G^{\boxtimes 2}) \ge |V|$이면 $\Theta(G) \ge \sqrt{|V|}$이다. $G \cong \overline{G}$이면 이 가정이 성립한다.
7. (오류 확률이 $0$인 채널 부호) $W$가 $A$에서 $B$로의 채널이고 $M$이 자연수라 하자. 채널 부호, 평균 오류 확률 $\operatorname{Err}$, 전송률은 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이고, $W^k$은 $W$를 $k$번 쓰는 채널이다.
   - (i) 메시지가 $M$개이고 평균 오류 확률이 $0$인 채널 $W$의 채널 부호가 있는 것은 정확히 $M \le \alpha(\operatorname{Conf}(W))$일 때이다.
   - (ii) $\operatorname{Conf}(W^k) = \operatorname{Conf}(W)^{\boxtimes k}$이다.
   - (iii) $W$를 $k$번 쓰는 채널 부호의 평균 오류 확률이 $0$이면 그 전송률은 $\ln \Theta(\operatorname{Conf}(W))$ 이하이다. 거꾸로 $s < \ln \Theta(\operatorname{Conf}(W))$인 모든 실수 $s$에 대하여, 자연수 $k$와 $W$를 $k$번 쓰는 채널 부호 가운데 평균 오류 확률이 $0$이고 전송률이 $s$보다 큰 것이 있다.
:::

:::english
Graphs, adjacency, edgeless graphs and complete graphs are as in the entry on graphs; $\cong$ is as in the entry on isomorphisms of graphs, subgraphs as in the entry on subgraphs, the chromatic number $\chi(G)$ as in the entry on vertex colourings, and stable sets, $\alpha(G)$ and the complement $\overline{G}$ as in the entry on homogeneous sets. The strong product $G \boxtimes G'$, the strong power $G^{\boxtimes k}$ and functions preserving non-adjacency are as in the entry on strong products. Suprema are as in the entry on upper bounds and suprema, the $k$th root $\sqrt[k]{a}$ as in the entry on $n$th roots, and numbers of elements are regarded as real numbers. Below, $G = (V, E)$ and $G' = (V', E')$ are graphs and $k$ is a natural number.

**Shannon capacity.** The set of real numbers $\bigl\{\sqrt[k]{\alpha(G^{\boxtimes k})} : k \in \mathbb{N}\bigr\}$ is nonempty and has $|V|$ as an upper bound (see the proof below). We write its supremum as
$$
\Theta(G) = \sup_{k \in \mathbb{N}} \sqrt[k]{\alpha(G^{\boxtimes k})}
$$
and call it the **Shannon capacity** of $G$. The symbol $\Theta$ is always written with a graph in parentheses.

**Confusion graph.** Let $A$, $B$ be nonempty finite sets and $W$ a channel from $A$ to $B$. The graph whose vertex set is $A$ and which joins two distinct $a, a' \in A$ exactly when there is a $b \in B$ with $W(a, b) > 0$ and $W(a', b) > 0$ is called the **confusion graph** of $W$ and is written $\operatorname{Conf}(W)$.

The following hold.

1. (Range) $1 \le \alpha(G) \le \Theta(G) \le \chi(\overline{G}) \le |V|$. In particular, if $\alpha(G) = \chi(\overline{G})$, then $\Theta(G) = \alpha(G)$.
2. (Criterion) For a real number $t \ge 0$, we have $\Theta(G) \le t$ if and only if $\alpha(G^{\boxtimes k}) \le t^k$ for every natural number $k$. In particular $\alpha(G^{\boxtimes k}) \le \Theta(G)^k$ for every $k$.
3. (Powers) $\Theta(G^{\boxtimes k}) = \Theta(G)^k$.
4. (Strong products) $\Theta(G \boxtimes G') \ge \Theta(G)\,\Theta(G')$.
5. (Comparison) If there is a function preserving non-adjacency from $G$ to $G'$, then $\Theta(G) \le \Theta(G')$. In particular, if $G \cong G'$, then $\Theta(G) = \Theta(G')$, and if $G$ is an induced subgraph of $G'$ or $G'$ is a spanning subgraph of $G$, then $\Theta(G) \le \Theta(G')$.
6. (The two extreme cases and the complement)
   - (i) $\Theta(G) = 1$ if and only if $G$ is a complete graph.
   - (ii) $\Theta(G) = |V|$ if and only if $E = \emptyset$. If $E \ne \emptyset$, then $\chi(\overline{G}) \le |V| - 1$.
   - (iii) If $\alpha(G^{\boxtimes 2}) \ge |V|$, then $\Theta(G) \ge \sqrt{|V|}$. This assumption holds if $G \cong \overline{G}$.
7. (Channel codes with error probability $0$) Let $W$ be a channel from $A$ to $B$ and $M$ a natural number. Channel codes, the average error probability $\operatorname{Err}$ and rates are as in the entry on channel codes, and $W^k$ is the channel that uses $W$ $k$ times.
   - (i) There is a channel code for $W$ with $M$ messages and average error probability $0$ if and only if $M \le \alpha(\operatorname{Conf}(W))$.
   - (ii) $\operatorname{Conf}(W^k) = \operatorname{Conf}(W)^{\boxtimes k}$.
   - (iii) If a channel code using $W$ $k$ times has average error probability $0$, then its rate is at most $\ln \Theta(\operatorname{Conf}(W))$. Conversely, for every real number $s < \ln \Theta(\operatorname{Conf}(W))$ there are a natural number $k$ and a channel code using $W$ $k$ times with average error probability $0$ and rate greater than $s$.
:::

## 직관

잡음이 있는 채널로 글자를 보냅니다. 두 글자가 같은 출력을 낼 수 있으면 받은 쪽은 둘을 가를 수 없습니다. 이런 두 글자를 이은 것이 혼동 그래프입니다. 틀릴 확률이 조금도 없기를 바란다면 서로 이어지지 않은 글자만 써야 하고, 한 번에 보낼 수 있는 메시지는 $\alpha(G)$개입니다.

채널을 $k$번 쓰면 길이 $k$인 낱말을 보내는 셈이고, 헷갈리는 낱말의 그래프가 $G^{\boxtimes k}$입니다. 이때 보낼 수 있는 메시지는 $\alpha(G^{\boxtimes k})$개입니다. 이것을 글자 하나의 몫으로 고르게 나눈 값이 $\sqrt[k]{\alpha(G^{\boxtimes k})}$이고, 길이를 마음대로 늘려도 넘을 수 없는 가장 작은 상계가 $\Theta(G)$입니다. 글자마다 따로 안전하게 고르는 것보다 낱말을 통째로 고르는 것이 나을 때가 있어서 $\Theta(G)$는 $\alpha(G)$보다 클 수 있습니다.

아래에서 어림하기는 쉽습니다. 낱말의 안전한 모임을 하나만 찾으면 됩니다. 위에서 어림하려면 모든 $k$를 한꺼번에 다뤄야 합니다. (1)의 $\chi(\overline{G})$가 그런 상계 가운데 하나입니다. 꼭짓점을 서로 인접한 것끼리 $m$묶음으로 나누면, 묶음의 이름만 적은 낱말은 $m^k$개뿐이고 안전한 두 낱말은 이름도 다릅니다.

## 증명

:::idea
(2)의 판정으로 상한에 관한 말을 모든 $k$에서의 부등식으로 바꾼다. (3)과 (4)는 [[strong-product-of-graphs|그래프의 강한 곱]]의 (2)와 (3)을 지수 $kl$에서 쓰면 나온다. (7)은 채널 부호의 부호어들이 혼동 그래프의 안정집합이라는 관찰이다.
:::

:::proof
**상한이 있다는 것.** [[strong-product-of-graphs|그래프의 강한 곱]]의 (5)에 의해 $\alpha(G^{\boxtimes k}) \le |V|^k$이고, [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 $\sqrt[k]{\alpha(G^{\boxtimes k})} \le |V|$이다. 집합은 $k = 1$의 원소를 가지므로 공집합이 아니고, [[least-upper-bound-property|최소상계 성질]]에 의해 상한이 있다.

**(2).** $\Theta(G) \le t$인 것은 $t$가 이 집합의 상계인 것, 곧 모든 $k$에서 $\sqrt[k]{\alpha(G^{\boxtimes k})} \le t$인 것이다. [[nth-root|n제곱근]]의 (5)의 (ii)에 의해 이것은 $\alpha(G^{\boxtimes k}) \le t^k$과 같다. $t = \Theta(G)$로 두면 둘째 문장이다.

**(1).** $1 \le \alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (ii)이다. $G^{\boxtimes 1} \cong G$이므로 $k = 1$인 원소는 $\alpha(G)$이고 $\alpha(G) \le \Theta(G)$이다. [[strong-product-of-graphs|그래프의 강한 곱]]의 (5)의 $\alpha(G^{\boxtimes k}) \le \chi(\overline{G})^k$과 (2)에서 $\Theta(G) \le \chi(\overline{G})$를 얻는다. 마지막 부등식은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)이다.

**(3).** $a = \Theta(G)$, $b = \Theta(G^{\boxtimes k})$이라 하자. [[strong-product-of-graphs|그래프의 강한 곱]]의 (2)의 (iii)과 (2)에 의해 모든 자연수 $l$에서
$$
\begin{aligned}
\alpha\bigl((G^{\boxtimes k})^{\boxtimes l}\bigr) &= \alpha(G^{\boxtimes kl}) \\
&\le a^{kl} = (a^k)^l
\end{aligned}
$$
이므로 $b \le a^k$이다. 거꾸로 $r = \sqrt[k]{b}$이라 하면 모든 $l$에서
$$
\begin{aligned}
\alpha(G^{\boxtimes l})^k &\le \alpha(G^{\boxtimes lk}) \\
&= \alpha\bigl((G^{\boxtimes k})^{\boxtimes l}\bigr) \\
&\le b^l = (r^l)^k
\end{aligned}
$$
이다. 첫 부등식은 [[strong-product-of-graphs|그래프의 강한 곱]]의 (3)의 (ii)이다. [[power-of-a-real-number]]의 (6)의 (iii)에 의해 $\alpha(G^{\boxtimes l}) \le r^l$이고, (2)에 의해 $a \le r$, 곧 $a^k \le b$이다.

**(4).** $P = G \boxtimes G'$이라 하자. 자연수 $k$, $l$에 대하여 $p = \sqrt[k]{\alpha(G^{\boxtimes k})}$, $q = \sqrt[l]{\alpha(G'^{\boxtimes l})}$이라 하면
$$
\begin{aligned}
(pq)^{kl} &= \alpha(G^{\boxtimes k})^l\,\alpha(G'^{\boxtimes l})^k \\
&\le \alpha(G^{\boxtimes kl})\,\alpha(G'^{\boxtimes kl}) \\
&\le \alpha(G^{\boxtimes kl} \boxtimes G'^{\boxtimes kl}) \\
&= \alpha(P^{\boxtimes kl}) \le \Theta(P)^{kl}
\end{aligned}
$$
이다. 차례로 [[strong-product-of-graphs|그래프의 강한 곱]]의 (3)의 (ii), (3)의 (i), (2)의 (iv)와 위의 (2)를 썼다. 따라서 $pq \le \Theta(P)$이다. $\alpha$는 $1$ 이상이므로 $q \ge 1$이고, $l$을 고정하면 모든 $k$에서 $p \le \Theta(P)\,q^{-1}$이므로 $\Theta(G) \le \Theta(P)\,q^{-1}$이다. 곧 모든 $l$에서 $q \le \Theta(P)\,\Theta(G)^{-1}$이고($\Theta(G) \ge 1$), 상한을 잡으면 $\Theta(G') \le \Theta(P)\,\Theta(G)^{-1}$이다.

**(5).** [[strong-product-of-graphs|그래프의 강한 곱]]의 (4)의 (ii)와 (2)에 의해 모든 $k$에서 $\alpha(G^{\boxtimes k}) \le \alpha(G'^{\boxtimes k}) \le \Theta(G')^k$이므로 다시 (2)에 의해 $\Theta(G) \le \Theta(G')$이다. 나머지는 같은 항목의 (4)의 (iii)이고, $G \cong G'$이면 양쪽으로 쓴다.

**(6).** (i) $G$가 완전그래프이면 $\overline{G}$에는 변이 없어 $\chi(\overline{G}) = 1$이고 (1)에 의해 $\Theta(G) = 1$이다. 완전그래프가 아니면 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iv)에 의해 $\alpha(G) \ge 2$이고 (1)에 의해 $\Theta(G) \ge 2$이다.

(ii) $E = \emptyset$이면 $\alpha(G) = |V|$이므로 (1)에 의해 $\Theta(G) = |V|$이다. $\{u, v\} \in E$이면 $V - \{v\}$에서 $\{1, \dots, |V| - 1\}$로의 전단사를 하나 잡고, $v$에는 $u$의 값을 준다. 값이 같은 서로 다른 두 꼭짓점은 $u$와 $v$뿐이고 둘은 $\overline{G}$에서 인접하지 않으므로 이것은 $\overline{G}$의 올바른 색칠이다. 그래서 $\chi(\overline{G}) \le |V| - 1$이고 (1)에 의해 $\Theta(G) < |V|$이다.

(iii) (2)에 의해 $|V| \le \alpha(G^{\boxtimes 2}) \le \Theta(G)^2$이고, $n = 2$인 [[nth-root|n제곱근]]의 (5)의 (ii)와 (3)의 (ii)에 의해 $\sqrt{|V|} \le \Theta(G)$이다. 둘째 문장은 [[strong-product-of-graphs|그래프의 강한 곱]]의 (6)이다.

**(7).** (i) $(f, g)$가 그런 채널 부호이면, [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 (3)에 의해 $W(f(m), b) > 0$일 때마다 $g(b) = m$이다. $m \ne m'$이라 하자. $W(f(m), b) > 0$이고 $W(f(m'), b) > 0$인 $b$가 있으면 $m = g(b) = m'$이 되어 모순이다. 그러므로 그런 $b$는 없다. 행의 합이 $1$이라 $W(f(m), b) > 0$인 $b$는 있으므로 $f(m) \ne f(m')$이고, 두 값은 $\operatorname{Conf}(W)$에서 인접하지 않는다. 곧 $f$는 단사이고 그 상은 원소가 $M$개인 안정집합이다. 거꾸로 $M \le \alpha(\operatorname{Conf}(W))$이면 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)에 의해 원소가 $M$개인 안정집합 $S$가 있다. $f$를 $\{1, \dots, M\}$에서 $S$로의 전단사로 잡는다. $b \in B$마다 $W(f(m), b) > 0$인 $m$은 많아야 하나이다. 있으면 $g(b)$를 그 $m$으로, 없으면 $1$로 정한다. 같은 (3)에 의해 $\operatorname{Err}(f, g) = 0$이다.

(ii) 두 그래프의 꼭짓점 집합은 모두 $A^k$이다. $x, y \in A^k$이 서로 다르다고 하자. $W^k(x, b)$는 $0$ 이상인 $k$개의 수 $W(x_i, b_i)$의 곱이므로, [[finite-product-of-reals|실수의 유한 곱]]의 (5)에 의해 양수인 것은 정확히 모든 $i$에서 $W(x_i, b_i) > 0$일 때이다. 따라서 $x$와 $y$가 $\operatorname{Conf}(W^k)$에서 인접하는 것은 모든 $i$에서 $W(x_i, b_i) > 0$이고 $W(y_i, b_i) > 0$인 $b \in B^k$이 있을 때이다. 이것은 모든 $i$에서 $W(x_i, c) > 0$이고 $W(y_i, c) > 0$인 $c \in B$가 있다는 것과 같다. 뒤의 것에서 앞의 것을 얻을 때는 $B$의 원소에 번호를 매겨 두고 $i$마다 그런 $c$ 가운데 번호가 가장 작은 것을 $b_i$로 한다. 그런 $c$가 있는 것은 정확히 $x_i = y_i$이거나 $x_i$와 $y_i$가 $\operatorname{Conf}(W)$에서 인접할 때이다($x_i = y_i$이면 행의 합이 $1$이라 늘 있다). 이것은 $x$와 $y$가 $\operatorname{Conf}(W)^{\boxtimes k}$에서 인접한다는 것이다.

(iii) $H = \operatorname{Conf}(W)$라 하자. $W$를 $k$번 쓰는 채널 부호의 메시지가 $M$개이고 평균 오류 확률이 $0$이면 (i), (ii)와 (2)에 의해 $M \le \alpha(H^{\boxtimes k}) \le \Theta(H)^k$이다. [[natural-logarithm|자연로그]]의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln M \le k \ln \Theta(H)$이고 전송률 $(\ln M)/k$은 $\ln \Theta(H)$ 이하이다. 거꾸로 $s < \ln \Theta(H)$이면 [[laws-of-logarithm|로그의 성질]]의 (6)에 의해 $\ln t = s$인 양수 $t$가 있고 $t < \Theta(H)$이다. $t$는 상계가 아니므로 $\alpha(H^{\boxtimes k}) > t^k$인 $k$가 있다. (i), (ii)에 의해 메시지가 $M = \alpha(H^{\boxtimes k})$개이고 평균 오류 확률이 $0$인, $W$를 $k$번 쓰는 채널 부호가 있고, 그 전송률은 $(\ln M)/k > \ln t = s$이다.
:::

## 예시와 반례

:::example[꼭짓점 네 개를 한 줄로 이은 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프를 $G$라 합시다. $\{1, 3\}$은 안정집합입니다. $1$, $2$에 색 $1$을, $3$, $4$에 색 $2$를 주면 여그래프의 올바른 색칠입니다. 같은 색인 두 꼭짓점이 $G$에서 인접하기 때문입니다. 그래서 $2 \le \alpha(G) \le \chi(\overline{G}) \le 2$이고 (1)에 의해 $\Theta(G) = 2$입니다. 이 그래프에서는 낱말을 아무리 길게 해도 글자마다 따로 고르는 것보다 나을 수 없습니다.
:::

:::example[이진 대칭 채널]
채널 $\operatorname{BSC}_e$의 혼동 그래프를 $H_e$라 합시다. $0 < e < 1$이면 네 값이 모두 양수이므로 두 글자가 이어지고, $H_e$는 꼭짓점이 $2$개인 완전그래프입니다. (6)의 (i)에 의해 $\Theta(H_e) = 1$이고, (7)에 의해 채널을 몇 번 쓰든 평균 오류 확률이 $0$인 채널 부호의 메시지는 하나뿐입니다. $e = 0$이거나 $e = 1$이면 두 글자가 같은 출력을 내지 않으므로 $H_e$에는 변이 없고 $\Theta(H_e) = 2$입니다.

이것은 [[channel-capacity|채널 용량]]과 다른 수입니다. $e \ne 1/2$이면 [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 $\operatorname{Cap}(\operatorname{BSC}_e) > 0$이지만, $0 < e < 1$이면 $\ln \Theta(H_e) = 0$입니다. 앞의 것은 오류 확률을 작게 할 때의 수이고 뒤의 것은 오류 확률이 정확히 $0$일 때의 수입니다.
:::

:::counterexample[다섯 글자가 둥글게 헷갈리는 채널]
$\Theta(G)$는 $\alpha(G)$와 다를 수 있습니다. $A = B = \{0, 1, 2, 3, 4\}$이고, $a$를 보내면 $a$와 "$a$ 다음 글자"가 각각 확률 $1/2$로 나오는 채널을 $W$라 합시다. $4$의 다음 글자는 $0$입니다. 혼동 그래프 $G$의 변은 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{0, 4\}$입니다. 이것은 [[strong-product-of-graphs|그래프의 강한 곱]]의 예에 나온 5-사이클이고, 거기서 $\alpha(G) = 2$이고 $\alpha(G^{\boxtimes 2}) \ge 5$임을 보았습니다. 그러므로
$$
\Theta(G) \ge \sqrt{5} > 2 = \alpha(G)
$$
입니다. 한 번 쓸 때는 메시지를 $2$개까지, 두 번 쓸 때는 적어도 $5$개까지 오류 확률 $0$으로 보낼 수 있습니다.
:::

## 확인 질문

:::check[변이 없는 그래프와 곱하면 섀넌 용량은 몇 배가 될까요?]
$N$이 꼭짓점이 $m$개인 변이 없는 그래프이면 $\Theta(G \boxtimes N) = m\,\Theta(G)$임을 보이세요.

힌트: $G^{\boxtimes k} \boxtimes N^{\boxtimes k}$의 안정집합을 둘째 좌표에 따라 나누어 보세요.

풀이: (4)와 (6)의 (ii)에 의해 $\Theta(G \boxtimes N) \ge m\,\Theta(G)$이다. 거꾸로 $S$가 $G^{\boxtimes k} \boxtimes N^{\boxtimes k}$의 안정집합이라 하자. 둘째 좌표가 $z$인 $S$의 원소들은 첫째 좌표가 서로 다르고 인접하지 않으므로 많아야 $\alpha(G^{\boxtimes k})$개이다. $z$는 $m^k$개이므로 $|S| \le m^k\,\alpha(G^{\boxtimes k}) \le (m\,\Theta(G))^k$이다. $(G \boxtimes N)^{\boxtimes k} \cong G^{\boxtimes k} \boxtimes N^{\boxtimes k}$이므로 (2)에 의해 $\Theta(G \boxtimes N) \le m\,\Theta(G)$이다.
:::

:::check[꼭짓점을 하나 지우면 섀넌 용량은 어떻게 될까요?]
$|V| \ge 2$이고 $v \in V$이면 $\Theta(G - v) \le \Theta(G)$임을 보이세요. 또 $\alpha(G - v) = \chi(\overline{G - v})$이면 $\Theta(G) \le \Theta(G - v) + 1$임을 보이세요.

풀이: $G - v$는 $G$의 유도 부분그래프이므로 첫 부등식은 (5)이다. $\overline{G - v}$의 올바른 $m$-색칠에서 $v$에 새 색 $m + 1$을 주면 $\overline{G}$의 올바른 $(m + 1)$-색칠이다. 그래서 $\chi(\overline{G}) \le \chi(\overline{G - v}) + 1$이다. $\alpha(G - v) = \chi(\overline{G - v})$이면 (1)에 의해 이 수가 $\Theta(G - v)$이고, $\Theta(G) \le \chi(\overline{G}) \le \Theta(G - v) + 1$이다.
:::
