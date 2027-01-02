---
title: 조건부 수렴 정리
title_en: "Conditional Convergence Theorems"
aliases: ["조건부 지배 수렴 정리", "조건부 단조 수렴 정리", "조건부 파투 보조정리", "판의 열의 수렴", "conditional dominated convergence theorem", "conditional monotone convergence theorem", "conditional Fatou lemma"]
kind: theorem
field: probability
msc: ["60A10", "28A20", "60F15"]
level: grad
summary: "확률변수열과 그 판의 열이 주어졌을 때 극한이 어떻게 옮겨지는지를 증명한다. L¹ 수렴하는 열에서는 판의 열도 L¹ 수렴하고 극한의 판이 거기서 생긴다. 지배를 받는 열에서는 판의 열이 거의 확실히 수렴한다. 단조열, 파투 부등식, 급수의 꼴도 얻는다. 상한 함수의 판이 있다고 가정하지 않고 처음 어긋나는 번호로 나누어 증명한다."
requires: [conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, probability-space, independence-of-sigma-algebras, l1-seminorm, riesz-fischer-theorem, l1-convergence-and-almost-everywhere, operations-on-measurable-functions, extended-measurable-function, dominated-convergence-theorem-for-integrals, termwise-integration-of-nonnegative-series, integrable-function-for-a-measure, properties-of-measures, markov-inequality-and-null-integral, absolute-convergence]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2.3절 Theorem 2.26 (p.85–86)"
    checked: original
    note: "출처는 단조 수렴, 파투, 지배 수렴의 셋을 진술하고 단조 수렴만 증명한다. 파투의 식은 부등호 자리에 등호가 찍혀 있다(p.85). 같은 쪽 각주의 적분의 파투 보조정리에는 부등호가 있다. 이 항목의 (4)는 부등식이고, 등호가 깨지는 경우를 반례로 둔다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/ConditionalExpectation/Basic.lean:424–438"
    checked: original
    note: "라이브러리의 지배 수렴은 조건부 기댓값 condExpL1 의 L¹ 수렴을 진술하고, 이어서 급수의 조건부 기댓값 condExp_tsum 을 둔다. 이 항목의 (2)는 거의 확실한 수렴까지 말하고, (5)가 급수의 꼴이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "6.8절 Example 6.8.1 (p.97–98)"
    checked: original
    note: "반례 '지배하는 함수가 없어 판의 열이 다른 곳으로 가는 경우'는 이 예와 같은 발상이다. 출처는 [0, 1] 에서 기댓값이 늘 1 이고 거의 확실히 0 으로 수렴하는 열을 들고, 조건부 기댓값이 아니라 L¹ 수렴을 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 확률공간, 확률변수열, 거의 확실한 수렴은 [[probability-space|확률공간과 확률변수]]의 것이다. 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, L¹ 수렴은 [[l1-seminorm|L¹ 반노름과 L¹ 수렴]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$는 $\mathcal{F}$의 부분 σ-대수, $(X_n)$은 적분가능한 확률변수의 열이고, $(Y_n)$은 모든 $n$에서 $Y_n$이 $X_n$의 $\mathcal{G}$-판인 확률변수열로 주어져 있다. $X$는 확률변수이다.

다음이 성립한다.

