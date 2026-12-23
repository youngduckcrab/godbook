---
title: 유한한 회로망의 치거 부등식
title_en: Cheeger Inequality for Finite Networks
aliases: [치거 부등식, 그래프의 치거 부등식, 치거 부등식의 어려운 쪽, 층 나누기 부등식, Cheeger inequality, discrete Cheeger inequality, Cheeger's inequality for graphs]
kind: theorem
field: combinatorics
msc: ["05C50", "05C48"]
level: undergrad
summary: 변 확장 상수와 라플라스 사상의 둘째로 작은 고윳값이 서로를 어림한다는 부등식을 고리와 고립점을 허락하는 무게에서 증명한다. 0 이상인 함수를 문턱 집합으로 나누는 부등식이 핵심이고, 고유함수의 문턱 집합 가운데 적은 무게로 떼어 낼 수 있는 것이 있다는 꼴도 진술한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, cartesian-product, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, maximum-of-finite-set, sum-of-integers-and-squares, sum-over-a-finite-set, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, ordered-eigenvalues, graph, weighted-network, symmetric-weight-operators, laplacian-eigenvalues-of-a-graph, edge-expansion-constant, edge-expansion-from-spectral-gap]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Isoperimetric constant: Theorem 12.15 와 증명(Step 1–3), pp.85–87; 그 뒤의 논평, p.87; Notes, pp.87–88"
    checked: original
    note: "Theorem 12.15 가 이 항목의 (4)의 위쪽 부등식의 그래프 경우이고, 출처는 도지우크의 정리로 적으며 Notes 에서 치거의 결과에 대응하는 것이라고 말한다. 증명의 세 단계가 이 항목의 (1), (2), (3)과 (4)에 해당한다. 출처의 Step 1 은 함수의 값을 작은 것부터 늘어놓고 같은 문턱 집합 {f ≥ f_k} 마다 합을 다시 묶는다. 이 항목의 (1)은 가장 작은 양수인 값을 문턱 집합에서 한꺼번에 덜어 내는 귀납법으로 증명한다. 출처의 Step 2 는 값이 0 이 아닌 꼭짓점이 절반 이하인 아무 실숫값 함수에서 말하고, 이 항목의 (2)는 0 이상인 함수에서 말하는 대신 문턱 집합마다의 어림 θ 를 가정으로 둔다. 그래서 (5)가 같은 증명에서 나온다. 출처의 그래프는 연결이고 꼭짓점이 3개 이상이며 이 항목은 그 가정을 두지 않는다. p.87 의 논평은 위쪽 부등식이 사이클에서는 좋고 초입방체에서는 나쁘다고 적고, 차수가 일정한 그래프의 열에서 변 확장 상수가 0 에서 떨어져 있는 것과 둘째 고윳값이 0 에서 떨어져 있는 것이 같다고 말한다. 뒤의 것이 (6)의 (ii), (iii)에 해당한다. 예시 '긴 사이클에서 변 확장 상수와 둘째 고윳값'은 이 논평의 사이클과 같은 대상이고, 출처는 고윳값의 식을 쓴다."
  - ref: afp-expander-graphs
    loc: "cheeger_aux_1, Expander_Graphs_Cheeger_Inequality.thy:292–294; cheeger_inequality, Expander_Graphs_Cheeger_Inequality.thy:690–692"
    checked: original
    note: "정칙인 다중그래프에서 두 부등식을 함께 증명한 형식 증명이다. 고윳값을 차수 d 로 나눈 Λ_2 로 Λ_e ≤ d√(2(1 − Λ_2)) 를 진술하며, λ_2 = d(1 − Λ_2), D = d 로 옮기면 이 항목의 (4)이다. 꼭짓점을 값이 줄어드는 차례로 늘어놓고 처음 i + 1 개의 집합마다 어림을 쓰는데, 값이 같은 꼭짓점 사이를 자르는 자리에서는 두 값의 차가 0 이라 항이 사라진다. 이 항목은 값이 같은 점을 함께 자르는 문턱 집합만 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, $a(S, T)$, $e_S$, $\mathrm{L}_a$, $\mathbb{R}^V$의 내적은 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이고, 크기순 고윳값 $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 변 확장 상수 $\operatorname{h}(V, a)$는 [[edge-expansion-constant|변 확장 상수]]의 것이다.

