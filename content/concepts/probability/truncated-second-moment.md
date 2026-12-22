---
title: 큰 값의 둘째 적률은 작다
title_en: The Second Moment over Large Values is Small
aliases: [자른 둘째 적률, 꼬리의 둘째 적률, truncated second moment, tail of the second moment]
kind: lemma
field: probability
msc: ["60E05"]
level: undergrad
summary: "0 이상인 함수 g 에서 𝔼(g(X)) 가 유한하면, |X| > c 인 곳만 센 기댓값은 c 를 키울 때 얼마든지 작아진다. 그 값은 X 의 분포만으로 정해진다. 특히 X 의 분산이 있으면 𝔼(X²χ_{|X| > c}) 가, 기댓값이 있으면 𝔼(|X|χ_{|X| > c}) 가 그렇다. 얼마나 큰 c 가 필요한지는 X 의 분포에 따라 다르다."
requires: [set, subset, set-operations, function, finite-set, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, archimedean-property, upper-bound-and-supremum, maximum-of-finite-set, image-of-finite-set, adding-or-removing-an-element, sequence, limit-of-sequence, sequence-diverges-to-infinity, indicator-function, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, properties-of-probability, random-variable-and-its-distribution, expectation, expectation-from-distribution, linearity-of-expectation, variance]
proof: full
sources:
  - ref: chin-clt-individual-swapping
    loc: "2. Proof of Theorem 1, 정리 1 의 증명의 식 (3), (4)와 그 뒤 (p.3–4); 3. The Lindeberg–Feller CLT, Theorem 3 의 가정 (p.4)"
    checked: original
    note: "출처는 사건 A 위에서만 센 기댓값을 E[R; A] 로 쓰고(p.3), 식 (4)의 오른쪽 (M/n)E[X_i²; |X_i| > δ√n] 이 'If n is large enough, then the last display is less than ε/2n' 이라고 까닭을 따로 적지 않고 말한다(p.4). 이 항목의 (5)가 그 까닭이다. Theorem 3 은 같은 꼴의 양을 더한 것이 0 으로 수렴한다는 것을 가정으로 둔다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "6.1절 Expected Value of Discrete Random Variables, Example 6.3 (p.227)"
    checked: original
    note: "값 2ⁿ 을 확률 1/2ⁿ 으로 갖는 확률변수에 기댓값이 없다는 예이다. 예 '셋째 적률은 무한하지만 둘째 적률은 유한한 분포' 와 반례 '기댓값은 유한하고 둘째 적률은 무한한 분포' 는 확률을 7/8ᵏ 과 3/4ᵏ 으로 바꾸어 어느 적률부터 무한한지를 옮긴 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 분포를 따른다, 같은 분포를 갖는다, 지시확률변수 $\chi_E$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $0$ 이상인 확률변수의 기댓값은 $[0, \infty]$의 원소로서 언제나 있고([[expectation|기댓값]]), 분산이 있다는 것은 [[variance|분산과 표준편차]]의 것이다. $(\Omega, m)$을 이산 확률공간, $X$를 그 위의 확률변수라 하고, $\{|X| > c\} = \{\omega \in \Omega : |X(\omega)| > c\}$, $\{|X| \le c\} = \{\omega \in \Omega : |X(\omega)| \le c\}$로 쓴다. $g : \mathbb{R} \to \mathbb{R}$가 모든 실수 $x$에서 $0 \le g(x)$인 함수이고 $\mathbb{E}(g(X)) < \infty$라 하자. 실수 $c$에 대하여
$$
\tau_g(c) = \mathbb{E}\bigl(g(X)\,\chi_{\{|X| > c\}}\bigr)
$$
로 쓴다(이 항목 안에서만 쓰는 이름이다). 다음이 성립한다. 아래에서 $c$, $c'$은 실수이다.

