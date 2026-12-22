---
title: 시험함수로 보는 분포수렴
title_en: Convergence in Distribution by Test Functions
aliases: [시험함수에 의한 분포수렴의 판정, 분포수렴과 기댓값의 수렴, convergence in distribution via test functions, portmanteau lemma for the normal limit]
kind: theorem
field: probability
msc: ["60F05"]
level: undergrad
summary: "자연수 n 마다 확률변수 Wₙ 이 있을 때, Wₙ 이 Φ 로 분포수렴하는 것은 정확히 모든 유계인 연속함수 h 에서 𝔼h(Wₙ) 이 ∫h(x)φ(x)dx 로 수렴할 때이다. 시험함수만 보아도, 매끄럽게 한 지시함수만 보아도 같다. 따라서 Φ 로 분포수렴하는 확률변수의 열과 시험함수의 기댓값의 차가 0 으로 가는 열은 Φ 로 분포수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, finite-sum-of-reals, linearity-and-order-of-finite-sums, limit-of-sequence, limit-of-sum-and-product, tail-of-a-sequence, bounded-function, continuous-function, differentiable-implies-continuous, limit-at-infinity, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, linearity-of-expectation, standard-normal-cumulative-function, normal-cumulative-function-values, cumulative-distribution-function, convergence-in-distribution, sums-of-random-signs, uniform-convergence-of-distribution-functions, convergence-in-distribution-examples, normal-mean-of-bounded-continuous-function, smoothed-indicator-function]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, Lemma 2 와 그 증명 (p.2–3)"
    checked: original
    note: "출처의 Lemma 2 는 (1)의 (iii) ⇒ (i) 의 방향이다. 가정은 f 와 처음 세 도함수가 유계인 모든 세 번 미분가능한 f 에서 E[f(Sₙ)] 이 E[f(Z)] 로 수렴한다는 것이고, Z 는 표준정규 밀도를 갖는 연속 확률변수이다. 이 항목은 E[f(Z)] 자리에 적분 ∫fφ 를 둔다. 증명의 두 함수 f, F 로 끼우는 방법은 같고, 출처가 연속성으로 잡는 η 를 여기서는 δ/(2√(2π)) 의 어림으로 정한다. 출처는 Lemma 2 를 'a variant of one direction of the portmanteau theorem' 이라 하고 반대 방향은 적지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $P_n$, $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. $\int h\varphi$는 [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 것이고, 시험함수와 $h_{a,\delta}$는 [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 것이다. 유계인 연속함수 $h : \mathbb{R} \to \mathbb{R}$와 확률변수 $W$에 대하여 $h(W)$는 유계이므로 기댓값이 있다([[linearity-of-expectation|기댓값의 선형성]]의 (4)).

자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$이 정해져 있다고 하자.

1. (분포수렴의 판정) 다음 네 조건은 서로 같다.
   - (i) $W_n$이 $\Phi$로 분포수렴한다.
   - (ii) 모든 유계인 연속함수 $h : \mathbb{R} \to \mathbb{R}$에서 $n$번째 항이 $\mathbb{E}_n(h(W_n))$인 수열이 $\int h\varphi$로 수렴한다.
   - (iii) 모든 시험함수 $h$에서 $n$번째 항이 $\mathbb{E}_n(h(W_n))$인 수열이 $\int h\varphi$로 수렴한다.
   - (iv) 모든 실수 $a$와 모든 양의 실수 $\delta$에서 $n$번째 항이 $\mathbb{E}_n(h_{a,\delta}(W_n))$인 수열이 $\int h_{a,\delta}\,\varphi$로 수렴한다.
2. (다른 열과 견주기) 자연수 $n$마다 이산 확률공간 $(\Omega'_n, m'_n)$과 그 위의 확률변수 $W'_n$이 정해져 있고, 그 기댓값을 $\mathbb{E}'_n$으로 쓰자. $W'_n$이 $\Phi$로 분포수렴하고, 모든 시험함수 $h$에서 $n$번째 항이
   $$
   \mathbb{E}_n(h(W_n)) - \mathbb{E}'_n(h(W'_n))
   $$
   인 수열이 $0$으로 수렴하면, $W_n$도 $\Phi$로 분포수렴한다. $W_n$과 $W'_n$은 서로 다른 확률공간 위에 있어도 된다.
