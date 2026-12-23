---
title: 반올림 모형
title_en: A Model of Rounding
aliases: [반올림 모형, 반올림 산술, 유효숫자 반올림, 정밀도, 반올림 오차, rounding model, model of rounded arithmetic, rounding to significant digits, unit roundoff, rounding error]
kind: definition
field: numerical-analysis
msc: ["65G50"]
level: undergrad
summary: 셈의 결과를 상대 오차 u 이하로 어긋나게 적는 것을 덧셈, 곱셈, 나눗셈을 대신하는 세 함수로 정의한다. 이 모형에서 여러 번 셈하면 오차의 인자가 곱해지고, 차례로 더한 합과 내적은 자료를 조금 바꾼 합과 내적의 정확한 값이다. 십진법으로 유효숫자 t 개만 남기는 반올림이 이런 함수의 예를 주며, 그 예에서 덧셈의 결합법칙이 성립하지 않는 수가 있다.
requires: [mathematical-induction, recursion-theorem, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, bernoulli-inequality, finite-product-of-reals, finite-sums-in-a-ring, natural-logarithm, real-power, floor-function, standard-inner-product]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Relative error and machine epsilon, notes/mainmatter/roundoff.typ:223–262 (상대 오차의 어림); Arithmetic operations between floating point formats, roundoff.typ:321–427 (반올림한 셈과 결합법칙); Exercises, roundoff.typ:703–708, 771–795"
    checked: original
    note: "출처는 이진 부동소수점 수의 유한집합 위에서 말하고, 셈의 결과를 가장 가까운 수로 보낸다. 상대 오차의 상한은 234–262 줄에 있다. 이 항목은 수의 집합을 정하지 않고 상대 오차의 부등식만으로 정의한다. (6)은 387–427 줄이 이진수로 보인 것(1 에 작은 수를 두 번 더하는 셈)과 같은 발상을 십진법으로 쓴 것이다. 연습문제 779–795 줄은 더할 두 수를 먼저 반올림한 뒤 더한 값의 상대 오차를 묻는다. 703–708 줄은 1 에 작은 수를 더했다가 1 을 빼는 셈이고, 반례 '작은 수를 더했다가 큰 수를 빼는 셈'과 같은 발상이다."
  - ref: dionne-numerical-analysis
    loc: "Computer Numbers, arithmetic.tex:383–471 (유효숫자로 반올림한 수의 상대 오차); Controlling Errors, arithmetic.tex:494–526 (자릿수 상실), 629–656; Exercises, arithmetic.tex:909–914, 984–990"
    checked: original
    note: "383–446 줄은 이진수로 반올림한 수의 상대 오차를 어림한다. 448–471 줄은 어떤 수가 다른 수를 'to r significant digits' 로 어림한다는 말을 오차의 부등식으로 정의하고 상대 오차가 5·10⁻ʳ 이하임을 보이며, (5)의 (ii)와 같은 셈이다. 495–514 줄은 가까운 두 수를 뺄 때 상대 오차가 커지는 것이다. 519–526 줄은 크기가 많이 다른 두 수를 더할 때 작은 수가 사라지는 것이고, 반례 '작은 수를 더했다가 큰 수를 빼는 셈'이 같은 발상이다. 629–656 줄과 연습문제 909–914, 984–990 줄은 더하는 차례에 따라 결과가 달라지는 것을 다룬다. (6)과 같은 발상이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]], $\lfloor x \rfloor$는 [[floor-function|바닥 함수]], $\ln$은 [[natural-logarithm|자연로그]]의 것이고, 정수 $k$에 대한 $10^k$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

