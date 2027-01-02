---
title: 분포함수의 약한 수렴
title_en: "Weak Convergence of Distribution Functions"
aliases: ["분포수렴(일반 확률공간)", "약하게 수렴하는 분포함수의 열", "슬러츠키의 정리(일반 확률공간)", "연속함수와 분포수렴", "weak convergence of distribution functions", "convergence in distribution", "convergence in law", "Slutsky's theorem", "continuous mapping theorem"]
kind: definition
field: probability
msc: ["60F05", "60E05", "60B10"]
level: grad
summary: "극한의 연속점에서만 값의 수렴을 요구하는 분포함수의 약한 수렴과, 서로 다른 확률공간 위의 확률변수의 분포수렴을 정의한다. 유계 연속함수의 평균으로 쓴 동치, 극한이 연속일 때의 고른 수렴, 확률수렴과의 관계를 증명한다."
requires: [distribution-function-and-stieltjes-mean, law-of-a-random-variable, probability-space, convergence-in-distribution, limit-of-sequence, limit-is-unique, continuous-function, intermediate-value-theorem, maximum-of-finite-set, subsequence]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "Definition 3.3.7 (p.41), Definition 3.4.1 (p.42)"
    checked: original
    note: "약한 수렴의 정의는 출처 Definition 3.3.7 과 같고, 확률변수의 분포수렴을 분포함수의 수렴으로 정하는 것도 출처 Definition 3.4.1 과 같다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 9절 Definition 9.1 (p.55–56), Remark 9.2 (p.56), Proposition 9.4, 9.5 (p.57–58), Consequences (p.58), Proposition 9.6 (p.58–59), Theorem 9.12 (p.60)"
    checked: original
    note: "출처는 유계 연속함수의 적분의 수렴을 정의로 쓴다. (2)의 (a)와 (b)의 동치가 두 정의를 잇는다. 출처는 실숫값일 때 분포수렴이 분포함수의 수렴과 같다는 것을 'One can show that' 이라며 증명 없이 적고(p.58), 그 자리에는 극한이 연속인 점이라는 조건이 적혀 있지 않다. 콤팩트 집합 밖에서 0인 연속함수만 보아도 된다는 것은 출처 Remark 9.2 의 (iv)와 Proposition 9.6 에 있다. 출처는 확률수렴이 분포수렴을 낳는다는 것(Proposition 9.4)을 거의 확실히 수렴하는 부분수열로 보이고, 이 항목은 분포함수의 부등식으로 보인다. 상수로의 수렴은 출처 Theorem 9.12 에 있다."
  - ref: guney-theory-of-statistics
    loc: "6.1절 Definition 6.1, Remark 6.2 (p.42), 6.2절 Lemma 6.5 (p.43), 6.4절 Proposition 6.15, Theorem 6.16 (p.47), Theorem 6.17 (p.48)"
    checked: original
    note: "정의가 같다. Lemma 6.5 는 (2)의 (a)와 (b)의 동치이고, 연속점으로 만든 격자와 사다리꼴 함수를 쓰는 길도 같다. Proposition 6.15 는 (5)이며 분포함수의 부등식을 쓴다. Theorem 6.16 은 (6)보다 넓은 슬러츠키의 정리로, 출처는 두 변수의 특성함수로 증명한다. Theorem 6.17 은 불연속점의 확률이 0 인 함수까지 다루며, 연속함수인 경우가 (7)이다. 상수 1/n 의 열로 연속점이라는 조건을 설명하는 것은 첫 예시와 같은 대상이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/ConvergenceInDistribution.lean:128, 138, 178, 331"
    checked: original
    note: "극한의 분포가 하나라는 것(128행), 연속함수를 씌워도 분포수렴한다는 것(138행), 확률수렴하면 분포수렴한다는 것(178행), 상수로 확률수렴하는 열을 함께 연속함수에 넣는 슬러츠키의 정리(331행)이다. 출처는 위상공간의 값을 갖는 확률변수를 다루고, 이 항목은 실숫값 확률변수를 분포함수로 다룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수와 $F_X$, 같은 분포를 갖는다는 것은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, $I_F(f)$는 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]의 것이다. 확률변수와 확률수렴은 [[probability-space|확률공간과 확률변수]]의 것이다. 아래에서 $F$, $G$, $F_n$은 분포함수이다.