1. (L¹ 수렴) $X$가 적분가능하고 $(X_n)$이 $X$로 L¹ 수렴하면 $X$의 $\mathcal{G}$-판이 있고, $(Y_n)$은 $X$의 모든 $\mathcal{G}$-판으로 L¹ 수렴한다. 이 판 가운데 하나는 $(Y_n)$으로 정해진다.
2. (지배 수렴) 적분가능한 확률변수 $Z$가 있어 모든 $n$에서 거의 확실히 $|X_n| \le Z$이고, $(X_n)$이 $X$로 거의 확실히 수렴한다고 하자. 그러면 $X$는 적분가능하고 $X$의 $\mathcal{G}$-판이 있으며, $Y$가 $X$의 $\mathcal{G}$-판이면 $(Y_n)$은 $Y$로 거의 확실히, 그리고 L¹ 수렴한다.
3. (단조 수렴) 모든 $n$에서 거의 확실히 $X_n \le X_{n+1}$이고 $(X_n)$이 $X$로 거의 확실히 수렴하며 $X$가 적분가능하다고 하자. 그러면 거의 확실히 $(Y_n)$은 단조증가하고, (2)의 결론이 성립한다.
4. (파투) 모든 $n$에서 거의 확실히 $X_n \ge 0$이고, $X$가 적분가능하며 거의 확실히 $X \le \liminf_{n \to \infty} X_n$이라 하자(오른쪽은 $[0, \infty]$의 하극한이고, 그 가측성은 [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 것이다). $Y$가 $X$의 $\mathcal{G}$-판이면 거의 확실히
   $$
   Y \le \liminf_{n \to \infty} Y_n
   $$
   이다.
5. (급수) $\sum_{n=1}^{\infty} \mathbb{E}(|X_n|) < \infty$라 하자. $n$번째 항이 $X_n$인 급수와 $n$번째 항이 $Y_n$인 급수는 거의 확실히 절대수렴한다. 수렴하지 않는 점에서 $0$으로 정한 두 급수의 합을 차례로 $S$, $T$라 하면, $S$는 적분가능하고 $T$는 $S$의 $\mathcal{G}$-판이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $\mathcal{G}$ a sub-σ-algebra of $\mathcal{F}$, $(X_n)$ a sequence of integrable random variables, and let a sequence $(Y_n)$ be given such that each $Y_n$ is a $\mathcal{G}$-version of $X_n$. Let $X$ be a random variable.

1. If $X$ is integrable and $X_n \to X$ in L¹, then $X$ has a $\mathcal{G}$-version, and $(Y_n)$ converges in L¹ to every $\mathcal{G}$-version of $X$. One of these versions is determined by $(Y_n)$.
2. Suppose there is an integrable $Z$ with $|X_n| \le Z$ almost surely for all $n$, and $X_n \to X$ almost surely. Then $X$ is integrable and has a $\mathcal{G}$-version, and for every $\mathcal{G}$-version $Y$ of $X$ we have $Y_n \to Y$ almost surely and in L¹.
3. Suppose $X_n \le X_{n+1}$ almost surely for all $n$, $X_n \to X$ almost surely and $X$ is integrable. Then $(Y_n)$ is almost surely increasing and the conclusion of (2) holds.
4. Suppose $X_n \ge 0$ almost surely for all $n$, $X$ is integrable and $X \le \liminf_{n \to \infty} X_n$ almost surely (a lower limit in $[0, \infty]$). If $Y$ is a $\mathcal{G}$-version of $X$, then $Y \le \liminf_{n \to \infty} Y_n$ almost surely.
5. Suppose $\sum_{n=1}^{\infty} \mathbb{E}(|X_n|) < \infty$. Then the series with terms $X_n$ and the series with terms $Y_n$ converge absolutely almost surely. Let $S$ and $T$ be their sums, set to $0$ where the series does not converge. Then $S$ is integrable and $T$ is a $\mathcal{G}$-version of $S$.
:::

## 직관

날마다 일기예보를 고쳐 내는 방송국을 생각합시다. 실제로 일어날 값의 후보 $X_n$이 점점 참값 $X$로 다가갈 때, 정보 $\mathcal{G}$만 가진 사람의 예보 $Y_n$도 $X$의 예보로 다가가야 마땅합니다. 이 정리는 두 가지 뜻에서 그렇다고 말합니다.

평균의 뜻에서는 쉽습니다. 예보의 차이는 평균적으로 참값의 차이보다 크지 않으므로 $X_n$이 모이면 $Y_n$도 모입니다. 이때 $X$의 예보가 미리 주어지지 않아도 됩니다. $Y_n$의 극한이 그 예보입니다.

점마다 수렴하는 것은 더 어렵습니다. 어느 점에서 $Y_n$이 끝없이 들썩일 수 있기 때문입니다. 이것을 막으려고 $m$번째 뒤로 예보가 $Y + \varepsilon$을 처음 넘는 번호를 봅니다. 처음 넘은 번호가 $n$이라는 것은 $n$까지의 예보로 알 수 있으니 $\mathcal{G}$의 사건이고, 그 위에서는 예보의 차이를 참값의 차이로 바꿀 수 있습니다. 참값의 차이는 $m$ 뒤의 차이 가운데 가장 큰 것 $W_m$을 넘지 못하므로, 한 번이라도 넘을 확률이 $\mathbb{E}(W_m)/\varepsilon$ 이하입니다.

## 증명

:::idea
L¹ 수렴은 판으로 옮기면 거리가 줄어든다는 것과 완비성에서 나온다. 거의 확실한 수렴은 처음 어긋나는 번호에 따라 사건을 나누고, 조각마다 정하는 등식을 써서 어긋날 확률을 어림한다.
:::

:::hint
$m \le n \le M$에서 처음으로 $Y_n > Y + \varepsilon$인 번호가 $n$인 사건을 $D_n$이라 하면 $\varepsilon\,P(D_n) \le \mathbb{E}(Y_n - Y; D_n)$이다. 오른쪽을 $X_n$과 $X$로 바꾸라.
:::

:::proof
**(1)** [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)의 (iii)에 의해 모든 $n$, $k$에서
$$
\lVert Y_n - Y_k \rVert_1 \le \lVert X_n - X_k \rVert_1
$$
이므로 $(Y_n)$은 L¹ 코시 열이다. [[riesz-fischer-theorem|리스–피셔 정리 (L¹)]]의 (4)에 의해 L¹ 극한이 있고, [[l1-convergence-and-almost-everywhere|L¹ 수렴과 μ-거의 어디서나 수렴]]의 (1)에 의해 $(Y_n)$으로 정해지는 부분수열 $(Y_{k_j})$가 그 극한으로 거의 확실히 수렴한다. 이 부분수열이 수렴하는 점에서 그 극한, 그 밖에서 $0$인 함수를 $Y$라 하자. [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)의 (iii)에 의해 $Y$는 $\mathcal{G}$-가측이고, L¹ 극한과 거의 확실히 같으므로 적분가능하며 $(Y_n)$은 $Y$로 L¹ 수렴한다. $A \in \mathcal{G}$이면 L¹ 반노름과 L¹ 수렴의 (1)의 (vi)에 의해 $\mathbb{E}(Y_n; A) = \mathbb{E}(X_n; A)$의 두 쪽이 $\mathbb{E}(Y; A)$와 $\mathbb{E}(X; A)$로 수렴한다. 그러므로 $Y$는 $X$의 $\mathcal{G}$-판이다. $X$의 다른 판은 $Y$와 거의 확실히 같으므로 역시 L¹ 극한이다.

**(2)** 어떤 $n$에서 $|X_n| > Z$이거나 $X_n$이 $X$로 수렴하지 않는 점 전체는 확률이 $0$인 사건이다. 그 점에서 $X_n$, $X$, $Z$의 값을 모두 $0$으로 바꾸어도 판은 같으므로, 모든 점에서 $|X_n| \le Z$이고 $X_n$이 $X$로 수렴한다고 해도 된다. [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $X$는 적분가능하고 $(X_n)$은 $X$로 L¹ 수렴하므로, (1)에 의해 판이 있고 L¹ 수렴이 성립한다. $Y$를 $X$의 $\mathcal{G}$-판이라 하고 자연수 $m$마다
$$
W_m = \sup_{k \ge m} |X_k - X|
$$
로 두자. $0 \le W_m \le 2Z$이고 $W_m$은 가측이며 점마다 $0$으로 수렴하므로 다시 지배 수렴 정리에 의해 $\mathbb{E}(W_m)$은 $0$으로 수렴한다.

$\varepsilon > 0$, $m \le M$이라 하고, $m \le n \le M$인 $n$마다 $D_n$을 $Y_n > Y + \varepsilon$이고 $m \le i < n$인 모든 $i$에서 $Y_i \le Y + \varepsilon$인 점 전체라 하자. $D_n$들은 서로소인 $\mathcal{G}$의 원소이고 그 합집합은 $m \le n \le M$인 어떤 $n$에서 $Y_n > Y + \varepsilon$인 사건이다. 그 확률에 $\varepsilon$을 곱한 것은
$$
\begin{aligned}
\sum_{n=m}^{M} \varepsilon\,P(D_n) &\le \sum_{n=m}^{M} \mathbb{E}(Y_n - Y; D_n) \\
&= \sum_{n=m}^{M} \mathbb{E}(X_n - X; D_n) \\
&\le \sum_{n=m}^{M} \mathbb{E}(W_m; D_n) \\
&\le \mathbb{E}(W_m)
\end{aligned}
$$
이하이다. $M$을 키우면 [[properties-of-measures|측도의 연속성]]의 (1)에 의해, $n \ge m$인 어떤 $n$에서 $Y_n > Y + \varepsilon$일 확률은 $\mathbb{E}(W_m)/\varepsilon$ 이하이다. 무한히 많은 $n$에서 $Y_n > Y + \varepsilon$인 사건은 모든 $m$에서 이 사건에 들므로 확률이 $0$이다. $-X_n$, $-X$에 같은 것을 쓰면 무한히 많은 $n$에서 $Y_n < Y - \varepsilon$일 확률도 $0$이다. $\varepsilon = 1/i$($i \in \mathbb{N}$)에서 나오는 확률 $0$인 사건을 모두 빼면 나머지 점에서 $Y_n$은 $Y$로 수렴한다.

**(3)** 거의 확실히 $X_1 \le X_n \le X$이므로 $|X_n| \le |X_1| + |X|$이고 (2)를 쓸 수 있다. $(Y_n)$의 단조성은 조건부 기댓값의 성질의 (2)의 (i)을 모든 $n$에서 쓴 것이다.

**(4)** 확률이 $0$인 사건에서 값을 바꾸어 모든 점에서 $X_n \ge 0$이고 $X \le \liminf_{n \to \infty} X_n$이라 해도 된다. 자연수 $m$마다 $I_m$을 $X$와 $\inf_{k \ge m} X_k$ 가운데 작은 것이라 하자. $I_m$은 가측이고, $I_m$은 커지면서 $X$로 수렴한다. $X_k \ge 0$이므로 $0 \le X - I_m \le |X|$이고, 지배 수렴 정리에 의해 $\mathbb{E}(X - I_m)$은 $0$으로 수렴한다. $\varepsilon > 0$, $m \le M$에 대하여 $D_n$을 $m \le n \le M$에서 처음으로 $Y_n < Y - \varepsilon$인 번호가 $n$인 사건이라 하면 $n \ge m$에서 $I_m \le X_n$이므로
$$
\begin{aligned}
\sum_{n=m}^{M} \varepsilon\,P(D_n) &\le \sum_{n=m}^{M} \mathbb{E}(Y - Y_n; D_n) \\
&= \sum_{n=m}^{M} \mathbb{E}(X - X_n; D_n) \\
&\le \mathbb{E}(X - I_m)
\end{aligned}
$$
이다. (2)와 같이 $M$과 $m$을 차례로 키우면 무한히 많은 $n$에서 $Y_n < Y - \varepsilon$일 확률이 $0$이다. $\varepsilon = 1/i$에서 모두 빼면 나머지 점에서 $\liminf_{n \to \infty} Y_n \ge Y$이다.

**(5)** [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $G = \sum_{n=1}^{\infty} |X_n|$의 적분은 유한하다. [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 $G$는 거의 확실히 유한하고, 그런 점에서 급수는 [[absolute-convergence|절대수렴]]한다. $\mathbb{E}(|Y_n|) \le \mathbb{E}(|X_n|)$이므로 $Y_n$의 급수도 그렇다. $n$번째 부분합 $X_1 + \dots + X_n$의 $\mathcal{G}$-판은 조건부 기댓값의 성질의 (1)에 의해 $Y_1 + \dots + Y_n$이다. 부분합의 절댓값은 거의 확실히 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (8)의 적분가능한 함수 $G_0$($G = \infty$인 점에서 $0$, 그 밖에서 $G$) 이하이므로 (2)에 의해 $S$는 적분가능하고, $Y_1 + \dots + Y_n$은 $S$의 판으로 거의 확실히 수렴한다. $T$는 가측함수의 연산과 극한의 (4)의 (iii)에 의해 $\mathcal{G}$-가측이고 그 극한과 거의 확실히 같으므로 $S$의 $\mathcal{G}$-판이다.
:::

## 예시와 반례

:::example[지시함수의 열에서 조건부 확률의 가산 가법성]
$(E_n)$이 서로소인 사건의 열이고 $Y_n$이 $\chi_{E_n}$의 $\mathcal{G}$-판이라 합시다. $\sum_{n=1}^{\infty} \mathbb{E}(\chi_{E_n}) \le 1$이므로 (5)에 의해 $Y_n$의 급수의 합은 $\bigcup_{n=1}^{\infty} E_n$의 지시함수의 $\mathcal{G}$-판입니다. 곧 거의 확실히 $P(\bigcup E_n \mid \mathcal{G}) = \sum P(E_n \mid \mathcal{G})$입니다. 확률이 $0$인 예외 사건은 열 $(E_n)$마다 다를 수 있습니다.
:::

:::counterexample[지배하는 함수가 없어 판의 열이 다른 곳으로 가는 경우]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$이고 $X_n$을 $n$에서 $2^n$, 그 밖에서 $0$인 확률변수, $\mathcal{G} = \{\emptyset, \Omega\}$라 합시다. $X_n$은 모든 점에서 $0$으로 수렴하지만 $X_n$의 $\mathcal{G}$-판은 상수 $\mathbb{E}(X_n) = 1$입니다. $0$의 판은 상수 $0$이므로 (2)의 결론이 깨집니다. 모든 $|X_n|$ 이상인 함수는 $n$에서 $2^n$ 이상이어서 적분가능하지 않습니다.
:::

:::counterexample[파투의 부등식에서 등호가 깨지는 경우]
바로 앞의 열에서 $X = 0$으로 두면 $X = \liminf_{n \to \infty} X_n$이고 $Y = 0$입니다. 그러나 $\liminf_{n \to \infty} Y_n = 1$입니다. 그래서 (4)를 등식으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $D_n$이 $\mathcal{G}$의 원소라는 것은 왜 필요한가?]
$\mathbb{E}(Y_n - Y; D_n)$을 $\mathbb{E}(X_n - X; D_n)$으로 바꿀 때 (CE2)를 쓰기 때문입니다. $D_n$은 $Y$와 $Y_m, \dots, Y_n$의 부등식으로 정해지고 이들이 모두 $\mathcal{G}$-가측이므로 $\mathcal{G}$의 원소입니다.
:::

:::check[(1)에서 $(Y_n)$이 거의 확실히 수렴한다고 할 수 있는가?]
그렇게 말할 수 없습니다. $\mathcal{G} = \mathcal{F}$이면 $X_n$ 자신이 $X_n$의 판이므로, L¹ 수렴하지만 거의 확실히 수렴하지 않는 열 $(X_n)$이 있는 확률공간에서는 $Y_n = X_n$이 수렴하지 않습니다. 거의 확실한 수렴에는 (2)의 지배하는 함수처럼 더 강한 가정이 필요합니다.
:::