$V$는 유한집합이고 $n = |V| \ge 2$이며, $a$는 $V$ 위의 대칭 무게이고 모든 $x, y \in V$에서 $a(x, y) \ge 0$이라 하자. 그래프이면 $a = a^G$, $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$이면 $a = c$로 읽는다. $h = \operatorname{h}(V, a)$, $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$로 쓰고, $D$는 모든 $x \in V$에서 $a_x \le D$인 실수이다.

**문턱 집합.** $g : V \to \mathbb{R}$의 값이 모두 $0$ 이상이라 하자. $r$이 $g$가 갖는 양수인 값일 때 집합 $\{x \in V : g(x) \ge r\}$을 $g$의 **문턱 집합**(superlevel set)이라 한다. $g$의 문턱 집합은 공집합이 아니고 $\{x \in V : g(x) > 0\}$의 부분집합이다. $g = 0$이면 문턱 집합이 없다.

다음이 성립한다.

1. (문턱 집합으로 나누기) $g : V \to \mathbb{R}$의 값이 모두 $0$ 이상이고 $\theta$가 실수이며, $g$의 모든 문턱 집합 $S$에서 $a(S, V - S) \ge \theta\,|S|$라 하자. 그러면
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y)\,|g(x) - g(y)| \\
   &\quad \ge \theta \sum_{x \in V} g(x)
   \end{aligned}
   $$
   이다. 특히 $2\,|\{x \in V : g(x) > 0\}| \le n$이면 $\theta = h$로 성립한다.
2. (이차식의 어림) (1)의 가정에 더해 $\theta \ge 0$이면
   $$
   \theta^2 \lVert g \rVert^2 \le 2D\, \langle \mathrm{L}_a g, g \rangle
   $$
   이다. 특히 $2\,|\{x \in V : g(x) > 0\}| \le n$이면 $\theta = h$로 성립한다.
3. (고유함수의 양수 부분) $\lambda$가 실수이고 $f \in \mathbb{R}^V$가 $\mathrm{L}_a f = \lambda f$를 만족하며 $g(x) = \max\{f(x), 0\}$이면 $\langle \mathrm{L}_a g, g \rangle \le \lambda \lVert g \rVert^2$이다.
4. (**치거 부등식**, Cheeger inequality) 다음이 성립한다.
   $$
   \frac{\lambda_2}{2} \le h \le \sqrt{2D\lambda_2}
   $$
5. (고유함수의 문턱에서 자르기) $f \in \mathbb{R}^V$가 $f \ne 0$, $\langle f, e_V \rangle = 0$, $\mathrm{L}_a f = \lambda_2 f$를 만족하면, $r > 0$이고 $S$가 $\{x \in V : f(x) \ge r\}$이거나 $\{x \in V : f(x) \le -r\}$이며
   $$
   \begin{gathered}
   S \ne \emptyset, \qquad 2|S| \le n, \\
   a(S, V - S) \le \sqrt{2D\lambda_2}\;|S|
   \end{gathered}
   $$
   인 $r$과 $S$가 있다. $r$은 $|f|$가 갖는 값으로 잡을 수 있다.
6. (서로 어림한다)
   - (i) $h = 0$인 것은 정확히 $\lambda_2 = 0$일 때이다.
   - (ii) $\varepsilon$이 양수이고 $h \ge \varepsilon$이면 $D > 0$이고 $\lambda_2 \ge \dfrac{\varepsilon^2}{2D}$이다.
   - (iii) $\varepsilon$이 양수이고 $\lambda_2 \ge \varepsilon$이면 $h \ge \dfrac{\varepsilon}{2}$이다.
