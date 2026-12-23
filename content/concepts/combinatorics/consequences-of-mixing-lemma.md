---
title: 섞임 보조정리의 따름
title_en: Consequences of the Expander Mixing Lemma
aliases: [고윳값과 안정집합의 크기, 고윳값과 지름, 고윳값과 두 집합 사이의 전도도, spectral bound on the diameter, independent sets and eigenvalues, edges between large sets]
kind: corollary
field: combinatorics
msc: ["05C50", "05C12", "05C15"]
level: undergrad
summary: 정칙 회로망에서 둘째부터의 고윳값이 작으면 안에 전도도가 없는 집합은 작고, 큰 두 집합 사이에는 전도도가 있으며, 두 점은 짧은 경로로 이어지고, 절반 이하의 집합에서는 바깥으로 나가는 전도도가 많다는 것을 증명한다.
requires: [set-operations, number-of-elements-is-unique, order-properties-of-reals, power-of-a-real-number, square-root-exists, geometric-sequence-limit, sum-over-a-finite-set, norm-in-inner-product-space, self-adjoint-map, power-of-linear-map, graph, graph-coloring, graph-homogeneous-set, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, weighted-network, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, spectrum-closed-walks-and-diameter, expander-mixing-lemma]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Edge-counting 의 Corollary 12.17, p.90; Theorem 12.21, Corollary 12.22, Exercise 12.23, p.91; Chromatic number and independence number 의 식 (16), p.82, Corollary 12.5, p.83; Isoperimetric constant 의 Theorem 12.7, pp.83–84, Example 12.10, p.84; 2절 Invariants 의 두 표, pp.9–10"
    checked: original
    note: "(3)은 Exercise 12.23 의 비이분 그래프 쪽이다. 출처는 지름이 log(n−1)/log(d/α) + 1 이하라는 꼴로 적고, 이 항목은 로그 없이 d^k > (n−1)σ^k 이면 두 점이 k걸음 경로로 이어진다고 적는다. 길이가 정해진 걸음의 개수를 어림하는 Corollary 12.22 에 두 집합을 점 하나씩으로 둔 것이 (3)의 증명의 부등식이다. (4)는 식 (16) ⟨Lf, f⟩/⟨f, f⟩ = n|∂S|/(|S||S^c|) 에서 나오며, 이것을 쓰는 Theorem 12.7 의 결론은 등주 상수 β 가 λ₂/2 이상이라는 것이다. Corollary 12.5 는 정칙 그래프의 안정집합의 크기와 채색수를 가장 작은 고윳값 α_min 으로 어림하며, 그 식에서 −α_min 을 σ 로 바꾼 것이 (1)의 (ii)이다. σ ≥ −α_min 이므로 출처의 어림이 같거나 더 낫다. 페테르센 그래프의 안정집합의 크기 4, 채색수 3, 지름 2 와 완전그래프의 안정집합의 크기 1, 채색수 n 은 2절의 두 표에 있다. 페테르센 그래프의 λ₂ = 2 와 β = 1 은 Example 12.10 이며, 예시 '페테르센 그래프'에서 (4)로 얻는 어림은 β ≥ 1 이라는 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$d$-정칙 회로망, $\sigma(V, c)$, $\sigma(G)$는 [[expander-mixing-lemma|섞임 보조정리]], $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 것이고, $c(S, T)$와 $\mathrm{M}_c$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $k$걸음 경로와 연결 회로망은 [[weighted-network|회로망과 전도도]], $\lambda^\downarrow_k$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이다. 안정집합과 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], 거리와 지름 $\operatorname{diam}(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

$(V, c)$가 $d$-정칙 회로망이고 $n = |V| \ge 2$, $\sigma = \sigma(V, c)$라 하자. 다음이 성립한다.

1. (안에 전도도가 없는 집합)
   - (i) $S \subseteq V$이고 $c(S, S) = 0$이면 $|S| \le \frac{n \sigma}{d + \sigma}$이다.
   - (ii) $G$가 꼭짓점이 $n$개이고 $d \ge 1$인 $d$-정칙 그래프이면 $\alpha(G) \le \frac{n \sigma(G)}{d + \sigma(G)}$이고 $\chi(G) \ge 1 + \frac{d}{\sigma(G)}$이다.
