---
title: 표준화한 합의 절댓값의 평균
title_en: Mean Absolute Value of the Standardized Sum
aliases: [평균 절대 편차의 극한, 절댓값의 기댓값의 수렴, mean absolute deviation, "𝔼|Sₙ − nμ|/(σ√n) → √(2/π)"]
kind: corollary
field: probability
msc: ["60F05"]
level: undergrad
summary: "Φ 로 분포수렴하는 확률변수의 둘째 적률이 모두 한 수 이하이면 절댓값의 기댓값은 √(2/π) 로 수렴한다. 따라서 분산이 있고 0 이 아닌 같은 분포의 합에서 합과 그 기댓값의 차의 절댓값의 평균을 σ√n 으로 나눈 것도 √(2/π) 로 수렴한다. 둘째 적률이 유계라는 가정을 빼면 거짓이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, square-root-exists, limit-of-sequence, archimedean-property, continuous-function, bounded-function, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, improper-integral-on-open-interval, properties-of-improper-integrals, standard-normal-density, gaussian-moments, cumulative-distribution-function, convergence-in-distribution, convergence-in-probability, perturbation-of-convergence-in-distribution, sums-of-random-signs, normal-mean-of-bounded-continuous-function, convergence-in-distribution-by-test-functions, central-limit-theorem]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "1. Introduction, Theorem 1 (p.1)"
    checked: original
    note: "(2)는 Theorem 1 과 같은 가정(같은 분포, 독립, 유한한 분산)에서 나오는 따름정리이다. 출처는 분포함수의 수렴까지만 다룬다. 증명은 이 사이트가 썼다."
  - ref: vershynin-berry-esseen
    loc: "Lemma 10.2 의 증명, 식 (10.5) (p.15)"
    checked: original
    note: "출처는 기댓값이 0 인 합에 대하여 'E|S_{n−1}|' 이 분산의 제곱근 이하임을 쓴다. 이 항목의 극한 √(2/π) 는 그 상한 1 보다 작다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
"자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수가 정해져 있다"는 말과 그 $\mathbb{E}_n$은 [[cumulative-distribution-function|누적분포함수]]의 것이고, $\Phi$로 분포수렴한다는 것은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이다. 확률변수 $X$의 $|X|$와 기댓값은 [[expectation|기댓값]]의 것이고, $\mathbb{E}(X^2) < \infty$이면 $|X|$의 기댓값이 있다([[variance|분산]]의 (1)의 (i)). $(T, \nu)$, $\mu$, $v$, $\sigma$, $S_n$은 [[central-limit-theorem|중심극한정리]]의 것이다.

1. (둘째 적률이 유계일 때) 자연수 $n$마다 이산 확률공간 $(\Omega_n, m_n)$과 그 위의 확률변수 $W_n$이 정해져 있고 $W_n$이 $\Phi$로 분포수렴한다고 하자. 실수 $R$가 있어 모든 자연수 $n$에서 $\mathbb{E}_n(W_n^2) \le R$이면
   $$
   \begin{aligned}
   \lim_{n \to \infty} \mathbb{E}_n(|W_n|) &= \int_{-\infty}^{\infty} |x|\,\varphi(x)\,dx \\
   &= \sqrt{\frac{2}{\pi}}
   \end{aligned}
   $$
   이다.
2. (같은 분포의 합) 중심극한정리의 가정 아래 $v > 0$이면
   $$
   \lim_{n \to \infty} \frac{\mathbb{E}_n(|S_n - n\mu|)}{\sigma\sqrt{n}} = \sqrt{\frac{2}{\pi}}
   $$
   이다.
:::

:::english
Statements of the form "for every natural number $n$ a discrete probability space $(\Omega_n, m_n)$ and random variables on it are given", with $\mathbb{E}_n$, are read as in the entry on distribution functions, and convergence in distribution to $\Phi$ is that of the entry on convergence in distribution. If $\mathbb{E}(X^2) < \infty$, then $|X|$ has an expectation. The objects $(T, \nu)$, $\mu$, $v$, $\sigma$, $S_n$ are those of the central limit theorem.

1. (Bounded second moments) For every natural number $n$ let a discrete probability space $(\Omega_n, m_n)$ and a random variable $W_n$ on it be given, and let $W_n$ converge in distribution to $\Phi$. If there is a real number $R$ with $\mathbb{E}_n(W_n^2) \le R$ for every natural number $n$, then
   $$
   \begin{aligned}
   \lim_{n \to \infty} \mathbb{E}_n(|W_n|) &= \int_{-\infty}^{\infty} |x|\,\varphi(x)\,dx \\
   &= \sqrt{\frac{2}{\pi}}.
   \end{aligned}
   $$
