---
title: 로그로 본 열대 덧셈
title_en: Tropical Addition as a Limit of Logarithmic Addition
aliases: [마슬로프 탈양자화, 로그합지수, Maslov dequantization, log-sum-exp]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "26A06"]
level: undergrad
summary: 양수의 덧셈을 지수함수와 로그로 실수 위에 옮기고 척도를 0으로 보내면 두 수의 최솟값이 된다. 옮긴 덧셈과 최솟값의 차는 척도에 항의 개수의 로그를 곱한 것을 넘지 않는다.
requires: [tropical-semiring, exponential-function, laws-of-exponential-function, natural-logarithm, laws-of-logarithm, order-properties-of-reals, real-number-arithmetic, injective-surjective-bijective, sum-over-a-finite-set, maximum-of-finite-set, one-sided-limit]
proof: full
sources:
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.2 절 Maslov Dequantization, p.3–4"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 밑이 t 인 로그를 쓰고 t 를 무한대로 보내며, 두 수의 경우의 부등식을 양수 두 개의 합이 큰 쪽과 그 두 배 사이라는 데서 얻는다. 이 항목의 척도 h 와는 t = exp(1/h) 로 이어진다. 로그로 옮긴 연산이 양수의 덧셈과 곱셈을 그대로 옮긴 것이라는 (1)도 출처에 있다. 유한 개의 항에 대한 (4)와 등호 조건은 이 항목에서 같은 방법으로 보인 것이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\oplus$는 [[tropical-semiring|열대 반환]]의 열대 덧셈이다. $\exp$는 [[exponential-function|지수함수]], $\ln$과 $\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]]의 것이고, $\sum$은 [[sum-over-a-finite-set|유한집합 위의 합]]이다. 실수 $h > 0$과 실수 $x$, $y$에 대하여
$$
\begin{aligned}
&x \oplus_h y \\
&\quad = -h \ln\bigl(\exp(-x/h) \\
&\qquad\qquad + \exp(-y/h)\bigr)
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (옮겨 온 덧셈) $h > 0$이고 $\varphi_h(x) = \exp(-x/h)$이면, $\varphi_h : \mathbb{R} \to \mathbb{R}_{>0}$는 전단사이고 모든 실수 $x$, $y$에서
   $$
   \begin{aligned}
   \varphi_h(x \oplus_h y) &= \varphi_h(x) + \varphi_h(y), \\
   \varphi_h(x + y) &= \varphi_h(x)\,\varphi_h(y)
   \end{aligned}
   $$
   이다. 따라서 $\oplus_h$는 교환법칙과 결합법칙을 만족하고, 모든 실수 $x$, $y$, $z$에서 $x + (y \oplus_h z) = (x + y) \oplus_h (x + z)$이다.
2. (두 항의 어림) 모든 $h > 0$에서
   $$
   \begin{aligned}
   &(x \oplus y) - h \ln 2 \\
   &\quad \le x \oplus_h y < x \oplus y
   \end{aligned}
   $$
   이다. 왼쪽 등호가 성립하는 것은 정확히 $x = y$일 때이다.
3. (극한) $h$에서의 값이 $x \oplus_h y$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$는 $0$에서 오른쪽에서 $x \oplus y$로 [[one-sided-limit|수렴]]한다. 곧
   $$
   \lim_{h \to 0^+} (x \oplus_h y) = \min\{x, y\}
   $$
   이다.
4. (여러 항) $I$가 공집합이 아닌 유한집합이고 $i \in I$마다 실수 $u_i$가 정해져 있으며 $M = \min_{i \in I} u_i$라 하자. $h > 0$이면
   $$
   \begin{aligned}
   &M - h \ln |I| \\
   &\quad \le -h \ln \sum_{i \in I} \exp(-u_i/h) \\
   &\quad \le M
   \end{aligned}
   $$
   이다. 왼쪽 등호가 성립하는 것은 정확히 $u_i$가 모두 같을 때이고, 오른쪽 등호가 성립하는 것은 정확히 $|I| = 1$일 때이다. 따라서 가운데 수는 $h$가 $0$으로 오른쪽에서 갈 때 $M$으로 수렴한다.
:::

:::english
$\oplus$ is the tropical addition of the tropical semiring. $\exp$ is the exponential function, $\ln$ and $\mathbb{R}_{>0}$ are those of the natural logarithm, and $\sum$ is the sum over a finite set. For a real number $h > 0$ and real numbers $x$, $y$ put
$$
\begin{aligned}
&x \oplus_h y \\
&\quad = -h \ln\bigl(\exp(-x/h) \\
&\qquad\qquad + \exp(-y/h)\bigr).
\end{aligned}
$$
The following hold.

