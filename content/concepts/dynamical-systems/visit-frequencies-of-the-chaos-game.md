---
title: 카오스 게임의 방문 비율
title_en: Visit Frequencies of the Chaos Game
aliases: [카오스 게임의 방문 비율, 카오스 게임의 에르고딕 정리, 무작위 반복의 평균, ergodic theorem for iterated function systems, visit frequencies of the chaos game]
kind: theorem
field: dynamical-systems
msc: ["28A80", "37A50", "37B10"]
level: undergrad
summary: "번호를 무작위로 골라 축소 사상을 거듭 적용한 점들에서 연속함수의 값을 평균하면 거의 언제나 끌개 위의 평균으로 수렴한다. 예외인 번호의 열은 영집합 하나에 모두 들고, 그 영집합은 출발점과도 연속함수와도 상관없다. 조각들이 떨어져 있으면 조각마다 방문하는 비율은 그 조각의 확률이다."
requires: [chaos-game, natural-probability-on-an-attractor, bernoulli-shift-is-mixing, stationary-measure-on-sequences, probability-on-infinite-sequences, null-sets-for-a-set-algebra, iterated-function-system, attractor-of-an-iterated-function-system, strongly-separated-attractors, continuous-map, continuous-on-compact-is-uniformly-continuous, geometric-sequence-limit, limit-of-sum-and-product, sum-over-a-finite-set]
proof: full
sources:
  - ref: lesniak-snigireva-strobin-ifs-manual
    loc: "Definition 1.5, Remark 1.6 (p.3), 5절의 Definition 5.1, Example 5.2 (p.18–19)와 식 (9) (p.19)"
    checked: original
    note: "무게를 준 축소사상계와 그 바뀌지 않는 측도, 번호의 열이 이끄는 궤도의 정의를 견주었다. 식 (9)의 궤도가 이 항목의 점들의 수열이다. (1)–(3)의 증명은 이 사이트의 도구로 썼다. 출처의 5절은 모든 낱말이 나오는 열을 disjunctive 라 하고, 낱말을 짧은 것부터 늘어놓은 Champernowne sequence 를 예로 들며 그 열이 Borel normal 이라고 적는다. 확인 질문 '모든 낱말이 나오면 충분한가'는 이런 열에 글자를 끼워 넣어 낱말의 비율을 바꾼 것이다."
  - ref: barnsley-vince-chaos-game
    loc: "1절 (p.3)"
    checked: original
    note: "출처는 카오스 게임이 끌개를 그려 내는지를 다루고, 바뀌지 않는 측도가 있는지는 다루지 않는다고 밝힌다. 이 항목은 점들이 끌개의 어디에 얼마나 자주 오는지를 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbf{f} = (f_1, \dots, f_N)$은 공집합이 아닌 완비 거리공간 $(X, d)$ 위의 [[iterated-function-system|축소사상계]]이고 $K$는 그 [[attractor-of-an-iterated-function-system|끌개]]이며 $S = \{1, \dots, N\}$이다. $x \in S^{\mathbb{N}}$과 $z_0 \in X$에 대하여 [[chaos-game|카오스 게임]]에서처럼
$$
z_n = f_{x_n}(z_{n-1}) \qquad (n = 1, 2, 3, \dots)
$$
로 정한다. $\rho : S \to \mathbb{R}$는 값이 $0$ 이상이고 합이 $1$인 함수이다. $\operatorname{shift}$, $p_\rho$, 베르누이 확률 $\mu_\rho$는 [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]], 낱말과 $[u]$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]], $\mu_\rho$-거의 모든 $x$와 영집합은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, 연속함수 $g : X \to \mathbb{R}$의 평균 $\mathrm{E}_\rho(g)$와 확률 $\nu_\rho$는 [[natural-probability-on-an-attractor|끌개 위의 자연스러운 확률]]의 것이다.

