---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[세 서수를 여섯 가지 차례로 더하기]
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고 $X$의 서수 $1$, $\omega$, $\omega^2 = \omega \cdot \omega$를 생각하자. 세 서수를 한 번씩 써서 더하는 여섯 가지 차례의 값을 모두 구하고, 서로 다른 값이 몇 개인지와 그 크기의 차례를 말하라.
:::

:::solution
먼저 앞에서 사라지는 것을 모은다. $1 + \omega = \omega$이고 $1 + \omega^2 = \omega^2$이다([[laws-of-ordinal-addition|서수의 합의 법칙]]의 (7)). [[ordinal-multiplication|서수의 곱]]의 왼쪽 분배법칙 (5)에 의해
$$
\begin{aligned}
\omega + \omega^2 &= \omega \cdot 1 + \omega \cdot \omega \\
&= \omega \cdot (1 + \omega) = \omega^2
\end{aligned}
$$
이다. 결합법칙(서수의 합의 법칙의 (1))으로 계산하면 다음과 같다.
$$
\begin{aligned}
1 + \omega + \omega^2 &= \omega + \omega^2 = \omega^2 \\
\omega + 1 + \omega^2 &= \omega + \omega^2 = \omega^2 \\
1 + \omega^2 + \omega &= \omega^2 + \omega \\
\omega^2 + 1 + \omega &= \omega^2 + \omega \\
\omega + \omega^2 + 1 &= \omega^2 + 1 \\
\omega^2 + \omega + 1 &= \omega^2 + \omega + 1
\end{aligned}
$$
$0 \prec 1 \prec \omega \prec \omega + 1$이므로 서수의 합의 법칙의 (2)에 의해
$$
\omega^2 \prec \omega^2 + 1 \prec \omega^2 + \omega \prec \omega^2 + \omega + 1
$$
이다. 서로 다른 값은 네 개이다.
:::

:::exercise[곱과 거듭제곱의 계산]
$X$를 짝지을 수 있는 집합이라 하고 $X$의 서수에서 계산한다.

1. $(\omega + 2) \cdot 3$을 $\omega \cdot a + b$ 꼴로 적어라. $a$와 $b$는 유한 서수이다.
2. $(\omega + 2) \cdot \omega = \omega^2$임을 보여라.
3. $(\omega + 2) \cdot (\omega + 3)$과 $2^{\omega \cdot 2 + 3}$을 $\omega$의 거듭제곱과 유한 서수로 적어라.
4. $\alpha \ne \beta$이지만 $\alpha\omega = \beta\omega$인 무한 서수 $\alpha$, $\beta$의 예를 들어라.
:::

:::solution
합의 결합법칙과 $2 + \omega = \omega$는 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (1)과 (7)이고, 곱의 왼쪽 분배법칙과 결합법칙은 [[ordinal-multiplication|서수의 곱]]의 (5)와 (6)이다.

**(1)** $3 = 1 + 1 + 1$이므로
$$
\begin{aligned}
&(\omega + 2) \cdot 3 \\
&= (\omega + 2) + (\omega + 2) + (\omega + 2) \\
&= \omega + (2 + \omega) + (2 + \omega) + 2 \\
&= \omega \cdot 3 + 2
\end{aligned}
$$
이다.

**(2)** $\omega \preceq \omega + 2 \preceq \omega + \omega = \omega \cdot 2$이므로 서수의 곱의 (7)의 (ii)에 의해
$$
\omega \cdot \omega \preceq (\omega + 2) \cdot \omega \preceq (\omega \cdot 2) \cdot \omega
$$
이다. 서수의 곱의 (6)과 (9)에 의해 $(\omega \cdot 2) \cdot \omega = \omega \cdot (2 \cdot \omega) = \omega \cdot \omega$이므로 양 끝이 같고, 가운데도 $\omega \cdot \omega = \omega^2$이다.