**약한 수렴.** $F$가 연속인 모든 점 $x$에서 수열 $(F_n(x))$가 $F(x)$로 수렴할 때 $(F_n)$이 $F$로 **약하게 수렴한다**(converges weakly)고 한다.

**분포수렴.** 자연수 $n$마다 확률공간 $(\Omega_n, \mathcal{F}_n, P_n)$과 그 위의 확률변수 $X_n$이 주어져 있다고 하자. 확률공간은 $n$마다 달라도 된다. $(F_{X_n})$이 $F$로 약하게 수렴할 때 $(X_n)$이 $F$로 **분포수렴한다**(converges in distribution)고 한다. $X$가 어떤 확률공간 위의 확률변수이고 $F = F_X$이면 $X$로 분포수렴한다고도 한다. 어떤 자연수 이상인 $n$에서만 $F_n$이나 $X_n$이 주어져 있어도 같은 말을 쓴다.

다음이 성립한다. (5)–(7)에서 $X_n$은 위와 같고, 같은 $n$의 확률변수들은 같은 확률공간 위에 있다.

1. (기본 성질)
   - (i) $(F_n)$이 $F$로도 $G$로도 약하게 수렴하면 $F = G$이다. $(F_n)$이 $F$로 약하게 수렴하면 그 모든 부분수열도 $F$로 약하게 수렴한다.
   - (ii) 모든 $(\Omega_n, \mathcal{F}_n, P_n)$이 이산 확률공간이고 $F$가 연속이면, $(X_n)$이 $F$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 뜻과 같다.
2. (평균으로 쓴 판정) 다음은 서로 같은 말이다.
   - (a) $(F_n)$이 $F$로 약하게 수렴한다.
   - (b) 모든 유계 연속함수 $f$에서 $(I_{F_n}(f))$가 $I_F(f)$로 수렴한다.
   - (c) 어떤 유계인 구간 밖에서 $0$인 모든 연속함수 $f$에서 $(I_{F_n}(f))$가 $I_F(f)$로 수렴한다.
3. (극한이 연속이면 고른 수렴) $(F_n)$이 $F$로 약하게 수렴하고 $F$가 연속함수이면, 모든 $\varepsilon > 0$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 모든 실수 $x$에서 $|F_n(x) - F(x)| \le \varepsilon$이다.
4. (먼 곳의 무게) $(F_n)$이 $F$로 약하게 수렴하면, 모든 $\varepsilon > 0$에 대하여 $K > 0$이 있어 모든 $n$에서
   $$
   F_n(-K) + 1 - F_n(K) \le \varepsilon
   $$
   이다.
5. (확률수렴) 모든 $X_n$과 $X$가 한 확률공간 위에 있다고 하자.
   - (i) $(X_n)$이 $X$로 확률수렴하면 $X$로 분포수렴한다.
   - (ii) $X$가 값이 $c$인 상수이면, $(X_n)$이 $X$로 분포수렴하는 것은 정확히 확률수렴할 때이다.
6. (작은 변화) $(X_n)$이 $F$로 분포수렴한다고 하자.
   - (i) 모든 $\delta > 0$에서 $(P_n(|X_n - Y_n| > \delta))$가 $0$으로 수렴하면 $(Y_n)$도 $F$로 분포수렴한다.
   - (ii) 실수열 $(a_n)$이 $1$로, $(b_n)$이 $0$으로 수렴하면 $(a_nX_n + b_n)$도 $F$로 분포수렴한다.
7. (연속함수) $X$가 어떤 확률공간 위의 확률변수이고 $(X_n)$이 $X$로 분포수렴하며 $h : \mathbb{R} \to \mathbb{R}$가 연속이면, $(h(X_n))$은 $h(X)$로 분포수렴한다.
:::

:::english
Let $F$, $G$, $F_n$ be distribution functions. The sequence $(F_n)$ **converges weakly** to $F$ if $(F_n(x))$ converges to $F(x)$ at every point $x$ where $F$ is continuous. Suppose that for each natural number $n$ a random variable $X_n$ on a probability space $(\Omega_n, \mathcal{F}_n, P_n)$ is given; the spaces may depend on $n$. The sequence $(X_n)$ **converges in distribution** to $F$ if $(F_{X_n})$ converges weakly to $F$; if $F = F_X$ for a random variable $X$ on some probability space, it is also said to converge in distribution to $X$. The same words are used when $F_n$ or $X_n$ is given only for all $n$ from some natural number on. In (5)–(7) random variables with the same $n$ live on the same space.