:::

:::english
Statements of the form "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $P_n$ and $\mathbb{E}_n$, are read as in the entry on distribution functions, and convergence in distribution to $\Phi$ is that of the entry on convergence in distribution. The number $\int h\varphi$ is the mean of $h$ against the standard normal density, and test functions and $h_{a,\delta}$ are those of the entry on the smoothed indicator function. For a bounded continuous $h : \mathbb{R} \to \mathbb{R}$ and a random variable $W$, the random variable $h(W)$ is bounded and so has an expectation.

Let a discrete probability space $(\Omega_n, m_n)$ and a random variable $W_n$ on it be given for every natural number $n$.

1. (Criterion) The following four conditions are equivalent.
   - (i) $W_n$ converges in distribution to $\Phi$.
   - (ii) For every bounded continuous $h : \mathbb{R} \to \mathbb{R}$, the sequence with $n$th term $\mathbb{E}_n(h(W_n))$ converges to $\int h\varphi$.
   - (iii) For every test function $h$, the sequence with $n$th term $\mathbb{E}_n(h(W_n))$ converges to $\int h\varphi$.
   - (iv) For every real $a$ and every positive real $\delta$, the sequence with $n$th term $\mathbb{E}_n(h_{a,\delta}(W_n))$ converges to $\int h_{a,\delta}\,\varphi$.
2. (Comparison with another sequence) For every natural number $n$ let a discrete probability space $(\Omega'_n, m'_n)$ with expectation $\mathbb{E}'_n$ and a random variable $W'_n$ on it be given. If $W'_n$ converges in distribution to $\Phi$ and, for every test function $h$, the sequence with $n$th term
   $$
   \mathbb{E}_n(h(W_n)) - \mathbb{E}'_n(h(W'_n))
   $$
   converges to $0$, then $W_n$ also converges in distribution to $\Phi$. The random variables $W_n$ and $W'_n$ may live on different probability spaces.
:::

## 직관

확률 $P_n(W_n \le t)$는 뛰는 함수에 $W_n$을 넣은 것의 기댓값입니다. 이 정리는 뛰는 함수 대신 매끄러운 함수의 기댓값만 살펴도 분포수렴을 알 수 있다고 말합니다. 매끄러운 함수에는 테일러 정리를 쓸 수 있으므로, 합의 기댓값을 계산하는 쪽에서 큰 이득입니다.

매끄러운 쪽에서 확률로 돌아올 때는 뛰는 함수를 위아래에서 두 비탈 $h_{t-\delta,\delta}$와 $h_{t,\delta}$로 끼웁니다. 두 비탈의 극한 $\int h\varphi$가 모두 $\Phi(t)$에 가까운 것이 핵심이고, 이것은 $\Phi$가 뛰지 않기 때문입니다. $\delta$를 먼저 정하고 그다음 $n$을 키우는 순서가 중요합니다. $\delta$를 줄이면 도함수의 상한이 커지므로 둘을 한꺼번에 움직이면 안 됩니다.

반대 방향은 $h$를 계단으로 어림합니다. $[-A, A]$ 안에서 $h$는 짧은 조각마다 거의 상수이고, 바깥에서는 $W_n$이 있을 확률이 작습니다. 계단의 기댓값은 누적분포함수의 값 유한 개로 적히므로 분포수렴을 쓸 수 있습니다. $h$가 유계라는 가정은 바깥의 몫을 누르는 데 쓰입니다.

(2)는 극한 $\int h\varphi$를 계산하지 않고도 쓰는 꼴입니다. 극한을 이미 아는 열 $W'_n$ 하나만 있으면, 그 열과 기댓값이 점점 가까워지는 다른 열도 같은 극한을 갖습니다.