1. (Transported addition) If $h > 0$ and $\varphi_h(x) = \exp(-x/h)$, then $\varphi_h : \mathbb{R} \to \mathbb{R}_{>0}$ is a bijection, and for all real $x$, $y$
   $$
   \begin{aligned}
   \varphi_h(x \oplus_h y) &= \varphi_h(x) + \varphi_h(y), \\
   \varphi_h(x + y) &= \varphi_h(x)\,\varphi_h(y).
   \end{aligned}
   $$
   Hence $\oplus_h$ is commutative and associative, and $x + (y \oplus_h z) = (x + y) \oplus_h (x + z)$ for all real $x$, $y$, $z$.
2. (Estimate for two terms) For all $h > 0$
   $$
   \begin{aligned}
   &(x \oplus y) - h \ln 2 \\
   &\quad \le x \oplus_h y < x \oplus y.
   \end{aligned}
   $$
   Equality holds on the left exactly when $x = y$.
3. (Limit) The function $\mathbb{R}_{>0} \to \mathbb{R}$ whose value at $h$ is $x \oplus_h y$ converges to $x \oplus y$ from the right at $0$. That is,
   $$
   \lim_{h \to 0^+} (x \oplus_h y) = \min\{x, y\}.
   $$
4. (Several terms) Let $I$ be a nonempty finite set, let a real number $u_i$ be given for each $i \in I$, and let $M = \min_{i \in I} u_i$. If $h > 0$, then
   $$
   \begin{aligned}
   &M - h \ln |I| \\
   &\quad \le -h \ln \sum_{i \in I} \exp(-u_i/h) \\
   &\quad \le M.
   \end{aligned}
   $$
   Equality holds on the left exactly when all $u_i$ are equal, and equality holds on the right exactly when $|I| = 1$. Hence the number in the middle converges to $M$ as $h$ tends to $0$ from the right.
:::

## 직관

로그 눈금으로 적은 두 양수를 더한다고 생각해 봅시다. $10^{-3}$과 $10^{-8}$을 더하면 $0.00100001$이고, 이것을 다시 지수로 적으면 거의 $-3$입니다. 작은 쪽 $10^{-8}$은 거의 보이지 않습니다. 눈금을 거칠게 할수록 합은 큰 쪽과 구별되지 않습니다. 여기서는 $x$를 $\exp(-x/h)$로 적으므로 큰 양수에 해당하는 것이 작은 $x$이고, 합은 최솟값에 가까워집니다.

$h$는 눈금의 거칠기입니다. $h$가 양수인 동안은 (1)에 의해 보통의 양수 계산과 똑같은 계산입니다. $h$가 $0$이 되는 끝에서만 두 항이 하나로 뭉개져 $x \oplus x = x$가 됩니다. 그래서 열대 계산은 양수 계산의 그림자라고 할 수 있고, 양수의 계산에서 뺄셈 없이 얻은 등식은 이 극한을 지나 열대 등식이 되곤 합니다.

## 증명

:::idea
가장 큰 지수함수 값을 묶어 냅니다. 묶고 남은 괄호 안은 $1$과 항의 개수 사이의 수이므로, 로그를 취하고 $h$를 곱하면 $0$에 가까운 양만 남습니다.
:::

:::hint
$x \le y$일 때 $\exp(-x/h) + \exp(-y/h)$를 $\exp(-x/h)$로 묶으면 괄호 안의 둘째 항은 어떤 범위의 수입니까?
:::

:::proof
**(1)** $\ln$은 $\exp$의 역함수이다(지수함수의 (1)). $a \in \mathbb{R}_{>0}$에 대하여 $\exp(-x/h) = a$인 것은 정확히 $-x/h = \ln a$, 곧 $x = -h \ln a$일 때이므로 $\varphi_h$는 [[injective-surjective-bijective|전단사]]이고, $\varphi_h(-h \ln a) = a$이다. $a = \varphi_h(x) + \varphi_h(y) > 0$을 넣으면 첫 등식이다. 둘째 등식은 [[laws-of-exponential-function|지수법칙]]의 (1)이다.

$\varphi_h(x \oplus_h y) = \varphi_h(y \oplus_h x)$이고 $\varphi_h$가 단사이므로 교환법칙이 성립한다. $\varphi_h((x \oplus_h y) \oplus_h z)$와 $\varphi_h(x \oplus_h (y \oplus_h z))$는 둘 다 $\varphi_h(x) + \varphi_h(y) + \varphi_h(z)$이므로 결합법칙이 성립한다. 또
$$
\begin{aligned}
&\varphi_h(x + (y \oplus_h z)) \\
&\quad = \varphi_h(x)\bigl(\varphi_h(y) + \varphi_h(z)\bigr) \\
&\quad = \varphi_h(x + y) + \varphi_h(x + z) \\
&\quad = \varphi_h\bigl((x + y) \oplus_h (x + z)\bigr)
\end{aligned}
$$
이므로 마지막 등식도 성립한다.