1. (기본 성질)
   - (i) $\tau_g(c)$는 $0$ 이상인 실수이고
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(g(X)\,\chi_{\{|X| \le c\}}\bigr) + \tau_g(c) \\
     &\quad = \mathbb{E}(g(X))
     \end{aligned}
     $$
     이다. $c \le c'$이면 $\tau_g(c') \le \tau_g(c)$이다.
   - (ii) $(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $X$가 $(T, \nu)$를 따르면, $T_c = \{t \in T : |t| > c\}$로 두어
     $$
     \tau_g(c) = \sum_{t \in T_c} g(t)\,\nu(t)
     $$
     이다. 따라서 $X$와 같은 분포를 갖는 확률변수의 $\tau_g(c)$는 $X$의 것과 같다.
2. (큰 값의 기여는 작다) 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $c_0$이 있어, $c_0 \le c$인 모든 실수 $c$에서 $\tau_g(c) < \varepsilon$이다.
3. (둘째 적률) $X$의 분산이 있으면, 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $c_0$이 있어 $c_0 \le c$인 모든 실수 $c$에서 $\mathbb{E}(X^2\chi_{\{|X| > c\}}) < \varepsilon$이다.
4. (첫째 적률) $X$의 기댓값이 있으면, 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $c_0$이 있어 $c_0 \le c$인 모든 실수 $c$에서 $\mathbb{E}(|X|\chi_{\{|X| > c\}}) < \varepsilon$이다.
5. (수열의 꼴) 실수의 수열 $(c_n)$이 $\infty$로 발산하면 $n$번째 항이 $\tau_g(c_n)$인 수열은 $0$으로 수렴한다. 특히 $\delta$가 양의 실수이고 $X$의 분산이 있으면, $n$번째 항이 $\mathbb{E}(X^2\chi_{\{|X| > \delta\sqrt{n}\}})$인 수열은 $0$으로 수렴한다.
6. (유계인 확률변수) 실수 $M$이 $P(|X| \le M) = 1$을 만족하면, $M \le c$인 모든 실수 $c$에서 $\tau_g(c) = 0$이다.
:::

:::english
Discrete probability spaces are those of the entry on discrete probability spaces; random variables, following a distribution, having the same distribution, and indicator random variables $\chi_E$ are those of the entry on random variables and their distributions. The expectation of a random variable $\ge 0$ always exists as an element of $[0, \infty]$ (the entry on expectation), and having a variance is that of the entry on variance. Let $(\Omega, m)$ be a discrete probability space and $X$ a random variable on it, and write $\{|X| > c\} = \{\omega \in \Omega : |X(\omega)| > c\}$ and $\{|X| \le c\} = \{\omega \in \Omega : |X(\omega)| \le c\}$. Let $g : \mathbb{R} \to \mathbb{R}$ be a function with $0 \le g(x)$ for every real $x$, and suppose $\mathbb{E}(g(X)) < \infty$. For a real number $c$ write
$$
\tau_g(c) = \mathbb{E}\bigl(g(X)\,\chi_{\{|X| > c\}}\bigr)
$$
(a name used only in this entry). The following hold, where $c$, $c'$ are real numbers.

1. (Basic properties)
   - (i) $\tau_g(c)$ is a real number $\ge 0$ and
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(g(X)\,\chi_{\{|X| \le c\}}\bigr) + \tau_g(c) \\
     &\quad = \mathbb{E}(g(X)).
     \end{aligned}
     $$
     If $c \le c'$, then $\tau_g(c') \le \tau_g(c)$.
   - (ii) If $(T, \nu)$ is a discrete probability space with $T \subseteq \mathbb{R}$ and $X$ follows $(T, \nu)$, then with $T_c = \{t \in T : |t| > c\}$,
     $$
     \tau_g(c) = \sum_{t \in T_c} g(t)\,\nu(t).
     $$
     Hence a random variable with the same distribution as $X$ has the same $\tau_g(c)$ as $X$.