2. (큰 두 집합) $S, T \subseteq V$이고
   $$
   \begin{aligned}
   &d^2 |S| |T| \\
   &\quad > \sigma^2 (n - |S|)(n - |T|)
   \end{aligned}
   $$
   이면 $c(S, T) > 0$이다. 곧 $c(x, y) > 0$인 $x \in S$와 $y \in T$가 있다.
3. (짧은 경로) $k$가 $0$ 이상인 정수이고 $d^k > (n - 1) \sigma^k$이라 하자.
   - (i) 모든 $x, y \in V$에 대하여 $x$에서 $y$로 가는 $k$걸음 경로가 있다. $x = y$여도 그렇다. 특히 $(V, c)$는 연결 회로망이다.
   - (ii) $G$가 $d \ge 1$인 $d$-정칙 그래프이고 $c = c^G$이면 $G$는 연결 그래프이고 $\operatorname{diam}(G) \le k$이다.
   - (iii) $\sigma < d$이면 가정을 만족하는 $k$가 있다.
4. (바깥으로 나가는 전도도) $S \subseteq V$이면
   $$
   \begin{aligned}
   &c(S, V - S) \\
   &\ \ge \bigl(d - \lambda^\downarrow_2(\mathrm{M}_c)\bigr) \frac{|S| |V - S|}{n}
   \end{aligned}
   $$
   이다. 특히 $|S| \le \frac{n}{2}$이면 $c(S, V - S) \ge \frac{1}{2} \bigl(d - \lambda^\downarrow_2(\mathrm{M}_c)\bigr) |S|$이다. $d - \lambda^\downarrow_2(\mathrm{M}_c) \ge d - \sigma \ge 0$이므로, $d - \lambda^\downarrow_2(\mathrm{M}_c)$를 $d - \sigma$로 바꾸어도 두 부등식이 성립한다.
:::

:::english
$d$-regular networks, $\sigma(V, c)$ and $\sigma(G)$ are as in the entry on the expander mixing lemma, and $d$-regular graphs are as in the entry on the adjacency matrix and the number of walks; $c(S, T)$, $\mathrm{M}_c$, $k$-step paths, connected networks and $\lambda^\downarrow_k$ are as in the entries on those notions. Stable sets and $\alpha(G)$, the chromatic number $\chi(G)$, and distance and diameter $\operatorname{diam}(G)$ are as in the entries on homogeneous sets, on colourings, and on the spectrum, closed walks and diameter.

Let $(V, c)$ be a $d$-regular network, $n = |V| \ge 2$ and $\sigma = \sigma(V, c)$. The following hold.

1. (Sets with no conductance inside)
   - (i) If $S \subseteq V$ and $c(S, S) = 0$, then $|S| \le \frac{n \sigma}{d + \sigma}$.
   - (ii) If $G$ is a $d$-regular graph with $n$ vertices and $d \ge 1$, then $\alpha(G) \le \frac{n \sigma(G)}{d + \sigma(G)}$ and $\chi(G) \ge 1 + \frac{d}{\sigma(G)}$.
2. (Two large sets) If $S, T \subseteq V$ and
   $$
   \begin{aligned}
   &d^2 |S| |T| \\
   &\quad > \sigma^2 (n - |S|)(n - |T|),
   \end{aligned}
   $$
   then $c(S, T) > 0$. That is, there are $x \in S$ and $y \in T$ with $c(x, y) > 0$.
3. (Short paths) Let $k \ge 0$ be an integer with $d^k > (n - 1) \sigma^k$.
   - (i) For all $x, y \in V$ there is a $k$-step path from $x$ to $y$. This is so even if $x = y$. In particular $(V, c)$ is a connected network.
   - (ii) If $G$ is a $d$-regular graph with $d \ge 1$ and $c = c^G$, then $G$ is a connected graph and $\operatorname{diam}(G) \le k$.
   - (iii) If $\sigma < d$, then there is a $k$ satisfying the hypothesis.
4. (Conductance leaving a set) If $S \subseteq V$, then
   $$
   \begin{aligned}
   &c(S, V - S) \\
   &\ \ge \bigl(d - \lambda^\downarrow_2(\mathrm{M}_c)\bigr) \frac{|S| |V - S|}{n}.
   \end{aligned}
   $$
   In particular, if $|S| \le \frac{n}{2}$, then $c(S, V - S) \ge \frac{1}{2} \bigl(d - \lambda^\downarrow_2(\mathrm{M}_c)\bigr) |S|$. Since $d - \lambda^\downarrow_2(\mathrm{M}_c) \ge d - \sigma \ge 0$, both inequalities remain true with $d - \lambda^\downarrow_2(\mathrm{M}_c)$ replaced by $d - \sigma$.