## 증명

:::idea
(i) ⇒ (ii) ⇒ (iii) ⇒ (iv) ⇒ (i)의 차례로 보인다. 첫째는 격자로 만든 계단함수의 기댓값과 견주고, 넷째는 두 비탈로 끼운다. (2)는 (iii)을 두 열에 쓴다.
:::

:::hint
(i) ⇒ (ii)에서 격자의 점이 몇 개이든 하나의 $N$이 통하게 하려면 [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]을 쓰세요.
:::

:::hint
(iv) ⇒ (i)에서 $\int h_{t,\delta}\,\varphi$와 $\Phi(t)$의 차는 $\delta/(2\sqrt{2\pi})$ 이하입니다. $\delta$를 $\varepsilon$으로 잡으면 충분합니다.
:::

:::proof
$W_n$의 누적분포함수를 $F_n$으로 쓴다. 어떤 자연수 $K$ 이상인 $n$에서만 $W_n$이 정해져 있을 때에도 [[cumulative-distribution-function|누적분포함수]]의 약속대로 읽으면 아래 증명은 그대로 성립한다.

**1의 증명.** **(i) ⇒ (ii).** $h$를 유계인 연속함수, $M$을 모든 $x$에서 $|h(x)| \le M$인 $0$ 이상인 실수라 하고, 양의 실수 $\varepsilon$이 주어졌다고 하자. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $1 - \Phi(A) \le \varepsilon$인 양의 실수 $A$가 있다. [[normal-mean-of-bounded-continuous-function|표준정규 밀도로 잰 평균]]의 (4)의 (ii)에 의해 자연수 $r$와 실수 $-A = s_0 < s_1 < \cdots < s_r = A$가 있어, $s_{i-1} \le x \le s_i$이면 $|h(x) - h(s_i)| \le \varepsilon$이다. 같은 (4)의 (i)에 의해
$$
D = \sum_{i=1}^{r} h(s_i)\bigl(\Phi(s_i) - \Phi(s_{i-1})\bigr)
$$
로 두면 $\bigl|\int h\varphi - D\bigr| \le \varepsilon + 2M\varepsilon$이다.

$n$을 자연수라 하고
$$
\begin{aligned}
D_n &= \sum_{i=1}^{r} h(s_i) \\
&\qquad \cdot \bigl(F_n(s_i) - F_n(s_{i-1})\bigr)
\end{aligned}
$$
로 두자. $E_i = \{s_{i-1} < W_n \le s_i\}$, $E_0 = \{W_n \le -A\} \cup \{W_n > A\}$로 쓰면 $\Omega_n$의 각 원소는 $E_0, E_1, \dots, E_r$ 가운데 정확히 하나에 든다. 누적분포함수의 (2)에 의해 $P_n(E_i) = F_n(s_i) - F_n(s_{i-1})$이므로, [[expectation|기댓값]]의 (4)와 [[linearity-of-expectation|기댓값의 선형성]]의 (2), (5)의 (ii)에 의해 $D_n$은 확률변수 $\sum_{i=1}^{r} h(s_i)\chi_{E_i}$의 기댓값이다. $E_i$($i \ge 1$)에서 $h(W_n)$과 이 확률변수의 차는 $\varepsilon$ 이하이고, $E_0$에서는 이 확률변수가 $0$이므로 차가 $M$ 이하이다. 곧 모든 결과에서
$$
\begin{aligned}
&\Bigl|h(W_n) - \sum_{i=1}^{r} h(s_i)\chi_{E_i}\Bigr| \\
&\quad \le \varepsilon + M\chi_{E_0}
\end{aligned}
$$
이다. 기댓값의 선형성의 (4)에 의해
$$
\begin{aligned}
&|\mathbb{E}_n(h(W_n)) - D_n| \\
&\quad \le \varepsilon + M\bigl(F_n(-A) \\
&\qquad\qquad + 1 - F_n(A)\bigr)
\end{aligned}
$$
이다.

