---
title: 나눈 차와 뉴턴 꼴
title_en: Divided Differences and the Newton Form
aliases: [나눈 차, 나눗차, 뉴턴 보간, 보간다항식의 뉴턴 꼴, divided difference, Newton interpolation, Newton form]
kind: definition
field: numerical-analysis
msc: ["41A05", "65D05"]
level: undergrad
summary: "마디 k + 1 개에서의 보간다항식의 k 차 계수를 나눈 차로 정의한다. 나눈 차가 마디의 순서와 무관하고, 한 단계 낮은 두 나눈 차의 차를 끝 마디의 차로 나눈 것이라는 점화식을 만족하며, 보간다항식을 마디를 하나씩 더해 가는 꼴로 적게 해 준다는 것을 증명한다. 보간의 오차를 마디 하나를 더한 나눈 차로 정확히 적는다."
requires: [real-number-arithmetic, real-valued-function, polynomial-function, product-of-polynomial-functions, roots-of-polynomial-function, coefficients-of-polynomial-function, telescoping-sum, series-indexed-from-zero, polynomial-interpolation]
sources:
  - ref: dionne-numerical-analysis
    loc: "Newton Interpolation 절, 정의 interpolation_A.tex:101–110, 정리 111–146, 비고 235–268, 증명 1322–1384, 표의 예 528–558, Exercises 절 1582–1811, 2077–2117"
    checked: original
    note: "나눈 차를 보간다항식의 x^k 의 계수로 정하고 뉴턴 꼴, 점화식, 오차의 식을 정리로 둔다. 출처는 겹친 마디까지 함께 다루고, 이 항목은 서로 다른 마디만 다룬다. 계수를 값의 합으로 쓴 식은 연습문제(1582 줄부터)에 있다. 반례 '값이 부호를 바꾸는 자료의 나눈 차'와 같은 생각이 연습문제(1615 줄부터)에 있다. 528–558행의 예는 네 점의 자료로 나눈 차의 표를 만들어 뉴턴 꼴을 적고, 예시 '네 점의 나눈 차 표'와 같은 종류이며 자료는 다르다. 1739행부터의 연습문제는 여섯 점의 표이다. 1589–1612행과 1629–1655행은 차수가 낮은 다항식에서 나눈 차가 0 이고 x^n 에서 1 이라는 것으로 (6)의 뒷부분과 같다. 1671–1737행은 마디가 0, 1, …, m 일 때의 나눈 차를 이항계수로 적고, 2077–2117행은 삼차 나눈 차가 모두 1 이고 세 점의 값이 주어진 다항식을 구한다."
  - ref: vaes-numerical-analysis
    loc: "Gregory–Newton interpolation 절의 Non-equidistant nodes 소절, notes/mainmatter/interpolation_approximation.typ:226–354"
    checked: original
    note: "나눈 차를 점화식으로 정하고 뉴턴 꼴을 증명하며, 네 점의 자료로 표를 만든다. 예시 '네 점의 나눈 차 표'도 네 점의 표이고 자료는 다르다. (1)의 식과 순서를 바꾸어도 같다는 것은 이 장의 연습문제(1216–1244)이고 풀이가 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수, $t^k$, $\mathcal{P}_n$, $t - c$는 [[polynomial-function|다항함수]]의 것이고, 계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], 마디의 열, $\mathsf{w}_X$, $\mathsf{w}_{X,j}$, 보간다항식 $P_X f$와 함수의 합 $\sum_{j=0}^{n} c_j g_j$는 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]]의 것이다. $S \subseteq \mathbb{R}$이고 $f : S \to \mathbb{R}$라 하며, 아래에 나오는 마디는 모두 $S$의 원소이다. $k$는 $0$ 이상인 정수이다.

**나눈 차.** $X = (x_0, \dots, x_k)$가 마디의 열일 때, $P_X f \in \mathcal{P}_k$의 $t^k$의 계수를 $x_0, \dots, x_k$에서의 $f$의 $k$차 **나눈 차**(divided difference)라 하고
$$
f[x_0, x_1, \dots, x_k]
$$
로 쓴다. 대괄호 안에 다항식의 부정원을 적는 $R[X]$와는 다른 기호이다.

다음이 성립한다.