:::

:::english
The symmetric weight $a$ and the notation $a_x$, $a(S, T)$, $e_S$, $\mathrm{L}_a$ and the inner product on $\mathbb{R}^V$ are as in the entry on the two operators defined by a symmetric weight; the ordered eigenvalues $\lambda^\uparrow_k$ and the edge expansion constant $\operatorname{h}(V, a)$ are as in the entries on those notions.

Let $V$ be a finite set with $n = |V| \ge 2$ and let $a$ be a symmetric weight on $V$ with $a(x, y) \ge 0$ for all $x, y \in V$. For a graph read $a = a^G$, and for a network $(V, c)$ with $V$ finite read $a = c$. Write $h = \operatorname{h}(V, a)$ and $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$, and let $D$ be a real number with $a_x \le D$ for all $x \in V$.

**Superlevel sets.** Let $g : V \to \mathbb{R}$ have only values $\ge 0$. If $r$ is a positive value taken by $g$, the set $\{x \in V : g(x) \ge r\}$ is called a **superlevel set** of $g$. Superlevel sets of $g$ are nonempty subsets of $\{x \in V : g(x) > 0\}$. If $g = 0$, there are none.

The following hold.

1. (Decomposition into superlevel sets) Let $g : V \to \mathbb{R}$ have only values $\ge 0$ and let $\theta$ be a real number such that $a(S, V - S) \ge \theta\,|S|$ for every superlevel set $S$ of $g$. Then
   $$
   \begin{aligned}
   &\frac{1}{2} \sum_{x \in V} \sum_{y \in V} a(x, y)\,|g(x) - g(y)| \\
   &\quad \ge \theta \sum_{x \in V} g(x) .
   \end{aligned}
   $$
   In particular, if $2\,|\{x \in V : g(x) > 0\}| \le n$, this holds with $\theta = h$.
2. (Estimate of the quadratic form) If in addition to the hypotheses of (1) we have $\theta \ge 0$, then
   $$
   \theta^2 \lVert g \rVert^2 \le 2D\, \langle \mathrm{L}_a g, g \rangle .
   $$
   In particular, if $2\,|\{x \in V : g(x) > 0\}| \le n$, this holds with $\theta = h$.
3. (Positive part of an eigenfunction) If $\lambda$ is a real number, $f \in \mathbb{R}^V$ satisfies $\mathrm{L}_a f = \lambda f$ and $g(x) = \max\{f(x), 0\}$, then $\langle \mathrm{L}_a g, g \rangle \le \lambda \lVert g \rVert^2$.
4. (**Cheeger inequality**) We have
   $$
   \frac{\lambda_2}{2} \le h \le \sqrt{2D\lambda_2} .
   $$
5. (Cutting an eigenfunction at a threshold) If $f \in \mathbb{R}^V$ satisfies $f \ne 0$, $\langle f, e_V \rangle = 0$ and $\mathrm{L}_a f = \lambda_2 f$, then there are $r > 0$ and a set $S$, equal to $\{x \in V : f(x) \ge r\}$ or to $\{x \in V : f(x) \le -r\}$, with
   $$
   \begin{gathered}
   S \ne \emptyset, \qquad 2|S| \le n, \\
   a(S, V - S) \le \sqrt{2D\lambda_2}\;|S| .
   \end{gathered}
   $$
   The number $r$ can be taken among the values of $|f|$.
6. (Each controls the other)
   - (i) $h = 0$ exactly when $\lambda_2 = 0$.
   - (ii) If $\varepsilon$ is positive and $h \ge \varepsilon$, then $D > 0$ and $\lambda_2 \ge \dfrac{\varepsilon^2}{2D}$.
   - (iii) If $\varepsilon$ is positive and $\lambda_2 \ge \varepsilon$, then $h \ge \dfrac{\varepsilon}{2}$.
:::

## 직관