1. (i) If $(F_n)$ converges weakly to $F$ and to $G$, then $F = G$. If $(F_n)$ converges weakly to $F$, so does every subsequence. (ii) If all the spaces are discrete probability spaces and $F$ is continuous, convergence in distribution to $F$ agrees with the notion defined for discrete probability spaces.
2. The following are equivalent: (a) $(F_n)$ converges weakly to $F$; (b) $(I_{F_n}(f))$ converges to $I_F(f)$ for every bounded continuous $f$; (c) the same for every continuous $f$ that is $0$ outside some bounded interval.
3. If $(F_n)$ converges weakly to $F$ and $F$ is continuous, then for every $\varepsilon > 0$ there is $N$ with $|F_n(x) - F(x)| \le \varepsilon$ for all $n \ge N$ and all real $x$.
4. If $(F_n)$ converges weakly to $F$, then for every $\varepsilon > 0$ there is $K > 0$ with $F_n(-K) + 1 - F_n(K) \le \varepsilon$ for all $n$.
5. Let all $X_n$ and $X$ live on one probability space. (i) If $(X_n)$ converges to $X$ in probability, it converges to $X$ in distribution. (ii) If $X$ is the constant $c$, then $(X_n)$ converges to $X$ in distribution if and only if it converges in probability.
6. Let $(X_n)$ converge in distribution to $F$. (i) If $(P_n(|X_n - Y_n| > \delta))$ converges to $0$ for every $\delta > 0$, then $(Y_n)$ converges in distribution to $F$. (ii) If real sequences $(a_n)$ and $(b_n)$ converge to $1$ and $0$, then $(a_nX_n + b_n)$ converges in distribution to $F$.
7. If $X$ is a random variable on some probability space, $(X_n)$ converges in distribution to $X$ and $h : \mathbb{R} \to \mathbb{R}$ is continuous, then $(h(X_n))$ converges in distribution to $h(X)$.
:::

## 직관

무게 $1$을 모두 점 $1/n$에 놓은 분포는 $n$이 커지면 무게를 $0$에 놓은 분포로 다가간다고 말하고 싶습니다. 그런데 $0$에서의 값을 보면 $F_n(0) = 0$이고 $F(0) = 1$이어서 값이 수렴하지 않습니다. 무게가 $0$의 오른쪽에서 다가오기 때문에 생긴 일이고, 어긋나는 곳은 $F$가 뛰는 점 하나뿐입니다. 그래서 $F$가 뛰는 점은 묻지 않습니다. 앞 항목에서 보았듯이 뛰지 않는 점은 어느 구간에나 있으므로 이것으로도 극한이 하나로 정해집니다.

(2)는 같은 일을 평균으로 말합니다. 연속함수는 무게가 조금 옮겨 가도 값이 조금만 변하므로, 뛰는 점을 따로 빼지 않아도 됩니다.

분포수렴은 확률변수의 값이 아니라 분포만 봅니다. 그래서 $X_n$들이 서로 다른 확률공간에 있어도 되고, $X_n$의 값이 $X$의 값과 가까울 필요도 없습니다. 극한이 상수일 때에는 분포가 한 점에 모인다는 말이 곧 값이 그 점에 가깝다는 말이어서 확률수렴과 같아집니다.

이 약한 수렴은 [[convergence-in-distribution|연속인 극한으로의 분포수렴]]을 일반 확률공간과 아무 분포함수로 넓힌 것입니다. 힐베르트 공간에서 쓰는 "약한 수렴"은 벡터의 열에 관한 다른 말입니다.

## 증명

:::idea
(a)에서 (b)로 갈 때에는 격자점을 모두 $F$의 연속점으로 잡는다. 그러면 격자 위의 유한 합이 항마다 수렴한다. (c)에서 (a)로 갈 때에는 $F(x)$를 위와 아래에서 두 사다리꼴 함수의 평균으로 가둔다. 전체 무게가 $1$이므로 위에서 막는 일은 $x$의 오른쪽에 있는 무게를 아래에서 막는 일로 바꿀 수 있다.
:::

:::hint
(c)에서 (a)로 갈 때 $F_n(x)$를 아래에서 막으려면 $[-A, x - \delta]$에서 $1$이고 $x$ 이상에서 $0$인 함수를 쓰라.
:::

