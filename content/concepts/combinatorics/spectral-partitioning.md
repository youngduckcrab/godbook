---
title: 고유함수로 나누기
title_en: Spectral Partitioning
aliases: [고유함수로 그래프 나누기, 스펙트럼 분할, 둘째 고유함수의 문턱에서 자르기, 경로 그래프의 변 확장 상수, spectral partitioning, spectral bisection, sweep cut]
kind: proposition
field: combinatorics
msc: ["05C50", "05C48"]
level: undergrad
summary: 라플라스 사상의 둘째로 작은 고윳값에 속하는 고유함수 하나를 정하고 그 값의 문턱에서 점을 두 쪽으로 나눈다. 이렇게 나누는 방법은 점의 개수보다 적고, 그 가운데 하나는 변 확장 상수를 치거 부등식만큼 어림한다. 경로 그래프에서는 변 확장 상수를 정확히 주고, 어림의 제곱근을 없앨 수 없다는 것도 보여 준다.
requires: [set-operations, finite-set, number-of-elements-is-unique, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, maximum-of-finite-set, floor-function, eigenvalue-and-eigenvector, inner-product-space, ordered-eigenvalues, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, graph, symmetric-weight-operators, spectra-of-complete-graphs-and-complements, spectra-of-cycles-and-paths, laplacian-eigenvalues-of-a-graph, edge-expansion-constant, edge-expansion-from-spectral-gap, cheeger-inequality-for-networks]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 Spectral bounds 의 Isoperimetric constant: Theorem 12.8 과 증명, Corollary 12.9, Example 12.10–12.13, pp.84–85; Theorem 12.15 와 증명, pp.85–87; 그 뒤의 논평, p.87"
    checked: original
    note: "Theorem 12.15 의 증명은 둘째로 작은 고윳값의 고유함수의 양수 부분을 값의 크기로 자른다. 이 항목의 (2)는 그 증명이 내놓는 집합을 고유함수 하나의 문턱에서 나눈 것으로 적은 것이다. Theorem 12.8 과 Corollary 12.9 는 값이 1 과 −1 뿐인 고유함수가 있을 때 그 함수가 1 인 점의 집합으로 변 확장 상수를 정하고, 페테르센 그래프, 초입방체, K_4 × K_4 와 슈리칸데 그래프를 예로 든다. 그런 함수는 값이 둘뿐이라 이 항목의 말로는 나누는 방법이 하나이다. p.87 의 논평은 사이클에서 두 수의 크기를 견주어 위쪽 어림이 사이클에서는 좋다고 말한다. 이 항목의 (4)는 경로 그래프에서 같은 크기를 부등식으로 적는다."
  - ref: afp-expander-graphs
    loc: "cheeger_aux_1, Expander_Graphs_Cheeger_Inequality.thy:292–294; cheeger_inequality, Expander_Graphs_Cheeger_Inequality.thy:690–692"
    checked: original
    note: "정칙인 다중그래프에서 꼭짓점을 함수의 값이 줄어드는 차례로 늘어놓고 처음 몇 개의 집합을 보는 형식 증명이다. 이 항목은 값이 같은 점을 가르지 않는 집합만 본다."
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "6.2 Simulating Random Walks and Finding Sparse Cuts, p.21"
    checked: original
    note: "정칙 그래프에서 라플라스 사상의 둘째 고유벡터로부터 전도율(conductance)이 O(√(λ₂/d)) 인 절단을 얻을 수 있다고 적는다. 출처의 전도율은 끊는 변의 수를 차수의 합으로 나눈 것이라, d-정칙 그래프에서는 이 항목의 몫을 d 로 나눈 수이다. (2)의 s ≤ √(2Dλ₂) 가 같은 내용을 상수를 밝혀 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 $a_x$, $a(S, T)$, $e_V$, $\mathrm{L}_a$, $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 변 확장 상수 $\operatorname{h}(V, a)$는 [[edge-expansion-constant|변 확장 상수]], 꼭짓점 $n$개인 경로 그래프는 [[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]], 바닥 $\lfloor u \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