쉬운 쪽 $\lambda_2 / 2 \le h$는 집합에서 함수를 만들어 얻었습니다. 떼어 낼 집합의 지시함수가 고윳값의 어림에 넣을 함수였습니다. 어려운 쪽은 거꾸로 함수에서 집합을 만들어야 합니다. 이차식이 작은 함수, 곧 변을 따라 천천히 변하는 함수가 하나 주어졌을 때 적은 무게로 떼어 낼 수 있는 집합을 찾는 일입니다.

방법은 등고선을 긋는 것입니다. 함수의 값을 높이로 보고 높이 $r$ 이상인 곳만 남기면 문턱 집합이 됩니다. 모든 높이에서 떼어 내는 데 드는 무게가 넓이에 견주어 크다면, 높이마다 많은 변이 등고선을 가로지릅니다. 변 하나가 가로지르는 높이를 모두 더하면 그 변의 양 끝의 높이차이므로, 높이차의 합이 커야 합니다. 이것이 (1)입니다. 높이가 같은 점들은 같은 문턱 집합에 함께 들어가거나 함께 빠집니다.

고윳값이 다스리는 것은 높이차의 합이 아니라 제곱의 합입니다. (2)는 $g$ 대신 $g^2$에 (1)을 쓰고, $g(x)^2 - g(y)^2$을 $g(x) - g(y)$와 $g(x) + g(y)$의 곱으로 나눠 코시–슈바르츠 부등식을 씁니다. 이 단계에서 제곱이 하나 생기고, 그래서 (4)의 오른쪽에 제곱근이 남습니다. $D$가 나타나는 곳도 여기입니다.

고유함수를 바로 쓰지 않고 양수 부분만 쓰는 까닭은 변 확장 상수가 절반 이하인 집합만 다스리기 때문입니다. 상수함수에 직교하고 $0$이 아닌 함수에는 양수인 점과 음수인 점이 모두 있고, 둘 가운데 적은 쪽은 절반을 넘지 않습니다. 음수인 곳을 $0$으로 올려도 이차식이 고윳값의 어림을 넘지 않는다는 것이 (3)이고, 여기에 무게가 $0$ 이상이라는 가정이 쓰입니다.

## 증명

:::idea
(1)은 $g$가 갖는 양수인 값의 개수에 대한 귀납법이다. 가장 작은 양수인 값만큼을 양수인 점 모두에서 덜어 내면 문턱 집합이 하나 줄고, 줄어든 문턱 집합 하나가 두 합의 차를 준다. (2)는 (1)을 $g^2$에 쓰고 코시–슈바르츠 부등식을 쓴다. (4)와 (5)는 고유함수의 양수 부분에 (2)와 (3)을 쓴다.
:::

:::hint
(1)에서 $t$가 가장 작은 양수인 값이고 $S = \{x : g(x) > 0\}$일 때 $g - t e_S$의 문턱 집합이 무엇인지 보십시오.
:::

:::hint
(5)에서는 $\theta$를 문턱 집합에서 갖는 몫 $a(S, V - S)/|S|$의 최솟값으로 잡으십시오.
:::

:::proof
아래에서 (S4), (S5), (S7)은 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4), (5), (7)이다. $a_x \ge 0$이므로 $D \ge 0$이다. $\sum_{x, y}$는 $\sum_{x \in V} \sum_{y \in V}$이다.

**(1).** $g$가 갖는 양수인 값의 개수 $q$에 대한 귀납법으로 증명한다. $V$가 유한집합이므로 $q$는 정해진다([[image-of-finite-set|유한집합의 상]]의 (1)). $q = 0$이면 $g = 0$이고 양변이 $0$이다.

