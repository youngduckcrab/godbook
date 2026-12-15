---
written_by: Claude
status: reviewed
sources:
  - ref: oi-wiki-arithmetic-functions
    loc: "狄利克雷卷积 (dirichlet.md), 性质 소절의 완전 곱셈적 함수에 관한 定理 dirichlet.md:149–154 와 그 证明 dirichlet.md:156–207 — 문제 '완전 곱셈적 함수의 디리클레 역'의 1과 같은 진술(출처의 셋째 조항: 곱셈적 함수 f 가 완전 곱셈적인 것은 정확히 f 의 디리클레 역이 μf 일 때이다. 이 문제의 3은 그 역방향의 한 예이다)"
  - ref: oi-wiki-arithmetic-functions
    loc: "狄利克雷双曲线法 (hyperbola.md), 杜教筛 절의 例题 P4213 과 그 解答 hyperbola.md:300–310 — 문제 '오일러 피 함수와 바닥의 합'과 같은 발상(id = φ ∗ 1 의 앞부분 합이 N(N + 1)/2 이라는 것을 디리클레 곱의 앞부분 합 공식에 넣는다)"
added: 2026-12-15
---

:::exercise[약수의 개수끼리의 디리클레 곱]
1. 소수 $p$에 대하여 $(d \ast d)(1)$, $(d \ast d)(p)$, $(d \ast d)(p^2)$을 구하라.
2. $(d \ast d)(12)$를 1과 곱셈성으로 구하고, 정의의 합으로도 구해 두 값이 같음을 확인하라.
:::

:::solution
$d$는 [[divisor-functions|약수의 개수와 합]]의 약수의 개수 함수이고, 그 (3)에 의해 $d(1) = 1$, $d(p) = 2$, $d(p^2) = 3$이다.

**1.** [[dirichlet-convolution|디리클레 곱]]의 (1)의 (ii)를 $k = 0, 1, 2$에 쓰면($k = 0$이면 빈 합이다)
$$
\begin{aligned}
(d \ast d)(1) &= d(1)\,d(1) = 1, \\
(d \ast d)(p) &= d(1)\,d(p) + d(p)\,d(1) \\
&= 4, \\
(d \ast d)(p^2) &= d(1)\,d(p^2) + d(p)\,d(p) \\
&\qquad + d(p^2)\,d(1) = 10
\end{aligned}
$$
이다.

