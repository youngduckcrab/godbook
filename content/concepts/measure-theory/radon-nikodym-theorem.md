---
title: 라돈–니코딤 정리와 르베그 분해
title_en: "The Radon–Nikodym Theorem and Lebesgue Decomposition"
aliases: ["라돈–니코딤 도함수", "르베그 분해 정리", "측도의 절대연속", "측도의 밀도", "Radon-Nikodym theorem", "Radon-Nikodym derivative", "Lebesgue decomposition", "absolutely continuous measure"]
kind: theorem
field: measure-theory
msc: ["28A15", "60A10"]
level: grad
summary: "σ-대수가 가측집합의 열로 생성될 때, 한 유한 측도를 다른 유한 측도에 대한 밀도로 주어지는 부분과 측도가 0 인 집합에 놓인 부분으로 나누고, 측도가 0 인 집합을 보존하는 것과 밀도를 갖는 것이 같다는 것을 증명한다. 밀도로 적분을 옮기는 식, σ-유한인 경우, 열로 생성되지 않을 때의 충분조건도 다룬다."
requires: [density-of-a-dominated-measure, energy-criterion-for-a-density, probability-space, measure, measure-examples, generated-sigma-algebra, extended-measurable-function, simple-function-approximation, integral-of-nonnegative-measurable-function, additivity-of-nonnegative-integral, monotone-convergence-theorem-for-integrals, termwise-integration-of-nonnegative-series, integrable-function-for-a-measure, linearity-of-the-measure-integral, dominated-convergence-theorem-for-integrals, measure-zero-and-almost-everywhere]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 3절 Remark 3.1 (p.86), Theorem 3.2 (p.87), Remark 3.3 (p.87), Theorem 3.2 의 증명 (p.87–88)"
    checked: original
    note: "출처는 아무 가측공간의 σ-유한인 두 측도에서 정리를 진술하고, 두 측도의 합 m 에 대한 밀도 k 를 힐베르트 공간의 리스 표현(Lemma 3.5)으로 얻은 뒤 A = {k = 1}, f = k/(1 − k) 로 나눈다. 이 항목은 둘째 단계를 같은 꼴로 하고, 첫 단계는 σ-대수를 생성하는 열로 만든 밀도로 바꾼다. 그래서 (1)에 생성하는 열이 가정으로 들어간다. 출처는 dν = f dµ 인 f 가 있다는 것을 절대연속의 정의로 삼고(p.86) 측도가 0 인 집합의 조건을 Remark 3.3 에서 얻는다. 이 항목은 측도가 0 인 집합의 조건을 정의로 삼는다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Decomposition/RadonNikodym.lean:59–72, MeasureTheory/Measure/Decomposition/Lebesgue.lean:78–88"
    checked: original
    note: "라이브러리는 르베그 분해가 있다는 가정 HaveLebesgueDecomposition 아래에서, 절대연속인 것과 밀도 rnDeriv 로 주어지는 것이 같다고 진술한다. 밀도는 분해의 존재에서 Classical.choose 로 고른 함수이다. 이 항목의 (3)의 (a)와 (c)에 해당한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.7절 Theorem 1.7.1, Definition 1.7.2 (p.14), Definition 1.7.3, Example 1.7.5 (p.15)"
    checked: original
    note: "출처는 기댓값이 1 인 0 이상의 확률변수 Z 에서 시작해 EZ1_A 로 새 확률을 만들고 기댓값을 옮기는 식을 증명한다. 밀도가 있으려면 절대연속이어야 한다는 것을 p.15 에서 설명한다. (4)와 (3)의 쉬운 방향에 해당한다. Example 1.7.5 는 구간 (0, 1) 에서 밀도가 2ω 인 확률이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
