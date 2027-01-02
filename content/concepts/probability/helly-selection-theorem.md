---
title: 헬리의 선택 정리
title_en: "Helly's Selection Theorem"
aliases: ["분포함수의 수렴하는 부분수열", "꼬리가 고르게 작은 분포함수의 열", "Helly's selection theorem", "tight sequence of distribution functions", "Prokhorov's theorem on the line"]
kind: theorem
field: probability
msc: ["60F05", "60B10", "26A45"]
level: grad
summary: "분포함수의 모든 열에는 오른쪽에서 연속인 단조함수로 연속점마다 수렴하는 부분수열이 있고, 그 부분수열은 열에서 정해진 식으로 고를 수 있다. 극한이 분포함수인 것은 꼬리가 고르게 작을 때 보장되며, 이 조건이 수렴하는 부분수열의 존재와 같다는 것을 증명한다."
requires: [weak-convergence-of-distribution-functions, distribution-function-and-stieltjes-mean, law-of-a-random-variable, weakly-convergent-subsequence, rationals-are-countable, rationals-are-dense, subsequence, upper-bound-and-supremum, derivative-and-monotonicity, limits-preserve-inequalities, maximum-of-finite-set, continuous-function, markov-inequality-and-null-integral]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Prokhorov.lean:359, 528, 656"
    checked: original
    note: "출처는 콤팩트 집합의 열 바깥의 측도를 고르게 누른 유한 측도의 집합이 콤팩트라는 것(359행)과 그 확률측도 꼴(528행), 폐포가 콤팩트이면 꼬리가 고르게 작다는 것(656행)을 위상공간 위의 측도에서 증명한다. 이 항목의 (2)는 이것에 해당하는 사실을 직선 위의 분포함수의 열에서, 부분수열의 말로 적은 것이다."
  - ref: guney-theory-of-statistics
    loc: "6.2절 Theorem 6.7 의 증명 Step 2–4 (p.44)"
    checked: original
    note: "출처는 헬리의 선택 정리를 다른 책에서 인용하고, 꼬리가 고르게 작으면 극한이 분포함수라는 것과 부분수열의 극한이 하나뿐이면 전체가 수렴한다는 것을 레비의 연속성 정리의 증명에서 쓴다. (2)의 (i)과 (3)이 이 두 단계를 따로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 분포함수의 약한 수렴은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 것이다. 부분수열과 첨자열은 [[subsequence|부분수열]]의 것이다. 아래에서 $(F_n)$은 분포함수의 열이다.

**꼬리가 고르게 작은 열.** 모든 $\varepsilon > 0$에 대하여 $K > 0$이 있어 모든 $n$에서
$$
F_n(-K) + 1 - F_n(K) \le \varepsilon
$$
일 때 $(F_n)$은 **꼬리가 고르게 작다**(tight)고 한다.

다음이 성립한다.

1. (헬리의 선택 정리) $(F_n)$만으로 정해지는 첨자열 $r$과 함수 $G : \mathbb{R} \to \mathbb{R}$가 있어 다음을 만족한다. $G$는 단조증가이고, 모든 실수 $x$에서 $0 \le G(x) \le 1$이며 $G(x) = \inf\{G(s) : s > x\}$이고, $G$가 연속인 모든 점 $x$에서 $j$번째 항이 $F_{r(j)}(x)$인 수열이 $G(x)$로 수렴한다.
2. (극한이 분포함수일 조건)
   - (i) $(F_n)$의 꼬리가 고르게 작으면 (1)의 $G$는 분포함수이다. 따라서 $(F_{r(j)})$는 $G$로 약하게 수렴한다.
   - (ii) $(F_n)$의 꼬리가 고르게 작은 것은 정확히, $(F_n)$의 모든 부분수열이 어떤 분포함수로 약하게 수렴하는 부분수열을 가질 때이다.