**반올림 산술.** $u$가 $0 \le u < 1$인 실수라 하자. 두 실수의 순서쌍에서 실수를 주는 함수 $\mathsf{fl}_+$, $\mathsf{fl}_\times$와, 둘째 수가 $0$이 아닌 순서쌍에서 실수를 주는 함수 $\mathsf{fl}_\div$가 모든 실수 $a$, $b$에서 다음을 만족할 때, 이 세 함수를 **정밀도 $u$인 반올림 산술**(rounded arithmetic with unit roundoff $u$)이라 한다. 셋째 부등식은 $b \ne 0$인 $b$에서의 것이다.
$$
\begin{aligned}
|\mathsf{fl}_+(a, b) - (a + b)| &\le u\,|a + b|, \\
|\mathsf{fl}_\times(a, b) - ab| &\le u\,|ab|, \\
|\mathsf{fl}_\div(a, b) - a/b| &\le u\,|a/b|
\end{aligned}
$$
뺄셈은 $\mathsf{fl}_+(a, -b)$로 한다. 세 함수의 값을 $a + b$, $ab$, $a/b$를 **반올림해 셈한 값**이라 한다.

**차례로 셈하기.** $n$이 자연수이고 $a_1, \dots, a_n$이 실수의 열이면, $s_1 = a_1$이고 $k < n$에서 $s_{k+1} = \mathsf{fl}_+(s_k, a_{k+1})$인 $s_1, \dots, s_n$이 하나로 정해진다([[recursion-theorem|재귀 정리]]). $s_n$을 이 열의 **차례로 셈한 합**이라 한다. $x, y \in \mathbb{R}^n$이면, $k$번째 항이 $\mathsf{fl}_\times(x_k, y_k)$인 열의 차례로 셈한 합을 $x$와 $y$의 **차례로 셈한 내적**이라 한다.

**유효숫자 반올림.** $t$가 자연수라 하자. 실수 $x \ne 0$에 대하여 $e(x) = \lfloor \ln |x| / \ln 10 \rfloor + 1$로 두고
$$
\begin{aligned}
\operatorname{rd}_t(x) &= 10^{e(x) - t} \\
&\quad \cdot \Bigl\lfloor 10^{t - e(x)} x + \frac{1}{2} \Bigr\rfloor
\end{aligned}
$$
로 정하며, $\operatorname{rd}_t(0) = 0$으로 정한다. $\operatorname{rd}_t(x)$를 $x$를 **유효숫자 $t$개로 반올림한 수**라 한다.

다음이 성립한다. (1)–(4)에서 $\mathsf{fl}_+$, $\mathsf{fl}_\times$, $\mathsf{fl}_\div$는 정밀도 $u$인 반올림 산술이다.

1. (오차의 인자) 실수 $a$, $b$마다 $|\delta| \le u$이고 $\mathsf{fl}_+(a, b) = (a + b)(1 + \delta)$인 실수 $\delta$가 있다. $\mathsf{fl}_\times(a, b)$와 $ab$, $b \ne 0$일 때 $\mathsf{fl}_\div(a, b)$와 $a/b$에서도 같다. 특히 정확한 값이 $0$이면 셈한 값도 $0$이고, 정확한 값이 양수이면 셈한 값도 양수, 음수이면 음수이다.
2. (인자의 곱) $k$가 $0$ 이상인 정수이고 $\delta_1, \dots, \delta_k$가 모두 $|\delta_i| \le u$인 실수이면
   $$
   \begin{aligned}
   &|(1 + \delta_1) \cdots (1 + \delta_k) - 1| \\
   &\quad \le (1 + u)^k - 1
   \end{aligned}
   $$
   이다. $ku < 1$이면 오른쪽은 $\dfrac{ku}{1 - ku}$ 이하이다.
3. (차례로 셈한 합) $s$가 $a_1, \dots, a_n$의 차례로 셈한 합이면, 모든 $k$에서 $|\eta_k| \le (1 + u)^{n-1} - 1$이고
   $$
   s = \sum_{k=1}^{n} a_k (1 + \eta_k)
   $$
   인 실수 $\eta_1, \dots, \eta_n$이 있다. 따라서 다음이 성립한다.
   $$
   \begin{aligned}
   &\Bigl| s - \sum_{k=1}^{n} a_k \Bigr| \\
   &\quad \le \bigl( (1 + u)^{n-1} - 1 \bigr) \sum_{k=1}^{n} |a_k|
   \end{aligned}
   $$