**(4)** $i \in I$마다 $q_i = \exp(-(u_i - M)/h)$로 두자. $u_i \ge M$이고 $\exp$는 순증가이며 $\exp(0) = 1$이므로(지수함수의 (1), (2)) $0 < q_i \le 1$이고, $q_i = 1$인 것은 정확히 $u_i = M$일 때이다. $u_{i_0} = M$인 $i_0 \in I$가 있으므로 $q_{i_0} = 1$이다. $\exp(-u_i/h) = \exp(-M/h)\,q_i$이므로 $Q = \sum_{i \in I} q_i$라 하면 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&-h \ln \sum_{i \in I} \exp(-u_i/h) \\
&\quad = -h \ln\bigl(\exp(-M/h)\,Q\bigr) \\
&\quad = M - h \ln Q
\end{aligned}
$$
이다. 마지막 등호는 [[laws-of-logarithm|로그의 성질]]의 (1)과 지수함수의 (1)이다.

유한집합 위의 합의 (5)의 (ii)에 의해 $Q = 1 + \sum_{i \in I - \{i_0\}} q_i$이다. 모든 $q_i$가 양수이므로 $Q \ge 1$이고, 등호는 정확히 $|I| = 1$일 때이다. 또 $|I| - Q = \sum_{i \in I} (1 - q_i)$이고 각 항이 $0$ 이상이므로 $Q \le |I|$이고, 등호는 정확히 모든 $q_i = 1$, 곧 모든 $u_i = M$일 때이다. $\ln$은 순증가이고 $\ln 1 = 0$이므로(자연로그의 (1), (3)) $0 \le \ln Q \le \ln |I|$이고 등호 조건도 그대로 옮겨진다. $-h < 0$을 곱하고 $M$을 더하면 구하는 부등식이다.

극한을 보자. $\varepsilon$이 양수라 하고 $\delta = \varepsilon/(1 + \ln|I|)$로 두면, $0 < h < \delta$일 때 가운데 수와 $M$의 차의 절댓값은 $h \ln |I|$ 이하이고 이것은 $\varepsilon$보다 작다. $0$은 $\mathbb{R}_{>0}$의 집적점이고 $\mathbb{R}_{>0}$의 원소는 모두 $0$보다 크므로, 한쪽 극한의 (1)과 (8)에 의해 가운데 수는 $0$에서 오른쪽에서 $M$으로 수렴한다.

**(2)와 (3)** (4)에서 $I = \{1, 2\}$, $u_1 = x$, $u_2 = y$로 둔 것이다. $|I| = 2$이므로 오른쪽 등호는 성립하지 않고, 왼쪽 등호는 정확히 $x = y$일 때 성립한다.
:::

## 예시와 반례

:::example[척도를 줄이며 본 값]
$x = 1$, $y = 2$라 합시다. $h = 1$이면 $1 \oplus_1 2 = 1 - \ln(1 + \exp(-1)) \approx 0.687$입니다. $h = 0.5$이면 약 $0.937$, $h = 0.1$이면 약 $0.999995$입니다. 최솟값 $1$에 아래에서 다가갑니다.
:::

:::example[같은 두 수]
$x = y$이면 $x \oplus_h x = x - h \ln 2$입니다. $h$가 양수이면 이것은 $x$보다 작으므로 $\oplus_h$는 멱등이 아닙니다. 이 차가 $h$와 함께 $0$으로 가서, 끝에서는 $x \oplus x = x$가 됩니다.
:::

:::counterexample[척도를 그대로 두고 항을 늘리는 경우]
(4)의 아래쪽 어림에는 항의 개수가 들어 있습니다. $h = 1$로 두고 $u_i = 0$인 항을 $k$개 모으면 가운데 수는 $-\ln k$입니다. $k$를 키우면 최솟값 $0$에서 얼마든지 멀어집니다. 항의 개수를 정해 놓고 $h$를 줄여야 최솟값에 가까워집니다.
:::

## 확인 질문

:::check[$h > 0$일 때 모든 실수 $x$에서 $e \oplus_h x = x$인 실수 $e$가 있습니까?]
없습니다. (2)에 의해 $e \oplus_h x < e \oplus x \le x$입니다. $\varphi_h$로 옮기면 $\varphi_h(e) + \varphi_h(x) = \varphi_h(x)$인 양수 $\varphi_h(e)$를 찾는 셈이고, 그런 양수는 없습니다.
:::

:::check[$\exp(-x/h)$ 대신 $\exp(x/h)$를 쓰면 극한은 무엇이 됩니까?]
최댓값입니다. $h \ln(\exp(x/h) + \exp(y/h)) = -\bigl((-x) \oplus_h (-y)\bigr)$이고, 이것은 $-\min\{-x, -y\} = \max\{x, y\}$로 수렴합니다.
:::