측도와 측도공간, 유한 측도는 [[measure|측도와 측도공간]]의 것이고, $\mu$-거의 어디서나는 [[measure-zero-and-almost-everywhere|측도가 0 인 집합과 μ-거의 어디서나]]의 것이다. $0$ 이상인 함수의 적분은 [[integral-of-nonnegative-measurable-function|0 이상인 가측함수의 적분]], $\mu$-적분가능은 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 것이다. $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 아래에서 $(\Omega, \mathcal{F})$는 가측공간이고 $\mu$, $\nu$는 그 위의 측도이며, $[0, \infty]$ 값 함수는 [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 것이고 "가측"은 $\mathcal{F}$-가측을 뜻한다.

**절대연속.** $\mu(B) = 0$인 모든 $B \in \mathcal{F}$에서 $\nu(B) = 0$일 때 $\nu$가 $\mu$에 대하여 **절대연속**(absolutely continuous)이라 하고 $\nu \ll \mu$로 쓴다.

**분해.** 모든 값이 $0$ 이상인 가측인 실숫값 함수 $f$와 $\mu(N) = 0$인 $N \in \mathcal{F}$가 모든 $B \in \mathcal{F}$에서
$$
\nu(B) = \int_B f\,d\mu + \nu(B \cap N)
$$
를 만족할 때 쌍 $(f, N)$을 $\mu$에 대한 $\nu$의 **르베그 분해**(Lebesgue decomposition)라 한다. 특히 모든 $B \in \mathcal{F}$에서 $\nu(B) = \int_B f\,d\mu$이면 $f$를 $\mu$에 대한 $\nu$의 **밀도** 또는 **라돈–니코딤 도함수**라 한다.

다음이 성립한다. (1)–(5)에서 $\mu$와 $\nu$는 유한 측도이다.

1. (르베그 분해) $\mathcal{F}$의 원소의 열 $(C_k)$가 있어 $\mathcal{F} = \sigma(\{C_k : k \in \mathbb{N}\})$이면 $\mu$에 대한 $\nu$의 르베그 분해가 있다. 더 자세히, $(C_k)$, $\mu$, $\nu$로 르베그 분해 하나가 정해진다.
2. (유일성) $(f, N)$과 $(f', N')$이 $\mu$에 대한 $\nu$의 르베그 분해이면 $f$와 $f'$은 $\mu$-적분가능하고, $f = f'$이 $\mu$-거의 어디서나 성립하며 $\nu(N - N') = \nu(N' - N) = 0$이다.
3. (라돈–니코딤 정리) $(f, N)$이 $\mu$에 대한 $\nu$의 르베그 분해라 하자. 다음은 서로 같은 말이다.
   - (a) $\nu \ll \mu$이다.
   - (b) $\nu(N) = 0$이다.
   - (c) $f$는 $\mu$에 대한 $\nu$의 밀도이다.
   - (d) 모든 $\varepsilon > 0$에 대하여 $\delta > 0$이 있어, $\mu(B) < \delta$인 모든 $B \in \mathcal{F}$에서 $\nu(B) < \varepsilon$이다.
4. (밀도로 적분하기) $f$가 $\mu$에 대한 $\nu$의 밀도이면, 가측인 모든 $[0, \infty]$ 값 함수 $g$에서
   $$
   \int g\,d\nu = \int gf\,d\mu
   $$
   이다. 가측인 실숫값 함수 $g$가 $\nu$-적분가능인 것은 정확히 $gf$가 $\mu$-적분가능일 때이고, 이때에도 위의 등식이 성립한다.
5. (생성하는 열을 가정하지 않을 때) $c = \mu(\Omega) + \nu(\Omega) > 0$이고, [[probability-space|확률공간]] $(\Omega, \mathcal{F}, c^{-1}(\mu + \nu))$에서 $\mathcal{F}$ 위의 $c^{-1}\nu$의 밀도가 [[energy-criterion-for-a-density|밀도가 있을 조건과 에너지의 상한]]의 뜻으로 있으면, $\mu$에 대한 $\nu$의 르베그 분해가 있다. 특히 $\mathcal{F}$를 정렬할 수 있으면 그렇다.
6. (σ-유한) $\mathcal{F}$의 원소로 된 서로소인 집합열 $(E_i)$가 있어 $\bigcup_{i=1}^{\infty} E_i = \Omega$이고 모든 $i$에서 $\mu(E_i) < \infty$, $\nu(E_i) < \infty$라 하자. $\mathcal{F}$가 (1)과 같이 생성되면 르베그 분해가 있다. 두 르베그 분해 $(f, N)$, $(f', N')$에서는 $f = f'$이 $\mu$-거의 어디서나 성립하고, (3)의 (a), (b), (c)는 서로 같은 말이다.
:::

:::english
Let $(\Omega, \mathcal{F})$ be a measurable space and $\mu$, $\nu$ measures on it. We say that $\nu$ is **absolutely continuous** with respect to $\mu$, written $\nu \ll \mu$, if $\nu(B) = 0$ for every $B \in \mathcal{F}$ with $\mu(B) = 0$. A pair $(f, N)$ of a measurable function $f : \Omega \to [0, \infty)$ and a set $N \in \mathcal{F}$ with $\mu(N) = 0$ is a **Lebesgue decomposition** of $\nu$ with respect to $\mu$ if $\nu(B) = \int_B f\,d\mu + \nu(B \cap N)$ for all $B \in \mathcal{F}$. If $\nu(B) = \int_B f\,d\mu$ for all $B \in \mathcal{F}$, we call $f$ a **density** or **Radon–Nikodym derivative** of $\nu$ with respect to $\mu$. In (1)–(5) the measures $\mu$ and $\nu$ are finite.

1. If $\mathcal{F} = \sigma(\{C_k : k \in \mathbb{N}\})$ for a sequence $(C_k)$ in $\mathcal{F}$, then $\nu$ has a Lebesgue decomposition with respect to $\mu$; more precisely, $(C_k)$, $\mu$ and $\nu$ determine one.
2. If $(f, N)$ and $(f', N')$ are Lebesgue decompositions, then $f$ and $f'$ are $\mu$-integrable, $f = f'$ $\mu$-a.e., and $\nu(N - N') = \nu(N' - N) = 0$.
3. Let $(f, N)$ be a Lebesgue decomposition. The following are equivalent: (a) $\nu \ll \mu$; (b) $\nu(N) = 0$; (c) $f$ is a density of $\nu$ with respect to $\mu$; (d) for every $\varepsilon > 0$ there is $\delta > 0$ such that $\nu(B) < \varepsilon$ for all $B \in \mathcal{F}$ with $\mu(B) < \delta$.
4. If $f$ is a density of $\nu$ with respect to $\mu$, then $\int g\,d\nu = \int gf\,d\mu$ for every measurable $g : \Omega \to [0, \infty]$. A measurable real function $g$ is $\nu$-integrable exactly when $gf$ is $\mu$-integrable, and then the same equality holds.
5. Let $c = \mu(\Omega) + \nu(\Omega) > 0$. If on the probability space $(\Omega, \mathcal{F}, c^{-1}(\mu + \nu))$ the measure $c^{-1}\nu$ has a density on $\mathcal{F}$ in the sense of the energy criterion, then $\nu$ has a Lebesgue decomposition with respect to $\mu$. This is the case if $\mathcal{F}$ can be well-ordered.
6. Suppose there is a sequence $(E_i)$ of pairwise disjoint elements of $\mathcal{F}$ with union $\Omega$ and $\mu(E_i), \nu(E_i) < \infty$ for all $i$. If $\mathcal{F}$ is generated as in (1), a Lebesgue decomposition exists. For two Lebesgue decompositions $(f, N)$, $(f', N')$ we have $f = f'$ $\mu$-a.e., and (a), (b), (c) of (3) are equivalent.
:::

## 직관

같은 땅에 두 가지 것이 쌓여 있다고 합시다. 하나는 모래($\mu$)이고 하나는 소금($\nu$)입니다. 땅의 한 부분에 소금이 얼마나 있는지를 모래의 양으로 나타낼 수 있을까요? 모래가 있는 곳에서는 "모래 한 줌마다 소금이 몇 줌"이라는 비율 $f$를 적을 수 있습니다. 모래가 전혀 없는 곳 $N$에 쌓인 소금은 비율로 적을 수 없으므로 따로 셉니다. 르베그 분해는 모든 경우가 이 둘의 합이라는 말입니다.

모래가 없는 곳에는 소금도 없다는 것이 절대연속입니다. 그러면 따로 셀 것이 없어지고 비율 하나로 소금의 양이 모두 정해집니다.

비율을 바로 만들려고 하면 모래가 거의 없는 곳에서 수가 끝없이 커질 수 있습니다. 그래서 먼저 섞은 것 전체($\mu + \nu$) 가운데 소금의 비율 $h$를 구합니다. 이 수는 $0$과 $1$ 사이여서 [[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]로 만들 수 있습니다. 섞은 것의 $h$가 소금이면 나머지 $1 - h$가 모래이므로 모래 한 줌에 대한 소금은 $h/(1 - h)$입니다. $h = 1$인 곳이 모래가 없는 곳입니다.

## 증명

:::idea
$\mu + \nu$를 전체가 $1$이 되게 나눈 확률에서 $\nu$의 몫의 밀도 $h$를 구한다. $N = \{h = 1\}$로 두고, 나머지에서 $f = h/(1 - h)$로 둔다. 확인할 것은 $\int g(1 - h)\,d\nu = \int gh\,d\mu$라는 등식 하나이다.
:::

:::hint
$\nu(B) = \int_B h\,d\mu + \int_B h\,d\nu$에서 $\int_B (1 - h)\,d\nu$를 구하라. $B = N$이면 무엇이 나오는가?
:::

:::hint
(3)의 (d)에서는 $f$를 자연수 $k$에서 잘라 $\nu(B) \le k\,\mu(B) + \int_{\{f > k\}} f\,d\mu$로 어림하라.
:::

:::proof
**(1)과 (5)** $c = \mu(\Omega) + \nu(\Omega)$라 하자. $c = 0$이면 $f = 0$, $N = \emptyset$으로 둔다. $c > 0$이면 $P = c^{-1}(\mu + \nu)$는 [[measure-examples|측도의 예]]의 (5)에 의해 측도이고 $P(\Omega) = 1$이며, $c^{-1}\nu \le P$이다. 모든 값이 $0$ 이상 $1$ 이하인 가측함수 $h$로서 모든 $B \in \mathcal{F}$에서 $c^{-1}\nu(B) = \int_B h\,dP$인 것을 얻는다. (1)에서는 $(C_k)$가 주는 $c^{-1}\nu$의 밀도이고, 그것은 열로 생성된 σ-대수 위의 밀도의 (1)에 의해 이 조건을 만족한다. (5)에서는 주어진 밀도 $h_0$으로 $h = \min\{\max\{h_0, 0\}, 1\}$이라 둔다. 밀도가 있을 조건과 에너지의 상한의 (3)에 의해 $P$-거의 어디서나 $h = h_0$이기 때문이다. $\mathcal{F}$를 정렬할 수 있으면 같은 항목의 (4)에 의해 이런 밀도가 있다.

$E \in \mathcal{F}$이면 $\int \chi_E\,dP = c^{-1}\bigl(\int \chi_E\,d\mu + \int \chi_E\,d\nu\bigr)$이다. [[additivity-of-nonnegative-integral|0 이상인 함수의 적분의 덧셈]]에 의해 $0$ 이상인 단순함수에서도 그렇고, [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (6)과 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 가측인 모든 $[0, \infty]$ 값 함수에서 그렇다. 이것을 $h\chi_B$에 쓰면
$$
\nu(B) = \int_B h\,d\mu + \int_B h\,d\nu
$$
이다. 세 수는 실수이고 $\nu(B) = \int_B h\,d\nu + \int_B (1 - h)\,d\nu$이므로 $\int_B (1 - h)\,d\nu = \int_B h\,d\mu$이다. 같은 방식으로 단순함수와 단조 수렴을 거치면, 가측인 모든 $[0, \infty]$ 값 함수 $g$에서
$$
\int g\,(1 - h)\,d\nu = \int g\,h\,d\mu
$$
이다. $N = \{h = 1\}$로 두고 $g = \chi_N$을 넣으면 왼쪽은 $0$이고 오른쪽은 $\mu(N)$이므로 $\mu(N) = 0$이다. $\Omega - N$에서 $f = h/(1 - h)$, $N$에서 $f = 0$으로 두면 $f$는 $0$ 이상인 실숫값 가측함수이다. $B \in \mathcal{F}$이고 $g$가 $B - N$에서 $1/(1 - h)$, 그 밖에서 $0$이면
$$
\begin{aligned}
\nu(B - N) &= \int g\,(1 - h)\,d\nu \\
&= \int g\,h\,d\mu = \int_B f\,d\mu
\end{aligned}
$$
이다. $\nu(B) = \nu(B - N) + \nu(B \cap N)$이므로 $(f, N)$은 르베그 분해이다. $h$가 정해지면 $f$와 $N$은 식으로 정해진다.

**(2)** $\int f\,d\mu = \nu(\Omega - N)$은 유한하므로 $f$는 $\mu$-적분가능하고 $f'$도 그렇다. $M = N \cup N'$이라 하면 $\mu(M) = 0$이다. $B \in \mathcal{F}$이면 두 분해의 등식을 $B - M$에 써서
$$
\begin{aligned}
\int_B f\,d\mu &= \int_{B - M} f\,d\mu = \nu(B - M) \\
&= \int_{B - M} f'\,d\mu = \int_B f'\,d\mu
\end{aligned}
$$
를 얻는다. [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (7)의 (ii)에 의해 $f = f'$이 $\mu$-거의 어디서나 성립한다. 첫 분해의 등식에 $B = N' - N$을 넣으면 $\mu(B) = 0$이고 $B \cap N = \emptyset$이므로 $\nu(N' - N) = 0$이다. $\nu(N - N') = 0$도 같다.

**(3)** $\mu(N) = 0$이므로 (a)이면 (b)이다. (b)이면 모든 $B$에서 $\nu(B \cap N) = 0$이므로 (c)이다.

(c)이면 (d)임을 보이자. $f$는 $\mu$-적분가능하다. 함수 $f\chi_{\{f > k\}}$는 $f$ 이하이고 $k$가 커지면 점마다 $0$으로 수렴하므로 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해, $\varepsilon > 0$에 대하여 $\int f\chi_{\{f > k\}}\,d\mu < \varepsilon/2$인 자연수 $k$가 있다. $\delta = \varepsilon/(2k)$로 두면 $\mu(B) < \delta$일 때
$$
\begin{aligned}
\nu(B) &= \int_B f\,d\mu \\
&\le k\,\mu(B) + \int f\chi_{\{f > k\}}\,d\mu < \varepsilon
\end{aligned}
$$
이다. (d)이고 $\mu(B) = 0$이면 모든 $\varepsilon > 0$에서 $\nu(B) < \varepsilon$이므로 (a)이다.

**(4)** $g = \chi_B$이면 밀도의 정의이다. 단순함수와 단조 수렴을 거치면 모든 $[0, \infty]$ 값 함수에서 성립한다. $g$가 실숫값이면 $f \ge 0$이므로 $(gf)^{+} = g^{+}f$, $(gf)^{-} = g^{-}f$이다. μ-적분가능한 함수와 그 적분의 (1)에 의해 두 적분가능성이 같고, 차를 취하면 등식이 나온다.

**(6)** $i$마다 $B$에서의 값이 $\mu(B \cap E_i)$, $\nu(B \cap E_i)$인 측도 $\mu_i$, $\nu_i$는 유한하다. (1)이 정하는 분해를 $(f_i, N_i)$라 하자. $E_i$에서 $f = f_i$로 정하고 $N = \bigcup_{i=1}^{\infty} (N_i \cap E_i)$로 두면 $f$는 가측이고 $\mu(N) = \sum_{i=1}^{\infty} \mu_i(N_i) = 0$이다. $B \subseteq E_i$이면 $\nu(B) = \int_B f\,d\mu + \nu(B \cap N)$이고, 일반의 $B$에서는 $B \cap E_i$의 등식을 $i$에 대하여 더한다. 이때 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (2)에 의해 $B$에서의 값이 $\int_B f\,d\mu$인 함수가 측도라는 것을 쓴다.

$(f, N)$과 $(f', N')$이 분해이면 $(f\chi_{E_i}, N)$과 $(f'\chi_{E_i}, N')$은 $\mu_i$에 대한 $\nu_i$의 분해이므로 (2)에 의해 $E_i$에서 $\mu$-거의 어디서나 $f = f'$이다. 예외 집합 $\{f \ne f'\} \cap E_i$는 가측이고 가산 개이므로 전체에서도 그렇다. (a)이면 (b), (b)이면 (c)라는 증명은 그대로이고, (c)이고 $\mu(B) = 0$이면 $\nu(B) = \int_B f\,d\mu = 0$이므로 (a)이다.
:::

## 예시와 반례

:::example[점 세 개에서 분해하기]
$\Omega = \{1, 2, 3\}$에서 $\mu$의 값이 차례로 $\tfrac12, \tfrac12, 0$이고 $\nu$의 값이 $0, \tfrac14, \tfrac34$라 합시다. $\mu + \nu$의 값은 $\tfrac12, \tfrac34, \tfrac34$이므로 $h$의 값은 $0, \tfrac13, 1$입니다. 그러므로 $N = \{3\}$이고 $f$의 값은 $0, \tfrac12, 0$입니다. $\nu(\{2\}) = \tfrac12 \cdot \tfrac12$이 맞고, $\nu(\{3\}) = \tfrac34$은 밀도로 나타나지 않는 부분입니다.
:::

:::counterexample[전체가 무한이면 (3)의 (d)가 깨지는 경우]
$\Omega = \mathbb{N}$에서 $\mu(\{n\}) = 2^{-n}$이고 $\nu$가 셈측도라 합시다. $\mu(B) = 0$인 집합은 $\emptyset$뿐이므로 $\nu \ll \mu$이고, 밀도는 $f(n) = 2^n$입니다. 그러나 $\mu(\{n\})$은 얼마든지 작아지는데 $\nu(\{n\})$은 늘 $1$이므로 (d)가 성립하지 않습니다. $f$가 $\mu$-적분가능하지 않아서 큰 값을 잘라 낸 나머지가 작아지지 않습니다.
:::

:::counterexample[유한한 조각으로 덮을 수 없으면 (3)이 깨지는 경우]
$\Omega = \{p\}$에서 $\mu(\{p\}) = \infty$, $\nu(\{p\}) = 1$이라 합시다. $\mu(B) = 0$인 집합은 $\emptyset$뿐이므로 $\nu \ll \mu$입니다. 실숫값 함수 $f$에서 $\int f\,d\mu$는 $f(p) = 0$이면 $0$이고 $f(p) > 0$이면 $\infty$이므로 $1$이 될 수 없습니다. $N = \{p\}$로 두는 것도 $\mu(N) = \infty$라서 안 됩니다. 그래서 르베그 분해가 없습니다.
:::

## 확인 질문

:::check[$\mu$가 영측도이면 르베그 분해는 무엇인가?]
모든 집합에서 $\mu$의 값이 $0$이므로 $\mu + \nu = \nu$이고, $\nu(\Omega) > 0$이면 $\nu$-거의 어디서나 $h = 1$입니다. $N = \Omega$, $f = 0$으로 두면 분해가 됩니다. $f$는 무엇으로 두어도 $\int_B f\,d\mu = 0$입니다.
:::

:::check[$\nu \ll \mu$이고 $\mu \ll \nu$이면 두 밀도 사이에는 어떤 관계가 있는가?]
유한 측도이고 $f$가 $\mu$에 대한 $\nu$의 밀도, $g$가 $\nu$에 대한 $\mu$의 밀도라 합시다. (4)에 의해 $\mu(B) = \int_B g\,d\nu = \int_B gf\,d\mu$가 모든 $B$에서 성립합니다. 상수 $1$도 같은 등식을 만족하므로 $\mu$-거의 어디서나 $gf = 1$입니다.
:::