2. (Sums with a common distribution) Under the assumptions of the central limit theorem, if $v > 0$, then
   $$
   \lim_{n \to \infty} \frac{\mathbb{E}_n(|S_n - n\mu|)}{\sigma\sqrt{n}} = \sqrt{\frac{2}{\pi}}.
   $$
:::

## 직관

합 $S_n$이 기댓값에서 평균하여 얼마나 떨어져 있는지를 묻습니다. 제곱을 평균한 뒤 제곱근을 취하면 언제나 정확히 $\sigma\sqrt{n}$입니다. 절댓값을 그대로 평균하면 처음 분포에 따라 값이 다르지만, $n$이 커지면 $\sigma\sqrt{n}$의 약 $0.798$배로 모입니다.

$|x|$는 유계가 아니어서 [[convergence-in-distribution-by-test-functions|시험함수로 보는 분포수렴]]을 곧바로 쓸 수 없습니다. 그래서 높이 $A$에서 자른 $\min\{|x|, A\}$를 씁니다. 잘라 낸 몫은 $x^2/A$ 이하이므로, 둘째 적률이 모두 $R$ 이하이면 기댓값에서 $R/A$를 넘지 않습니다. 이 어림은 $n$에 상관없이 통합니다. 둘째 적률의 가정이 하는 일이 이것입니다.

## 증명

:::idea
$|x|$를 높이 $A$에서 자른 유계인 연속함수로 바꾼다. 바꾸면서 생기는 오차는 확률변수 쪽에서 $R/A$, 적분 쪽에서 $1/A$ 이하이다.
:::

:::hint
$|x| > A$이면 $|x| - A \le |x| \le x^2/A$입니다.
:::

:::proof
**1의 증명.** [[gaussian-moments|표준정규 밀도함수의 적률]]의 (5)에 의해 $\int_{-\infty}^{\infty} |x|\varphi(x)\,dx = 2/\sqrt{2\pi}$이고, $\bigl(2/\sqrt{2\pi}\bigr)^2 = 2/\pi$이므로 이것은 $\sqrt{2/\pi}$이다.

양의 실수 $A$에 대하여 $h_A(x) = \min\{|x|, A\}$로 정한 함수 $h_A : \mathbb{R} \to \mathbb{R}$를 생각하자. $0 \le h_A(x) \le A$이므로 유계이다. $0 \le s \le t$이면 $0 \le \min\{t, A\} - \min\{s, A\} \le t - s$이다. $t \le A$이면 가운데가 $t - s$이고, $s \le A < t$이면 $A - s$이며, $A < s$이면 $0$이기 때문이다. 따라서 모든 실수 $x$, $y$에서
$$
\begin{aligned}
|h_A(x) - h_A(y)| &\le \bigl||x| - |y|\bigr| \\
&\le |x - y|
\end{aligned}
$$
이고, $h_A$는 연속함수이다. 또 모든 실수 $x$에서
$$
0 \le |x| - h_A(x) \le \frac{x^2}{A}
$$
이다. $|x| \le A$이면 가운데가 $0$이고, $|x| > A$이면 $|x| - A \le |x| \le x^2/A$이다. 이것을 (가)라 하자.

(가)에 $W_n$을 넣고 기댓값을 취하면 [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (3)의 (ii)에 의해 모든 $n$에서
$$
\begin{aligned}
0 &\le \mathbb{E}_n(|W_n|) - \mathbb{E}_n(h_A(W_n)) \\
&\le \frac{R}{A}
\end{aligned}
$$
이다. (가)에 $\varphi(x) > 0$을 곱하고 적분하면 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)과 표준정규 밀도함수의 적률의 (3)에 의해
$$
\begin{aligned}
0 &\le \int_{-\infty}^{\infty} |x|\varphi(x)\,dx - \int h_A\,\varphi \\
&\le \frac{1}{A}\int_{-\infty}^{\infty} x^2\varphi(x)\,dx = \frac{1}{A}
\end{aligned}
$$
이다.

