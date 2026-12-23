---
title: 보간 구적과 뉴턴–코츠 공식
title_en: Interpolatory Quadrature and the Newton–Cotes Formulas
aliases: [보간 구적, 뉴턴–코츠 공식, 구적의 무게, 불 공식, interpolatory quadrature, Newton–Cotes formula, quadrature weights, Simpson's 3/8 rule, Boole's rule]
kind: theorem
field: numerical-analysis
msc: ["65D30", "65D32", "41A55"]
level: undergrad
summary: "함수의 적분을 그 보간다항식의 적분으로 어림하는 보간 구적을 정의한다. 무게는 차수가 낮은 다항식에서 정확하다는 조건으로 하나로 정해지고, 마디가 대칭이면 정확한 차수가 하나 늘 수 있다. 같은 간격의 마디에서 처음 네 뉴턴–코츠 공식의 무게를 구하고, 아홉 점 공식에 음수인 무게가 나타난다는 것과 무게의 절댓값의 합이 값의 오차를 누르는 상수라는 것을 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, absolute-value, triangle-inequality, power-of-a-real-number, interval, finite-sum-of-reals, series-indexed-from-zero, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, factorial-from-zero, continuous-function, derivative, higher-derivative, taylor-theorem, taylor-polynomial, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, finite-sums-of-functions, continuous-implies-integrable, change-of-variables, fundamental-theorem-of-calculus-first-form, polynomial-function, coefficients-of-polynomial-function, polynomial-interpolation, interpolation-error-formula]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "The closed Newton--Cotes method 절, notes/mainmatter/numerical_integration.typ:90–155, 구간을 옮기는 식 74–88; Exercises 절, 1057–1059, 1081–1086, 1150–1176"
    checked: original
    note: "구간 [−1, 1] 에서 보간다항식의 적분으로 공식을 정하고 (3)의 네 공식의 무게를 적는다. 무게를 셈하는 과정은 적지 않는다. 133–140행의 비고가 마디와 무게가 대칭이면 홀함수에서 정확하다는 것으로 심프슨 공식과 불 공식의 차수를 설명하고, (2)의 (ii)와 같은 까닭이다. 142–150행은 마디가 많아지면 음수인 무게가 나타난다고 적는다. (4)의 무게는 이 항목이 셈했다. 1081–1086행과 1150–1176행의 연습문제는 −1/2, 0, 1/2 을 마디로 하는 공식을 구하고, 가운데 무게가 −2/3 이다. 74–88행은 적분을 [−1, 1] 로 옮기는 치환이고, 확인 질문 '구간을 옮기고 늘리면 무게는 어떻게 바뀌는가?'와 같은 셈이다."
  - ref: dionne-numerical-analysis
    loc: "Closed and Open Newton-Cotes Formulae 절, diff_int.tex:542–562, 720–787; Gaussian Quadrature 절, diff_int.tex:1637–1657; Exercises 절, diff_int.tex:3327–3364, 3412–3449, 3516–4087"
    checked: original
    note: "닫힌 뉴턴–코츠 공식을 두 끝점을 마디로 품는 보간다항식의 적분으로, 열린 공식을 마디가 모두 안쪽에 있는 것으로 정한다. 3327행부터의 연습문제가 [0, 1] 의 다섯 점 공식이 차수 4 이하의 다항식에서 정확하다는 것을 단항식마다 확인하게 하고 [a, b] 로 옮긴다. (3)의 n = 4 와 같은 공식이고, 단항식에서 확인하는 길도 (3)의 증명과 같다. 3516행부터의 연습문제는 구간을 셋으로 나눈 안쪽의 두 점을 마디로 하는 공식이고 예시 '두 끝점이 마디가 아닌 공식'과 같은 공식이다. 3626행부터의 연습문제는 구간을 넷으로 나눈 안쪽의 세 점의 공식이고 가운데 무게가 음수이다. 3807행과 3922행부터는 구간 밖의 마디를 허락하고, 3412행부터는 가중치 x 가 든 적분이다. 4050–4087행은 서로 다른 마디마다 (1)의 무게가 있다는 것을 방데르몽드 행렬로 보이고, 1637–1657행도 그 연립방정식을 적는다. 720–787행의 중점 공식은 확인 질문 '마디가 하나이면 보간 구적은 무엇인가?'에서 마디가 가운데 점인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $n$은 $0$ 이상인 정수이다. $X = (x_0, \dots, x_n)$은 $[a, b]$의 원소로 된 마디의 열이고, 라그랑주 다항함수 $\ell_j$, 보간다항식 $P_X f$, 마디 다항식 $\mathsf{w}_X$는 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]]의 것이다. $\mathcal{P}_n$과 $t^k$, $t - c$는 [[polynomial-function|다항함수]]의 것이고, 다항함수 $p$에 대하여 $\int_a^b p$는 $[a, b]$로 제한한 함수의 [[riemann-integral|리만 적분]]이다.

