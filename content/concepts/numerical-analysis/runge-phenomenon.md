---
title: 룽게 현상
title_en: Runge's Phenomenon
aliases: [룽게 함수, 같은 간격 보간의 발산, 1/(1+25x²) 의 보간, Runge phenomenon, Runge function, divergence of equispaced interpolation]
kind: theorem
field: numerical-analysis
msc: ["41A05", "65D05"]
level: undergrad
summary: 함수 1/(1 + 25x²) 을 구간 [−1, 1] 의 같은 간격의 점에서 보간하면 점을 늘릴 때 끝 가까이에서 오차가 한없이 커진다는 것을 오차의 정확한 식과 명시적인 아래 어림으로 증명한다. 같은 함수를 체비쇼프 마디에서 보간하면 오차는 0 으로 간다.
requires: [lebesgue-constant, polynomial-interpolation, best-uniform-approximation, minimality-of-chebyshev-polynomials, polynomial-function, product-of-polynomial-functions, factor-theorem, finite-product-of-reals, finite-sum-of-reals, linearity-and-order-of-finite-sums, sum-of-integers-and-squares, factorial, factorial-from-zero, exponential-function, exponential-power-series, real-power, natural-logarithm, laws-of-logarithm, binomial-theorem, binomial-coefficient, lipschitz-continuity, archimedean-property, power-of-a-real-number, interval, absolute-value]
proof: full
sources:
  - ref: vaes-numerical-analysis
    loc: "Interpolation error, notes/mainmatter/interpolation_approximation.typ:443–471; Interpolation at Chebyshev nodes, 같은 파일:601–623; The closed Newton--Cotes method, notes/mainmatter/numerical_integration.typ:142–150"
    checked: original
    note: "출처는 이 함수를 'Runge function' 이라 부르고 같은 간격의 마디에서 오차가 커진다는 것을 증명 없이 적으며 마디 6, 10, 14, 20 개의 그림을 보인다. 체비쇼프 마디 10, 15, 20, 30 개의 그림은 (4)에 해당한다. (1)–(3)의 식과 어림은 출처에 증명이 없어 직접 썼다. numerical_integration.typ:142–150 은 보간다항식이 수렴하지 않는 함수에서는 같은 간격의 마디로 만든 구적도 수렴하지 않을 수 있다고 적는다."
  - ref: demanet-townsend-extrapolation
    loc: "1. Introduction, p.2; 2. How bad is equally spaced polynomial interpolation?, p.10"
    checked: original
    note: "p.2 는 해석함수의 같은 간격 보간다항식이 ±1 가까이에서 크게 흔들릴 수 있다는 것을 'Runge’s phenomenon' 이라 부른다. p.10 은 같은 이름을 다시 쓴다."
  - ref: dionne-numerical-analysis
    loc: "Newton Interpolation 절의 General Interpolation 소절의 비고, interpolation_A.tex:651–775"
    checked: original
    note: "702–721행은 1/(1 + x²) 을 [−5, 5] 의 같은 간격의 마디에서 보간할 때의 오차를 수로 보인다. x 를 5x 로 바꾸면 이 항목의 함수이다. 668–700행은 [−1, 1] 에서 |x| 로 같은 일을 하고, 723–773행은 체비쇼프 마디로 바꾸어 견준다. 모두 계산 결과이고 증명은 없다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
보간다항식은 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]]의 것이고, $\mathcal{P}_n$은 [[polynomial-function|다항함수]], $\lVert \cdot \rVert_\infty$는 [[best-uniform-approximation|고른 노름의 최량 근사]]의 것이며, 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 구간은 $[-1, 1]$이고
$$
f(x) = \frac{1}{1 + 25x^2}
$$
이다. $m$은 자연수이다. $1 \le j \le m$인 정수 $j$에 대하여 $t_j = \dfrac{2j - 1}{2m - 1}$로 두면, $[-1, 1]$을 $2m - 1$등분한 $2m$개의 점은 $-t_m < \cdots < -t_1 < t_1 < \cdots < t_m$이고 $t_m = 1$이다. 이 점들에서의 $f$의 보간다항식을 $P_m \in \mathcal{P}_{2m-1}$이라 하고, 실수 $s$에서의 값이
$$
q_m(s) = (s - t_1^2)(s - t_2^2) \cdots (s - t_m^2)
$$
인 다항함수를 $q_m$이라 하자. $q_m(-\tfrac{1}{25}) \ne 0$이다.