1. (값으로 쓴 식) $X = (x_0, \dots, x_k)$이면
   $$
   \begin{aligned}
   f[x_0, \dots, x_k] &= \sum_{j=0}^{k} \frac{f(x_j)}{\mathsf{w}_{X,j}(x_j)} \\
   &= \sum_{j=0}^{k} \frac{f(x_j)}{\mathsf{w}_X'(x_j)}
   \end{aligned}
   $$
   이다. 따라서 나눈 차는 $f$에 대하여 선형이다. 곧 $g : S \to \mathbb{R}$이고 $\alpha$, $\beta$가 실수이면 $\alpha f + \beta g$의 나눈 차는 $\alpha f[x_0, \dots, x_k] + \beta g[x_0, \dots, x_k]$이다.
2. (순서와 무관) $x_0, \dots, x_k$를 다른 순서로 늘어놓아도 나눈 차는 같다.
3. (점화식) $f[x_0] = f(x_0)$이고, $k \ge 1$이면
   $$
   \begin{aligned}
   &f[x_0, \dots, x_k] \\
   &= \frac{f[x_1, \dots, x_k]}{x_k - x_0} \\
   &\quad - \frac{f[x_0, \dots, x_{k-1}]}{x_k - x_0}
   \end{aligned}
   $$
   이다. 특히 $f[x_0, x_1] = \dfrac{f(x_1) - f(x_0)}{x_1 - x_0}$이다.
4. (**뉴턴 꼴**, Newton form) $X = (x_0, \dots, x_n)$이 마디의 열이면
   $$
   \begin{aligned}
   &P_X f = \sum_{k=0}^{n} f[x_0, \dots, x_k] \\
   &\qquad \cdot (t - x_0) \cdots (t - x_{k-1})
   \end{aligned}
   $$
   이다. $k = 0$인 항의 곱은 빈 곱 $t^0$이다. $n \ge 1$이고 $X^- = (x_0, \dots, x_{n-1})$이면 $P_X f = P_{X^-} f + f[x_0, \dots, x_n]\,\mathsf{w}_{X^-}$이다.
5. (보간 오차의 식) $X = (x_0, \dots, x_n)$이 마디의 열이고 $x \in S$가 마디가 아니면
   $$
   \begin{aligned}
   &f(x) - P_X f(x) \\
   &\quad = f[x_0, \dots, x_n, x]\,\mathsf{w}_X(x)
   \end{aligned}
   $$
   이다.
6. (다항함수의 나눈 차) $f$가 $\mathcal{P}_k$의 원소 $p$의 $S$로의 제한이면 $f[x_0, \dots, x_k]$는 $p$의 $t^k$의 계수이다. 특히 $k \ge 1$이고 $p \in \mathcal{P}_{k-1}$이면 $0$이고, $p = t^k$이면 $1$이다.
:::

:::english
Let $f : S \to \mathbb{R}$ with $S \subseteq \mathbb{R}$, and let all nodes below lie in $S$. For distinct $x_0, \dots, x_k$ and $X = (x_0, \dots, x_k)$, the **divided difference** $f[x_0, \dots, x_k]$ is the coefficient of $t^k$ in the interpolating polynomial $P_X f \in \mathcal{P}_k$.

1. $f[x_0, \dots, x_k] = \sum_{j=0}^{k} f(x_j)/\mathsf{w}_{X,j}(x_j) = \sum_{j=0}^{k} f(x_j)/\mathsf{w}_X'(x_j)$, so divided differences are linear in $f$.
2. The divided difference does not depend on the order of the nodes.
3. $f[x_0] = f(x_0)$, and for $k \ge 1$, $f[x_0, \dots, x_k] = \bigl(f[x_1, \dots, x_k] - f[x_0, \dots, x_{k-1}]\bigr)/(x_k - x_0)$.
4. (**Newton form**) If $X = (x_0, \dots, x_n)$, then $P_X f = \sum_{k=0}^{n} f[x_0, \dots, x_k](t - x_0)\cdots(t - x_{k-1})$. For $n \ge 1$ and $X^- = (x_0, \dots, x_{n-1})$ we have $P_X f = P_{X^-} f + f[x_0, \dots, x_n]\,\mathsf{w}_{X^-}$.
5. If $x \in S$ is not a node, then $f(x) - P_X f(x) = f[x_0, \dots, x_n, x]\,\mathsf{w}_X(x)$.
6. If $f$ is the restriction of $p \in \mathcal{P}_k$, then $f[x_0, \dots, x_k]$ is the coefficient of $t^k$ in $p$. In particular it is $0$ if $k \ge 1$ and $p \in \mathcal{P}_{k-1}$, and $1$ if $p = t^k$.
:::

## 직관

라그랑주 꼴에서는 마디를 하나 더할 때 라그랑주 다항함수가 모두 바뀝니다. 뉴턴 꼴은 이미 구한 것을 버리지 않습니다. 마디 $x_0, \dots, x_{n-1}$에서 맞는 다항식에 이 마디들에서 모두 $0$인 $\mathsf{w}_{X^-}$의 상수배를 더하면 앞의 값은 그대로이고, 상수 하나로 새 마디의 값을 맞춥니다. 그 상수가 나눈 차입니다.

$f[x_0, x_1]$은 두 점을 잇는 직선의 기울기입니다. $f[x_0, x_1, x_2]$는 기울기의 차를 다시 나눈 것이고, 세 점을 지나는 이차함수의 이차항의 계수입니다. 점화식 덕분에 이 수들을 표 하나로 차례차례 셈할 수 있습니다.

(5)는 (4)를 거꾸로 읽은 것입니다. $x$를 마지막 마디로 더한 다항식은 $x$에서 $f$와 값이 같으므로, 더해진 항의 $x$에서의 값이 바로 더하기 전의 오차입니다.

## 성질의 증명

:::idea
나눈 차를 계수로 정했으므로 순서와 무관하다는 것은 바로 나옵니다. 점화식은 두 보간다항식을 이어 붙여 하나를 만드는 식에서 계수를 읽은 것입니다.
:::

:::hint
$q$가 $x_1, \dots, x_k$에서, $r$이 $x_0, \dots, x_{k-1}$에서 $f$와 같을 때, $(t - x_0)q$와 $(t - x_k)r$의 차를 가운데 마디에서 셈해 보세요.
:::

:::hint
뉴턴 꼴에서는 $P_X f - P_{X^-} f$의 근을 찾고, $\mathsf{w}_{X^-}$의 상수배를 뺀 것이 $\mathcal{P}_{n-1}$에 들게 하세요.
:::

:::proof
다항함수의 합과 스칼라배의 계수는 다항함수의 계수와 차수의 (3)의 (i)에 의해 계수의 합과 스칼라배이다. 0부터의 유한 합 $\sum_{j=0}^{k} c_j g_j$의 계수도 끝항을 하나씩 떼면 $g_j$의 계수에 $c_j$를 곱해 더한 것이다.

**1의 증명.** 다항식 보간과 라그랑주 꼴의 (2)에 의해 $P_X f = \sum_{j=0}^{k} f(x_j)\,\ell_j$이고, 그 (1)에 의해 $\ell_j$의 $t^k$의 계수는 $1/\mathsf{w}_{X,j}(x_j)$이다. 그 (5)의 (ii)에 의해 $\mathsf{w}_{X,j}(x_j) = \mathsf{w}_X'(x_j)$이다. 선형이라는 것은 이 식에서 바로 나온다.

**2의 증명.** 다항식 보간과 라그랑주 꼴의 (3)의 (iii)에 의해 보간다항식이 마디의 순서와 무관하다.

**3의 증명.** $P_{(x_0)} f$는 값이 $f(x_0)$인 상수함수이므로 $f[x_0] = f(x_0)$이다. $k \ge 1$이라 하고 $q = P_{(x_1, \dots, x_k)} f$, $r = P_{(x_0, \dots, x_{k-1})} f$라 하자. 둘 다 $\mathcal{P}_{k-1}$의 원소이다.
$$
p = \frac{(t - x_0)\,q - (t - x_k)\,r}{x_k - x_0}
$$
로 두면 $p \in \mathcal{P}_k$이고 다음이 성립한다.
$$
\begin{aligned}
p(x_0) &= \frac{-(x_0 - x_k)\,r(x_0)}{x_k - x_0} \\
&= r(x_0) = f(x_0), \\
p(x_k) &= \frac{(x_k - x_0)\,q(x_k)}{x_k - x_0} \\
&= q(x_k) = f(x_k)
\end{aligned}
$$
이고, $1 \le i \le k - 1$이면 $q(x_i) = r(x_i) = f(x_i)$이므로
$$
\begin{aligned}
p(x_i) &= \frac{(x_i - x_0) - (x_i - x_k)}{x_k - x_0}\,f(x_i) \\
&= f(x_i)
\end{aligned}
$$
이다. 따라서 보간의 유일에 의해 $p = P_X f$이다. $q$의 $t^k$의 계수는 $0$이므로 다항함수의 계수와 차수의 (3)의 (iii)에 의해 $(t - x_0)q$의 $t^k$의 계수는 $q$의 $t^{k-1}$의 계수, 곧 $f[x_1, \dots, x_k]$이다. 같은 까닭으로 $(t - x_k)r$의 $t^k$의 계수는 $f[x_0, \dots, x_{k-1}]$이다. $p$의 $t^k$의 계수를 읽으면 점화식이다.

**4의 증명.** 둘째 등식을 먼저 보인다. $n \ge 1$이고
$$
\begin{aligned}
d &= P_X f - P_{X^-} f \\
&\quad - f[x_0, \dots, x_n]\,\mathsf{w}_{X^-}
\end{aligned}
$$
라 하자. 세 함수가 모두 $\mathcal{P}_n$에 들므로 $d \in \mathcal{P}_n$이다. $P_{X^-} f \in \mathcal{P}_{n-1}$이고 $\mathsf{w}_{X^-}$의 $t^n$의 계수는 $1$이므로 $d$의 $t^n$의 계수는 $0$이고, 따라서 $d \in \mathcal{P}_{n-1}$이다. 서로 다른 $n$개의 점 $x_0, \dots, x_{n-1}$에서 $d$는 $0$이므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 $d = o$이다.

첫째 등식은 $n$에 대한 귀납으로 나온다. $n = 0$이면 양쪽이 값이 $f(x_0)$인 상수함수이다. $n \ge 1$이면 $X^-$에 대한 등식에 $f[x_0, \dots, x_n]\,\mathsf{w}_{X^-}$를 더하는데, 이것이 $k = n$인 항이다.

**5의 증명.** $Z = (x_0, \dots, x_n, x)$는 마디의 열이고 $Z^- = X$이다. (4)의 둘째 등식을 $Z$에 쓰면 $P_Z f = P_X f + f[x_0, \dots, x_n, x]\,\mathsf{w}_X$이다. $x$에서의 값을 읽으면 $P_Z f(x) = f(x)$이므로 결론이 나온다.

**6의 증명.** $p \in \mathcal{P}_k$이고 마디마다 $f$와 값이 같으므로 $P_X f = p$이다. $p \in \mathcal{P}_{k-1}$이면 $t^k$의 계수는 $0$이고, $t^k$의 $t^k$의 계수는 $1$이다.
:::

## 예시와 반례

:::example[네 점의 나눈 차 표]
마디 $-2$, $0$, $1$, $3$에서 $f$의 값이 $-1$, $3$, $2$, $24$라 합니다. 왼쪽 열의 이웃한 두 수의 차를 끝 마디의 차로 나누어 다음 열을 만듭니다.

| $x_i$ | 0차 | 1차 | 2차 | 3차 |
|---|---|---|---|---|
| $-2$ | $-1$ | | | |
| $0$ | $3$ | $2$ | | |
| $1$ | $2$ | $-1$ | $-1$ | |
| $3$ | $24$ | $11$ | $4$ | $1$ |

예를 들어 마지막 행의 $4$는 $(11 - (-1))/(3 - 0)$이고 $1$은 $(4 - (-1))/(3 - (-2))$입니다. 각 열의 맨 위의 수 $-1$, $2$, $-1$, $1$이 뉴턴 꼴의 계수입니다.
$$
\begin{aligned}
p(x) &= -1 + 2(x + 2) - (x + 2)x \\
&\quad + (x + 2)x(x - 1) \\
&= x^3 - 2x + 3
\end{aligned}
$$
:::

:::example[분수함수의 나눈 차]
$f(x) = 1/x$이고 마디가 모두 $0$이 아니면
$$
f[x_0, \dots, x_k] = \frac{(-1)^k}{x_0 x_1 \cdots x_k}
$$
입니다. $k = 0$이면 정의이고, 점화식에 넣으면
$$
\begin{aligned}
&\frac{(-1)^{k-1}}{x_k - x_0} \Bigl(\frac{1}{x_1 \cdots x_k} \\
&\qquad - \frac{1}{x_0 \cdots x_{k-1}}\Bigr) \\
&\quad = \frac{(-1)^{k-1}(x_0 - x_k)}{(x_k - x_0)\,x_0 \cdots x_k}
\end{aligned}
$$
이므로 $k$에 대한 귀납으로 나옵니다.
:::

:::counterexample[값이 부호를 바꾸는 자료의 나눈 차]
값의 크기가 모두 $1$ 이하여도 나눈 차는 클 수 있습니다. 마디 $0$, $h$, $2h$에서 값이 $1$, $-1$, $1$이면 1차 나눈 차는 $-2/h$, $2/h$이고 2차 나눈 차는 $2/h^2$입니다. $h = 1/10$이면 $200$입니다. 마디가 가까우면 값의 작은 오차가 나눈 차에서 크게 불어날 수 있습니다.
:::

## 확인 질문

:::check[나눈 차 표에서 마지막 열이 모두 0 이면 무엇을 알 수 있는가?]
마지막 열은 $f[x_0, \dots, x_n]$ 하나입니다. 이것이 $0$이면 $n \ge 1$일 때 보간다항식의 차수가 $n - 1$ 이하이거나 보간다항식이 영함수입니다. 자료가 $\mathcal{P}_{n-1}$의 원소 하나로 이미 맞는다는 뜻입니다. $f$ 자신이 다항함수라는 뜻은 아닙니다. 마디가 아닌 곳의 값은 자료에 들어 있지 않습니다.
:::

:::check[f 의 값이 f(x) = x² 일 때 1차 나눈 차는 무엇인가?]
$(x_1^2 - x_0^2)/(x_1 - x_0) = x_0 + x_1$입니다. 2차 나눈 차는 $\bigl((x_1 + x_2) - (x_0 + x_1)\bigr)/(x_2 - x_0) = 1$이고, 3차부터는 모두 $0$입니다. (6)과 맞습니다.
:::
