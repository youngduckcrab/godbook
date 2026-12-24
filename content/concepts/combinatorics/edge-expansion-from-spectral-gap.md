---
title: 고윳값이 주는 확장
title_en: Edge Expansion from the Spectral Gap
aliases: [스펙트럼 간극이 주는 변 확장, 치거 부등식의 쉬운 쪽, 둘째 라플라스 고윳값과 변 확장 상수, edge expansion from the spectral gap, easy direction of Cheeger's inequality]
kind: theorem
field: combinatorics
msc: ["05C50", "05C48"]
level: undergrad
summary: 변 확장 상수가 라플라스 사상의 둘째로 작은 고윳값의 절반 이상이라는 것을 증명한다. 이웃의 값을 더하는 사상의 이차식으로 말하는 꼴도 진술하고, 값이 1과 −1뿐인 고유함수가 있으면 거꾸로 위에서도 어림한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, square-root-exists, floor-function, sum-over-a-finite-set, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, self-adjoint-map, ordered-eigenvalues, laplacian-eigenvalues-of-a-graph, graph, degree-and-handshake-lemma, weighted-network, symmetric-weight-operators, edge-expansion-constant]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 식 (16), p.82; Isoperimetric constant: Theorem 12.7 과 증명, pp.83–84; Theorem 12.8, Corollary 12.9, p.84; Example 12.10–12.14, pp.84–85; 8절 Eigenvalues of graphs 의 First examples 의 Example 8.7, Example 8.8, p.50, Example 8.15, pp.51–52"
    checked: original
    note: "Theorem 12.7 이 이 항목의 (1)의 둘째 부등식의 그래프 경우이고, 출처는 이것을 알론과 밀먼의 정리로 적는다. 증명은 S 에서 |S^c|, 그 여집합에서 −|S| 인 함수에 식 (16)을 쓴다. 이 항목은 그 계산을 되풀이하지 않고 라플라스 고윳값과 연결 성분의 (4)의 (iii)에서 출발한다. (3)은 Theorem 12.8, 그 끝 문장은 Corollary 12.9 이다. 출처의 β 는 변 확장 상수이다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이며, 이 항목은 점이 2개 이상인 아무 무게에서 진술한다. 예시 '꼭짓점 넷의 사이클'과 같은 방법의 예로 출처에는 Example 12.10(페테르센 그래프), Example 12.11(초입방체), Example 12.13(K_4 × K_4 와 슈리칸데 그래프), Example 12.14(결합 그래프)가 있다(pp.84–85). 꼭짓점 넷의 사이클은 Example 12.11 의 초입방체 Q_2 와 동형이고, 그 고윳값은 Example 8.8 의 n = 4 인 경우이기도 하다. 예시 '완전그래프'의 값은 Exercise 2.9(p.13)의 β(K_n) = ⌈n/2⌉ 이고, 고윳값은 Example 8.7 에 있다. 반례 '차수가 고르지 않은 그래프에서 인접 쪽의 어림'의 그래프는 완전 이분 그래프 K_{1,3} 이고, 그 인접 고윳값 √3, −√3, 0 은 Example 8.15 의 ±√(mn), 0 이다."
  - ref: afp-expander-graphs
    loc: "cheeger_aux_2, Expander_Graphs_Cheeger_Inequality.thy:70–72; cheeger_inequality 의 아래쪽 부등식, Expander_Graphs_Cheeger_Inequality.thy:690–692"
    checked: original
    note: "정칙인 다중그래프에서의 형식 증명이다. 고윳값을 차수 d 로 나눈 Λ_2 로 d(1 − Λ_2)/2 ≤ Λ_e 를 진술하며, 이 항목의 (2)에서 σ 를 d Λ_2 로 둔 것에 해당한다. 증명은 같은 함수를 인접 쪽의 이차식에 넣는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, $a(S, T)$, $e_S$, $\mathrm{M}_a$, $\mathrm{L}_a$, $\mathbb{R}^V$의 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이고, 크기순 고윳값 $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 변 확장 상수 $\operatorname{h}(V, a)$는 [[edge-expansion-constant|변 확장 상수]], 바닥 $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

$V$는 유한집합이고 $n = |V| \ge 2$이며, $a$는 $V$ 위의 대칭 무게이고 모든 $x, y \in V$에서 $a(x, y) \ge 0$이라 하자. $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$, 곧 $\mathrm{L}_a$의 둘째로 작은 고윳값으로 둔다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (1)에 의해 $\lambda_2 \ge 0$이고, (4)의 (iii)에 의해 모든 $S \subseteq V$에서 $\lambda_2\,|S|\,|V - S| \le n\, a(S, V - S)$이다. 그래프이면 $a = a^G$, $V$가 유한집합인 회로망 $(V, c)$이면 $a = c$로 읽는다. 다음이 성립한다.