이제 분포수렴을 쓴다. [[uniform-convergence-of-distribution-functions|분포수렴과 고른 수렴]]의 (1)에 의해 자연수 $N$이 있어, $N$ 이상인 모든 $n$과 모든 실수 $t$에서 $|F_n(t) - \Phi(t)| \le \varepsilon/r$이다. 그런 $n$에서 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (1), (3), (5)에 의해
$$
|D_n - D| \le r \cdot M \cdot \frac{2\varepsilon}{r} = 2M\varepsilon
$$
이고, 표준정규 누적함수의 (3)에 의해 $\Phi(-A) = 1 - \Phi(A) \le \varepsilon$이므로
$$
\begin{aligned}
&F_n(-A) + 1 - F_n(A) \\
&\quad \le 2\varepsilon + \frac{2\varepsilon}{r} \le 4\varepsilon
\end{aligned}
$$
이다. 세 어림을 [[triangle-inequality|삼각부등식]]으로 더하면 $N$ 이상인 모든 $n$에서
$$
\begin{aligned}
&\Bigl|\mathbb{E}_n(h(W_n)) - \int h\varphi\Bigr| \\
&\le (\varepsilon + 4M\varepsilon) + 2M\varepsilon \\
&\quad + (\varepsilon + 2M\varepsilon) \\
&= (2 + 8M)\,\varepsilon
\end{aligned}
$$
이다. $M$은 $\varepsilon$에 따라 달라지지 않으므로, $\varepsilon$ 자리에 $\varepsilon/(3 + 8M)$을 넣으면 수렴의 정의가 된다.

**(ii) ⇒ (iii).** 시험함수는 유계이고, 미분가능하므로 [[differentiable-implies-continuous|연속]]이다(그 항목의 (2)).

**(iii) ⇒ (iv).** [[smoothed-indicator-function|매끄럽게 한 반직선의 지시함수]]의 (1)에 의해 $h_{a,\delta}$는 시험함수이다.

**(iv) ⇒ (i).** 실수 $t$와 양의 실수 $\varepsilon$이 주어졌다고 하고 $\delta = \varepsilon$으로 둔다. [[normal-cumulative-function-values|표준정규 누적함수의 값 어림]]의 (1)에 의해 $1/\sqrt{2\pi} < 1$이므로 $\delta/(2\sqrt{2\pi}) < \varepsilon/2$이다. (iv)를 $h_{t,\delta}$와 $h_{t-\delta,\delta}$에 쓰면, 자연수 $N$이 있어 $N$ 이상인 모든 $n$에서 두 기댓값이 각각의 극한과 $\varepsilon/2$보다 적게 다르다. 매끄럽게 한 반직선의 지시함수의 (2)와 (3)에 의해 그런 $n$에서
$$
\begin{aligned}
F_n(t) &\le \mathbb{E}_n(h_{t,\delta}(W_n)) \\
&< \int h_{t,\delta}\,\varphi + \frac{\varepsilon}{2} \\
&< \Phi(t) + \varepsilon, \\
F_n(t) &\ge \mathbb{E}_n(h_{t-\delta,\delta}(W_n)) \\
&> \int h_{t-\delta,\delta}\,\varphi - \frac{\varepsilon}{2} \\
&> \Phi(t) - \varepsilon
\end{aligned}
$$
이다. 따라서 $F_n(t)$의 수열은 $\Phi(t)$로 수렴한다. $t$는 아무 실수였으므로 $W_n$은 $\Phi$로 분포수렴한다.