:::hint
(6)의 (i)에서는 $Y_n \le x$이면 $X_n \le x + \delta$이거나 $|X_n - Y_n| > \delta$라는 것을 쓰라.
:::

:::proof
"평균 항목"은 [[distribution-function-and-stieltjes-mean|분포함수와 그에 대한 평균]]이다. 그 (1)의 (iii)에 의해 어느 구간에나 유한 개의 분포함수가 모두 연속인 점이 있다. 이것을 "연속점 고르기"라 한다.

**(1)** (i) $x$가 실수이고 $\varepsilon > 0$이면, $F$와 $G$가 오른쪽에서 연속이므로 $x$의 오른쪽에 $F$와 $G$가 모두 연속이고 $F(y) \le F(x) + \varepsilon$, $G(y) \le G(x) + \varepsilon$인 $y$가 있다. $F(y) = G(y)$이므로([[limit-is-unique|극한의 유일성]]) $F(x) \le G(x) + \varepsilon$이고 $G(x) \le F(x) + \varepsilon$이다. 부분수열은 같은 점에서 같은 극한으로 수렴한다.

(ii) $F$가 연속이면 모든 점이 연속점이고, 이산 확률공간에서 $F_{X_n}$은 누적분포함수이다.

**(2)** (a)이면 (b)이다. $|f| \le M$이고 $\varepsilon > 0$이라 하자. 연속점 고르기로 $F(a) + 1 - F(b) < \varepsilon$인 $F$의 연속점 $a < b$를 잡는다. 평균 항목의 (2)의 (iii)의 $\delta$를 $[a, b]$와 $\varepsilon$에 대하여 잡고, 길이가 $\delta/3$보다 작은 같은 길이의 조각들로 $[a, b]$를 나눈 뒤 안쪽의 나눗점을 그 오른쪽 조각 안에 있는 $F$의 연속점으로 바꾼다. 새 간격은 모두 $\delta$보다 작다. 이 격자 $s_0 < \dots < s_r$에서
$$
\begin{aligned}
&\Sigma(F) = \sum_{i=1}^{r} f(s_i) \\
&\qquad \cdot \bigl(F(s_i) - F(s_{i-1})\bigr)
\end{aligned}
$$
이라 하자. 격자점이 모두 $F$의 연속점이므로 $\Sigma(F_n)$은 $\Sigma(F)$로, $F_n(a) + 1 - F_n(b)$는 $F(a) + 1 - F(b)$로 수렴한다. 따라서 충분히 큰 모든 $n$에서 $F_n(a) + 1 - F_n(b) < \varepsilon$이고 $|\Sigma(F_n) - \Sigma(F)| < \varepsilon$이며, 평균 항목의 (2)의 (ii)에 의해
$$
\begin{aligned}
&|I_{F_n}(f) - I_F(f)| \\
&\quad \le 2(\varepsilon + M\varepsilon) + \varepsilon
\end{aligned}
$$
이다.

(b)이면 (c)이다. 어떤 유계인 구간 밖에서 $0$인 연속함수는 유계이다.

(c)이면 (a)이다. $F$가 $x$에서 연속이고 $\varepsilon > 0$이라 하자. $F(x - \delta) \ge F(x) - \varepsilon$이고 $F(x + \delta) \le F(x) + \varepsilon$인 $\delta > 0$과, $-A < x - \delta$, $x + \delta < A$이고 $F(-A) \le \varepsilon$, $1 - F(A) \le \varepsilon$인 $A$를 잡는다. $f$를 $[-A, x - \delta]$에서 $1$, $-A - 1$ 이하와 $x$ 이상에서 $0$이고 그 사이에서 일차식인 연속함수라 하면 평균 항목의 (4)의 (ii)에 의해
$$
\begin{aligned}
&I_{F_n}(f) \le F_n(x), \\
&I_F(f) \ge F(x - \delta) - F(-A) \\
&\qquad \ge F(x) - 2\varepsilon
\end{aligned}
$$
이다. $(I_{F_n}(f))$가 $I_F(f)$로 수렴하므로 충분히 큰 모든 $n$에서 $F_n(x) \ge F(x) - 3\varepsilon$이다. $g$를 $[x + \delta, A]$에서 $1$, $x$ 이하와 $A + 1$ 이상에서 $0$이고 그 사이에서 일차식인 연속함수라 하면 같은 방법으로
$$
\begin{aligned}
&I_{F_n}(g) \le 1 - F_n(x), \\
&I_F(g) \ge F(A) - F(x + \delta) \\
&\qquad \ge 1 - F(x) - 2\varepsilon
\end{aligned}
$$
이므로 충분히 큰 모든 $n$에서 $F_n(x) \le F(x) + 3\varepsilon$이다.