**낱말의 비율이 $\rho$를 따르는 열.** 열 $x \in S^{\mathbb{N}}$에서 **낱말의 비율이 $\rho$를 따른다**는 것은 정확히, 모든 낱말 $u$에 대하여 $n$이 커질 때
$$
\frac{|\{k : 0 \le k < n,\ \operatorname{shift}^k(x) \in [u]\}|}{n}
$$
이 $p_\rho(u)$로 수렴할 때이다. $k$는 정수이다. 이 조건은 $\mathbf{f}$와도 $z_0$과도 상관없다.

1. (열 하나마다) $x$에서 낱말의 비율이 $\rho$를 따른다고 하자. 그러면 모든 $z_0 \in X$와 모든 [[continuous-map|연속함수]] $g : X \to \mathbb{R}$에서
   $$
   \lim_{n \to \infty} \frac1n \sum_{k=1}^{n} g(z_k) = \mathrm{E}_\rho(g)
   $$
   이다.
2. (조각의 방문 비율) 모든 $f_i$가 단사이고 $\mathbf{f}$가 [[strongly-separated-attractors|강한 분리 조건]]을 만족하며 $x$에서 낱말의 비율이 $\rho$를 따른다고 하자. 그러면 모든 $z_0 \in K$와 모든 낱말 $u$에서
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n}\,|\{k : 1 \le k \le n, \\
   &\qquad\qquad z_k \in f_u(K)\}| \\
   &\quad = p_\rho(u) = \nu_\rho(f_u(K))
   \end{aligned}
   $$
   이다.
3. (거의 모든 열) $\mu_\rho$-거의 모든 $x$에서 낱말의 비율이 $\rho$를 따른다. 따라서 $\rho$만으로 정해지는 $\mu_\rho$-영집합 $Z \subseteq S^{\mathbb{N}}$ 하나가 있어, $x \notin Z$이면 모든 $z_0 \in X$와 모든 연속함수 $g : X \to \mathbb{R}$에서 (1)의 식이 성립하고, (2)의 가정을 만족하는 $\mathbf{f}$에서는 모든 $z_0 \in K$와 모든 낱말 $u$에서 (2)의 식이 성립한다.
:::

:::english
$\mathbf{f} = (f_1, \dots, f_N)$ is an iterated function system on a nonempty complete metric space $(X, d)$, $K$ is its attractor and $S = \{1, \dots, N\}$. For $x \in S^{\mathbb{N}}$ and $z_0 \in X$ define, as in the chaos game,
$$
z_n = f_{x_n}(z_{n-1}) \qquad (n = 1, 2, 3, \dots).
$$
$\rho : S \to \mathbb{R}$ has nonnegative values with sum $1$. $\operatorname{shift}$, $p_\rho$ and the Bernoulli probability $\mu_\rho$ are as in the entry on stationary probabilities on sequences, words and $[u]$ as in the entry on probabilities on spaces of infinite sequences, null sets and "$\mu_\rho$-almost every $x$" as in the entry on null sets for a set-algebra probability space, and the mean $\mathrm{E}_\rho(g)$ of a continuous function $g : X \to \mathbb{R}$ and the probability $\nu_\rho$ as in the entry on the natural probability on an attractor.

**Sequences whose word frequencies follow $\rho$.** The **word frequencies of $x \in S^{\mathbb{N}}$ follow $\rho$** if for every word $u$
$$
\frac{|\{k : 0 \le k < n,\ \operatorname{shift}^k(x) \in [u]\}|}{n}
$$
converges to $p_\rho(u)$ as $n$ grows. Here $k$ is an integer. This condition involves neither $\mathbf{f}$ nor $z_0$.

1. (For each single sequence) Suppose that the word frequencies of $x$ follow $\rho$. Then for every $z_0 \in X$ and every continuous $g : X \to \mathbb{R}$
   $$
   \lim_{n \to \infty} \frac1n \sum_{k=1}^{n} g(z_k) = \mathrm{E}_\rho(g).
   $$