3. (극한이 하나뿐일 때) $(F_n)$의 꼬리가 고르게 작고 $F$가 분포함수라 하자. 분포함수로 약하게 수렴하는 $(F_n)$의 모든 부분수열의 극한이 $F$이면 $(F_n)$은 $F$로 약하게 수렴한다.
:::

:::english
Let $(F_n)$ be a sequence of distribution functions. It is **tight** if for every $\varepsilon > 0$ there is $K > 0$ with $F_n(-K) + 1 - F_n(K) \le \varepsilon$ for all $n$.

1. (Helly's selection theorem) There are a strictly increasing sequence of indices $r$ and a function $G : \mathbb{R} \to \mathbb{R}$, both determined by $(F_n)$ alone, with the following properties. The function $G$ is increasing, $0 \le G(x) \le 1$ and $G(x) = \inf\{G(s) : s > x\}$ for all real $x$, and $(F_{r(j)}(x))_j$ converges to $G(x)$ at every point $x$ where $G$ is continuous.
2. (i) If $(F_n)$ is tight, the function $G$ of (1) is a distribution function; hence $(F_{r(j)})$ converges weakly to $G$. (ii) $(F_n)$ is tight if and only if every subsequence of $(F_n)$ has a further subsequence converging weakly to some distribution function.
3. Let $(F_n)$ be tight and $F$ a distribution function. If every subsequence of $(F_n)$ that converges weakly to a distribution function has limit $F$, then $(F_n)$ converges weakly to $F$.
:::

## 직관

유계인 실수열에는 수렴하는 부분수열이 있습니다. 분포함수의 열에서도 점 하나를 정하면 그 점에서의 값이 수렴하는 부분수열을 얻습니다. 점은 너무 많지만 분포함수는 단조증가이므로, 유리수에서의 값만 잘 다스리면 그 사이의 값은 끼여서 따라옵니다. 유리수는 차례로 번호를 붙일 수 있으니 대각선으로 부분수열 하나를 골라 모든 유리수에서 한꺼번에 수렴하게 할 수 있습니다.

이때 무게가 사라질 수 있습니다. 모든 무게를 점 $n$에 놓은 분포함수의 열은 어느 점에서나 $0$으로 수렴합니다. 무게 $1$이 오른쪽으로 끝없이 가 버린 것입니다. 꼬리가 고르게 작다는 조건은 모든 $n$의 무게를 거의 다 담는 하나의 구간이 있다는 말이어서 이런 일을 막습니다.

수렴을 증명할 때 이 정리는 일을 둘로 나누어 줍니다. 꼬리가 고르게 작은지 보고, 부분수열의 극한이 될 수 있는 분포함수가 하나뿐인지 보면 됩니다.

볼록집합의 교집합에 관한 헬리의 정리와는 이름만 같습니다.

## 증명

:::idea
유리수에서의 극한을 $L(q)$라 하고, $G(x)$를 $x$보다 큰 유리수에서의 $L$의 하한으로 정한다. 오른쪽에서 연속이라는 것은 하한의 정의에서 바로 나온다. $G$가 연속인 점에서는 바로 왼쪽과 바로 오른쪽의 유리수에서의 값이 $F_{r(j)}(x)$를 가둔다.
:::

:::hint
부분수열을 고르는 일은 유계 실수열마다 정해진 첨자열을 쓰는 [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)에 맡기라.
:::

:::hint
(2)의 (ii)에서 꼬리가 고르게 작지 않으면, 어떤 $\varepsilon$에 대하여 $j$를 키울 때마다 $[-j, j]$ 밖의 무게가 $\varepsilon$보다 큰 $n$이 얼마든지 뒤에 있다. 그런 $n$ 가운데 가장 작은 것을 차례로 골라 부분수열을 만들라.
:::

:::proof
**(1)** $q_1, q_2, \dots$를 [[rationals-are-countable|유리수의 집합은 가산]]의 (5)의 유리수의 열거라 하자. 자연수 $k$마다 $n$번째 항이 $F_n(q_k)$인 수열은 유계이므로, [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (2)에 의해 이 수열들만으로 정해지는 첨자열 $r$이 있어 모든 유리수 $q$에서
$$
L(q) = \lim_{j \to \infty} F_{r(j)}(q)
$$
가 있다. $0 \le L(q) \le 1$이고, $q < q'$이면 $L(q) \le L(q')$이다.
$$
G(x) = \inf\{L(q) : q \in \mathbb{Q},\ q > x\}
$$
로 둔다. $r$과 $G$는 $(F_n)$만으로 정해지고, $G$는 단조증가이며 $0 \le G \le 1$이다.

$\varepsilon > 0$이면 $L(q) < G(x) + \varepsilon$인 유리수 $q > x$가 있다. $x < s < q$이면 $G(s) \le L(q) < G(x) + \varepsilon$이므로 $\inf\{G(s) : s > x\} \le G(x)$이다. 거꾸로의 부등호는 $G$가 단조증가이기 때문이다.

$G$가 $x$에서 연속이고 $\varepsilon > 0$이라 하자. $G(y) > G(x) - \varepsilon$인 $y < x$와 $y < q < x$인 유리수 $q$를 잡고, $L(q') < G(x) + \varepsilon$인 유리수 $q' > x$를 잡는다. $q > y$이므로 $L(q) \ge G(y)$이다. 모든 $j$에서
$$
\begin{aligned}
&F_{r(j)}(q) \le F_{r(j)}(x) \\
&\quad \le F_{r(j)}(q')
\end{aligned}
$$
이고 양 끝은 $L(q) > G(x) - \varepsilon$과 $L(q') < G(x) + \varepsilon$으로 수렴한다. 따라서 충분히 큰 모든 $j$에서 $|F_{r(j)}(x) - G(x)| < \varepsilon$이다.

**(2)** (i) $\varepsilon > 0$에 대하여 정의의 $K$를 잡는다. 유리수 $q \le -K$에서 $F_n(q) \le \varepsilon$이므로 $L(q) \le \varepsilon$이고, 따라서 $x < -K$이면 $x < q \le -K$인 유리수 $q$를 써서 $G(x) \le \varepsilon$이다. $x \ge K$이면 $q > x$인 모든 유리수에서 $L(q) \ge 1 - \varepsilon$이므로 $G(x) \ge 1 - \varepsilon$이다. 곧 $G$의 하한은 $0$, 상한은 $1$이다.

(ii) 꼬리가 고르게 작으면 그 부분수열도 그러하므로 (i)을 부분수열에 쓰면 된다.

거꾸로 꼬리가 고르게 작지 않다고 하자. 어떤 $\varepsilon > 0$이 있어, 모든 $K > 0$에 대하여 $F_n(-K) + 1 - F_n(K) > \varepsilon$인 $n$이 있다. $K$와 $m$이 주어지면 그런 $n$ 가운데 $m$보다 큰 것이 있다. 실제로 $n \le m$인 유한 개의 $n$에서는 $F_n(-K') + 1 - F_n(K') \le \varepsilon$인 공통의 $K' \ge K$가 있고, $K'$에서 부등식을 어기는 $n$은 $m$보다 크며 $K$에서도 어긴다. 그래서 $n_0 = 0$에서 시작해
$$
\begin{aligned}
&n_j = \min\{n > n_{j-1} : \\
&\quad F_n(-j) + 1 - F_n(j) > \varepsilon\}
\end{aligned}
$$
으로 첨자열이 정해진다. $(F_{n_j})$의 부분수열 $(F_{n_{j(i)}})$가 분포함수로 약하게 수렴한다면 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 (4)에 의해 모든 $i$에서 $F_{n_{j(i)}}(-K) + 1 - F_{n_{j(i)}}(K) \le \varepsilon$인 $K$가 있다. $j(i) \ge K$인 $i$를 잡으면
$$
\begin{aligned}
&F_{n_{j(i)}}(-j(i)) \\
&\quad + 1 - F_{n_{j(i)}}(j(i)) \le \varepsilon
\end{aligned}
$$
이 되어 $n_{j(i)}$를 정한 식과 어긋난다.

**(3)** $(F_n)$이 $F$로 약하게 수렴하지 않는다고 하자. $F$의 연속점 $x$와 $\varepsilon > 0$이 있어 $|F_n(x) - F(x)| \ge \varepsilon$인 $n$이 무한히 많다. 이런 $n$을 작은 것부터 늘어놓은 부분수열도 꼬리가 고르게 작으므로, (2)의 (i)에 의해 어떤 분포함수로 약하게 수렴하는 부분수열을 갖는다. 가정에 의해 그 극한은 $F$인데, $x$에서의 값은 $F(x)$로 수렴할 수 없으므로 모순이다.
:::

## 예시와 반례

:::example[두 분포를 번갈아 쓴 열]
홀수 $n$에서 $F_n$은 무게 $1$을 $0$에, 짝수 $n$에서 $1$에 놓은 분포함수라 합시다. $K = 2$이면 모든 $n$에서 $F_n(-K) + 1 - F_n(K) = 0$이므로 꼬리가 고르게 작습니다. 홀수째만 모으면 한 극한을, 짝수째만 모으면 다른 극한을 얻습니다. $F_n(1/2)$은 $1$과 $0$을 되풀이하므로 전체 열은 약하게 수렴하지 않습니다. (3)에서 극한이 하나뿐이라는 가정이 필요한 까닭입니다.
:::

:::counterexample[무게가 모두 달아나는 열]
$F_n$이 $x < n$이면 $0$, $x \ge n$이면 $1$이라 합시다. 모든 $x$에서 $n > x$이면 $F_n(x) = 0$이므로 어느 부분수열을 골라도 (1)의 극한은 $G = 0$이고, 이것은 분포함수가 아닙니다. 어느 $K > 0$에서나 $n > K$이면 $F_n(-K) + 1 - F_n(K) = 1$이므로 꼬리가 고르게 작지 않습니다.
:::

:::counterexample[무게의 일부만 달아나는 열]
$F_n$이 무게 $1/2$을 $0$에, $1/2$을 $n$에 놓은 분포함수라 합시다. $x < 0$이면 $F_n(x) = 0$, $0 \le x < n$이면 $F_n(x) = 1/2$이므로 극한은 $x < 0$에서 $0$, $x \ge 0$에서 $1/2$인 함수입니다. 오른쪽에서 연속이고 단조증가이지만 상한이 $1/2$이어서 분포함수가 아닙니다.
:::

## 확인 질문

:::check[모든 $n$에서 $\mathbb{E}_n(X_n^2) \le C$인 확률변수 $X_n$의 분포함수의 열은 꼬리가 고르게 작은가?]
그렇습니다. $K > 0$이면 [[markov-inequality-and-null-integral|마르코프 부등식]]의 (1)에 의해 $P_n(|X_n| \ge K) \le C/K^2$이고, $F_{X_n}(-K) + 1 - F_{X_n}(K)$는 이 확률을 넘지 않습니다. $C/K^2 \le \varepsilon$인 $K$를 잡으면 됩니다.
:::

:::check[유리수에서의 극한 $L(q)$와 $G(q)$는 늘 같은가?]
아닙니다. $F_n$이 무게 $1$을 $1/n$에 놓은 분포함수이면 $F_n(0) = 0$이므로 $L(0) = 0$입니다. 그런데 $q > 0$인 유리수에서는 $L(q) = 1$이므로 $G(0) = 1$입니다. $G$는 $0$에서 불연속이고, (1)은 그런 점의 수렴을 말하지 않습니다.
:::