**(3)** $2/k \le \varepsilon$인 자연수 $k \ge 2$를 잡는다. $F$는 연속이고 양 끝의 극한이 $0$과 $1$이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 $1 \le i < k$마다 $F(x_i) = i/k$인 $x_i$가 있고, $x_1 < \dots < x_{k-1}$이다. $N$을 $n \ge N$이면 모든 $i$에서 $|F_n(x_i) - F(x_i)| \le 1/k$이도록 잡는다. $x_i \le x \le x_{i+1}$이면
$$
\begin{aligned}
&F_n(x) \le F_n(x_{i+1}) \\
&\quad \le F(x_{i+1}) + \tfrac{1}{k} \\
&\quad = F(x_i) + \tfrac{2}{k} \le F(x) + \tfrac{2}{k}
\end{aligned}
$$
이고, 같은 방법으로 $F_n(x) \ge F(x) - 2/k$이다. $x < x_1$이면 $0 \le F_n(x) \le F_n(x_1) \le 2/k$이고 $0 \le F(x) \le 1/k$이며, $x > x_{k-1}$이면 $1 - F_n(x) \le 2/k$이고 $1 - F(x) \le 1/k$이다.

**(4)** 연속점 고르기로 $F(a) + 1 - F(b) < \varepsilon$인 $F$의 연속점 $a < b$를 잡으면, 어떤 $N$ 이상인 모든 $n$에서 $F_n(a) + 1 - F_n(b) \le \varepsilon$이다. $n < N$인 유한 개의 $n$마다 $F_n(-K_n) + 1 - F_n(K_n) \le \varepsilon$인 $K_n > 0$이 있다. $K$를 $|a|$, $|b|$, $1$과 이 $K_n$들의 최댓값으로 두면 $F_n$이 단조증가이므로 모든 $n$에서 성립한다.

**(6)** (i) $F$가 $x$에서 연속이고 $\varepsilon > 0$이라 하자. 연속점 고르기로 $\delta_1$, $\delta_2 > 0$을 $x - \delta_1$과 $x + \delta_2$가 $F$의 연속점이고 $F(x - \delta_1) \ge F(x) - \varepsilon$, $F(x + \delta_2) \le F(x) + \varepsilon$이 되게 잡는다. $Y_n \le x$이면 $X_n \le x + \delta_2$이거나 $|X_n - Y_n| > \delta_2$이고, $X_n \le x - \delta_1$이면 $Y_n \le x$이거나 $|X_n - Y_n| > \delta_1$이므로
$$
\begin{aligned}
&F_{Y_n}(x) \le F_{X_n}(x + \delta_2) \\
&\qquad + P_n(|X_n - Y_n| > \delta_2), \\
&F_{Y_n}(x) \ge F_{X_n}(x - \delta_1) \\
&\qquad - P_n(|X_n - Y_n| > \delta_1)
\end{aligned}
$$
이다. 오른쪽은 각각 $F(x + \delta_2) \le F(x) + \varepsilon$과 $F(x - \delta_1) \ge F(x) - \varepsilon$으로 수렴한다. 따라서 충분히 큰 모든 $n$에서 $|F_{Y_n}(x) - F(x)| \le 2\varepsilon$이다.

(ii) $Y_n = a_nX_n + b_n$이라 하자. $\delta > 0$과 $\varepsilon > 0$에 대하여 (4)로 모든 $n$에서 $P_n(|X_n| > K) \le F_{X_n}(-K) + 1 - F_{X_n}(K) \le \varepsilon$인 $K$를 잡는다. $|a_n - 1|K + |b_n| \le \delta$이면 $|X_n| \le K$에서 $|X_n - Y_n| \le \delta$이므로 $P_n(|X_n - Y_n| > \delta) \le \varepsilon$이다. (i)을 쓴다.

**(5)** (i) 모든 항이 $X$인 열은 $X$로 분포수렴하므로 (6)의 (i)이다.