**2.** *곱셈성으로.* 약수의 개수와 합의 (2)에 의해 $d$는 곱셈적이고, [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 (1)에 의해 $d \ast d$도 곱셈적이다. $12 = 2^2 \cdot 3$이고 $2 \nmid 3$이므로 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (4)와 1에 의해
$$
\begin{aligned}
(d \ast d)(12) &= (d \ast d)(2^2)\,(d \ast d)(3) \\
&= 10 \cdot 4 = 40
\end{aligned}
$$
이다.

*정의의 합으로.* $12$의 약수의 쌍은 $(1, 12)$, $(2, 6)$, $(3, 4)$, $(4, 3)$, $(6, 2)$, $(12, 1)$이다. [[arithmetic-functions-examples|산술함수의 예]]의 (1)에 의해 $d(1) = 1$, $d(2) = 2$, $d(3) = 2$, $d(4) = 3$, $d(6) = 4$, $d(12) = 6$이므로
$$
\begin{aligned}
(d \ast d)(12) &= 1 \cdot 6 + 2 \cdot 4 + 2 \cdot 3 \\
&\qquad + 3 \cdot 2 + 4 \cdot 2 + 6 \cdot 1 \\
&= 40
\end{aligned}
$$
이다. 두 값이 같다.

1의 값 $1, 4, 10$은 $k + 1$개의 항 $(j + 1)(k - j + 1)$을 더한 것이고, 같은 방법으로 $(d \ast d)(p^3) = 20$입니다.
:::

:::exercise[완전 곱셈적 함수의 디리클레 역]
$f$를 완전 곱셈적인 산술함수라 하고, $\mu f$를 자연수 $n$에서의 값이 $\mu(n) f(n)$인 산술함수라 하자.

1. $\mu f$가 $f$의 디리클레 역임을 보여라.
2. $\operatorname{id}$의 디리클레 역 $g$의 $12$와 $30$에서의 값을 구하라.
3. $d$의 디리클레 역은 $\mu \ast \mu$임을 보이고, 그 $4$에서의 값이 $\mu(4)\,d(4)$와 다름을 보여라. 곧 1에서 "완전 곱셈적"을 "곱셈적"으로 바꿀 수 없다.
:::

:::solution
**1.** $n$을 자연수라 하고 $D = \operatorname{Div}_2(n)$으로 두자. $(a, b) \in D$이면 $ab = n$이고 $f$가 완전 곱셈적이므로 $f(a)\,f(b) = f(n)$이다. [[dirichlet-convolution|디리클레 곱]]의 정의와 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\begin{aligned}
&\bigl((\mu f) \ast f\bigr)(n) \\
&\quad = \sum_{(a, b) \in D} \mu(a)\, f(a)\, f(b) \\
&\quad = f(n) \sum_{(a, b) \in D} \mu(a)\, \mathbf{1}(b) \\
&\quad = f(n)\, (\mu \ast \mathbf{1})(n)
\end{aligned}
$$
이다. [[mobius-function|뫼비우스 함수]]의 (1)에 의해 $(\mu \ast \mathbf{1})(n) = \mathbf{e}(n)$이고, $n = 1$이면 $f(1) = 1$이므로 값은 $1$, $n \ge 2$이면 $0$이다. 곧 $(\mu f) \ast f = \mathbf{e}$이다. $f(1) = 1 \ne 0$이므로 디리클레 곱의 (6)의 (iii)에 의해 $\mu f$는 $f$의 디리클레 역이다.

**2.** [[arithmetic-function|산술함수와 곱셈적 함수]]의 (2)에 의해 $\operatorname{id}$는 완전 곱셈적이므로 1에 의해 $g(n) = \mu(n)\, n$이다. 뫼비우스 함수의 (2)에 의해 $\mu$는 곱셈적이고, 그 (3)에 의해 $\mu(2) = \mu(3) = \mu(5) = -1$, $\mu(4) = \mu(2^2) = 0$이다. 산술함수와 곱셈적 함수의 (4)에 의해 $\mu(12) = \mu(4)\,\mu(3) = 0$이고 $\mu(30) = \mu(2)\,\mu(15) = \mu(2)\,\mu(3)\,\mu(5) = -1$이다. 따라서 $g(12) = 0$, $g(30) = -30$이다.

**3.** [[divisor-functions|약수의 개수와 합]]의 정의에 의해 $d = \mathbf{1} \ast \mathbf{1}$이다. 디리클레 곱의 (2)와 (3)에 의해
$$
\begin{aligned}
(\mu \ast \mu) \ast (\mathbf{1} \ast \mathbf{1}) &= (\mu \ast \mathbf{1}) \ast (\mu \ast \mathbf{1}) \\
&= \mathbf{e} \ast \mathbf{e} = \mathbf{e}
\end{aligned}
$$
이고(마지막은 디리클레 곱의 (5)), $d(1) = 1 \ne 0$이므로 디리클레 곱의 (6)의 (iii)에 의해 $\mu \ast \mu$는 $d$의 디리클레 역이다. 디리클레 곱의 (1)의 (ii)에 의해
$$
\begin{aligned}
(\mu \ast \mu)(4) &= \mu(1)\,\mu(4) + \mu(2)\,\mu(2) \\
&\qquad + \mu(4)\,\mu(1) \\
&= 0 + 1 + 0 = 1
\end{aligned}
$$
이다. 한편 $\mu(4) = 0$이므로 $\mu(4)\,d(4) = 0 \ne 1$이다. 약수의 개수와 합의 (2)에 의해 $d$는 곱셈적이므로, 1의 결론은 곱셈적인 함수에서는 성립하지 않을 수 있다.

$d(4) = 3 \ne 4 = d(2)\,d(2)$이므로 $d$는 완전 곱셈적이 아니고, 3은 1의 가정과 어긋나지 않습니다.
:::

:::exercise[약수의 개수는 제곱근의 두 배 이하이다]
자연수 $n$에 대하여 $d(n) \le 2\sqrt{n}$임을 보여라.
:::

:::solution
$d(n) = |\operatorname{Div}(n)|$이다([[divisor-functions|약수의 개수와 합]]의 (1)). $\sqrt{n}$은 [[square-root-exists|제곱근의 존재]]의 것이고 $\sqrt{n} \ge 0$, $\sqrt{n} \cdot \sqrt{n} = n$이다.
$$
\begin{aligned}
A &= \{e \in \operatorname{Div}(n) : e \cdot e \le n\}, \\
B &= \operatorname{Div}(n) - A
\end{aligned}
$$
로 두자. [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (1)의 (i)에 의해 $\operatorname{Div}(n)$은 유한집합이므로 $A$, $B$도 유한집합이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $d(n) = |A| + |B|$이다.

*$|A| \le \sqrt{n}$.* $e \in A$이면 $e \le \sqrt{n}$이다. $e > \sqrt{n} \ge 0$이면 $e \cdot e > \sqrt{n} \cdot \sqrt{n} = n$이 되기 때문이다. [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $e \le \lfloor \sqrt{n} \rfloor$이고, $m = \lfloor \sqrt{n} \rfloor$로 두면 $A \subseteq \{1, \dots, m\}$이다. $1 \cdot 1 \le n$이므로 $1 \in A$이고 $m \ge 1$이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|A| \le m \le \sqrt{n}$이다.

*$|B| \le |A|$.* 약수의 쌍과 서로소인 약수로 나누기의 (2)의 (iii)에 의해 $e$를 $n/e$로 보내는 함수 $\beta : \operatorname{Div}(n) \to \operatorname{Div}(n)$은 전단사이다. $e \in B$이면 $e \cdot e > n$이고, 그 (2)의 (i)에 의해 $e \cdot (n/e) = n$이므로
$$
\begin{aligned}
(n/e) \cdot (n/e) \cdot (e \cdot e) &= n \cdot n \\
&< n \cdot (e \cdot e)
\end{aligned}
$$
이다. $e \cdot e > 0$으로 나누면 $(n/e) \cdot (n/e) < n$이고, 곧 $\beta(e) \in A$이다. 따라서 $\beta(B) \subseteq A$이다. $\beta$는 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|\beta(B)| = |B|$이고, 유한집합의 부분집합의 1에 의해 $|B| = |\beta(B)| \le |A|$이다.

따라서 $d(n) = |A| + |B| \le 2|A| \le 2\sqrt{n}$이다.

$n = 12$이면 $A = \{1, 2, 3\}$, $B = \{4, 6, 12\}$이고 $\beta$는 $4, 6, 12$를 $3, 2, 1$로 보냅니다. $d(12) = 6 \le 2\sqrt{12} \approx 6.93$입니다.
:::

:::exercise[오일러 피 함수와 바닥의 합]
자연수 $N$에 대하여
$$
\sum_{n=1}^{N} \varphi(n) \left\lfloor \frac{N}{n} \right\rfloor = \frac{N(N + 1)}{2}
$$
임을 보이고, $N = 6$에서 왼쪽을 직접 계산해 확인하라.
:::

:::solution
[[dirichlet-convolution|디리클레 곱]]의 (7)의 특별한 경우 $g = \mathbf{1}$을 $f = \varphi$, $x = N$에 쓰면, [[floor-function|바닥 함수]]의 (3)에 의해 $\lfloor N \rfloor = N$이므로
$$
\sum_{n=1}^{N} \sum_{d \mid n} \varphi(d) = \sum_{a=1}^{N} \varphi(a) \left\lfloor \frac{N}{a} \right\rfloor
$$
이다. [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (2)에 의해 왼쪽의 안쪽 합은 $n$이고, [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1)에 의해 $\sum_{n=1}^{N} n = \frac{N(N + 1)}{2}$이다. 오른쪽은 문제의 왼쪽과 같은 합이다(첨자의 이름만 다르다).

*$N = 6$.* [[arithmetic-functions-examples|산술함수의 예]]의 (1)에 의해 $\varphi(1), \dots, \varphi(6)$은 $1, 1, 2, 2, 4, 2$이고, 바닥 함수의 (1)에 의해 $\lfloor 6/n \rfloor$은 $n = 1, \dots, 6$에서 $6, 3, 2, 1, 1, 1$이다. 따라서 왼쪽은
$$
\begin{aligned}
&1 \cdot 6 + 1 \cdot 3 + 2 \cdot 2 \\
&\quad + 2 \cdot 1 + 4 \cdot 1 + 2 \cdot 1 = 21
\end{aligned}
$$
이고, $\frac{6 \cdot 7}{2} = 21$과 같다.
:::

:::exercise[오일러 피 함수와 약수의 개수의 곱]
1. $\varphi \ast d = \sigma_1$임을 보여라.
2. $\varphi = \sigma_1 \ast (\mu \ast \mu)$임을 보이고, $n = 4$에서 오른쪽을 직접 계산해 확인하라.
:::

:::solution
$d = \mathbf{1} \ast \mathbf{1}$, $\sigma_1 = \operatorname{id} \ast \mathbf{1}$은 [[divisor-functions|약수의 개수와 합]]의 정의이고, [[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]의 (2)에 의해 $\varphi \ast \mathbf{1} = \operatorname{id}$이다.

**1.** [[dirichlet-convolution|디리클레 곱]]의 (3)에 의해
$$
\begin{aligned}
\varphi \ast d &= \varphi \ast (\mathbf{1} \ast \mathbf{1}) = (\varphi \ast \mathbf{1}) \ast \mathbf{1} \\
&= \operatorname{id} \ast \mathbf{1} = \sigma_1
\end{aligned}
$$
이다.

**2.** 1과 디리클레 곱의 (2), (3)에 의해
$$
\begin{aligned}
\sigma_1 \ast (\mu \ast \mu) &= \varphi \ast \bigl((\mathbf{1} \ast \mathbf{1}) \ast (\mu \ast \mu)\bigr) \\
&= \varphi \ast \bigl((\mathbf{1} \ast \mu) \ast (\mathbf{1} \ast \mu)\bigr)
\end{aligned}
$$
이다. [[mobius-function|뫼비우스 함수]]의 (1)에 의해 $\mathbf{1} \ast \mu = \mathbf{e}$이고, 디리클레 곱의 (5)에 의해 $\mathbf{e} \ast \mathbf{e} = \mathbf{e}$, $\varphi \ast \mathbf{e} = \varphi$이다.

*$n = 4$.* 디리클레 곱의 (1)의 (i), (ii)와 뫼비우스 함수의 (3)에 의해 $(\mu \ast \mu)(1) = 1$, $(\mu \ast \mu)(2) = \mu(1)\mu(2) + \mu(2)\mu(1) = -2$, $(\mu \ast \mu)(4) = \mu(1)\mu(4) + \mu(2)\mu(2) + \mu(4)\mu(1) = 1$이다. 약수의 개수와 합의 (3)에 의해 $\sigma_1(1) = 1$, $\sigma_1(2) = 3$, $\sigma_1(4) = 7$이므로
$$
\begin{aligned}
&\bigl(\sigma_1 \ast (\mu \ast \mu)\bigr)(4) \\
&\quad = \sigma_1(1) \cdot 1 + \sigma_1(2) \cdot (-2) \\
&\qquad + \sigma_1(4) \cdot 1 \\
&\quad = 1 - 6 + 7 = 2
\end{aligned}
$$
이고, 약수 위의 오일러 피 함수의 합의 (3)에서 $\varphi(4) = \mu(1) \cdot 4 + \mu(2) \cdot 2 + \mu(4) \cdot 1 = 2$와 같다.
:::

:::exercise[곱셈적이 아닌 두 함수의 디리클레 곱]
$f$를 $f(10) = 0$이고 $10$이 아닌 자연수 $n$에서 $f(n) = 1$인 산술함수라 하자.

1. $f$의 디리클레 역 $g$가 있음을 보이고 $g(2)$, $g(5)$, $g(10)$을 구하라.
2. $f$와 $g$는 둘 다 곱셈적이 아니지만 $f \ast g$는 곱셈적임을 보여라. 곧 [[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]의 (1)의 역은 성립하지 않는다.
:::

:::solution
**1.** $f(1) = 1 \ne 0$이므로 [[dirichlet-convolution|디리클레 곱]]의 (6)의 (ii)에 의해 디리클레 역 $g$가 하나 있고 $g(1) = f(1)^{-1} = 1$이다. 같은 (ii)의 식에서 $R(n) = \{(a, b) \in \operatorname{Div}_2(n) : a \ne 1\}$이다. [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (1)의 (ii)에 의해 소수 $p$에서 $R(p) = \{(p, 1)\}$이고, $10$의 약수의 쌍은 $(1, 10)$, $(2, 5)$, $(5, 2)$, $(10, 1)$이므로 $R(10) = \{(2, 5), (5, 2), (10, 1)\}$이다. 따라서
$$
\begin{aligned}
g(2) &= -f(2)\,g(1) = -1, \\
g(5) &= -f(5)\,g(1) = -1, \\
g(10) &= -\bigl(f(2)\,g(5) + f(5)\,g(2) \\
&\qquad + f(10)\,g(1)\bigr) \\
&= -(-1 - 1 + 0) = 2
\end{aligned}
$$
이다.

**2.** $\gcd(2, 5) = 1$이다. $f(10) = 0 \ne 1 = f(2)\,f(5)$이고 $g(10) = 2 \ne 1 = g(2)\,g(5)$이므로 $f$와 $g$는 곱셈적이 아니다. 한편 $f \ast g = \mathbf{e}$이고 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (2)와 (1)에 의해 $\mathbf{e}$는 곱셈적이다.

곱셈성을 판정할 때는 $f \ast g$의 값이 아니라 $f$와 $g$ 각각의 값을 서로소인 두 수에서 보아야 합니다.
:::
