---
title: 모츠킨–스트라우스 정리
title_en: The Motzkin–Straus Theorem
aliases: [모츠킨-스트라우스 정리, 스펙트럼 투란 정리, Motzkin–Straus theorem, spectral Turán theorem]
kind: theorem
field: combinatorics
msc: ["05C50", "05C35", "05C69"]
level: undergrad
summary: 그래프의 꼭짓점마다 합이 1 인 0 이상의 무게를 나누어 주고 인접 사상의 이차식을 계산하면, 그 최댓값은 서로 인접한 꼭짓점을 가장 많이 고른 개수 ω 만으로 정해지며 1 − 1/ω 이다. 이것에서 투란 정리의 변의 개수의 어림과, 가장 큰 고윳값이 꼭짓점의 개수에 1 − 1/ω 를 곱한 수 이하라는 윌프의 어림을 얻는다.
requires: [set-operations, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, function-space-on-a-finite-set, cauchy-schwarz-inequality, self-adjoint-map, graph, degree-and-handshake-lemma, graph-homogeneous-set, turan-theorem, symmetric-weight-operators, spectrum-closed-walks-and-diameter, perron-theorem-for-symmetric-weights, largest-eigenvalue-and-degrees]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "10절 가운데 A spectral Turán theorem, Theorem 10.9 와 Theorem 10.10, p.65, Lemma 10.11 과 그 증명, 바로 뒤의 문장, Theorem 10.10 의 증명, pp.66–67; 10절의 Notes, p.67"
    checked: original
    note: "Lemma 10.11 은 이 항목의 (2)의 부등식이고, 그 증명의 무게를 옮기는 단계가 (1)이다. 출처는 옮기기를 유한 번 되풀이한다고 하고, 이 항목은 0 이 아닌 점의 개수에 대한 귀납으로 적는다. 이 항목은 등호를 주는 함수를 적어 최댓값으로 진술한다. 투란 정리는 상수함수를 넣어 얻는다고 p.66 에 있고 (4)가 그것이다. Theorem 10.10 은 원소가 k + 1 개인 서로 인접한 꼭짓점이 없으면 가장 큰 고윳값이 (1 − 1/k)n 이하라는 꼴이고 (5)에 해당한다. 출처의 증명은 값이 모두 양수인 고유함수를 쓰고, 이 항목은 연결 그래프가 아닐 때도 있는 0 이상인 고유벡터를 쓴다. Theorem 10.10 앞의 문장은 가장 큰 고윳값이 차수의 평균 이상이라서 이 정리가 투란 정리를 강하게 한 것이라고 한다. 예시 '삼각형에 꼭짓점 하나를 매단 그래프'가 그 차이를 보이는 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 인접은 [[graph|그래프]], 서로 인접한 꼭짓점의 집합과 $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. $a^G$, $\mathrm{M}_a$, 공간 $\mathbb{R}^V$의 내적, $e_x$, $e_S$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_1(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$, $\omega = \omega(G)$, $\mathrm{M} = \mathrm{M}_{a^G}$라 하자. 모든 값이 $0$ 이상이고 값의 합이 $1$인 함수 $f \in \mathbb{R}^V$ 전체의 집합을 이 항목에서 $D$로 쓴다. $\langle \mathrm{M} f, f \rangle = \sum_{x \in V} \sum_{y \in V} a^G(x, y) f(x) f(y)$이므로 변 $\{x, y\}$마다 $f(x)f(y)$를 두 번 더한 것이다. 다음이 성립한다.

1. (무게 옮기기) $f \in D$이고 $u$와 $v$가 인접하지 않은 서로 다른 두 꼭짓점이라 하자. $u$에서의 값이 $f(u) + f(v)$, $v$에서의 값이 $0$이고 다른 점에서는 $f$와 같은 함수를 $f'$이라 하면, $f' \in D$이고
   $$
   \begin{aligned}
   &\langle \mathrm{M} f', f' \rangle - \langle \mathrm{M} f, f \rangle \\
   &= 2 f(v) \bigl(\mathrm{M} f(u) - \mathrm{M} f(v)\bigr)
   \end{aligned}
   $$
   이다. 특히 $\mathrm{M} f(u) \ge \mathrm{M} f(v)$이면 $\langle \mathrm{M} f', f' \rangle \ge \langle \mathrm{M} f, f \rangle$이다.
