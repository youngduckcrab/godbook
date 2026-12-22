---
title: 합과 적분의 차
title_en: Differences between Sum and Integral
aliases: [제타 함수를 넓히는 급수의 항, c_n(s), comparison terms for the zeta function]
kind: lemma
field: number-theory
msc: ["11M06"]
level: undergrad
summary: "n 의 -s 제곱과 x 의 -s 제곱의 차를 n 부터 n+1 까지 적분해 s-1 을 곱한 것을 식 하나로 적은 정함수들이다. s 의 실수부가 -1 이상이면 절댓값이 n 의 -s-1 제곱의 절댓값에 |s||s-1| 을 곱한 수 이하이고, 1 부터 N 까지 더하면 이웃한 거듭제곱이 지워진다."
requires: [complex-power-of-a-positive-real, calculus-of-complex-powers, real-power, natural-logarithm, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-derivative, complex-derivative-rules, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, complex-finite-sum, p-series]
proof: full
sources:
  - ref: hol-light-prime-number-theorem
    loc: "NEARZETA_BOUND_LEMMA, pnt.ml:70–75 (진술); NEARZETA_TERMS_SUM, pnt.ml:246–251 (진술); SUMS_GAMMA, 584–601"
    checked: original
    note: "출처의 항 (s − 1)/m^s − (1/m^{s−1} − 1/(m+1)^{s−1}) 이 이 항목의 c_m(s) 와 같은 식이다. NEARZETA_BOUND_LEMMA 는 0 ≤ Re s + 1 에서 이 항의 절댓값이 |s(s − 1)/n^{s+1}| 이하라는 것으로 (3)과 같고, NEARZETA_TERMS_SUM 은 (4)와 같다. 출처는 (3)을 테일러 어림으로, (4)를 N 에 대한 귀납으로 보인다. 이 항목은 (3)을 (2)의 적분으로 보인다. SUMS_GAMMA 가 더하는 항 1/i − (log(i + 1) − log i) 는 (5)의 c_i′(1) 과 같다."
  - ref: garcia-prime-number-theorem-capstone
    loc: "4절 Theorem 4.1 의 증명의 f_n, pp.8–9"
    checked: original
    note: "출처는 f_n(s) = ∫_n^{n+1} (x − ⌊x⌋)/x^{s+1} dx 로 두고, 푸비니 정리와 코시 정리, 모레라 정리로 f_n 이 Re s > 0 에서 정칙임을 보인다. 이 항목의 c_n(s) 는 적분 기호 없이 거듭제곱의 식으로 정해서 (1)이 미분의 법칙만으로 나온다. n 부터 n+1 까지의 적분마다 어림해 더한다는 길은 같다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
자연수 $n$과 복소수 $s$에 대한 $n^{-s}$과, 양의 실수 $x$의 $x^{-s}$은 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]]의 것이다. $\operatorname{Re}$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 정함수와 도함수는 [[complex-derivative|복소 미분]], 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]], 복소수의 유한 합은 [[complex-finite-sum|복소수의 유한 합]], 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

자연수 $n$과 복소수 $s$에 대하여
$$
\begin{aligned}
c_n(s) &= (s - 1)\,n^{-s} \\
&\quad + (n + 1)^{1 - s} - n^{1 - s}
\end{aligned}
$$
으로 두고, $s$에서의 값이 $c_n(s)$인 함수 $\mathbb{C} \to \mathbb{C}$를 $c_n$으로 쓴다. 이 기호는 이 항목과 이것을 인용하는 곳에서만 이 뜻으로 쓴다. 다음이 성립한다.

1. (정함수) $c_n$은 정함수이고 $c_n(1) = 0$이다.
2. (적분으로 쓰기)
   $$
   \begin{aligned}
   &c_n(s) = (s - 1) \\
   &\quad \cdot \int_n^{n+1} \bigl( n^{-s} - x^{-s} \bigr)\,dx
   \end{aligned}
   $$
   이다.
3. (**크기**) $-1 \le \operatorname{Re} s$이면
   $$
   |c_n(s)| \le |s|\,|s - 1|\,n^{-\operatorname{Re} s - 1}
   $$
   이다.
4. (**유한 합**) 모든 자연수 $N$에서
   $$
   \begin{aligned}
   \sum_{n=1}^{N} c_n(s) &= (s - 1) \sum_{n=1}^{N} n^{-s} \\
   &\quad + (N + 1)^{1 - s} - 1
   \end{aligned}
   $$
   이다.