$V$는 유한집합이고 $n = |V| \ge 2$이며, $a$는 $V$ 위의 대칭 무게이고 값이 모두 $0$ 이상이라 하자. $h = \operatorname{h}(V, a)$, $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$로 쓰고, $D$는 모든 $x \in V$에서 $a_x \le D$인 실수이다. 함수 $f \in \mathbb{R}^V$가
$$
\begin{gathered}
f \ne 0, \qquad \langle f, e_V \rangle = 0, \\
\mathrm{L}_a f = \lambda_2 f
\end{gathered}
$$
를 만족한다고 하자. 이런 $f$는 있다.

**문턱에서 나누기.** $f$가 갖는 값 가운데 가장 작은 것을 뺀 나머지 전체의 집합을 $\mathcal{T}$라 하고, $t \in \mathcal{T}$마다 $S_t = \{x \in V : f(x) \ge t\}$라 하자. $\mathcal{T} \ne \emptyset$이고 모든 $t \in \mathcal{T}$에서 $S_t \ne \emptyset$, $S_t \ne V$이므로
$$
q_t = \frac{a(S_t, V - S_t)}{\min\{|S_t|, |V - S_t|\}}
$$
를 정할 수 있다. $t \in \mathcal{T}$에 걸친 $q_t$의 최솟값을 $s$라 하자.

다음이 성립한다.

1. (나누는 방법의 수) $\mathcal{T}$의 원소는 $n - 1$개 이하이고, $t \ne t'$이면 $S_t \ne S_{t'}$이다.
2. (치거 부등식만큼의 어림) 다음이 성립한다.
   $$
   \begin{gathered}
   h \le s \le \sqrt{2D\lambda_2}, \\
   s^2 \le 4Dh
   \end{gathered}
   $$
3. (경로 그래프) $G$가 꼭짓점 $n$개인 경로 그래프이고 $a = a^G$이면 다음과 같다.
   - (i) $h = \dfrac{1}{\lfloor n/2 \rfloor}$이다.
   - (ii) 두 조각 $S_t$, $V - S_t$로 나누는 방법은 $\{1, \dots, j\}$와 $\{j + 1, \dots, n\}$으로 나누는 $n - 1$가지($1 \le j \le n - 1$)이고, 모든 가지가 나온다. 이때 $q_t = \dfrac{1}{\min\{j, n - j\}}$이고, 이것은 $j = \lfloor n/2 \rfloor$에서 가장 작다. 따라서 $s = h$이다.
4. (제곱근을 없앨 수 없다) (3)에서 $\lambda_2 \le \dfrac{\pi^2}{n^2}$이고 $h \ge \dfrac{2}{n}$이다. 따라서 어떤 실수 $C$를 잡아도, $n > \dfrac{C\pi^2}{2}$이면 꼭짓점 $n$개인 경로 그래프에서 $h > C\lambda_2$이다. 이 그래프들의 차수는 모두 $2$ 이하이다.
:::

:::english
Symmetric weights $a$, the numbers $a_x$ and $a(S, T)$, the function $e_V$, the map $\mathrm{L}_a$ and the weight $a^G$ are as in the entry on the two maps of a symmetric weight, $\lambda^\uparrow_k$ as in the entry on ordered eigenvalues, the edge expansion constant $\operatorname{h}(V, a)$ as in the entry on it, the path graph on $n$ vertices as in the entry on the spectra of cycle graphs and path graphs, and the floor $\lfloor u \rfloor$ as in the entry on the floor function.

Let $V$ be a finite set with $n = |V| \ge 2$, and let $a$ be a symmetric weight on $V$ all of whose values are nonnegative. Write $h = \operatorname{h}(V, a)$ and $\lambda_2 = \lambda^\uparrow_2(\mathrm{L}_a)$, and let $D$ be a real number with $a_x \le D$ for all $x \in V$. Suppose that a function $f \in \mathbb{R}^V$ satisfies
$$
\begin{gathered}
f \ne 0, \qquad \langle f, e_V \rangle = 0, \\
\mathrm{L}_a f = \lambda_2 f.
\end{gathered}
$$
Such an $f$ exists.

**Dividing at a threshold.** Let $\mathcal{T}$ be the set of all values of $f$ except the smallest one, and for $t \in \mathcal{T}$ let $S_t = \{x \in V : f(x) \ge t\}$. Since $\mathcal{T} \ne \emptyset$, and $S_t \ne \emptyset$ and $S_t \ne V$ for every $t \in \mathcal{T}$, we can define
$$
q_t = \frac{a(S_t, V - S_t)}{\min\{|S_t|, |V - S_t|\}}.
$$
Let $s$ be the minimum of $q_t$ over $t \in \mathcal{T}$.