**보간 구적.** 실수
$$
w_j = \int_a^b \ell_j \qquad (0 \le j \le n)
$$
를 $X$의 $[a, b]$에서의 **무게**(weight)라 한다. $X$의 마디가 모두 정의역에 드는 실함수 $f$에 대하여
$$
Q_X(f) = \sum_{j=0}^{n} w_j\,f(x_j)
$$
로 정하고, $Q_X(f)$를 $X$에서의 $f$의 **보간 구적**(interpolatory quadrature)이라 한다. $Q_X(f) = \int_a^b P_X f$이다. 다음이 성립한다.

1. (정확한 차수와 무게의 유일성) $p \in \mathcal{P}_n$이면 $Q_X(p) = \int_a^b p$이다. 거꾸로 실수 $c_0, \dots, c_n$이 모든 $p \in \mathcal{P}_n$에서 $\sum_{j=0}^{n} c_j\,p(x_j) = \int_a^b p$를 만족하면 모든 $j$에서 $c_j = w_j$이다. 특히 $\sum_{j=0}^{n} w_j = b - a$이다.
2. (대칭인 마디) $0 \le j \le n$인 모든 $j$에서 $x_{n-j} = a + b - x_j$라 하자.
   - (i) 모든 $j$에서 $w_{n-j} = w_j$이다.
   - (ii) $n$이 짝수이면 모든 $p \in \mathcal{P}_{n+1}$에서 $Q_X(p) = \int_a^b p$이다.
3. (**닫힌 뉴턴–코츠 공식**) $n \ge 1$이고 $h = (b - a)/n$, $x_j = a + jh$라 하자. 이때의 $Q_X$를 $n + 1$점 **닫힌 뉴턴–코츠 공식**(closed Newton–Cotes formula)이라 한다. 무게 $(w_0, \dots, w_n)$은 다음과 같다.
   - $n = 1$이면 $\dfrac{h}{2}(1, 1)$
   - $n = 2$이면 $\dfrac{h}{3}(1, 4, 1)$
   - $n = 3$이면 $\dfrac{3h}{8}(1, 3, 3, 1)$
   - $n = 4$이면 $\dfrac{2h}{45}(7, 32, 12, 32, 7)$

   $n = 2$이면 $\mathcal{P}_3$, $n = 4$이면 $\mathcal{P}_5$의 모든 원소에서 정확하다.
4. (음수인 무게) (3)에서 $n = 8$이면 $w_{8-j} = w_j$이고
   $$
   \begin{aligned}
   &(w_0, w_1, w_2, w_3, w_4) \\
   &\quad = \frac{4h}{14175}\,(989,\ 5888, \\
   &\qquad\quad -928,\ 10496,\ -4540)
   \end{aligned}
   $$
   이다. $w_2$, $w_4$, $w_6$이 음수이고 $\sum_{j=0}^{8} |w_j| = \frac{6857}{4725}(b - a)$이다.
5. (값의 오차) $S = \sum_{j=0}^{n} |w_j|$로 두자. $f$, $g$가 $X$의 마디에서 정의된 실함수이고 $B$가 실수이며 모든 $j$에서 $|f(x_j) - g(x_j)| \le B$이면
   $$
   |Q_X(f) - Q_X(g)| \le S\,B
   $$
   이다. $S \ge b - a$이고, 등식이 성립하는 것은 정확히 모든 무게가 $0$ 이상일 때이다.