2. (Visit frequencies of pieces) Suppose that every $f_i$ is injective, that $\mathbf{f}$ satisfies the strong separation condition, and that the word frequencies of $x$ follow $\rho$. Then for every $z_0 \in K$ and every word $u$
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n}\,|\{k : 1 \le k \le n, \\
   &\qquad\qquad z_k \in f_u(K)\}| \\
   &\quad = p_\rho(u) = \nu_\rho(f_u(K)).
   \end{aligned}
   $$
3. (Almost every sequence) For $\mu_\rho$-almost every $x$ the word frequencies of $x$ follow $\rho$. Hence there is a single $\mu_\rho$-null set $Z \subseteq S^{\mathbb{N}}$, determined by $\rho$ alone, such that for $x \notin Z$ the formula in (1) holds for all $z_0 \in X$ and all continuous $g : X \to \mathbb{R}$, and, when $\mathbf{f}$ satisfies the hypotheses of (2), the formula in (2) holds for all $z_0 \in K$ and all words $u$.
:::

## 직관

컴퓨터로 카오스 게임을 하면 끌개의 모양뿐 아니라 짙고 옅은 무늬도 나타납니다. 어떤 자리에는 점이 자주 찍히고 어떤 자리에는 드물게 찍힙니다. 이 정리는 오래 찍었을 때의 짙기가 $\rho$가 정하는 확률과 같다는 것을 말합니다. $\frac1n \sum g(z_k)$는 찍힌 점들에서 잰 $g$의 평균이고, $\mathrm{E}_\rho(g)$는 끌개 위에 모래를 $\rho$의 비율로 나누어 놓고 잰 평균입니다.

까닭은 점 $z_k$의 위치를 최근의 글자 몇 개가 거의 정하기 때문입니다. $z_k = f_{x_k}(f_{x_{k-1}}(\cdots))$이므로 마지막에 적용한 $f_{x_k}$가 큰 위치를 정하고, 그 앞의 글자들이 차례로 더 작은 위치를 정합니다. $m$글자 전의 일은 거리를 $c^m$배로 줄이고 나면 거의 남지 않습니다. 그래서 출발점이 끌개 밖에 있어도 결과가 같습니다. 이제 $z_k$가 어느 조각 가까이에 얼마나 자주 오는지는, 열 $x$에 길이 $m$인 낱말이 얼마나 자주 나오는지를 묻는 것과 같습니다.

순서에 주의해야 합니다. $x$에 글자가 $1$, $2$의 차례로 나온 직후의 점은 $f_{12}$가 아니라 $f_{21}$의 조각에 있습니다. 조각의 낱말은 열에 나온 낱말을 거꾸로 읽은 것입니다. 글자를 서로 독립으로 고르면 낱말과 거꾸로 쓴 낱말의 확률이 같으므로 결과에는 영향이 없지만, 증명에서는 이 사실을 써야 합니다.

"거의 언제나"의 예외가 $g$마다 다르지 않다는 점도 중요합니다. 연속함수는 비가산 개 있어서 함수마다의 예외를 모두 모은 집합이 영집합인지는 바로 말할 수 없습니다. 예외를 함수가 아니라 낱말로 정하면 낱말은 가산 개뿐이고, 예외가 아닌 열에서는 모든 $g$에 대하여 확률을 더 쓰지 않고 식을 얻습니다.

## 증명

:::idea
$z_k$를 $f_v(a)$로 바꿉니다. $v$는 $x$의 최근 $m$글자를 거꾸로 쓴 낱말입니다. 오차는 $m$이 크면 고르게 작고, $f_v(a)$에서의 값의 평균은 길이 $m$인 낱말의 비율만으로 정해지므로 $\sum_u p_\rho(u) g(f_u(a))$로 갑니다. 이 합은 $m$이 클 때 $\mathrm{E}_\rho(g)$에 가깝습니다.
:::

:::hint
$k \ge m$일 때 $z_k$를 $z_{k-m}$으로 나타내 보십시오. 어떤 낱말의 $f_v$가 나옵니까?
:::