1. (변 확장 상수) $m = \lfloor n/2 \rfloor$이면
   $$
   \operatorname{h}(V, a) \ge \frac{n - m}{n}\, \lambda_2 \ge \frac{\lambda_2}{2}
   $$
   이다.
2. ($a_x$가 모두 같을 때) $d$가 실수이고 모든 $x \in V$에서 $a_x = d$라 하자. $\lambda_2 = d - \lambda^\downarrow_2(\mathrm{M}_a)$이다. 또 $\sigma$가 실수이고 $\langle f, e_V \rangle = 0$인 모든 $f \in \mathbb{R}^V$에서 $\langle \mathrm{M}_a f, f \rangle \le \sigma \lVert f \rVert^2$이면, $\lambda_2 \ge d - \sigma$이고 모든 $S \subseteq V$에서
   $$
   \begin{aligned}
   &a(S, V - S) \\
   &\quad \ge \frac{d - \sigma}{n}\, |S|\,|V - S|, \\
   &\operatorname{h}(V, a) \ge \frac{d - \sigma}{2}
   \end{aligned}
   $$
   이다.
3. (값이 $1$과 $-1$뿐인 고유함수) $g \in \mathbb{R}^V$의 값이 모두 $1$이거나 $-1$이고, $\lambda \ne 0$인 실수 $\lambda$에 대하여 $\mathrm{L}_a g = \lambda g$라 하자. $S = \{x \in V : g(x) = 1\}$이면 $2|S| = n$이고 $a(S, V - S) = \dfrac{\lambda}{2} |S|$이다. 따라서 $\operatorname{h}(V, a) \le \dfrac{\lambda}{2}$이다. 특히 $\lambda = \lambda_2$이면 $\operatorname{h}(V, a) = \dfrac{\lambda_2}{2}$이다.
:::

:::english
The symmetric weight $a$ and the notation $a_x$, $a(S, T)$, $e_S$, $\mathrm{M}_a$, $\mathrm{L}_a$ and the inner product on $\mathbb{R}^V$ are as in the entry on the two operators defined by a symmetric weight; the ordered eigenvalues $\lambda^\downarrow_k$, $\lambda^\uparrow_k$, the edge expansion constant $\operatorname{h}(V, a)$ and the floor $\lfloor t \rfloor$ are as in the entries on those notions.

Let $V$ be a finite set with $n = |V| \ge 2$ and let $a$ be a symmetric weight on $V$ with $a(x, y) \ge 0$ for all $x, y \in V$. Put $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$, the second smallest eigenvalue of $\mathrm{L}_a$. By (1) and (4)(iii) of the entry on Laplacian eigenvalues and connected components, $\lambda_2 \ge 0$ and $\lambda_2\,|S|\,|V - S| \le n\, a(S, V - S)$ for all $S \subseteq V$. For a graph read $a = a^G$, and for a network $(V, c)$ with $V$ finite read $a = c$. The following hold.

1. (Edge expansion constant) With $m = \lfloor n/2 \rfloor$,
   $$
   \operatorname{h}(V, a) \ge \frac{n - m}{n}\, \lambda_2 \ge \frac{\lambda_2}{2} .
   $$
2. (When all $a_x$ are equal) Let $d$ be a real number with $a_x = d$ for all $x \in V$. Then $\lambda_2 = d - \lambda^\downarrow_2(\mathrm{M}_a)$. If moreover $\sigma$ is a real number with $\langle \mathrm{M}_a f, f \rangle \le \sigma \lVert f \rVert^2$ for all $f \in \mathbb{R}^V$ with $\langle f, e_V \rangle = 0$, then $\lambda_2 \ge d - \sigma$, and for all $S \subseteq V$
   $$
   \begin{aligned}
   &a(S, V - S) \\
   &\quad \ge \frac{d - \sigma}{n}\, |S|\,|V - S|, \\
   &\operatorname{h}(V, a) \ge \frac{d - \sigma}{2} .
   \end{aligned}
   $$
3. (Eigenfunctions with values $1$ and $-1$ only) Suppose that every value of $g \in \mathbb{R}^V$ is $1$ or $-1$ and that $\mathrm{L}_a g = \lambda g$ for a real number $\lambda \ne 0$. If $S = \{x \in V : g(x) = 1\}$, then $2|S| = n$ and $a(S, V - S) = \dfrac{\lambda}{2} |S|$. Hence $\operatorname{h}(V, a) \le \dfrac{\lambda}{2}$. In particular, if $\lambda = \lambda_2$, then $\operatorname{h}(V, a) = \dfrac{\lambda_2}{2}$.
:::

## 직관