2. (Large values contribute little) For every positive real number $\varepsilon$ there is a positive real number $c_0$ such that $\tau_g(c) < \varepsilon$ for every real $c$ with $c_0 \le c$.
3. (Second moment) If $X$ has a variance, then for every positive real number $\varepsilon$ there is a positive real number $c_0$ such that $\mathbb{E}(X^2\chi_{\{|X| > c\}}) < \varepsilon$ for every real $c$ with $c_0 \le c$.
4. (First moment) If $X$ has an expectation, then for every positive real number $\varepsilon$ there is a positive real number $c_0$ such that $\mathbb{E}(|X|\chi_{\{|X| > c\}}) < \varepsilon$ for every real $c$ with $c_0 \le c$.
5. (Sequence form) If a sequence $(c_n)$ of real numbers diverges to $\infty$, then the sequence with $n$th term $\tau_g(c_n)$ converges to $0$. In particular, if $\delta$ is a positive real number and $X$ has a variance, then the sequence with $n$th term $\mathbb{E}(X^2\chi_{\{|X| > \delta\sqrt{n}\}})$ converges to $0$.
6. (Bounded random variables) If a real number $M$ satisfies $P(|X| \le M) = 1$, then $\tau_g(c) = 0$ for every real $c$ with $M \le c$.
:::

## 직관

$\mathbb{E}(X^2)$은 $X$의 값 $x$마다 $x^2$에 확률을 곱해 모두 더한 것입니다. 더한 값이 유한하면 유한 개의 값만 더해도 전체에 얼마든지 가까워집니다. 그 유한 개의 값은 모두 어떤 $c_0$ 이하의 크기이므로, 크기가 $c_0$보다 큰 값들의 몫은 남은 작은 양 안에 들어갑니다. 이것이 (2)의 증명의 핵심입니다. $g(x)$가 $x$와 함께 커지는지, $X$의 값이 어떤 차례로 놓여 있는지는 쓰이지 않습니다.

(3)은 합 $X_1 + \cdots + X_n$을 $\sqrt{n}$으로 나누어 볼 때 쓰입니다. $|X_i|$가 $\delta\sqrt{n}$보다 큰 드문 경우는 확률이 작을 뿐 아니라, 제곱을 곱해 평균을 내도 작습니다. (5)가 그 말입니다. 다만 얼마나 큰 $n$부터 작은지는 $X$의 분포가 정합니다. 둘째 적률이 같아도 분포가 다르면 필요한 $c_0$은 얼마든지 커질 수 있습니다(아래 둘째 반례).

## 증명

:::idea
기댓값을 $X$의 값에 관한 합으로 쓰고, 그 합이 유한 부분합들의 상한이라는 것을 쓴다. 전체와의 차가 $\varepsilon$보다 작은 유한 부분합을 하나 잡고, 거기 든 값들의 크기의 최댓값을 $c_0$으로 삼는다.
:::

:::hint
$c$가 유한집합 $K$의 모든 원소의 절댓값 이상이면, $K$와 $\{x : |x| > c\}$는 만나지 않습니다. 두 집합 위의 합을 더한 것은 전체를 넘지 않습니다.
:::