:::

## 직관

섞임 보조정리는 $c(S, T)$가 고르게 퍼진 값 $\frac{d|S||T|}{n}$ 근처에 있다고 말합니다. 그러니 고르게 퍼진 값이 오차보다 크면 $c(S, T)$가 $0$일 수 없습니다. (2)는 이 말을 그대로 옮긴 것이고, (1)은 $S = T$일 때 뒤집어 말한 것입니다. 안에 전도도가 없는 집합은 고르게 퍼진 값이 오차를 넘지 못할 만큼 작아야 합니다.

(3)은 같은 생각을 한 걸음이 아니라 $k$걸음에 씁니다. $x$에서 $y$로 가는 $k$걸음 경로를 전도도의 곱으로 세면 고르게 퍼진 값은 $\frac{d^k}{n}$이고, 오차는 많아야 $\sigma^k$쯤입니다. $\sigma < d$이면 $k$가 커질 때 $d^k$이 $n \sigma^k$을 앞지르므로 어느 두 점도 이어집니다. 필요한 $k$는 $n$이 제곱이 될 때 두 배쯤이 될 뿐이어서, $\frac{\sigma}{d}$가 같다면 점이 아주 많아도 경로가 짧습니다.

(4)에서는 $\lambda^\downarrow_n$이 나오지 않습니다. 바깥으로 나가는 전도도는 라플라스 사상의 이차식이고, 이차식을 아래에서 어림하는 데에는 $\lambda^\downarrow_2$ 한쪽만 있으면 되기 때문입니다. (4)의 첫째 부등식은 [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (4)의 (iii)에서 모든 $c_x$가 $d$인 경우와 같은 사실입니다. 이때 $\mathrm{L}_c = d\,i - \mathrm{M}_c$이므로 둘째로 작은 라플라스 고윳값이 $d - \lambda^\downarrow_2(\mathrm{M}_c)$입니다.

## 증명

:::idea
(1)과 (2)는 $c(S, T) = 0$을 섞임 보조정리에 넣은 것이다. (3)은 섞임 보조정리의 (2)에 점 하나씩의 지시함수를 넣은 것이고, (4)는 $e_S$에서 평균을 뺀 함수의 라플라스 이차식이다.
:::

:::hint
(3)에서 $x$에서 $y$로 가는 $k$걸음 경로가 없다면 $(\mathrm{M}_c^k e_y)(x)$는 얼마입니까?
:::

:::hint
(4)에서 $\langle \mathrm{L}_c f, f \rangle$는 $f$에 상수함수를 더해도 달라지지 않습니다.
:::

:::proof
$\mathrm{M} = \mathrm{M}_c$라 하자. 섞임 보조정리의 (1)에 의해 $d > 0$이고 $0 \le \sigma \le d$이다.

**(1).** (i) $s = |S|$라 하자. $s = 0$이면 오른쪽이 $0$ 이상이므로 성립한다. $s \ge 1$이면 섞임 보조정리의 (3)에 $T = S$를 넣어
$$
\frac{d s^2}{n} \le \sigma s \Bigl(1 - \frac{s}{n}\Bigr)
$$
를 얻는다. 양변에 $\frac{n}{s} > 0$을 곱하면 $ds \le \sigma(n - s)$, 곧 $(d + \sigma)s \le n \sigma$이다.

(ii) $S$가 $G$의 안정집합이면 $c^G(S, S) = 0$이므로 (i)에서 첫째 부등식을 얻는다. 섞임 보조정리의 (1)의 (iv)에 의해 $\sigma(G) > 0$이다. 동질 부분집합과 ω(G), α(G)의 (5)에 의해
$$
n \le \chi(G) \alpha(G) \le \chi(G) \frac{n \sigma(G)}{d + \sigma(G)}
$$
이므로 $\chi(G) \ge \frac{d + \sigma(G)}{\sigma(G)} = 1 + \frac{d}{\sigma(G)}$이다.

**(2).** $s = |S|$, $t = |T|$라 하자. 가정의 오른쪽이 $0$ 이상이므로 $st > 0$이다. $c(S, T) \ge 0$이므로 $c(S, T) = 0$이라 하고 모순을 얻으면 된다. 섞임 보조정리의 (3)에 의해
$$
\begin{aligned}
&\frac{dst}{n} \\
&\ \le \frac{\sigma}{n} \sqrt{st(n - s)(n - t)}
\end{aligned}
$$
이다. 양변이 $0$ 이상이므로 제곱하여 $\frac{n^2}{st} > 0$을 곱하면 $d^2 st \le \sigma^2 (n - s)(n - t)$가 되어 가정과 모순이다. $c(S, T)$는 $0$ 이상인 수의 합이므로, 이 합이 양수이면 양수인 항이 있다.

**(3).** (i) 섞임 보조정리의 (2)를 $f = e_y$, $g = e_x$에 쓴다. 두 함수의 평균은 $\frac{1}{n}$이고 $\lVert e_x - \frac{1}{n} e_V \rVert^2 = 1 - \frac{1}{n}$이며 $y$에서도 같으므로
$$
\begin{aligned}
&\Bigl| (\mathrm{M}^k e_y)(x) - \frac{d^k}{n} \Bigr| \\
&\quad \le \Bigl(1 - \frac{1}{n}\Bigr) \sigma^k
\end{aligned}
$$
이다. 따라서 $(\mathrm{M}^k e_y)(x) \ge \frac{1}{n} \bigl(d^k - (n - 1)\sigma^k\bigr) > 0$이다. [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]]의 (4)에 의해 이 수는 $x$에서 $y$로 가는 $k$걸음 경로마다 전도도의 곱을 더한 것이므로, 그런 경로가 있다.