6. (오차의 상계) $f : [a, b] \to \mathbb{R}$가 $n + 1$번 미분가능하고 $[a, b]$의 모든 점에서 $|f^{(n+1)}| \le K$이면
   $$
   \begin{aligned}
   &\Bigl|\int_a^b f - Q_X(f)\Bigr| \\
   &\quad \le \frac{K}{(n + 1)!}\int_a^b |\mathsf{w}_X|
   \end{aligned}
   $$
   이다.
:::

:::english
Let $a < b$, $n \ge 0$, and let $X = (x_0, \dots, x_n)$ be distinct nodes in $[a, b]$. The numbers $w_j = \int_a^b \ell_j$ are the **weights** of $X$ on $[a, b]$, and $Q_X(f) = \sum_{j=0}^{n} w_j f(x_j) = \int_a^b P_X f$ is the **interpolatory quadrature** of $f$ at $X$.

1. $Q_X(p) = \int_a^b p$ for all $p \in \mathcal{P}_n$, and the $w_j$ are the only coefficients with this property. In particular $\sum w_j = b - a$.
2. Suppose $x_{n-j} = a + b - x_j$ for all $j$. Then (i) $w_{n-j} = w_j$; (ii) if $n$ is even, $Q_X$ is exact on $\mathcal{P}_{n+1}$.
3. (**Closed Newton–Cotes formulas**) For $n \ge 1$, $h = (b - a)/n$, $x_j = a + jh$ the weights are $\frac{h}{2}(1, 1)$ for $n = 1$, $\frac{h}{3}(1, 4, 1)$ for $n = 2$, $\frac{3h}{8}(1, 3, 3, 1)$ for $n = 3$ and $\frac{2h}{45}(7, 32, 12, 32, 7)$ for $n = 4$. The formula is exact on $\mathcal{P}_3$ for $n = 2$ and on $\mathcal{P}_5$ for $n = 4$.
4. For $n = 8$ in (3), $w_{8-j} = w_j$ and $(w_0, \dots, w_4)$ is $\frac{4h}{14175}$ times $(989, 5888, -928, 10496, -4540)$. So $w_2, w_4, w_6$ are negative, and $\sum |w_j| = \frac{6857}{4725}(b - a)$.
5. Let $S = \sum |w_j|$. If $|f(x_j) - g(x_j)| \le B$ for all $j$, then $|Q_X(f) - Q_X(g)| \le SB$. Moreover $S \ge b - a$, with equality exactly when all weights are nonnegative.
6. If $f$ is $n + 1$ times differentiable on $[a, b]$ with $|f^{(n+1)}| \le K$, then $|\int_a^b f - Q_X(f)| \le \frac{K}{(n+1)!}\int_a^b |\mathsf{w}_X|$.
:::

## 직관

적분하기 어려운 함수를 적분하기 쉬운 다항식으로 바꾸어 적분합니다. 보간다항식은 $f$의 값에 라그랑주 다항함수를 곱해 더한 것이므로, 적분하면 $f$의 값에 수를 곱해 더한 것이 됩니다. 그 수가 무게이고, $f$와 상관없이 마디와 구간만으로 정해집니다.

무게를 라그랑주 다항함수의 적분으로 직접 셈할 필요는 없습니다. (1)은 무게가 "차수 $n$ 이하의 다항식에서 정확하다"는 조건으로 하나로 정해진다고 말합니다. 그러니 어떤 방법으로든 후보를 얻으면, 그것이 $t^0, \dots, t^n$에서 맞는지만 확인하면 됩니다. (3)과 (4)의 증명이 그렇게 합니다.

마디가 구간의 가운데 점에 대칭이면 가운데 점에 대한 홀함수의 적분과 구적이 모두 $0$입니다. $n$이 짝수이면 차수 $n + 1$이 홀수이므로 한 차수를 거저 얻습니다. $n = 0$이고 마디가 가운데 점이면 값 하나로 일차함수까지 정확합니다.

(5)의 $S$는 $f$의 값이 조금 틀렸을 때 구적이 얼마나 틀릴 수 있는지를 재는 수입니다. 무게가 모두 $0$ 이상이면 $S$는 구간의 길이이고, 음수인 무게가 있으면 그보다 큽니다.

## 증명

:::idea
$P_X$가 $\mathcal{P}_n$의 원소를 바꾸지 않는다는 것이 정확한 차수를 줍니다. 무게의 유일성은 $p = \ell_j$를 넣으면 나옵니다. 뉴턴–코츠 공식의 무게는 가운데 점에 대한 거듭제곱에서 맞는지를 확인해 유일성으로 얻습니다.
:::