:::proof
**1의 증명.** (i) 모든 $\omega$에서 $0 \le g(X(\omega))\,\chi_{\{|X| > c\}}(\omega) \le g(X(\omega))$이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (ii)에 의해 $0 \le \tau_g(c) \le \mathbb{E}(g(X)) < \infty$이다. $\{|X| \le c\}$는 $\{|X| > c\}$의 여집합이므로 모든 $\omega$에서 두 지시함수의 합은 $1$이고, 기댓값의 선형성의 (1)에 의해 등식을 얻는다. $c \le c'$이면 $\{|X| > c'\} \subseteq \{|X| > c\}$이므로 $g(X)\,\chi_{\{|X| > c'\}} \le g(X)\,\chi_{\{|X| > c\}}$이고, 다시 (3)의 (ii)에 의해 $\tau_g(c') \le \tau_g(c)$이다.

(ii) $|x| > c$이면 $\psi(x) = g(x)$, $|x| \le c$이면 $\psi(x) = 0$으로 정한 $\psi : \mathbb{R} \to \mathbb{R}$는 $0$ 이상이고 $\psi(X) = g(X)\,\chi_{\{|X| > c\}}$이다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (i)에 의해 $\tau_g(c) = \sum_{t \in T} \psi(t)\,\nu(t)$이다. $t \in T - T_c$이면 항이 $0$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)에 의해 이 합은 $T_c$ 위의 합이고, 거기서 $\psi(t) = g(t)$이다. 같은 분포를 갖는 확률변수도 $(X(\Omega), m_X)$를 따르므로([[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (i)과 (5)의 (ii)) 끝 문장이 나온다.

**2의 증명.** $A = \mathbb{E}(g(X))$로 두고 양의 실수 $\varepsilon$을 잡는다. $A < \varepsilon$이면 (1)의 (i)에 의해 모든 $c$에서 $\tau_g(c) \le A < \varepsilon$이므로 $c_0 = 1$로 둔다.

$\varepsilon \le A$라 하자. 분포로 구하는 기댓값의 (1)에 의해 $A = \sum_{x \in X(\Omega)} g(x)\,m_X(x)$이다. $0 \le A - \varepsilon < A$이므로 집합 위의 $0$ 이상인 항의 합의 (2)의 (iv)에 의해 $X(\Omega)$의 유한 부분집합 $K$가 있어
$$
A - \varepsilon < \sum_{x \in K} g(x)\,m_X(x)
$$
이다. $\{|x| : x \in K\} \cup \{1\}$은 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set]]의 (1)에 의해 최댓값을 갖는다. 이 최댓값을 $c_0$이라 하면 $1 \le c_0$이고 $K$의 모든 원소 $x$에서 $|x| \le c_0$이다.

$c_0 \le c$라 하고 $D = \{x \in X(\Omega) : |x| > c\}$로 두자. $K$의 원소는 크기가 $c$ 이하이므로 $K \cap D = \emptyset$이다. (1)의 (ii)를 $(T, \nu) = (X(\Omega), m_X)$에 쓰면 $\tau_g(c) = \sum_{x \in D} g(x)\,m_X(x)$이고, 집합 위의 $0$ 이상인 항의 합의 (6)과 (3)에 의해
$$
\begin{aligned}
&\sum_{x \in K} g(x)\,m_X(x) + \tau_g(c) \\
&\quad = \sum_{x \in K \cup D} g(x)\,m_X(x) \le A
\end{aligned}
$$
이다. 따라서 $\tau_g(c) \le A - \sum_{x \in K} g(x)\,m_X(x) < \varepsilon$이다.

**3의 증명.** 분산이 있다는 것은 $\mathbb{E}(X^2) < \infty$라는 말이므로 (2)를 $g(x) = x^2$에 쓴다.

**4의 증명.** 기댓값이 있다는 것은 $\mathbb{E}(|X|) < \infty$라는 말이므로 (2)를 $g(x) = |x|$에 쓴다.

**5의 증명.** 양의 실수 $\varepsilon$에 대하여 (2)의 $c_0$을 잡는다. $(c_n)$이 $\infty$로 발산하므로 자연수 $N$이 있어 $N \le n$인 모든 자연수 $n$에서 $c_0 < c_n$이고, 그때 $0 \le \tau_g(c_n) < \varepsilon$이다. $c_n = \delta\sqrt{n}$인 수열은 $\infty$로 발산한다. 실제로 $K$가 실수이면 $K' = \max\{K, 0\}$으로 두고 [[archimedean-property|아르키메데스 성질]]로 $(K'/\delta)^2 < N$인 자연수 $N$을 잡는다. $N \le n$이면 $K'^2 < \delta^2n = (\delta\sqrt{n})^2$이므로 [[power-of-a-real-number|거듭제곱]]의 (6)의 (iii)에 의해 $K \le K' < \delta\sqrt{n}$이다. $g(x) = x^2$으로 두면 끝 문장이 나온다.

**6의 증명.** $M \le c$이면 $\{|X| > c\} \subseteq \{|X| > M\}$이고 뒤의 사건의 확률은 $1 - P(|X| \le M) = 0$이다. $g(X)\,\chi_{\{|X| > c\}}$가 양수인 사건은 $\{|X| > c\}$의 부분집합이므로 그 확률도 $0$이고, [[expectation|기댓값]]의 (1)의 (ii)에 의해 $\tau_g(c) = 0$이다.
:::