$q \ge 1$이고 $q - 1$일 때 성립한다고 하자. $t$를 $g$가 갖는 양수인 값 가운데 가장 작은 것이라 하고([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)), $S = \{x \in V : g(x) > 0\}$이라 하자. $g(x) > 0$이면 $g(x) \ge t$이므로 $S = \{x \in V : g(x) \ge t\}$는 $g$의 문턱 집합이다. $g' = g - t e_S$로 둔다. $S$ 위에서 $g' = g - t \ge 0$이고 $S$ 밖에서 $g' = g = 0$이므로 $g'$의 값은 모두 $0$ 이상이다. $g'$이 갖는 양수인 값은 $g$가 갖는 $t$보다 큰 값에서 $t$를 뺀 것이므로 $q - 1$개이다. $r'$이 그런 값이면 $r' + t$는 $g$가 갖는 값이고
$$
\begin{aligned}
&\{x \in V : g'(x) \ge r'\} \\
&\quad = \{x \in V : g(x) \ge r' + t\}
\end{aligned}
$$
이다. $S$ 위에서는 두 조건이 같은 말이고, $S$ 밖에서는 $g'(x) = 0 < r'$, $g(x) = 0 < r' + t$이기 때문이다. 그러므로 $g'$의 문턱 집합은 모두 $g$의 문턱 집합이고, 귀납 가정을 $g'$에 쓸 수 있다.

이제 모든 $x, y \in V$에서
$$
\begin{aligned}
|g(x) - g(y)| &= |g'(x) - g'(y)| \\
&\quad + t\,|e_S(x) - e_S(y)|
\end{aligned}
$$
임을 보인다. $x$, $y$가 모두 $S$에 있거나 모두 $S$ 밖에 있으면 $e_S(x) = e_S(y)$이고 $g(x) - g(y) = g'(x) - g'(y)$이다. $x \in S$, $y \notin S$이면 $g(y) = g'(y) = 0$이고 $g(x) = g'(x) + t$에서 두 항이 모두 $0$ 이상이다. $x \notin S$, $y \in S$이면 $x$와 $y$를 바꾼 것이다. 또 $|e_S(x) - e_S(y)|$는 $0$이거나 $1$이어서 제곱과 같으므로, 대칭 무게가 정하는 두 사상의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\frac{1}{2} \sum_{x, y} a(x, y)\,|e_S(x) - e_S(y)| \\
&\quad = \langle \mathrm{L}_a e_S, e_S \rangle = a(S, V - S)
\end{aligned}
$$
이다. 위의 등식에 $\frac{1}{2}a(x, y)$를 곱해 더하고, 귀납 가정과 $S$에서의 가정, $t > 0$을 쓰면
$$
\begin{aligned}
&\frac{1}{2} \sum_{x, y} a(x, y)\,|g(x) - g(y)| \\
&\quad \ge \theta \sum_{x \in V} g'(x) + t\,\theta\,|S| \\
&\quad = \theta \sum_{x \in V} g(x)
\end{aligned}
$$
이다. 마지막은 $\sum_{x \in V} e_S(x) = |S|$이다.

$2\,|\{x : g(x) > 0\}| \le n$이면 $g$의 문턱 집합 $S$는 모두 $2|S| \le n$이므로, 변 확장 상수의 (1)에 의해 $\theta = h$가 가정을 만족한다.

**(2).** $x$에서의 값이 $g(x)^2$인 함수를 $g^2$으로 쓴다. $g(x) \ge 0$이므로 $g^2$이 갖는 양수인 값은 $g$가 갖는 양수인 값 $r$의 제곱 $r^2$이고, $g(x)^2 \ge r^2$인 것은 정확히 $g(x) \ge r$일 때이다([[order-properties-of-reals]]의 (7)). 따라서 $g^2$의 문턱 집합은 $g$의 문턱 집합과 같고, (1)을 $g^2$에 쓸 수 있다.
$$
\begin{aligned}
&\theta \lVert g \rVert^2 \\
&\le \frac{1}{2} \sum_{x, y} a(x, y)\,|g(x)^2 - g(y)^2|
\end{aligned}
$$
오른쪽을 $B$라 하자. $V \times V$ 위의 두 함수
$$
\begin{aligned}
p(x, y) &= \sqrt{a(x, y)}\;|g(x) - g(y)|, \\
q(x, y) &= \sqrt{a(x, y)}\;\bigl(g(x) + g(y)\bigr)
\end{aligned}
$$
의 곱은 $a(x, y)\,|g(x)^2 - g(y)^2|$이다. (S7)에 의해 반복 합은 $V \times V$ 위의 합이므로, 대칭 무게가 정하는 두 사상의 (1)의 내적을 준 $\mathbb{R}^{V \times V}$에서 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)을 쓰면 $4B^2 \le \langle p, p \rangle \langle q, q \rangle$이다. 여기서
$$
\begin{aligned}
\langle p, p \rangle &= \sum_{x, y} a(x, y)\bigl(g(x) - g(y)\bigr)^2 \\
&= 2 \langle \mathrm{L}_a g, g \rangle
\end{aligned}
$$
이다. 또 $(s + t)^2 \le 2s^2 + 2t^2$이고 $a$가 대칭이므로 (S7)에 의해
$$
\begin{aligned}
\langle q, q \rangle &\le 2 \sum_{x, y} a(x, y)\bigl(g(x)^2 + g(y)^2\bigr) \\
&= 4 \sum_{x \in V} a_x\, g(x)^2 \le 4D \lVert g \rVert^2
\end{aligned}
$$
이다. $\langle \mathrm{L}_a g, g \rangle \ge 0$이므로 $4B^2 \le 8D \langle \mathrm{L}_a g, g \rangle \lVert g \rVert^2$이다. $\theta \ge 0$이므로 $\theta^2 \lVert g \rVert^4 \le B^2$이고
$$
\theta^2 \lVert g \rVert^4 \le 2D \langle \mathrm{L}_a g, g \rangle \lVert g \rVert^2
$$
을 얻는다. $g \ne 0$이면 $\lVert g \rVert^2 > 0$으로 나누고, $g = 0$이면 구하는 부등식의 양변이 $0$이다. $h \ge 0$이므로([[edge-expansion-constant|변 확장 상수]]의 (3)) 둘째 문장은 (1)의 끝 문장에서 나온다.