5. (도함수)
   $$
   \begin{aligned}
   c_n'(s) &= n^{-s} - (s - 1)(\ln n)\,n^{-s} \\
   &\quad - (\ln (n + 1))\,(n + 1)^{1 - s} \\
   &\quad + (\ln n)\,n^{1 - s}
   \end{aligned}
   $$
   이고, 특히 $c_n'(1) = n^{-1} - \ln(n + 1) + \ln n$이다.
6. (켤레) $c_n(\overline{s}) = \overline{c_n(s)}$이다. 특히 $u$가 실수이면 $c_n(u)$는 실수인 복소수이다.
:::

:::english
The powers $n^{-s}$ for a natural number $n$ and a complex number $s$, and $x^{-s}$ for a positive real number $x$, are those of the entry on complex powers of a positive real number. $\operatorname{Re}$, the convention of writing a real number in place of a complex number, conjugates and moduli are those of the entries on complex numbers. Entire functions and derivatives are those of the entry on complex differentiation, integrals of complex-valued functions and finite sums of complex numbers are those of their own entries, and $\ln$ is the natural logarithm.

For a natural number $n$ and a complex number $s$ put
$$
\begin{aligned}
c_n(s) &= (s - 1)\,n^{-s} \\
&\quad + (n + 1)^{1 - s} - n^{1 - s},
\end{aligned}
$$
and write $c_n$ for the function $\mathbb{C} \to \mathbb{C}$ whose value at $s$ is $c_n(s)$. This symbol has this meaning only in this entry and in places that cite it. The following hold.

1. (Entire) $c_n$ is an entire function and $c_n(1) = 0$.
2. (As an integral)
   $$
   \begin{aligned}
   &c_n(s) = (s - 1) \\
   &\quad \cdot \int_n^{n+1} \bigl( n^{-s} - x^{-s} \bigr)\,dx.
   \end{aligned}
   $$
3. (**Size**) If $-1 \le \operatorname{Re} s$, then
   $$
   |c_n(s)| \le |s|\,|s - 1|\,n^{-\operatorname{Re} s - 1}.
   $$
4. (**Finite sums**) For every natural number $N$,
   $$
   \begin{aligned}
   \sum_{n=1}^{N} c_n(s) &= (s - 1) \sum_{n=1}^{N} n^{-s} \\
   &\quad + (N + 1)^{1 - s} - 1.
   \end{aligned}
   $$
5. (Derivative)
   $$
   \begin{aligned}
   c_n'(s) &= n^{-s} - (s - 1)(\ln n)\,n^{-s} \\
   &\quad - (\ln (n + 1))\,(n + 1)^{1 - s} \\
   &\quad + (\ln n)\,n^{1 - s},
   \end{aligned}
   $$
   and in particular $c_n'(1) = n^{-1} - \ln(n + 1) + \ln n$.
6. (Conjugates) $c_n(\overline{s}) = \overline{c_n(s)}$. In particular, if $u$ is a real number, then $c_n(u)$ is a real complex number.
:::

## 직관

계단의 넓이와 비스듬한 지붕 아래의 넓이를 견주는 일과 같습니다. 양의 실수 $s$에서 $n^{-s}$은 밑변이 $[n, n + 1]$이고 높이가 $n^{-s}$인 직사각형의 넓이이고, $\int_n^{n+1} x^{-s}\,dx$는 같은 밑변 위에서 곡선 아래의 넓이입니다. 둘의 차는 직사각형의 윗부분에 남는 얇은 조각입니다. (2)는 $c_n(s)$가 이 조각에 $s - 1$을 곱한 것이라는 말입니다. 복소수 $s$에서는 넓이라는 말을 쓸 수 없지만 식은 그대로 성립합니다.

조각이 얇다는 것이 (3)입니다. $x$가 $n$에서 $n + 1$까지 움직이는 동안 $x^{-s}$은 얼마 변하지 않고, 그 변화는 도함수의 크기 $|s|\,x^{-\operatorname{Re} s - 1}$로 눌립니다. $n^{-s}$의 절댓값은 $n^{-\operatorname{Re} s}$인데 $c_n(s)$를 누르는 수에는 $n^{-1}$이 하나 더 붙습니다. 이 덕분에 $n^{-s}$을 더한 급수가 수렴하지 않는 곳에서도 $c_n(s)$를 더한 급수는 수렴할 수 있습니다.

(4)는 $(n + 1)^{1 - s} - n^{1 - s}$을 더하면 이웃한 항이 지워지고 처음과 끝만 남는다는 것입니다. $s - 1$을 곱해 둔 것은 적분 $\int_n^{n+1} x^{-s}\,dx$에서 나오는 분모 $s - 1$을 없애려는 것이고, 그래서 $s = 1$에서도 식이 정해집니다.