4. (차례로 셈한 내적) $c$가 $x, y \in \mathbb{R}^n$의 차례로 셈한 내적이면, 모든 $k$에서 $|\eta_k| \le (1 + u)^n - 1$이고 $c = \sum_{k=1}^{n} x_k (1 + \eta_k) y_k$인 실수 $\eta_1, \dots, \eta_n$이 있다. 곧 $c$는 $k$번째 성분이 $x_k(1 + \eta_k)$인 벡터와 $y$의 [[standard-inner-product|표준내적]]의 정확한 값이다. 따라서 다음이 성립한다.
   $$
   \begin{aligned}
   &|c - \langle x, y \rangle| \\
   &\quad \le \bigl( (1 + u)^n - 1 \bigr) \sum_{k=1}^{n} |x_k y_k|
   \end{aligned}
   $$
5. (유효숫자 반올림) $t$가 자연수이고 $x$가 실수라 하자.
   - (i) $x \ne 0$이면 $e(x)$는 $10^{e - 1} \le |x| < 10^e$인 하나뿐인 정수 $e$이다.
   - (ii) $|\operatorname{rd}_t(x) - x| \le 5 \cdot 10^{-t}\, |x|$이다.
   - (iii) $x \ne 0$이고 $10^{t - e(x)} x$가 정수이면 $\operatorname{rd}_t(x) = x$이다.
   - (iv) $\mathsf{fl}_+(a, b) = \operatorname{rd}_t(a + b)$, $\mathsf{fl}_\times(a, b) = \operatorname{rd}_t(ab)$, $\mathsf{fl}_\div(a, b) = \operatorname{rd}_t(a/b)$로 정한 세 함수는 정밀도 $5 \cdot 10^{-t}$인 반올림 산술이다. 이것을 **유효숫자 $t$개의 산술**이라 한다.
6. (결합법칙) 유효숫자 $2$개의 산술에서 $c = 1/25$이면 $\mathsf{fl}_+(\mathsf{fl}_+(1, c), c) = 1$이고 $\mathsf{fl}_+(1, \mathsf{fl}_+(c, c)) = 11/10$이다. 따라서 반올림해 셈한 합은 더하는 차례에 따라 달라질 수 있다.
:::

:::english
The summation symbol $\sum$ is as in the entry on finite sums in a ring, products of lists of real numbers are as in the entry on finite products of reals, $\lfloor x \rfloor$ is as in the entry on the floor function, $\ln$ is as in the entry on the natural logarithm, and $10^k$ for an integer $k$ is as in the entry on real powers of positive numbers.

**Rounded arithmetic.** Let $u$ be a real number with $0 \le u < 1$. Suppose that functions $\mathsf{fl}_+$, $\mathsf{fl}_\times$, which give a real number for each ordered pair of real numbers, and a function $\mathsf{fl}_\div$, which gives a real number for each ordered pair whose second number is not $0$, satisfy the following for all real numbers $a$, $b$. Then these three functions are called a **rounded arithmetic with unit roundoff** $u$. The third inequality is for $b \ne 0$.
$$
\begin{aligned}
|\mathsf{fl}_+(a, b) - (a + b)| &\le u\,|a + b|, \\
|\mathsf{fl}_\times(a, b) - ab| &\le u\,|ab|, \\
|\mathsf{fl}_\div(a, b) - a/b| &\le u\,|a/b|
\end{aligned}
$$
Subtraction is done by $\mathsf{fl}_+(a, -b)$. The values of the three functions are called the values of $a + b$, $ab$, $a/b$ **computed with rounding**.

**Computing in order.** If $n$ is a natural number and $a_1, \dots, a_n$ is a list of real numbers, then $s_1, \dots, s_n$ with $s_1 = a_1$ and $s_{k+1} = \mathsf{fl}_+(s_k, a_{k+1})$ for $k < n$ are uniquely determined (by the recursion theorem). We call $s_n$ the **sum computed in order** of this list. If $x, y \in \mathbb{R}^n$, then the sum computed in order of the list whose $k$-th term is $\mathsf{fl}_\times(x_k, y_k)$ is called the **inner product computed in order** of $x$ and $y$.