변 확장 상수를 정의대로 구하려면 점의 절반 이하인 집합을 모두 살펴야 하고, 그런 집합의 수는 점이 하나 늘 때마다 대략 두 배가 됩니다. 이 정리는 고윳값 하나로 그 모든 집합을 한꺼번에 아래에서 어림합니다.

집합 $S$를 떼어 내는 데 드는 무게는 지시함수 $e_S$에서의 라플라스 이차식입니다. 둘째로 작은 고윳값은 평균이 $0$인 함수에서 이차식이 얼마나 커야 하는지를 말하므로, $e_S$에서 평균을 빼서 넣으면 $S$를 떼어 내는 무게의 어림이 나옵니다. 진술 앞에서 인용한 부등식이 그것입니다. 여기서는 그 부등식을 $|S|$로 나누고, 작은 쪽이 $S$이므로 바깥이 절반 이상 남는다는 것을 씁니다.

지시함수의 값은 두 가지뿐이므로 평균을 뺀 함수도 값이 두 가지입니다. $|S|$가 꼭 절반이면 그 두 값은 부호만 다릅니다. 그래서 둘째 고윳값의 고유함수 가운데 값이 $1$과 $-1$뿐인 것이 있으면 어림이 등식이 되고, 이것이 (3)입니다.

## 증명

:::idea
인용한 부등식 $\lambda_2\,|S|\,|V - S| \le n\, a(S, V - S)$에서 $2|S| \le n$이면 $|V - S| \ge n - m$이다. (3)은 고유함수의 이차식을 두 가지로 계산한다.
:::

:::hint
(3)에서는 $g$가 $e_V$에 직교한다는 것을 먼저 보이고 $g = 2e_S - e_V$로 쓰십시오.
:::

:::proof
아래에서 진술 앞의 부등식을 $(*)$로 가리킨다.

**(1).** 변 확장 상수의 (1)에서 등호인 공집합이 아닌 $S$를 잡으면 $2|S| \le n$이다. $|S|$는 정수이므로 바닥 함수의 (1)의 (i)에 의해 $|S| \le m$이고 $|V - S| \ge n - m$이다. $\lambda_2 \ge 0$이므로 $(*)$에 의해
$$
\begin{aligned}
\operatorname{h}(V, a)\,|S| &= a(S, V - S) \\
&\ge \frac{\lambda_2}{n}\,|S|\,(n - m)
\end{aligned}
$$
이고 $|S| > 0$으로 나누면 첫째 부등식이다. $2m \le n$이므로 $2(n - m) \ge n$이고, 둘째 부등식이 나온다.

**(2).** 첫 등식은 크기순 고윳값의 (4)의 (iii)에서 $k = 2$로 둔 것이다. 라플라스 고윳값과 연결 성분의 (4)의 (i)에 의해 $\langle f, e_V \rangle = 0$, $\lVert f \rVert = 1$이고 $\langle \mathrm{L}_a f, f \rangle = \lambda_2$인 $f$가 있다. 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{L}_a = d\,i - \mathrm{M}_a$이므로
$$
\begin{aligned}
\lambda_2 &= d - \langle \mathrm{M}_a f, f \rangle \\
&\ge d - \sigma
\end{aligned}
$$
이다. 나머지 두 부등식은 이것을 $(*)$와 (1)에 넣은 것이다.

**(3).** 대칭 무게가 정하는 두 사상의 (2)에 의해 $\mathrm{L}_a$는 자기수반이고 $\mathrm{L}_a e_V = 0$이므로 $\lambda \langle g, e_V \rangle = \langle \mathrm{L}_a g, e_V \rangle = \langle g, \mathrm{L}_a e_V \rangle = 0$이고, $\lambda \ne 0$이므로 $\langle g, e_V \rangle = 0$이다. 이것은 $|S| - |V - S| = 0$이라는 말이므로 $2|S| = n$이고 $S \ne \emptyset$이다. $g = 2e_S - e_V$이므로 $\mathrm{L}_a g = 2\mathrm{L}_a e_S$이고, $\langle \mathrm{L}_a e_S, e_V \rangle = \langle e_S, \mathrm{L}_a e_V \rangle = 0$이므로 같은 항목의 (3)의 (ii)에 의해 $\langle \mathrm{L}_a g, g \rangle = 4 \langle \mathrm{L}_a e_S, e_S \rangle = 4 a(S, V - S)$이다. 한편 $\langle \mathrm{L}_a g, g \rangle = \lambda \lVert g \rVert^2 = \lambda n = 2\lambda |S|$이다. 두 식에서 $a(S, V - S) = \frac{\lambda}{2}|S|$이고, 변 확장 상수의 (1)에서 $\operatorname{h}(V, a) \le \frac{\lambda}{2}$이다. $\lambda = \lambda_2$이면 (1)과 합쳐 등식이다.
:::

## 예시와 반례