**(3).** 모든 $y$에서 $g(y) \ge f(y)$이다. $f(x) > 0$이면 $g(x) = f(x)$이고 $a(x, y) \ge 0$이므로
$$
\begin{aligned}
\mathrm{L}_a g(x) &= \sum_{y \in V} a(x, y)\bigl(f(x) - g(y)\bigr) \\
&\le \sum_{y \in V} a(x, y)\bigl(f(x) - f(y)\bigr) \\
&= \lambda f(x) = \lambda g(x)
\end{aligned}
$$
이다. 양변에 $g(x) > 0$을 곱하면 $\mathrm{L}_a g(x)\, g(x) \le \lambda g(x)^2$이다. $f(x) \le 0$이면 $g(x) = 0$이고 양변이 $0$이다. 모든 $x$에서 더하면 된다.

**(4)와 (5).** [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (1)에 의해 $\lambda_2 \ge 0$이고, $\lambda_2/2 \le h$는 [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (1)이다. $f$를 (5)의 가정을 만족하는 함수라 하자. 이런 함수는 라플라스 고윳값과 연결 성분의 (4)의 (i)에서 최솟값을 이루는 단위벡터이고, 등호 조건에 의해 $\mathrm{L}_a f = \lambda_2 f$이다. 집합 $\{x : f(x) > 0\}$과 $\{x : f(x) < 0\}$은 서로소이므로 원소의 개수의 합이 $n$ 이하이고, 적어도 하나는 원소의 개수의 $2$배가 $n$ 이하이다. $-f$도 같은 가정을 만족하므로, $f'$을 $f$나 $-f$ 가운데 $2\,|\{x : f'(x) > 0\}| \le n$인 것으로 둔다. $\sum_{x \in V} f'(x) = \langle f', e_V \rangle = 0$이고 $f' \ne 0$이므로 $f'(x) > 0$인 $x$가 있다. 값이 모두 $0$ 이하이고 합이 $0$이면 모든 값이 $0$이기 때문이다((S5)의 (iii)).

$g(x) = \max\{f'(x), 0\}$이라 하자. $g \ne 0$이고 $\{x : g(x) > 0\} = \{x : f'(x) > 0\}$이다. $g$의 문턱 집합은 하나 이상 있고 유한 개이므로, 그 위에서 갖는 $a(S, V - S)/|S|$의 최솟값을 $\theta$라 하면 $\theta \ge 0$이고 (1)의 가정이 성립한다. (2)와 (3)에 의해
$$
\begin{aligned}
\theta^2 \lVert g \rVert^2 &\le 2D\, \langle \mathrm{L}_a g, g \rangle \\
&\le 2D\lambda_2 \lVert g \rVert^2
\end{aligned}
$$
이고 $\lVert g \rVert^2 > 0$이므로 $\theta^2 \le 2D\lambda_2$, 곧 $\theta \le \sqrt{2D\lambda_2}$이다. 이 최솟값을 갖는 문턱 집합을 $S$라 하면 $S \ne \emptyset$이고 $2|S| \le n$이며 $a(S, V - S) = \theta\,|S| \le \sqrt{2D\lambda_2}\,|S|$이다. $S = \{x : g(x) \ge r\}$이고 $r$은 $g$가 갖는 양수인 값이므로 $f'$이, 따라서 $|f|$가 갖는 값이다. $r > 0$이므로 $S = \{x : f'(x) \ge r\}$이고, 이것은 $f' = f$이면 $\{x : f(x) \ge r\}$, $f' = -f$이면 $\{x : f(x) \le -r\}$이다. 이것이 (5)이다. 변 확장 상수의 (1)에 의해 $h\,|S| \le a(S, V - S)$이므로 $h \le \sqrt{2D\lambda_2}$이고, (4)도 성립한다.