2. (**모츠킨–스트라우스 정리**, Motzkin–Straus theorem) $f \in D$에서 $\langle \mathrm{M} f, f \rangle$가 갖는 값에는 가장 큰 것이 있고, 그 값은 $1 - \frac{1}{\omega}$이다. $S$가 서로 인접한 꼭짓점의 집합이고 $|S| = \omega$이면 $f = \frac{1}{\omega} e_S$에서 이 값이 된다.
3. (합이 $1$이 아닐 때) $f \in \mathbb{R}^V$의 모든 값이 $0$ 이상이면 다음이 성립한다.
   $$
   \langle \mathrm{M} f, f \rangle \le \Bigl(1 - \frac{1}{\omega}\Bigr) \Bigl(\sum_{x \in V} f(x)\Bigr)^2
   $$
4. (변의 개수) $2|E| \le \bigl(1 - \frac{1}{\omega}\bigr) n^2$이다. 따라서 $r$이 자연수이고 $\omega \le r$이면 $2r|E| \le (r - 1)n^2$이다. 이것은 [[turan-theorem|투란 정리]]의 (2)이다.
5. (가장 큰 고윳값) $\lambda^\downarrow_1(G) \le \bigl(1 - \frac{1}{\omega}\bigr) n$이다. 따라서 $\lambda^\downarrow_1(G) < n$이고
   $$
   \omega(G) \ge \frac{n}{n - \lambda^\downarrow_1(G)}
   $$
   이다.
:::

:::english
Graphs and adjacency are those of "Graph"; sets of mutually adjacent vertices and $\omega(G)$ are those of "Homogeneous Subsets, ω(G) and α(G)". The weight $a^G$, the operator $\mathrm{M}_a$, the inner product of $\mathbb{R}^V$ and the functions $e_x$, $e_S$ are those of "Two Operators Defined by a Symmetric Weight", and $\lambda^\downarrow_1(G)$ is that of "Closed Walks, Diameter, and the Spectrum".

Let $G = (V, E)$ be a graph, $n = |V|$, $\omega = \omega(G)$ and $\mathrm{M} = \mathrm{M}_{a^G}$. In this entry $D$ denotes the set of all $f \in \mathbb{R}^V$ whose values are nonnegative and sum to $1$. Since $\langle \mathrm{M} f, f \rangle = \sum_{x \in V} \sum_{y \in V} a^G(x, y) f(x) f(y)$, it adds $f(x)f(y)$ twice for each edge $\{x, y\}$. Then the following hold.

1. (Moving weight) Let $f \in D$ and let $u$, $v$ be distinct non-adjacent vertices. Let $f'$ be the function with value $f(u) + f(v)$ at $u$, value $0$ at $v$, and equal to $f$ elsewhere. Then $f' \in D$ and $\langle \mathrm{M} f', f' \rangle - \langle \mathrm{M} f, f \rangle = 2 f(v) (\mathrm{M} f(u) - \mathrm{M} f(v))$. In particular, if $\mathrm{M} f(u) \ge \mathrm{M} f(v)$, then $\langle \mathrm{M} f', f' \rangle \ge \langle \mathrm{M} f, f \rangle$.
2. (Motzkin–Straus theorem) Among the values of $\langle \mathrm{M} f, f \rangle$ for $f \in D$ there is a largest one, and it equals $1 - \frac{1}{\omega}$. If $S$ is a set of mutually adjacent vertices with $|S| = \omega$, then $f = \frac{1}{\omega} e_S$ attains it.
3. (When the sum is not $1$) If all values of $f \in \mathbb{R}^V$ are nonnegative, then $\langle \mathrm{M} f, f \rangle \le (1 - \frac{1}{\omega}) (\sum_{x \in V} f(x))^2$.
4. (Number of edges) $2|E| \le (1 - \frac{1}{\omega}) n^2$. Hence if $r$ is a positive integer with $\omega \le r$, then $2r|E| \le (r - 1)n^2$. This is (2) of "Turán's Theorem".
5. (Largest eigenvalue) $\lambda^\downarrow_1(G) \le (1 - \frac{1}{\omega}) n$. Hence $\lambda^\downarrow_1(G) < n$ and $\omega(G) \ge \frac{n}{n - \lambda^\downarrow_1(G)}$.
:::

## 직관

