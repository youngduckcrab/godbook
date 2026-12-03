---
title: 분포로 구하는 기댓값
title_en: Expected Value from the Distribution
aliases: [기댓값의 계산, 함수의 기댓값, 무의식적 통계학자의 법칙, LOTUS, expectation of a function of a random variable, law of the unconscious statistician]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 함수 X 와 실숫값 함수 φ 에 대하여 φ(X) 의 기댓값은 표본공간 위의 합 대신 X 의 값의 집합 위의 합 Σ φ(x)m_X(x) 로 구할 수 있다. X 가 이산 확률공간 (T, μ) 를 따르면 T 위의 합으로 구하고, 같은 분포를 갖는 함수는 같은 기댓값을 주며, 두 함수의 함수 ψ(X, Z) 의 기댓값은 결합분포 위의 합과 그 반복합으로 구한다.
requires: [set, subset, function, cartesian-product, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, Definition 6.1 (p.226), 소절 Expectation of a Function of a Random Variable, Example 6.6 (p.229–230), Theorem 6.1 (p.230); 7.1절 Sums of Discrete Random Variables, 연습문제 7 (p.290)
    checked: original
    note: "출처의 Definition 6.1(p.226)은 기댓값을 값의 집합 위의 합 Σ_{x∈Ω} x m(x) 로 정의한다(출처의 Ω 는 X 의 값의 집합). 이 항목의 (3)이 그 식이 expectation 의 정의(표본공간 위의 합)와 같다는 것이다. 출처 Theorem 6.1(p.230)은 X 의 표본공간 Ω 와 분포 함수 m(x), 함수 φ : Ω → ℝ 에 대하여 'E(φ(X)) = Σ_{x∈Ω} φ(x)m(x), provided the series converges absolutely' 를 진술하고, 증명은 'straightforward, involving nothing more than grouping values of X with a common Y-value, as in Example 6.6' 이라고만 적는다. 이 항목은 그 '같은 값끼리 묶기'를 집합 위의 합의 조각 나누기(sum-of-nonnegative-terms-over-a-set 의 (8), absolutely-summable-function 의 (7))로 쓴 증명을 싣고, (2)에서 φ(X) 의 기댓값이 있다는 것과 오른쪽 합의 절대합가능이 같다는 것을 함께 진술한다. 출처 Example 6.6(p.229–230)은 동전을 세 번 던진 결과 X 와 런의 개수 Y 에 대하여 E(Y) 를 Y 의 분포로 한 번, X 의 값마다 곱해 더하는 방법으로 한 번 구해 둘 다 2 임을 보인다. 이 항목의 확인 질문 '$m(1) = m(2) = 1/2$, $m(3) = 0$인 $\\Omega = \\{1, 2, 3\\}$ 위에서 $X(1) = 1$, $X(2) = 2$, $X(3) = 7$이면 $7$은 $X(\\Omega)$의 원소이고, (3)의 합으로 구한 $\\mathbb{E}(X)$는 표본공간 위의 합과 같은가?'가 표본공간 위의 합과 값의 집합 위의 합을 비교하는 것과 같은 발상이다. 예시 '네 면 주사위 두 개의 큰 눈'이 E(M) 을 M 의 분포로 한 번, 결합분포의 값마다 더해 한 번 구하는 것도 Example 6.6 의 두 계산과 같은 발상이고, 그 예시에서 P(M ≤ k) 로 큰 눈의 분포를 구하는 것은 출처 7.1절 연습문제 7 의 (a)(p.290)가 주사위 세 번의 최댓값 Y₃ 의 분포를 P(Y₃ ≤ j) = P(X₁ ≤ j)³ 으로 구하게 하는 것과 같은 발상이다. (4), (5), (6)은 이 사이트의 '분포를 따른다', '같은 분포', 결합분포의 말로 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Thm 6.4 의 가정 원문 대조, 0·∞ = 0 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이고, 함수가 정하는 사건, 분포 $m_X$, 분포를 따른다, 같은 분포를 갖는다, 합성 $\varphi(X)$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, $(X, Z)$, $P(X = x, Z = z)$, $\psi(X, Z)$는 [[joint-distribution|결합분포와 주변분포]]의 것이다. 집합 위의 $0$ 이상인 항의 합과 절대합가능한 함수의 합은 [[sum-of-nonnegative-terms-over-a-set]]과 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간, $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이다. $S$는 집합이고 $X : \Omega \to S$는 함수이며, $\varphi : S \to \mathbb{R}$은 함수이다. 이때 $\varphi(X) = \varphi \circ X$는 확률변수이다.

다음이 성립한다.

1. ($0$ 이상인 함수) $X(\Omega)$의 모든 원소 $x$에서 $\varphi(x) \ge 0$이면 $\varphi(X)$는 $0$ 이상인 확률변수이고
   $$
   \mathbb{E}\bigl(\varphi(X)\bigr) = \sum_{x \in X(\Omega)} \varphi(x)\,m_X(x)
   $$
   이다. 양쪽은 $[0, \infty]$의 원소이고 $\infty$일 수 있다.
2. (실숫값 함수) $\varphi(X)$의 기댓값이 있는 것은 정확히
   $$
   \sum_{x \in X(\Omega)} |\varphi(x)|\,m_X(x) < \infty
   $$
   일 때, 곧 $x$에서의 값이 $\varphi(x)\,m_X(x)$인 함수가 $X(\Omega)$ 위에서 절대합가능할 때이다. 이때
   $$
   \mathbb{E}\bigl(\varphi(X)\bigr) = \sum_{x \in X(\Omega)} \varphi(x)\,m_X(x)
   $$
   이다.
3. (확률변수 자신) $X$가 확률변수이면, $X$가 $0$ 이상일 때 $\mathbb{E}(X) = \sum_{x \in X(\Omega)} x\,m_X(x)$이다. $X$의 기댓값이 있는 것은 정확히 $\sum_{x \in X(\Omega)} |x|\,m_X(x) < \infty$일 때이고, 이때 $\mathbb{E}(X) = \sum_{x \in X(\Omega)} x\,m_X(x)$이다.
4. (따르는 분포로 구하기) $(T, \mu)$가 이산 확률공간이고 $T \subseteq S$이며 $X$가 $(T, \mu)$를 따른다고 하자.
   - (i) $X(\Omega) \cup T$의 모든 원소 $x$에서 $\varphi(x) \ge 0$이면 $\mathbb{E}(\varphi(X)) = \sum_{t \in T} \varphi(t)\,\mu(t)$이다.
   - (ii) $\varphi(X)$의 기댓값이 있는 것은 정확히 $\sum_{t \in T} |\varphi(t)|\,\mu(t) < \infty$일 때이고, 이때 $\mathbb{E}(\varphi(X)) = \sum_{t \in T} \varphi(t)\,\mu(t)$이다.
5. (기댓값은 분포로 정해진다) $(\Omega', m')$이 이산 확률공간이고 $\mathbb{E}'$이 그 위의 기댓값이며, $Y : \Omega' \to S$가 $X$와 같은 분포를 갖는 함수라 하자. $X(\Omega) \cup Y(\Omega')$의 모든 원소에서 $\varphi \ge 0$이면 $\mathbb{E}'(\varphi(Y)) = \mathbb{E}(\varphi(X))$이다. $\varphi(X)$의 기댓값이 있는 것은 정확히 $\varphi(Y)$의 기댓값이 있을 때이고, 이때 $\mathbb{E}'(\varphi(Y)) = \mathbb{E}(\varphi(X))$이다.
6. (결합분포로 구하기) $V$가 집합이고 $Z : \Omega \to V$가 함수이며 $\psi : S \times V \to \mathbb{R}$이 함수라 하자. $D = X(\Omega) \times Z(\Omega)$로 두고 $(x, z) \in D$에서 $p(x, z) = P(X = x, Z = z)$라 하자.
   - (i) $D$의 모든 원소에서 $\psi \ge 0$이면 $\psi(X, Z)$는 $0$ 이상인 확률변수이고
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\psi(X, Z)\bigr) \\
     &= \sum_{(x, z) \in D} \psi(x, z)\,p(x, z) \\
     &= \sum_{x \in X(\Omega)} \sum_{z \in Z(\Omega)} \\
     &\qquad \psi(x, z)\,p(x, z)
     \end{aligned}
     $$
     이다.
   - (ii) $\psi(X, Z)$의 기댓값이 있는 것은 정확히 $\sum_{(x, z) \in D} |\psi(x, z)|\,p(x, z) < \infty$일 때이다. 이때 $(x, z)$에서의 값이 $\psi(x, z)\,p(x, z)$인 함수는 $D$ 위에서 절대합가능하며, $\mathbb{E}(\psi(X, Z))$는 그 합이고 (i)의 마지막 식의 반복합(절대합가능한 함수의 합으로 읽은 것)과도 같다.
:::

:::english
Expected values, nonnegative random variables, and having an expected value are as in the entry on expected value; events determined by a function, the distribution $m_X$, following a distribution, being identically distributed, and compositions $\varphi(X)$ are as in the entry on random variables and their distributions; $(X, Z)$, $P(X = x, Z = z)$, and $\psi(X, Z)$ are as in the entry on joint and marginal distributions. Sums of nonnegative terms over a set and sums of absolutely summable functions are as in the corresponding entries. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, and $\mathbb{E}$ the expected value on it. $S$ is a set, $X : \Omega \to S$ a function, and $\varphi : S \to \mathbb{R}$ a function; then $\varphi(X) = \varphi \circ X$ is a random variable.

The following hold.

1. (Nonnegative functions) If $\varphi(x) \ge 0$ for every element $x$ of $X(\Omega)$, then $\varphi(X)$ is a nonnegative random variable and
   $$
   \mathbb{E}\bigl(\varphi(X)\bigr) = \sum_{x \in X(\Omega)} \varphi(x)\,m_X(x).
   $$
   Both sides are elements of $[0, \infty]$ and may be $\infty$.
2. (Real-valued functions) $\varphi(X)$ has an expected value exactly when
   $$
   \sum_{x \in X(\Omega)} |\varphi(x)|\,m_X(x) < \infty,
   $$
   that is, exactly when the function with value $\varphi(x)\,m_X(x)$ at $x$ is absolutely summable on $X(\Omega)$. In that case
   $$
   \mathbb{E}\bigl(\varphi(X)\bigr) = \sum_{x \in X(\Omega)} \varphi(x)\,m_X(x).
   $$
3. (The random variable itself) If $X$ is a random variable and $X$ is nonnegative, then $\mathbb{E}(X) = \sum_{x \in X(\Omega)} x\,m_X(x)$. $X$ has an expected value exactly when $\sum_{x \in X(\Omega)} |x|\,m_X(x) < \infty$, and then $\mathbb{E}(X) = \sum_{x \in X(\Omega)} x\,m_X(x)$.
4. (Computing from a distribution followed) Let $(T, \mu)$ be a discrete probability space with $T \subseteq S$, and suppose $X$ follows $(T, \mu)$.
   - (i) If $\varphi(x) \ge 0$ for every element $x$ of $X(\Omega) \cup T$, then $\mathbb{E}(\varphi(X)) = \sum_{t \in T} \varphi(t)\,\mu(t)$.
   - (ii) $\varphi(X)$ has an expected value exactly when $\sum_{t \in T} |\varphi(t)|\,\mu(t) < \infty$, and then $\mathbb{E}(\varphi(X)) = \sum_{t \in T} \varphi(t)\,\mu(t)$.
5. (The expected value is determined by the distribution) Let $(\Omega', m')$ be a discrete probability space with expected value $\mathbb{E}'$, and let $Y : \Omega' \to S$ be identically distributed with $X$. If $\varphi \ge 0$ on $X(\Omega) \cup Y(\Omega')$, then $\mathbb{E}'(\varphi(Y)) = \mathbb{E}(\varphi(X))$. $\varphi(X)$ has an expected value exactly when $\varphi(Y)$ does, and then $\mathbb{E}'(\varphi(Y)) = \mathbb{E}(\varphi(X))$.
6. (Computing from the joint distribution) Let $V$ be a set, $Z : \Omega \to V$ a function, and $\psi : S \times V \to \mathbb{R}$ a function. Put $D = X(\Omega) \times Z(\Omega)$ and $p(x, z) = P(X = x, Z = z)$ for $(x, z) \in D$.
   - (i) If $\psi \ge 0$ on $D$, then $\psi(X, Z)$ is a nonnegative random variable and
     $$
     \begin{aligned}
     &\mathbb{E}\bigl(\psi(X, Z)\bigr) \\
     &= \sum_{(x, z) \in D} \psi(x, z)\,p(x, z) \\
     &= \sum_{x \in X(\Omega)} \sum_{z \in Z(\Omega)} \\
     &\qquad \psi(x, z)\,p(x, z).
     \end{aligned}
     $$
   - (ii) $\psi(X, Z)$ has an expected value exactly when $\sum_{(x, z) \in D} |\psi(x, z)|\,p(x, z) < \infty$. In that case the function with value $\psi(x, z)\,p(x, z)$ at $(x, z)$ is absolutely summable on $D$, and $\mathbb{E}(\psi(X, Z))$ is its sum and also equals the iterated sum in the last expression of (i) (read as sums of absolutely summable functions).
:::

## 직관

기댓값의 정의는 결과 하나하나에 대해 값과 확률을 곱해 더합니다. 같은 값을 주는 결과들을 한 묶음으로 모으면, 묶음 $\{X = x\}$의 확률의 합은 $P(X = x) = m_X(x)$이고 그 묶음 위의 값은 모두 $\varphi(x)$입니다. 그래서 결과마다 더하는 대신 값마다 "$\varphi(x)$ 곱하기 그 값이 나올 확률"을 더해도 같은 수가 나옵니다. 0 이상인 항의 합과 절대합가능한 합은 어떻게 묶어 더해도 같으므로((1), (2)), 묶는 방법에 걱정할 것이 없습니다.

이 정리 덕분에 기댓값을 구할 때 표본공간을 알 필요가 없습니다. $X$의 분포만 알면 $\varphi(X)$의 기댓값이 정해지고((5)), 이항분포·기하분포처럼 따르는 분포 $(T, \mu)$가 알려져 있으면 그 $T$ 위에서 더하면 됩니다((4)). $\varphi(X)$의 분포를 따로 구하지 않아도 된다는 것도 쓸모가 있습니다. 두 함수의 함수 $\psi(X, Z)$는 $(X, Z)$를 하나의 함수로 보면 같은 원리이고, 그 분포가 결합분포입니다((6)).

## 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (8)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (7)"처럼, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "확률변수의 (1)"처럼, [[expectation|기댓값]]의 번호를 "기댓값의 (1)"처럼 쓴다. [[discrete-probability-space|이산 확률공간]]의 정의에 의해 사건 $E$의 확률은 $P(E) = \sum_{\omega \in E} m(\omega)$이고, 그 (1)에 의해 이것은 $1$ 이하의 실수이다.

**1의 증명.** $\omega \in \Omega$이면 $X(\omega) \in X(\Omega)$이므로 $\varphi(X(\omega)) \ge 0$이고, $\varphi(X)$는 $0$ 이상이다. $h(\omega) = \varphi(X(\omega))\,m(\omega)$로 두면 $h$의 값은 $0$ 이상인 실수이다. $X$를 $\Omega$에서 $X(\Omega)$로의 함수로 보고 합의 (8)을 쓰자. $x \in X(\Omega)$마다 조각은 $\Omega_x = \{\omega \in \Omega : X(\omega) = x\} = \{X = x\}$이고, 그 위에서 $h(\omega) = \varphi(x)\,m(\omega)$이다. 따라서 합의 (8)과 합의 (4)의 상수배에 의해
$$
\begin{aligned}
\mathbb{E}\bigl(\varphi(X)\bigr) &= \sum_{x \in X(\Omega)} \sum_{\omega \in \Omega_x} \varphi(x)\,m(\omega) \\
&= \sum_{x \in X(\Omega)} \varphi(x)\,P(X = x)
\end{aligned}
$$
이고, $x \in X(\Omega)$에서 $P(X = x) = m_X(x)$(분포의 정의)이다. 여기서 $\varphi(x)$와 $P(X = x)$는 $0$ 이상인 실수이므로 그 곱은 $[0, \infty]$의 곱과 같다.

**2의 증명.** $\omega$에서의 값이 $|\varphi(X(\omega))|$인 확률변수 $|\varphi(X)|$는 $\varphi$ 대신 $x$에서의 값이 $|\varphi(x)|$인 함수 $|\varphi| : S \to \mathbb{R}$을 쓴 $|\varphi|(X)$이고, $|\varphi| \ge 0$이다. (1)에 의해 $\mathbb{E}(|\varphi(X)|) = \sum_{x \in X(\Omega)} |\varphi(x)|\,m_X(x)$이므로 기댓값이 있다는 것은 정확히 이것이 $\infty$가 아닐 때이다. $m_X(x) \ge 0$이므로 $|\varphi(x)\,m_X(x)| = |\varphi(x)|\,m_X(x)$이고, 이 조건은 $x$에서의 값이 $\varphi(x)\,m_X(x)$인 함수가 절대합가능하다는 것과 같다.

이제 기댓값이 있다고 하자. $h(\omega) = \varphi(X(\omega))\,m(\omega)$는 $\Omega$ 위에서 절대합가능하다(기댓값의 정의). 절대합의 (7)을 그 항목의 $p$ 자리에 $X$를, $I$ 자리에 $X(\Omega)$를 넣어 쓰면, (1)의 증명의 조각 $\Omega_x = \{X = x\}$마다 $h$의 제한은 절대합가능하고
$$
\mathbb{E}\bigl(\varphi(X)\bigr) = \sum_{x \in X(\Omega)} \sum_{\omega \in \Omega_x} \varphi(x)\,m(\omega)
$$
이다. $m$의 $\{X = x\}$로의 제한은 값이 $0$ 이상이고 합이 $P(X = x) \le 1$이므로 절대합의 (1)의 (ii)에 의해 절대합가능하고 그 합은 $P(X = x)$이다. 절대합의 (3)의 "특히"에 의해 안쪽 합은 $\varphi(x)\,P(X = x) = \varphi(x)\,m_X(x)$이다.

**3의 증명.** $X$가 확률변수이면 $S = \mathbb{R}$이고, 항등함수 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 $\varphi(X) = X$이다. $X$가 $0$ 이상이면 $X(\Omega)$의 원소는 모두 $0$ 이상이므로 (1)을, 일반적으로는 (2)를 쓴다.

**4의 증명.** $U = X(\Omega) \cup T$로 두고 $x \in U$에서 $g(x) = P(X = x)$라 하자. $x \in X(\Omega)$이면 $g(x) = m_X(x)$이고, $x \in T$이면 따른다는 것의 정의에 의해 $g(x) = \mu(x)$이다. $x \in U - X(\Omega)$이면 확률변수의 (1)에 의해 $g(x) = 0$이고, $x \in U - T$이면 확률변수의 (3)의 (ii)에 의해 $g(x) = 0$이다.

(i) $U$ 위에서 $\varphi\,g \ge 0$이므로 합의 (3)의 등호 부분을 $X(\Omega) \subseteq U$, $T \subseteq U$에 쓰면
$$
\begin{aligned}
\sum_{x \in X(\Omega)} \varphi(x)\,m_X(x) &= \sum_{x \in U} \varphi(x)\,g(x) \\
&= \sum_{t \in T} \varphi(t)\,\mu(t)
\end{aligned}
$$
이고, (1)에 의해 왼쪽이 $\mathbb{E}(\varphi(X))$이다.

(ii) 같은 방법으로 $|\varphi|\,g$에 합의 (3)의 등호 부분을 쓰면 $\sum_{x \in X(\Omega)} |\varphi(x)|\,m_X(x) = \sum_{t \in T} |\varphi(t)|\,\mu(t)$이므로 (2)에 의해 첫 문장이 나온다. 이때 $u$에서의 값이 $\varphi(u)\,g(u)$인 함수는 $U$ 위에서 절대합가능하다($|\varphi|\,g$의 합이 같은 수이다). 절대합의 (5)의 마지막 문장을 $X(\Omega) \subseteq U$와 $T \subseteq U$에 쓰면 두 합 $\sum_{x \in X(\Omega)} \varphi(x)\,m_X(x)$와 $\sum_{t \in T} \varphi(t)\,\mu(t)$가 모두 $\sum_{u \in U} \varphi(u)\,g(u)$와 같고, (2)에 의해 앞의 것이 $\mathbb{E}(\varphi(X))$이다.

**5의 증명.** 확률변수의 (5)의 (i)에 의해 $Y$는 $(X(\Omega), m_X)$를 따른다. $X(\Omega) \cup Y(\Omega')$에서 $\varphi \ge 0$이면 (4)의 (i)을 $Y$와 $(T, \mu) = (X(\Omega), m_X)$에 쓰고, 일반적으로는 (4)의 (ii)를 쓰면
$$
\mathbb{E}'\bigl(\varphi(Y)\bigr) = \sum_{x \in X(\Omega)} \varphi(x)\,m_X(x)
$$
이고(기댓값이 있다는 것은 정확히 $\sum_{x \in X(\Omega)} |\varphi(x)|\,m_X(x) < \infty$일 때), (1)과 (2)에 의해 이것은 $\mathbb{E}(\varphi(X))$에 대한 같은 조건과 같은 값이다.

**6의 증명.** [[joint-distribution|결합분포와 주변분포]]의 (3)에 의해 $(D, p)$는 이산 확률공간이고 함수 $(X, Z) : \Omega \to S \times V$는 이것을 따른다. 또 그 항목의 (1)의 (i)에 의해 $(X, Z)(\Omega) \subseteq D$이므로 $(X, Z)(\Omega) \cup D = D$이다. $\psi(X, Z) = \psi \circ (X, Z)$이므로 (4)를 $S \times V$, $(X, Z)$, $(T, \mu) = (D, p)$, $\psi$에 쓴다.

(i) $D$ 위에서 $\psi \ge 0$이면 $\omega \in \Omega$마다 $(X(\omega), Z(\omega)) \in D$이므로 $\psi(X, Z)$는 $0$ 이상이고, (4)의 (i)에 의해 $\mathbb{E}(\psi(X, Z)) = \sum_{(x, z) \in D} \psi(x, z)\,p(x, z)$이다. 합의 (9)를 $w(x, z) = \psi(x, z)\,p(x, z)$에 쓰면 이것이 반복합과 같다.

(ii) (4)의 (ii)에 의해 기댓값이 있는 것은 정확히 $\sum_{(x, z) \in D} |\psi(x, z)|\,p(x, z) < \infty$일 때이고, 이때 $\mathbb{E}(\psi(X, Z)) = \sum_{(x, z) \in D} \psi(x, z)\,p(x, z)$이다. $p \ge 0$이므로 $|\psi(x, z)\,p(x, z)| = |\psi(x, z)|\,p(x, z)$이고, 따라서 이 함수는 $D$ 위에서 절대합가능하다. 절대합의 (8)에 의해 그 합은 반복합 $\sum_{x \in X(\Omega)} \sum_{z \in Z(\Omega)} \psi(x, z)\,p(x, z)$와 같다.
:::

## 예시와 반례

:::example[네 면 주사위 두 개의 큰 눈]
네 면 주사위 두 개를 던지는 실험을 $\Omega = \{1, 2, 3, 4\} \times \{1, 2, 3, 4\}$ 위의 균등 확률공간으로 나타냅시다. $\Omega$의 원소는 $16$개이므로 [[uniform-distribution|균등 분포]]에 의해 모든 결과의 질량이 $1/16$입니다. $X$, $Z$를 첫째, 둘째 주사위의 눈($(i, j)$에서의 값이 $i$, $j$)이라 하고, 큰 눈 $M(\omega) = \max\{X(\omega), Z(\omega)\}$를 생각합시다.

**분포로.** $k \in \{1, 2, 3, 4\}$이면 $\{M \le k\}$는 두 눈이 모두 $k$ 이하인 결과 $k^2$개이고 $\{M = k\}$는 그 가운데 $\{M \le k - 1\}$의 $(k-1)^2$개를 뺀 것이므로 $P(M = k) = (2k - 1)/16$입니다. (3)에 의해
$$
\begin{aligned}
\mathbb{E}(M) &= \frac{1 \cdot 1 + 2 \cdot 3 + 3 \cdot 5 + 4 \cdot 7}{16} \\
&= \frac{50}{16} = \frac{25}{8}
\end{aligned}
$$
입니다.

**결합분포로.** $M = \psi(X, Z)$, $\psi(s, t) = \max\{s, t\}$이고 $(x, z) \in \{1, 2, 3, 4\}^2$이면 $P(X = x, Z = z) = 1/16$입니다. (6)의 (i)에 의해 $\mathbb{E}(M)$은 $16$개의 $\max\{x, z\}$를 더해 $16$으로 나눈 것입니다. 큰 눈이 $k$인 쌍이 $2k - 1$개이므로 그 합은 $1 + 6 + 15 + 28 = 50$이고, 같은 $25/8$이 나옵니다.
:::

:::counterexample[기댓값을 먼저 구해 함수에 넣으면 다른 수가 나오는 예]
$\Omega = \{-1, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$라 하고 $\varphi(s) = s^2$이라 합시다. (3)에 의해 $\mathbb{E}(X) = (-1) \cdot \tfrac{1}{2} + 1 \cdot \tfrac{1}{2} = 0$이므로 $\varphi(\mathbb{E}(X)) = 0$입니다. 그러나 (1)에 의해 $\mathbb{E}(\varphi(X)) = 1 \cdot \tfrac{1}{2} + 1 \cdot \tfrac{1}{2} = 1$입니다. (1)과 (2)의 식은 값 $x$마다 $\varphi(x)$에 $m_X(x)$를 곱해 더하는 것이고, 기댓값 하나를 $\varphi$에 넣는 것이 아닙니다.
:::

## 확인 질문

:::check[$\Omega = \{1, 2, 3\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$이고 $\varphi(s) = s^3$일 때 $\mathbb{E}(\varphi(X))$는 얼마인가?]
$X(\Omega) = \{1, 2, 3\}$이고 $m_X$는 모든 값에서 $1/3$입니다. $\varphi(s) = s^3$은 $X(\Omega)$에서 $0$ 이상이므로 (1)에 의해
$$
\mathbb{E}\bigl(\varphi(X)\bigr) = \frac{1 + 8 + 27}{3} = 12
$$
입니다.
:::

:::check[$m(1) = m(2) = 1/2$, $m(3) = 0$인 $\Omega = \{1, 2, 3\}$ 위에서 $X(1) = 1$, $X(2) = 2$, $X(3) = 7$이면 $7$은 $X(\Omega)$의 원소이고, (3)의 합으로 구한 $\mathbb{E}(X)$는 표본공간 위의 합과 같은가?]
그렇습니다. 표본공간 위의 합은 $1 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{2} + 7 \cdot 0 = \tfrac{3}{2}$입니다. $X(\Omega) = \{1, 2, 7\}$이므로 $7$은 들어 있고, $m_X(7) = P(X = 7) = m(3) = 0$입니다. 값의 집합 위의 합은 $1 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{2} + 7 \cdot 0 = \tfrac{3}{2}$으로 같습니다. 이 확률공간에서는 결과마다 값이 달라 두 합의 항이 하나씩 짝지어집니다.
:::