(ii) 회로망과 전도도의 (5)의 (i)에 의해 $(V, c^G)$의 $k$걸음 경로는 $G$의 길이 $k$인 걸음이다. 따라서 어느 두 꼭짓점도 이어져 있고 거리가 $k$ 이하이다.

(iii) $\frac{\sigma}{d}$는 $0$ 이상 $1$ 미만이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $\bigl(\frac{\sigma}{d}\bigr)^k < \frac{1}{n - 1}$인 자연수 $k$가 있다. 양변에 $(n - 1) d^k > 0$을 곱한다.

**(4).** $s = |S|$, $f = e_S - \frac{s}{n} e_V$라 하자. $f$의 평균은 $0$이고 $\lVert f \rVert^2 = \frac{s(n - s)}{n}$이다(섞임 보조정리의 (2)). $\mathrm{L}_c e_V = 0$이고 $\mathrm{L}_c$는 자기수반이므로, 대칭 무게가 정하는 두 사상의 (3)의 (ii)에 의해
$$
\begin{aligned}
\langle \mathrm{L}_c f, f \rangle &= \langle \mathrm{L}_c e_S, e_S \rangle \\
&= c(S, V - S)
\end{aligned}
$$
이다. 한편 $\mathrm{L}_c = d\, i - \mathrm{M}$이고, $f$는 $\lambda^\downarrow_1(\mathrm{M}) = d$의 고유벡터 $e_V$와 직교하므로 크기순 고윳값의 (6)의 (iii)에 의해 $\langle \mathrm{M} f, f \rangle \le \lambda^\downarrow_2(\mathrm{M}) \lVert f \rVert^2$이다. 그러므로
$$
\begin{aligned}
&\langle \mathrm{L}_c f, f \rangle = d \lVert f \rVert^2 - \langle \mathrm{M} f, f \rangle \\
&\ \ge \bigl(d - \lambda^\downarrow_2(\mathrm{M})\bigr) \frac{s(n - s)}{n}
\end{aligned}
$$
이다. $s \le \frac{n}{2}$이면 $\frac{n - s}{n} \ge \frac{1}{2}$이고 $d - \lambda^\downarrow_2(\mathrm{M}) \ge 0$이므로 둘째 부등식이 따른다. $\lambda^\downarrow_2(\mathrm{M}) \le \sigma \le d$이므로 마지막 말도 성립한다.
:::

## 예시와 반례