물 한 통을 꼭짓점들에 나누어 붓고, 변마다 두 끝의 물의 양을 곱해 더한다고 합시다. 이 수를 크게 하려면 물을 어디에 부어야 할까요? 인접하지 않은 두 꼭짓점 $u$, $v$에 모두 물이 있으면, 이웃에 있는 물의 양이 더 많은 쪽으로 다른 쪽의 물을 몽땅 옮겨도 손해가 없습니다. $u$와 $v$ 사이에 변이 없어서 둘의 곱은 처음부터 셈에 들지 않기 때문입니다.

옮길 때마다 물이 있는 꼭짓점이 하나씩 줄어들므로, 옮길 것이 없어질 때 물은 서로 인접한 꼭짓점들에만 있습니다. 그런 꼭짓점이 $r$개이면 셈하는 수는 $1$에서 물의 양의 제곱의 합을 뺀 것이고, 고르게 나누었을 때 가장 커서 $1 - \frac{1}{r}$입니다. $r$은 $\omega$를 넘을 수 없습니다.

이 정리는 그래프에서 서로 인접한 꼭짓점을 가장 많이 고르는 문제를, 함수의 값의 최댓값을 구하는 문제로 바꾸어 줍니다. 아무 함수나 하나 넣으면 $\omega$의 아래 어림이 나옵니다. 상수함수를 넣은 것이 (4)이고, 가장 큰 고윳값의 고유벡터를 넣은 것이 (5)입니다. 가장 큰 고윳값은 차수의 평균보다 작지 않으므로 (5)가 (4)보다 나쁘지 않습니다.

## 증명

:::idea
(1)은 $f' = f + f(v)(e_u - e_v)$를 이차식에 넣고 전개하는 것이다. 인접하지 않으므로 이차항이 사라진다. (2)는 값이 $0$이 아닌 점의 개수에 대한 귀납이다. 그 점들이 서로 인접하면 코시–슈바르츠 부등식으로 바로 어림하고, 아니면 (1)로 점을 하나 줄인다. 값에 닿는 함수를 직접 적으므로 최댓값이 있다는 것을 따로 보일 필요가 없다.
:::

:::hint
$h = e_u - e_v$라 하고 $\langle \mathrm{M} h, h \rangle$를 구해 보십시오.
:::

:::hint
$f$의 값이 $0$이 아닌 점들이 서로 인접하면 $\langle \mathrm{M} f, f \rangle = 1 - \lVert f \rVert^2$입니다. $\lVert f \rVert^2$은 얼마나 작을 수 있습니까?
:::

:::proof
$a = a^G$로 줄여 쓴다.