**Rounding to significant digits.** Let $t$ be a natural number. For a real number $x \ne 0$ put $e(x) = \lfloor \ln |x| / \ln 10 \rfloor + 1$ and define
$$
\begin{aligned}
\operatorname{rd}_t(x) &= 10^{e(x) - t} \\
&\quad \cdot \Bigl\lfloor 10^{t - e(x)} x + \frac{1}{2} \Bigr\rfloor,
\end{aligned}
$$
and define $\operatorname{rd}_t(0) = 0$. We call $\operatorname{rd}_t(x)$ the number $x$ **rounded to $t$ significant digits**.

The following hold. In (1)–(4), $\mathsf{fl}_+$, $\mathsf{fl}_\times$, $\mathsf{fl}_\div$ are a rounded arithmetic with unit roundoff $u$.

1. (Error factors) For all real numbers $a$, $b$ there is a real number $\delta$ with $|\delta| \le u$ and $\mathsf{fl}_+(a, b) = (a + b)(1 + \delta)$. The same holds for $\mathsf{fl}_\times(a, b)$ and $ab$, and for $\mathsf{fl}_\div(a, b)$ and $a/b$ if $b \ne 0$. In particular, if the exact value is $0$ then so is the computed value, if the exact value is positive then so is the computed value, and if it is negative then so is the computed value.
2. (Products of factors) If $k$ is an integer with $k \ge 0$ and $\delta_1, \dots, \delta_k$ are real numbers with $|\delta_i| \le u$ for all $i$, then
   $$
   \begin{aligned}
   &|(1 + \delta_1) \cdots (1 + \delta_k) - 1| \\
   &\quad \le (1 + u)^k - 1.
   \end{aligned}
   $$
   If $ku < 1$, the right-hand side is at most $\dfrac{ku}{1 - ku}$.
3. (Sums computed in order) If $s$ is the sum computed in order of $a_1, \dots, a_n$, then there are real numbers $\eta_1, \dots, \eta_n$ with $|\eta_k| \le (1 + u)^{n-1} - 1$ for all $k$ and
   $$
   s = \sum_{k=1}^{n} a_k (1 + \eta_k).
   $$
   Hence the following holds.
   $$
   \begin{aligned}
   &\Bigl| s - \sum_{k=1}^{n} a_k \Bigr| \\
   &\quad \le \bigl( (1 + u)^{n-1} - 1 \bigr) \sum_{k=1}^{n} |a_k|
   \end{aligned}
   $$
4. (Inner products computed in order) If $c$ is the inner product computed in order of $x, y \in \mathbb{R}^n$, then there are real numbers $\eta_1, \dots, \eta_n$ with $|\eta_k| \le (1 + u)^n - 1$ for all $k$ and $c = \sum_{k=1}^{n} x_k (1 + \eta_k) y_k$. That is, $c$ is the exact value of the standard inner product of $y$ and the vector whose $k$-th entry is $x_k(1 + \eta_k)$. Hence the following holds.
   $$
   \begin{aligned}
   &|c - \langle x, y \rangle| \\
   &\quad \le \bigl( (1 + u)^n - 1 \bigr) \sum_{k=1}^{n} |x_k y_k|
   \end{aligned}
   $$
5. (Rounding to significant digits) Let $t$ be a natural number and let $x$ be a real number.
   - (i) If $x \ne 0$, then $e(x)$ is the unique integer $e$ with $10^{e - 1} \le |x| < 10^e$.
   - (ii) $|\operatorname{rd}_t(x) - x| \le 5 \cdot 10^{-t}\, |x|$.
   - (iii) If $x \ne 0$ and $10^{t - e(x)} x$ is an integer, then $\operatorname{rd}_t(x) = x$.
   - (iv) The three functions defined by $\mathsf{fl}_+(a, b) = \operatorname{rd}_t(a + b)$, $\mathsf{fl}_\times(a, b) = \operatorname{rd}_t(ab)$, $\mathsf{fl}_\div(a, b) = \operatorname{rd}_t(a/b)$ are a rounded arithmetic with unit roundoff $5 \cdot 10^{-t}$. We call it the **arithmetic with $t$ significant digits**.