**(6).** (i) $h = 0$이면 (4)의 왼쪽에서 $\lambda_2 \le 0$이고 $\lambda_2 \ge 0$이다. $\lambda_2 = 0$이면 (4)의 오른쪽에서 $h \le 0$이고 $h \ge 0$이다. (ii) $x \in V$를 하나 잡으면 변 확장 상수의 (3)에 의해 $0 < \varepsilon \le h \le a_x \le D$이다. (4)의 오른쪽에서 $\varepsilon^2 \le h^2 \le 2D\lambda_2$이고 $2D$로 나눈다. (iii)은 (4)의 왼쪽이다.
:::

## 예시와 반례

:::example[값이 같은 점이 있는 함수를 문턱에서 나누기]
꼭짓점 $1, \dots, 6$을 한 줄로 이은 그래프에서 $g = (2, 2, 1, 0, 0, 0)$이라 합시다. $g$가 갖는 양수인 값은 $1$과 $2$이고 문턱 집합은 $\{1, 2, 3\}$과 $\{1, 2\}$입니다. 꼭짓점 $1$과 $2$는 값이 같아서 둘을 가르는 문턱 집합은 없습니다. 두 집합을 떼어 낼 때 끊는 변은 각각 하나입니다. (1)의 왼쪽은 변마다 양 끝의 값의 차를 더한 $0 + 1 + 1 + 0 + 0 = 2$이고, $\theta = 1/3$으로 잡으면 오른쪽은 $\frac{1}{3}(2 + 2 + 1) = \frac{5}{3}$입니다.
:::

:::example[연결이 아니고 고리가 있는 무게]
$V = \{1, 2, 3\}$이고 $a(1, 2) = 2$, $a(3, 3) = 5$이며 나머지 두 자리의 무게가 $0$이라 합시다. $S = \{3\}$은 끊는 무게 없이 떨어지므로 $h = 0$입니다. $(1, 1, -2)$는 $e_V$에 직교하고 $\mathrm{L}_a$가 $0$으로 보내므로 $\lambda_2 = 0$입니다. $a_3 = 5$라서 $D = 5$로 잡으면 (4)는 $0 \le 0 \le \sqrt{2 \cdot 5 \cdot 0}$이고, 세 수가 모두 $0$입니다.
:::