(ii) $F_X$는 $c$가 아닌 모든 점에서 연속이고 $c$의 왼쪽에서 $0$, 오른쪽에서 $1$이다. $(X_n)$이 $X$로 분포수렴하면
$$
\begin{aligned}
&P(|X_n - c| > \varepsilon) \\
&\quad \le F_{X_n}(c - \varepsilon) \\
&\qquad + 1 - F_{X_n}(c + \varepsilon)
\end{aligned}
$$
의 오른쪽이 $0$으로 수렴한다. 거꾸로는 (i)이다.

**(7)** $f$가 유계 연속함수이면 $f \circ h$도 그렇다. 평균 항목의 (5)의 (i)과 (2)에 의해 $I_{F_{h(X_n)}}(f) = \mathbb{E}_n(f(h(X_n))) = I_{F_{X_n}}(f \circ h)$는 $I_{F_X}(f \circ h) = I_{F_{h(X)}}(f)$로 수렴한다. 여기서 $\mathbb{E}_n$은 $P_n$에 대한 기댓값이다. (2)를 다시 쓴다.
:::

## 예시와 반례

:::example[한 점에 놓인 무게의 이동]
$(c_n)$이 $c$로 수렴하는 실수열이고 $X_n = c_n$이 상수 확률변수라 합시다. $I_{F_{X_n}}(f) = f(c_n)$이 $f(c)$로 수렴하므로 (2)에 의해 상수 $c$로 분포수렴합니다. $c_n = c + 1/n$이면 $F_{X_n}(c) = 0$인데 극한의 분포함수는 $c$에서 $1$입니다. $c$는 극한이 불연속인 점이므로 정의에 어긋나지 않습니다.
:::

:::example[고르게 놓인 $n$개의 점]
$n$째 확률공간이 $\{1, \dots, n\}$이고 모든 점의 확률이 $1/n$이며 $X_n(k) = k/n$이라 합시다. $0 \le x < 1$이면 $F_{X_n}(x)$는 $nx$ 이하인 자연수의 개수를 $n$으로 나눈 것이므로 $x$와의 차가 $1/n$ 이하입니다. 따라서 $(X_n)$은 $[0, 1]$에서 $F(x) = x$이고 그 왼쪽과 오른쪽에서 $0$과 $1$인 분포함수로 분포수렴합니다. $F$가 연속이므로 수렴은 (3)대로 고르고, 이 경우 차는 어디서나 $1/n$ 이하입니다.
:::

:::counterexample[분포수렴하지만 확률수렴하지 않는 열]
$P(X = 1) = P(X = -1) = 1/2$이고 홀수 $n$에서 $X_n = X$, 짝수 $n$에서 $X_n = -X$라 합시다. $X$와 $-X$는 같은 분포를 가지므로 $(X_n)$은 $X$로 분포수렴합니다. 그러나 짝수 $n$에서 $|X_n - X| = 2$이므로 $X$로 확률수렴하지 않습니다. 상수가 아닌 극한에서는 (5)의 (ii)가 성립하지 않을 수 있습니다.
:::

:::counterexample[분포수렴하지만 기댓값이 수렴하지 않는 열]
$X_n$이 확률 $1/n$로 $n$, 확률 $1 - 1/n$로 $0$이라 합시다. $x < 0$이면 $F_{X_n}(x) = 0$이고, $x \ge 0$이면 $F_{X_n}(x) \ge 1 - 1/n$이므로 $0$으로 분포수렴합니다. 그런데 모든 $n$에서 $\mathbb{E}_n(X_n) = 1$입니다. $x$에서의 값이 $x$인 함수는 유계가 아니어서 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[(5)의 (i)에서 극한이 확률변수가 아니라 분포함수로만 주어졌다면 확률수렴을 말할 수 있는가?]
없습니다. 확률수렴은 $|X_n - X|$의 확률로 정해지므로 모든 $X_n$과 같은 확률공간 위의 확률변수 $X$가 있어야 합니다. 분포수렴에는 극한의 분포함수만 있으면 됩니다.
:::

:::check[(6)의 (ii)에서 $(a_n)$이 $1$이 아니라 $0$으로 수렴하면 어떻게 되는가?]
$(a_nX_n + b_n)$은 상수 $0$으로 분포수렴합니다. 증명에서 본 대로 $|X_n| \le K$일 확률이 모든 $n$에서 $1 - \varepsilon$ 이상이고, 그때 $|a_nX_n + b_n| \le |a_n|K + |b_n|$이 $0$으로 가기 때문입니다.
:::