:::hint
(2)에서 $x$에서의 값이 $\ell_j(a + b - x)$인 다항함수는 마디 $x_i$에서 어떤 값을 갖나요?
:::

:::hint
$m = (a + b)/2$라 하면 $\mathcal{P}_n$의 원소는 $(t - m)^k$의 배수의 합으로 적힙니다. 홀수 $k$에서는 양쪽이 모두 $0$입니다.
:::

:::proof
다항함수는 연속함수이므로 $[a, b]$에서 적분가능하다([[continuous-implies-integrable|연속함수의 적분가능성]]). $P_X f = \sum_{j=0}^{n} f(x_j)\ell_j$이므로 적분의 선형성([[finite-sums-of-functions|함수의 유한 합]]의 (6)의 (iv)와 [[linearity-of-the-integral|적분의 선형성]]의 (4))에 의해 $\int_a^b P_X f = \sum_{j=0}^{n} f(x_j)w_j = Q_X(f)$이다. 같은 까닭으로 $Q_X(\alpha f + \beta g) = \alpha Q_X(f) + \beta Q_X(g)$이다.

**1의 증명.** $p \in \mathcal{P}_n$이면 다항식 보간과 라그랑주 꼴의 (3)의 (ii)에 의해 $P_X p = p$이므로 $Q_X(p) = \int_a^b P_X p = \int_a^b p$이다. $c_0, \dots, c_n$이 가정을 만족하면 $\ell_j \in \mathcal{P}_n$에 쓴다. $\ell_j(x_j) = 1$이고 $i \ne j$이면 $\ell_j(x_i) = 0$이므로 $c_j = \sum_{i=0}^{n} c_i\,\ell_j(x_i) = \int_a^b \ell_j = w_j$이다. $p = t^0$으로 두면 $\sum_{j=0}^{n} w_j = b - a$이다.

**2의 증명.** (i) $x$에서의 값이 $\ell_j(a + b - x)$인 함수를 $q$라 하자. $\ell_j$는 일차함수의 곱의 상수배이고 $(a + b - x) - x_i = -(x - x_{n-i})$이므로 $q \in \mathcal{P}_n$이다. $q(x_i) = \ell_j(x_{n-i})$는 $i = n - j$이면 $1$, 아니면 $0$이다. 보간다항식의 유일성에 의해 $q = \ell_{n-j}$이다. [[change-of-variables|치환적분]]의 (3)을 $m = -1$, $k = a + b$로 쓰면 $\int_a^b (-1)\ell_j(a + b - x)\,dx = \int_b^a \ell_j = -w_j$이므로 $w_{n-j} = w_j$이다.

(ii) $m = (a + b)/2$, $g = (t - m)^{n+1}$로 둔다. $n + 1$은 홀수이므로 $g(a + b - x) = (m - x)^{n+1} = -g(x)$이다. (i)에서 쓴 치환으로 $\int_a^b g = -\int_a^b g$이고, 따라서 $\int_a^b g = 0$이다. 또 합의 첨자를 $j$에서 $n - j$로 바꾸고 (i)을 쓰면
$$
\begin{aligned}
Q_X(g) &= \sum_{j=0}^{n} w_{n-j}\,g(x_{n-j}) \\
&= -\sum_{j=0}^{n} w_j\,g(x_j) = -Q_X(g)
\end{aligned}
$$
이므로 $Q_X(g) = 0$이다. $p \in \mathcal{P}_{n+1}$이고 $t^{n+1}$의 계수가 $c$이면, $g$의 최고차계수가 $1$이므로 $p - cg \in \mathcal{P}_n$이다. (1)에 의해 $Q_X(p) = Q_X(p - cg) + c\,Q_X(g) = \int_a^b (p - cg) = \int_a^b p$이다.