:::example[긴 사이클에서 변 확장 상수와 둘째 고윳값]
$m$이 자연수이고 $n = 4m$일 때 꼭짓점 $1, \dots, n$을 둥글게 이은 그래프를 봅시다. 변 확장 상수의 (9)의 (ii)에 의해 $h = \frac{2}{2m} = \frac{1}{m}$입니다. $f(k) = |k - 2m| - m$이라 하면 이웃한 두 값의 차는 늘 $1$이므로 이차식은 변의 수 $4m$입니다. $1 \le j \le m - 1$이면 $j$와 $-j$가 두 번씩, $m$과 $-m$이 한 번씩 나오므로 합은 $0$입니다. [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (2)에 의해
$$
\begin{aligned}
\lVert f \rVert^2 &= 4 \sum_{j=1}^{m-1} j^2 + 2m^2 \\
&= \frac{2m(2m^2 + 1)}{3}
\end{aligned}
$$
입니다. 라플라스 고윳값과 연결 성분의 (4)의 (i)에 넣으면
$$
\lambda_2 \le \frac{4m}{\lVert f \rVert^2} = \frac{6}{2m^2 + 1} < 3h^2
$$
입니다. $m$이 커지면 $\lambda_2$는 $h$보다 훨씬 빨리 $0$에 가까워집니다. (4)의 오른쪽에서 제곱근을 없애고 $h \le C\lambda_2$ 꼴로 바꾸면, $D = 2$인 그래프로만 좁혀도 모든 그래프에 통하는 상수 $C$는 없습니다. $C \ge h/\lambda_2 > m/3$이어야 하기 때문입니다.
:::

:::counterexample[절반을 넘는 곳에서 양수인 함수]
$K_2$에서 $g = e_V = (1, 1)$이면 (1)의 왼쪽은 $0$인데 $h \sum_{x \in V} g(x) = 1 \cdot 2 = 2$입니다. $g$가 양수인 점이 둘이라 $2 \cdot 2 \le 2$가 성립하지 않습니다. $g$의 문턱 집합은 $V$ 하나이고 $a(V, \emptyset) = 0$이므로, 이 함수에 쓸 수 있는 $\theta$는 $0$ 이하입니다.
:::

## 확인 질문

:::check[점마다 고리의 무게를 늘리면 (4)의 세 수는 어떻게 달라지는가?]
$h$와 $\lambda_2$는 그대로입니다. 변 확장 상수의 (4)와 대칭 무게가 정하는 두 사상의 (2)의 (iii)에 의해 둘 다 고리와 무관합니다. 그러나 $a_x$에는 고리가 들어가므로 $D$는 커질 수 있고 오른쪽 어림은 약해집니다. 그래서 $h$를 어림하려는 것이라면 고리를 모두 지운 무게에 (4)를 쓰는 편이 낫습니다. 예를 들어 $V = \{1, 2\}$, $a(1, 2) = 1$이면 $h = 1$, $\lambda_2 = 2$이고, 고리가 없으면 $D = 1$로 오른쪽이 $2$, 두 점에 무게 $r$인 고리가 있으면 $D = 1 + r$로 $2\sqrt{1 + r}$입니다.
:::

:::check[모든 꼭짓점의 차수가 $4$ 이하이고 변 확장 상수가 $1/2$ 이상인 그래프의 $\lambda_2$는 얼마 이상인가?]
(6)의 (ii)에 $D = 4$, $\varepsilon = 1/2$을 넣으면 $\lambda_2 \ge \frac{1/4}{8} = \frac{1}{32}$입니다. 꼭짓점의 개수와 무관하다는 점이 중요합니다.
:::