**(3)** (1), (2)와 왼쪽 분배법칙에 의해
$$
\begin{aligned}
&(\omega + 2) \cdot (\omega + 3) \\
&= (\omega + 2) \cdot \omega + (\omega + 2) \cdot 3 \\
&= \omega^2 + \omega \cdot 3 + 2
\end{aligned}
$$
이다. [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 (1), (2)와 [[ordinal-exponentiation|서수의 거듭제곱]]의 (6)에 의해
$$
2^{\omega \cdot 2 + 3} = (2^{\omega})^2 \cdot 2^3 = \omega^2 \cdot 8
$$
이다.

**(4)** $\alpha = \omega$, $\beta = \omega + 2$이면 (2)에 의해 $\alpha\omega = \omega^2 = \beta\omega$이다. 오른쪽에 같은 서수를 곱한 등식에서는 양쪽이 무한 서수여도 그 서수를 지울 수 없다.
:::

:::exercise[ω에 유한 서수를 더한 것으로 나누기]
$X$를 짝지을 수 있는 집합이라 하고 $\alpha = \omega^2 \cdot 2 + \omega \cdot 3 + 4$라 하자. $0$ 이상인 정수 $n$마다 $\alpha$를 $\omega + n$으로 나눈 몫과 나머지([[ordinal-division|서수의 나눗셈]]의 (1))를 구하라.
:::

:::solution
**준비.** $k$가 자연수이면 $(\omega + n) \cdot k = \omega \cdot k + n$이다. $k = 1$이면 분명하다. $k$에서 성립하면 [[ordinal-multiplication|서수의 곱]]의 (4)의 (i)과 $n + \omega = \omega$([[laws-of-ordinal-addition|서수의 합의 법칙]]의 (7))에 의해
$$
\begin{aligned}
(\omega + n)(k + 1) &= \omega \cdot k + n + \omega + n \\
&= \omega \cdot k + \omega + n \\
&= \omega \cdot (k + 1) + n
\end{aligned}
$$
이다. 또 $\omega \preceq \omega + n \preceq \omega \cdot 2$에서 서수의 곱의 (7)의 (ii)와 $(\omega \cdot 2) \cdot \omega = \omega \cdot (2 \cdot \omega) = \omega^2$에 의해 $(\omega + n) \cdot \omega = \omega^2$이고, 결합법칙으로 $(\omega + n) \cdot (\omega \cdot 2) = \omega^2 \cdot 2$이다. 왼쪽 분배법칙으로 합치면 모든 자연수 $k$에서
$$
\begin{aligned}
&(\omega + n)(\omega \cdot 2 + k) \\
&= \omega^2 \cdot 2 + \omega \cdot k + n
\end{aligned}
$$
이다.

**$n \le 4$인 경우.** $k = 3$으로 두고 $4 - n$을 더하면
$$
(\omega + n)(\omega \cdot 2 + 3) + (4 - n) = \alpha
$$
이다. $4 - n$은 유한 서수여서 $\omega + n$보다 작다. 몫은 $\omega \cdot 2 + 3$, 나머지는 $4 - n$이다.

**$n \ge 5$인 경우.** $k = 2$로 두고 $\omega + 4$를 더하면 $n + \omega = \omega$이므로
$$
\begin{aligned}
&(\omega + n)(\omega \cdot 2 + 2) + (\omega + 4) \\
&= \omega^2 \cdot 2 + \omega \cdot 2 + n + \omega + 4 \\
&= \omega^2 \cdot 2 + \omega \cdot 3 + 4 = \alpha
\end{aligned}
$$
이다. $4 < n$이므로 $\omega + 4 \prec \omega + n$이다(서수의 합의 법칙의 (2)). 몫은 $\omega \cdot 2 + 2$, 나머지는 $\omega + 4$이다.

몫과 나머지는 하나뿐이므로 이것이 답이다. 나누는 서수가 $\omega + 4$에서 $\omega + 5$로 넘어갈 때 몫이 하나 줄고 나머지가 $0$에서 $\omega + 4$로 뛴다.
:::

:::exercise[두 배를 해도 그대로인 서수]
$X$를 짝지을 수 있는 집합이라 하고 $\alpha \in H(X)$라 하자. [[ordinal-division|서수의 나눗셈]]의 (5)에 의해 $\alpha = \omega\kappa + n$인 $\kappa \in H(X)$와 $0$ 이상인 정수 $n$이 정확히 한 쌍 있다.

1. $2 \cdot \alpha = \omega\kappa + 2n$임을 보여라.
2. $2 \cdot \alpha = \alpha$인 것은 정확히 $\alpha$가 $0$이거나 극한 서수일 때임을 증명하라.
3. $2 \cdot \alpha = \alpha \cdot 2$인 것은 정확히 $\alpha$가 유한 서수일 때임을 증명하라.
:::

:::solution
**(1)** [[ordinal-multiplication|서수의 곱]]의 (5), (6), (9)에 의해
$$
\begin{aligned}
2(\omega\kappa + n) &= (2 \cdot \omega)\kappa + 2 \cdot n \\
&= \omega\kappa + 2n
\end{aligned}
$$
이다.

**(2)** (1)과 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (2)에 의해 $2\alpha = \alpha$인 것은 정확히 $2n = n$일 때, 곧 $n = 0$일 때이다. 서수의 나눗셈의 (5)에 의해 이것은 정확히 $\alpha$가 $0$이거나 극한 서수일 때이다.

**(3)** $\alpha$가 유한 서수이면 서수의 곱의 (9)에 의해 양쪽이 같다. $\alpha$가 유한 서수가 아니라 하자. 그러면 $\kappa \ne 0$이고 $\omega \preceq \omega\kappa$이므로(서수의 곱의 (7)의 (iii)) $n + \omega\kappa = \omega\kappa$이다(서수의 합의 법칙의 (7)). 따라서
$$
\begin{aligned}
\alpha \cdot 2 &= \omega\kappa + n + \omega\kappa + n \\
&= \omega\kappa + \omega\kappa + n
\end{aligned}
$$
이다. $2n$은 유한 서수이고 $\omega\kappa$는 $\omega$ 이상이므로 $2n \prec \omega\kappa \preceq \omega\kappa + n$이다. 서수의 합의 법칙의 (2)에 의해
$$
\begin{aligned}
2 \cdot \alpha &= \omega\kappa + 2n \\
&\prec \omega\kappa + (\omega\kappa + n) = \alpha \cdot 2
\end{aligned}
$$
이므로 둘은 다르다.
:::

:::exercise[극한 서수들이 이루는 줄]
$X$를 짝지을 수 있는 집합이라 하고 $L$을 $X$의 극한 서수 전체의 집합이라 하자.

1. $\kappa$를 $\omega\kappa$로 보내는 함수가 $H(X)$에서 $L \cup \{0\}$으로의 순서동형사상임을 보여라.
2. $L$도 $H(X)$와 순서동형임을 보여라.
3. $\alpha \in L$이라 하자. $\alpha$보다 작은 극한 서수가 있고 그 가운데 가장 큰 것이 없는 것은, 정확히 $\alpha = \omega^2 \cdot \mu$이고 $\mu \ne 0$인 $\mu \in H(X)$가 있을 때임을 증명하라.
:::

:::solution
**(1)** [[ordinal-division|서수의 나눗셈]]의 (5)에서 나머지가 $0$인 서수, 곧 $\omega\kappa$ 꼴의 서수는 정확히 $0$과 극한 서수들이다. 그래서 이 함수의 상은 $L \cup \{0\}$이다. [[ordinal-multiplication|서수의 곱]]의 (7)의 (i)에 의해 엄격하게 순서를 지키므로 상으로의 순서동형사상이다([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (i)).

**(2)** $\kappa$를 $1 + \kappa$로 보내는 함수는 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (2)에 의해 엄격하게 순서를 지킨다. 그 상은 $0$이 아닌 서수 전체이다. $1 \preceq 1 + \kappa$이므로 $0$은 상에 들지 않고, $\beta \ne 0$이면 $1 \preceq \beta$이므로 $1 + \kappa = \beta$인 $\kappa$가 있기 때문이다(서수의 합의 법칙의 (4)). (1)의 순서동형사상은 $0$만 $0$으로 보내므로, 둘을 합성한 함수, 곧 $\kappa$를 $\omega(1 + \kappa)$로 보내는 함수는 $H(X)$에서 $L$로의 순서동형사상이다.

**(3)** (1)에 의해 $\alpha = \omega\kappa$인 $\kappa \ne 0$이 있고, $\alpha$보다 작은 극한 서수는 정확히 $0 \prec \eta \prec \kappa$인 $\eta$에 대한 $\omega\eta$들이다. 이 대응은 순서를 지키므로, 문제의 조건은 $E = \{\eta : 0 \prec \eta \prec \kappa\}$가 공집합이 아니고 최대 원소를 갖지 않는다는 것과 같다.

- $\kappa$가 다음 서수 $\eta_0 + 1$이면 $\eta_0 = 0$일 때 $E = \emptyset$이고, $\eta_0 \ne 0$일 때 $\eta_0$이 $E$의 최대 원소이다.
- $\kappa$가 극한 서수이면 $1 \in E$이고, $\eta \in E$이면 $\eta + 1 \in E$이므로([[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (2)) 최대 원소가 없다.

그래서 조건은 정확히 $\kappa$가 극한 서수라는 것이고, 다시 (1)에 의해 이것은 정확히 $\kappa = \omega\mu$이고 $\mu \ne 0$인 $\mu$가 있다는 것이다. 이때 $\alpha = \omega(\omega\mu) = \omega^2 \cdot \mu$이다. 거꾸로 $\alpha = \omega^2 \cdot \mu = \omega(\omega\mu)$이고 $\mu \ne 0$이면, (1)의 함수가 단사이므로 $\kappa = \omega\mu$이고 이것은 극한 서수이다.
:::

:::exercise[실수 직선 위에 그린 서수의 곱]
실수의 부분집합에 보통의 순서를 주고, 순서형은 $\operatorname{ot}_{\mathbb{N}}$으로 잰다.

1. $E = \{m - \tfrac{1}{n} : m, n \in \mathbb{N}\}$이 정렬집합이고 순서형이 $\omega^2$임을 증명하라.
2. 구간 $[0, 1]$의 부분집합으로 순서형이 $\omega^2 + 1$인 것을 하나 만들어라.
3. $\mathbb{R}$의 부분집합으로 순서형이 $\omega^3$인 것을 하나 만들어라.
:::

:::solution
**(1)** $\mathbb{N} \times \mathbb{N}$의 사전식 순서에서 $(m, n)$이 $(m', n')$보다 앞이라 하자. $m = m'$이고 $n < n'$이면 $m - \tfrac{1}{n} < m - \tfrac{1}{n'}$이다. $m < m'$이면 $m \le m' - 1$이므로
$$
m - \tfrac{1}{n} < m \le m' - 1 \le m' - \tfrac{1}{n'}
$$
이다. 따라서 $(m, n)$을 $m - \tfrac{1}{n}$로 보내는 함수는 엄격하게 순서를 지키고, $(\mathbb{N} \times \mathbb{N}, \preceq_{\mathrm{lex}})$에서 $E$로의 순서동형사상이다([[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (i)). 앞의 것은 정렬집합이므로 $E$도 그렇고, [[ordinal-multiplication|서수의 곱]]의 (1)에 의해 $E$의 순서형은 $\omega \cdot \omega = \omega^2$이다.

**(2)** $E$의 원소는 모두 $0$ 이상이다. $x \ge 0$에서 $g(x) = \tfrac{x}{1 + x} = 1 - \tfrac{1}{1 + x}$로 정한 함수는 순증가이고 $0 \le g(x) < 1$이다. 그래서 $g(E)$는 $[0, 1)$의 부분집합이고 순서형이 $\omega^2$이다. $g(E) \cup \{1\}$에서는 $1$이 최대 원소이고 그 앞의 원소 전체가 $g(E)$이므로, [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (i)에 의해 순서형이 $\omega^2 + 1$이다.

**(3)** $F = \{k + g(x) : k \in \mathbb{N},\ x \in E\}$라 하자. $k < k'$이면 $k + g(x) < k + 1 \le k' + g(x')$이고, $k = k'$이면 $x < x'$일 때 $k + g(x) < k + g(x')$이다. 그러므로 $(k, x)$를 $k + g(x)$로 보내는 함수는 $(\mathbb{N} \times E, \preceq_{\mathrm{lex}})$에서 $F$로의 순서동형사상이다. 서수의 곱의 (1)에 의해 $F$의 순서형은 $\omega^2 \cdot \omega$이고, [[ordinal-exponentiation|서수의 거듭제곱]]의 (5)의 (i)에 의해 $\omega^3$이다. (1)의 줄을 길이 $1$인 구간 안에 눌러 담은 다음 그 사본을 자연수만큼 늘어놓은 것이다.
:::

:::exercise[2의 거듭제곱이 지수와 같아지는 서수]
$X$를 짝지을 수 있는 집합이라 하고 $X$의 서수에서 생각한다.

1. $\kappa \in H(X)$이고 $n$이 $0$ 이상인 정수이면 $2^{\omega\kappa + n} = \omega^\kappa \cdot 2^n$임을 보여라.
2. $\alpha \prec \omega^\omega$이고 $2^\alpha = \alpha$인 $\alpha$를 모두 구하라.
:::

:::solution
**(1)** [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 (1)과 (2), [[ordinal-exponentiation|서수의 거듭제곱]]의 (6)의 $2^\omega = \omega$에 의해
$$
2^{\omega\kappa + n} = (2^\omega)^\kappa \cdot 2^n = \omega^\kappa \cdot 2^n
$$
이다.

**(2)** 답은 $\alpha = \omega$ 하나이다. $2^\omega = \omega$이고 $\omega = \omega^1 \prec \omega^\omega$이므로 $\omega$는 해이다(서수의 지수법칙의 (3)의 (i)).

거꾸로 $\alpha \prec \omega^\omega$이고 $2^\alpha = \alpha$라 하자. [[ordinal-division|서수의 나눗셈]]의 (5)로 $\alpha = \omega\kappa + n$이라 적으면 (1)에 의해 $\omega^\kappa \cdot 2^n = \omega\kappa + n$이다.

- $\kappa = 0$이면 $2^n = n$인데, 모든 정수 $n \ge 0$에서 $n < 2^n$이므로 불가능하다.
- $\kappa \ne 0$이고 $n \ge 1$이면, $\omega^\kappa$는 극한 서수이고(서수의 지수법칙의 (4)) $\omega^\kappa \cdot 2^n$도 극한 서수이다([[ordinal-multiplication|서수의 곱]]의 (8)). 그런데 $\omega\kappa + n$은 서수의 나눗셈의 (5)에 의해 극한 서수가 아니다. 불가능하다.
- $\kappa \ne 0$이고 $n = 0$이면 $\omega^\kappa = \alpha \prec \omega^\omega$이므로 $\kappa \prec \omega$이다(서수의 지수법칙의 (3)의 (i)). $\kappa$가 $2$ 이상이면 $\omega\kappa \prec \omega \cdot \omega = \omega^2 \preceq \omega^\kappa$이므로 $\omega^\kappa = \omega\kappa$일 수 없다. 남는 것은 $\kappa = 1$, 곧 $\alpha = \omega$이다.

$\alpha \prec \omega^\omega$라는 조건은 마지막 경우에 $\kappa$가 유한 서수임을 얻는 데에 쓰였다.
:::