**3의 증명.** $m = (a + b)/2$로 두면 $x_j - m = (j - n/2)h$이다. $p \in \mathcal{P}_n$이면 $p^{(n+1)} = o$이므로 [[taylor-theorem|테일러 정리]]의 (3)에 의해 모든 실수 $x$에서
$$
p(x) = \sum_{k=0}^{n} \frac{p^{(k)}(m)}{k!}(x - m)^k
$$
이다($x = m$이면 바로 성립한다). 따라서 실수 $c_0, \dots, c_n$이 $0 \le k \le n$인 모든 $k$에서
$$
\sum_{j=0}^{n} c_j\,(x_j - m)^k = \int_a^b (x - m)^k\,dx
$$
를 만족하면 (1)의 가정이 성립하고 $c_j = w_j$이다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (2)에 의해 오른쪽은 $k$가 홀수이면 $0$이고, 짝수이면 $\frac{2}{k + 1}(nh/2)^{k+1}$이다. $c_j = h\gamma_j$로 두고 $h^{k+1}$로 나누면, 확인할 것은 $0 \le k \le n$에서
$$
\begin{aligned}
&\sum_{j=0}^{n} \gamma_j\Bigl(j - \frac{n}{2}\Bigr)^k \\
&\quad = \begin{cases} \dfrac{2}{k + 1}\Bigl(\dfrac{n}{2}\Bigr)^{k+1} & (k\text{가 짝수}) \\ 0 & (k\text{가 홀수}) \end{cases}
\end{aligned}
$$
이다. 진술에 적은 수들은 $\gamma_{n-j} = \gamma_j$이고 $(n - j) - n/2 = -(j - n/2)$이므로 $k$가 홀수일 때 왼쪽은 $0$이다. 짝수인 $k$는 하나씩 셈한다.

- $n = 1$: $k = 0$에서 $\frac{1}{2} \cdot 2 = 1$이다.
- $n = 2$: $k = 0$에서 $\frac{1}{3} \cdot 6 = 2$, $k = 2$에서 $\frac{1}{3} \cdot 2 = \frac{2}{3}$이다.
- $n = 3$: $k = 0$에서 $\frac{3}{8} \cdot 8 = 3$, $k = 2$에서 $\frac{3}{8}\bigl(2 \cdot \frac{9}{4} + 6 \cdot \frac{1}{4}\bigr) = \frac{9}{4} = \frac{2}{3} \cdot \frac{27}{8}$이다.
- $n = 4$: $k = 0$에서 $\frac{2}{45} \cdot 90 = 4$, $k = 2$에서 $\frac{2}{45}(56 + 64) = \frac{16}{3} = \frac{2}{3} \cdot 8$, $k = 4$에서 $\frac{2}{45}(224 + 64) = \frac{64}{5} = \frac{2}{5} \cdot 32$이다.

모두 맞는다. $n = 2$와 $n = 4$에서 정확한 차수가 하나 더 큰 것은 (2)의 (ii)이다.

**4의 증명.** (3)의 증명과 같은 조건을 $n = 8$에서 확인한다. 진술의 수를 $\gamma_j = \frac{4}{14175}\delta_j$로 적으면 짝수인 $k$에서 $\sum_{j=0}^{8} \delta_j(j - 4)^k$는 다음과 같다.

- $k = 0$: $2(989 + 5888 - 928 + 10496) - 4540 = 28350$
- $k = 2$: $2(989 \cdot 4^2 + 5888 \cdot 3^2 - 928 \cdot 2^2 + 10496) = 151200$
- $k = 4$: $2(989 \cdot 4^4 + 5888 \cdot 3^4 - 928 \cdot 2^4 + 10496) = 1451520$
- $k = 6$: $2(989 \cdot 4^6 + 5888 \cdot 3^6 - 928 \cdot 2^6 + 10496) = 16588800$
- $k = 8$: $2(989 \cdot 4^8 + 5888 \cdot 3^8 - 928 \cdot 2^8 + 10496) = 206438400$

$\frac{4}{14175}$를 곱하면 차례로 $8$, $\frac{128}{3}$, $\frac{2048}{5}$, $\frac{32768}{7}$, $\frac{524288}{9}$이고, 이것은 $\frac{2}{k + 1}4^{k+1}$이다. 따라서 적은 수가 무게이다. 절댓값의 합은 $\frac{4h}{14175}\bigl(2(989 + 5888 + 928 + 10496) + 4540\bigr) = \frac{4 \cdot 41142}{14175}h$이고, $h = (b - a)/8$을 넣으면 $\frac{6857}{4725}(b - a)$이다.