1. (오차의 식) 모든 $x \in [-1, 1]$에서
   $$
   \begin{aligned}
   &f(x) - P_m(x) \\
   &\quad = \frac{q_m(x^2)}{q_m(-\tfrac{1}{25})\,(1 + 25x^2)}
   \end{aligned}
   $$
   이다.
2. (끝 가까이에서의 오차) $v_m = 1 - \dfrac{1}{2m - 1}$과 $c = \dfrac{75}{7e^2}$에 대하여 $c > \tfrac{25}{21} > 1$이고
   $$
   |f(v_m) - P_m(v_m)| \ge \frac{c^m}{416\,m^2}
   $$
   이다. $m \ge 2$이면 $v_m$은 가장 오른쪽 두 마디 $t_{m-1}$과 $t_m$의 가운데 점이다.
3. (**룽게 현상**, Runge's phenomenon) 모든 실수 $M$에 대하여 자연수 $K$가 있어, $m \ge K$이면 $\lVert f - P_m \rVert_\infty > M$이다.
4. (체비쇼프 마디) 자연수 $n$마다 $Q_n \in \mathcal{P}_n$을 $[-1, 1]$의 $n + 1$개의 체비쇼프 마디에서의 $f$의 보간다항식이라 하자. 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이면 $\lVert f - Q_n \rVert_\infty < \varepsilon$이다.
:::

:::english
Interpolating polynomials are those of the entry on polynomial interpolation and the Lagrange form, $\mathcal{P}_n$ is that of the entry on polynomial functions, $\lVert \cdot \rVert_\infty$ that of the entry on best uniform approximation, and the number $e$ that of the entry on real powers of positive numbers. The interval is $[-1, 1]$ and
$$
f(x) = \frac{1}{1 + 25x^2}.
$$
$m$ is a natural number. For integers $1 \le j \le m$ put $t_j = \dfrac{2j - 1}{2m - 1}$. The $2m$ points dividing $[-1, 1]$ into $2m - 1$ equal parts are $-t_m < \cdots < -t_1 < t_1 < \cdots < t_m$, and $t_m = 1$. Let $P_m \in \mathcal{P}_{2m-1}$ be the interpolating polynomial of $f$ at these points, and let $q_m$ be the polynomial function whose value at a real number $s$ is
$$
q_m(s) = (s - t_1^2)(s - t_2^2) \cdots (s - t_m^2).
$$
We have $q_m(-\tfrac{1}{25}) \ne 0$.

1. (Error formula) For all $x \in [-1, 1]$
   $$
   \begin{aligned}
   &f(x) - P_m(x) \\
   &\quad = \frac{q_m(x^2)}{q_m(-\tfrac{1}{25})\,(1 + 25x^2)}.
   \end{aligned}
   $$
2. (Error near the end) For $v_m = 1 - \dfrac{1}{2m - 1}$ and $c = \dfrac{75}{7e^2}$ we have $c > \tfrac{25}{21} > 1$ and
   $$
   |f(v_m) - P_m(v_m)| \ge \frac{c^m}{416\,m^2}.
   $$
   If $m \ge 2$, then $v_m$ is the midpoint of the two rightmost nodes $t_{m-1}$ and $t_m$.
3. (**Runge's phenomenon**) For every real $M$ there is a natural number $K$ such that $\lVert f - P_m \rVert_\infty > M$ whenever $m \ge K$.
4. (Chebyshev nodes) For each natural number $n$ let $Q_n \in \mathcal{P}_n$ be the interpolating polynomial of $f$ at the $n + 1$ Chebyshev nodes of $[-1, 1]$. For every positive $\varepsilon$ there is a natural number $N$ such that $\lVert f - Q_n \rVert_\infty < \varepsilon$ whenever $n \ge N$.
:::

## 직관

$f(x) = 1/(1 + 25x^2)$의 그래프는 가운데가 볼록 솟은 매끄러운 종 모양입니다. 몇 번이든 미분할 수 있고 뾰족한 곳도 없습니다. 그런데 같은 간격의 점에서 값을 맞춘 다항함수는 점을 늘릴수록 가운데에서는 $f$에 가까워지는 듯 보이면서 양 끝 가까이에서는 점점 크게 흔들립니다.

(1)의 식이 까닭을 보여 줍니다. 오차는 마디 다항식 $q_m(x^2)$을 정해진 수 $q_m(-\tfrac{1}{25})$로 나눈 것입니다. $q_m(x^2)$의 크기는 $x$에서 마디들까지의 거리의 곱입니다. 가운데 점에서는 가까운 마디가 양쪽에 있어 곱이 작고, 끝 가까이에서는 마디가 모두 한쪽에 있어 곱이 훨씬 큽니다. (2)는 끝의 곱이 나누는 수보다 $m$에 대해 지수로 커진다는 셈입니다.

마디를 끝 쪽에 더 촘촘히 놓으면 이 불균형이 없어집니다. 체비쇼프 마디가 그렇게 놓은 것이고, (4)가 그 결과입니다. 함수도 다항식의 차수도 그대로인데 점을 놓은 자리만으로 결과가 갈립니다.

:::figure{name="runge-phenomenon" alt="종 모양 함수 f와 등간격 마디 10개에서 f와 값이 같은 다항함수의 그래프. 가운데에서는 둘이 가깝고 양 끝 가까이에서는 다항함수가 아래로 크게 벗어난다."}
마디 $2m$개에서의 보간다항식입니다. 정도 $\lambda$가 $0$이면 등간격 마디의 $P_m$, $1$이면 체비쇼프 마디의 $Q_{2m-1}$이고, 그 사이에서는 마디를 한 배치에서 다른 배치로 고르게 옮깁니다. $\lambda = 0$에서 $m$을 $5$부터 키우면 끝 가까이의 오차가 점점 커지고, 거기서 $\lambda$를 $1$로 옮기면 끝의 흔들림이 잦아듭니다. 적힌 오차는 점 $4001$개에서 잰 어림입니다.
:::

## 증명

:::idea
$1 - q_m(x^2)/q_m(-\tfrac{1}{25})$은 $1 + 25x^2$으로 나누어떨어지고, 나눈 몫은 마디에서 $f$와 값이 같다. 이것이 (1)이다. (2)에서는 $q_m(v_m^2)$이 연속한 홀수의 곱이 되고, $q_m(-\tfrac{1}{25})$은 평균으로 위에서 누른다.
:::

:::hint
다항함수 $q_m(s) - q_m(-\tfrac{1}{25})$은 $s = -\tfrac{1}{25}$에서 $0$이다. 인수 정리를 쓰고 $s = x^2$을 넣어 보라.
:::

:::hint
$(2m - 1)v_m = 2m - 2$이다. $(2m - 1)^{2m}|q_m(v_m^2)|$은 $|(2m - 2) - (2j - 1)|$과 $(2m - 2) + (2j - 1)$을 모두 곱한 것이다. 어떤 수들이 나오는가?
:::

:::hint
양수 $y_1, \dots, y_m$의 평균이 $\bar y$이면 $\ln(y_j/\bar y) \le y_j/\bar y - 1$을 더해 $y_1 \cdots y_m \le \bar y^m$을 얻는다.
:::

:::proof
$i = 0, 1, \dots, 2m - 1$에 대하여 $-1 + 2i/(2m - 1) = (2i - 2m + 1)/(2m - 1)$이고, 분자는 $-(2m - 1)$부터 $2m - 1$까지의 홀수이다. 그러므로 마디는 진술에 적은 $\pm t_j$이다. $q_m(-\tfrac{1}{25})$은 $0$이 아닌 수 $-(\tfrac{1}{25} + t_j^2)$의 곱이므로 $0$이 아니다. $c_m = q_m(-\tfrac{1}{25})$로 두자.

**(1).** 다항함수 $q_m - c_m t^0 \in \mathcal{P}_m$은 $-\tfrac{1}{25}$에서 $0$이므로 [[factor-theorem|인수 정리]]의 (2)에 의해 $r \in \mathcal{P}_{m-1}$이 있어 모든 실수 $s$에서 $q_m(s) - c_m = (s + \tfrac{1}{25})\,r(s)$이다. $s = x^2$을 넣으면 $c_m - q_m(x^2) = -\tfrac{1}{25}(1 + 25x^2)\,r(x^2)$이다. $x$에서의 값이 $-r(x^2)/(25c_m)$인 함수를 $R$이라 하면 [[product-of-polynomial-functions|다항함수의 곱]]의 (3)에 의해 $R \in \mathcal{P}_{2m-2} \subseteq \mathcal{P}_{2m-1}$이고
$$
\begin{aligned}
R(x) &= \frac{1 - q_m(x^2)/c_m}{1 + 25x^2} \\
&= f(x) - \frac{q_m(x^2)}{c_m(1 + 25x^2)}
\end{aligned}
$$
이다. $x = \pm t_j$이면 $q_m(x^2) = 0$이므로 $R(x) = f(x)$이다. 보간다항식의 유일성에 의해 $R = P_m$이다.

**(2).** [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $0 < e < 3$이므로 $c > \tfrac{75}{63} = \tfrac{25}{21} > 1$이다. $m \ge 2$이면 $\tfrac{1}{2}(t_{m-1} + t_m) = (2m - 2)/(2m - 1) = v_m$이다.

*분자.* $(2m - 1)v_m = 2m - 2$이므로
$$
\begin{aligned}
&(2m - 1)^2\,|v_m^2 - t_j^2| \\
&\quad = |2m - 1 - 2j| \cdot (2m - 3 + 2j)
\end{aligned}
$$
이다. $j$가 $1$부터 $m - 1$까지 움직이면 첫 인수는 $2m - 3$부터 $1$까지의 홀수를 한 번씩 지나고 $j = m$에서는 $1$이다. $j$가 $1$부터 $m$까지 움직이면 둘째 인수는 $2m - 1$부터 $4m - 3$까지의 홀수를 한 번씩 지난다. 모두 곱하면
$$
\begin{aligned}
&(2m - 1)^{2m}\,|q_m(v_m^2)| \\
&\quad = 1 \cdot 3 \cdot 5 \cdots (4m - 3)
\end{aligned}
$$
이다. 오른쪽은 $1 \le i \le 2m - 1$인 $2i - 1$의 곱이다. $i \ge 2$이면 $2i - 1 \ge 2(i - 1)$이므로 이 곱은 $1 \le i \le 2m - 2$인 $2i$의 곱 $2^{2m-2}(2m - 2)!$ 이상이다($m = 1$이면 둘 다 $1$이다). $(2m)! = 2m(2m - 1)(2m - 2)! \le 4m^2(2m - 2)!$이므로
$$
\begin{aligned}
&(2m - 1)^{2m}\,|q_m(v_m^2)| \\
&\quad \ge \frac{4^{m-1}(2m)!}{4m^2} = \frac{4^m(2m)!}{16m^2}
\end{aligned}
$$
이다. [[exponential-power-series|지수함수의 멱급수]]의 (3)에서 $x = N = 2m$인 항 하나만 남기면 $(2m)^{2m}/(2m)! \le e^{2m}$이므로 $(2m)! \ge (2m)^{2m}e^{-2m} = (4m^2e^{-2})^m$이다. 따라서
$$
\begin{aligned}
&(2m - 1)^{2m}\,|q_m(v_m^2)| \\
&\quad \ge \frac{1}{16m^2}\Bigl(\frac{16m^2}{e^2}\Bigr)^m
\end{aligned}
$$
이다.

*분모.* $y_j = (2j - 1)^2 + \tfrac{1}{25}(2m - 1)^2 > 0$으로 두면 $(2m - 1)^{2m}|c_m| = y_1 y_2 \cdots y_m$이다. 평균을 $\bar y = (y_1 + \cdots + y_m)/m$이라 하자. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln(y_j/\bar y) \le y_j/\bar y - 1$이고, 이것을 $j$에 대해 더하면 오른쪽은 $m - m = 0$이다. [[laws-of-logarithm|로그의 성질]]의 (1)을 되풀이하면 $\ln\bigl(y_1 \cdots y_m/\bar y^m\bigr) \le 0$이므로 $y_1 \cdots y_m \le \bar y^m$이다. [[sum-of-integers-and-squares|1부터 n까지의 합과 제곱의 합]]의 (1)과 (2)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{m} (2j - 1)^2 \\
&\quad = \frac{4m(m+1)(2m+1)}{6} \\
&\qquad - \frac{4m(m+1)}{2} + m \\
&\quad = \frac{m(4m^2 - 1)}{3}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\bar y &= \frac{4m^2 - 1}{3} + \frac{(2m - 1)^2}{25} \\
&\le 4m^2\Bigl(\frac{1}{3} + \frac{1}{25}\Bigr) = \frac{112\,m^2}{75}
\end{aligned}
$$
이다. 곧 $(2m - 1)^{2m}|c_m| \le (112m^2/75)^m$이다.

*합치기.* 두 어림을 나누면
$$
\begin{aligned}
\frac{|q_m(v_m^2)|}{|c_m|} &\ge \frac{1}{16m^2}\Bigl(\frac{16 \cdot 75}{112\,e^2}\Bigr)^m \\
&= \frac{c^m}{16m^2}
\end{aligned}
$$
이다. $0 \le v_m \le 1$이므로 $1 + 25v_m^2 \le 26$이고, (1)에서 $|f(v_m) - P_m(v_m)| \ge c^m/(16 \cdot 26\,m^2) = c^m/(416m^2)$이다.

**(3).** $h = \tfrac{4}{21}$로 두면 $c > 1 + h$이다. $m \ge 4$이면 [[binomial-theorem|이항정리]]의 (1)에서 $h^3$의 항만 남기고 $m - 1 \ge m/2$, $m - 2 \ge m/2$를 쓰면
$$
\begin{aligned}
c^m &\ge C(m, 3)\,h^3 \\
&= \frac{m(m-1)(m-2)}{6}h^3 \\
&\ge \frac{m^3h^3}{24}
\end{aligned}
$$
이다($C(m, 3)$은 [[binomial-coefficient|이항계수]]의 (6)이다). (2)에 의해 $\lVert f - P_m \rVert_\infty \ge mh^3/(24 \cdot 416)$이다. [[archimedean-property|아르키메데스 성질]]에 의해 $K \ge 4$이고 $Kh^3 > 24 \cdot 416\,M$인 자연수 $K$를 잡으면 된다.

**(4).** $x$, $y \in [-1, 1]$이면
$$
\begin{aligned}
&|f(x) - f(y)| \\
&\quad = \frac{25\,|x + y|\,|x - y|}{(1 + 25x^2)(1 + 25y^2)} \\
&\quad \le 50\,|x - y|
\end{aligned}
$$
이므로 $50$은 $f$의 립시츠 상수이다. [[lebesgue-constant|르베그 상수]]의 (6)이 결론이다.
:::

## 예시와 반례

:::example[점의 개수와 오차]
(1)의 식으로 가운데 점 $v_m$에서의 오차를 셈하면 $m = 5$(마디 $10$개)에서 약 $0.26$, $m = 10$(마디 $20$개)에서 약 $6.0$, $m = 15$(마디 $30$개)에서 약 $205$입니다. $f$의 값은 $0$과 $1$ 사이인데 오차가 그 수백 배까지 갑니다. (2)의 아래 어림 $c^m/(416m^2)$은 $m = 15$에서 약 $0.003$으로 훨씬 작습니다. 이 어림은 크기를 잘 맞히려는 것이 아니라 결국 한없이 커진다는 것을 보이려는 것입니다.
:::

:::example[마디 두 개]
$m = 1$이면 마디는 $-1$, $1$이고 $P_1$은 값이 $\tfrac{1}{26}$인 상수함수입니다. $v_1 = 0$이고 오차는 $1 - \tfrac{1}{26} = \tfrac{25}{26}$입니다. (1)로 셈하면 $q_1(0) = -1$, $q_1(-\tfrac{1}{25}) = -\tfrac{26}{25}$이므로 같은 값입니다.
:::

:::counterexample[도함수가 천천히 커지는 함수]
같은 간격이면 언제나 이런 일이 생기는 것은 아닙니다. $[-1, 1]$에서 $g(x) = \sin x$를 같은 마디에서 보간하면, 도함수의 절댓값이 모두 $1$ 이하이므로 보간 오차의 식에 의해 오차는 $|\mathsf{w}_X(x)|/(2m)! \le 2^{2m}/(2m)!$ 이하이고 $0$으로 갑니다. (3)은 이 $f$에 관한 말입니다.
:::

:::counterexample[마디에서만 재는 오차]
$P_m$은 $2m$개의 마디에서 $f$와 값이 정확히 같습니다. 마디에서만 오차를 재면 모든 $m$에서 $0$이고 (3)이 말하는 현상은 보이지 않습니다. 고른 노름은 마디 사이의 점까지 모두 봅니다.
:::

## 확인 질문

:::check[오차의 부호]
(1)에 의하면 이웃한 두 마디 사이에서 오차의 부호는 어떻게 되나요?

$1 + 25x^2 > 0$이고 $q_m(-\tfrac{1}{25})$은 정해진 수이므로 부호는 $q_m(x^2)$이 정합니다. $q_m(x^2)$은 $\pm t_j$에서만 $0$이고 거기에서 인수 하나의 부호만 바뀌므로, 마디를 하나 지날 때마다 오차의 부호가 바뀝니다.
:::

:::check[최량 근사와 견주기]
$P_m$의 오차가 커지는데 $\mathcal{P}_{2m-1}$에는 $f$에 가까운 다항함수가 있나요?

있습니다. 고른 노름의 최량 근사의 (2)의 (iv)에 의해 $E_{2m-1}(f)$는 $0$으로 갑니다. 가까운 다항함수가 없는 것이 아니라, 같은 간격의 점에서 값을 맞추는 방법이 그것을 찾아 주지 못하는 것입니다. 르베그 상수의 (2)의 (i)에서 $1 + \operatorname{Leb}(X)$가 큰 경우입니다.
:::