:::example[페테르센 그래프]
원소가 다섯인 집합의 원소 $2$개인 부분집합 열 개를 꼭짓점으로 하고 서로소인 둘을 이은 그래프 $G$에서는 $n = 10$, $d = 3$입니다. 인접한 두 꼭짓점의 공통 이웃은 없고 인접하지 않은 서로 다른 두 꼭짓점의 공통 이웃은 하나이므로, 평균이 $0$인 $f$에서 $\mathrm{M}^2 f + \mathrm{M} f - 2f = 0$입니다. 그래서 둘째부터의 고윳값은 $1$이나 $-2$이고 $\sigma(G) \le 2$입니다. (1)과 (3)의 어림은 $\sigma$를 더 큰 수 $2$로 바꾸어도 성립합니다.

- (1)에서 $\alpha(G) \le \frac{20}{5} = 4$입니다. 한 원소를 함께 품는 부분집합 넷이 안정집합이므로 $\alpha(G) = 4$입니다. $\chi(G) \ge 1 + \frac{3}{2}$이므로 $\chi(G) \ge 3$입니다.
- (3)에서 $3^6 = 729 > 9 \cdot 2^6 = 576$이므로 지름은 $6$ 이하입니다. 실제 지름은 $2$이니 이 어림은 느슨합니다. $3^5 = 243$은 $9 \cdot 2^5 = 288$보다 작아 $k = 5$로는 쓸 수 없습니다.
- (4)에서 $\lambda^\downarrow_2(\mathrm{M}) \le 1$이므로 $|S| \le 5$이면 $S$와 그 바깥 사이의 변이 $|S|$개 이상입니다. 한 꼭짓점의 거리 $1$ 이내처럼 $|S| = 4$인 집합에서는 그 변이 $6$개입니다.
:::

:::example[완전그래프]
$n \ge 2$인 $V$ 위의 완전그래프에서는 평균이 $0$인 $f$마다 $\mathrm{M} f = -f$이므로 $\sigma = 1$, $\lambda^\downarrow_2 = -1$, $d = n - 1$입니다. (1)은 $\alpha(G) \le \frac{n}{n} = 1$과 $\chi(G) \ge n$이고 둘 다 등호입니다. (4)의 오른쪽은 $n \cdot \frac{|S||V - S|}{n} = |S||V - S|$로 $S$와 바깥 사이의 변의 개수와 같습니다.
:::

:::counterexample[(2)의 가정이 등호일 때]
완전그래프에서 $S = T = \{x\}$이면 $d^2|S||T| = (n - 1)^2$이고 $\sigma^2(n - |S|)(n - |T|) = (n - 1)^2$으로 두 수가 같습니다. 그런데 고리가 없으므로 $c(S, T) = 0$입니다. (2)의 부등호를 $\ge$로 바꿀 수 없습니다.
:::

:::counterexample[이분 그래프에서 길이가 정해진 경로]
꼭짓점 넷을 한 바퀴 이은 그래프는 $d = 2$이고, 이웃한 꼭짓점의 부호가 다르게 $1$과 $-1$을 준 함수에서 $\mathrm{M} f = -2f$이므로 $\sigma = 2 = d$입니다. (3)의 가정 $2^k > 3 \cdot 2^k$을 만족하는 $k$는 없습니다. 실제로 한 걸음마다 두 쪽을 번갈아 지나므로, 어떤 $k$에서도 모든 두 꼭짓점이 길이 $k$인 걸음으로 이어지지는 않습니다. 그래프는 연결 그래프이고 지름은 $2$입니다.
:::

## 확인 질문

:::check[$\sigma(V, c) = 0$이면 (3)은 무엇을 말하는가?]
$k = 1$에서 가정은 $d > 0$이 되어 성립합니다. 따라서 모든 $x$, $y$에서 $c(x, y) > 0$이고, $x = y$일 때에도 그러므로 점마다 고리가 있습니다.
:::

:::check[(4)에서 $\lambda^\downarrow_2(\mathrm{M}_c) = d$이면 무엇이 남는가?]
오른쪽이 $0$이 되어 $c(S, V - S) \ge 0$이라는 당연한 말만 남습니다. 연결이 아닌 회로망이 그런 경우입니다. 한 점에서 경로로 갈 수 있는 점 전체를 $S$라 하면 $S \ne V$이고 $c(S, V - S) = 0$인데 $|S||V - S| > 0$이므로, (4)에 의해 $d - \lambda^\downarrow_2(\mathrm{M}_c) \le 0$이고 섞임 보조정리의 (1)에 의해 등호입니다.
:::