:::hint
점 $z_0, z_1, z_2, \dots$은 모두 어떤 공 안에 있습니다. 그 공의 두 점을 $f_v$로 옮기면 거리가 얼마 이하입니까?
:::

:::proof
**준비.** 낱말 $u = u_1 u_2 \cdots u_m$을 거꾸로 쓴 낱말 $u_m \cdots u_2 u_1$을 $\operatorname{rev}(u)$로 쓰자. $p_\rho(\operatorname{rev}(u)) = p_\rho(u)$이다. 길이에 대한 귀납법으로 보인다. 길이가 $0$이면 분명하고, $p_\rho(\operatorname{rev}(ui)) = p_\rho(i \operatorname{rev}(u)) = \rho(i)\, p_\rho(\operatorname{rev}(u)) = p_\rho(u)\,\rho(i) = p_\rho(ui)$이다. [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3)의 (i)을 썼다.

$m$이 자연수이고 $k \ge m$이면 $z_k = f_{x_k}(f_{x_{k-1}}(\cdots f_{x_{k-m+1}}(z_{k-m}) \cdots))$이므로
$$
\begin{gathered}
z_k = f_v(z_{k-m}), \\
v = x_k x_{k-1} \cdots x_{k-m+1}
\end{gathered}
$$
이다. 이 낱말을 $v_k$로 쓰자. $u \in S^m$에 대하여 $v_k = u$인 것은 $x_{k-m+1} \cdots x_k = \operatorname{rev}(u)$인 것과 같고, 이것은 $\operatorname{shift}^{k-m}(x) \in [\operatorname{rev}(u)]$인 것과 같다. $n \ge m$일 때
$$
\begin{aligned}
&c_n(u) = |\{k : m \le k \le n, \\
&\qquad\qquad v_k = u\}|
\end{aligned}
$$
로 두면, $j = k - m$으로 바꾸어 $c_n(u)$는 $0 \le j < n - m + 1$이고 $\operatorname{shift}^j(x) \in [\operatorname{rev}(u)]$인 $j$의 개수이다. $x$에서 낱말의 비율이 $\rho$를 따르면 $\frac{c_n(u)}{n - m + 1}$이 $p_\rho(\operatorname{rev}(u)) = p_\rho(u)$로 수렴하고 $\frac{n - m + 1}{n}$이 $1$로 수렴하므로, [[limit-of-sum-and-product|수열의 합과 곱의 극한]]의 (3)에 의해
$$
\lim_{n \to \infty} \frac{c_n(u)}{n} = p_\rho(u)
$$
이다. 이것을 $(*)$라 하자.

**1의 증명.** $a \in K$를 하나 잡고 $D = \max_{i \in S} d(a, f_i(a))$, $r = \max\left\{1,\ d(a, z_0),\ \frac{D}{1 - c}\right\}$이라 하자. $D \le (1 - c) r$이므로 [[iterated-function-system|축소사상계와 허친슨 연산자]]의 (3)에 의해 각 $f_i$는 중심이 $a$이고 반지름이 $r$인 닫힌 공을 자신 안으로 보낸다. $z_0$이 이 공에 드므로 모든 $k \ge 0$에서 $d(z_k, a) \le r$이다.

실수 $\varepsilon > 0$을 잡자. $K$는 콤팩트이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 고른 연속]]의 (2)에 의해, $p \in K$, $q \in X$이고 $d(p, q) < \eta$이면 $|g(p) - g(q)| < \varepsilon$인 실수 $\eta > 0$이 있다. $c^m$은 [[geometric-sequence-limit|거듭제곱 수열의 극한]]의 (1)에 의해 $0$으로 수렴하고, [[natural-probability-on-an-attractor|끌개 위의 자연스러운 확률]]의 (3)의 (i)에 의해 $M_m(g, a) = \sum_{u \in S^m} p_\rho(u)\, g(f_u(a))$는 $\mathrm{E}_\rho(g)$로 수렴한다. 그러므로
$$
\begin{aligned}
&c^m r < \eta, \\
&|M_m(g, a) - \mathrm{E}_\rho(g)| < \varepsilon
\end{aligned}
$$
인 자연수 $m$이 있다. 이 $m$을 고정한다.