:::example[완전그래프]
$G$가 꼭짓점이 $n \ge 2$개인 완전그래프이고 $\langle f, e_V \rangle = 0$이면
$$
\begin{aligned}
\mathrm{L}_{a^G} f(x) &= n f(x) - \sum_{y \in V} f(y) \\
&= n f(x)
\end{aligned}
$$
입니다. 그러므로 상수함수에 직교하는 함수는 모두 $\mathrm{L}_{a^G}f = nf$이고 $\lambda_2 = n$입니다. (1)의 첫째 부등식은 $\operatorname{h}(V, a^G) \ge n - m$이고, 변 확장 상수의 (9)의 (i)에 의해 등호입니다. 둘째 부등식의 $n/2$은 $n$이 홀수이면 실제 값보다 $1/2$ 작습니다.
:::

:::example[꼭짓점 넷의 사이클]
꼭짓점 $1, 2, 3, 4$를 이 차례로 둥글게 이은 그래프에서 $g = (1, 1, -1, -1)$이라 합시다. 모든 꼭짓점이 값이 같은 이웃과 부호가 반대인 이웃을 하나씩 가지므로 $\mathrm{L}_{a^G} g = 2g$입니다. (3)에 의해 $\operatorname{h}(V, a^G) \le 1$입니다. 또 $(1, 0, -1, 0)$, $(0, 1, 0, -1)$, $(1, -1, 1, -1)$은 차례로 고윳값 $2$, $2$, $4$의 고유함수이고 서로 직교하며 $e_V$와도 직교하므로, 고윳값은 $0, 2, 2, 4$이고 $\lambda_2 = 2$입니다. 따라서 $\operatorname{h}(V, a^G) = 1$입니다. 변 확장 상수의 (9)의 (ii)의 값 $2/2$와 같습니다.
:::

:::example[어림보다 실제 값이 큰 경우]
꼭짓점 $1, 2, 3$을 한 줄로 이은 그래프에서 $e_V$, $(1, 0, -1)$, $(1, -2, 1)$은 $\mathrm{L}_{a^G}$의 고윳값 $0$, $1$, $3$의 고유함수입니다. (1)의 두 어림은 $\frac{3 - 1}{3} \cdot 1 = \frac{2}{3}$와 $\frac{1}{2}$입니다. 실제로는 점 하나를 떼어 낼 때 끝점이면 변 하나, 가운데이면 변 둘을 끊으므로 $\operatorname{h}(V, a^G) = 1$입니다.
:::

:::counterexample[차수가 고르지 않은 그래프에서 인접 쪽의 어림]
가운데 꼭짓점 하나에 잎 셋을 이은 그래프를 봅시다. 가운데의 값이 $0$이고 잎의 값의 합이 $0$인 함수는 모두 $\mathrm{M}_{a^G}f = 0$이고 그런 함수의 공간은 $2$차원입니다. 나머지 두 고윳값은 $\sqrt{3}$과 $-\sqrt{3}$이어서 $\lambda^\downarrow_2(\mathrm{M}_{a^G}) = 0$입니다. $d$ 대신 가장 큰 차수 $3$을 넣은 $\frac{3 - 0}{2}$는 변 확장 상수의 아래 어림이 되지 않습니다. 잎 하나를 떼는 데 변 하나면 되므로 변 확장 상수는 $1$ 이하입니다. (2)에는 모든 $a_x$가 같다는 가정이 필요합니다.
:::

## 확인 질문

:::check[$n$이 홀수일 때 (1)의 첫째 부등식은 둘째 것보다 얼마나 나은가?]
$n - m = \frac{n + 1}{2}$이므로 첫째는 $\frac{n + 1}{2n}\lambda_2$이고 둘째보다 $\frac{\lambda_2}{2n}$만큼 큽니다. $n = 3$이면 $\frac{2}{3}\lambda_2$와 $\frac{1}{2}\lambda_2$로 차이가 눈에 띄지만, $n$이 크면 거의 같습니다. $n$이 짝수이면 두 식은 같습니다.
:::

:::check[그래프의 모든 꼭짓점의 차수가 $8$이고 상수함수에 직교하는 모든 $f$에서 $\langle \mathrm{M}_{a^G} f, f \rangle \le 6 \lVert f \rVert^2$이라 하자. 꼭짓점이 $100$개일 때 $50$개를 떼어 내려면 변을 적어도 몇 개 끊어야 하는가?]
(2)에 $d = 8$, $\sigma = 6$, $n = 100$, $|S| = 50$을 넣으면 $\frac{2}{100} \cdot 50 \cdot 50 = 50$개 이상입니다. 꼭짓점 $10$개를 떼어 낼 때에는 $\frac{2}{100} \cdot 10 \cdot 90 = 18$개 이상입니다. (1)로 얻는 $1 \cdot 10 = 10$보다 큽니다.
:::