## 증명

"거듭 (n)"은 [[calculus-of-complex-powers|양수의 복소 거듭제곱의 미분과 적분]]의, "적분 (n)"은 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 번호입니다.

:::idea
$c_n(s)$를 상수 $n^{-s}$과 $x^{-s}$의 차의 적분으로 쓰고, 그 차를 거듭 (4)로 누른다.
:::

:::hint
$(s - 1) \int_n^{n+1} x^{-s}\,dx$를 거듭 (3)으로 계산해 보라.
:::

:::hint
$n \le x \le n + 1$이면 $x - n \le 1$이다.
:::

:::proof
**1과 5의 증명.** 거듭 (1)을 $\alpha = -1$, $\beta = 0$과 $\alpha = -1$, $\beta = 1$로 쓰면 $n^{-s}$, $(n + 1)^{1 - s}$, $n^{1 - s}$은 $s$의 정함수이고 도함수는 차례로 $-(\ln n)\,n^{-s}$, $-(\ln(n + 1))\,(n + 1)^{1 - s}$, $-(\ln n)\,n^{1 - s}$이다. [[complex-derivative|복소 미분]]의 (5)에 의해 $s - 1$은 도함수가 $1$인 정함수이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 (2)에 의해 $c_n$은 정함수이고 도함수는 (5)의 식이다. 양의 실수의 $0$제곱은 $1$이므로([[complex-power-of-a-positive-real]]의 (1)) $c_n(1) = 0 + 1 - 1 = 0$이고, (5)에 $s = 1$을 넣으면 $c_n'(1) = n^{-1} - 0 - \ln(n + 1) + \ln n$이다.

**2의 증명.** 거듭 (2)에 의해 $x$에서의 값이 $x^{-s}$인 함수는 $[n, n + 1]$에서 연속이다. 상수함수도 연속이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 둘 다 적분가능하다. 거듭 (3)을 지수 $0$으로 쓰면 $(0 - 1)\int_n^{n+1} 1\,dx = n - (n + 1)$이므로 값이 $1$인 상수함수의 적분은 $1$이고, 적분 (1)에 의해 $\int_n^{n+1} n^{-s}\,dx = n^{-s}$이다. 다시 적분 (1)과 거듭 (3)에 의해
$$
\begin{aligned}
&(s - 1) \int_n^{n+1} \bigl( n^{-s} - x^{-s} \bigr)\,dx \\
&\quad = (s - 1)\,n^{-s} \\
&\qquad - (s - 1) \int_n^{n+1} x^{-s}\,dx \\
&\quad = (s - 1)\,n^{-s} \\
&\qquad - \bigl( n^{1 - s} - (n + 1)^{1 - s} \bigr) \\
&\quad = c_n(s)
\end{aligned}
$$
이다. 거듭 (3)의 등식은 $s = 1$에서도 성립하므로 $s$에 대한 조건은 없다.

**3의 증명.** $n \le x \le n + 1$이라 하자. $-1 \le \operatorname{Re} s$이므로 거듭 (4)를 $a = n$, $b = x$로 쓰고 $x - n \le 1$을 쓰면
$$
\begin{aligned}
|n^{-s} - x^{-s}| &\le |s|\,(x - n)\,n^{-\operatorname{Re} s - 1} \\
&\le |s|\,n^{-\operatorname{Re} s - 1}
\end{aligned}
$$
이다. 오른쪽은 $x$와 상관없는 수이고 구간의 길이는 $1$이므로, 적분 (4)에 의해 (2)의 적분의 절댓값은 $|s|\,n^{-\operatorname{Re} s - 1}$ 이하이다. 여기에 $|s - 1|$을 곱한다([[modulus-of-complex-number]]의 (3)).

**4의 증명.** $N$에 대한 귀납법으로 보인다. $N = 1$이면 $1^{-s} = 1^{1 - s} = 1$이므로 왼쪽은 $c_1(s) = (s - 1) + 2^{1 - s} - 1$이고 오른쪽과 같다. $N$에서 성립하면 [[complex-finite-sum|복소수의 유한 합]]의 (2)에 의해 양변에 $c_{N+1}(s)$를 더하여
$$
\begin{aligned}
&\sum_{n=1}^{N+1} c_n(s) \\
&\quad = (s - 1) \sum_{n=1}^{N} n^{-s} \\
&\qquad + (N + 1)^{1 - s} - 1 \\
&\qquad + (s - 1)(N + 1)^{-s} \\
&\qquad + (N + 2)^{1 - s} - (N + 1)^{1 - s} \\
&\quad = (s - 1) \sum_{n=1}^{N+1} n^{-s} \\
&\qquad + (N + 2)^{1 - s} - 1
\end{aligned}
$$
을 얻는다. 이것이 $N + 1$에서의 등식이다.