$k \ge m$이면 $z_k = f_{v_k}(z_{k-m})$이고 $f_{v_k}$는 $c^m$-립시츠이므로 $d(f_{v_k}(a), z_k) \le c^m d(a, z_{k-m}) \le c^m r < \eta$이다. $a \in K$이므로 $f_{v_k}(a) \in K$이고, 따라서 $|g(z_k) - g(f_{v_k}(a))| < \varepsilon$이다. $n \ge m$일 때 $k = m, \dots, n$을 $v_k$의 값에 따라 나누어 더하면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)과 (4)의 (iv)에 의해
$$
\sum_{k=m}^{n} g(f_{v_k}(a)) = \sum_{u \in S^m} c_n(u)\, g(f_u(a))
$$
이다. $B = \bigl|\sum_{1 \le k < m} g(z_k)\bigr|$로 두면
$$
\begin{aligned}
&\Bigl|\frac1n \sum_{k=1}^{n} g(z_k) - M_m(g, a)\Bigr| \\
&\le \frac{B}{n} + \varepsilon \\
&\ + \Bigl|\sum_{u \in S^m} \Bigl(\frac{c_n(u)}{n} - p_\rho(u)\Bigr) \\
&\qquad \cdot g(f_u(a))\Bigr|
\end{aligned}
$$
이다. $B$와 $m$은 $n$과 상관없고 $S^m$은 유한집합이므로, $(*)$에 의해 첫째 항과 셋째 항은 $n$이 커질 때 $0$으로 수렴한다. 따라서 충분히 큰 모든 $n$에서 왼쪽은 $2\varepsilon$보다 작고, $\frac1n \sum_{k=1}^{n} g(z_k)$와 $\mathrm{E}_\rho(g)$의 차는 $3\varepsilon$보다 작다. $\varepsilon$은 임의의 양수이므로 (1)이 증명되었다.

**2의 증명.** $f_i(K) \subseteq K$이고 $z_0 \in K$이므로 모든 $z_k$가 $K$에 든다. $u$의 길이를 $m$이라 하자. $m = 0$이면 $f_u(K) = K$이므로 비율은 언제나 $1 = p_\rho(u)$이다. $m \ge 1$이라 하자. $k \ge m$이면 $z_k = f_{v_k}(z_{k-m}) \in f_{v_k}(K)$이다. [[strongly-separated-attractors|강한 분리 조건]]의 (1)의 (ii)에 의해 길이가 $m$인 서로 다른 낱말의 조각은 서로소이므로, $z_k \in f_u(K)$인 것은 $v_k = u$인 것과 같다. 따라서 $1 \le k \le n$이고 $z_k \in f_u(K)$인 $k$의 개수와 $c_n(u)$의 차는 $m - 1$ 이하이고, $n$으로 나눈 극한은 $(*)$에 의해 $p_\rho(u)$이다. $p_\rho(u) = \nu_\rho(f_u(K))$인 것은 끌개 위의 자연스러운 확률의 (2)이다.

**3의 증명.** 낱말의 비율이 $\rho$를 따르지 않는 열 전체의 집합을 $Z$라 하자. $Z$는 $\rho$만으로 정해지고, [[bernoulli-shift-is-mixing|베르누이 시프트의 섞임]]의 (3)을 $p = p_\rho$, $\mu = \mu_\rho$로 쓰면 $\mu_\rho$-영집합이다. $x \notin Z$이면 (1)과 (2)를 쓸 수 있다.
:::

## 예시와 반례