6. (Associativity) In the arithmetic with $2$ significant digits, if $c = 1/25$, then $\mathsf{fl}_+(\mathsf{fl}_+(1, c), c) = 1$ and $\mathsf{fl}_+(1, \mathsf{fl}_+(c, c)) = 11/10$. Hence a sum computed with rounding can depend on the order of addition.
:::

## 직관

손으로 긴 셈을 할 때는 중간 결과를 몇 자리까지만 적고 나머지는 버립니다. 한 번 버릴 때의 오차는 적은 수에 비해 작지만, 셈을 여러 번 하면 쌓입니다. 얼마나 쌓이는지 따지려면 한 번의 셈에서 무엇을 약속하는지를 먼저 정해야 합니다. 이 항목의 약속은 하나뿐입니다. 덧셈, 곱셈, 나눗셈을 한 번 할 때마다 결과의 상대 오차가 $u$ 이하입니다. 여기서 증명하는 것은 모두 이 약속을 지키는 세 함수에 대한 명제입니다.

약속을 $1 + \delta$를 곱하는 꼴로 고쳐 쓰면 셈하기가 좋습니다. 셈을 거듭하면 이 인자가 곱해지고, (2)는 $ku$가 작으면 $k$개의 인자를 곱해도 $1$에서 대략 $ku$만큼만 벗어난다고 말합니다.

(3)과 (4)는 오차를 결과가 아니라 자료에 떠넘겨 읽습니다. 차례로 셈한 합은 틀린 합이 아니라, 항을 조금씩 바꾼 열의 정확한 합입니다. [[perturbation-of-linear-systems|연립일차방정식의 섭동]]의 후진 오차와 같은 생각입니다. 다만 항의 부호가 섞여 있어 합이 항들보다 훨씬 작으면, 항을 조금만 바꾸어도 합은 상대적으로 크게 달라집니다. 어림의 오른쪽에 합의 절댓값이 아니라 절댓값의 합이 있는 까닭입니다.

## 증명

:::idea
(1)은 $\delta$를 식으로 적으면 되고, (2)는 귀납과 베르누이 부등식이다. (3)은 항을 하나 더할 때마다 앞의 인자에 $1 + \delta$가 곱해지는 귀납이다. (5)는 $\lfloor z + \frac{1}{2} \rfloor$과 $z$의 차가 $\frac{1}{2}$ 이하라는 데서 나온다.
:::

:::hint
(2)의 뒷부분은 $(1 - ku)(1 + u)^k \le (1 - u)^k (1 + u)^k$에서 시작해 보세요.
:::

:::proof
**(1).** 정확한 값을 $v$, 셈한 값을 $w$라 하면 $|w - v| \le u|v|$이다. $v = 0$이면 $w = 0$이고 $\delta = 0$으로 둔다. $v \ne 0$이면 $\delta = (w - v)/v$로 두면 $|\delta| \le u$이고 $w = v(1 + \delta)$이다. $u < 1$이므로 $1 + \delta > 0$이고, $w$의 부호는 $v$의 부호와 같다.

**(2).** $k$에 대한 귀납으로 보인다. $k = 0$이면 두 변이 모두 $0$이다. $k$에서 성립한다고 하고 $p = (1 + \delta_1) \cdots (1 + \delta_k)$라 하면
$$
\begin{aligned}
&|p(1 + \delta_{k+1}) - 1| \\
&\quad = |(p - 1)(1 + \delta_{k+1}) + \delta_{k+1}| \\
&\quad \le \bigl( (1 + u)^k - 1 \bigr)(1 + u) + u \\
&\quad = (1 + u)^{k+1} - 1
\end{aligned}
$$
이다. $ku < 1$이라 하자. $k = 0$이면 두 수가 모두 $0$이다. $k \ge 1$이면 [[bernoulli-inequality|베르누이 부등식]]을 $-u > -1$에 써서 $1 - ku \le (1 - u)^k$을 얻고
$$
\begin{aligned}
&(1 - ku)(1 + u)^k \\
&\quad \le (1 - u)^k (1 + u)^k \\
&\quad = (1 - u^2)^k \le 1
\end{aligned}
$$
이다. 따라서 $(1 + u)^k - 1 \le \frac{1}{1 - ku} - 1 = \frac{ku}{1 - ku}$이다.