**5의 증명.** $Q_X(f) - Q_X(g) = \sum_{j=0}^{n} w_j\bigl(f(x_j) - g(x_j)\bigr)$의 절댓값은 삼각부등식에 의해 $\sum_{j=0}^{n} |w_j|\,B = SB$ 이하이다. (1)에 의해 $S - (b - a) = \sum_{j=0}^{n} (|w_j| - w_j)$이고 모든 항이 $0$ 이상이다. 이 합이 $0$인 것은 정확히 모든 $j$에서 $|w_j| = w_j$, 곧 $w_j \ge 0$일 때이다.

**6의 증명.** $f$는 미분가능하므로 연속이고 적분가능하다. [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (4)에 의해 $[a, b]$의 모든 $x$에서 $|f(x) - P_X f(x)| \le \frac{K}{(n+1)!}|\mathsf{w}_X(x)|$이다. $\int_a^b f - Q_X(f) = \int_a^b (f - P_X f)$이므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (5)와 (3)을 차례로 쓰면 된다.
:::

## 예시와 반례

:::example[두 끝점이 마디가 아닌 공식]
$[0, 3]$에서 마디를 $1$, $2$로 잡으면 무게는 (2)의 (i)에 의해 같고 합이 $3$이므로 둘 다 $\frac{3}{2}$입니다. $Q_X(f) = \frac{3}{2}(f(1) + f(2))$는 일차함수에서 정확합니다. $f = t^2$이면 $Q_X(f) = \frac{15}{2}$이고 적분은 $9$입니다.
:::

:::example[(6)의 상계와 실제 오차]
$[0, 1]$에서 마디가 $0$, $1$이면 $\int_0^1 |\mathsf{w}_X| = \int_0^1 x(1 - x)\,dx = \frac{1}{6}$이므로 $|f''| \le K$일 때 (6)의 상계는 $\frac{K}{12}$입니다. $f = t^2$이면 $K = 2$이고 상계는 $\frac{1}{6}$입니다. 실제로 $Q_X(f) = \frac{1}{2}$, $\int_0^1 f = \frac{1}{3}$이어서 차가 정확히 $\frac{1}{6}$입니다.
:::

:::counterexample[마디의 개수가 짝수일 때의 한 차수]
(2)의 (ii)에서 $n$이 짝수라는 가정을 빼면 결론이 성립하지 않을 수 있습니다. $[0, 1]$의 마디 $0$, $1$은 대칭이고 $n = 1$입니다. $t^2 \in \mathcal{P}_2$에서 구적은 $\frac{1}{2}$, 적분은 $\frac{1}{3}$입니다.
:::

:::counterexample[값의 오차가 구간의 길이보다 크게 늘어나는 경우]
$[0, 8]$에서 아홉 점 공식을 쓰고, 무게가 양수인 마디에서는 값이 $1$, 음수인 마디에서는 값이 $-1$인 함수를 $f$라 하고 $g$는 값이 $0$인 함수라 합니다. $B = 1$이고 $Q_X(f) - Q_X(g) = \frac{6857}{4725} \cdot 8 = 11.609\ldots$입니다. 무게가 모두 $0$ 이상인 공식이라면 이 차는 $8$ 이하입니다.
:::

## 확인 질문

:::check[마디가 하나이면 보간 구적은 무엇인가?]
$\ell_0 = t^0$이므로 $w_0 = b - a$이고 $Q_X(f) = (b - a)f(x_0)$입니다. 넓이가 밑변 $b - a$, 높이 $f(x_0)$인 직사각형입니다. $x_0 = (a + b)/2$이면 (2)의 (ii)에 의해 일차함수에서도 정확하고, 다른 점이면 $t$에서 정확하지 않습니다.
:::

:::check[구간을 옮기고 늘리면 무게는 어떻게 바뀌는가?]
마디를 같은 일차함수 $rt + s\,t^0$($r > 0$)으로 옮기면 무게는 모두 $r$배가 됩니다. $p \in \mathcal{P}_n$에 대하여 $q(x) = p(rx + s)$로 두면 $\int p = r\int q$이므로 $r$배한 무게가 새 구간에서 (1)의 조건을 만족하고, 유일성에 의해 그것이 새 무게입니다.
:::