:::example[칸토어의 삼분 집합에서의 카오스 게임]
$f_1(x) = \frac{x}{3}$, $f_2(x) = \frac{x + 2}{3}$이고 $\rho(1) = \frac34$, $\rho(2) = \frac14$이라 합시다. $g(x) = x$의 끌개 위의 평균을 $e$라 하면 $e = \frac34 \cdot \frac{e}{3} + \frac14 \cdot \frac{e + 2}{3}$이므로 $e = \frac14$입니다. 그러므로 어떤 점에서 출발하든 찍힌 점들의 평균은 거의 언제나 $\frac14$로 갑니다. $z_0 \in K$이면 $\left[0, \frac13\right]$에 찍히는 점의 비율은 $\frac34$, $f_{12}(K)$, 곧 $\left[\frac29, \frac13\right]$에 찍히는 점의 비율은 $\frac{3}{16}$입니다.

글자의 차례도 확인해 봅시다. $z_0 = 0$이고 $x$가 $1$, $2$로 시작하면 $z_1 = 0$이고 $z_2 = \frac23$입니다. $\frac23$은 $f_{21}(K)$의 점이고 $f_{12}(K)$의 점이 아닙니다.
:::

:::example[한 사상을 고르지 않을 때]
앞의 예에서 $\rho(1) = 0$, $\rho(2) = 1$이라 합시다. 낱말의 비율이 $\rho$를 따르는 열에는 $1$이 나올 수도 있지만 그 비율이 $0$입니다. (1)의 극한은 $g(1)$입니다. 점들이 $1$로 수렴한다는 뜻은 아닙니다. 예컨대 $x$의 글자가 제곱수 번째에서만 $1$이고 나머지는 $2$이면 낱말의 비율이 $\rho$를 따르지만, $z_0 \in K$일 때 점들은 끝없이 자주 $\left[0, \frac13\right]$로 돌아옵니다.
:::

:::counterexample[연속이 아닌 함수에서는 출발점에 따라 달라질 수 있다]
같은 두 사상에서 $Q = \{f_u(0) : u \text{는 낱말}\}$이라 하고, $g$를 $Q$에서 $1$, 나머지에서 $0$인 함수라 합시다. $z_0 = 0$이면 모든 $z_k$가 $Q$에 들므로 $\frac1n \sum_{k=1}^{n} g(z_k)$는 언제나 $1$입니다. $z_0 = \frac14$이면 다릅니다. $\frac14$의 주소는 $1$과 $2$가 번갈아 나오는 열이고, $z_k$의 주소는 그 앞에 글자를 $k$개 붙인 것입니다. $Q$의 점의 주소는 어느 자리부터 모두 $1$이고 이 끌개에서는 주소가 하나뿐이므로 $z_k \notin Q$이고, 평균은 언제나 $0$입니다. 그러므로 (1)에서 연속이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[모든 낱말이 나오면 충분한가]
$x$에 모든 낱말이 나오면 카오스 게임의 점들은 끌개를 빠짐없이 채웁니다. 이때 (1)의 극한도 언제나 있고 $\rho$로 정해질까요?

---

그렇지 않습니다. $N \ge 2$라 하고, 모든 낱말을 짧은 것부터 늘어놓되 $k$번째 낱말 뒤마다 그때까지 쓴 글자의 수의 $k$배만큼 글자 $1$을 끼워 넣읍시다. 모든 낱말이 나오면서도 $1$이 아닌 글자의 비율은 $0$으로 갑니다. 그래서 이 열에서 낱말의 비율은 $\rho(1) = 1$인 $\rho$를 따르고, (1)의 극한은 $f_1$의 고정점에서의 $g$의 값입니다. 모든 $\rho(i)$를 양수로 잡았을 때의 평균과는 다를 수 있습니다. 무엇이 나오는지와 얼마나 자주 나오는지는 다른 물음입니다.
:::

:::check[사상이 하나뿐일 때]
$N = 1$이면 (1)은 무엇을 말할까요?

---

열은 하나뿐이고 $\rho(1) = 1$이며 낱말의 비율은 모두 $1$입니다. $z_k = f_1^k(z_0)$은 $f_1$의 고정점 $p$로 수렴하고, (1)은 $g(z_k)$의 처음 $n$개의 평균이 $g(p)$로 수렴한다는 것입니다.
:::