$R \ge \mathbb{E}_1(W_1^2) \ge 0$이다. 양의 실수 $\varepsilon$이 주어졌다고 하고 $A = 2(R + 1)/\varepsilon$으로 둔다. 시험함수로 보는 분포수렴의 (1)의 (ii)에 의해 자연수 $N$이 있어, $N$ 이상인 모든 $n$에서 $\bigl|\mathbb{E}_n(h_A(W_n)) - \int h_A\,\varphi\bigr| < \varepsilon/2$이다. 그런 $n$에서
$$
\begin{aligned}
&\Bigl|\mathbb{E}_n(|W_n|) - \int_{-\infty}^{\infty} |x|\varphi(x)\,dx\Bigr| \\
&\quad < \frac{R}{A} + \frac{\varepsilon}{2} + \frac{1}{A} = \varepsilon
\end{aligned}
$$
이다.

**2의 증명.** $W_n = (S_n - n\mu)/(\sigma\sqrt{n})$으로 둔다. 중심극한정리의 (1)에 의해 $W_n$은 $\Phi$로 분포수렴한다. $\mathbb{E}_n(S_n) = n\mu$이고 $\operatorname{Var}_n(S_n) = nv = (\sigma\sqrt{n})^2$이므로 $\mathbb{E}_n(W_n^2) = 1$이다. (1)을 $R = 1$에 쓰고, $\mathbb{E}_n(|W_n|) = \mathbb{E}_n(|S_n - n\mu|)/(\sigma\sqrt{n})$임을 쓴다.
:::

## 예시와 반례

:::example[공정한 부호의 합이 0 에서 떨어진 거리]
$T_n$이 서로 독립인 공정한 부호 $n$개의 합이면 $\mu = 0$, $\sigma = 1$입니다. $\mathbb{E}_n(|T_n|)/\sqrt{n}$은 $n = 1$에서 $1$, $n = 2$에서 $1/\sqrt{2}$로 약 $0.707$, $n = 10$에서 약 $0.778$, $n = 100$에서 약 $0.796$이고, 극한 $\sqrt{2/\pi}$는 약 $0.798$입니다. 왼쪽이나 오른쪽으로 한 걸음씩 $100$번 걸으면 출발한 곳에서 평균하여 여덟 걸음쯤 떨어져 있습니다.
:::

:::counterexample[드물게 3n 을 더해 둘째 적률이 커지는 열]
자연수 $n$마다 하나의 이산 확률공간 위에 $W_n = T_n/\sqrt{n}$($T_n$은 서로 독립인 공정한 부호 $n$개의 합)과, 확률 $1/n$로 $3n$이고 나머지에서 $0$인 확률변수 $D_n$이 있다고 합시다. $D_n$은 $0$으로 확률수렴하므로 [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (1)에 의해 $W_n + D_n$도 $\Phi$로 분포수렴합니다. 그런데 $\mathbb{E}_n(|D_n|) = 3$이고 $\mathbb{E}_n(|W_n|) \le \frac12\bigl(1 + \mathbb{E}_n(W_n^2)\bigr) = 1$이므로
$$
\mathbb{E}_n(|W_n + D_n|) \ge 3 - 1 = 2
$$
입니다. $\sqrt{2/\pi} < 1$이므로 (1)의 결론이 깨집니다. $\mathbb{E}_n(D_n^2) = 9n$이어서 둘째 적률은 유계가 아닙니다.
:::

## 확인 질문

:::check[(1)에서 둘째 적률의 상한 R 가 커지면 극한이 커지는가?]
아닙니다. 극한은 언제나 $\sqrt{2/\pi}$입니다. $R$는 자르는 높이 $A$를 얼마로 잡아야 하는지에만 쓰이고, 결론의 값에는 나타나지 않습니다.
:::

:::check[같은 방법으로 𝔼ₙ(Wₙ²) → 1 도 얻을 수 있는가?]
둘째 적률의 유계만으로는 안 됩니다. $x^2$을 높이 $A$에서 잘라 낸 몫을 $R/A$ 꼴로 누르려면 더 높은 적률이 유계여야 합니다. 위의 반례에서 $3n$ 대신 $\sqrt{n}$을 쓰면 $\mathbb{E}_n(D_n^2) = 1$이어서 둘째 적률은 유계이고, $W_n$과 $D_n$이 독립이면 $\mathbb{E}_n((W_n + D_n)^2) = 2$입니다($\mathbb{E}_n(W_n) = 0$). $W_n + D_n$은 $\Phi$로 분포수렴하지만 둘째 적률은 $1$로 가지 않습니다.
:::