**(1).** $f'$의 모든 값은 $0$ 이상이고, $u$와 $v$에서의 값의 합이 $f$와 같으므로 값의 합은 $1$이다. 곧 $f' \in D$이다. $h = e_u - e_v$, $t = f(v)$라 하면 $f' = f + th$이다. $\mathrm{M}$은 자기수반이므로
$$
\begin{aligned}
\langle \mathrm{M} f', f' \rangle &= \langle \mathrm{M} f, f \rangle + 2t \langle \mathrm{M} f, h \rangle \\
&\quad + t^2 \langle \mathrm{M} h, h \rangle
\end{aligned}
$$
이다. [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (1)의 (i)에 의해 $\langle \mathrm{M} f, h \rangle = \mathrm{M} f(u) - \mathrm{M} f(v)$이고, 같은 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
&\langle \mathrm{M} h, h \rangle \\
&= a(u, u) - 2a(u, v) + a(v, v) \\
&= 0
\end{aligned}
$$
이다. $u$와 $v$가 인접하지 않으므로 $a(u, v) = 0$이고, $a(u, u) = a(v, v) = 0$은 늘 참이다. $t \ge 0$이므로 뒷말도 따른다.

**(2).** $f \in D$에 대하여 $N(f) = \{x \in V : f(x) \ne 0\}$으로 쓴다. 값의 합이 $1$이므로 $N(f) \ne \emptyset$이다. 자연수 $m$에 대한 다음 명제를 $m$에 대한 귀납으로 보인다(더 작은 자연수에서 모두 참이라고 가정한다).

- $|N(f)| = m$인 모든 $f \in D$에서 $\langle \mathrm{M} f, f \rangle \le 1 - \frac{1}{\omega}$이다.

$f \in D$이고 $|N(f)| = m$이라 하고 $N = N(f)$로 쓰자.

첫째, $N$이 서로 인접한 꼭짓점의 집합이라 하자. 그러면 $m \le \omega$이다. $x, y \in N$이면 $x \ne y$일 때 $a(x, y) = 1$, $x = y$일 때 $a(x, y) = 0$이므로
$$
\begin{aligned}
&\langle \mathrm{M} f, f \rangle \\
&= \sum_{x \in N} \sum_{y \in N} f(x) f(y) - \sum_{x \in N} f(x)^2 \\
&= 1 - \lVert f \rVert^2
\end{aligned}
$$
이다. $1 = \langle f, e_N \rangle$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해 $1 \le \lVert f \rVert^2 \lVert e_N \rVert^2 = m \lVert f \rVert^2$이다. 따라서 $\langle \mathrm{M} f, f \rangle \le 1 - \frac{1}{m} \le 1 - \frac{1}{\omega}$이다. $m = 1$이면 $N$은 원소가 하나라 늘 이 경우이다.

둘째, $N$이 서로 인접한 꼭짓점의 집합이 아니라 하자. 그러면 $N$에 인접하지 않은 서로 다른 두 점이 있다. $\mathrm{M} f$의 값이 작지 않은 쪽을 $u$, 다른 쪽을 $v$라 하면 $\mathrm{M} f(u) \ge \mathrm{M} f(v)$이다. (1)의 $f'$에서 $f' \in D$이고 $\langle \mathrm{M} f, f \rangle \le \langle \mathrm{M} f', f' \rangle$이다. $f'$은 $v$에서 $0$이고 $V - N$ 위에서도 $0$이므로($u, v \in N$이다) $N(f') \subseteq N - \{v\}$이고 $|N(f')| < m$이다. 귀납 가정에 의해 $\langle \mathrm{M} f', f' \rangle \le 1 - \frac{1}{\omega}$이다.

이제 $S$가 서로 인접한 꼭짓점의 집합이고 $|S| = \omega$라 하자. 그런 $S$가 있다([[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)). $f = \frac{1}{\omega} e_S$는 $D$에 속하고 $N(f) = S$이므로, 첫째 경우의 셈에 의해 $\langle \mathrm{M} f, f \rangle = 1 - \lVert f \rVert^2 = 1 - \frac{1}{\omega}$이다.

**(3).** $s = \sum_{x \in V} f(x)$라 하자. $s = 0$이면 모든 값이 $0$이므로 양변이 $0$이다. $s > 0$이면 $\frac{1}{s} f \in D$이므로 (2)에 의해 $\frac{1}{s^2} \langle \mathrm{M} f, f \rangle \le 1 - \frac{1}{\omega}$이다.

**(4).** (3)에 $f = e_V$를 넣는다. 값의 합은 $n$이고, [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (3)의 (i)과 (4)의 (i)에 의해 $\langle \mathrm{M} e_V, e_V \rangle$는 모든 꼭짓점의 차수를 더한 것이라 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해 $2|E|$이다. $\omega \le r$이면 $1 - \frac{1}{\omega} \le 1 - \frac{1}{r}$이고, 양변에 $r$을 곱하면 된다.

**(5).** $\lambda = \lambda^\downarrow_1(G)$라 하자. [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (1)의 (iii)에 의해 모든 값이 $0$ 이상이고 $\lVert \varphi \rVert = 1$이며 $\mathrm{M} \varphi = \lambda \varphi$인 $\varphi$가 있다. 코시–슈바르츠 부등식에 의해 $\bigl(\sum_{x \in V} \varphi(x)\bigr)^2 = \langle \varphi, e_V \rangle^2 \le \lVert e_V \rVert^2 = n$이고, $1 - \frac{1}{\omega} \ge 0$이므로 (3)에 의해
$$
\lambda = \langle \mathrm{M} \varphi, \varphi \rangle \le \Bigl(1 - \frac{1}{\omega}\Bigr) n
$$
이다. 곧 $\frac{n}{\omega} \le n - \lambda$이다. 왼쪽이 양수이므로 $n - \lambda > 0$이고, $\frac{\omega}{n - \lambda} > 0$을 곱하면 마지막 부등식이다.
:::

## 예시와 반례

:::example[삼각형에 꼭짓점 하나를 매단 그래프]
변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프에서 $n = 4$, $|E| = 4$입니다. (4)는 $8 \le 16\bigl(1 - \frac{1}{\omega}\bigr)$, 곧 $\omega(G) \ge 2$만 말합니다. 그런데 이 그래프는 연결 그래프이고 차수가 모두 같지는 않으므로 [[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)과 (2)에 의해 $\lambda^\downarrow_1(G) > \frac{8}{4} = 2$입니다. (5)에 넣으면 $\omega(G) > \frac{4}{4 - 2} = 2$이므로 $\omega(G) \ge 3$입니다. 변의 개수로는 보이지 않던 삼각형이 고윳값으로는 보입니다.
:::

:::example[한 줄로 이은 세 꼭짓점에서 옮기기]
변이 $\{1, 2\}$, $\{2, 3\}$인 그래프에서 $\omega = 2$이므로 최댓값은 $\frac{1}{2}$입니다. 세 점에 $\frac{1}{3}$씩 주면 값은 $2\bigl(\frac{1}{9} + \frac{1}{9}\bigr) = \frac{4}{9}$입니다. $1$과 $3$은 인접하지 않고 $\mathrm{M} f$의 값이 둘 다 $\frac{1}{3}$이므로, $3$의 무게를 $1$로 옮긴 $\bigl(\frac{2}{3}, \frac{1}{3}, 0\bigr)$에서도 값이 $\frac{4}{9}$입니다. 이제 무게가 있는 두 점은 서로 인접하고, 고르게 나눈 $\bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$에서 $\frac{1}{2}$이 됩니다.
:::

:::counterexample[최댓값에 닿는 함수와 서로 인접한 꼭짓점]
바로 앞의 그래프에서 $f = \bigl(\frac{1}{4}, \frac{1}{2}, \frac{1}{4}\bigr)$의 값도 $2 \cdot \frac{1}{2}\bigl(\frac{1}{4} + \frac{1}{4}\bigr) = \frac{1}{2}$입니다. 최댓값에 닿지만 무게가 있는 세 점은 서로 인접하지 않습니다($1$과 $3$ 사이에 변이 없습니다). (2)는 최댓값에 닿는 함수 하나를 적을 뿐, 닿는 함수가 모두 그런 꼴이라고 말하지 않습니다.
:::

:::counterexample[음의 값을 허락하면]
꼭짓점이 $1$, $2$, $3$이고 변이 $\{1, 2\}$뿐인 그래프에서 $\omega = 2$입니다. $f = (1, 1, -1)$은 값의 합이 $1$이지만 $\langle \mathrm{M} f, f \rangle = 2 > \frac{1}{2}$입니다. 값이 $0$ 이상이라는 가정이 없으면 (2)의 부등식이 깨집니다.
:::

## 역사와 맥락

Nica 의 글에 따르면 (2)는 모츠킨과 스트라우스가 1965년에 투란 정리의 새 증명을 담은 논문에서 얻은 결과이고, (5)는 윌프가 1986년에 낸 논문의 것입니다.

## 확인 질문

:::check[인접한 두 꼭짓점 사이에서 한쪽의 무게를 다른 쪽으로 모두 옮기면 (1)의 등식은 어떻게 달라지는가?]
$a(u, v) = 1$이면 $\langle \mathrm{M} h, h \rangle = -2$이므로 오른쪽에 $-2 f(v)^2$이 더 붙습니다. 그래서 $\mathrm{M} f(u) \ge \mathrm{M} f(v)$여도 값이 줄 수 있습니다. 변 하나와 그 두 끝점으로 된 그래프에서 $\bigl(\frac{1}{2}, \frac{1}{2}\bigr)$의 값은 $\frac{1}{2}$인데, 한쪽으로 몰면 $0$이 됩니다.
:::

:::check[$G$가 $V$ 위의 완전그래프일 때 최댓값에 닿는 $f \in D$는 몇 개인가?]
하나입니다. 모든 $f \in D$에서 $\langle \mathrm{M} f, f \rangle = 1 - \lVert f \rVert^2$이고, 최댓값이 되려면 코시–슈바르츠 부등식 $\langle f, e_V \rangle^2 \le n \lVert f \rVert^2$이 등호여야 합니다. 그러면 $f$는 $e_V$의 실수배이고, 값의 합이 $1$이므로 $f = \frac{1}{n} e_V$입니다.
:::