The following hold.

1. (Number of divisions) The set $\mathcal{T}$ has at most $n - 1$ elements, and $S_t \ne S_{t'}$ if $t \ne t'$.
2. (As good as the Cheeger inequality) The following holds.
   $$
   \begin{gathered}
   h \le s \le \sqrt{2D\lambda_2}, \\
   s^2 \le 4Dh
   \end{gathered}
   $$
3. (Path graphs) If $G$ is the path graph on $n$ vertices and $a = a^G$, then:
   - (i) $h = \dfrac{1}{\lfloor n/2 \rfloor}$.
   - (ii) The divisions into the two pieces $S_t$ and $V - S_t$ are the $n - 1$ divisions into $\{1, \dots, j\}$ and $\{j + 1, \dots, n\}$ ($1 \le j \le n - 1$), and all of them occur. Here $q_t = \dfrac{1}{\min\{j, n - j\}}$, and this is smallest at $j = \lfloor n/2 \rfloor$. Hence $s = h$.
4. (The square root cannot be removed) In (3), $\lambda_2 \le \dfrac{\pi^2}{n^2}$ and $h \ge \dfrac{2}{n}$. Hence, for any real number $C$, if $n > \dfrac{C\pi^2}{2}$ then $h > C\lambda_2$ for the path graph on $n$ vertices. All degrees in these graphs are at most $2$.
:::

## 직관

변 확장 상수를 정의대로 구하려면 점의 절반 이하인 집합을 모두 떼어 보아야 합니다. 치거 부등식의 증명을 다시 읽으면 그럴 필요가 없는 어림이 하나 나옵니다. 고유함수 $f$의 값을 점의 높이라고 생각하고, 물을 어느 높이까지 채워 물 위의 점과 물 아래의 점으로 나눕니다. 높이를 바꾸어도 나누는 방법은 점의 개수보다 적습니다((1)). 그런데 그 몇 가지 가운데 하나는 $\sqrt{2D\lambda_2}$ 이하의 몫을 갖습니다((2)).

왜 고유함수일까요? $\lambda_2$는 $e_V$에 직교하는 단위벡터에서 이차식 $\langle \mathrm{L}_a f, f \rangle$이 갖는 가장 작은 값이고, 이차식은 이어진 점끼리의 높이 차를 제곱해 무게를 곱하고 더한 것입니다. 그러니 $f$는 양수인 점과 음수인 점을 모두 두면서도 이어진 점끼리의 높이 차를 되도록 줄인 함수입니다. 아래 예시의 그래프에서는 목의 양쪽이 서로 다른 높이에 놓입니다.

경로 그래프에서는 이 그림이 정확합니다. 둘째 고유함수는 한쪽 끝에서 다른 쪽 끝까지 줄곧 내려가므로, 물높이를 바꾸면 경로를 한 곳에서 자르는 모든 방법이 차례로 나옵니다. 그 가운데 한가운데를 자를 때 몫이 가장 작고, 그 몫이 변 확장 상수입니다.

$s = h$가 늘 성립하지는 않습니다. (2)는 $s$가 $h$보다 얼마나 클 수 있는지를 $s^2 \le 4Dh$로 묶어 둘 뿐이고, 아래 반례에서는 실제로 $s > h$입니다.

## 증명

:::idea
유한한 회로망의 치거 부등식의 (5)가 주는 집합을 $S_t$나 $V - S_t$로 다시 적는다. 경로 그래프에서는 고유함수를 식으로 알고 그 값이 순감소한다.
:::

:::hint
$S = \{x : f(x) \le -r\}$이면 $V - S = \{x : f(x) > -r\}$입니다. $V - S$에서 $f$가 갖는 가장 작은 값을 $t$로 잡아 보십시오.
:::

:::hint
경로 그래프에서 $\emptyset$도 전체도 아닌 $S$를 떼어 내려면 변을 적어도 하나 끊어야 합니다.
:::

:::proof
**정의가 뜻을 갖는다는 것.** [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (4)의 (i)에 의해 $\langle f, e_V \rangle = 0$, $\lVert f \rVert = 1$이고 $\langle \mathrm{L}_a f, f \rangle = \lambda_2$인 $f$가 있고, 같은 곳의 등호 조건에 의해 $\mathrm{L}_a f = \lambda_2 f$이다. 이런 $f$는 값이 일정하지 않다. 일정한 값 $c$를 가지면 $0 = \langle f, e_V \rangle = nc$에서 $f = 0$이 되기 때문이다. $f$가 갖는 값의 집합은 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이고 원소가 둘 이상이므로 $\mathcal{T} \ne \emptyset$이다. $t \in \mathcal{T}$이면 $f(x) = t$인 $x$는 $S_t$의 원소이고, $f$가 가장 작은 값을 갖는 점은 $S_t$의 원소가 아니다.

**(1).** 유한집합의 상의 (1)에 의해 $f$가 갖는 값은 $n$개 이하이고 $\mathcal{T}$는 거기서 하나를 뺀 것이다. $t < t'$이면 $f(x) = t$인 점 $x$는 $S_t$에 있고 $S_{t'}$에 없다.

**(2).** 변 확장 상수의 (2)에 의해 모든 $t \in \mathcal{T}$에서 $q_t \ge h$이므로 $s \ge h$이다. [[cheeger-inequality-for-networks|유한한 회로망의 치거 부등식]]의 (5)에 의해 $r > 0$과 집합 $S$가 있어 $S \ne \emptyset$, $2|S| \le n$, $a(S, V - S) \le \sqrt{2D\lambda_2}\,|S|$이고, $S$는 $\{x : f(x) \ge r\}$이거나 $\{x : f(x) \le -r\}$이다. $2|S| \le n$이고 $n \ge 2$이므로 $V - S \ne \emptyset$이고 $\min\{|S|, |V - S|\} = |S|$이다.

- $S = \{x : f(x) \ge r\}$인 경우. $S$에서 $f$가 갖는 가장 작은 값을 $t$라 하자. $f(y) \ge t$이면 $t \ge r$이므로 $y \in S$이고, $y \in S$이면 $f(y) \ge t$이므로 $S_t = S$이다. $V - S$의 점에서는 $f$의 값이 $r$보다 작으므로 $t$는 $f$의 가장 작은 값이 아니다. 곧 $t \in \mathcal{T}$이다.
- $S = \{x : f(x) \le -r\}$인 경우. $V - S = \{x : f(x) > -r\}$에서 $f$가 갖는 가장 작은 값을 $t$라 하자. $t > -r$이므로 앞과 같이 $S_t = V - S$이고, $S \ne \emptyset$의 점에서 $f$의 값은 $t$보다 작으므로 $t \in \mathcal{T}$이다.

변 확장 상수의 (2)에 의해 $a(S, V - S) = a(V - S, S)$이므로 두 경우 모두 $q_t = a(S, V - S)/|S| \le \sqrt{2D\lambda_2}$이다. 따라서 $s \le \sqrt{2D\lambda_2}$이다. $s \ge h \ge 0$이고 $D \ge 0$이며, [[edge-expansion-from-spectral-gap|고윳값이 주는 확장]]의 (1)에 의해 $\lambda_2 \le 2h$이므로 $s^2 \le 2D\lambda_2 \le 4Dh$이다.

**(3)의 (i).** $S \subseteq V$, $S \ne \emptyset$, $S \ne V$라 하자. $j$와 $j + 1$ 가운데 꼭 하나가 $S$에 있는 $j \in \{1, \dots, n - 1\}$이 있다. 없으면 $1$이 $S$에 있는지에 따라 모든 점이 $S$에 있거나 모두 없게 되기 때문이다. 따라서 변 확장 상수의 (5)에 의해 $a(S, V - S) \ge 1$이다. $2|S| \le n$이면 $|S| \le \lfloor n/2 \rfloor$이므로 $a(S, V - S)/|S| \ge 1/\lfloor n/2 \rfloor$이다. $S = \{1, \dots, \lfloor n/2 \rfloor\}$이면 한 끝만 $S$에 있는 변은 $\{\lfloor n/2 \rfloor, \lfloor n/2 \rfloor + 1\}$ 하나이므로 등호이다.

**(3)의 (ii).** 사이클 그래프와 경로 그래프의 스펙트럼의 (4)에 의해 $\lambda_2$는 $g(j) = \cos(\pi(2j - 1)/(2n))$을 고유벡터로 갖고 $\mathrm{L}_a$의 $n$개의 고윳값은 서로 다르다. 크기순 고윳값의 (2)의 (i)에 의해 $\lambda_2$의 고유공간은 $1$차원이므로 $f = cg$인 실수 $c \ne 0$이 있다. 같은 항목의 (5)에 의해 $g(1) > g(2) > \cdots > g(n)$이다. $c > 0$이면 $\mathcal{T} = \{f(1), \dots, f(n - 1)\}$이고 $S_{f(j)} = \{1, \dots, j\}$이다. $c < 0$이면 $\mathcal{T} = \{f(2), \dots, f(n)\}$이고 $S_{f(j + 1)} = \{j + 1, \dots, n\}$이다. 어느 쪽이든 $1 \le j \le n - 1$인 $j$마다 $\{1, \dots, j\}$와 $\{j + 1, \dots, n\}$으로 나누는 방법이 한 번씩 나온다. 두 조각을 잇는 변은 $\{j, j + 1\}$ 하나이므로 $q_t = 1/\min\{j, n - j\}$이다. $\min\{j, n - j\}$는 $n/2$ 이하인 정수이므로 $\lfloor n/2 \rfloor$ 이하이고, $j = \lfloor n/2 \rfloor$에서 이 값이다. 따라서 $s = 1/\lfloor n/2 \rfloor = h$이다.

**(4).** 사이클 그래프와 경로 그래프의 스펙트럼의 (4)에 의해 $\lambda_2 = 2 - 2\cos(\pi/n)$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (ii)에 의해 $\cos(\pi/n) \ge 1 - \pi^2/(2n^2)$이므로 $\lambda_2 \le \pi^2/n^2$이다. $\lfloor n/2 \rfloor \le n/2$이므로 (3)의 (i)에서 $h \ge 2/n$이다. $C \le 0$이면 $h > 0 \ge C\lambda_2$이다. $C > 0$이고 $n > C\pi^2/2$이면 $2/n > C\pi^2/n^2$이므로 $h \ge 2/n > C\pi^2/n^2 \ge C\lambda_2$이다. 경로 그래프에서 $j$의 이웃은 $j - 1$과 $j + 1$ 가운데 있으므로 차수는 $2$ 이하이다.
:::

## 예시와 반례

:::example[완전그래프 둘을 변 하나로 이은 그래프]
꼭짓점 $1, 2, 3, 4$끼리와 $5, 6, 7, 8$끼리 모두 인접하고 그 밖의 변은 $\{4, 5\}$ 하나인 그래프를 봅시다. $\beta = \sqrt{7} - 2$라 하면 $\beta \approx 0.646$이고
$$
\begin{aligned}
f = (&1, 1, 1, \beta, \\
&-\beta, -1, -1, -1)
\end{aligned}
$$
은 고윳값 $3 - \sqrt{7} \approx 0.354$에 속합니다. 꼭짓점 $1$에서 $3 - 1 - 1 - \beta = 1 - \beta = 3 - \sqrt{7}$이고, $4$에서 $4\beta - 3 + \beta = 5\sqrt{7} - 13 = (3 - \sqrt{7})\beta$이기 때문입니다. $\beta$를 $-2 - \sqrt{7}$로 바꾼 함수는 $3 + \sqrt{7}$에 속하고, $e_V$는 $0$에 속합니다. $(1, 1, 1, -3, -3, 1, 1, 1)$과, 한쪽의 세 점 $1, 2, 3$이나 $6, 7, 8$에만 값이 있고 그 합이 $0$인 함수들은 $4$에 속합니다. 뒤의 것이 양쪽에서 둘씩 나오므로 고윳값은 $0$, $3 - \sqrt{7}$, 다섯 개의 $4$, $3 + \sqrt{7}$이고 $\lambda_2 = 3 - \sqrt{7}$입니다.

$f$의 문턱에서 나누는 방법은 셋입니다. $\{1, 2, 3\}$을 떼면 변 셋을 끊어 $3/3 = 1$, $\{1, 2, 3, 4\}$를 떼면 $1/4$, $\{6, 7, 8\}$을 떼면 다시 $1$입니다. 그래서 $s = 1/4$입니다. 그래프가 연결이라 절반 이하인 어떤 집합을 떼어도 변을 하나는 끊으므로 $h = 1/4$이고, $s = h$입니다.
:::

:::example[꼭짓점이 홀수 개인 경로 그래프]
꼭짓점 $5$개인 경로 그래프에서 $g$의 값은 가운데인 꼭짓점 $3$에서 $\cos(\pi/2) = 0$입니다. 문턱 $g(2)$에서 나누면 $\{1, 2\}$와 $\{3, 4, 5\}$, 문턱 $g(3) = 0$에서 나누면 $\{1, 2, 3\}$과 $\{4, 5\}$입니다. 두 방법 모두 $q_t = 1/2$이고 $h = 1/\lfloor 5/2 \rfloor = 1/2$과 같습니다. 최솟값을 주는 문턱이 둘인 예입니다.
:::

:::counterexample[둘째 고유함수의 문턱이 변 확장 상수를 놓치는 그래프]
$V = \{1, 2, 3, 4\}$에서 $\{3, 4\}$만 변이 아닌 그래프의 라플라스 고윳값은 $0, 2, 4, 4$이고 $2$의 고유함수는 $f = (0, 0, 1, -1)$의 $0$이 아닌 실수배뿐입니다. 나누는 방법은 $\{3\}$과 나머지, $\{4\}$와 나머지의 두 가지이고 몫은 모두 $2$이므로 $s = 2$입니다. 그런데 $\{1, 3\}$을 떼어 내면 변 $\{1, 2\}$, $\{1, 4\}$, $\{2, 3\}$ 셋을 끊어 몫이 $3/2$입니다. $h \le 3/2 < s$입니다. (2)의 어림은 $s \le \sqrt{2 \cdot 3 \cdot 2} = \sqrt{12}$로 맞습니다.
:::

:::counterexample[연결이 아닌 그래프에서의 문턱]
꼭짓점 $1, 2$와 $3, 4$만 각각 인접한 그래프에서는 $\lambda_2 = 0$이고 $f = (1, 1, -1, -1)$로 잡을 수 있습니다. 나누는 방법은 $\{1, 2\}$와 $\{3, 4\}$ 하나이고 $s = 0 = h$입니다. 이 $f$ 대신 $e_V$를 쓰면 값이 하나뿐이라 $\mathcal{T} = \emptyset$이고 나눌 수가 없습니다. $\mathrm{L}_a e_V = 0 = \lambda_2 e_V$인데도 그렇습니다. $\langle f, e_V \rangle = 0$이라는 가정이 이런 함수를 뺍니다.
:::

## 확인 질문

:::check[완전그래프 $K_4$에서 $f$를 다르게 잡으면 $s$가 달라질 수 있는가?]
달라질 수 있습니다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (2)에 의해 $\lambda_2 = 4$이고, 값의 합이 $0$인 함수는 모두 $4$에 속합니다. $f = (1, 1, -1, -1)$이면 둘씩 나누어 변 $4$개를 끊으므로 $s = 4/2 = 2$이고, 변 확장 상수의 (9)의 (i)의 $h = 2$와 같습니다. $f = (1, -1, 0, 0)$이면 꼭짓점 하나와 나머지로만 나누므로 $s = 3$입니다. 겹친 고윳값에서는 어느 고유함수를 쓰는지에 따라 결과가 달라집니다.
:::

:::check[값이 $1$과 $-1$뿐인 $f$를 찾았다면 살펴볼 문턱은 몇 개이고 $s$는 얼마인가?]
$\mathcal{T} = \{1\}$이므로 하나입니다. $\langle f, e_V \rangle = 0$이라 $1$인 점과 $-1$인 점의 개수가 같고, $\lambda_2 > 0$이면 고윳값이 주는 확장의 (3)에 의해 이렇게 나눈 몫은 $\lambda_2/2 = h$입니다. $\lambda_2 = 0$이면 (2)에서 $0 \le h \le s \le 0$입니다. 어느 쪽이든 $s = h = \lambda_2/2$입니다.
:::