**2의 증명.** $h$를 시험함수라 하자. (1)을 $W'_n$에 쓰면 $\mathbb{E}'_n(h(W'_n))$의 수열은 $\int h\varphi$로 수렴한다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (1)에 의해, 이것과 $0$으로 수렴하는 차를 더한 $\mathbb{E}_n(h(W_n))$의 수열도 $\int h\varphi$로 수렴한다. $h$는 아무 시험함수였으므로 $W_n$이 (1)의 (iii)을 만족하고, (1)에 의해 $\Phi$로 분포수렴한다.
:::

## 예시와 반례

:::example[공정한 부호의 합과 1/(1 + x²)]
$T_m$이 서로 독립인 공정한 부호 $m$개의 합이면 [[sums-of-random-signs|공정한 부호의 합]]의 (3)에 의해 $T_m/\sqrt{m}$은 $\Phi$로 분포수렴합니다. $h(x) = 1/(1 + x^2)$은 유계인 연속함수이므로 (1)에 의해
$$
\lim_{m \to \infty} \mathbb{E}_m\Bigl(\frac{m}{m + T_m^2}\Bigr) = \int h\varphi
$$
입니다. 왼쪽은 이항계수로 적히는 유한 합이고 오른쪽은 적분입니다. 수치로는 $m = 10$일 때 약 $0.6511$, $m = 1000$일 때 약 $0.6556$이고 적분은 약 $0.6557$입니다.
:::

:::counterexample[유계가 아닌 h(x) = x 와 드물게 큰 값]
$h(x) = x$는 유계가 아닙니다. [[convergence-in-distribution-examples|분포수렴의 예]]의 (4)에 의해, $W_n$이 $\Phi$로 분포수렴하고 기댓값이 모두 $0$일 때 확률 $1/n$로 값이 $n$인 $D_n$을 더하면, $W_n + D_n$도 $\Phi$로 분포수렴하지만 기댓값은 모두 $1$입니다. $\int_{-\infty}^{\infty} x\varphi(x)\,dx = 0$이므로 (ii)의 결론이 $h(x) = x$에서는 깨집니다. 유계라는 가정을 뺄 수 없습니다.
:::

:::counterexample[제곱이 유리수인 점만 고르는 h 와 부호의 합]
$x^2$이 유리수이면 $h(x) = 1$, 아니면 $h(x) = 0$이라 합시다. $h$는 유계이지만 연속이 아닙니다. $T_m$은 정수값이므로 $T_m/\sqrt{m}$의 제곱 $T_m^2/m$은 언제나 유리수이고, 모든 $m$에서 $\mathbb{E}_m(h(T_m/\sqrt{m})) = 1$입니다. 그런데 어떤 구간에도 $h$의 값이 $1$인 점과 $0$인 점이 모두 있어서 $h\varphi$는 $[0, 1]$에서 리만 적분가능하지 않고, $\int h\varphi$는 정해지지도 않습니다. $h$가 유계라는 것만으로는 (ii)의 결론을 말할 수조차 없습니다.
:::

## 확인 질문

:::check[(iv) ⇒ (i) 에서 δ 를 n 과 함께 1/n 으로 줄이면 왜 안 되는가?]
(iv)는 $\delta$를 하나 정했을 때 $n$이 커지면 기댓값이 수렴한다고만 말합니다. 얼마나 큰 $n$이 필요한지는 $\delta$에 따라 다를 수 있습니다. $\delta = 1/n$으로 두면 $n$마다 다른 함수의 기댓값을 보게 되어 (iv)가 아무 말도 하지 않습니다. 그래서 $\delta$를 먼저 고정하고, 남는 어긋남 $\delta/(2\sqrt{2\pi})$을 $\varepsilon/2$ 안에 넣은 다음 $n$을 키웁니다.
:::

:::check[(2)에서 W′ₙ 이 Φ 로 분포수렴한다는 가정을 빼면 무엇이 남는가?]
시험함수의 기댓값의 차가 $0$으로 간다는 것만으로는 어느 쪽도 수렴한다고 말할 수 없습니다. 예를 들어 $W_n$과 $W'_n$이 모두 값이 $n$인 상수이면 차는 언제나 $0$이지만, [[convergence-in-distribution-examples|분포수렴의 예]]의 (3)에 의해 둘 다 어느 연속인 누적분포함수로도 분포수렴하지 않습니다.
:::