**(3).** 차례로 셈한 합의 $s_1, \dots, s_n$에 대하여, $s_m$이 $a_1, \dots, a_m$으로 진술의 꼴임을 $m$에 대한 귀납으로 보인다. $m = 1$이면 $\eta_1 = 0$이다. $s_m = \sum_{k=1}^{m} a_k(1 + \eta_k)$이고 $|\eta_k| \le (1 + u)^{m-1} - 1$이라 하자. (1)에 의해 $|\delta| \le u$인 $\delta$로
$$
\begin{aligned}
s_{m+1} &= (s_m + a_{m+1})(1 + \delta) \\
&= \sum_{k=1}^{m} a_k (1 + \eta_k)(1 + \delta) \\
&\quad + a_{m+1}(1 + \delta)
\end{aligned}
$$
이다. $k \le m$이면 $\eta'_k = (1 + \eta_k)(1 + \delta) - 1$로, $k = m + 1$이면 $\eta'_{m+1} = \delta$로 두자. (2)의 증명과 같은 셈으로 $k \le m$에서 $|\eta'_k| \le (1 + u)^m - 1$이고, $m \ge 1$이므로 $|\delta| \le u \le (1 + u)^m - 1$이다. 마지막 부등식은 삼각부등식에서 나온다.

**(4).** (1)에 의해 $\mathsf{fl}_\times(x_k, y_k) = x_k y_k (1 + \varepsilon_k)$이고 $|\varepsilon_k| \le u$이다. (3)을 이 열에 쓰면 $c = \sum_{k=1}^{n} x_k y_k (1 + \varepsilon_k)(1 + \eta'_k)$이고 $|\eta'_k| \le (1 + u)^{n-1} - 1$이다. $\eta_k = (1 + \varepsilon_k)(1 + \eta'_k) - 1$로 두면 (2)의 증명과 같은 셈으로 $|\eta_k| \le (1 + u)^n - 1$이다. 나머지는 표준내적의 정의와 삼각부등식이다.

**(5).** (i) $\ln$과 양수의 실수 거듭제곱의 성질에 의해 정수 $e$에 대하여 $10^{e-1} \le |x| < 10^e$인 것은 $e - 1 \le \ln|x|/\ln 10 < e$인 것과 같고, 바닥 함수의 (1)에 의해 이것은 $e - 1 = \lfloor \ln|x|/\ln 10 \rfloor$과 같다.

(ii) $x = 0$이면 두 변이 $0$이다. $x \ne 0$이고 $e = e(x)$, $z = 10^{t-e}x$라 하자. $\lfloor z + \frac{1}{2} \rfloor \le z + \frac{1}{2} < \lfloor z + \frac{1}{2} \rfloor + 1$이므로 $|\lfloor z + \frac{1}{2} \rfloor - z| \le \frac{1}{2}$이다. $x = 10^{e-t}z$이므로 (i)에 의해
$$
\begin{aligned}
|\operatorname{rd}_t(x) - x| &\le \frac{1}{2} \cdot 10^{e-t} \\
&= 5 \cdot 10^{-t} \cdot 10^{e-1} \\
&\le 5 \cdot 10^{-t}\, |x|
\end{aligned}
$$
이다. (iii) $z$가 정수이면 바닥 함수의 (1)에 의해 $\lfloor z + \frac{1}{2} \rfloor = z$이다. (iv) (ii)를 $a + b$, $ab$, $a/b$에 쓴다. $t \ge 1$이므로 $5 \cdot 10^{-t} \le \frac{1}{2} < 1$이다.

**(6).** $1 \le 26/25 < 10$이므로 $e(26/25) = 1$이고
$$
\begin{aligned}
\operatorname{rd}_2(26/25) &= \frac{1}{10} \lfloor 10.4 + 0.5 \rfloor \\
&= 1
\end{aligned}
$$
이다. 따라서 $\mathsf{fl}_+(1, c) = 1$이고 $\mathsf{fl}_+(1, c)$에 $c$를 한 번 더 더해 셈해도 $1$이다. 한편 $2c = 8/100$은 $e(2c) = -1$이고 $10^3 \cdot 2c = 80$이 정수이므로 (5)의 (iii)에 의해 $\mathsf{fl}_+(c, c) = 2c$이다. $e(1 + 2c) = 1$이고
$$
\begin{aligned}
\operatorname{rd}_2(1 + 2c) &= \frac{1}{10} \lfloor 10.8 + 0.5 \rfloor \\
&= \frac{11}{10}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[유효숫자 3개로 반올림하기]
$x = 2/3$은 $10^{-1} \le x < 10^0$이므로 $e(x) = 0$이고
$$
\begin{aligned}
\operatorname{rd}_3(2/3) &= 10^{-3} \lfloor 666.66\ldots + 0.5 \rfloor \\
&= 0.667
\end{aligned}
$$
입니다. 오차는 $1/3000$이고 (5)의 (ii)의 상한은 $5 \cdot 10^{-3} \cdot \frac{2}{3} = 1/300$입니다. $x = 1234.5$는 $e(x) = 4$이므로 $\operatorname{rd}_3(x) = 10 \lfloor 123.45 + 0.5 \rfloor = 1230$입니다. 작은 수이든 큰 수이든 앞에서부터 세 자리를 남깁니다.
:::

:::counterexample[작은 수를 더했다가 큰 수를 빼는 셈]
유효숫자 $2$개의 산술에서 $1$, $1/25$, $-1$을 차례로 더해 봅시다. (6)의 증명에서 $\mathsf{fl}_+(1, 1/25) = 1$이고, 여기에 $-1$을 더하면 $0$입니다. 정확한 합은 $1/25$이므로 상대 오차가 $1$입니다. 덧셈 한 번 한 번의 상대 오차는 $1/20$ 이하인데도 마지막 결과에는 맞는 숫자가 하나도 없습니다.

(3)의 어림과 어긋나는 것은 아닙니다. $n = 3$이고 항의 절댓값의 합은 $2 + 1/25$이므로, 오차의 상한은 $((21/20)^2 - 1) \cdot (51/25)$이고 이것은 약 $0.209$입니다. 셈한 값의 오차 $0.04$는 그 안에 있습니다. 같은 세 수를 $1$, $-1$, $1/25$의 차례로 더하면 정확한 값이 나옵니다.
:::

## 확인 질문

:::check[$u = 0$이면 반올림 산술은 무엇인가?]
세 부등식의 오른쪽이 $0$이므로 $\mathsf{fl}_+(a, b) = a + b$, $\mathsf{fl}_\times(a, b) = ab$, $\mathsf{fl}_\div(a, b) = a/b$입니다. 보통의 셈입니다. 이때 (2)–(4)의 어림도 모두 등호로 $0$이 됩니다.
:::

:::check[$\operatorname{rd}_t(-x) = -\operatorname{rd}_t(x)$는 언제나 성립하는가?]
그렇지 않습니다. $t = 1$이고 $x = 15$이면 $e(x) = 2$이므로 $\operatorname{rd}_1(15) = 10 \lfloor 1.5 + 0.5 \rfloor = 20$이지만, $\operatorname{rd}_1(-15) = 10 \lfloor -1.5 + 0.5 \rfloor = -10$입니다. 두 반올림한 수에서 똑같이 떨어진 수를 만나면 이 항목의 식은 언제나 큰 쪽을 고르기 때문입니다. (5)의 어림은 어느 쪽을 골라도 성립합니다.
:::