## 예시와 반례

:::example[셋째 적률은 무한하지만 둘째 적률은 유한한 분포]
확률변수 $X$가 자연수 $k$마다 값 $2^k$을 확률 $7/8^k$으로 갖는다고 합시다. $\sum_{k=1}^{\infty} 7/8^k = 1$이므로 이런 분포가 있습니다. $\mathbb{E}(X^2)$은 $4^k \cdot 7/8^k = 7/2^k$을 모두 더한 $7$이고, $8^k \cdot 7/8^k = 7$을 모두 더한 $\mathbb{E}(|X|^3)$은 $\infty$입니다. $K$가 자연수이고 $c = 2^K$이면 $|X| > c$인 값은 $k > K$인 $2^k$이므로
$$
\begin{aligned}
\mathbb{E}\bigl(X^2\chi_{\{|X| > 2^K\}}\bigr) &= \sum_{k=K+1}^{\infty} \frac{7}{2^k} \\
&= \frac{7}{2^K}
\end{aligned}
$$
입니다. $\varepsilon = 1/100$이면 $7/2^{10} < 1/100$이므로 $c_0 = 2^{10} = 1024$로 둘 수 있습니다.
:::

:::counterexample[기댓값은 유한하고 둘째 적률은 무한한 분포]
확률변수 $X$가 자연수 $k$마다 값 $2^k$을 확률 $3/4^k$으로 갖는다고 합시다. $\mathbb{E}(|X|)$는 $3/2^k$을 모두 더한 $3$이지만, $\mathbb{E}(X^2)$은 $3$을 끝없이 더한 $\infty$입니다. $c$가 어떤 실수이든 $2^k > c$인 $k$가 무한히 많으므로 $\mathbb{E}(X^2\chi_{\{|X| > c\}})$도 $\infty$입니다. (3)의 가정이 깨지면 결론도 깨집니다. (4)는 이 $X$에도 성립합니다.
:::

:::counterexample[둘째 적률이 모두 1 이어도 함께 쓸 c₀ 이 없는 확률변수들]
자연수 $n$마다 확률변수 $X_n$이 값 $n$을 확률 $1/n^2$으로, 값 $0$을 확률 $1 - 1/n^2$으로 갖는다고 합시다. 모든 $n$에서 $\mathbb{E}(X_n^2) = 1$입니다. $0 \le c < n$이면 $\mathbb{E}(X_n^2\chi_{\{|X_n| > c\}}) = 1$이므로, $\varepsilon \le 1$일 때 (3)의 $c_0$은 $n$ 이상이어야 합니다. 모든 $n$에 함께 쓸 수 있는 $c_0$은 없습니다. $X_n$들이 모두 같은 분포를 가지면 (1)의 (ii)에 의해 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[X 가 상수이면 자른 둘째 적률은 얼마인가?]
모든 $\omega$에서 $X(\omega) = a$라 합시다. $c < |a|$이면 $\{|X| > c\} = \Omega$이므로 $\mathbb{E}(X^2\chi_{\{|X| > c\}}) = a^2$이고, $|a| \le c$이면 $0$입니다. 분산이 $0$이라고 해서 자른 둘째 적률이 처음부터 $0$인 것은 아닙니다. 분산은 기댓값에서 떨어진 정도를 재고, 이 양은 $0$에서 멀리 떨어진 값만 모아 잽니다.
:::

:::check[c 를 음수로 잡으면 (1)은 무엇을 말하는가?]
$c < 0$이면 모든 $\omega$에서 $|X(\omega)| \ge 0 > c$이므로 $\{|X| > c\} = \Omega$이고 $\tau_g(c) = \mathbb{E}(g(X))$입니다. $c = 0$이면 $X(\omega) = 0$인 $\omega$가 빠지므로 $\tau_g(0)$은 $g(0)\,P(X = 0)$만큼 작습니다. $g(x) = x^2$이면 $g(0) = 0$이어서 $\tau_g(0) = \mathbb{E}(X^2)$입니다.
:::