**6의 증명.** [[complex-power-of-a-positive-real]]의 (5)에 의해 $\overline{n^{-s}} = n^{-\overline{s}}$이고 $(n + 1)^{1 - s}$, $n^{1 - s}$의 켤레는 $(n + 1)^{1 - \overline{s}}$, $n^{1 - \overline{s}}$이다. [[complex-conjugate]]의 (2)에 의해 합과 곱의 켤레는 켤레의 합과 곱이고 $\overline{s - 1} = \overline{s} - 1$이므로 $\overline{c_n(s)} = c_n(\overline{s})$이다. $u$가 실수이면 $\overline{c_n(u)} = c_n(u)$이므로 [[complex-conjugate]]의 (4)에 의해 $c_n(u)$는 실수인 복소수이다. $\blacksquare$
:::

## 예시와 반례

:::example[$s = 2$일 때]
$$
\begin{aligned}
c_n(2) &= \frac{1}{n^2} + \frac{1}{n + 1} - \frac{1}{n} \\
&= \frac{1}{n^2 (n + 1)}
\end{aligned}
$$
입니다. $c_1(2) = \tfrac{1}{2}$, $c_2(2) = \tfrac{1}{12}$, $c_3(2) = \tfrac{1}{36}$이고 셋의 합은 $\tfrac{11}{18}$입니다. (4)의 오른쪽은 $\bigl(1 + \tfrac{1}{4} + \tfrac{1}{9}\bigr) + \tfrac{1}{4} - 1 = \tfrac{11}{18}$로 같습니다. (3)이 주는 수는 $2 \cdot 1 \cdot n^{-3}$이고, $c_n(2) = n^{-2}(n + 1)^{-1}$은 이것보다 작습니다.
:::

:::example[$s = \tfrac{1}{2}$일 때]
$$
\begin{aligned}
c_n(\tfrac{1}{2}) &= \sqrt{n + 1} - \sqrt{n} - \frac{1}{2\sqrt{n}} \\
&= -\frac{(\sqrt{n + 1} - \sqrt{n})^2}{2 \sqrt{n}}
\end{aligned}
$$
입니다. $n = 1, 2, 3$에서 차례로 $-0.0857\ldots$, $-0.0357\ldots$, $-0.0207\ldots$입니다. (3)이 주는 수는 $\tfrac{1}{4} n^{-3/2}$입니다. $n^{-1/2}$의 급수는 발산하지만([[p-series|p-급수]]의 (1)) $n^{-3/2}$의 급수는 수렴합니다.
:::

:::counterexample[(3)에서 $-1 \le \operatorname{Re} s$를 뺀 $s = -4$, $n = 1$의 경우]
$c_1(-4) = -5 \cdot 1 + 2^5 - 1 = 26$인데, (3)의 오른쪽에 $s = -4$, $n = 1$을 넣으면 $4 \cdot 5 \cdot 1^{3} = 20$입니다. $\operatorname{Re} s < -1$이면 $x^{-\operatorname{Re} s - 1}$이 $x$와 함께 커지므로, 도함수의 크기를 왼쪽 끝 $x = n$에서의 값으로 누를 수 없습니다.
:::

## 확인 질문

:::check[모든 자연수 $n$에서 $c_n(0) = 0$인 것을 (2)로 설명하면?]
$s = 0$이면 $n^{-s} = x^{-s} = 1$이므로 (2)의 적분 안의 함수가 $0$입니다. 식으로도 $c_n(0) = -1 + (n + 1) - n = 0$입니다. $c_n(1) = 0$인 까닭은 이와 달리 적분 앞의 $s - 1$이 $0$이기 때문입니다.
:::

:::check[$0 < \operatorname{Re} s$일 때 $c_n(s)$의 세 항을 따로 누르지 않고 (2)로 묶어 누르면 무엇을 얻는가?]
$|(s - 1)\,n^{-s}| = |s - 1|\,n^{-\operatorname{Re} s}$이므로 첫 항만 보면 $n^{-\operatorname{Re} s}$ 크기입니다. $\operatorname{Re} s \le 1$이면 이것을 더한 급수는 발산합니다($s \ne 1$일 때). 묶어서 누르면 $n^{-\operatorname{Re} s - 1}$ 크기가 되고, 지수 $\operatorname{Re} s + 1$이 $1$보다 크므로 더한 급수가 수렴합니다.
:::
